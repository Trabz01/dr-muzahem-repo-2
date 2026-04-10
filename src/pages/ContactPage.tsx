import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { motion } from 'motion/react';
import { Contact } from '../components/Contact';

// Dedicated contact page - full-page contact form and info
// Reuses the Contact component with page-specific styling
export const ContactPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <section className="py-24 bg-white pt-32">
        <div className="container mx-auto px-4">
          {/* Page header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-4 block">
              {t.nav.contact}
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              {t.contact.title}
            </h1>
          </motion.div>

          {/* Display contact form and info */}
          <Contact />
        </div>
      </section>
    </motion.div>
  );
};
