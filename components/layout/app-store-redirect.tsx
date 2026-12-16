'use client';

import {ArrowLeft, ExternalLink, Smartphone} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import {useEffect, useState} from 'react';
import {FLOODROP_PLAY_STORE_URL} from '@/lib/app-links';

const STORE_URLS = {
  android: FLOODROP_PLAY_STORE_URL,
  ios: process.env.NEXT_PUBLIC_FLOODROP_APP_STORE_URL,
};

function PlayStoreLink({className = ''}: {className?: string}) {
  return (
    <a
      className={`inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-floodrop-navy ${className}`}
      href={STORE_URLS.android}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get Floodrop on Google Play"
    >
      <Image src="/play_store.svg" alt="Get it on Google Play" width={150} height={45} priority />
    </a>
  );
}

type Platform = 'android' | 'ios' | 'desktop';

function detectPlatform(): Platform {
  const userAgent = navigator.userAgent;

  if (/android/i.test(userAgent)) return 'android';
  if (/iPad|iPhone|iPod/i.test(userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';

  return 'desktop';
}

export function AppStoreRedirect() {
  const [platform, setPlatform] = useState<Platform | null>(null);

  useEffect(() => {
    const detected = detectPlatform();
    setPlatform(detected);

    if (detected !== 'desktop' && STORE_URLS[detected]) {
      window.location.replace(STORE_URLS[detected]);
    }
  }, []);

  const selectedUrl = platform && platform !== 'desktop' ? STORE_URLS[platform] : undefined;

  return (
    <main className="flex min-h-screen items-center justify-center bg-floodrop-canvas px-5 py-12">
      <div className="w-full max-w-lg rounded-[2rem] border border-slate-200 bg-white p-7 text-center shadow-[0_20px_70px_rgba(16,33,58,.08)] sm:p-10">
        <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-floodrop-amber text-floodrop-navy"><Smartphone size={30} /></span>
        <p className="mt-7 text-xs font-black uppercase tracking-[.2em] text-amber-700">Floodrop mobile app</p>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-floodrop-navy sm:text-4xl">Get the Floodrop app</h1>

        {platform === null && <p className="mt-4 text-slate-600">Checking your device…</p>}

        {platform === 'android' && (selectedUrl
          ? <><p className="mt-4 text-slate-600">Opening Google Play…</p><PlayStoreLink className="mt-7" /></>
          : <p className="mt-4 text-slate-600">The Google Play download link is not available yet. Please check back soon.</p>)}

        {platform === 'ios' && (selectedUrl
          ? <><p className="mt-4 text-slate-600">Opening the App Store…</p><a className="mt-7 inline-flex items-center gap-2 rounded-xl bg-floodrop-navy px-6 py-3 font-bold text-white" href={selectedUrl}>Open App Store <ExternalLink size={17} /></a></>
          : <p className="mt-4 text-slate-600">The App Store download link is not available yet. Please check back soon.</p>)}

        {platform === 'desktop' && <>
          <p className="mt-4 text-slate-600">Open this link on your phone to go to the right app store.</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <PlayStoreLink />
            {STORE_URLS.ios && <a className="inline-flex items-center justify-center gap-2 rounded-xl bg-floodrop-amber px-5 py-3 font-bold text-floodrop-navy" href={STORE_URLS.ios}>App Store <ExternalLink size={16} /></a>}
          </div>
        </>}

        <Link className="mx-auto mt-9 inline-flex items-center gap-2 text-sm font-bold text-floodrop-navy hover:underline" href="/"><ArrowLeft size={16} /> Back to home</Link>
      </div>
    </main>
  );
}
