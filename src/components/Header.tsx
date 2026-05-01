import { useState } from 'react';
import { Menu, X, Globe, ChevronDown, LogIn, UserPlus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTranslation } from '../hooks/useTranslation';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onLoginClick: () => void;
}

export default function Header({ currentPage, onNavigate, onLoginClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const { t } = useTranslation();

  const navItems = [
    { key: 'home', label: t('nav.home') },
    { key: 'about', label: t('nav.about') },
    { key: 'services', label: t('nav.services'), hasDropdown: true },
    { key: 'investor-tiers', label: t('nav.investorTiers') },
    { key: 'news', label: t('nav.news') },
    { key: 'contact', label: t('nav.contact') },
  ];

  const serviceItems = [
    { key: 'fixed-income', label: t('services.fixedIncomeTitle') },
    { key: 'managed-funds', label: t('services.managedFundsTitle') },
    { key: 'equities', label: t('services.equitiesTitle') },
    { key: 'preipo', label: t('nav.preipo') },
  ];

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  };

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-sm z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div
            className="cursor-pointer group"
            onClick={() => handleNavigate('home')}
          >
            <img
              src="/logodark.png"
              alt="Kumbra Capital"
              className="h-[70px] md:h-[84px] w-auto transform group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          <nav className="hidden lg:flex items-center space-x-5 xl:space-x-8">
            {navItems.map((item) => (
              <div key={item.key} className="relative">
                {item.hasDropdown ? (
                  <div
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <button
                      onClick={() => handleNavigate(item.key)}
                      className={`text-sm font-medium transition-all duration-300 relative group flex items-center space-x-1 whitespace-nowrap ${
                        currentPage === item.key || currentPage === 'fixed-income' || currentPage === 'managed-funds' || currentPage === 'equities' || currentPage === 'preipo'
                          ? 'text-slate-900'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
                      <span
                        className={`absolute -bottom-1 left-0 w-full h-0.5 bg-slate-900 transform origin-left transition-transform duration-300 ${
                          currentPage === item.key || currentPage === 'fixed-income' || currentPage === 'managed-funds' || currentPage === 'equities' || currentPage === 'preipo' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </button>

                    {servicesDropdownOpen && (
                      <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 py-2 animate-fadeIn z-50">
                        {serviceItems.map((service) => (
                          <button
                            key={service.key}
                            onClick={() => handleNavigate(service.key)}
                            className={`block w-full text-left px-4 py-3 text-sm transition-colors duration-200 ${
                              currentPage === service.key
                                ? 'bg-slate-100 text-slate-900 font-semibold'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                            }`}
                          >
                            {service.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={() => handleNavigate(item.key)}
                    className={`text-sm font-medium transition-all duration-300 relative group whitespace-nowrap ${
                      currentPage === item.key
                        ? 'text-slate-900'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute -bottom-1 left-0 w-full h-0.5 bg-slate-900 transform origin-left transition-transform duration-300 ${
                        currentPage === item.key ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </button>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden lg:flex items-center space-x-3 xl:space-x-4">
            <button
              onClick={() => setLanguage(language === 'en' ? 'de' : 'en')}
              className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-all duration-300"
            >
              <Globe className="w-4 h-4" />
              <span>{language.toUpperCase()}</span>
            </button>
            <button
              onClick={onLoginClick}
              className="flex items-center space-x-2 px-3 xl:px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 border-2 border-slate-300 rounded-lg hover:border-slate-900 transition-all duration-300 whitespace-nowrap"
            >
              <LogIn className="w-4 h-4" />
              <span>{t('nav.login')}</span>
            </button>
            <button
              onClick={() => handleNavigate('apply')}
              className="flex items-center space-x-2 px-4 xl:px-6 py-2 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap"
            >
              <UserPlus className="w-4 h-4" />
              <span>{t('nav.apply')}</span>
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors duration-300"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-slate-900" />
            ) : (
              <Menu className="w-6 h-6 text-slate-900" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 animate-slideDown">
          <div className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <div key={item.key}>
                <button
                  onClick={() => item.hasDropdown ? setServicesDropdownOpen(!servicesDropdownOpen) : handleNavigate(item.key)}
                  className={`flex items-center justify-between w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                    currentPage === item.key
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && (
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
                  )}
                </button>
                {item.hasDropdown && servicesDropdownOpen && (
                  <div className="ml-4 mt-2 space-y-2">
                    {serviceItems.map((service) => (
                      <button
                        key={service.key}
                        onClick={() => handleNavigate(service.key)}
                        className={`block w-full text-left px-4 py-2 rounded-lg text-sm transition-all duration-300 ${
                          currentPage === service.key
                            ? 'bg-slate-200 text-slate-900 font-semibold'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {service.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <button
              onClick={() => setLanguage(language === 'en' ? 'de' : 'en')}
              className="flex items-center space-x-2 w-full px-4 py-3 text-slate-600 hover:bg-slate-100 rounded-lg transition-all duration-300"
            >
              <Globe className="w-4 h-4" />
              <span>{language === 'en' ? 'Deutsch' : 'English'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
