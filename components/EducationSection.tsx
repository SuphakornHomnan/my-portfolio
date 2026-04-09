import Image from "next/image";
import { FC } from "react";
import { convertDateTime } from "../util/handle-date";
import { EducationInfo } from "../interfaces";
import { infoList } from "../util/constant/detail.constant";
import { SectionTitle } from "./About";

export const Educations: FC = () => (
  <section id="education" className="py-12 sm:py-16">
    <SectionTitle title="Education" />
    <div className="mt-6 flex flex-col gap-4 lg:mt-8">
      {infoList.map((item) => (
        <EducationCard key={item.title} {...item} />
      ))}
    </div>
  </section>
);

const EducationCard: FC<EducationInfo> = ({ logo, title, degree, startDate, endDate, grade }) => (
  <div className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:flex-row sm:items-start sm:gap-5 sm:p-6">
    {/* Logo */}
    <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-xl border border-gray-100 sm:h-14 sm:w-14">
      <Image src={logo} alt={title} layout="fill" objectFit="cover" />
    </div>

    {/* Content */}
    <div className="flex flex-1 flex-col gap-1 min-w-0">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="font-semibold text-navy leading-snug">{title}</p>
        <span className="flex-shrink-0 rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand whitespace-nowrap">
          GPA / Grade: {grade}
        </span>
      </div>
      <p className="text-sm text-muted">{degree}</p>
      <p className="text-xs text-muted">{convertDateTime(startDate, endDate)}</p>
    </div>
  </div>
);
