import { ArrowLeft, LineChart, Globe, Search, TrendingUp, CheckCircle, Shield, Zap, BarChart3, DollarSign } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import PieChart from '../../components/PieChart';
import BarChart from '../../components/BarChart';

interface EquitiesProps {
  onNavigate: (page: string) => void;
}

export default function Equities({ onNavigate }: EquitiesProps) {
  const { t } = useTranslation();

  const geographicAllocation = [
    { label: 'UK Equities', value: 30, color: '#1e293b' },
    { label: 'European Markets', value: 25, color: '#475569' },
    { label: 'US Markets', value: 30, color: '#64748b' },
    { label: 'Emerging Markets', value: 15, color: '#94a3b8' },
  ];

  const sectorAllocation = [
    { label: 'Technology', value: 22, color: '#0f172a' },
    { label: 'Financials', value: 18, color: '#1e293b' },
    { label: 'Healthcare', value: 16, color: '#334155' },
    { label: 'Consumer', value: 14, color: '#475569' },
    { label: 'Industrials', value: 12, color: '#64748b' },
    { label: 'Energy', value: 10, color: '#94a3b8' },
    { label: 'Other', value: 8, color: '#cbd5e1' },
  ];

  const performanceData = [
    { label: '1 Year', value: 24.7, color: '#1e293b' },
    { label: '3 Years (Ann.)', value: 19.2, color: '#475569' },
    { label: '5 Years (Ann.)', value: 16.8, color: '#64748b' },
    { label: '10 Years (Ann.)', value: 14.5, color: '#94a3b8' },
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
              Global Equity Investments
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-4xl">
              Build long-term wealth through carefully selected equity investments across global markets.
              Our equity strategies combine fundamental analysis, quantitative screening, and macroeconomic
              insights to identify companies with sustainable competitive advantages and superior growth potential.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-16">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl text-white shadow-lg transform hover:scale-105 transition-all">
              <DollarSign className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-1">£1.6B</div>
              <div className="text-slate-300">Equity AUM</div>
            </div>
            <div className="bg-gradient-to-br from-slate-700 to-slate-800 p-6 rounded-xl text-white shadow-lg transform hover:scale-105 transition-all">
              <TrendingUp className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-1">24.7%</div>
              <div className="text-slate-300">1-Year Return</div>
            </div>
            <div className="bg-gradient-to-br from-slate-600 to-slate-700 p-6 rounded-xl text-white shadow-lg transform hover:scale-105 transition-all">
              <Globe className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-1">45+</div>
              <div className="text-slate-300">Countries</div>
            </div>
            <div className="bg-gradient-to-br from-slate-500 to-slate-600 p-6 rounded-xl text-white shadow-lg transform hover:scale-105 transition-all">
              <BarChart3 className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-1">350+</div>
              <div className="text-slate-300">Holdings</div>
            </div>
          </div>

          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Portfolio Allocation & Performance</h2>
            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              <PieChart data={geographicAllocation} title="Geographic Allocation" />
              <BarChart
                data={performanceData}
                title="Historical Performance"
                yAxisLabel="Annualized returns across time periods"
              />
            </div>
            <div className="max-w-2xl mx-auto">
              <PieChart data={sectorAllocation} title="Sector Allocation" />
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Why Invest in Equities?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <LineChart className="h-8 w-8 text-slate-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-slate-900">Superior Growth Potential</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Historically, equities have delivered the highest long-term returns of any asset class.
                      Over the past century, global equities have averaged 10-12% annual returns, significantly
                      outpacing inflation and providing real wealth creation for patient investors.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <Globe className="h-8 w-8 text-slate-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-slate-900">Global Diversification</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Access opportunities across developed and emerging markets worldwide. Our global
                      approach reduces country-specific risk while capturing growth across different
                      economic cycles, industries, and currencies.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <Search className="h-8 w-8 text-slate-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-slate-900">Research-Driven Selection</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Our equity research team conducts deep fundamental analysis on every holding,
                      examining financial statements, competitive positioning, management quality, and
                      growth prospects to identify companies with sustainable advantages.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <TrendingUp className="h-8 w-8 text-slate-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-slate-900">Multiple Investment Strategies</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Choose from growth, value, dividend, or blended strategies tailored to your
                      objectives. We offer both actively managed portfolios and passively indexed
                      approaches to match your risk tolerance and investment philosophy.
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
                <h2 className="text-3xl font-bold">Our Equity Investment Approach</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-slate-300">Large-Cap Quality</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Blue-chip companies with proven business models and market leadership</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">FTSE 100, DAX, S&P 500, and global index constituents</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Dividend aristocrats with consistent payout history</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Strong balance sheets and sustainable competitive moats</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-slate-300">Growth & Innovation</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">High-growth technology and innovation leaders</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Disruptive companies transforming their industries</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Mid-cap growth opportunities with scalable business models</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Emerging market champions in high-growth economies</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-slate-300">Sector Focus Areas</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Technology: AI, cloud computing, semiconductors, software</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Healthcare: Biotech, pharmaceuticals, medical devices</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Financials: Banking, insurance, fintech, asset management</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Consumer: E-commerce, luxury goods, consumer staples</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-slate-300">Thematic Investing</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">ESG and sustainable investing strategies</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Clean energy and climate transition opportunities</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Digital transformation and automation</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Demographic trends: aging, urbanization, middle-class growth</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Risk Management & Portfolio Construction</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200">
                <Shield className="h-10 w-10 text-slate-700 mb-4" />
                <h3 className="text-lg font-semibold mb-3">Diversification</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Systematic diversification across sectors, geographies, market caps, and investment styles
                  to reduce unsystematic risk and smooth returns over time.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200">
                <Search className="h-10 w-10 text-slate-700 mb-4" />
                <h3 className="text-lg font-semibold mb-3">Quality Screening</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Rigorous financial health assessment focusing on profitability metrics, balance sheet
                  strength, cash flow generation, and return on invested capital.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200">
                <TrendingUp className="h-10 w-10 text-slate-700 mb-4" />
                <h3 className="text-lg font-semibold mb-3">Valuation Discipline</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Price-conscious approach using multiple valuation methods including DCF, relative
                  multiples, and sum-of-parts analysis to ensure attractive entry points.
                </p>
              </div>
            </div>
          </section>

          <div className="bg-slate-50 p-8 rounded-xl border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Start Building Your Equity Portfolio</h2>
            <p className="text-slate-700 mb-6 leading-relaxed">
              Our equity investment team combines decades of experience with cutting-edge research tools
              to build portfolios designed for long-term wealth creation. Whether you're seeking growth,
              income, or a balanced approach, we'll create a customized equity strategy aligned with your goals.
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transform hover:scale-105 transition-all shadow-lg"
            >
              Discuss Your Investment Goals
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
