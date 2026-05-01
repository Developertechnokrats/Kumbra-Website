import { Shield, CheckCircle, Globe, Building2, FileCheck, ExternalLink, Award, Scale, Lock } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';

export default function RegulationLEI() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/london-stock-exchange-group_wall_pic.jpg"
            alt="London Stock Exchange"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/85 to-slate-900/70"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-3xl">
            <div className="mb-8">
              <p className="text-slate-400 text-sm uppercase tracking-wider mb-3">{t('regulation.accreditedThrough')}</p>
              <img
                src="/lse-white.svg"
                alt="London Stock Exchange"
                className="h-12 md:h-16 w-auto"
              />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              {t('regulation.title')}
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed mb-8">
              {t('regulation.intro1')}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.lei-lookup.com/record/213800SWT61W51KLMJ18"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                {t('regulation.verifyLEI')}
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 -mt-24 relative z-20">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 hover:shadow-2xl transition-shadow">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Award className="h-7 w-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">LSE Accredited</h3>
              <p className="text-slate-600">Formally accredited through the London Stock Exchange's global LEI infrastructure.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 hover:shadow-2xl transition-shadow">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <CheckCircle className="h-7 w-7 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{t('regulation.active')} LEI</h3>
              <p className="text-slate-600">Maintained since 17 October 2012 with continuous compliance verification.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 hover:shadow-2xl transition-shadow">
              <div className="w-14 h-14 bg-slate-100 rounded-xl flex items-center justify-center mb-6">
                <Scale className="h-7 w-7 text-slate-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Fully Regulated</h3>
              <p className="text-slate-600">Compliant with EMIR, MiFID II, and MAR regulatory frameworks.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <FileCheck className="h-6 w-6 text-slate-900" />
                <span className="text-sm font-semibold text-slate-500 uppercase tracking-wide">{t('regulation.leiSection')}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                {t('regulation.leiIntro')}
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                {t('regulation.intro2')}
              </p>
            </div>
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <img
                  src="/lselogo_dark_background.png"
                  alt="London Stock Exchange"
                  className="h-12 w-auto"
                />
                <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/20 rounded-full">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  <span className="text-green-400 text-sm font-semibold">{t('regulation.active')}</span>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-slate-400 uppercase tracking-wide mb-1">{t('regulation.leiCode')}</p>
                  <p className="text-2xl md:text-3xl font-mono font-bold text-white tracking-wider">213800SWT61W51KLMJ18</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-sm text-slate-400 mb-1">{t('regulation.leiStatus')}</p>
                    <p className="text-lg font-semibold text-green-400">{t('regulation.active')}</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-sm text-slate-400 mb-1">{t('regulation.registrationDate')}</p>
                    <p className="text-lg font-semibold text-white">17 Oct 2012</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <p className="text-sm text-slate-300 mb-4">
                    {t('regulation.verifyText')}
                  </p>
                  <a
                    href="https://www.lei-lookup.com/record/213800SWT61W51KLMJ18"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-400 font-semibold hover:text-blue-300 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    lei-lookup.com/record/213800SWT61W51KLMJ18
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Globe className="h-6 w-6 text-blue-600" />
              <span className="text-sm font-semibold text-blue-600 uppercase tracking-wide">Global Standard</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              {t('regulation.whatIsLEI')}
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              {t('regulation.whatIsLEIText1')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-100">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold mb-4">1</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{t('regulation.whoIsWho')}</h3>
              <p className="text-slate-600">Unique identification of legal entities participating in financial transactions worldwide.</p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-100">
              <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center text-white text-xl font-bold mb-4">2</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{t('regulation.whoOwnsWhom')}</h3>
              <p className="text-slate-600">Clear ownership structures and corporate hierarchies for transparency.</p>
            </div>
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-8 border border-slate-200">
              <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center text-white text-xl font-bold mb-4">3</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{t('regulation.whoResponsible')}</h3>
              <p className="text-slate-600">Accountability and traceability for every financial transaction.</p>
            </div>
          </div>

          <div className="bg-slate-900 rounded-2xl p-8 md:p-12 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">{t('regulation.whyLEIsMatter')}</h3>
                <p className="text-slate-300 mb-6">{t('regulation.whyLEIsMatterIntro')}</p>
                <ul className="space-y-3">
                  {[
                    t('regulation.benefit1'),
                    t('regulation.benefit2'),
                    t('regulation.benefit3'),
                    t('regulation.benefit4'),
                    t('regulation.benefit5'),
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-300">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-center">
                <div className="relative">
                  <div className="w-48 h-48 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full opacity-20 blur-3xl absolute"></div>
                  <div className="relative bg-white/10 backdrop-blur rounded-2xl p-8 border border-white/20">
                    <Lock className="h-24 w-24 text-white/80 mx-auto" />
                    <p className="text-center text-white/80 mt-4 font-medium">Global LEI System</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              {t('regulation.regulatoryUse')}
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              {t('regulation.regulatoryUseIntro')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-100 hover:shadow-xl transition-shadow text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">EMIR</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">European Market Infrastructure Regulation</h3>
              <p className="text-slate-600 text-sm">OTC derivatives, central counterparties, and trade repositories.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-100 hover:shadow-xl transition-shadow text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-emerald-600">MiFID II</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Markets in Financial Instruments Directive II</h3>
              <p className="text-slate-600 text-sm">Investment services and trading venue requirements.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-100 hover:shadow-xl transition-shadow text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-slate-600">MAR</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Market Abuse Regulation</h3>
              <p className="text-slate-600 text-sm">Insider dealing, market manipulation, and disclosure.</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 mb-6">{t('regulation.underTheseRegs')}</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-1" />
                <p className="text-slate-700">{t('regulation.mifidRequirement')}</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-1" />
                <p className="text-slate-700">{t('regulation.marketOperators')}</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-1" />
                <p className="text-slate-700">{t('regulation.tradeExecution')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <img
                  src="/london-stock-exchange-group_wall_pic.jpg"
                  alt="London Stock Exchange Building"
                  className="rounded-2xl shadow-2xl w-full"
                />
                <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-4 border border-slate-100">
                  <img
                    src="/london_stock_exchange_logo.png"
                    alt="LSE Logo"
                    className="h-16 w-auto"
                  />
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="h-6 w-6 text-emerald-600" />
                <span className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">Institutional Partnership</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                {t('regulation.lseAccreditation')}
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                {t('regulation.lseAccreditationText1')}
              </p>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                {t('regulation.lseAccreditationText2')}
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                {t('regulation.lseAccreditationText3')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{t('regulation.commitmentTitle')}</h2>
          <p className="text-xl text-slate-300 mb-6 leading-relaxed">
            {t('regulation.commitmentText1')}
          </p>
          <p className="text-lg text-slate-400 leading-relaxed mb-8">
            {t('regulation.commitmentText2')}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.lei-lookup.com/record/213800SWT61W51KLMJ18"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-colors"
            >
              <ExternalLink className="h-5 w-5" />
              {t('regulation.verifyLEI')}
            </a>
          </div>
        </div>
      </section>

      <div className="py-8 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-slate-500 text-center">
            {t('regulation.footerNote')}
          </p>
        </div>
      </div>
    </div>
  );
}
