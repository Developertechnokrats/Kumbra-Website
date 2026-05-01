import { TrendingUp, Shield, CheckCircle, Zap, ArrowRight, DollarSign, Users, Award } from 'lucide-react';

interface PreIPOLandingProps {
  onNavigate: (page: string) => void;
}

export default function PreIPOLanding({ onNavigate }: PreIPOLandingProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <TrendingUp className="w-4 h-4" />
              <span>Exclusive Pre-IPO Access</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Invest in Tomorrow's<br />Public Companies Today
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-8 leading-relaxed max-w-4xl mx-auto">
              Access exclusive pre-IPO investment opportunities from as little as £1,000. Get early-stage valuations before companies go public.
            </p>
            <button
              onClick={() => onNavigate('preipo-select')}
              className="group px-12 py-5 bg-slate-900 text-white rounded-lg font-bold text-xl hover:bg-slate-800 transform hover:scale-105 transition-all duration-300 shadow-2xl inline-flex items-center space-x-3"
            >
              <span>Invest Now</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <DollarSign className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Low Minimum Investment</h3>
              <p className="text-slate-600 leading-relaxed">
                Start investing from just £1,000. Access institutional-grade opportunities previously only available to large investors.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
              <div className="w-16 h-16 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">High Growth Potential</h3>
              <p className="text-slate-600 leading-relaxed">
                Invest at pre-IPO valuations and benefit from potential significant returns when companies list publicly.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
              <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Secure & Compliant</h3>
              <p className="text-slate-600 leading-relaxed">
                Fully regulated process with robust KYC/AML compliance to protect your investment and ensure legitimacy.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-12 text-white mb-16">
            <h2 className="text-4xl font-bold mb-8 text-center">What We Do</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <div>
                <h3 className="text-2xl font-semibold mb-4">Access Elite Opportunities</h3>
                <p className="text-slate-300 leading-relaxed mb-6">
                  We provide retail investors with access to carefully vetted pre-IPO investment opportunities in leading technology and growth companies. Our platform bridges the gap between institutional investments and individual investors.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4">Expert Due Diligence</h3>
                <p className="text-slate-300 leading-relaxed mb-6">
                  Every company on our platform undergoes rigorous analysis by our expert team. We evaluate financials, market position, growth trajectory, and IPO readiness to ensure you're investing in quality opportunities.
                </p>
              </div>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-8 text-center">Available Opportunities</h2>
            <p className="text-xl text-slate-600 text-center mb-12 max-w-3xl mx-auto">
              Choose from a curated selection of high-potential pre-IPO companies across multiple industries
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-xl border-2 border-slate-200 hover:border-slate-900 hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-center justify-center mb-6 h-20">
                  <img
                    src="/starlink_logo.png"
                    alt="Starlink"
                    className="max-h-16 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2 text-center">Starlink</h4>
                <p className="text-slate-600 text-sm text-center">Revolutionary satellite internet constellation</p>
              </div>

              <div className="bg-white p-8 rounded-xl border-2 border-slate-200 hover:border-slate-900 hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-center justify-center mb-6 h-20">
                  <img
                    src="/Databricks_Logo.png"
                    alt="Databricks"
                    className="max-h-16 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2 text-center">Databricks</h4>
                <p className="text-slate-600 text-sm text-center">Leading data and AI analytics platform</p>
              </div>

              <div className="bg-white p-8 rounded-xl border-2 border-slate-200 hover:border-slate-900 hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-center justify-center mb-6 h-20">
                  <img
                    src="/stripe_logo.png"
                    alt="Stripe"
                    className="max-h-16 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2 text-center">Stripe</h4>
                <p className="text-slate-600 text-sm text-center">Global payment processing infrastructure</p>
              </div>

              <div className="bg-white p-8 rounded-xl border-2 border-slate-200 hover:border-slate-900 hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-center justify-center mb-6 h-20">
                  <img
                    src="/ramp.png"
                    alt="Ramp"
                    className="max-h-16 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2 text-center">Ramp</h4>
                <p className="text-slate-600 text-sm text-center">Fast-growing corporate spend management</p>
              </div>

              <div className="bg-white p-8 rounded-xl border-2 border-slate-200 hover:border-slate-900 hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-center justify-center mb-6 h-20">
                  <img
                    src="/Canva-Logo.png"
                    alt="Canva"
                    className="max-h-16 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2 text-center">Canva</h4>
                <p className="text-slate-600 text-sm text-center">Global design platform with 100M+ users</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-2xl p-8 mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">How It Works</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-xl">
                  1
                </div>
                <h4 className="font-semibold text-slate-900 mb-2">Select Company</h4>
                <p className="text-sm text-slate-600">Choose from our curated pre-IPO opportunities</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-xl">
                  2
                </div>
                <h4 className="font-semibold text-slate-900 mb-2">Choose Investment</h4>
                <p className="text-sm text-slate-600">Invest from £1,000 to £5,000</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-xl">
                  3
                </div>
                <h4 className="font-semibold text-slate-900 mb-2">Complete Verification</h4>
                <p className="text-sm text-slate-600">Provide required documentation</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-xl">
                  4
                </div>
                <h4 className="font-semibold text-slate-900 mb-2">Start Investing</h4>
                <p className="text-sm text-slate-600">Complete payment and receive confirmation</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Key Benefits</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Early-Stage Valuations</h4>
                  <p className="text-slate-600 text-sm">Access companies at pre-IPO prices before public market premiums</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Portfolio Diversification</h4>
                  <p className="text-slate-600 text-sm">Add unique pre-IPO assets to your investment portfolio</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Transparent Process</h4>
                  <p className="text-slate-600 text-sm">Clear pricing, terms, and conditions at every step</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Dedicated Support</h4>
                  <p className="text-slate-600 text-sm">Expert guidance throughout your investment journey</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-2xl p-12 text-white text-center shadow-2xl">
            <h2 className="text-4xl font-bold mb-4">Ready to Start Investing?</h2>
            <p className="text-xl text-emerald-100 mb-8">
              Join thousands of investors accessing pre-IPO opportunities from £1,000
            </p>
            <button
              onClick={() => onNavigate('preipo-select')}
              className="group px-12 py-5 bg-white text-emerald-600 rounded-lg font-bold text-xl hover:bg-slate-50 transform hover:scale-105 transition-all duration-300 shadow-xl inline-flex items-center space-x-3"
            >
              <span>View Available Investments</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
