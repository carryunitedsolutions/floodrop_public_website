import {PackageCheck, PackageOpen, UsersRound} from 'lucide-react';

const steps = [
  {icon: PackageOpen, label: 'Sender', title: 'Create your parcel booking', body: 'Add the route, parcel details, receiver and preferred handover points.'},
  {icon: UsersRound, label: 'Match', title: 'Find a suitable traveller', body: 'Review a compatible journey and keep the parcel context visible before confirming.'},
  {icon: PackageCheck, label: 'Handover', title: 'Move with confidence', body: 'Follow pickup, in-transit and drop-off stages through the parcel journey.'},
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="px-5 py-28 sm:px-8 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl"><p className="text-sm font-black uppercase tracking-[.2em] text-amber-600">How Floodrop Parcel works</p><h2 className="text-balance mt-4 text-4xl font-black tracking-[-.055em] text-floodrop-navy sm:text-5xl">One route. Two needs. A smarter connection.</h2><p className="mt-5 text-lg font-medium leading-8 text-slate-500">A sender needs a parcel moved. A traveller is already taking that route. Floodrop helps both sides move through a clear journey.</p></div>
        <div className="mt-16 grid gap-5 lg:grid-cols-3">{steps.map((item, index) => <article key={item.title} className={`relative overflow-hidden rounded-[2rem] p-8 ${index === 1 ? 'bg-floodrop-amber text-floodrop-navy' : 'border border-slate-200 bg-floodrop-canvas text-floodrop-navy'}`}><div className="flex items-center justify-between"><span className={`grid size-14 place-items-center rounded-2xl ${index === 1 ? 'bg-white/65' : 'bg-white shadow-sm'}`}><item.icon size={25}/></span><span className="text-sm font-black uppercase tracking-[.16em] opacity-45">{item.label}</span></div><h3 className="mt-12 text-2xl font-black tracking-[-.035em]">{item.title}</h3><p className={`mt-3 font-medium leading-7 ${index === 1 ? 'text-floodrop-navy/70' : 'text-slate-500'}`}>{item.body}</p></article>)}</div>
      </div>
    </section>
  );
}
