import { TrendingUp, Search, FileCheck, Rocket, Target, BarChart3, Shield, Users, ArrowRight, Cpu, DollarSign, Heart, Leaf, Lock, Award, CheckCircle, AlertCircle, Building2 } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import PieChart from '../components/PieChart';
import BarChart from '../components/BarChart';
import StatsCard from '../components/StatsCard';

interface PreIPOProps {
  onNavigate: (page: string) => void;
}

export default function PreIPO({ onNavigate }: PreIPOProps) {
  const { t } = useTranslation();

  const ipoLogos = [
    { name: 'SpaceX', src: '/spacex_logo_black.png' },
    { name: 'Databricks', src: '/databricks_logo.png' },
    { name: 'Chime', src: '/chime_thumb.png' },
    { name: 'Discord', src: '/discord1.png' },
    { name: 'Stripe', src: '/stripe_logo.png' },
    { name: 'Starlink', src: '/starlink_logo.png' },
  ];

  const sectorAllocation = [
    { label: 'Technology & AI', value: 35, color: '#0f172a' },
    { label: 'FinTech', value: 25, color: '#1e293b' },
    { label: 'Healthcare & Biotech', value: 20, color: '#334155' },
    { label: 'Clean Energy', value: 12, color: '#475569' },
    { label: 'Consumer Tech', value: 8, color: '#64748b' },
  ];

  const historicalReturns = [
    { label: '2020', value: 45, color: '#1e293b' },
    { label: '2021', value: 38, color: '#334155' },
    { label: '2022', value: 52, color: '#475569' },
    { label: '2023', value: 41, color: '#64748b' },
    { label: '2024', value: 48, color: '#94a3b8' },
  ];

  const dealStageAllocation = [
    { label: 'Series C+', value: 40, color: '#1e293b' },
    { label: 'Series B', value: 30, color: '#334155' },
    { label: 'Late Stage Growth', value: 20, color: '#475569' },
    { label: 'Pre-IPO (6-18 months)', value: 10, color: '#64748b' },
  ];

  const steps = [
    {
      icon: Search,
      title: t('preipo.step1Title'),
      description: t('preipo.step1Text'),
    },
    {
      icon: FileCheck,
      title: t('preipo.step2Title'),
      description: t('preipo.step2Text'),
    },
    {
      icon: Users,
      title: t('preipo.step3Title'),
      description: t('preipo.step3Text'),
    },
    {
      icon: Rocket,
      title: t('preipo.step4Title'),
      description: t('preipo.step4Text'),
    },
  ];

  const benefits = [
    {
      icon: DollarSign,
      title: t('preipo.benefit1Title'),
      description: t('preipo.benefit1Text'),
      gradient: 'from-slate-700 to-slate-800',
    },
    {
      icon: TrendingUp,
      title: t('preipo.benefit2Title'),
      description: t('preipo.benefit2Text'),
      gradient: 'from-slate-600 to-slate-700',
    },
    {
      icon: BarChart3,
      title: t('preipo.benefit3Title'),
      description: t('preipo.benefit3Text'),
      gradient: 'from-slate-500 to-slate-600',
    },
    {
      icon: Shield,
      title: t('preipo.benefit4Title'),
      description: t('preipo.benefit4Text'),
      gradient: 'from-slate-800 to-slate-900',
    },
  ];

  const sectors = [
    {
      icon: Cpu,
      name: t('preipo.technology'),
      gradient: 'from-slate-700 to-slate-800',
      description: 'AI, SaaS, Cloud Infrastructure, Cybersecurity',
      stats: '35% of portfolio',
    },
    {
      icon: DollarSign,
      name: t('preipo.fintech'),
      gradient: 'from-slate-600 to-slate-700',
      description: 'Digital Banking, Payment Solutions, Blockchain',
      stats: '25% of portfolio',
    },
    {
      icon: Heart,
      name: t('preipo.healthcare'),
      gradient: 'from-slate-500 to-slate-600',
      description: 'Biotech, MedTech, Digital Health, Diagnostics',
      stats: '20% of portfolio',
    },
    {
      icon: Leaf,
      name: t('preipo.renewable'),
      gradient: 'from-slate-800 to-slate-900',
      description: 'Solar, EV Infrastructure, Carbon Tech',
      stats: '12% of portfolio',
    },
  ];

  const currentOpportunities = [
    {
      name: 'AI Infrastructure Platform',
      sector: 'Technology',
      stage: 'Series D',
      minInvestment: '£50,000',
      valuation: '$2.8B',
      expectedIPO: 'Q3 2025',
      highlight: 'Backed by Tier 1 VCs',
    },
    {
      name: 'Digital Banking Solutions',
      sector: 'FinTech',
      stage: 'Pre-IPO',
      minInvestment: '£100,000',
      valuation: '$4.2B',
      expectedIPO: 'Q2 2025',
      highlight: '5M+ Active Users',
    },
    {
      name: 'Biotech Therapeutics',
      sector: 'Healthcare',
      stage: 'Series C',
      minInvestment: '£75,000',
      valuation: '$1.5B',
      expectedIPO: 'Q4 2025',
      highlight: 'Phase 3 Trials Complete',
    },
  ];

  const investmentCriteria = [
    {
      icon: TrendingUp,
      title: 'Strong Revenue Growth',
      description: 'Minimum 50% YoY revenue growth with clear path to profitability',
    },
    {
      icon: Users,
      title: 'Proven Management Team',
      description: 'Experienced leadership with track record of successful exits',
    },
    {
      icon: Target,
      title: 'Market Leadership',
      description: 'Top 3 position in addressable market with strong competitive moats',
    },
    {
      icon: Award,
      title: 'Tier 1 Backing',
      description: 'Support from leading venture capital firms and strategic investors',
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/a_dynamic_image_showcasing_the_iconic_london_skyline_at_dusk__with_a_prominent_circular_gateway_in_t.png"
            alt="London Skyline at Dusk"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/60"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-4xl">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl mb-8">
              <Rocket className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white leading-tight">
              {t('preipo.title')}
            </h1>
            <p className="text-xl md:text-2xl text-slate-200 leading-relaxed mb-6">
              {t('preipo.subtitle')}
            </p>
            <p className="text-lg text-slate-300 leading-relaxed mb-10 max-w-3xl">
              Access exclusive late-stage private companies positioned for public market entry. Our rigorous selection process identifies high-growth businesses backed by leading institutional investors, offering potential returns of 35-50% with IPO timelines of 6-24 months.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => onNavigate('contact')}
                className="px-8 py-4 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-all shadow-lg flex items-center gap-2 group"
              >
                <span>Explore Opportunities</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => onNavigate('apply-account')}
                className="px-8 py-4 bg-white/10 backdrop-blur text-white border border-white/30 rounded-lg font-semibold hover:bg-white/20 transition-all"
              >
                Apply for Access
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      <section className="py-12 bg-white border-b border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <p className="text-center text-slate-500 text-sm uppercase tracking-wider font-medium">
            Previous & Upcoming IPO Companies in Our Pipeline
          </p>
        </div>
        <div className="relative">
          <div className="flex animate-marquee">
            {[...ipoLogos, ...ipoLogos, ...ipoLogos].map((logo, index) => (
              <div
                key={index}
                className="flex-shrink-0 mx-12 flex items-center justify-center h-16 w-40 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="max-h-12 max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
              icon={Building2}
              value="28"
              label="Active Opportunities"
              gradient="from-slate-800 to-slate-900"
            />
            <StatsCard
              icon={DollarSign}
              value="£420M"
              label="Total Capital Deployed"
              gradient="from-slate-700 to-slate-800"
            />
            <StatsCard
              icon={TrendingUp}
              value="43%"
              label="Average Return"
              gradient="from-slate-600 to-slate-700"
            />
            <StatsCard
              icon={Award}
              value="18"
              label="Successful IPOs"
              gradient="from-slate-500 to-slate-600"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Portfolio Composition & Performance
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our diversified approach across high-growth sectors with proven historical returns
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Sector Allocation</h3>
              <PieChart data={sectorAllocation} />
              <div className="mt-6 space-y-3">
                {sectorAllocation.map((sector, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: sector.color }}></div>
                      <span className="text-slate-700">{sector.label}</span>
                    </div>
                    <span className="font-semibold text-slate-900">{sector.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Historical Returns (%)</h3>
              <BarChart data={historicalReturns} />
              <div className="mt-6 text-center">
                <p className="text-sm text-slate-600">Average annual return by year</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">43.2%</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Deal Stage Mix</h3>
              <PieChart data={dealStageAllocation} />
              <div className="mt-6 space-y-3">
                {dealStageAllocation.map((stage, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: stage.color }}></div>
                      <span className="text-slate-700">{stage.label}</span>
                    </div>
                    <span className="font-semibold text-slate-900">{stage.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Current Investment Opportunities
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Featured pre-IPO companies available to qualified investors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {currentOpportunities.map((opportunity, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 shadow-lg border border-slate-200 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500"
              >
                <div className="mb-6">
                  <div className="inline-block px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-semibold mb-4">
                    {opportunity.highlight}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{opportunity.name}</h3>
                  <p className="text-slate-600">{opportunity.sector}</p>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center py-2 border-b border-slate-200">
                    <span className="text-slate-600">Stage</span>
                    <span className="font-semibold text-slate-900">{opportunity.stage}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-200">
                    <span className="text-slate-600">Valuation</span>
                    <span className="font-semibold text-slate-900">{opportunity.valuation}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-200">
                    <span className="text-slate-600">Min. Investment</span>
                    <span className="font-semibold text-slate-900">{opportunity.minInvestment}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-slate-600">Expected IPO</span>
                    <span className="font-semibold text-slate-700">{opportunity.expectedIPO}</span>
                  </div>
                </div>

                <button
                  onClick={() => onNavigate('contact')}
                  className="w-full py-3 bg-gradient-to-r from-slate-700 to-slate-900 text-white rounded-lg font-semibold hover:from-slate-800 hover:to-slate-950 transition-all duration-300 flex items-center justify-center space-x-2 group"
                >
                  <span>Request Information</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Focus Sectors & Themes
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We target high-growth sectors with strong fundamentals and clear IPO trajectories
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {sectors.map((sector, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500"
              >
                <div className="flex items-start space-x-6">
                  <div className={`w-16 h-16 bg-gradient-to-br ${sector.gradient} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <sector.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{sector.name}</h3>
                    <p className="text-slate-600 mb-3">{sector.description}</p>
                    <div className="inline-block px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-semibold">
                      {sector.stats}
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
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Our Investment Criteria
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Rigorous selection process ensures only the highest quality opportunities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {investmentCriteria.map((criterion, index) => (
              <div
                key={index}
                className="flex items-start space-x-6 p-8 bg-gradient-to-br from-slate-50 to-white rounded-2xl border border-slate-200 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl flex items-center justify-center flex-shrink-0">
                  <criterion.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{criterion.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{criterion.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              {t('preipo.how')}
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              From initial inquiry to IPO participation, we guide you through every step
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative group animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-center">
                  <div className="relative inline-block mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-slate-700 to-slate-900 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <step.icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-slate-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                      {index + 1}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-slate-300 to-transparent -translate-x-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              {t('preipo.benefits')}
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Unique advantages of pre-IPO investing with Kumbra Capital
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="group relative overflow-hidden p-10 bg-gradient-to-br from-white to-slate-50 rounded-2xl border border-slate-200 hover:border-transparent hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${benefit.gradient}`}></div>

                <div className={`w-16 h-16 bg-gradient-to-br ${benefit.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  {benefit.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-10 border-l-4 border-slate-400 mb-8">
            <div className="flex items-start space-x-4">
              <Shield className="w-8 h-8 text-slate-700 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  {t('preipo.risks')}
                </h3>
                <p className="text-slate-600 leading-relaxed text-lg mb-4">
                  {t('preipo.risksText')}
                </p>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 text-slate-600 flex-shrink-0 mt-0.5" />
                    <span>Illiquidity until IPO or secondary market opportunity</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 text-slate-600 flex-shrink-0 mt-0.5" />
                    <span>IPO timing uncertainty and potential market volatility</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 text-slate-600 flex-shrink-0 mt-0.5" />
                    <span>Valuation risk and potential for capital loss</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-10 border-l-4 border-slate-600">
            <div className="flex items-start space-x-2">
              <Target className="w-8 h-8 text-slate-700 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  {t('preipo.eligibility')}
                </h3>
                <p className="text-slate-600 leading-relaxed text-lg mb-4">
                  {t('preipo.eligibilityText')}
                </p>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-slate-700 flex-shrink-0 mt-0.5" />
                    <span>Minimum investment typically £50,000 - £100,000</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-slate-700 flex-shrink-0 mt-0.5" />
                    <span>High-net-worth or sophisticated investor certification required</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-slate-700 flex-shrink-0 mt-0.5" />
                    <span>Understanding of illiquid investment time horizons (12-36 months)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5"></div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('home.readyToStart')}
          </h2>
          <p className="text-xl text-slate-300 mb-10 leading-relaxed">
            Discover exclusive pre-IPO opportunities with our expert team. Schedule a confidential consultation to discuss your investment goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('contact')}
              className="group px-10 py-5 bg-white text-slate-900 rounded-lg font-semibold text-lg hover:bg-slate-100 transform hover:scale-105 transition-all duration-300 shadow-2xl inline-flex items-center justify-center space-x-2"
            >
              <span>{t('home.scheduleConsultation')}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <button
              onClick={() => onNavigate('apply-account')}
              className="group px-10 py-5 bg-slate-700 text-white rounded-lg font-semibold text-lg hover:bg-slate-600 transform hover:scale-105 transition-all duration-300 shadow-2xl inline-flex items-center justify-center space-x-2"
            >
              <span>{t('apply.applyButton')}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
