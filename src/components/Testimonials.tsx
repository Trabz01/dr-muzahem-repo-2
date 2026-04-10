import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Star, PlayCircle, X } from 'lucide-react';
import { testimonialsData } from './testimonialsData';

export const Testimonials: React.FC = () => {
  const { language, t, isRTL } = useLanguage();
  const [selectedVideo, setSelectedVideo] = React.useState<string | null>(null);
  const data = testimonialsData[language];

  const videos = [
    {
      src: 'https://res.cloudinary.com/dldyaqnbq/video/upload/v1775853631/download_11_moxt93.mp4',
      titleEn: 'Dr. Muzahem: Expert in Action',
      titleAr: 'د. مزاحم: خبير في العمل',
    },
    {
      src: 'https://res.cloudinary.com/dldyaqnbq/video/upload/v1775853636/download_10_pn6grk.mp4',
      titleEn: 'Surgical success',
      titleAr: 'نجاح جراحي',
    },
    {
      src: 'https://res.cloudinary.com/dldyaqnbq/video/upload/v1775853635/download_9_unqasx.mp4',
      titleEn: 'Surgical success',
      titleAr: 'نجاح جراحي',
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-4 block">
            {t.nav.testimonials}
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
            {t.testimonials.title}
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {t.testimonials.subtitle}
          </p>
          <div className="w-24 h-1.5 bg-primary-600 mx-auto rounded-full mt-6"></div>
        </motion.div>

        {/* Video Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {videos.map((video, i) => (
            <motion.div
              key={`video-${i}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02, y: -6 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 160, damping: 20 }}
              className="relative aspect-video bg-slate-900 rounded-3xl overflow-hidden group cursor-pointer shadow-xl"
              onClick={() => setSelectedVideo(video.src)}
            >
              <video
                src={video.src}
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                muted
                playsInline
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-primary-600 group-hover:scale-110 transition-all duration-300">
                  <PlayCircle className="text-white" size={32} />
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white font-bold text-lg">
                  {language === 'ar' ? video.titleAr : video.titleEn}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Modal */}
        <AnimatePresence>
          {selectedVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/95 p-4 md:p-10 backdrop-blur-md"
              onClick={() => setSelectedVideo(null)}
            >
              <button
                className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-[70]"
                onClick={() => setSelectedVideo(null)}
              >
                <X className="w-8 h-8" />
              </button>
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden shadow-2xl bg-black"
                onClick={(e) => e.stopPropagation()}
              >
                <video
                  src={selectedVideo}
                  controls
                  autoPlay
                  className="w-full h-full"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Text Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 180, damping: 22, delay: (index % 3) * 0.1 }}
              className="p-8 bg-slate-50 rounded-3xl border border-slate-100 relative group hover:bg-white hover:shadow-xl transition-all duration-300"
            >
              <Quote className="absolute top-6 right-6 text-primary-100 group-hover:text-primary-200 transition-colors" size={40} />
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={16} fill="currentColor" className="text-amber-400" />
                ))}
              </div>
              <p className="text-slate-800 font-bold mb-4 leading-relaxed">
                "{item.story}"
              </p>
              <p className="text-slate-600 text-sm mb-6 italic">
                {item.experience}
              </p>
              <div className="flex items-center gap-4 pt-6 border-t border-slate-200">
                <div className="w-10 h-10 bg-primary-200 rounded-full flex items-center justify-center text-primary-700 font-bold">
                  {item.name[0]}
                </div>
                <p className="font-bold text-slate-900">{item.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
