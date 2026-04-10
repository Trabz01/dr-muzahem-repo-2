import React, { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { motion, AnimatePresence } from 'motion/react';
import { ImagePlus, GraduationCap, Globe2, Microscope, X, Maximize2 } from 'lucide-react';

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

export const TrainingSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const images = trainingImages.map((image) => ({
    src: image.src,
    alt: image.alt,
    caption: language === 'ar' ? image.captionAr : image.captionEn,
  }));

  const isArabic = language === 'ar';

  return (
    <section className="training relative overflow-hidden bg-slate-50 py-24 px-4 sm:px-6 lg:px-8" id="training">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
            {t.training.title}
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            {t.training.desc}
          </p>
        </motion.div>

        {images.length > 0 ? (
          <div className="gallery grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 160, damping: 18, delay: index * 0.1 }}
                className="group relative flex flex-col"
              >
                <div 
                  className="relative aspect-video overflow-hidden rounded-2xl bg-slate-100 shadow-xl cursor-pointer"
                  onClick={() => setSelectedImage(img.src)}
                >
                  <img 
                    src={img.src} 
                    alt={img.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 scale-[1.01]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div className="flex items-center text-white gap-2">
                      <Maximize2 className="w-5 h-5" />
                      <span className="text-sm font-medium">{isArabic ? "تكبير" : "Enlarge"}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 px-2">
                  <p className="text-slate-800 font-bold text-lg leading-tight">
                    {img.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-slate-300 rounded-3xl bg-white/50 backdrop-blur-sm"
          >
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6">
              <ImagePlus className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              {isArabic ? "لم يتم العثور على صور" : "No Images Found"}
            </h3>
            <p className="text-slate-600 text-center max-w-md mb-8">
              {isArabic 
                ? "يرجى تحميل صور التدريب إلى مجلد 'src/assets' ليتم عرضها تلقائياً في هذا القسم."
                : "Please upload your training images to the 'src/assets' folder to have them automatically displayed in this section."}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow-lg shadow-blue-200 flex items-center gap-2">
                <Globe2 className="w-5 h-5" />
                <span>{isArabic ? "التدريب الدولي" : "International Training"}</span>
              </div>
              <div className="px-6 py-3 bg-white text-slate-900 border border-slate-200 rounded-xl font-semibold shadow-sm flex items-center gap-2">
                <Microscope className="w-5 h-5" />
                <span>{isArabic ? "جراحة المنظار" : "Endoscopic Surgery"}</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/95 p-4 md:p-10 backdrop-blur-md"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={selectedImage}
              alt="Full size training image"
              className="max-w-full max-h-full rounded-xl shadow-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
