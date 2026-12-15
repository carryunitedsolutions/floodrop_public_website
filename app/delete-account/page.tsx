import type {Metadata} from 'next';
import {ArrowRight, Mail, ShieldCheck, Trash2} from 'lucide-react';
import Link from 'next/link';
import {SiteFooter} from '@/components/layout/site-footer';
import {SiteHeader} from '@/components/layout/site-header';

export const metadata: Metadata = {
  title: 'Delete Your Floodrop Account & Data | Floodrop',
  description: 'Learn how to request deletion of your Floodrop account and associated data by contacting support, including what happens after your request.',
  keywords: ['delete Floodrop account', 'Floodrop data deletion', 'Floodrop privacy request'],
  alternates: {canonical: '/delete-account'},
};

const email = 'support@floodrop.com';
const subject = 'Floodrop account and data deletion request';
const body = 'Hello Floodrop Support,\n\nI would like to request deletion of my Floodrop account and associated personal data.\n\nRegistered mobile number: \n\nPlease contact me to verify my identity and explain the next steps.\n';
const emailLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const steps = [
  {number: '01', title: 'Send your request', description: 'Email us using the button below. Include the mobile number registered with your Floodrop account so we can find your request.'},
  {number: '02', title: 'Verify your identity', description: 'Our support team will contact you to verify that you own the account. Do not email Aadhaar, KYC documents, passwords or OTPs.'},
  {number: '03', title: 'Review and process', description: 'We will review active parcel journeys, payments and any legal or dispute-related records, then process deletion of eligible account data and explain any information we must retain.'},
] as const;

export default function DeleteAccountPage() {
  return (
    <main className="min-h-screen bg-white text-floodrop-navy">
      <SiteHeader />
      <section className="px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-3xl">
            <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-floodrop-amber-soft text-amber-700"><Trash2 size={27} /></span>
            <p className="mt-7 text-sm font-black uppercase tracking-[.18em] text-amber-700">Privacy & account controls</p>
            <h1 className="mt-3 text-balance text-4xl font-black tracking-[-.055em] sm:text-5xl">Delete your Floodrop account & data</h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">You can request deletion even if you no longer have the app. Send an email to Floodrop Support to start the process.</p>
            <a className="mt-8 inline-flex items-center gap-3 rounded-xl bg-floodrop-navy px-6 py-4 text-sm font-black text-white transition hover:bg-floodrop-navy-soft" href={emailLink}><Mail size={19} /> Email a deletion request <ArrowRight size={18} /></a>
            <p className="mt-3 text-sm text-slate-500">Or write to <a className="font-bold text-floodrop-navy underline underline-offset-2" href={`mailto:${email}`}>{email}</a> with the subject “{subject}”.</p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {steps.map(step => <article className="rounded-2xl border border-slate-200 bg-floodrop-canvas p-6" key={step.number}>
              <p className="text-sm font-black text-amber-700">{step.number}</p>
              <h2 className="mt-3 text-xl font-black">{step.title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{step.description}</p>
            </article>)}
          </div>

          <div className="mt-10 rounded-2xl border border-amber-200 bg-[#fffaf0] p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <ShieldCheck className="mt-0.5 shrink-0 text-amber-700" size={25} />
              <div>
                <h2 className="text-xl font-black">What happens to your information?</h2>
                <p className="mt-3 leading-7 text-slate-600">The request covers your account and associated personal data, including profile, verification and parcel or journey information, subject to applicable law. Some transaction, payment, fraud-prevention or dispute records may need to be kept for a limited lawful purpose. We will explain this when we respond; simply deactivating the account is not treated as deletion.</p>
                <p className="mt-4 leading-7 text-slate-600">For more detail about data handling and retention, read the <Link className="font-bold text-floodrop-navy underline underline-offset-2" href="/privacy">Floodrop Privacy Policy</Link>.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
