import {ArrowRight, BadgeCheck, ChevronDown, ScanFace} from 'lucide-react';
import Link from 'next/link';

const faqs = [
  {question: 'How are travellers verified?', answer: 'Travellers in India verify their Aadhaar through DigiLocker with their consent. A live selfie is checked for liveness and matched against the Aadhaar photo. Required verification must be completed before publishing a journey or accepting a parcel.'},
  {question: 'What is Floodrop Parcel?', answer: 'It connects parcel senders with travellers already taking a suitable intercity route.'},
  {question: 'How do handovers work?', answer: 'Meet at the booking’s pickup and drop-off points. The traveller verifies separate OTPs from the sender and receiver at each handover.'},
  {question: 'Can I earn by carrying a parcel?', answer: 'Yes. Review the parcel and earning before accepting. Payout becomes eligible after delivery, confirmed sender payment and applicable checks.'},
];

export function FaqSection() {
  return (
    <section id="faqs" className="bg-floodrop-canvas px-5 py-12 sm:px-8 lg:py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-black tracking-[-.04em] text-floodrop-navy">A few quick answers</h2>
        <div className="mt-6 space-y-3">
          {faqs.map((faq, index) => <details key={faq.question} open={index === 0} className="group rounded-2xl border border-slate-200 bg-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 font-bold text-floodrop-navy focus-visible:outline-2 focus-visible:outline-amber-600 [&::-webkit-details-marker]:hidden">{faq.question}<ChevronDown aria-hidden="true" size={18} className="shrink-0 transition group-open:rotate-180"/></summary>
            <div className="px-5 pb-5">
              {index === 0 && <div className="mb-3 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800"><BadgeCheck size={16} aria-hidden="true"/>Aadhaar via DigiLocker</span>
                <span className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-800"><ScanFace size={16} aria-hidden="true"/>Live selfie & face match</span>
              </div>}
              <p className="text-sm leading-6 text-slate-600">{faq.answer}</p>
            </div>
          </details>)}
        </div>
        <Link className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-floodrop-navy underline decoration-floodrop-amber underline-offset-4" href="/faqs">See all FAQs <ArrowRight aria-hidden="true" size={16} /></Link>
      </div>
    </section>
  );
}
