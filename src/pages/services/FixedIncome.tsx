import { ArrowLeft, TrendingUp, Shield, DollarSign, Clock, CheckCircle, Building2, FileText, PieChart as PieChartIcon } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import PieChart from '../../components/PieChart';
import BarChart from '../../components/BarChart';

interface FixedIncomeProps {
  onNavigate: (page: string) => void;
}

export default function FixedIncome({ onNavigate }: FixedIncomeProps) {
  const { t } = useTranslation();

  const bondIssuerLogos = [
    { name: 'Barclays', src: '/barclays-logo-wide.png' },
    { name: 'BNP Paribas', src: '/bnp-paribas-logo-wide.png' },
    { name: 'Deutsche Bank', src: '/deutsche_bank-wide.png' },
    { name: 'ING Group', src: '/ing_group_wide.png' },
    { name: 'Raiffeisen Bank', src: '/raiffeisen_bank_logo-wide.png' },
    { name: 'Societe Generale', src: '/societe-generale-logo-wide.png' },
    { name: 'NatWest', src: '/natwest-logo-wide.png' },
    { name: 'Sabadell', src: '/sabadell_logo-wide.png' },
    { name: 'UBS', src: '/ubs-logo-wide.png' },
  ];

  const portfolioAllocation = [
    { label: 'Government Bonds', value: 35, color: '#1e293b' },
    { label: 'Corporate Bonds', value: 40, color: '#475569' },
    { label: 'Municipal Bonds', value: 15, color: '#64748b' },
    { label: 'Structured Products', value: 10, color: '#94a3b8' },
  ];

  const yieldComparison = [
    { label: 'UK Gilts', value: 4.2, color: '#1e293b' },
    { label: 'Corporate IG', value: 5.8, color: '#475569' },
    { label: 'High Yield', value: 8.5, color: '#64748b' },
    { label: 'Emerging Markets', value: 7.3, color: '#94a3b8' },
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
              Fixed Income Securities
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-4xl">
              Build a stable foundation for your investment portfolio with our carefully curated selection
              of fixed income securities. We provide access to investment-grade bonds, government securities,
              and structured products designed to deliver consistent income while preserving capital.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-16">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl text-white shadow-lg transform hover:scale-105 transition-all">
              <DollarSign className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-1">£2.1B</div>
              <div className="text-slate-300">Assets Under Management</div>
            </div>
            <div className="bg-gradient-to-br from-slate-700 to-slate-800 p-6 rounded-xl text-white shadow-lg transform hover:scale-105 transition-all">
              <TrendingUp className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-1">5.8%</div>
              <div className="text-slate-300">Average Yield</div>
            </div>
            <div className="bg-gradient-to-br from-slate-600 to-slate-700 p-6 rounded-xl text-white shadow-lg transform hover:scale-105 transition-all">
              <Shield className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-1">AA-</div>
              <div className="text-slate-300">Average Credit Rating</div>
            </div>
            <div className="bg-gradient-to-br from-slate-500 to-slate-600 p-6 rounded-xl text-white shadow-lg transform hover:scale-105 transition-all">
              <Building2 className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-1">200+</div>
              <div className="text-slate-300">Unique Issuers</div>
            </div>
          </div>

          <section className="mb-16 -mx-4 sm:-mx-6 lg:-mx-8 px-0 py-10 bg-slate-50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
              <p className="text-center text-slate-500 text-sm uppercase tracking-wider font-medium">
                Trusted Bond Issuers in Our Portfolio
              </p>
            </div>
            <div className="relative">
              <div className="flex animate-marquee">
                {[...bondIssuerLogos, ...bondIssuerLogos, ...bondIssuerLogos].map((issuer, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 mx-12 flex items-center justify-center h-16 w-48 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300"
                  >
                    <img
                      src={issuer.src}
                      alt={issuer.name}
                      className="max-h-12 max-w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Portfolio Composition & Performance</h2>
            <div className="grid lg:grid-cols-2 gap-8">
              <PieChart data={portfolioAllocation} title="Portfolio Allocation" />
              <BarChart
                data={yieldComparison}
                title="Current Yield Comparison"
                yAxisLabel="Annual yield percentage across asset classes"
              />
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Why Fixed Income?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <Shield className="h-8 w-8 text-slate-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-slate-900">Capital Preservation</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Fixed income securities provide principal protection with predictable returns. Unlike equities,
                      bonds offer contractual obligations to repay principal at maturity, making them ideal for
                      conservative investors and those nearing retirement.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <DollarSign className="h-8 w-8 text-slate-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-slate-900">Predictable Income Stream</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Generate consistent cash flow through regular coupon payments. Our bond portfolio is structured
                      to provide monthly or quarterly income, helping investors meet ongoing financial obligations
                      or reinvest for compounding growth.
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
                    <h3 className="text-xl font-semibold mb-3 text-slate-900">Portfolio Diversification</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Bonds typically have low correlation with equities, providing valuable portfolio diversification.
                      During market volatility, fixed income securities often serve as a stabilizing force, reducing
                      overall portfolio risk and volatility.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <Clock className="h-8 w-8 text-slate-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-slate-900">Flexible Maturity Options</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Choose from a range of maturities to match your investment timeline. We offer short-term notes
                      (1-3 years), medium-term bonds (3-10 years), and long-term securities (10+ years) to align
                      with your specific financial goals and liquidity needs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-12 rounded-2xl text-white">
              <div className="flex items-center gap-3 mb-6">
                <PieChartIcon className="h-8 w-8" />
                <h2 className="text-3xl font-bold">Our Fixed Income Offerings</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-slate-300">Government Securities</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">UK Gilts across the yield curve with sovereign backing</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">German Bunds and European government debt</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">US Treasury securities for USD exposure</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Inflation-protected securities (TIPS & Index-Linked Gilts)</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-slate-300">Corporate Bonds</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Investment-grade corporate bonds (BBB- and above)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Financial institution senior debt and covered bonds</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">High-yield opportunities for qualified investors</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Subordinated debt for enhanced yield potential</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-slate-300">Municipal & Agency Bonds</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">UK local authority bonds with strong credit profiles</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">European supranational debt (EIB, EBRD)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Infrastructure and project bonds</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Agency mortgage-backed securities</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-slate-300">Structured Products</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Capital-protected notes with equity upside</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Credit-linked notes on diversified portfolios</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Principal-protected structured products</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-200">Income-enhanced autocallable securities</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Risk Management & Due Diligence</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200">
                <FileText className="h-10 w-10 text-slate-700 mb-4" />
                <h3 className="text-lg font-semibold mb-3">Credit Analysis</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Rigorous assessment of issuer creditworthiness, financial statements, and debt service coverage ratios
                  before any investment recommendation.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200">
                <Shield className="h-10 w-10 text-slate-700 mb-4" />
                <h3 className="text-lg font-semibold mb-3">Duration Matching</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Strategic duration management to align interest rate sensitivity with your investment timeline and
                  market outlook, minimizing price volatility.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200">
                <TrendingUp className="h-10 w-10 text-slate-700 mb-4" />
                <h3 className="text-lg font-semibold mb-3">Yield Optimization</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Continuous monitoring of market conditions and yield curves to identify opportunities for enhanced
                  returns within your risk parameters.
                </p>
              </div>
            </div>
          </section>

          <div className="bg-slate-50 p-8 rounded-xl border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Start Building Your Fixed Income Portfolio</h2>
            <p className="text-slate-700 mb-6 leading-relaxed">
              Our fixed income specialists will work with you to design a bond portfolio tailored to your income
              requirements, risk tolerance, and investment timeline. Whether you're seeking regular income, capital
              preservation, or portfolio diversification, we have the expertise and access to help you achieve your goals.
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transform hover:scale-105 transition-all shadow-lg"
            >
              Schedule a Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
