import { Building2, Briefcase, TrendingUp, Zap, ArrowRight, Smartphone, BarChart3, Users } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import StatsCard from '../components/StatsCard';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  const { t } = useTranslation();

  const services = [
    {
      icon: Building2,
      title: t('services.fixedIncomeTitle'),
      description: t('services.fixedIncomeText'),
      image: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1200',
      gradient: 'from-blue-500 to-cyan-500',
      page: 'fixed-income',
      stats: ['£850M+ Portfolio', '8.4% Avg Return', 'AA+ Credit Rating'],
    },
    {
      icon: Briefcase,
      title: t('services.managedFundsTitle'),
      description: t('services.managedFundsText'),
      image: 'https://images.pexels.com/photos/7567434/pexels-photo-7567434.jpeg?auto=compress&cs=tinysrgb&w=1200',
      gradient: 'from-emerald-500 to-teal-500',
      page: 'managed-funds',
      stats: ['42 Fund Partners', '18.3% Avg Return', '£1.2B+ AUM'],
    },
    {
      icon: TrendingUp,
      title: t('services.equitiesTitle'),
      description: t('services.equitiesText'),
      image: 'https://images.pexels.com/photos/6801874/pexels-photo-6801874.jpeg?auto=compress&cs=tinysrgb&w=1200',
      gradient: 'from-orange-500 to-amber-500',
      page: 'equities',
      stats: ['180+ Holdings', '24.7% Avg Return', '25 Countries'],
    },
    {
      icon: Zap,
      title: t('services.preIPOTitle'),
      description: t('services.preIPOText'),
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200',
      gradient: 'from-slate-700 to-slate-900',
      page: 'preipo',
      stats: ['28 Opportunities', '35-50% Avg Return', 'Exclusive Access'],
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-24 bg-gradient-to-br from-slate-900 to-slate-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fadeInUp">
            {t('services.title')}
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-8 animate-fadeInUp animation-delay-200">
            {t('services.subtitle')}
          </p>
          <p className="text-lg text-slate-300 max-w-4xl mx-auto animate-fadeInUp animation-delay-400">
            At Kumbra Capital, we understand that every investor has unique financial goals, risk tolerance, and investment horizons. Our comprehensive suite of investment services is designed to cater to diverse investment strategies, from conservative income generation to aggressive growth opportunities.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
              icon={Building2}
              value="£850M+"
              label="Fixed Income Portfolio"
              gradient="from-blue-500 to-cyan-500"
            />
            <StatsCard
              icon={Briefcase}
              value="42"
              label="Managed Fund Partners"
              gradient="from-emerald-500 to-teal-500"
            />
            <StatsCard
              icon={TrendingUp}
              value="180+"
              label="Equity Holdings"
              gradient="from-orange-500 to-amber-500"
            />
            <StatsCard
              icon={Zap}
              value="28"
              label="Pre-IPO Opportunities"
              gradient="from-slate-700 to-slate-900"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xl text-slate-600 leading-relaxed mb-6">
            {t('services.intro')}
          </p>
          <p className="text-lg text-slate-600 leading-relaxed">
            With decades of combined experience across European and global markets, our team provides personalized investment strategies backed by rigorous research, institutional-grade due diligence, and ongoing portfolio management. We leverage our extensive network and market expertise to identify opportunities that align with your financial objectives while managing risk effectively.
          </p>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-4">Our Investment Services</h2>
          <p className="text-xl text-slate-600 text-center max-w-3xl mx-auto mb-16">
            Click on any service to explore detailed information, performance data, and investment strategies
          </p>

          <div className="space-y-12">
            {services.map((service, index) => (
              <div
                key={index}
                onClick={() => onNavigate(service.page)}
                className="group cursor-pointer"
              >
                <div className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                  index % 2 === 0 ? '' : ''
                }`}>
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 ${index % 2 === 0 ? '' : 'lg:grid-flow-dense'}`}>
                    <div className={`relative h-80 overflow-hidden ${index % 2 === 0 ? '' : 'lg:col-start-2'}`}>
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-500`}></div>
                    </div>

                    <div className={`p-8 lg:p-12 flex flex-col justify-center ${index % 2 === 0 ? '' : 'lg:col-start-1 lg:row-start-1'}`}>
                      <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-xl mb-6`}>
                        <service.icon className="w-8 h-8 text-white" />
                      </div>

                      <h3 className="text-3xl font-bold text-slate-900 mb-4 transition-all duration-300">
                        {service.title}
                      </h3>

                      <p className="text-lg text-slate-600 leading-relaxed mb-6">
                        {service.description}
                      </p>

                      <div className="grid grid-cols-3 gap-4 mb-6">
                        {service.stats.map((stat, idx) => (
                          <div key={idx} className="text-center">
                            <p className={`text-sm font-semibold bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent`}>
                              {stat.split(' ')[0]}
                            </p>
                            <p className="text-xs text-slate-500 mt-1">{stat.split(' ').slice(1).join(' ')}</p>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center text-slate-900 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                        <span className="mr-2">Learn More</span>
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Monitor Your Investments with Our Client Portal</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Access all your investments across asset classes through our state-of-the-art client portal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 shadow-lg border border-slate-200">
              <Smartphone className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Mobile Access</h3>
              <p className="text-slate-600">Monitor your portfolio performance on any device, anywhere, anytime with our mobile-optimized interface</p>
            </div>
            <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 shadow-lg border border-slate-200">
              <BarChart3 className="w-12 h-12 text-emerald-600 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Real-Time Analytics</h3>
              <p className="text-slate-600">Detailed performance breakdowns by asset class, sector, and individual holdings with live updates</p>
            </div>
            <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 shadow-lg border border-slate-200">
              <Users className="w-12 h-12 text-orange-600 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Advisor Support</h3>
              <p className="text-slate-600">Direct communication with your dedicated investment team through secure messaging</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5"></div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your Investment Journey?
          </h2>
          <p className="text-xl text-slate-300 mb-10 leading-relaxed">
            Connect with our expert advisors to discuss which investment services align with your financial goals
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="group px-10 py-5 bg-white text-slate-900 rounded-lg font-semibold text-lg hover:bg-slate-100 transform hover:scale-105 transition-all duration-300 shadow-2xl inline-flex items-center space-x-2"
          >
            <span>Schedule a Consultation</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </section>
    </div>
  );
}
