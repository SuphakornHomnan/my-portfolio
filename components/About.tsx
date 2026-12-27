import Image from "next/image";
import { FC, ReactElement } from "react";
import { Certificates } from "./CertificateSection";
import { Experiences } from "./Experience";
import { Educations } from "./EducationSection";
import { Projects } from "./Project";
import { QuickLink } from "../interfaces";
import {
  quickLinks,
  headerDetail,
  description,
} from "../util/constant/detail.constant";

const SOCIAL_ICONS: Record<string, ReactElement> = {
  Github: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.031 1.531 1.031.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.026 2.747-1.026.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2z" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57A1.46 1.46 0 0 1 14.38 12.11A1.46 1.46 0 0 1 15.84 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  ),
  Email: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  ),
};

const SKILL_TAGS: { category: string; items: string[] }[] = [
  {
    category: "Analytics Tools",
    items: ["Microsoft Excel", "Microsoft Power BI", "BigQuery", "PostgreSQL", "MongoDB", "dbt", "Looker Studio", "Tableau", "Supermetrics", "Windsor.ai"],
  },
  {
    category: "Programming",
    items: ["SQL", "Python", "Pandas", "Flask", "Django", "Scikit-learn", "R", "TypeScript", "React", "NestJS", "Bash"],
  },
  {
    category: "Tools & Cloud",
    items: ["GCP", "AWS", "DigitalOcean", "Docker", "Git", "Jira", "Microsoft Powerpoint"],
  },
];

export const SectionTitle: FC<{ title: string }> = ({ title }) => (
  <div className="flex items-center gap-4">
    <h2 className="text-2xl font-bold text-navy dark:text-white">{title}</h2>
    <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
  </div>
);

const HeroSection: FC = () => (
  <section
    id="home"
    className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center gap-10 py-12 md:flex-row md:gap-16 lg:gap-20"
  >
    {/* Photo — shown first on mobile, second on desktop */}
    <div className="relative flex flex-shrink-0 items-center justify-center order-first md:order-last">
      <div className="animate-blob absolute h-52 w-52 bg-brand sm:h-64 sm:w-64 lg:h-80 lg:w-80" />
      <div className="relative z-10 h-44 w-44 overflow-hidden rounded-blob shadow-2xl sm:h-56 sm:w-56 lg:h-72 lg:w-72">
        <Image
          src={headerDetail.profile}
          alt={headerDetail.profileAlt}
          layout="fill"
          objectFit="cover"
          priority
        />
      </div>
    </div>

    {/* Text content */}
    <div className="flex-1 animate-fade-up text-center md:text-left">
      <span className="mb-4 inline-block rounded-full bg-brand-light px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand dark:bg-brand/20">
        Available for work
      </span>
      <h1 className="mt-4 text-4xl font-extrabold leading-tight text-navy dark:text-white sm:text-5xl lg:text-6xl">
        Hi, I&apos;m{" "}
        <span className="text-brand">{headerDetail.title.split(" ")[0]}</span>{" "}
        <span className="animate-waving-hand inline-block">&#128075;&#127995;</span>
      </h1>
      <p className="mt-2 text-xl font-semibold text-navy-light dark:text-gray-300 sm:text-2xl lg:text-3xl">
        {headerDetail.subtitle}
      </p>
      <p className="mt-5 mx-auto max-w-lg text-sm leading-relaxed text-muted dark:text-gray-400 sm:text-base md:mx-0">
        {description.trim()}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
        <a
          href="mailto:supakornhomnan@gmail.com"
          className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition-all duration-200 hover:bg-brand-dark"
        >
          Get in Touch
        </a>
        <a
          href="https://github.com/SuphakornHomnan"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border-2 border-brand px-6 py-3 text-sm font-semibold text-brand transition-all duration-200 hover:bg-brand hover:text-white"
        >
          View GitHub
        </a>
      </div>
      <div className="mt-6 flex justify-center gap-3 md:justify-start">
        {quickLinks.map((link: QuickLink) => (
          <a
            key={link.text}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.text}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-muted shadow-sm transition-all duration-200 hover:bg-brand hover:text-white hover:shadow-md dark:bg-[#1a1f2e] dark:text-gray-400 dark:hover:bg-brand dark:hover:text-white"
          >
            {SOCIAL_ICONS[link.text]}
          </a>
        ))}
      </div>
    </div>
  </section>
);

const AboutSection: FC = () => (
  <section id="about" className="py-12 sm:py-16">
    <SectionTitle title="About Me" />
    <div className="mt-6 grid grid-cols-1 gap-5 lg:mt-8 lg:grid-cols-3 lg:gap-6">
      {/* Main bio + skills — full width on mobile/tablet, 2/3 on desktop */}
      <div className="rounded-2xl bg-white p-6 shadow-sm dark:bg-card-dark sm:p-8 lg:col-span-2">
        <p className="text-sm leading-relaxed text-muted dark:text-gray-400 sm:text-base">{description.trim()}</p>
        <div className="mt-6 flex flex-col gap-4">
          {SKILL_TAGS.map((group) => (
            <div key={group.category}>
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-muted dark:text-gray-500">
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((tag) => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick info sidebar — full width on mobile/tablet, 1/3 on desktop */}
      <div className="rounded-2xl bg-white p-6 shadow-sm dark:bg-[#1a1f2e] sm:p-8">
        <h4 className="mb-5 text-xs font-bold uppercase tracking-widest text-muted dark:text-gray-500">
          Quick Info
        </h4>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {[
            { label: "Location", value: "Bangkok, Thailand" },
            { label: "Role", value: headerDetail.subtitle },
            { label: "Experience", value: "3 Years" },
            { label: "Education", value: "MSc Business Analytics, University of Bath" },
          ].map((item) => (
            <li key={item.label} className="flex flex-col gap-0.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted dark:text-gray-500">
                {item.label}
              </span>
              <span className="text-sm font-medium text-navy dark:text-gray-200">{item.value}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-col gap-2">
          {quickLinks.map((link: QuickLink) => (
            <a
              key={link.text}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-gray-100 px-4 py-2.5 text-sm font-medium text-navy transition-all duration-200 hover:border-brand hover:text-brand dark:border-gray-700 dark:text-gray-300 dark:hover:border-brand dark:hover:text-brand"
            >
              <span className="text-brand">{SOCIAL_ICONS[link.text]}</span>
              {link.text}
            </a>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export const PageComponents: FC = () => (
  <>
    <HeroSection />
    <AboutSection />
    <Educations />
    <Experiences />
    <Projects />
    <Certificates />
    <footer className="py-10 text-center text-sm text-muted dark:text-gray-500">
      &copy; {new Date().getFullYear()} Suphakorn Homnan &middot; Built with Next.js &amp; TypeScript
    </footer>
  </>
);
