import {HeartHandshake, LocateFixed, UserRoundCheck} from 'lucide-react';

const items = [
  {icon: UserRoundCheck, title: 'Know who you meet', body: 'Identity and profile checks support better-informed handovers.'},
  {icon: LocateFixed, title: 'Meet with clarity', body: 'Pickup and drop-off meeting points stay attached to the parcel journey.'},
  {icon: HeartHandshake, title: 'Choose with control', body: 'Travellers review the parcel, route and details before accepting.'},
];

export function TrustStrip() {
  return <section className="relative z-10 mx-auto -mt-8 max-w-6xl px-5 sm:px-8"><div className="grid overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white soft-shadow sm:grid-cols-3">{items.map((item, index) => <div key={item.title} className={`p-7 sm:p-8 ${index < 2 ? 'border-b border-slate-200 sm:border-b-0 sm:border-r' : ''}`}><item.icon size={24} className="text-floodrop-amber"/><h2 className="mt-4 text-lg font-black tracking-[-.02em] text-floodrop-navy">{item.title}</h2><p className="mt-2 text-sm font-medium leading-6 text-slate-500">{item.body}</p></div>)}</div></section>;
}
