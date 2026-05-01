import { TrendingUp, Shield, Target, Users, ArrowRight, LineChart, Briefcase, Building2, Zap, Clock, Globe, Award, BarChart3, Smartphone, Coins, DollarSign, Percent } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import StatsCard from '../components/StatsCard';
import PerformanceChart from '../components/PerformanceChart';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const { t } = useTranslation();

  const features = [
    {
      icon: Users,
      title: t('home.expertise'),
      description: t('home.expertiseDesc'),
    },
    {
      icon: Target,
      title: t('home.exclusive'),
      description: t('home.exclusiveDesc'),
    },
    {
      icon: LineChart,
      title: t('home.diversified'),
      description: t('home.diversifiedDesc'),
    },
    {
      icon: Shield,
      title: t('home.trusted'),
      description: t('home.trustedDesc'),
    },
  ];

  const assetClasses = [
    {
      icon: Building2,
      title: t('home.fixedIncome'),
      description: t('home.fixedIncomeDesc'),
      gradient: 'from-blue-500 to-cyan-500',
      page: 'services',
    },
    {
      icon: Briefcase,
      title: t('home.managedFunds'),
      description: t('home.managedFundsDesc'),
      gradient: 'from-emerald-500 to-teal-500',
      page: 'services',
    },
    {
      icon: TrendingUp,
      title: t('home.equities'),
      description: t('home.equitiesDesc'),
      gradient: 'from-orange-500 to-amber-500',
      page: 'services',
    },
    {
      icon: Zap,
      title: t('home.preIPO'),
      description: t('home.preIPODesc'),
      gradient: 'from-slate-700 to-slate-900',
      page: 'preipo',
    },
  ];

  const performanceData = [
    { label: 'Pre-IPO Portfolio', value: 32.5, color: 'bg-gradient-to-r from-slate-700 to-slate-900' },
    { label: 'Managed Funds', value: 18.3, color: 'bg-gradient-to-r from-emerald-500 to-teal-500' },
    { label: 'Equities', value: 24.7, color: 'bg-gradient-to-r from-orange-500 to-amber-500' },
    { label: 'Fixed Income', value: 8.2, color: 'bg-gradient-to-r from-blue-500 to-cyan-500' },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100">
        <div className="absolute inset-0 bg-grid-slate-200 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>

        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-slate-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fadeInLeft">
              <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight">
                {t('home.heroTitle')}
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 mb-8 leading-relaxed">
                {t('home.heroSubtitle')}
              </p>
              <p className="text-lg text-slate-600 mb-12 leading-relaxed">
                {t('home.introText')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => onNavigate('contact')}
                  className="group px-8 py-4 bg-slate-900 text-white rounded-lg font-semibold text-lg hover:bg-slate-800 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center justify-center space-x-2"
                >
                  <span>{t('home.ctaButton')}</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
                <button
                  onClick={() => onNavigate('preipo')}
                  className="px-8 py-4 bg-white text-slate-900 rounded-lg font-semibold text-lg border-2 border-slate-900 hover:bg-slate-900 hover:text-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  {t('home.learnMore')}
                </button>
              </div>
            </div>

            <div className="relative animate-fadeInRight">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-slate-900">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster="https://images.pexels.com/photos/3943716/pexels-photo-3943716.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  className="w-full h-[500px] object-cover"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.style.display = 'none';
                    const fallback = target.nextElementSibling as HTMLElement;
                    if (fallback) fallback.style.display = 'block';
                  }}
                >
                  <source src="https://cqpcapital.com/kum/kumbra.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <img
                  src="https://images.pexels.com/photos/3943716/pexels-photo-3943716.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Financial Growth"
                  className="w-full h-[500px] object-cover hidden"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <StatsCard
              icon={Users}
              value="£140M-£160M"
              label="Assets Under Advisory"
              trend="↑ 24% YoY"
              gradient="from-blue-500 to-cyan-500"
            />
            <StatsCard
              icon={Globe}
              value="1,200+"
              label="Active Clients"
              trend="↑ 18% YoY"
              gradient="from-emerald-500 to-teal-500"
            />
            <StatsCard
              icon={Award}
              value="20+ Years"
              label="Combined Experience"
              gradient="from-orange-500 to-amber-500"
            />
            <StatsCard
              icon={BarChart3}
              value="23.4%"
              label="Avg. Annual Return"
              trend="5-Year Average"
              gradient="from-slate-700 to-slate-900"
            />
          </div>

          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              {t('home.whyChoose')}
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              {t('home.whyChooseIntro')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200 hover:border-slate-300 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 bg-gradient-to-br from-slate-700 to-slate-900 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                {t('home.clientPortalTitle')}
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                {t('home.clientPortalDesc')}
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Smartphone className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Mobile-First Design</h4>
                    <p className="text-slate-600">Access your investments from any device, optimized for mobile and tablet</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <LineChart className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Real-Time Analytics</h4>
                    <p className="text-slate-600">Live portfolio performance tracking with detailed breakdowns and insights</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Bank-Level Security</h4>
                    <p className="text-slate-600">Multi-factor authentication and encryption protect your data</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-slate-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">24/7 Access</h4>
                    <p className="text-slate-600">View your portfolio and transaction history anytime, day or night</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => onNavigate('contact')}
                className="group px-6 py-3 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-all duration-300 inline-flex items-center space-x-2"
              >
                <span>Request Portal Access</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>

            <div className="relative">
              <img
                src="https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Client Portal"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl">
                <p className="text-sm text-slate-600 mb-1">Portfolio Performance</p>
                <p className="text-3xl font-bold text-emerald-600">+23.4%</p>
                <p className="text-xs text-slate-500">Last 12 months</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <PerformanceChart
              title="Average Annual Returns by Asset Class"
              data={performanceData}
            />

            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white shadow-2xl">
              <h3 className="text-2xl font-bold mb-6">Investment Process</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Initial Consultation</h4>
                    <p className="text-slate-300 text-sm">We discuss your financial goals, risk tolerance, and investment timeline</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Portfolio Design</h4>
                    <p className="text-slate-300 text-sm">Our team creates a customized investment strategy aligned with your objectives</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Implementation</h4>
                    <p className="text-slate-300 text-sm">We execute your investment plan with precision and transparency</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center font-bold">
                    4
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Ongoing Management</h4>
                    <p className="text-slate-300 text-sm">Regular reviews and adjustments to optimize your portfolio performance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              {t('home.assetClasses')}
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              {t('home.assetClassesDesc')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {assetClasses.map((asset, index) => (
              <div
                key={index}
                onClick={() => onNavigate(asset.page)}
                className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200 hover:border-transparent cursor-pointer transform hover:scale-105 transition-all duration-500 shadow-lg hover:shadow-2xl animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${asset.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

                <div className="relative p-8">
                  <div className={`w-16 h-16 bg-gradient-to-br ${asset.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    <asset.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">
                    {asset.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    {asset.description}
                  </p>
                  <div className="flex items-center text-slate-900 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                    <span className="mr-2">{t('home.learnMore')}</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-12 shadow-xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                  <Coins className="w-4 h-4" />
                  <span>Now Available</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                  Now Accepting Cryptocurrency Payments
                </h2>
                <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                  Kumbra Capital now accepts select cryptocurrencies as a payment option. While traditional settlement methods remain available, crypto payments offer:
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <Percent className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">0% transaction fees</h4>
                      <p className="text-slate-600 text-sm">On qualifying investments</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Zap className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Faster international processing</h4>
                      <p className="text-slate-600 text-sm">Reduced settlement times</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                      <DollarSign className="w-4 h-4 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Reduced banking costs</h4>
                      <p className="text-slate-600 text-sm">Lower conversion and wire fees</p>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-slate-500 mt-6">
                  Crypto payments are optional. Traditional payment methods remain fully supported.
                </p>
              </div>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/844124/pexels-photo-844124.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Cryptocurrency"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="IPO Investments"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border-2 border-slate-900">
                <p className="text-sm text-slate-600 mb-1">Minimum Investment</p>
                <p className="text-3xl font-bold text-slate-900">£1,000</p>
                <p className="text-xs text-slate-500">Starting from</p>
              </div>
            </div>
            <div>
              <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <TrendingUp className="w-4 h-4" />
                <span>IPO Access</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Access IPO Opportunities from Just £1,000
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Investors can now participate in early-stage IPO placements and private equity allocations for as little as £1,000, bridging the gap between institutional offerings and retail access.
              </p>
              <div className="bg-slate-50 rounded-xl p-6 mb-8">
                <h4 className="font-semibold text-slate-900 mb-4">What You Get:</h4>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-slate-900 rounded-full flex items-center justify-center mt-0.5">
                      <span className="text-white text-xs font-bold">✓</span>
                    </div>
                    <span className="text-slate-700">Entry-level access to curated IPO opportunities</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-slate-900 rounded-full flex items-center justify-center mt-0.5">
                      <span className="text-white text-xs font-bold">✓</span>
                    </div>
                    <span className="text-slate-700">Expert due diligence and market analysis</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-slate-900 rounded-full flex items-center justify-center mt-0.5">
                      <span className="text-white text-xs font-bold">✓</span>
                    </div>
                    <span className="text-slate-700">Transparent fee structure with crypto 0% option</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => onNavigate('preipo')}
                className="group px-8 py-4 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transform hover:scale-105 transition-all duration-300 shadow-xl inline-flex items-center space-x-2"
              >
                <span>View Live Offerings</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('home.readyToStart')}
          </h2>
          <p className="text-xl text-slate-300 mb-10 leading-relaxed">
            {t('home.readyDesc')}
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="group px-10 py-5 bg-white text-slate-900 rounded-lg font-semibold text-lg hover:bg-slate-100 transform hover:scale-105 transition-all duration-300 shadow-2xl inline-flex items-center space-x-2"
          >
            <span>{t('home.scheduleConsultation')}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </section>
    </div>
  );
}
