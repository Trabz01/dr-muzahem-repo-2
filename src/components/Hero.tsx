import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { motion } from 'motion/react';
import { ChevronRight, Award, ShieldCheck, Users, User } from 'lucide-react';

const heroBg = 'https://res.cloudinary.com/dldyaqnbq/image/upload/v1775852384/5388995947511093282_yzkzsf.jpg';

export const Hero: React.FC = () => {
  const { t, isRTL } = useLanguage();

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-900">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/60 to-slate-900/30 z-10"></div>
        <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-900/20 via-transparent to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500/20 text-primary-300 text-sm font-bold mb-6 backdrop-blur-sm border border-primary-500/30">
              {t.hero.achievements}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
              {t.hero.name}
            </h1>
            <div className="space-y-3 mb-10">
              <p className="text-xl md:text-2xl text-primary-100 font-medium flex items-center gap-3">
                <span className="w-8 h-[2px] bg-primary-500"></span>
                {t.hero.title1}
              </p>
              <p className="text-lg md:text-xl text-slate-300 font-medium opacity-90">
                {t.hero.title2}
              </p>
              <p className="text-lg md:text-xl text-slate-300 font-medium opacity-90">
                {t.hero.title3}
              </p>
              <p className="text-lg md:text-xl text-slate-300 font-medium opacity-90">
                {t.hero.title4}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <motion.a
                href="#services"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 190, damping: 16 }}
                className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-full font-bold text-lg transition-all transform flex items-center gap-2 shadow-lg shadow-primary-600/20"
              >
                {t.hero.cta}
                <ChevronRight className={isRTL ? 'rotate-180' : ''} />
              </motion.a>
              <motion.a
                href="#about"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-full font-bold text-lg transition-all backdrop-blur-sm"
              >
                {t.nav.about}
              </motion.a>
            </div>
          </motion.div>

          {/* Stats/Badges */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16"
          >
            <div className="flex items-center gap-4 text-white bg-white/5 p-4 rounded-3xl backdrop-blur-sm border border-white/10">
              <div className="p-3 rounded-2xl bg-primary-500/20 border border-primary-500/30 shrink-0">
                <Award className="text-primary-400" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold">25+</p>
                <p className="text-xs text-slate-400 uppercase tracking-widest">{t.hero.stats.experience}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-white bg-white/5 p-4 rounded-3xl backdrop-blur-sm border border-white/10">
              <div className="p-3 rounded-2xl bg-primary-500/20 border border-primary-500/30 shrink-0">
                <Users className="text-primary-400" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold">20,000+</p>
                <p className="text-xs text-slate-400 uppercase tracking-widest">{t.hero.stats.surgeries}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-white bg-white/5 p-4 rounded-3xl backdrop-blur-sm border border-white/10">
              <div className="p-3 rounded-2xl bg-primary-500/20 border border-primary-500/30 shrink-0">
                <ShieldCheck className="text-primary-400" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold">Global</p>
                <p className="text-xs text-slate-400 uppercase tracking-widest">{t.hero.stats.leadership}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
