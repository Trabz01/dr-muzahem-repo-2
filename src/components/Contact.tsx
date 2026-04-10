import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, Instagram, Music2 } from 'lucide-react';

export const Contact: React.FC = () => {
  const { t, isRTL } = useLanguage();

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-4 block">
                {t.nav.contact}
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">
                {t.contact.title}
              </h2>
              
              <div className="space-y-8 mb-12">
                <div className="flex gap-6 items-start">
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-md flex items-center justify-center text-primary-600 shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{t.contact.phone}</p>
                    <div className="flex flex-col gap-1">
                      <a href="tel:07508241883" className="text-xl font-bold text-slate-900 hover:text-primary-600 transition-colors">07508241883</a>
                      <a href="tel:07744456465" className="text-xl font-bold text-slate-900 hover:text-primary-600 transition-colors">07744456465</a>
                    </div>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-md flex items-center justify-center text-primary-600 shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{t.contact.email}</p>
                    <a href="mailto:dr.muzahem@gmail.com" className="text-xl font-bold text-slate-900 hover:text-primary-600 transition-colors">dr.muzahem@gmail.com</a>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-md flex items-center justify-center text-primary-600 shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Clinic Address</p>
                    <p className="text-xl font-bold text-slate-900 leading-relaxed">{t.contact.address}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/dr.muzahemclinic"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white rounded-xl flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                >
                  <Instagram size={24} />
                </a>
                <a
                  href="https://www.tiktok.com/@dr.muzahemclinic"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                >
                  <Music2 size={24} />
                </a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-3xl shadow-2xl border border-slate-100"
            >
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">{t.contact.form.name}</label>
                    <input
                      type="text"
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">{t.contact.form.phone}</label>
                    <input
                      type="tel"
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                      placeholder="0750..."
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">{t.contact.form.email}</label>
                  <input
                    type="email"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                    placeholder="example@mail.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">{t.contact.form.message}</label>
                  <textarea
                    rows={4}
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all resize-none"
                    placeholder="Your message here..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-lg shadow-primary-600/20"
                >
                  <Send size={20} />
                  {t.contact.form.submit}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
