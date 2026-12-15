import {ArrowRight, ChevronDown, CircleHelp, CreditCard, Package, Route, ShieldCheck} from 'lucide-react';
import Link from 'next/link';
import {faqGroups} from './faqs-content';

const icons = [CircleHelp, Package, Route, ShieldCheck, CreditCard] as const;

export function FaqsPageContent() {
  return (
    <main className="bg-white text-floodrop-navy">
      <section className="border-b border-amber-100 bg-[#fff9e9] px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[.18em] text-amber-800">Floodrop Parcel · FAQs</p>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-black leading-[1.08] tracking-[-.05em] sm:text-5xl lg:text-6xl">Questions before you send or carry?</h1>
          <p className="mt-5 max-w-2xl text-base font-medium leading-7 text-slate-600 sm:text-lg">Get simple answers about parcel bookings, traveller journeys, handovers and payments.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-floodrop-navy px-5 py-3 text-sm font-black text-white transition hover:bg-floodrop-navy-soft focus-visible:outline-2 focus-visible:outline-offset-4" href="/send-a-parcel">I want to send <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-floodrop-navy/20 bg-white px-5 py-3 text-sm font-black transition hover:border-floodrop-navy focus-visible:outline-2 focus-visible:outline-offset-4" href="/carry-a-parcel">I want to carry <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-list-title" className="px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[.18em] text-amber-800">Explore by topic</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl" id="faq-list-title">Find your answer</h2>
          </div>
          <div className="mt-8 grid gap-8 lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:gap-12">
            <nav aria-label="FAQ topics" className="lg:sticky lg:top-24 lg:self-start">
              <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
                {faqGroups.map((group, index) => {
                  const Icon = icons[index];
                  return <a className="flex min-h-11 shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold transition hover:border-amber-300 hover:bg-amber-50 focus-visible:outline-2 focus-visible:outline-offset-2 lg:shrink" href={`#${group.id}`} key={group.id}><Icon className="text-amber-800" size={18} aria-hidden="true" />{group.title}<span className="ml-auto hidden text-xs text-slate-500 lg:inline">{group.questions.length}</span></a>;
                })}
              </div>
            </nav>

            <div className="space-y-10">
              {faqGroups.map((group, groupIndex) => {
                const Icon = icons[groupIndex];
                return <section aria-labelledby={`${group.id}-heading`} className="scroll-mt-24" id={group.id} key={group.id}>
                  <div className="flex items-start gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-floodrop-amber text-floodrop-navy"><Icon size={22} aria-hidden="true" /></span>
                    <div><h3 className="text-2xl font-black tracking-tight sm:text-3xl" id={`${group.id}-heading`}>{group.title}</h3><p className="mt-1 text-sm text-slate-600">{group.description}</p></div>
                  </div>
                  <div className="mt-5 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white px-5 sm:px-7">
                    {group.questions.map(({question, answer}, questionIndex) => <details className="group py-5" key={question} open={groupIndex === 0 && questionIndex === 0}><summary className="flex cursor-pointer list-none items-center justify-between gap-5 rounded-sm text-sm font-bold leading-6 marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-base [&::-webkit-details-marker]:hidden">{question}<ChevronDown className="shrink-0 transition-transform group-open:rotate-180" size={18} aria-hidden="true" /></summary><p className="mt-3 max-w-3xl pr-7 text-sm leading-7 text-slate-600">{answer}</p></details>)}
                  </div>
                  {group.id === 'sending' && <Link className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold underline decoration-floodrop-amber underline-offset-4" href="/parcel-policies">Read parcel policies <ArrowRight size={16} aria-hidden="true" /></Link>}
                  {group.id === 'payments-changes' && <Link className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold underline decoration-floodrop-amber underline-offset-4" href="/parcel-policies">Read cancellation and refund policy <ArrowRight size={16} aria-hidden="true" /></Link>}
                </section>;
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-12 sm:px-8 lg:pb-16">
        <div className="mx-auto grid max-w-7xl gap-6 rounded-[1.75rem] bg-floodrop-navy p-7 text-white sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center lg:p-11">
          <div><p className="text-xs font-black uppercase tracking-[.16em] text-floodrop-amber">Ready for the next step?</p><h2 className="mt-2 text-2xl font-black sm:text-3xl">Send a parcel or earn on your journey.</h2><p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">For a question about your own booking or account, use Help & Support.</p></div>
          <div className="flex flex-wrap gap-3">
            <Link className="inline-flex min-h-11 items-center justify-center rounded-xl bg-floodrop-amber px-4 py-3 text-sm font-black text-floodrop-navy transition hover:bg-white" href="/send-a-parcel">Send a parcel</Link>
            <Link className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/30 px-4 py-3 text-sm font-black text-white transition hover:bg-white/10" href="/carry-a-parcel">Carry a parcel</Link>
            <Link className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/30 px-4 py-3 text-sm font-black text-white transition hover:bg-white/10" href="/help-support">Help & Support</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
