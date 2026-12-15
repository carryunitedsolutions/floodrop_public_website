'use client';

import {useState} from 'react';
import {ArrowDown, ArrowRight, Check, Package, Route, UserRound} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const steps = [
  {
    label: 'Create a parcel', role: 'Sender', title: 'Tell us what you want to send.',
    description: 'Choose the sending and destination areas. Add your parcel details and the person who will receive it.',
    actions: ['Add the parcel category, weight and photo.', 'Enter the receiver’s name and phone number.', 'Choose a delivery preference, review and create.'],
    result: 'Your parcel is ready to find a traveller.', custody: 'Still with the sender',
    image: 'Floodrop Parcel Booking Animation.gif', width: 553, height: 307,
    alt: 'Animated example of a sender creating a parcel in the app',
  },
  {
    label: 'Publish a journey', role: 'Traveller', title: 'Already travelling? Share your journey.',
    description: 'A verified traveller publishes a trip they already plan to make. This can happen before or after the sender creates a parcel.',
    actions: ['Choose train, bus, car or flight and your route.', 'Set pickup and drop-off points, departure and arrival times.', 'Add available parcel capacity and publish the journey.'],
    result: 'Senders can find this journey and review its details.', custody: 'Still with the sender',
    image: 'Floodrop Parcel Journey Publishing Animation.gif', width: 553, height: 309,
    alt: 'Animated example of a traveller publishing an intercity journey',
  },
  {
    label: 'Match & pay', role: 'Sender + traveller', title: 'Find a match. Accept. Then pay.',
    description: 'The sender chooses a suitable journey. Both people confirm before the parcel is handed over.',
    actions: ['Sender reviews the journey and sends an offer.', 'Traveller reviews the parcel and earning, then accepts.', 'Sender reviews the final price and pays in the app.'],
    result: 'Acceptance + confirmed payment = a committed booking.', custody: 'Still with the sender',
    image: 'Animated Floodrop Parcel Journey.gif', width: 508, height: 328,
    alt: 'Animated example of a sender searching for a matching traveller',
  },
  {
    label: 'Hand over at pickup', role: 'Sender → traveller', title: 'Meet. Hand over. Confirm pickup.',
    description: 'The sender and traveller meet at the pickup point shown in the booking. The traveller checks and receives the parcel.',
    actions: ['Sender physically hands the parcel to the traveller.', 'Sender shares the pickup OTP at the handover.', 'Traveller verifies it with a fresh device location.'],
    result: 'Pickup is confirmed. The parcel is now in transit.', custody: 'Now with the traveller',
    image: 'Floodrop Parcel Pickup Journey.gif', width: 553, height: 309,
    alt: 'Animated parcel pickup scene at the meeting point',
  },
  {
    label: 'Travel with the parcel', role: 'Traveller', title: 'Your parcel travels with its match.',
    description: 'The traveller carries the parcel safely on the planned journey to the destination.',
    actions: ['Traveller keeps the parcel secure during the trip.', 'Participants can check the booking’s delivery stage.', 'Live location is available when a tracking session is started.'],
    result: 'The traveller brings the parcel to the drop-off point.', custody: 'With the traveller',
    image: 'Animated Floodrop Parcel Journey (1).gif', width: 553, height: 309,
    alt: 'Animated traveller carrying a parcel on a Delhi to Mumbai journey',
  },
  {
    label: 'Receive the parcel', role: 'Traveller → receiver', title: 'The receiver collects the parcel.',
    description: 'The authorised receiver meets the traveller at the destination’s drop-off point.',
    actions: ['Traveller checks who is receiving the parcel.', 'Receiver takes the parcel and shares the drop-off OTP.', 'Traveller verifies this separate OTP at the handover.'],
    result: 'Delivery is confirmed. The receiver has the parcel.', custody: 'Now with the receiver',
    image: 'Floodrop Parcel Handover at Mumbai Central.gif', width: 553, height: 309,
    alt: 'Animated arrival and parcel handover scene at Mumbai Central',
  },
  {
    label: 'Traveller gets paid', role: 'Traveller', title: 'Delivery done. Earning eligible for payout.',
    description: 'Successful delivery, confirmed sender payment and applicable checks make the traveller’s earning eligible for payout.',
    actions: ['The booking shows delivery is complete.', 'Eligible payout goes to the verified bank or UPI account.', 'The receiver does not pay cash to the traveller.'],
    result: 'One parcel delivered. One journey put to good use.', custody: 'With the receiver',
    image: 'Animated Floodrop Payout Journey.gif', width: 508, height: 337,
    alt: 'Animated example of the traveller checking earnings after delivery',
  },
] as const;

export function HowItWorksPage() {
  const [showAnimation, setShowAnimation] = useState(true);

  return (
    <div className="bg-[#f8fafc]">
      <section className="px-5 pb-10 pt-10 sm:px-8 lg:pt-14">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[.2em] text-amber-700">Our services / How it works</p>
          <div className="mt-3 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div><h1 className="text-4xl font-black tracking-[-.055em] text-floodrop-navy sm:text-5xl">Floodrop Parcel</h1><p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">You send it. A traveller carries it. Your receiver collects it.</p></div>
            <Link href="/services" className="inline-flex items-center gap-2 self-start py-2 text-sm font-bold text-floodrop-navy lg:self-auto">Explore the service <ArrowRight size={16}/></Link>
          </div>

          <div className="mt-7 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center sm:p-6" aria-label="The three people in a parcel journey">
            {[
              {name: 'Sender', text: 'Has a parcel to send', icon: Package, color: 'bg-amber-100 text-amber-900'},
              {name: 'Traveller', text: 'Already going that way', icon: Route, color: 'bg-blue-100 text-blue-900'},
              {name: 'Receiver', text: 'Collects at the destination', icon: UserRound, color: 'bg-emerald-100 text-emerald-900'},
            ].map((person, index) => (
              <div key={person.name} className="contents">
                {index > 0 && <><ArrowRight aria-hidden="true" className="hidden text-slate-300 sm:block" size={20}/><ArrowDown aria-hidden="true" className="ml-4 text-slate-300 sm:hidden" size={16}/></>}
                <div className="flex items-center gap-3"><span className={`grid size-11 shrink-0 place-items-center rounded-xl ${person.color}`}><person.icon size={21}/></span><div><p className="font-extrabold text-floodrop-navy">{person.name}</p><p className="mt-0.5 text-xs leading-5 text-slate-500">{person.text}</p></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-14 sm:px-8" aria-labelledby="walkthrough-heading">
        <div className="mx-auto max-w-7xl">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div><h2 id="walkthrough-heading" className="text-2xl font-extrabold tracking-tight text-floodrop-navy">Follow one parcel, step by step</h2><p className="mt-1 text-sm leading-6 text-slate-500">Scroll through the complete journey, from creating a parcel to delivery.</p></div>
            <button type="button" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 focus-visible:outline-2 focus-visible:outline-amber-600" onClick={() => setShowAnimation(value => !value)}>{showAnimation ? 'Hide animations' : 'Show animations'}</button>
          </div>

          <ol className="space-y-6">
            {steps.map((step, stepIndex) => (
              <li key={step.label} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_12px_40px_rgba(16,33,58,0.04)]">
              <article aria-labelledby={`parcel-step-${stepIndex + 1}`} className="min-w-0 p-5 sm:p-7 lg:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <p className="flex items-center gap-3 font-extrabold text-floodrop-navy"><span className="rounded-xl bg-floodrop-navy px-3 py-2 text-sm text-white">Step {stepIndex + 1}</span>{step.label}</p>
                  <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-extrabold text-amber-900">{step.role}</span>
                </div>
                <div className="grid gap-7 lg:grid-cols-2 lg:items-center lg:gap-10">
                  <div>
                    <div className="flex aspect-[553/337] items-center justify-center overflow-hidden rounded-2xl bg-slate-100">
                      {showAnimation ? <Image key={step.image} src={`/parcel_service/${step.image}`} alt={step.alt} width={step.width} height={step.height} unoptimized className="h-auto w-full" sizes="(min-width: 1280px) 588px, (min-width: 1024px) 45vw, 100vw"/> : <div className="p-8 text-center text-slate-500"><Package className="mx-auto mb-3" size={32}/><p className="text-sm font-semibold">Animation hidden</p><p className="mt-2 text-xs">Follow the written steps alongside.</p></div>}
                    </div>
                    <p className="mt-3 text-xs text-slate-500">Illustration of the journey</p>
                  </div>
                  <div>
                    <h3 id={`parcel-step-${stepIndex + 1}`} className="text-balance text-2xl font-extrabold leading-tight tracking-[-.035em] text-floodrop-navy sm:text-3xl">{step.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
                    <ol className="mt-5 space-y-3">{step.actions.map((action, index) => <li key={action} className="flex items-start gap-3 text-sm leading-6 text-slate-700"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-500">{index + 1}</span>{action}</li>)}</ol>
                    <div className="mt-6 flex items-start gap-2 rounded-xl bg-emerald-50 p-4 text-sm font-semibold leading-6 text-emerald-900"><Check className="mt-1 shrink-0" size={17}/>{step.result}</div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-5 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3"><Package size={20} className="text-amber-600"/><div><p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Where is the parcel?</p><p className="mt-1 text-sm font-bold text-floodrop-navy">{step.custody}</p></div></div>
                  {stepIndex < steps.length - 1 && <span className="flex items-center gap-2 text-xs font-semibold text-slate-500">Next: {steps[stepIndex + 1].label}<ArrowDown size={15} aria-hidden="true"/></span>}
                </div>
              </article>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-center text-xs leading-6 text-slate-500">Pickup OTP comes from the sender. Drop-off OTP comes from the receiver. Each is shared at the actual handover.</p>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center"><div><h2 className="text-xl font-extrabold text-floodrop-navy">Ready to start your parcel journey?</h2><p className="mt-2 text-sm text-slate-500">Choose what you want to do.</p></div><div className="flex flex-wrap gap-3"><Link href="/send-a-parcel" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-floodrop-navy px-5 text-sm font-bold text-white">Send a parcel <ArrowRight size={16}/></Link><Link href="/carry-a-parcel" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-300 px-5 text-sm font-bold text-floodrop-navy">Carry a parcel <ArrowRight size={16}/></Link></div></div>
      </section>
    </div>
  );
}
