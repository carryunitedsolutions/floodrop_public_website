import {Clock3} from 'lucide-react';
import Link from 'next/link';
import {SiteFooter} from './site-footer';
import {SiteHeader} from './site-header';

type ComingSoonPageProps = {
  description: string;
  eyebrow?: string;
  title: string;
};

export function ComingSoonPage({description, eyebrow = 'Floodrop Parcel', title}: ComingSoonPageProps) {
  return (
    <main className="min-h-screen overflow-x-clip bg-white">
      <SiteHeader />
      <section className="hero-grid relative grid min-h-[34rem] place-items-center overflow-hidden bg-floodrop-navy px-5 py-24 text-center text-white sm:px-8">
        <div aria-hidden="true" className="absolute -right-44 top-10 size-[34rem] rounded-full border-[7rem] border-white/[.035]" />
        <div className="relative mx-auto max-w-3xl">
          <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-white/10 text-floodrop-amber"><Clock3 size={29} /></span>
          <p className="mt-7 text-sm font-black uppercase tracking-[.2em] text-floodrop-amber">{eyebrow}</p>
          <h1 className="text-balance mt-4 text-5xl font-black tracking-[-.06em] sm:text-6xl">{title}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-medium leading-8 text-slate-300">{description}</p>
          <p className="mt-6 text-sm font-black uppercase tracking-[.16em] text-white/65">Coming soon</p>
          <Link className="mt-9 inline-flex rounded-xl bg-floodrop-amber px-6 py-3.5 text-sm font-black text-floodrop-navy transition hover:bg-white" href="/">Back to home</Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
