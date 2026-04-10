import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { motion } from 'motion/react';
import { CheckCircle2, Award, BookOpen, Globe, User } from 'lucide-react';

const aboutImg = 'https://res.cloudinary.com/dldyaqnbq/image/upload/v1775852385/5388995947511093289_ljgp5k.jpg';

export const About: React.FC = () => {
  const { t, isRTL } = useLanguage();
  
  const aboutSrc = aboutImg;

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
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
            {/* Decorative Elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary-100 rounded-full -z-0 opacity-50 blur-3xl"></div>
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-primary-200 rounded-full -z-0 opacity-50 blur-3xl"></div>
            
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

          <motion.div
            initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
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
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {t.about.timeline.filter(item => item.year !== 'Fellowship' && item.year !== 'زمالة').map((item, index) => (
                <div key={index} className="flex gap-4 items-start p-4 bg-slate-50 rounded-2xl border border-slate-100 transition-all hover:shadow-md">
                  <div className="mt-1 text-primary-600">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-1">{item.year}</p>
                    <p className="text-sm font-bold text-slate-800 leading-snug">{item.event}</p>
                  </div>
                </div>
              ))}
              
              {/* Combined Fellowship Box */}
              {t.about.timeline.some(item => item.year === 'Fellowship' || item.year === 'زمالة') && (
                <div className="flex gap-4 items-start p-4 bg-primary-50 rounded-2xl border border-primary-100 transition-all hover:shadow-md md:col-span-2">
                  <div className="mt-1 text-primary-600">
                    <Award size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-2">
                      {isRTL ? "الزمالات" : "Fellowships"}
                    </p>
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                      {t.about.timeline
                        .filter(item => item.year === 'Fellowship' || item.year === 'زمالة')
                        .map((item, idx) => (
                          <p key={idx} className="text-sm font-bold text-slate-800 leading-snug flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-primary-600 rounded-full"></span>
                            {item.event}
                          </p>
                        ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-8 bg-primary-900 rounded-3xl text-white relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-3">
                  <BookOpen className="text-primary-400" />
                  {t.about.philosophyTitle}
                </h3>
                <p className="text-primary-100 leading-relaxed italic">
                  "{t.about.philosophy}"
                </p>
              </div>
              {/* Background Icon */}
              <Globe className="absolute -right-10 -bottom-10 w-40 h-40 text-white/5 group-hover:scale-110 transition-transform duration-500" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
