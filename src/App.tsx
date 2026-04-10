import React from 'react';
import { LanguageProvider, useLanguage } from './hooks/useLanguage';
import { cn } from './lib/utils';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingButtons } from './components/FloatingButtons';
import { HomePage } from './pages/HomePage';

function AppContent() {
  const { isRTL } = useLanguage();

  return (
    <div className={cn(isRTL ? 'rtl' : 'ltr', "overflow-x-hidden w-full")}>
      <Header />
      <main>
        <HomePage />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
