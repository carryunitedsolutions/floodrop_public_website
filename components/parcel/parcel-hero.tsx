import {Box, Check, PackageCheck, Route} from 'lucide-react';

export function ParcelHero() {
  return (
    <section className="hero-grid relative bg-floodrop-navy px-5 pb-24 pt-20 text-white sm:px-8 lg:pb-32 lg:pt-24">
      <div className="absolute -right-44 top-20 size-[34rem] rounded-full border-[7rem] border-white/[.035]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_.8fr]">
        <div><p className="text-sm font-black uppercase tracking-[.2em] text-floodrop-amber">Floodrop Parcel</p><h1 className="text-balance mt-5 max-w-3xl text-5xl font-black leading-[1] tracking-[-.065em] sm:text-6xl lg:text-7xl">Intercity parcels, connected to real journeys.</h1><p className="mt-7 max-w-2xl text-lg font-medium leading-8 text-slate-300">Create a parcel booking, find a verified traveller taking a suitable route and follow each handover stage in one focused experience.</p><div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm font-bold text-slate-300"><span className="flex items-center gap-2"><Check size={17} className="text-floodrop-amber"/> Sender bookings</span><span className="flex items-center gap-2"><Check size={17} className="text-floodrop-amber"/> Traveller journeys</span><span className="flex items-center gap-2"><Check size={17} className="text-floodrop-amber"/> Parcel tracking</span></div></div>
        <div className="relative mx-auto w-full max-w-md rounded-[2.25rem] bg-floodrop-amber p-7 text-floodrop-navy soft-shadow sm:p-9"><div className="flex items-center justify-between"><span className="grid size-14 place-items-center rounded-2xl bg-white/70"><Box size={27}/></span><span className="rounded-full bg-floodrop-navy px-3 py-1.5 text-xs font-black uppercase tracking-[.12em] text-white">Parcel only</span></div><h2 className="mt-10 text-3xl font-black tracking-[-.045em]">One parcel journey, clearly connected.</h2><div className="mt-7 space-y-3"><div className="flex items-center gap-3 rounded-2xl bg-white/65 p-4"><Route size={20}/><span className="font-black">Match a suitable route</span></div><div className="flex items-center gap-3 rounded-2xl bg-white/65 p-4"><PackageCheck size={20}/><span className="font-black">Complete secure handovers</span></div></div></div>
      </div>
    </section>
  );
}
