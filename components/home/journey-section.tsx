import {BadgeCheck, CircleDollarSign, Headphones, MapPin, Route} from 'lucide-react';

const features = [
  {icon: Route, title: 'Route-aware matching', body: 'Pickup and destination context help surface journeys that make sense for the parcel.'},
  {icon: CircleDollarSign, title: 'Clear parcel flow', body: 'Review the relevant booking details before confirming a match or handover.'},
  {icon: Headphones, title: 'Support when needed', body: 'Floodrop includes a support ticket flow for help with a parcel journey.'},
];

export function JourneySection() {
  return (
    <section className="bg-floodrop-canvas px-5 py-28 sm:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div className="relative min-h-[31rem] overflow-hidden rounded-[2.5rem] bg-floodrop-amber p-7 sm:p-10 paper-grid">
          <div className="absolute -bottom-28 -right-28 size-80 rounded-full border-[4rem] border-white/25" />
          <div className="relative rounded-[1.75rem] bg-white p-6 soft-shadow">
            <div className="flex items-center justify-between"><div><p className="text-sm font-black text-slate-400">Journey match</p><h3 className="mt-1 text-xl font-black text-floodrop-navy">Delhi → Jaipur</h3></div><span className="rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-black text-emerald-700">Suitable route</span></div>
            <div className="my-6 h-px bg-slate-100"/><div className="flex items-center gap-4"><div className="grid size-12 place-items-center rounded-full bg-floodrop-navy font-black text-white">AK</div><div className="flex-1"><p className="font-black text-floodrop-navy">Traveller profile</p><p className="mt-1 text-sm font-bold text-slate-400">Identity verified · Journey published</p></div><BadgeCheck className="text-blue-500" size={24}/></div>
            <div className="mt-6 grid grid-cols-2 gap-3"><div className="rounded-xl bg-slate-50 p-4"><p className="text-xs font-bold text-slate-400">Parcel type</p><p className="mt-1 text-sm font-black">Small package</p></div><div className="rounded-xl bg-slate-50 p-4"><p className="text-xs font-bold text-slate-400">Handover</p><p className="mt-1 text-sm font-black">Meeting point</p></div></div>
          </div>
          <div className="absolute bottom-8 left-7 right-7 flex items-center gap-3 rounded-2xl bg-floodrop-navy p-4 text-white sm:left-10 sm:right-auto sm:w-72"><span className="relative grid size-10 place-items-center rounded-xl bg-white/10"><span className="pulse-ring absolute size-7 rounded-full border border-floodrop-amber"/><MapPin size={19} className="relative text-floodrop-amber"/></span><div><p className="text-xs font-bold text-slate-400">Route context</p><p className="text-sm font-black">Visible at every step</p></div></div>
        </div>
        <div><p className="text-sm font-black uppercase tracking-[.2em] text-amber-600">Built around the journey</p><h2 className="text-balance mt-4 text-4xl font-black tracking-[-.055em] text-floodrop-navy sm:text-5xl">More context before every decision.</h2><p className="mt-6 text-lg font-medium leading-8 text-slate-500">Parcel information and traveller journey details stay distinct but connected, so people can review what matters before moving forward.</p><div className="mt-9 space-y-6">{features.map(item => <div key={item.title} className="flex gap-4"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-floodrop-amber-soft text-amber-700"><item.icon size={21}/></span><div><h3 className="font-black text-floodrop-navy">{item.title}</h3><p className="mt-1 text-sm font-medium leading-6 text-slate-500">{item.body}</p></div></div>)}</div></div>
      </div>
    </section>
  );
}
