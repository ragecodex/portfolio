import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { prepareRelease } from "./prepare-release.mjs";

function repository(t) {
  const root = realpathSync(tmpdir());
  const directory = mkdtempSync(join(root, "portfolio-release-"));
  t.after(() => {
    assert.equal(dirname(realpathSync(directory)), root);
    rmSync(directory, { recursive: true, force: true });
  });

  const remote = join(directory, "origin.git");
  const cwd = join(directory, "work");
  execFileSync("git", ["init", "--bare", "--initial-branch=main", remote]);
  execFileSync("git", ["init", "--initial-branch=main", cwd]);
  const git = (...args) =>
    execFileSync("git", args, {
      cwd,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    }).trim();
  git("config", "user.name", "Release Test");
  git("config", "user.email", "release-test@example.invalid");
  git("remote", "add", "origin", remote);

  function commit(version) {
    writeFileSync(join(cwd, "package.json"), JSON.stringify({ version }));
    git("add", "package.json");
    git("commit", "--allow-empty", "-m", `Version ${version}`);
    git("push", "origin", "main");
    return git("rev-parse", "HEAD");
  }

  function tag(version, runId = "123") {
    const name = `v${version}`;
    git(
      "tag",
      "-a",
      name,
      "-m",
      `Release ${name}`,
      "-m",
      `GitHub Actions run: ${runId}`,
    );
    git("push", "origin", `refs/tags/${name}`);
  }

  function plan(sha, options = {}) {
    git("checkout", "--detach", sha);
    return prepareRelease({
      cwd,
      sha,
      runId: "123",
      runAttempt: 1,
      wasDeployed: () => false,
      ...options,
    });
  }

  return { commit, tag, plan };
}

test("creates a release plan for a new version on current main", (t) => {
  const repo = repository(t);
  repo.commit("1.2.1");
  repo.tag("1.2.1", "456");
  assert.deepEqual(repo.plan(repo.commit("1.2.2")), {
    deploy: true,
    createTag: true,
    tag: "v1.2.2",
  });
});

test("skips a normal push after the version has already been tagged", (t) => {
  const repo = repository(t);
  repo.commit("1.2.1");
  repo.tag("1.2.1");
  assert.equal(repo.plan(repo.commit("1.2.1")).deploy, false);
});

test("does not deploy an existing tag on a new workflow run", (t) => {
  const repo = repository(t);
  const sha = repo.commit("1.2.2");
  repo.tag("1.2.2", "456");
  assert.equal(repo.plan(sha, { runAttempt: 2 }).deploy, false);
});

test("skips an existing tag during the first workflow attempt", (t) => {
  const repo = repository(t);
  const sha = repo.commit("1.2.2");
  repo.tag("1.2.2");
  assert.equal(repo.plan(sha).deploy, false);
});

test("retries the same release after a later push with the same version", (t) => {
  const repo = repository(t);
  const sha = repo.commit("1.2.2");
  repo.tag("1.2.2");
  repo.commit("1.2.2");
  assert.deepEqual(repo.plan(sha, { runAttempt: 2 }), {
    deploy: true,
    createTag: false,
    tag: "v1.2.2",
  });
});

test("does not redeploy a successful release on rerun", (t) => {
  const repo = repository(t);
  const sha = repo.commit("1.2.2");
  repo.tag("1.2.2");
  assert.equal(
    repo.plan(sha, { runAttempt: 2, wasDeployed: () => true }).deploy,
    false,
  );
});

test("skips a queued build if a newer commit will handle the same version", (t) => {
  const repo = repository(t);
  const sha = repo.commit("1.2.2");
  repo.commit("1.2.2");
  assert.equal(repo.plan(sha).deploy, false);
});

test("skips a retry when main advances to a new version", (t) => {
  const repo = repository(t);
  const sha = repo.commit("1.2.2");
  repo.tag("1.2.2");
  repo.commit("1.2.3");
  assert.equal(repo.plan(sha, { runAttempt: 2 }).deploy, false);
});

test("does not deploy a superseded release even if main reverts to its version", (t) => {
  const repo = repository(t);
  const sha = repo.commit("1.2.2");
  repo.tag("1.2.2");
  repo.commit("1.2.3");
  repo.tag("1.2.3", "456");
  repo.commit("1.2.2");
  assert.equal(repo.plan(sha, { runAttempt: 2 }).deploy, false);
});
