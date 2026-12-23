import { Profile } from "@/types/profile";

export const profile: Profile = {
  name: "Ragib Smajic",
  title: "Senior Software Engineer",
  tagline:
    "Senior backend engineer building distributed systems and AI agents with Node.js, Python, FastAPI, Kubernetes and AWS. Over 8 years of experience delivering maintainable software with a spec-driven, AI-assisted workflow.",
  location: "Sarajevo, Bosnia and Herzegovina",
  email: "ragib@ragibsmajic.com",
  social: {
    linkedin: "https://ba.linkedin.com/in/ragib-smajic",
    github: "https://github.com/ragecodex",
  },
  coreValues: [
    {
      id: "value-focused",
      title: "Value-Focused",
      description:
        "Prioritizing business impact and user outcomes over technical novelty.",
    },
    {
      id: "problem-solver",
      title: "Problem Solver",
      description:
        "Breaking down complex challenges into elegant, maintainable solutions.",
    },
    {
      id: "engineer-mindset",
      title: "Engineer Mindset",
      description:
        "Systematic approach to design, implementation, and optimization.",
    },
    {
      id: "ai-enabled-delivery",
      title: "AI-Enabled Delivery",
      description:
        "I use AI within a disciplined, spec-driven workflow to move from clear requirements to production-quality software faster.",
    },
  ],
};
