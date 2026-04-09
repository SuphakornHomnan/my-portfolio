import Image from "next/image";
import { FC, Fragment, useState } from "react";
import { convertDateTime } from "../util/handle-date";
import { ExperienceInfo } from "../interfaces";
import { experiencesInfo } from "../util/constant/detail.constant";
import { SectionTitle } from "./About";

export const Experiences: FC = () => (
  <section id="experience" className="py-16">
    <SectionTitle title="Work Experience" />
    <div className="mt-8 flex flex-col gap-4">
      {experiencesInfo.map((exp) => (
        <ExperienceCard key={exp.company} {...exp} />
      ))}
    </div>
  </section>
);

const ExperienceCard: FC<ExperienceInfo> = ({
  img, position, company, startDate, endDate, location, description, skills, link,
}) => {
  const [expanded, setExpanded] = useState(false);
  const lines = description.trim().split("\n").map((l) => l.trim()).filter(Boolean);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start gap-5">
        <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl border border-gray-100">
          <Image src={img} alt={company} layout="fill" objectFit="cover" />
        </div>
        <div className="flex-1 min-w-0">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-navy transition-colors duration-150 hover:text-brand"
          >
            {position}
          </a>
          <p className="mt-0.5 text-sm font-medium text-muted">{company}</p>
          <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted">
            <span>{convertDateTime(startDate, endDate)}</span>
            <span className="h-1 w-1 rounded-full bg-gray-300" />
            <span>{location}</span>
          </div>
        </div>
      </div>

      {description && (
        <div className="mt-4 text-sm text-muted">
          {(expanded ? lines : lines.slice(0, 2)).map((line, i) => (
            <Fragment key={i}>
              <p className="mt-1">{line}</p>
            </Fragment>
          ))}
          {lines.length > 2 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="mt-2 text-xs font-semibold text-brand hover:underline"
            >
              {expanded ? "Show less ↑" : `Show more (${lines.length - 2} more) ↓`}
            </button>
          )}
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {skills.trim().split(",").map((s) => s.trim()).filter(Boolean).map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-brand-light px-3 py-1 text-xs font-medium text-brand"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};
