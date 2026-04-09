import Image from "next/image";
import { FC } from "react";
import { ProjectInfo } from "../interfaces";
import { projectsInfo } from "../util/constant/detail.constant";
import { SectionTitle } from "./About";

export const Projects: FC = () => (
  <section id="projects" className="py-12 sm:py-16">
    <SectionTitle title="Projects" />
    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-8 lg:gap-5">
      {projectsInfo.map((project) => (
        <ProjectCard key={project.title} {...project} />
      ))}
    </div>
  </section>
);

const ProjectCard: FC<ProjectInfo> = ({ title, logo, company, startDate, endDate, description, skills, link }) => (
  <a
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    className="group flex flex-col rounded-2xl bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-6"
  >
    <div className="flex items-center gap-3 sm:gap-4">
      <div className="relative h-11 w-11 flex-shrink-0 overflow-hidden rounded-xl border border-gray-100 sm:h-12 sm:w-12">
        <Image src={logo} alt={company} layout="fill" objectFit="cover" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-xs font-semibold uppercase tracking-wider text-muted">{company}</p>
        <p className="text-xs text-muted">{startDate} → {endDate}</p>
      </div>
    </div>

    <h3 className="mt-4 text-sm font-bold leading-snug text-navy transition-colors duration-150 group-hover:text-brand">
      {title}
    </h3>

    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted">
      {description.trim().split("\n").map((l) => l.trim()).filter(Boolean).join(" ")}
    </p>

    <div className="mt-4 flex flex-wrap gap-2">
      {skills.trim().split(",").map((s) => s.trim()).filter(Boolean).map((skill) => (
        <span key={skill} className="rounded-full bg-brand-light px-3 py-1 text-xs font-medium text-brand">
          {skill}
        </span>
      ))}
    </div>

    <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-brand">
      View Project
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2.5}>
        <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  </a>
);
