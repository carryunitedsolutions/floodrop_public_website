import {BadgeCheck, Headphones, LocateFixed, LockKeyhole} from 'lucide-react';

const safetyItems = [
  {icon: BadgeCheck, title: 'Identity verification', body: 'Verification status can help participants make informed choices.'},
  {icon: LockKeyhole, title: 'Secure handover steps', body: 'Pickup and drop-off use deliberate, booking-linked flows.'},
  {icon: LocateFixed, title: 'Journey visibility', body: 'Track the parcel lifecycle and see the current delivery stage.'},
  {icon: Headphones, title: 'Human support', body: 'Raise and follow a support request from the Floodrop experience.'},
];

export function SafetySection() {
  return <section id="safety" className="relative bg-floodrop-navy px-5 py-28 text-white sm:px-8"><div className="absolute inset-0 hero-grid opacity-40"/><div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-sm font-black uppercase tracking-[.2em] text-floodrop-amber">Safety by design</p><h2 className="text-balance mt-4 text-4xl font-black tracking-[-.055em] sm:text-5xl">Trust is not a badge. It is a sequence.</h2><p className="mt-6 text-lg font-medium leading-8 text-slate-300">The experience is designed to reveal useful context, support deliberate decisions and make parcel custody stages understandable.</p></div><div className="grid gap-4 sm:grid-cols-2">{safetyItems.map(item => <article key={item.title} className="rounded-[1.75rem] border border-white/10 bg-white/[.07] p-6 backdrop-blur"><item.icon size={25} className="text-floodrop-amber"/><h3 className="mt-6 text-lg font-black">{item.title}</h3><p className="mt-2 text-sm font-medium leading-6 text-slate-300">{item.body}</p></article>)}</div></div></section>;
}
