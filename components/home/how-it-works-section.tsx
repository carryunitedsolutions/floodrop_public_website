import {ArrowRight, PackageCheck, PackageOpen, UsersRound} from 'lucide-react';
import Link from 'next/link';

const steps = [
  {icon: PackageOpen, title: 'Create a parcel', body: 'Add the route, parcel photo and receiver details.'},
  {icon: UsersRound, title: 'Match and pay', body: 'Choose a journey. Pay after the traveller accepts.'},
  {icon: PackageCheck, title: 'Hand over securely', body: 'Use separate OTPs at pickup and receiver drop-off.'},
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="px-5 py-12 sm:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-black tracking-[-.04em] text-floodrop-navy">How it works</h2>
          <Link href="/how-it-works" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-floodrop-navy">See the full journey <ArrowRight size={17}/></Link>
        </div>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => <li key={step.title} className="rounded-2xl border border-slate-200 bg-floodrop-canvas p-6">
            <div className="flex items-center gap-3"><step.icon size={22} className="text-amber-700"/><h3 className="font-extrabold text-floodrop-navy">{index + 1}. {step.title}</h3></div>
            <p className="mt-3 text-sm leading-6 text-slate-600">{step.body}</p>
          </li>)}
        </ol>
      </div>
    </section>
  );
}
