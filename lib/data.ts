// All portfolio content lives here. Edit this file to update the site.

import { experiencePeriod, experienceStartLabel } from "./experience";
import facts from "./profile-facts.json";
import projectFacts from "./project-facts.json";

export const hrmsWork = projectFacts.office[0];
const posFacts = projectFacts.office[1];
const f2homeFacts = projectFacts.personal[0];
const arogyaFacts = projectFacts.personal[1];

export const profile = {
  name: "Maruthi Yenumula",
  role: "Java Full Stack Developer",
  location: "Hyderabad, India",
  email: facts.email,
  github: "https://github.com/maruthi-user",
  linkedin: "https://www.linkedin.com/in/maruthi-y-5512a4423",
  photo: "/profile-office.png" as string | null,
  // Put the updated resume PDF in /public and set e.g. "/Maruthi_Yenumula_Resume.pdf".
  // While this is null the "Download resume" buttons are hidden.
  resumeUrl: "/Maruthi_Yenumula_Resume.pdf" as string | null,
  tagline:
    "I build React interfaces, Spring Boot APIs and PostgreSQL integrations for HRMS and POS applications at First Partner Consulting.",
  about: [
    `I'm an MCA graduate (2025) and a ${facts.employmentRole} at First Partner Consulting, Hyderabad, since ${experienceStartLabel}. I build employee and HR workflows, develop Task Management APIs and interfaces, and contribute to POS billing and stock validation.`,
    "I connect interfaces to REST APIs using Swagger contracts, work with PostgreSQL, use Git and GitHub, and deploy applications on AWS and DigitalOcean. Outside work, I build F2Home, an e-commerce learning project, and explore accessible healthcare interfaces through Arogya Mitra.",
  ],
};

export const experience = {
  company: "First Partner Consulting",
  role: facts.employmentRole,
  employmentType: facts.employmentType,
  location: "Hyderabad, India",
  period: experiencePeriod,
  summary:
    "Developing HRMS and POS applications with React, Spring Boot and PostgreSQL, from API integration and workflow validation to deployment on AWS and DigitalOcean.",
  contributions: [
    "Built employee and HR interfaces for attendance, leave, claims, advances and tasks, with users, onboarding, reports and DSR management in the same application.",
    "Developed the Task Management API and interface, with role-aware workflows, activity updates and six planning and tracking views.",
    "Contributed POS counter and floor billing changes, branch-stock availability checks, raw-material selection and manufacturing UI/API improvements.",
  ],
  projects: [
    {
      slug: "hrms",
      name: hrmsWork.name,
      subtitle: "Human Resource Management System · frontend and API integration",
      href: "/case-studies/hrms",
      stack: ["React 19", "Vite", "Redux Toolkit / RTK Query", "Tailwind CSS", "Radix UI", "Spring Boot REST APIs", "Swagger / OpenAPI"],
      bullets: [
        "Built the React screens for Leave and Comp-off, Attendance, Employee Advances, Claims, Daily Status Reports and the HR dashboard, integrated with the Spring Boot REST APIs, and contributed to Users, Onboarding and Reports.",
        "Implemented role-based UI for six roles (Employee, Lead, Approver, HR, Admin, Super Admin): a permission map decides which apps, sidebar modules, tabs and actions each person sees.",
        "Built the approval flows on the client: Pending Approval queues with live count badges, and scoped views (My / Team / All) that match the data scope the backend returns.",
        "Shared building blocks: a reusable data table with column reordering and saved layouts, a generic filter component, server-side pagination, Excel export with error handling, and a processing lock that blocks double submits.",
        "Handled the session end to end: JWT login, automatic logout and a session-expired modal when the token expires or the API returns 401.",
      ],
    },
  ],
};

export type Shot = {
  src: string;
  w: number;
  h: number;
  caption: string;
};

export const posWork = {
  name: posFacts.name,
  subtitle: "Counter sales, floor orders and branch stock.",
  summary: posFacts.summary,
  highlights: posFacts.resumeBullets.map((bullet) => bullet.text),
};

export type Project = {
  slug: string;
  name: string;
  tag: string;
  year: string;
  pitch: string;
  coreTechnologies: string[];
  why: string;
  highlights: string[];
  status: string;
  decision: string;
  nextStep: string;
  stack: string[];
  repo: string;
  live: string | null;
  shots: Shot[];
  phone?: boolean;
};

export const projects: Project[] = [
  {
    slug: "f2home",
    name: f2homeFacts.name,
    tag: "Full-stack marketplace",
    year: "2026",
    pitch: f2homeFacts.summary,
    coreTechnologies: f2homeFacts.coreTechnologies,
    why: "Local farmers lose a large share of the price to middlemen. I wanted a simple marketplace that works for farmers with only a phone number.",
    highlights: [
      "OTP-verified registration and password sign-in, with BCrypt password hashing, JWT access tokens, rotating refresh tokens and rate-limited OTP requests.",
      "Separate farmer, customer and admin experiences: product listings, cart, checkout quotes, order placement, farmer decisions, saved delivery addresses and farm delivery settings, connected to Spring Boot APIs.",
      "Perishables (vegetables and fruits) auto-expire after 48 hours, so stale listings never reach customers.",
      "PostgreSQL schema under Flyway migrations, springdoc OpenAPI docs, JUnit tests, Actuator health checks, Spring profiles and GitHub Actions CI.",
      "Dockerised API served together with the built React app from one deploy. Dark mode included.",
    ],
    status:
      "Personal full-stack learning project. The current source includes PostgreSQL-backed products and orders, checkout validation, stock updates, farmer approval and order fulfillment workflows.",
    decision: "The server calculates checkout quotes and checks stock before placing an order. An idempotency key and database transaction prevent a repeated checkout attempt from creating a second order, while ownership checks limit each customer to their own orders.",
    nextStep: "Continue validating the order lifecycle, delivery rules and concurrent checkout behavior before wider use.",
    stack: [
      "Java 17",
      "Spring Boot",
      "Spring Security",
      "JPA",
      "PostgreSQL",
      "Flyway",
      "React 19",
      "Redux Toolkit",
      "RTK Query",
      "Vite",
      "Docker",
      "GitHub Actions",
    ],
    repo: f2homeFacts.repo,
    live: f2homeFacts.live,
    shots: [
      { src: "/projects/f2home/marketplace.webp", w: 1600, h: 799, caption: "Marketplace with category filters and live counts" },
      { src: "/projects/f2home/signup.webp", w: 1600, h: 797, caption: "Sign-up: phone number, role choice, then OTP verification" },
      { src: "/projects/f2home/cart.webp", w: 1600, h: 801, caption: "Customer cart with minimum items and minimum value rules" },
      { src: "/projects/f2home/farmer-marketplace.webp", w: 1600, h: 795, caption: "Farmer view of their own live listings" },
      { src: "/projects/f2home/farmer-orders.webp", w: 1600, h: 799, caption: "Farmer order requests: accept or reject (dark mode)" },
      { src: "/projects/f2home/my-farm.webp", w: 1600, h: 795, caption: "My Farm: sales, revenue and listing status" },
      { src: "/projects/f2home/delivery-settings.webp", w: 1600, h: 724, caption: "Delivery settings: farm location, radius and delivery days" },
    ],
  },
  {
    slug: "arogya-mitra",
    name: arogyaFacts.name,
    tag: "Healthcare development project",
    year: "2026",
    pitch: arogyaFacts.summary,
    coreTechnologies: arogyaFacts.coreTechnologies,
    why: "Health information is hard to reach for low-literacy users. Every screen uses large icons, spoken prompts and one clear action.",
    highlights: [
      "Telugu and English, with recorded voice prompts and a speaker button on every screen.",
      "Voice search in te-IN: say a symptom, a medicine or \"108\".",
      "Symptom picker with highlighted danger signs that route straight to the 108 emergency screen.",
      "Nearby providers sorted by open status and distance, one-tap call, and slot booking with a My bookings list.",
      "The current source adds React interfaces, a Spring Boot backend, PostgreSQL support, patient registration, provider onboarding and role-scoped booking APIs.",
    ],
    status:
      "The current source is a full-stack development project with patient, provider, verifier and admin workflows. The public demo is separate from the local backend; it does not establish real healthcare availability.",
    decision: "Recorded prompts and a speaker button make the interface usable without relying only on reading. Voice search adds a second input option; icons and touch controls remain available when speech recognition is unavailable.",
    nextStep: "Validate the complete patient and provider flows with Telugu-speaking users and verify backend deployment before inviting real bookings.",
    stack: ["React.js", "JavaScript", "Spring Boot", "PostgreSQL", "Spring Security", "Web Speech API", "Flyway"],
    repo: arogyaFacts.repo,
    live: arogyaFacts.live,
    phone: true,
    shots: [
      { src: "/projects/arogya/home.webp", w: 638, h: 991, caption: "Home: emergency 108, doctor, medicine, bookings" },
      { src: "/projects/arogya/language.webp", w: 800, h: 419, caption: "Choose Telugu or English" },
      { src: "/projects/arogya/village.webp", w: 800, h: 718, caption: "Pick your village" },
      { src: "/projects/arogya/symptoms.webp", w: 649, h: 956, caption: "Symptoms and highlighted danger signs" },
      { src: "/projects/arogya/doctors.webp", w: 660, h: 954, caption: "Nearby doctors with call and book buttons" },
      { src: "/projects/arogya/booking.webp", w: 648, h: 980, caption: "Choose a day and time slot" },
    ],
  },
];

// Seven core skill groups, shared with the downloadable resume.
export const skills = facts.coreSkills;

export const education = [
  {
    short: "MCA",
    degree: "Master of Computer Applications (MCA)",
    school: "Mohan Babu University, Tirupati",
    period: "2023 – 2025",
  },
  {
    short: "B.Sc Computer Science",
    degree: "Bachelor of Science in Computer Science",
    school: "Acharya Nagarjuna University, Guntur",
    period: "2020 – 2023",
  },
];
