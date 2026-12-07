// Hackathon case-study content.
// Keep this file separate from the page so project details are easy to update.

export const HACKATHON_PROJECT = {
  title: "Sports Management Platform",
  event: "Build for Syria Hackathon",
  date: "2026-08-22",
  duration: "7 hours",
  role: "Frontend Developer",
  projectType: "Team Project",
  delivery: "First MVP Release",
  coverage: "95%",
  coverageLabel: "Challenge requirements addressed",
  coverageNote: "Team-estimated coverage of the challenge requirements.",

  // Replace these placeholder URLs with your actual links.
  githubUrl: "https://github.com/Mohamedmh3/hackathon",
  linkedInUrl: "https://lnkd.in/p/ey2bV-4z",

  introduction:
    "A team-based hackathon project developed in response to a real-world technical challenge presented by Syria's Ministry of Sports and Youth.",

  summary:
    "Our goal was to build a centralized digital platform that makes it easier to manage sports organizations, athletes, clubs, and professional records.",

  challenge:
    "Managing sports organizations involves handling interconnected information across athletes, clubs, transfers, contracts, and membership requests. The challenge was to bring these processes into one organized platform, making information easier to manage while providing appropriate access and administrative control for different user types.",

  features: [
    {
      number: "01",
      title: "Athlete & Club Management",
      description:
        "Organizing athlete profiles, club information, and their related records.",
      icon: "users",
    },
    {
      number: "02",
      title: "Career & Transfer Tracking",
      description:
        "Managing professional histories and player transfers between clubs.",
      icon: "transfer",
    },
    {
      number: "03",
      title: "Contract Management",
      description:
        "Keeping track of contracts and membership requests through a centralized workflow.",
      icon: "document",
    },
    {
      number: "04",
      title: "Role-Based Access",
      description:
        "Supporting four account types: Super Admin, Club, Player, and Regular User.",
      icon: "shield",
    },
    {
      number: "05",
      title: "Administrative Dashboard",
      description:
        "Bringing management views, statistics, and search functionality into one place.",
      icon: "chart",
    },
  ],

  contributions: [
    {
      number: "01",
      title: "Technical Planning & Structure",
      description:
        "Contributed to the initial technical planning and helped establish the overall project structure and frontend organization.",
      icon: "planning",
    },
    {
      number: "02",
      title: "Frontend Development",
      description:
        "Built the main application interfaces, pages, and reusable UI components using React, TypeScript, Tailwind CSS, and shadcn/ui.",
      icon: "code",
    },
    {
      number: "03",
      title: "Dashboard & Data Integration",
      description:
        "Developed dashboard and statistics interfaces that primarily relied on data supplied by the backend and Supabase rather than static mock data.",
      icon: "dashboard",
    },
    {
      number: "04",
      title: "Testing, Debugging & Problem Solving",
      description:
        "Tested application flows, identified unexpected behavior, investigated issues, and implemented fixes during the development process.",
      icon: "testing",
    },
  ],

  techStack: [
    {
      title: "Frontend",
      description: "Application interface and component development",
      items: ["React", "Vite", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    },
    {
      title: "Backend",
      description: "Server-side application and API layer",
      items: ["Node.js", "Express.js", "TypeScript"],
    },
    {
      title: "Database & Platform",
      description: "Data storage and database workflows",
      items: ["Supabase", "SQL"],
    },
  ],

  engineering: [
    {
      title: "Structured Supabase Schema",
      description:
        "The repository includes SQL scripts for setting up the MVP database schema.",
    },
    {
      title: "Transfer Workflow Function",
      description:
        "A dedicated SQL file defines a database function for the transfer workflow.",
    },
    {
      title: "Seed Data Scripts",
      description:
        "The project includes scripts for Syrian sports demo data and extended demo records.",
    },
    {
      title: "Backend Tests & Environment Safety",
      description:
        "The README documents a backend test command and notes that environment files are excluded from Git.",
    },
  ],

  learnings: [
    "Breaking a broad real-world challenge into a focused MVP scope.",
    "Establishing a clear frontend structure under a strict deadline.",
    "Building data-driven interfaces around backend-provided information.",
    "Collaborating, debugging, and prioritizing work under time constraints.",
  ],
  galleryProducts: [
    {
      src: "/images/hackathon/hackathon-7.jpeg",
      alt: "administrative dashboard with player, club, and contract statistics.",
      title: "Administrative Dashboard",
      description:
        "A centralized overview of platform information and administrative activities.",
    },
    {
      src: "/images/hackathon/hackathon-8.jpeg",
      alt: "Visual insights into sports data, statistics, and activity across the platform.",
      title: "Sports Statistics",
      description:
        "Visual insights into sports data, statistics, and activity across the platform.",
    },
    {
      src: "/images/hackathon/hackathon-4.jpeg",
      alt: "Contract management screen with player agreements and transfer controls.",
      title: "Contract Management",
      description:
        "Managing player agreements and contract records through a structured administrative interface.",
    },
  ],
  galleryHackathon: [
    {
      src: "/images/hackathon/hackathon-9.jpeg",
      alt: "Team collaboration session with brainstorming and planning.",
      title: "Team Collaboration",
      description:
        "Working together to plan, develop, and refine our solution under a tight deadline.",
    },
    {
      src: "/images/hackathon/hackathon-10.jpeg",
      alt: "Team members working on the final stretch of the hackathon challenge.",
      title: "The Final Hour",
      description:
        "The final stretch of the challenge, as our team worked to bring the MVP together before the deadline.",
    },
    {
      src: "/images/hackathon/hackathon-11.jpeg",
      alt: "Team members presenting their project during the showcase.",
      title: "Project Showcase",
      description:
        "Sharing ideas and showcasing the results of our work during the event.",
    },
  ],
};
