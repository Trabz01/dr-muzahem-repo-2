import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { motion } from 'motion/react';
import { CheckCircle2, Award, BookOpen, Globe, User } from 'lucide-react';

const aboutImg = 'https://res.cloudinary.com/dldyaqnbq/image/upload/v1775852385/5388995947511093289_ljgp5k.jpg';

// Dedicated About page with more detailed info and animations
// Shows Dr. Muzahem's background, experience, and qualifications
export const AboutPage: React.FC = () => {
  const { t, isRTL } = useLanguage();
  
  const aboutSrc = aboutImg;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <section className="py-24 bg-white overflow-hidden pt-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left side: Profile image with animations */}
            <motion.div
              initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-slate-50 bg-white aspect-[4/5] p-6">
                {aboutSrc ? (
                  <img
                    src={aboutSrc}
                    alt="Dr. Muzahem Taha"
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center bg-slate-50">
                    <User className="w-24 h-24 text-slate-300 mb-4" />
                    <p className="text-slate-400 text-sm font-medium">
                      {isRTL ? "يرجى تحميل صورة 'عن الطبيب' إلى src/assets باسم يبدأ بـ 'about'" : "Please upload 'about' image to src/assets starting with 'about'"}
                    </p>
                  </div>
                )}
              </div>
              
              {/* Decorative gradient blobs in background */}
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary-100 rounded-full -z-0 opacity-50 blur-3xl"></div>
              <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-primary-200 rounded-full -z-0 opacity-50 blur-3xl"></div>
              
              {/* Badge with AOSPINE info */}
              <div className="absolute bottom-10 left-10 bg-white p-6 rounded-2xl shadow-xl z-20 border border-slate-100 hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white">
                    <Award size={24} />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-slate-900">AOSPINE</p>
                    <p className="text-sm text-slate-500">MENA Chairman</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right side: Bio and timeline with staggered animations */}
            <motion.div
              initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-4 block">
                {t.nav.about}
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">
                {t.about.title}
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                {t.about.bio}
              </p>
              
              {/* Timeline items with staggered animations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {t.about.timeline.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -5, boxShadow: "0 12px 24px rgba(0,0,0,0.1)" }}
                    className="flex gap-4 items-start p-4 bg-slate-50 rounded-2xl border border-slate-100 transition-all hover:scale-105 cursor-pointer"
                  >
                    <div className="mt-1 text-primary-600">
                      <CheckCircle2 size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-1">{item.year}</p>
                      <p className="text-sm font-bold text-slate-800 leading-snug">{item.event}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
