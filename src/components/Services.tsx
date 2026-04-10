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

const getServiceImage = (title: string) => {
  const normalizedTitle = title.toLowerCase().replace(/\s+/g, '');
  return serviceImageMap[normalizedTitle] || null;
};

export const Services: React.FC = () => {
  const { t, language } = useLanguage();

  const icons = [
    Shield,
    Activity,
    Zap,
    Layers,
    Heart,
    Repeat,
    Activity,
    Shield,
    Zap,
    Activity,
    Layers,
    Stethoscope,
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-4 block">
            {t.nav.services}
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
            {t.services.title}
          </h2>
          <div className="w-24 h-1.5 bg-primary-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.services.items.map((service, index) => {
            // Use the English title for matching
            const titleEn = translations.en.services.items[index].title;
            const serviceImage = getServiceImage(titleEn);
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 160, damping: 18, delay: index * 0.1 }}
                className="group bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col h-full"
              >
                {/* Image Header */}
                <div className="relative h-64 overflow-hidden bg-slate-100">
                  {serviceImage ? (
                    <img 
                      src={serviceImage} 
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-50">
                      <Stethoscope className="w-16 h-16 text-slate-200" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <div className="p-8 flex-grow">
                  <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors duration-300">
                    {React.createElement(icons[index % icons.length], {
                      className: "group-hover:text-white transition-colors duration-300 w-7 h-7"
                    })}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-primary-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
