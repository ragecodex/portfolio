import { cvSkills } from "@/content/cv";
import { technologies } from "@/content/technologies";
import Image from "next/image";

const iconNames: Record<string, string> = {
  ".NET": ".NET Core",
  MSSQL: "MSSQL Server",
  "AWS (primary)": "AWS",
  "GCP (additional)": "Google Cloud",
  "Azure (additional)": "Azure",
  "OpenAI Codex": "Codex",
};

const iconsByName = new Map(technologies.map((tech) => [tech.name, tech]));

export default function Technologies() {
  return (
    <section id="skills" className="section-container">
      <h2 className="text-4xl font-bold text-gray-100 mb-7 text-center">
        Engineering, AI &amp; Tools
      </h2>
      <div className="max-w-5xl mx-auto divide-y divide-gray-800">
        {cvSkills.map((group) => (
          <div
            key={group.name}
            className="grid gap-2 py-3 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-x-4"
          >
            <h3 className="pt-1 text-sm font-semibold text-gray-100">
              {group.name}
            </h3>
            <div>
              <ul role="list" className="flex flex-wrap gap-1.5">
                {group.items.map((name) => {
                  const tech = iconsByName.get(iconNames[name] ?? name);
                  return (
                    <li
                      key={name}
                      className="inline-flex max-w-full items-center gap-1.5 rounded-md bg-gray-800/65 px-2 py-1 text-xs leading-snug text-gray-300"
                    >
                      {tech && (
                        <Image
                          src={tech.icon}
                          alt=""
                          width={14}
                          height={14}
                          className={`shrink-0 object-contain ${tech.lightOnDark ? "invert brightness-200" : ""}`}
                        />
                      )}
                      <span>{name}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
