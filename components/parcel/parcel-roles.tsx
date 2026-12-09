import {MapPin, PackageOpen, Route, ScanLine, UserRoundCheck} from 'lucide-react';

const senderSteps = [
  {icon: MapPin, title: 'Set the route', body: 'Choose pickup and destination context for the parcel.'},
  {icon: PackageOpen, title: 'Describe the parcel', body: 'Add parcel and receiver details before looking for a traveller.'},
  {icon: UserRoundCheck, title: 'Review the match', body: 'Check the traveller journey and handover context before confirming.'},
];

const travellerSteps = [
  {icon: Route, title: 'Publish a journey', body: 'Share the intercity route and planned departure.'},
  {icon: PackageOpen, title: 'Review opportunities', body: 'See parcel details that fit the journey before choosing.'},
  {icon: ScanLine, title: 'Complete handovers', body: 'Follow booking-linked pickup and drop-off steps.'},
];

function RoleCard({id, label, title, steps, dark = false}: {id: string; label: string; title: string; steps: typeof senderSteps; dark?: boolean}) {
  return <article id={id} className={`rounded-[2rem] p-7 sm:p-9 ${dark ? 'bg-floodrop-navy text-white' : 'border border-slate-200 bg-white text-floodrop-navy'}`}><p className={`text-sm font-black uppercase tracking-[.16em] ${dark ? 'text-floodrop-amber' : 'text-amber-700'}`}>{label}</p><h2 className="mt-3 text-3xl font-black tracking-[-.045em]">{title}</h2><div className="mt-9 space-y-5">{steps.map(step => <div key={step.title} className="flex gap-4"><span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${dark ? 'bg-white/10 text-floodrop-amber' : 'bg-floodrop-amber-soft text-amber-700'}`}><step.icon size={21}/></span><div><h3 className="font-black">{step.title}</h3><p className={`mt-1 text-sm font-medium leading-6 ${dark ? 'text-slate-300' : 'text-slate-500'}`}>{step.body}</p></div></div>)}</div></article>;
}

export function ParcelRoles() {
  return <section className="bg-floodrop-canvas px-5 py-24 sm:px-8 lg:py-32"><div className="mx-auto max-w-7xl"><div className="mx-auto max-w-3xl text-center"><p className="text-sm font-black uppercase tracking-[.2em] text-amber-700">Choose your role</p><h2 className="text-balance mt-4 text-4xl font-black tracking-[-.055em] text-floodrop-navy sm:text-5xl">Send a parcel or carry one on your journey.</h2></div><div className="mt-14 grid gap-6 lg:grid-cols-2"><RoleCard id="send" label="For senders" title="Move your parcel between cities" steps={senderSteps}/><RoleCard id="carry" label="For travellers" title="Make your planned journey more useful" steps={travellerSteps} dark/></div></div></section>;
}
