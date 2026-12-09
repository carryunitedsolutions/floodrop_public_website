'use client';

import {ChevronDown} from 'lucide-react';
import {useState} from 'react';

const faqs = [
  {question: 'What is Floodrop Parcel?', answer: 'Floodrop Parcel is designed for peer-to-peer intercity parcel delivery. Senders create a parcel booking and verified travellers can carry a matched parcel along a journey they already plan to make.'},
  {question: 'How does a parcel handover work?', answer: 'The Parcel flow is built around clear pickup and drop-off meeting points, receiver details and secure handover steps. Exact instructions are shown inside the relevant booking.'},
  {question: 'Can I earn by carrying a parcel?', answer: 'Travellers can publish an upcoming intercity journey, review compatible parcel opportunities and choose whether to accept a suitable match.'},
];

export function FaqSection() {
  const [openFaq, setOpenFaq] = useState(0);
  return <section id="faqs" className="bg-floodrop-canvas px-5 py-28 sm:px-8"><div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[.75fr_1.25fr]"><div><p className="text-sm font-black uppercase tracking-[.2em] text-amber-600">Good to know</p><h2 className="mt-4 text-4xl font-black tracking-[-.055em] text-floodrop-navy">Questions, answered clearly.</h2><p className="mt-5 font-medium leading-7 text-slate-500">A quick introduction to how Floodrop Parcel is intended to work.</p></div><div className="space-y-3">{faqs.map((faq, index) => <div key={faq.question} className="overflow-hidden rounded-2xl border border-slate-200 bg-white"><button className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index} type="button"><span className="font-black text-floodrop-navy">{faq.question}</span><ChevronDown className={`shrink-0 text-slate-400 transition ${openFaq === index ? 'rotate-180' : ''}`} size={20}/></button>{openFaq === index && <p className="px-5 pb-6 font-medium leading-7 text-slate-500 sm:px-6">{faq.answer}</p>}</div>)}</div></div></section>;
}
