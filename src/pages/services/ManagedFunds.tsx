import { ArrowLeft, Target, Users, BarChart3, Award, CheckCircle, TrendingUp, Shield, Zap } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import PieChart from '../../components/PieChart';
import BarChart from '../../components/BarChart';

interface ManagedFundsProps {
  onNavigate: (page: string) => void;
}

export default function ManagedFunds({ onNavigate }: ManagedFundsProps) {
  const { t } = useTranslation();

  const fundAllocation = [
    { label: 'Equity Funds', value: 45, color: '#1e293b' },
    { label: 'Balanced Funds', value: 30, color: '#475569' },
    { label: 'Alternative Funds', value: 15, color: '#64748b' },
    { label: 'Sector Specific', value: 10, color: '#94a3b8' },
  ];

  const performanceData = [
    { label: '1 Year', value: 18.3, color: '#1e293b' },
    { label: '3 Years (Ann.)', value: 15.7, color: '#475569' },
    { label: '5 Years (Ann.)', value: 14.2, color: '#64748b' },
    { label: '10 Years (Ann.)', value: 12.8, color: '#94a3b8' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => onNavigate('services')}
            className="flex items-center text-slate-600 hover:text-slate-900 mb-8 transition-colors group"
          >
            <ArrowLeft className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            {t('nav.services')}
          </button>

          <div className="mb-12">
            <h1 className="text-5xl font-bold text-slate-900 mb-6">
              Managed Investment Funds
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-4xl">
              Access professionally managed portfolios with institutional-quality investment strategies. Our
              carefully curated selection of managed funds spans equity, fixed income, balanced, and alternative
              strategies, all managed by top-tier fund managers with proven track records.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-16">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl text-white shadow-lg transform hover:scale-105 transition-all">
              <Target className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-1">£1.8B</div>
              <div className="text-slate-300">Funds Under Advisory</div>
            </div>
            <div className="bg-gradient-to-br from-slate-700 to-slate-800 p-6 rounded-xl text-white shadow-lg transform hover:scale-105 transition-all">
              <TrendingUp className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-1">18.3%</div>
              <div className="text-slate-300">Avg Annual Return</div>
            </div>
            <div className="bg-gradient-to-br from-slate-600 to-slate-700 p-6 rounded-xl text-white shadow-lg transform hover:scale-105 transition-all">
              <Award className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-1">85+</div>
              <div className="text-slate-300">Curated Funds</div>
            </div>
            <div className="bg-gradient-to-br from-slate-500 to-slate-600 p-6 rounded-xl text-white shadow-lg transform hover:scale-105 transition-all">
              <Users className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-1">3,200+</div>
              <div className="text-slate-300">Fund Investors</div>
            </div>
          </div>

          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Fund Allocation & Historical Performance</h2>
            <div className="grid lg:grid-cols-2 gap-8">
              <PieChart data={fundAllocation} title="Strategic Fund Allocation" />
              <BarChart
                data={performanceData}
                title="Average Performance Across Fund Range"
                yAxisLabel="Annualized returns across all time periods"
              />
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Why Choose Managed Funds?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <Target className="h-8 w-8 text-slate-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-slate-900">Professional Expertise</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Benefit from the knowledge and experience of professional fund managers who dedicate their
                      careers to analyzing markets, identifying opportunities, and managing risk. Our selected
                      fund managers average over 15 years of experience in their specialized sectors.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <Users className="h-8 w-8 text-slate-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-slate-900">Institutional Access</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Gain access to institutional-quality investment strategies typically available only to
                      large investors. We negotiate favorable terms and lower minimum investments, democratizing
                      access to premium fund management services.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <BarChart3 className="h-8 w-8 text-slate-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-slate-900">Instant Diversification</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Each fund provides immediate exposure to a diversified portfolio of securities across
                      multiple sectors, geographies, and asset classes. This reduces company-specific risk and
                      provides balanced exposure to market opportunities.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <Award className="h-8 w-8 text-slate-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-slate-900">Transparency & Reporting</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Access comprehensive reporting including detailed performance attribution, holdings
                      transparency, and regular commentary from fund managers. All funds provide at minimum
                      quarterly reporting with full portfolio disclosure.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-12 rounded-2xl text-white">
              <div className="flex items-center gap-3 mb-6">
                <Zap className="h-8 w-8" />
                <h2 className="text-3xl font-bold">Fund Categories & Strategies</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-slate-300">Growth Equity Funds</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Global equity funds with focus on quality growth companies</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Technology and innovation-focused strategies</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Small and mid-cap growth opportunities</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">ESG-focused sustainable equity funds</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-slate-300">Balanced & Multi-Asset Funds</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">60/40 and dynamic allocation strategies</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Target-date retirement funds</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Risk-parity and tactical asset allocation</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Income-focused balanced portfolios</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-slate-300">Alternative Investment Funds</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Long/short equity hedge fund strategies</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Real estate and infrastructure funds</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Commodity and precious metals exposure</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Private credit and direct lending funds</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-slate-300">Sector & Thematic Funds</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Healthcare and biotechnology innovation</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Clean energy and climate transition</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Financial services and fintech</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Artificial intelligence and automation</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Our Fund Selection Process</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200">
                <Shield className="h-10 w-10 text-slate-700 mb-4" />
                <h3 className="text-lg font-semibold mb-3">Rigorous Due Diligence</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Comprehensive analysis of fund manager track records, investment processes, risk management
                  frameworks, and operational infrastructure before approval.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200">
                <TrendingUp className="h-10 w-10 text-slate-700 mb-4" />
                <h3 className="text-lg font-semibold mb-3">Performance Analysis</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Detailed quantitative analysis of risk-adjusted returns, drawdown management, and consistency
                  across market cycles compared to relevant benchmarks.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200">
                <Users className="h-10 w-10 text-slate-700 mb-4" />
                <h3 className="text-lg font-semibold mb-3">Ongoing Monitoring</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Continuous monitoring of fund performance, strategy drift, team changes, and adherence to
                  stated investment mandates with quarterly reviews.
                </p>
              </div>
            </div>
          </section>

          <div className="bg-slate-50 p-8 rounded-xl border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Build Your Managed Fund Portfolio</h2>
            <p className="text-slate-700 mb-6 leading-relaxed">
              Our investment specialists will help you construct a customized portfolio of managed funds aligned
              with your risk profile, investment timeline, and financial objectives. Whether you're seeking
              aggressive growth, balanced returns, or income generation, we have the expertise to guide you.
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transform hover:scale-105 transition-all shadow-lg"
            >
              Speak with a Fund Specialist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
