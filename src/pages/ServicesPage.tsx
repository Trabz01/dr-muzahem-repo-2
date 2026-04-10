import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { translations } from '../translations';
import { motion } from 'motion/react';
import { Shield, Activity, Zap, Layers, Heart, Repeat, Stethoscope } from 'lucide-react';

const serviceImageMap: Record<string, string> = {
  totalkneereplacement: 'https://res.cloudinary.com/dldyaqnbq/image/upload/v1775852386/5388995947511093294_iqb9jf.jpg',
  totalhipreplacement: 'https://res.cloudinary.com/dldyaqnbq/image/upload/v1775852385/5388995947511093293_yeg3ua.jpg',
  totalshoulderreplacement: 'https://res.cloudinary.com/dldyaqnbq/image/upload/v1775852386/5388995947511093296_jmslox.jpg',
  kyphoplasty: 'https://res.cloudinary.com/dldyaqnbq/image/upload/v1775852384/5388995947511093286_vry7tv.jpg',
  spineendoscopy: 'https://res.cloudinary.com/dldyaqnbq/image/upload/v1775852385/5388995947511093292_ozo73z.jpg',
  spinalinjection: 'https://res.cloudinary.com/dldyaqnbq/image/upload/v1775852385/5388995947511093290_yhwgpf.jpg',
  complexspinesurgery: 'https://res.cloudinary.com/dldyaqnbq/image/upload/v1775852384/5388995947511093283_tbl2su.jpg',
  minimallyinvasivesurgery: 'https://res.cloudinary.com/dldyaqnbq/image/upload/v1775852385/5388995947511093288_wqky1h.jpg',
  deformitycorrection: 'https://res.cloudinary.com/dldyaqnbq/image/upload/v1775852384/5388995947511093284_rm8n0x.jpg',
  discfusion: 'https://res.cloudinary.com/dldyaqnbq/image/upload/v1775852384/5388995947511093285_pgvami.jpg',
  spinaltrauma: 'https://res.cloudinary.com/dldyaqnbq/image/upload/v1775852385/5388995947511093291_zqjxnt.jpg',
  revisionsurgery: 'https://res.cloudinary.com/dldyaqnbq/image/upload/v1775852384/5388995947511093287_fqtqos.jpg',
};

const getServiceImage = (titleEn: string) => {
  const normalizedTitle = titleEn.toLowerCase().replace(/\s+/g, '');
  return serviceImageMap[normalizedTitle] || null;
};

// Dedicated Services page showing all surgical procedures & treatments
export const ServicesPage: React.FC = () => {
  const { t, language } = useLanguage();

  // Set of icons used for different service cards
  const icons = [
    <Shield className="text-primary-600" size={32} />,
    <Activity className="text-primary-600" size={32} />,
    <Zap className="text-primary-600" size={32} />,
    <Layers className="text-primary-600" size={32} />,
    <Heart className="text-primary-600" size={32} />,
    <Repeat className="text-primary-600" size={32} />,
    <Activity className="text-primary-600" size={32} />,
    <Shield className="text-primary-600" size={32} />,
    <Zap className="text-primary-600" size={32} />,
    <Activity className="text-primary-600" size={32} />,
    <Layers className="text-primary-600" size={32} />,
    <Stethoscope className="text-primary-600" size={32} />,
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <section className="py-24 bg-white pt-32">
        <div className="container mx-auto px-4">
          {/* Page header with intro text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-4 block">
              {t.nav.services}
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              {t.services.title}
            </h1>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              {t.services.subtitle}
            </p>
          </motion.div>

          {/* Service cards grid with hover animations */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.services.items.map((service, index) => {
              const imageSrc = getServiceImage(translations.en.services.items[index].title);
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                  className="bg-white rounded-2xl overflow-hidden shadow-md transition-all hover:shadow-lg cursor-pointer"
                >
                  {/* Service image if available */}
                  {imageSrc && (
                    <img
                      src={imageSrc}
                      alt={service.title}
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <div className="p-6">
                    <div className="mb-4 p-3 bg-primary-100 rounded-lg w-fit">
                      {icons[index % icons.length]}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </motion.div>
  );
};
