import React, { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { motion, AnimatePresence } from 'motion/react';
import { X, Maximize2 } from 'lucide-react';

const trainingImages = [
  {
    src: 'https://res.cloudinary.com/dldyaqnbq/image/upload/v1775852384/5388995947511093297_wo7npv.jpg',
    alt: 'AO Spine Advanced MISS Training Dubai',
    captionEn: 'AO Spine Advanced MISS Training Dubai',
    captionAr: 'تدريب AO Spine المتقدم في دبي',
  },
  {
    src: 'https://res.cloudinary.com/dldyaqnbq/image/upload/v1775852385/5388995947511093298_m476zy.jpg',
    alt: 'International spine surgery seminar',
    captionEn: 'International Spine Surgery Seminar',
    captionAr: 'ندوة دولية لجراحة العمود الفقري',
  },
  {
    src: 'https://res.cloudinary.com/dldyaqnbq/image/upload/v1775852385/5388995947511093299_pwowfc.jpg',
    alt: 'Live endoscopic spine surgery training',
    captionEn: 'Live Endoscopic Spine Surgery Training',
    captionAr: 'تدريب حي على جراحة العمود الفقري بالمنظار',
  },
];

// Dedicated training page with image gallery
// Shows certifications and professional development programs
export const TrainingPage: React.FC = () => {
  const { t, language } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const images = trainingImages.map((image) => ({
    src: image.src,
    alt: image.alt,
    caption: language === 'ar' ? image.captionAr : image.captionEn,
  }));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <section className="relative overflow-hidden bg-white py-24 px-4 sm:px-6 lg:px-8 pt-32">
        <div className="max-w-7xl mx-auto">
          {/* Page header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-4 block">
              {t.nav.training}
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              {t.training.title}
            </h1>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              {t.training.desc}
            </p>
          </motion.div>

          {/* Image gallery grid with hover states and click to enlarge */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="relative group cursor-pointer"
                onClick={() => setSelectedImage(image.src)}
              >
                {/* Image container with hover overlay */}
                <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {/* Hover overlay with magnify icon */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileHover={{ opacity: 1, scale: 1 }}
                      className="bg-white/90 p-3 rounded-full"
                    >
                      <Maximize2 size={24} className="text-slate-900" />
                    </motion.div>
                  </div>
                </div>
                {/* Image caption */}
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                  className="mt-4 text-center font-semibold text-slate-700"
                >
                  {image.caption}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Lightbox modal for viewing full-size images */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="relative max-w-4xl w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selectedImage}
                  alt="Training"
                  className="w-full h-auto rounded-2xl"
                />
                {/* Close button in top right */}
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 bg-white/90 hover:bg-white p-2 rounded-full transition-colors"
                  aria-label="Close"
                >
                  <X size={24} className="text-slate-900" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </motion.div>
  );
};
