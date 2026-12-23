import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

function hasSuccessfulDeployment(repository, runId) {
  const steps = execFileSync(
    "gh",
    [
      "api",
      "--paginate",
      `repos/${repository}/actions/runs/${runId}/jobs?filter=all&per_page=100`,
      "--jq",
      '.jobs[] | select(.name == "Release to production") | .steps[]? | select(.name == "Deploy to Cloudflare Pages" and .conclusion == "success") | .name',
    ],
    { encoding: "utf8" },
  );

  return steps.trim() !== "";
}

export function prepareRelease({
  cwd = process.cwd(),
  sha,
  runId,
  runAttempt,
  repository,
  wasDeployed = () => hasSuccessfulDeployment(repository, runId),
}) {
  const git = (...args) =>
    execFileSync("git", args, {
      cwd,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    }).trim();
  const skip = (reason) => ({ deploy: false, createTag: false, reason });

  if (git("rev-parse", "HEAD") !== sha) {
    throw new Error("The checkout does not match the validated commit.");
  }

  // Refresh main and tags after acquiring the workflow's production release slot.
  git(
    "fetch",
    "--prune",
    "--prune-tags",
    "origin",
    "+refs/heads/main:refs/remotes/origin/main",
  );
  const main = git("rev-parse", "refs/remotes/origin/main");
  const versionAt = (commit) =>
    JSON.parse(git("show", `${commit}:package.json`)).version;
  const version = versionAt(sha);
  const tag = `v${version}`;
  git("check-ref-format", `refs/tags/${tag}`);

  if (version !== versionAt(main)) {
    return skip("Main has moved to a different version.");
  }

  if (!git("tag", "--list", tag)) {
    if (sha !== main) {
      return skip("A newer commit on main will handle the release.");
    }

    return { deploy: true, createTag: true, tag };
  }

  if (git("rev-parse", `refs/tags/${tag}^{commit}`) !== sha) {
    return skip(`${tag} already identifies a different commit.`);
  }

  // Only the run which created this annotated tag may retry its deployment.
  const message = git(
    "for-each-ref",
    "--format=%(contents)",
    `refs/tags/${tag}`,
  );
  if (
    runAttempt < 2 ||
    !message.split(/\r?\n/).includes(`GitHub Actions run: ${runId}`)
  ) {
    return skip(`${tag} already exists.`);
  }

  if (git("merge-base", sha, main) !== sha) {
    return skip("The tagged commit is no longer on main.");
  }

  const descendantTags = git("tag", "--contains", sha, "--list", "v*").split(
    /\r?\n/,
  );
  if (
    descendantTags.some(
      (otherTag) =>
        otherTag !== tag &&
        git("rev-parse", `refs/tags/${otherTag}^{commit}`) !== sha,
    )
  ) {
    return skip("A later release tag already exists.");
  }

  if (wasDeployed()) {
    return skip(`${tag} has already been deployed by this workflow run.`);
  }

  return { deploy: true, createTag: false, tag };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const plan = prepareRelease({
    sha: process.env.GITHUB_SHA,
    runId: process.env.GITHUB_RUN_ID,
    runAttempt: Number(process.env.GITHUB_RUN_ATTEMPT),
    repository: process.env.GITHUB_REPOSITORY,
  });

  console.log(
    plan.deploy ? `Preparing deployment for ${plan.tag}.` : plan.reason,
  );
  appendFileSync(
    process.env.GITHUB_OUTPUT,
    [
      `deploy=${plan.deploy}`,
      `create-tag=${plan.createTag}`,
      `tag=${plan.tag ?? ""}`,
      "",
    ].join("\n"),
  );
}
