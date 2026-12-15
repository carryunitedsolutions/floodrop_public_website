import {ArrowDown, ArrowRight, ChevronDown, Headset, MessageSquareText, Package, Phone, Route, ScanFace, Smartphone} from 'lucide-react';
import {supportTopics} from './help-support-content';

const topicIcons = [Package, Route, ScanFace, MessageSquareText] as const;

export function HelpSupportPage() {
  return (
    <main className="bg-white text-floodrop-navy">
      <section className="border-b border-amber-100 bg-[#fff9e9] px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_.95fr] lg:gap-16">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-white px-3 py-1.5 text-xs font-black uppercase tracking-[.14em] text-amber-800"><Headset size={16} aria-hidden="true" /> Floodrop Parcel support</span>
            <h1 className="mt-5 text-balance text-4xl font-black leading-[1.07] tracking-[-.05em] sm:text-5xl lg:text-6xl">Need help with a parcel or journey?</h1>
            <p className="mt-5 max-w-lg text-base font-medium leading-7 text-slate-600 sm:text-lg sm:leading-8">Create a ticket in the Floodrop app so you can choose the right topic, link a parcel when available and follow the conversation.</p>
            <a className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-floodrop-navy px-5 py-3 text-sm font-black text-white transition hover:bg-floodrop-navy-soft focus-visible:outline-2 focus-visible:outline-offset-4" href="#ticket-guide">How to create a ticket <ArrowDown size={17} aria-hidden="true" /></a>
          </div>

          <div className="scroll-mt-24 rounded-[1.75rem] bg-floodrop-navy p-6 text-white shadow-xl shadow-floodrop-navy/10 sm:p-8" id="ticket-guide">
            <div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-white/10 text-floodrop-amber"><Smartphone size={23} aria-hidden="true" /></span><div><p className="text-xs font-black uppercase tracking-[.15em] text-floodrop-amber">In the mobile app</p><h2 className="text-xl font-black">Create a support ticket</h2></div></div>
            <ol className="mt-7 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {['Profile', 'Help & support', 'Create ticket'].map((step, index) => <li className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.06] px-4 py-3" key={step}><span className="grid size-7 shrink-0 place-items-center rounded-full bg-floodrop-amber text-xs font-black text-floodrop-navy">{index + 1}</span><span className="text-sm font-bold">{step}</span></li>)}
            </ol>
            <div className="mt-5 rounded-xl bg-white px-5 py-4 text-floodrop-navy">
              <p className="text-sm font-black">Make the ticket easy to understand</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">Choose <strong>Parcel</strong> and a topic such as Booking, Delivery, Payment or KYC and identity. Select a paid parcel if it appears, then add a short title and what happened.</p>
              <p className="mt-2 text-xs leading-5 text-slate-500">For a journey question, include its JRN reference in the description.</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="find-answer-title" className="px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[.16em] text-amber-800">Find an answer</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl" id="find-answer-title">What do you need help with?</h2>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {supportTopics.map((topic, index) => {
              const Icon = topicIcons[index];
              return <a className="group flex min-h-44 flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-lg hover:shadow-floodrop-navy/5 focus-visible:outline-2 focus-visible:outline-offset-4" href={`#${topic.id}`} key={topic.id}>
                <span className="grid size-10 place-items-center rounded-xl bg-amber-100 text-amber-800"><Icon size={21} aria-hidden="true" /></span>
                <span className="mt-4 flex items-center justify-between gap-2 text-base font-black">{topic.label}<ArrowRight className="shrink-0 transition group-hover:translate-x-1" size={17} aria-hidden="true" /></span>
                <span className="mt-1 text-sm leading-6 text-slate-600">{topic.description}</span>
              </a>;
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="quick-answers-title" className="bg-slate-50 px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl"><p className="text-xs font-black uppercase tracking-[.16em] text-amber-800">Help centre</p><h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl" id="quick-answers-title">A few quick answers</h2><p className="mt-3 text-sm leading-7 text-slate-600">Common questions about parcels, journeys, verification and tickets.</p></div>
          <div className="mt-9 space-y-5">
            {supportTopics.map((topic, index) => {
              const Icon = topicIcons[index];
              return <section aria-labelledby={`${topic.id}-title`} className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white" id={topic.id} key={topic.id}>
                <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-5 sm:px-7"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-floodrop-navy text-floodrop-amber"><Icon size={20} aria-hidden="true" /></span><div><h3 className="text-lg font-black" id={`${topic.id}-title`}>{topic.label}</h3><p className="text-xs text-slate-600">{topic.description}</p></div></div>
                <div className="divide-y divide-slate-200 px-5 sm:px-7">
                  {topic.questions.map(({question, answer}) => <details className="group py-5" key={question}><summary className="flex cursor-pointer list-none items-center justify-between gap-5 rounded-sm text-sm font-bold leading-6 marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-base [&::-webkit-details-marker]:hidden">{question}<ChevronDown className="shrink-0 transition-transform group-open:rotate-180" size={18} aria-hidden="true" /></summary><p className="mt-3 max-w-3xl pr-7 text-sm leading-7 text-slate-600">{answer}</p></details>)}
                </div>
              </section>;
            })}
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[1.75rem] bg-floodrop-navy p-7 text-white sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
          <div className="max-w-xl"><p className="text-xs font-black uppercase tracking-[.16em] text-floodrop-amber">Still need help?</p><h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Tell us what happened.</h2><p className="mt-3 text-sm leading-7 text-slate-300">Create a ticket in the app for a parcel, journey or KYC issue. Choose a topic and keep the conversation in one place.</p></div>
          <div className="flex flex-col gap-3 lg:items-end">
            <a aria-describedby="app-link-note" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-floodrop-amber px-6 py-3 text-sm font-black text-floodrop-navy transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4" href="#ticket-guide">Create ticket <ArrowRight size={17} aria-hidden="true" /></a>
            <p className="text-xs text-slate-300" id="app-link-note">App link coming soon · Profile → Help & support</p>
            <a className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-white underline decoration-floodrop-amber underline-offset-4" href="tel:+919955739557"><Phone size={16} aria-hidden="true" /> +91 99557 39557</a>
          </div>
        </div>
      </section>
    </main>
  );
}
