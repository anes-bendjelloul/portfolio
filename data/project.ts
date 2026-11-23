// The single project featured on the portfolio. Edit freely.
import type { StaticImageData } from "next/image";
import landingPage from "@/app/images/landingpage.png";
import analyticsDashboard from "@/app/images/analytics-dashboard.png.png";

export type ProjectFeature = {
  title: string;
  description: string;
  icon: "submit" | "plagiarism" | "ai" | "feedback" | "forum" | "insights";
};

export type ProjectScreenshot = {
  caption: string;
  alt: string;
  src: StaticImageData;
};

export const project = {
  name: "ESICodeHub",
  tagline: "An academic code-sharing platform built within ESI.",
  description:
    "An academic code-sharing platform developed within ESI to facilitate collaboration between students and professors.",
  context: "Higher National School of Computer Science (ESI)",
  type: "Team project",
  role: "Frontend development & UI/UX design",
  // Optional: set to a URL to show a link on the project page.
  repoUrl: null as string | null,
  liveUrl: null as string | null,

  problem: {
    title: "A shared place for code, feedback and academic integrity.",
    paragraphs: [
      "Students and professors need to exchange code in a way that supports learning: submitting work, receiving feedback, asking questions and keeping originality in check.",
      "ESICodeHub brings these needs together in a single platform designed for the academic setting, so collaboration between students and professors happens in one place.",
    ],
  },

  features: [
    {
      title: "Code submissions",
      description: "Students submit their code to the platform for review.",
      icon: "submit",
    },
    {
      title: "Plagiarism detection & reports",
      description: "Submissions are checked and summarised in reports.",
      icon: "plagiarism",
    },
    {
      title: "AI-generated references",
      description: "AI produces reference material to compare and learn from.",
      icon: "ai",
    },
    {
      title: "Professor feedback",
      description: "Professors give feedback directly on submitted work.",
      icon: "feedback",
    },
    {
      title: "Forum & Q&A",
      description: "A space for questions, answers and discussion.",
      icon: "forum",
    },
    {
      title: "Insights & analytics",
      description: "Overviews that help understand activity on the platform.",
      icon: "insights",
    },
  ] satisfies ProjectFeature[],

  technologies: [
    "Next.js",
    "TypeScript",
    "Django",
    "PostgreSQL",
    "Redis",
    "Celery",
  ],

  contribution: {
    summary:
      "I worked on the frontend and the UI/UX design of the platform as part of a team.",
    points: [
      "Frontend development with Next.js and TypeScript",
      "UI/UX design of the platform's interface",
      "Collaboration with teammates working on the backend and AI features",
    ],
  },

  screenshots: {
    landing: {
      caption: "Landing page",
      alt: "ESICodeHub landing page: the academic code platform for the next generation of engineers",
      src: landingPage,
    },
    analytics: {
      caption: "Professor insights: AI detection summary and assignment performance",
      alt: "ESICodeHub professor insights page showing an AI detection summary and an assignment performance table",
      src: analyticsDashboard,
    },
  } satisfies Record<string, ProjectScreenshot>,
};
