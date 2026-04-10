import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { Instagram, Music2, Phone, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary-950 text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">{t.hero.name}</h3>
            <p className="text-primary-200 text-sm leading-relaxed opacity-80">
              {t.hero.title1}
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/dr.muzahemclinic" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://www.tiktok.com/@dr.muzahemclinic" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Music2 size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-white/10 pb-2 inline-block">{t.nav.home}</h4>
            <ul className="space-y-4 text-primary-100/70 text-sm">
              <li><a href="#home" className="hover:text-white transition-colors">{t.nav.home}</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">{t.nav.about}</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">{t.nav.services}</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">{t.nav.testimonials}</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">{t.nav.contact}</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-white/10 pb-2 inline-block">{t.nav.contact}</h4>
            <ul className="space-y-4 text-primary-100/70 text-sm">
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-primary-400" />
                <span>07508241883</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-primary-400" />
                <span>dr.muzahem@gmail.com</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-primary-400" />
                <span>Erbil International Hospital</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-white/10 pb-2 inline-block">Newsletter</h4>
            <p className="text-sm text-primary-100/70 mb-4">Stay updated with the latest spine health news.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email"
                className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 w-full"
              />
              <button className="bg-primary-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-primary-700 transition-colors">Join</button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-primary-100/50 text-xs">
          <p>© {new Date().getFullYear()} {t.hero.name}. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
};
