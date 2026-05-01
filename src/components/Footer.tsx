import { Mail, Phone, MapPin } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const { t } = useTranslation();

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="mb-4">
              <img
                src="/logolight.png"
                alt="Kumbra Capital"
                className="h-[70px] w-auto mb-4"
              />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              {t('footer.regulated')}
            </p>
            <div className="mt-4 space-y-1 text-sm text-slate-400">
              <p>{t('footer.companyNumber')}: 08257360</p>
              <p>
                <button
                  onClick={() => onNavigate('regulation-lei')}
                  className="hover:text-white transition-colors"
                >
                  {t('footer.lei')}: 213800SWT61W51KLMJ18
                </button>
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t('footer.company')}</h3>
            <ul className="space-y-2">
              {['about', 'services', 'preipo', 'contact'].map((page) => (
                <li key={page}>
                  <button
                    onClick={() => onNavigate(page)}
                    className="text-slate-400 hover:text-white transition-colors duration-300 text-sm"
                  >
                    {t(`nav.${page}`)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t('footer.legal')}</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('privacy')}
                  className="text-slate-400 hover:text-white transition-colors duration-300 text-sm"
                >
                  {t('footer.privacy')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('terms')}
                  className="text-slate-400 hover:text-white transition-colors duration-300 text-sm"
                >
                  {t('footer.terms')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('disclaimer')}
                  className="text-slate-400 hover:text-white transition-colors duration-300 text-sm"
                >
                  {t('footer.disclaimer')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('cookies')}
                  className="text-slate-400 hover:text-white transition-colors duration-300 text-sm"
                >
                  {t('footer.cookies')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('regulation-lei')}
                  className="text-slate-400 hover:text-white transition-colors duration-300 text-sm"
                >
                  {t('footer.regulationLEI')}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t('footer.contact')}</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2 text-slate-400">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>124 City Road, London EC1V 2NX, UK</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors duration-300">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a href="mailto:info@kumbracapital.com">info@kumbracapital.com</a>
              </div>
              <div className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors duration-300">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a href="tel:+442030510700">+44 (0)20 3051 0700</a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="text-center mb-6">
            <p className="text-slate-300 text-sm mb-2">
              <strong>Now accepting cryptocurrency payments</strong> | Investment tiers starting from £1,000
            </p>
            <p className="text-slate-400 text-xs">
              0% fees on crypto settlements | Transparent tiered pricing | Capital at risk
            </p>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-400 text-sm">
              © {new Date().getFullYear()} Kumbra Capital Ltd. {t('footer.rights')}
            </p>
            <div className="flex items-center gap-3">
              <span className="text-slate-500 text-xs">{t('regulation.accreditedThrough')}</span>
              <img
                src="/lse-white.svg"
                alt="London Stock Exchange"
                className="h-8 md:h-16 w-auto opacity-70 hover:opacity-100 transition-opacity"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
