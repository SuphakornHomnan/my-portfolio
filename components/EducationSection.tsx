import Image from "next/image";
import { FC } from "react";
import { convertDateTime } from "../util/handle-date";
import { EducationInfo } from "../interfaces";
import { infoList } from "../util/constant/detail.constant";
import { SectionTitle } from "./About";

export const Educations: FC = () => (
  <section id="education" className="py-16">
    <SectionTitle title="Education" />
    <div className="mt-8 flex flex-col gap-4">
      {infoList.map((item) => (
        <EducationCard key={item.title} {...item} />
      ))}
    </div>
  </section>
);

const EducationCard: FC<EducationInfo> = ({ logo, title, degree, startDate, endDate, grade }) => (
  <div className="flex items-start gap-5 rounded-2xl bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
    <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl border border-gray-100">
      <Image src={logo} alt={title} layout="fill" objectFit="cover" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="font-semibold text-navy">{title}</p>
      <p className="mt-0.5 text-sm text-muted">{degree}</p>
      <p className="mt-1 text-xs text-muted">{convertDateTime(startDate, endDate)}</p>
    </div>
    <span className="flex-shrink-0 rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">
      GPA / Grade: {grade}
    </span>
  </div>
);
