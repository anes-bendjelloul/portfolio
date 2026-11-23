// Edit this file to update personal details shown across the site.
import type { StaticImageData } from "next/image";
import portraitImage from "@/app/images/anesimage.jpeg";

export const profile = {
  name: "Anes",
  role: "Computer Science Student",
  school: "Higher National School of Computer Science (ESI)",
  schoolShort: "ESI",
  headline: "Turning ideas into meaningful digital experiences.",
  intro:
    "I'm a Computer Science student passionate about software engineering, artificial intelligence, and building solutions to real-world problems.",
  // Set to null to show a placeholder instead of the photo.
  portrait: portraitImage as StaticImageData | null,
  email: "aneskingfu359@gmail.com",
  github: "https://github.com/anes-bendjelloul",
  linkedin: "https://www.linkedin.com/in/anes-bendjelloul-790163334/",
};

export const interests = [
  {
    title: "Software Engineering",
    text: "Clean architecture, maintainable code and teamwork.",
  },
  {
    title: "Artificial Intelligence",
    text: "Understanding how models learn, and putting them to use.",
  },
  {
    title: "Computer Vision",
    text: "Teaching software to make sense of images and video.",
  },
  {
    title: "Web Development",
    text: "Fast, accessible interfaces that feel considered.",
  },
  {
    title: "Problem Solving",
    text: "Breaking hard problems into steps that can be solved.",
  },
] as const;

export const identityLabels = [
  "Computer Science Student",
  "Software Developer",
  "Tech Enthusiast",
  "Problem Solver",
] as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;
