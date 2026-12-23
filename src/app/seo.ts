import { profile } from "@/content/profile";
import { experiences } from "@/content/experience";
import { education } from "@/content/education";
import { siteUrl } from "./site";

export function getProfilePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: siteUrl,
    mainEntity: {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profile.name,
      jobTitle: profile.title,
      description: profile.tagline,
      email: profile.email,
      url: siteUrl,
      sameAs: Object.values(profile.social).filter(Boolean),
      worksFor: experiences.flatMap(({ company, companyUrl, roles }) =>
        roles.map(({ title, startDate, endDate }) => ({
          "@type": "EmployeeRole",
          roleName: title,
          startDate,
          ...(endDate === "present" ? {} : { endDate }),
          worksFor: {
            "@type": "Organization",
            name: company,
            url: companyUrl,
          },
        }))
      ),
      alumniOf: education.map(({ institution, institutionUrl, startDate, endDate }) => ({
        "@type": "Role",
        startDate,
        endDate,
        alumniOf: {
          "@type": "EducationalOrganization",
          name: institution,
          url: institutionUrl,
        },
      })),
      hasCredential: education.map(({ degree, fieldOfStudy }) => ({
        "@type": "EducationalOccupationalCredential",
        name: `${degree} in ${fieldOfStudy}`,
        credentialCategory: degree,
      })),
    },
  };
}
