import Image from "next/image";
import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { experiences } from "@/content/experience";
import { projects } from "@/content/projects";
import { education } from "@/content/education";
import { languages } from "@/content/languages";
import { cvProfile, cvSkills } from "@/content/cv";
import styles from "./cv.module.css";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  robots: { index: false, follow: false },
};

function date(value: Date | string) {
  if (value === "present") return "Present";
  return new Intl.DateTimeFormat("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

export default function CV() {
  return (
    <main className={styles.cv}>
      <section className={styles.sheet}>
        <header>
          <Image
            src="/profile-photo.webp"
            alt={profile.name}
            width={120}
            height={120}
            className={styles.portrait}
            priority
          />
          <div>
            <p className={styles.eyebrow}>
              ENGINEERING · AI PRODUCTS · CLOUD PLATFORMS
            </p>
            <h1>{profile.name}</h1>
            <p className={styles.role}>{profile.title}</p>
            <p>
              {profile.location} ·{" "}
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
            <p className={styles.links}>
              <a href="https://ragibsmajic.com">ragibsmajic.com</a> ·{" "}
              <a href={profile.social.linkedin}>LinkedIn</a> ·{" "}
              <a href={profile.social.github}>GitHub</a>
            </p>
          </div>
        </header>
        <h2>Profile</h2>
        {cvProfile.map((paragraph) => (
          <p className={styles.summary} key={paragraph}>
            {paragraph}
          </p>
        ))}
        <h2>Core skills</h2>
        <dl className={styles.skills}>
          {cvSkills.map((skill) => (
            <div key={skill.name}>
              <dt>{skill.name}</dt>
              <dd>{skill.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
        <footer>
          {profile.name} · Profile & skills <span>01 / 03</span>
        </footer>
      </section>
      <section className={styles.sheet}>
        <div className={styles.continuation}>
          <strong>{profile.name}</strong>
          <span>{profile.title}</span>
        </div>
        <h2>Experience</h2>
        {experiences.map((company) => (
          <div key={company.id}>
            {company.roles.map((role) => (
              <article key={role.id} className={styles.job}>
                <div className={styles.jobHeading}>
                  <h3>{role.title}</h3>
                  <span>
                    {date(role.startDate)} - {date(role.endDate)}
                  </span>
                </div>
                <p className={styles.company}>
                  {company.company} · {company.location}
                </p>
                <ul>
                  {role.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        ))}
        <footer>
          {profile.name} · Experience <span>02 / 03</span>
        </footer>
      </section>
      <section className={styles.sheet}>
        <div className={styles.continuation}>
          <strong>{profile.name}</strong>
          <span>{profile.title}</span>
        </div>
        <h2>Selected engineering work</h2>
        {projects.map((project) => (
          <article key={project.id} className={styles.project}>
            <h3>{project.name}</h3>
            <p className={styles.company}>
              {project.timeframe} · {project.year}
            </p>
            <p>{project.description}.</p>
            <p className={styles.stack}>
              {project.technologies.slice(0, 7).join(" · ")}
            </p>
            <p>
              <strong>Outcome</strong> · {project.outcome}
            </p>
          </article>
        ))}
        <h2>Education</h2>
        {education.map((item) => (
          <article key={item.id} className={styles.education}>
            <h3>
              {item.degree} · {item.fieldOfStudy}
            </h3>
            <p>
              {item.institution} · {String(item.startDate)} -{" "}
              {String(item.endDate)}
            </p>
          </article>
        ))}
        <h2>Languages</h2>
        <p>
          {languages
            .map((item) => `${item.name} (${item.proficiency})`)
            .join(" · ")}
        </p>
        <p className={styles.portfolio}>
          Case studies and further details ·{" "}
          <a href="https://ragibsmajic.com/#projects">ragibsmajic.com</a>
        </p>
        <footer>
          {profile.name} · Selected work & education <span>03 / 03</span>
        </footer>
      </section>
    </main>
  );
}
