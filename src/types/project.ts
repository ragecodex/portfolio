export type Project = {
  id: string;
  name: string;
  description: string;
  challenge: string;
  solution: string;
  outcome?: string;
  technologies: string[];
  timeframe?: string;
  year?: number;
  architecture?: string[];
  engineeringDecisions?: string[];
  image?: string;
  url?: string;
  githubUrl?: string;
};
