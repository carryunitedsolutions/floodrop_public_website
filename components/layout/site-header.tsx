'use client';

import {Globe2, Menu, X} from 'lucide-react';
import Link from 'next/link';
import {useTranslations} from 'next-intl';
import {useState} from 'react';
import {useSiteLocale} from './language-provider';
import {Logo} from './logo';
import {navigation} from './navigation';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = useTranslations('Navigation');
  const {locale, setLocale} = useSiteLocale();
  const labels: Record<(typeof navigation)[number]['href'], string> = {
    '/': t('home'),
    '/how-it-works': t('howItWorks'),
    '/services': t('services'),
    '/faqs': t('faqs'),
  };

  return (
    <header className="sticky inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main navigation">
        <Logo />
        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map(item => <Link key={item.href} className="text-sm font-extrabold text-slate-600 transition hover:text-floodrop-navy" href={item.href}>{labels[item.href]}</Link>)}
        </div>
        <div className="ml-auto flex items-center gap-2 sm:gap-3 lg:ml-0">
          <label className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-floodrop-navy sm:px-3">
            <Globe2 size={17} aria-hidden="true" />
            <select aria-label={t('language')} className="max-w-18 cursor-pointer bg-transparent text-xs font-extrabold outline-none sm:max-w-none sm:text-sm" value={locale} onChange={event => setLocale(event.target.value as 'en' | 'hi')}>
              <option value="en">English</option>
              <option value="hi">हिंदी</option>
            </select>
          </label>
          <Link className="hidden rounded-xl bg-floodrop-navy px-5 py-3 text-sm font-black text-white transition hover:bg-floodrop-navy-soft sm:inline-flex" href="/get-started">{t('getStarted')}</Link>
        </div>
        <button className="grid size-10 place-items-center rounded-xl bg-slate-100 text-floodrop-navy lg:hidden" onClick={() => setMenuOpen(value => !value)} aria-label="Toggle navigation" aria-expanded={menuOpen} type="button">
          {menuOpen ? <X size={21}/> : <Menu size={21}/>} 
        </button>
      </nav>
      {menuOpen && (
        <div className="absolute inset-x-0 top-full border-b border-slate-200 bg-white p-3 shadow-xl lg:hidden">
          {navigation.map(item => <Link key={item.href} className="block rounded-xl px-4 py-3.5 font-extrabold text-slate-700 hover:bg-slate-50" href={item.href} onClick={() => setMenuOpen(false)}>{labels[item.href]}</Link>)}
          <Link className="mt-2 block rounded-xl bg-floodrop-navy px-4 py-3.5 text-center font-black text-white" href="/get-started" onClick={() => setMenuOpen(false)}>{t('getStarted')}</Link>
        </div>
      )}
    </header>
  );
}
