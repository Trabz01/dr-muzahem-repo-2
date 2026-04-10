import React from 'react';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { TrainingSection } from '../components/TrainingSection';
import { Services } from '../components/Services';
import { Testimonials } from '../components/Testimonials';
import { Contact } from '../components/Contact';
import { motion } from 'motion/react';

// Main landing page - displays all key sections in one view
// This is the default page when users first visit the site
export const HomePage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero section with main headline and CTA */}
      <Hero />
      
      {/* About Dr. Muzahem Taha section */}
      <About />
      
      {/* Training & certifications section with gallery */}
      <TrainingSection />
      
      {/* Services offered (various surgical procedures) */}
      <Services />
      
      {/* Patient testimonials & reviews */}
      <Testimonials />
      
      {/* Contact info & booking section */}
      <Contact />
    </motion.div>
  );
};
