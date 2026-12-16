import {Facebook, Instagram, PackageOpen, Route, Smartphone} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import {FLOODROP_PLAY_STORE_URL} from '@/lib/app-links';
import {Logo} from './logo';
import {navigation} from './navigation';

export function SiteFooter({showAppCta = false}: {showAppCta?: boolean}) {
  return (
    <footer id={showAppCta ? 'get-started' : undefined}>
      {showAppCta && <section className="bg-[#fff8df] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-black uppercase tracking-[.2em] text-amber-700">Get the Floodrop app</p>
            <h2 className="text-balance mt-4 text-4xl font-black tracking-[-.055em] text-floodrop-navy sm:text-5xl">One app. Two ways to move parcels.</h2>
            <span aria-hidden="true" className="mx-auto mt-5 block h-1.5 w-24 rounded-full bg-floodrop-amber" />
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-2">
            <article className="group relative overflow-hidden rounded-[1.75rem] border border-amber-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl sm:p-8">
              <div className="absolute -right-12 -top-12 size-40 rounded-full bg-floodrop-amber/15 transition group-hover:scale-110" />
              <div className="relative flex items-start gap-5">
                <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-floodrop-amber text-floodrop-navy"><PackageOpen size={29}/></span>
                <div><p className="text-sm font-black uppercase tracking-[.14em] text-amber-700">For senders</p><h3 className="mt-2 text-2xl font-black tracking-[-.035em] text-floodrop-navy">Send a parcel</h3><p className="mt-2 font-medium leading-7 text-slate-500">Create a parcel booking, find a suitable traveller and follow the handover journey.</p></div>
              </div>
              <div className="relative mt-7 flex items-center gap-3 rounded-2xl bg-floodrop-navy px-5 py-4 text-white"><Smartphone size={22} className="text-floodrop-amber"/><div><p className="text-xs font-bold text-slate-400">Floodrop mobile app</p><p className="mt-0.5 font-black">Customer experience</p></div></div>
            </article>

            <article className="group relative overflow-hidden rounded-[1.75rem] bg-floodrop-navy p-6 text-white transition hover:-translate-y-1 hover:shadow-xl sm:p-8">
              <div className="absolute -right-12 -top-12 size-40 rounded-full border-[2.5rem] border-white/[.06] transition group-hover:scale-110" />
              <div className="relative flex items-start gap-5">
                <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-white/10 text-floodrop-amber"><Route size={29}/></span>
                <div><p className="text-sm font-black uppercase tracking-[.14em] text-floodrop-amber">For travellers</p><h3 className="mt-2 text-2xl font-black tracking-[-.035em]">Carry on your journey</h3><p className="mt-2 font-medium leading-7 text-slate-300">Publish an intercity journey and review parcel opportunities that fit your route.</p></div>
              </div>
              <div className="relative mt-7 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 text-floodrop-navy"><Smartphone size={22} className="text-amber-600"/><div><p className="text-xs font-bold text-slate-400">Floodrop mobile app</p><p className="mt-0.5 font-black">Traveller experience</p></div></div>
            </article>
          </div>
        </div>
      </section>}

      <section className="bg-floodrop-navy px-5 text-white sm:px-8">
        <div className="mx-auto max-w-7xl py-14 lg:py-16">
          <div className="grid gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_.7fr_.7fr_.8fr]">
            <div className="max-w-sm">
              <Logo light />
              <p className="mt-5 font-medium leading-7 text-slate-300">Send parcels super fast. Travellers earn extra.</p>
              <div className="mt-7">
                {/* <p className="mb-3 text-sm font-black text-white">Download the Floodrop app</p> */}
                <a
                  href={FLOODROP_PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get Floodrop on Google Play"
                  className="inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-floodrop-amber"
                >
                  <Image src="/play_store.svg" alt="Get it on Google Play" width={150} height={45} />
                </a>
              </div>
              <div className="mt-7 flex items-center gap-3">
                <a href="https://www.instagram.com/floodrop/" aria-label="Floodrop on Instagram" target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center rounded-full border border-white/15 text-slate-300 transition hover:border-floodrop-amber hover:bg-floodrop-amber hover:text-floodrop-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-floodrop-amber"><Instagram size={19} aria-hidden="true" /></a>
                <a href="https://www.facebook.com/profile.php?id=61597519594469" aria-label="Floodrop on Facebook" target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center rounded-full border border-white/15 text-slate-300 transition hover:border-floodrop-amber hover:bg-floodrop-amber hover:text-floodrop-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-floodrop-amber"><Facebook size={19} aria-hidden="true" /></a>
                <a href="https://x.com/floodropx" aria-label="Floodrop on X" target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center rounded-full border border-white/15 text-lg font-black text-slate-300 transition hover:border-floodrop-amber hover:bg-floodrop-amber hover:text-floodrop-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-floodrop-amber"><span aria-hidden="true">𝕏</span></a>
              </div>
              <div className="mt-7 space-y-4 border-t border-white/10 pt-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="text-xs font-semibold text-slate-300">Payments secured by</span>
                  <Image src="/cashfree-white-logo.svg" alt="Cashfree" width={142} height={24} />
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="text-xs font-semibold text-slate-300">Aadhaar verification via</span>
                  <Image src="/digilocker-white-logo.png" alt="DigiLocker" width={164} height={33} />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-base font-black text-white">Explore</h3>
              <nav className="mt-5 flex flex-col gap-3.5" aria-label="Footer explore navigation">
                {navigation.map(item => <Link key={item.href} className="text-sm font-semibold text-slate-300 transition hover:text-floodrop-amber" href={item.href}>{item.label}</Link>)}
              </nav>
            </div>

            <div>
              <h3 className="text-base font-black text-white">Parcel</h3>
              <nav className="mt-5 flex flex-col gap-3.5" aria-label="Footer parcel navigation">
                <Link className="text-sm font-semibold text-slate-300 transition hover:text-floodrop-amber" href="/send-a-parcel">Send a parcel</Link>
                <Link className="text-sm font-semibold text-slate-300 transition hover:text-floodrop-amber" href="/carry-a-parcel">Carry a parcel</Link>
                <Link className="text-sm font-semibold text-slate-300 transition hover:text-floodrop-amber" href="/help-support">Help & support</Link>
              </nav>
            </div>

            <div>
              <h3 className="text-base font-black text-white">Our Services</h3>
              <nav className="mt-5 flex flex-col gap-3.5" aria-label="Footer legal navigation">
                <Link className="text-sm font-semibold text-slate-300 transition hover:text-floodrop-amber" href="/privacy">Parcel: Privacy Policy</Link>
                <Link className="text-sm font-semibold text-slate-300 transition hover:text-floodrop-amber" href="/delete-account">Delete Account & Data</Link>
                <Link className="text-sm font-semibold text-slate-300 transition hover:text-floodrop-amber" href="/platform-terms">Parcel: General Terms</Link>
                <Link className="text-sm font-semibold text-slate-300 transition hover:text-floodrop-amber" href="/grievance">Parcel: Grievance Policy</Link>
                <Link className="text-sm font-semibold text-slate-300 transition hover:text-floodrop-amber" href="/sender-terms">Parcel: Sender Terms</Link>
                <Link className="text-sm font-semibold text-slate-300 transition hover:text-floodrop-amber" href="/traveller-terms">Parcel: Traveller Terms</Link>
                <Link className="text-sm font-semibold text-slate-300 transition hover:text-floodrop-amber" href="/parcel-policies">Parcel: Parcel Policies</Link>
              </nav>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-7 text-sm font-semibold text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Floodrop. All rights reserved.</p><p>Made for better parcel journeys.</p>
          </div>
        </div>
      </section>
    </footer>
  );
}
