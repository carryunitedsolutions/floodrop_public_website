import Link from 'next/link';
import {readFileSync} from 'node:fs';
import path from 'node:path';
import type {ReactNode} from 'react';
import {SiteHeader} from '@/components/layout/site-header';

export type LegalDocumentSource = {
  file: string;
  label: string;
};

type LegalPageProps = {
  action?: {description: string; href: string; label: string};
  description: string;
  documents: readonly LegalDocumentSource[];
  title: string;
};

type ParsedSection = {
  heading: string;
  id: string;
  paragraphs: string[];
};

type ParsedDocument = {
  company: string;
  sections: ParsedSection[];
  status: string;
  title: string;
};

const headingPattern = /^(?:\d+\.\s+|Applicable law and preservation of rights$|Contact information$)/;
const electronicRecordNotice =
  'THIS DOCUMENT IS AN ELECTRONIC RECORD IN TERMS OF THE INFORMATION TECHNOLOGY ACT, 2000 AND THE RULES MADE THEREUNDER, AS APPLICABLE, AND THE PROVISIONS PERTAINING TO ELECTRONIC RECORDS IN VARIOUS STATUTES AS AMENDED FROM TIME TO TIME.';

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function toRoman(value: number) {
  const numerals: Array<[number, string]> = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
    [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ];
  let remaining = value;
  let output = '';
  for (const [amount, numeral] of numerals) {
    while (remaining >= amount) {
      output += numeral;
      remaining -= amount;
    }
  }
  return output;
}

function formatHeading(heading: string, index: number) {
  const label = heading.replace(/^\d+\.\s+/, '');
  return `${toRoman(index + 1)}. ${label}`.toUpperCase();
}

function parseDocument(source: LegalDocumentSource, documentIndex: number): ParsedDocument {
  const filePath = path.join(process.cwd(), 'content', 'legal', source.file);
  const blocks = readFileSync(filePath, 'utf8').trim().split(/\n{2,}/).map(block => block.trim()).filter(Boolean);
  const [title = source.label, company = '', status = '', ...body] = blocks;
  const sections: ParsedSection[] = [];

  for (const block of body) {
    if (headingPattern.test(block)) {
      sections.push({
        heading: block,
        id: `document-${documentIndex + 1}-${slugify(block)}`,
        paragraphs: [],
      });
      continue;
    }

    if (sections.length === 0) {
      sections.push({heading: 'Overview', id: `document-${documentIndex + 1}-overview`, paragraphs: []});
    }
    sections.at(-1)?.paragraphs.push(block);
  }

  return {company, sections, status, title};
}

function renderLinkedText(text: string): ReactNode[] {
  const pattern = /(https?:\/\/[^\s;,.]+|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi;
  const output: ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > cursor) output.push(text.slice(cursor, index));
    const value = match[0];
    const external = value.startsWith('http');
    output.push(
      <a
        className="font-semibold text-[#1677c8] underline-offset-2 hover:underline"
        href={external ? value : `mailto:${value}`}
        key={`${index}-${value}`}
        rel={external ? 'noreferrer' : undefined}
        target={external ? '_blank' : undefined}
      >
        {value}
      </a>,
    );
    cursor = index + value.length;
  }

  if (cursor < text.length) output.push(text.slice(cursor));
  return output;
}

export function LegalPage({action, description, documents, title}: LegalPageProps) {
  const parsedDocuments = documents.map(parseDocument);

  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-[#333]">
      <SiteHeader />

      <section className="relative isolate px-5 pb-24 pt-20 sm:px-8 sm:pt-24 lg:pb-36 lg:pt-28">
        <div aria-hidden="true" className="absolute -left-[34rem] top-52 -z-10 hidden h-[30rem] w-[52rem] -rotate-[20deg] rounded-[50%] bg-[#f8efbc]/60 md:block" />
        <div aria-hidden="true" className="legal-dot-pattern absolute right-[8%] top-24 -z-10 hidden h-64 w-44 opacity-55 md:block" />

        <div className="mx-auto max-w-[1140px]">
          <header className="mx-auto mb-7 max-w-4xl text-center sm:mb-8">
            <h1 className="text-[1.35rem] font-bold uppercase leading-8 tracking-[-.015em] text-[#333] sm:text-2xl">
              {title}
            </h1>
            <p className="mt-2 text-lg font-bold text-[#333]">(Parcel)</p>
            <p className="sr-only">{description}</p>
          </header>

          <p className="mb-5 text-[.72rem] font-medium uppercase leading-[1.55] text-[#3f3f3f] sm:text-xs">
            {electronicRecordNotice}
          </p>

          <div className="space-y-14">
            {parsedDocuments.map((document, documentIndex) => (
              <article id={`document-${documentIndex + 1}`} key={document.title}>
                {(parsedDocuments.length > 1 || document.title.toLowerCase() !== title.toLowerCase()) && (
                  <h2 className="mb-4 text-base font-bold uppercase leading-6 text-[#333] sm:text-lg">{document.title}</h2>
                )}

                <div className="mb-6 space-y-1 text-[.72rem] leading-5 text-[#555] sm:text-xs">
                  <p>{document.company}</p>
                  <p className="uppercase">{document.status}</p>
                </div>

                <div className="space-y-7">
                  {document.sections.map((section, sectionIndex) => (
                    <section className="scroll-mt-28" id={section.id} key={section.id}>
                      <h3 className="mb-3 text-[.78rem] font-bold uppercase leading-5 text-[#383838] sm:text-sm">
                        {formatHeading(section.heading, sectionIndex)}
                      </h3>
                      <div className="space-y-3">
                        {section.paragraphs.map((paragraph, paragraphIndex) => (
                          <div className="grid grid-cols-[2.25rem_1fr] gap-1 text-[.76rem] font-normal leading-[1.58] text-[#444] sm:grid-cols-[2.5rem_1fr] sm:text-[.82rem]" key={paragraphIndex}>
                            <span aria-hidden="true" className="tabular-nums text-[#555]">{sectionIndex + 1}.{paragraphIndex + 1}</span>
                            <p>{renderLinkedText(paragraph)}</p>
                          </div>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {action && (
            <div className="mt-14 flex flex-col gap-3 rounded-2xl border border-amber-200 bg-[#fff9e8] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <p className="text-base font-bold text-floodrop-navy">{action.label}</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">{action.description}</p>
              </div>
              <Link className="inline-flex shrink-0 items-center justify-center rounded-xl bg-floodrop-navy px-5 py-3 text-sm font-bold text-white transition hover:bg-floodrop-navy-soft" href={action.href}>
                Open deletion page
              </Link>
            </div>
          )}

          <div className="mt-16 border-t border-black/10 pt-6 text-xs leading-5 text-[#555]">
            <p>
              For questions about these terms or policies, contact{' '}
              <a className="font-semibold text-[#1677c8] hover:underline" href="mailto:support@floodrop.com">support@floodrop.com</a>.
            </p>
            <Link className="mt-3 inline-block font-semibold text-[#333] underline underline-offset-4" href="/">Return to Floodrop</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
