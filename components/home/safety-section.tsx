import {ArrowRight, Headphones, KeyRound, MapPin} from 'lucide-react';
import Link from 'next/link';

const items = [
  {icon: KeyRound, title: 'OTP handovers', body: 'Separate confirmation at pickup and delivery.'},
  {icon: MapPin, title: 'Clear meeting points', body: 'Pickup and drop-off points linked to your booking.'},
  {icon: Headphones, title: 'Booking support', body: 'Raise a ticket and follow the conversation in the app.'},
];

export function SafetySection() {
  return (
    <section id="safety" className="bg-floodrop-navy px-5 py-10 text-white sm:px-8 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-black tracking-tight">Clear handovers. Connected support.</h2>
          <Link href="/services" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-floodrop-amber">Explore Parcel <ArrowRight size={17}/></Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {items.map(item => <div key={item.title} className="flex items-start gap-3"><item.icon className="mt-1 shrink-0 text-floodrop-amber" size={22}/><div><h3 className="font-bold">{item.title}</h3><p className="mt-1 text-sm leading-6 text-slate-300">{item.body}</p></div></div>)}
        </div>
      </div>
    </section>
  );
}
