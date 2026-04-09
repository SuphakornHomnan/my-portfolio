import Image from "next/image";
import { FC } from "react";
import { CertificateItem } from "../interfaces";
import { certificateItemsOne } from "../util/constant/detail.constant";
import { SectionTitle } from "./About";

export const Certificates: FC = () => (
  <section id="certifications" className="py-12 sm:py-16">
    <SectionTitle title="Certifications" />
    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3">
      {certificateItemsOne.map((cert) => (
        <CertCard key={cert.title} {...cert} />
      ))}
    </div>
  </section>
);

const CertCard: FC<CertificateItem> = ({ title, logo, company, date, links, credentialId }) => (
  <div className="group flex flex-col rounded-2xl bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:bg-card-dark">
    <div className="flex items-center gap-3">
      <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg border border-gray-100">
        <Image src={logo} alt={company} layout="fill" objectFit="cover" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-semibold text-muted">{company}</p>
        <p className="text-xs text-muted">Issued by {date}</p>
      </div>
    </div>

    <p className="mt-3 flex-1 text-sm font-medium leading-snug text-navy dark:text-white">{title}</p>

    {credentialId && (
      <p className="mt-1.5 text-xs text-muted">ID: {credentialId}</p>
    )}

    <a
      href={links}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-4 inline-flex items-center gap-1.5 self-start rounded-full border border-brand px-4 py-1.5 text-xs font-semibold text-brand transition-all duration-200 hover:bg-brand hover:text-white"
    >
      Show Credential
      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2.5}>
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  </div>
);
