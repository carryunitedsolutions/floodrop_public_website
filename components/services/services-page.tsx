import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Check,
  CheckCircle2,
  CreditCard,
  Headphones,
  KeyRound,
  LocateFixed,
  PackageOpen,
  Route,
  Search,
  ShieldCheck,
  Smartphone,
  UserRoundCheck,
} from 'lucide-react';
import Link from 'next/link';

const journeySteps = [
  {icon: PackageOpen, title: 'Create', body: 'The sender adds the route, parcel, receiver and preferred handover details.'},
  {icon: Search, title: 'Match', body: 'A suitable journey is reviewed before the sender sends an offer.'},
  {icon: UserRoundCheck, title: 'Confirm', body: 'The traveller accepts, then the sender reviews the final quote and pays.'},
  {icon: KeyRound, title: 'Hand over', body: 'Pickup and delivery use separate OTPs at the actual physical handovers.'},
  {icon: CheckCircle2, title: 'Complete', body: 'The booking reaches delivery and an eligible traveller payout can proceed.'},
] as const;

const trustItems = [
  {
    icon: BadgeCheck,
    title: 'Verified travellers',
    body: 'Travellers complete government ID and live-selfie checks before they can publish a journey or accept a parcel.',
  },
  {
    icon: KeyRound,
    title: 'Two secure handovers',
    body: 'The sender confirms pickup and the receiver confirms delivery using separate booking-linked OTPs.',
  },
  {
    icon: LocateFixed,
    title: 'Location-aware confirmation',
    body: 'A fresh traveller location supports each OTP verification at the agreed handover point.',
  },
  {
    icon: ShieldCheck,
    title: 'Private by design',
    body: 'Participant contact details stay private until the traveller has accepted and payment is confirmed.',
  },
] as const;

const visibilityItems = [
  {
    icon: CreditCard,
    label: 'Before payment',
    title: 'Review the quote first',
    body: 'The service calculates the final quote after a journey is selected, so the sender can review it before checkout.',
  },
  {
    icon: Smartphone,
    label: 'During the journey',
    title: 'Follow every booking stage',
    body: 'See when an offer is accepted, payment is confirmed, pickup is ready, the parcel is in transit and delivery is complete.',
  },
  {
    icon: Headphones,
    label: 'When plans change',
    title: 'Booking-linked support',
    body: 'Raise a support ticket, share messages or attachments and keep the relevant parcel booking connected to the conversation.',
  },
] as const;

export function ServicesPage() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.78fr_1.22fr] lg:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[.2em] text-amber-700">Our services</p>
            <h1 className="text-balance mt-4 text-5xl font-black leading-[1] tracking-[-.06em] text-floodrop-navy sm:text-6xl">
              Floodrop Parcel
            </h1>
          </div>
          <div className="max-w-2xl lg:justify-self-end">
            <p className="text-balance text-2xl font-black leading-9 tracking-[-.035em] text-floodrop-navy sm:text-3xl">
              One parcel service. Two ways to move.
            </p>
            <p className="mt-4 text-lg font-medium leading-8 text-slate-500">
              Send a parcel between cities or carry one on a journey you already plan. Floodrop keeps the match, payment and handovers connected in one clear booking.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-floodrop-navy px-6 py-3.5 text-sm font-black text-white transition hover:bg-floodrop-navy-soft" href="/send-a-parcel">
                Send a parcel <ArrowRight size={18} />
              </Link>
              <Link className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-black text-floodrop-navy transition hover:border-floodrop-navy hover:bg-slate-50" href="/carry-a-parcel">
                Carry a parcel <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-floodrop-canvas px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[.72fr_1.28fr] lg:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[.2em] text-amber-700">Floodrop Parcel</p>
              <h2 className="text-balance mt-4 text-4xl font-black tracking-[-.055em] text-floodrop-navy sm:text-5xl">Built around both sides of the journey.</h2>
            </div>
            <p className="max-w-2xl text-lg font-medium leading-8 text-slate-500 lg:justify-self-end">
              A sender needs a parcel moved. A traveller is already heading that way. Floodrop gives each person the information and controls they need before anything is committed.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <article className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-7 soft-shadow sm:p-9">
              <div aria-hidden="true" className="absolute -right-16 -top-16 size-52 rounded-full bg-floodrop-amber/15 transition duration-500 group-hover:scale-110" />
              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <span className="grid size-14 place-items-center rounded-2xl bg-floodrop-amber text-floodrop-navy"><PackageOpen size={27} /></span>
                  <span className="text-sm font-black uppercase tracking-[.16em] text-amber-700">For senders</span>
                </div>
                <h3 className="mt-10 text-3xl font-black tracking-[-.045em] text-floodrop-navy">Send with the journey in view.</h3>
                <p className="mt-4 font-medium leading-7 text-slate-500">Describe the parcel, find a compatible route and review the traveller, meeting points and price before confirming.</p>
                <ul className="mt-7 space-y-3">
                  {['Add parcel and receiver details', 'Compare a suitable traveller journey', 'Pay only after the offer is accepted'].map(item => <li className="flex items-center gap-3 text-sm font-bold text-floodrop-navy" key={item}><Check className="text-emerald-600" size={18} />{item}</li>)}
                </ul>
                <Link className="mt-9 inline-flex items-center gap-2 text-sm font-black text-floodrop-navy transition hover:gap-3" href="/send-a-parcel">Explore sender service <ArrowRight size={18} /></Link>
              </div>
            </article>

            <article className="group relative overflow-hidden rounded-[2rem] bg-floodrop-navy p-7 text-white soft-shadow sm:p-9">
              <div aria-hidden="true" className="hero-grid absolute inset-0 opacity-35" />
              <div aria-hidden="true" className="absolute -right-16 -top-16 size-52 rounded-full border-[2.5rem] border-white/[.05] transition duration-500 group-hover:scale-110" />
              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <span className="grid size-14 place-items-center rounded-2xl bg-white/10 text-floodrop-amber"><Route size={27} /></span>
                  <span className="text-sm font-black uppercase tracking-[.16em] text-floodrop-amber">For travellers</span>
                </div>
                <h3 className="mt-10 text-3xl font-black tracking-[-.045em]">Carry on a journey you already plan.</h3>
                <p className="mt-4 font-medium leading-7 text-slate-300">Publish your route, review parcel offers that fit your capacity and see the earning before you decide.</p>
                <ul className="mt-7 space-y-3">
                  {['Publish an eligible intercity journey', 'Review the parcel before accepting', 'Receive an eligible post-delivery payout'].map(item => <li className="flex items-center gap-3 text-sm font-bold text-white" key={item}><Check className="text-floodrop-amber" size={18} />{item}</li>)}
                </ul>
                <Link className="mt-9 inline-flex items-center gap-2 text-sm font-black text-floodrop-amber transition hover:gap-3" href="/carry-a-parcel">Explore traveller service <ArrowRight size={18} /></Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-black uppercase tracking-[.2em] text-amber-700">One connected flow</p>
            <h2 className="text-balance mt-4 text-4xl font-black tracking-[-.055em] text-floodrop-navy sm:text-5xl">From parcel details to confirmed delivery.</h2>
            <p className="mt-5 text-lg font-medium leading-8 text-slate-500">Each stage answers a different question: what is moving, who is carrying it, what has been paid and who currently has custody.</p>
          </div>

          <div className="relative mt-16 grid gap-4 md:grid-cols-5">
            <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-7 hidden h-px bg-slate-200 md:block" />
            {journeySteps.map((step, index) => (
              <article className="relative rounded-[1.5rem] border border-slate-200 bg-white p-6 md:border-0 md:bg-transparent md:p-0 md:text-center" key={step.title}>
                <span className={`relative mx-auto grid size-14 place-items-center rounded-2xl shadow-sm ${index === 2 ? 'bg-floodrop-amber text-floodrop-navy' : 'border border-slate-200 bg-white text-floodrop-navy'}`}><step.icon size={23} /></span>
                <p className="mt-6 text-xs font-black uppercase tracking-[.16em] text-slate-400">Step {index + 1}</p>
                <h3 className="mt-2 text-lg font-black text-floodrop-navy">{step.title}</h3>
                <p className="mt-2 text-sm font-medium leading-6 text-slate-500">{step.body}</p>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-3xl rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-center text-sm font-semibold leading-6 text-amber-950">
            An offer alone does not reserve traveller capacity. The parcel is committed only after traveller acceptance and confirmed sender payment.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-floodrop-navy px-5 py-24 text-white sm:px-8 lg:py-32">
        <div aria-hidden="true" className="hero-grid absolute inset-0 opacity-35" />
        <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.78fr_1.22fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[.2em] text-floodrop-amber">Trust at every stage</p>
            <h2 className="text-balance mt-4 text-4xl font-black tracking-[-.055em] sm:text-5xl">Safety is a sequence, not a single badge.</h2>
            <p className="mt-6 max-w-lg text-lg font-medium leading-8 text-slate-300">Verification helps identify the traveller. Clear parcel information supports the decision. OTPs and location-aware checks connect custody to real handovers.</p>
            <Link className="mt-8 inline-flex items-center gap-2 text-sm font-black text-floodrop-amber transition hover:gap-3" href="/parcel-policies">Review parcel policies <ArrowRight size={18} /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {trustItems.map(item => (
              <article className="rounded-[1.75rem] border border-white/10 bg-white/[.07] p-6 backdrop-blur" key={item.title}>
                <span className="grid size-12 place-items-center rounded-2xl bg-floodrop-amber text-floodrop-navy"><item.icon size={23} /></span>
                <h3 className="mt-6 text-xl font-black">{item.title}</h3>
                <p className="mt-3 text-sm font-medium leading-6 text-slate-300">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-floodrop-canvas px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[.72fr_1.28fr] lg:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[.2em] text-amber-700">Clarity built in</p>
              <h2 className="text-balance mt-4 text-4xl font-black tracking-[-.055em] text-floodrop-navy sm:text-5xl">Know what happens next.</h2>
            </div>
            <p className="max-w-2xl text-lg font-medium leading-8 text-slate-500 lg:justify-self-end">The service keeps money, progress and support connected to the same parcel booking—without making continuous live tracking a requirement for secure handovers.</p>
          </div>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {visibilityItems.map(item => (
              <article className="rounded-[1.75rem] border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg" key={item.title}>
                <div className="flex items-center justify-between gap-4">
                  <span className="grid size-13 place-items-center rounded-2xl bg-floodrop-amber-soft text-amber-700"><item.icon size={24} /></span>
                  <span className="text-xs font-black uppercase tracking-[.14em] text-slate-400">{item.label}</span>
                </div>
                <h3 className="mt-8 text-2xl font-black tracking-[-.035em] text-floodrop-navy">{item.title}</h3>
                <p className="mt-3 font-medium leading-7 text-slate-500">{item.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-5 flex flex-col gap-5 rounded-[1.75rem] border border-amber-200 bg-[#fff8df] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-emerald-700 shadow-sm"><Banknote size={23} /></span>
              <div><h3 className="text-xl font-black text-floodrop-navy">Traveller earnings stay visible.</h3><p className="mt-2 max-w-2xl text-sm font-medium leading-6 text-slate-600">The traveller sees the earning before acceptance. After successful delivery, sender payment and applicable checks, an eligible payout can move to the verified bank or UPI account.</p></div>
            </div>
            <span className="shrink-0 rounded-full bg-white px-4 py-2 text-xs font-black text-floodrop-navy shadow-sm">No cash collection</span>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:py-28">
        <div className="relative mx-auto grid max-w-7xl overflow-hidden rounded-[2.25rem] bg-floodrop-amber p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center lg:p-16">
          <div aria-hidden="true" className="paper-grid absolute inset-0 opacity-30" />
          <div className="relative max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[.2em] text-[#795600]">Choose your side of the journey</p>
            <h2 className="text-balance mt-4 text-4xl font-black tracking-[-.055em] text-floodrop-navy sm:text-5xl">A parcel to send—or space to carry one?</h2>
            <p className="mt-5 text-lg font-semibold leading-8 text-floodrop-navy/70">Start with the path that fits you. Both stay connected through one Floodrop Parcel booking.</p>
          </div>
          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:flex-col">
            <Link className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-floodrop-navy px-6 py-3.5 text-sm font-black text-white transition hover:bg-floodrop-navy-soft" href="/send-a-parcel">Send a parcel <ArrowRight size={18} /></Link>
            <Link className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-floodrop-navy/20 bg-white/60 px-6 py-3.5 text-sm font-black text-floodrop-navy transition hover:bg-white" href="/carry-a-parcel">Carry a parcel <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
