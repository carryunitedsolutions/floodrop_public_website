'use client';

import {NextIntlClientProvider} from 'next-intl';
import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';
import {messages, type SiteLocale} from '@/lib/i18n/messages';

const LanguageContext = createContext<{
  locale: SiteLocale;
  setLocale: (locale: SiteLocale) => void;
} | null>(null);

export function LanguageProvider({children}: {children: ReactNode}) {
  const [locale, setLocale] = useState<SiteLocale>('en');

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  function changeLocale(nextLocale: SiteLocale) {
    setLocale(nextLocale);
  }

  return (
    <LanguageContext.Provider value={{locale, setLocale: changeLocale}}>
      <NextIntlClientProvider locale={locale} messages={messages[locale]} timeZone="Asia/Kolkata">
        {children}
      </NextIntlClientProvider>
    </LanguageContext.Provider>
  );
}

export function useSiteLocale() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useSiteLocale must be used inside LanguageProvider');
  return context;
}
