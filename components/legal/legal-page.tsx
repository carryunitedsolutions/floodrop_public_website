import {ArrowLeft, FileText} from 'lucide-react';
import Link from 'next/link';
import {readFileSync} from 'node:fs';
import path from 'node:path';
import type {ReactNode} from 'react';
import {SiteFooter} from '@/components/layout/site-footer';
import {SiteHeader} from '@/components/layout/site-header';

export type LegalDocumentSource = {
  file: string;
  label: string;
};

type LegalPageProps = {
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

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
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
    const href = value.startsWith('http') ? value : `mailto:${value}`;
    output.push(<a className="font-bold text-amber-700 underline decoration-amber-300 underline-offset-4 hover:text-floodrop-navy" href={href} key={`${index}-${value}`}>{value}</a>);
    cursor = index + value.length;
  }

  if (cursor < text.length) output.push(text.slice(cursor));
  return output;
}

export function LegalPage({description, documents, title}: LegalPageProps) {
  const parsedDocuments = documents.map(parseDocument);

  return (
    <main className="min-h-screen bg-[#f7f8fa] text-slate-800">
      <SiteHeader />

      <header className="relative overflow-hidden bg-floodrop-navy px-5 py-14 text-white sm:px-8 lg:py-20">
        <div aria-hidden="true" className="absolute -right-20 -top-32 size-96 rounded-full border-[4rem] border-white/[.04]" />
        <div className="relative mx-auto max-w-7xl">
          <Link className="inline-flex items-center gap-2 text-sm font-bold text-slate-300 transition hover:text-floodrop-amber" href="/">
            <ArrowLeft size={17} /> Back to Floodrop
          </Link>
          <div className="mt-8 max-w-4xl">
            <p className="text-sm font-black uppercase tracking-[.2em] text-floodrop-amber">Parcel · Legal information</p>
            <h1 className="mt-4 text-balance text-4xl font-black tracking-[-.05em] sm:text-5xl lg:text-6xl">{title}</h1>
            <p className="mt-5 max-w-3xl text-base font-medium leading-7 text-slate-300 sm:text-lg sm:leading-8">{description}</p>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:py-14">
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <span className="grid size-10 place-items-center rounded-xl bg-amber-50 text-amber-700"><FileText size={19} /></span>
            <div><p className="text-sm font-black text-floodrop-navy">On this page</p><p className="text-xs font-semibold text-slate-400">{parsedDocuments.length} source {parsedDocuments.length === 1 ? 'document' : 'documents'}</p></div>
          </div>
          <nav aria-label="Legal page contents" className="mt-4 space-y-5">
            {parsedDocuments.map((document, documentIndex) => (
              <div key={document.title}>
                <a className="text-sm font-black text-floodrop-navy hover:text-amber-700" href={`#document-${documentIndex + 1}`}>{document.title}</a>
                <div className="mt-2 flex flex-col gap-2 border-l border-slate-200 pl-3">
                  {document.sections.map(section => <a className="text-xs font-semibold leading-5 text-slate-500 hover:text-amber-700" href={`#${section.id}`} key={section.id}>{section.heading}</a>)}
                </div>
              </div>
            ))}
          </nav>
        </aside>

        <div className="space-y-8">
          {parsedDocuments.map((document, documentIndex) => (
            <article className="scroll-mt-28 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm" id={`document-${documentIndex + 1}`} key={document.title}>
              <div className="border-b border-slate-200 bg-[#fff9e9] px-6 py-7 sm:px-9">
                <h2 className="text-2xl font-black tracking-[-.035em] text-floodrop-navy sm:text-3xl">{document.title}</h2>
                <p className="mt-2 text-sm font-semibold text-slate-600">{document.company}</p>
                <p className="mt-4 inline-flex rounded-full border border-amber-200 bg-white px-3 py-1.5 text-xs font-black uppercase tracking-wide text-amber-800">{document.status}</p>
              </div>
              <div className="px-6 py-8 sm:px-9 sm:py-10">
                {document.sections.map(section => (
                  <section className="scroll-mt-28 [&+section]:mt-10" id={section.id} key={section.id}>
                    <h3 className="text-xl font-black tracking-[-.025em] text-floodrop-navy sm:text-2xl">{section.heading}</h3>
                    <div className="mt-4 space-y-4">
                      {section.paragraphs.map((paragraph, paragraphIndex) => <p className="text-base font-medium leading-8 text-slate-600" key={paragraphIndex}>{renderLinkedText(paragraph)}</p>)}
                    </div>
                  </section>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      <SiteFooter />
    </main>
  );
}
