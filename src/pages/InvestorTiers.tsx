import { Shield, TrendingUp, Crown, CheckCircle, ArrowRight, Coins, CreditCard, Users } from 'lucide-react';

interface InvestorTiersProps {
  onNavigate: (page: string) => void;
}

export default function InvestorTiers({ onNavigate }: InvestorTiersProps) {
  const tiers = [
    {
      name: 'Bronze Tier',
      icon: Shield,
      color: 'from-amber-700 to-amber-900',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-700',
      range: '£1,000 – £9,999',
      bestFor: 'New or first-time investors seeking an accessible starting point',
      terms: [
        'Minimum investment £1,000',
        'Standard transaction fee: 7.5%',
        '0–3% reduced fee for crypto settlements',
        'Recommended 12-month holding period',
        'Eligible for selected fixed-income and IPO allocations',
      ],
      benefits: [
        'Entry-level access to curated opportunities',
        'Monthly market insights and investor bulletins',
        'Option to upgrade to Silver Tier anytime',
        'Dedicated Bronze service desk',
      ],
    },
    {
      name: 'Silver Tier',
      icon: TrendingUp,
      color: 'from-slate-400 to-slate-600',
      bgColor: 'bg-slate-50',
      borderColor: 'border-slate-300',
      iconBg: 'bg-slate-100',
      iconColor: 'text-slate-600',
      range: '£10,000 – £99,999',
      bestFor: 'Investors seeking diversification and enhanced yield potential',
      terms: [
        'Reduced fee: 5% on cash/card payments',
        '0% fee for full crypto settlements',
        'Recommended 12-month hold',
        'Access to diversified structured income products',
        'Multi-currency bonds available',
      ],
      benefits: [
        'Priority allocations',
        'Annual portfolio review',
        'Silver-exclusive webinars and research access',
        'Multi-currency flexibility',
        'Tier upgrade when holdings exceed £100,000',
      ],
      featured: true,
    },
    {
      name: 'Gold Tier',
      icon: Crown,
      color: 'from-yellow-500 to-yellow-700',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-300',
      iconBg: 'bg-yellow-100',
      iconColor: 'text-yellow-700',
      range: '£100,000 – £1,000,000+',
      bestFor: 'Sophisticated or institutional investors seeking custom portfolios',
      terms: [
        'Fee: 2.5% on fiat transactions',
        '0% fee for eligible crypto investments',
        'Recommended 12-month hold',
        'Access to institutional bond blocks',
        'Structured credit and pre-IPO placements',
      ],
      benefits: [
        'Priority allocation on all private placements',
        'Dedicated relationship manager',
        'Invitations to private investor events',
        'Bespoke yield enhancement strategies',
        'Complimentary transfer support',
      ],
    },
  ];

  const feeStructure = [
    {
      type: 'Cash / Card / Bank Transfer',
      ranges: [
        { amount: '£1,000 – £9,999', fee: '7.5%' },
        { amount: 'Above £10,000', fee: '5%' },
        { amount: 'Above £100,000', fee: '2.5%' },
      ],
    },
    {
      type: 'Crypto Payments',
      ranges: [
        { amount: 'All tiers', fee: '0% (where eligible)' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Users className="w-4 h-4" />
              <span>Investment Tiers</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              Choose Your Investment Tier
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
              Accessible institutional investing starts from £1,000. Choose the tier that matches your investment goals and unlock exclusive benefits designed for your level.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {tiers.map((tier, index) => (
              <div
                key={index}
                className={`relative ${tier.bgColor} border-2 ${tier.borderColor} rounded-2xl p-8 ${
                  tier.featured ? 'transform scale-105 shadow-2xl' : 'shadow-lg'
                }`}
              >
                {tier.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-slate-700 to-slate-900 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className={`w-16 h-16 ${tier.iconBg} rounded-xl flex items-center justify-center mb-6`}>
                  <tier.icon className={`w-8 h-8 ${tier.iconColor}`} />
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-2">{tier.name}</h3>
                <p className="text-lg font-semibold text-slate-700 mb-4">{tier.range}</p>
                <p className="text-sm text-slate-600 mb-6 pb-6 border-b border-slate-200">
                  <strong>Best For:</strong> {tier.bestFor}
                </p>

                <div className="mb-6">
                  <h4 className="font-semibold text-slate-900 mb-3">Terms & Structure:</h4>
                  <ul className="space-y-2">
                    {tier.terms.map((term, i) => (
                      <li key={i} className="flex items-start space-x-2 text-sm text-slate-700">
                        <CheckCircle className="w-4 h-4 text-slate-600 mt-0.5 flex-shrink-0" />
                        <span>{term}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-8">
                  <h4 className="font-semibold text-slate-900 mb-3">Benefits:</h4>
                  <ul className="space-y-2">
                    {tier.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start space-x-2 text-sm text-slate-700">
                        <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onNavigate('apply-account')}
                  className={`w-full px-6 py-3 bg-gradient-to-r ${tier.color} text-white rounded-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Fee Structure</h2>
              <p className="text-slate-600">
                Transparent pricing with significant savings for crypto settlements
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-slate-200">
                    <th className="text-left py-4 px-6 font-semibold text-slate-900">Transaction Type</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-900">Amount Range</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-900">Fee</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-100">
                    <td className="py-4 px-6 font-medium text-slate-900" rowSpan={3}>
                      <div className="flex items-center space-x-2">
                        <CreditCard className="w-5 h-5 text-slate-600" />
                        <span>Cash / Card / Bank Transfer</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-700">£1,000 – £9,999</td>
                    <td className="py-4 px-6 font-semibold text-slate-900">7.5%</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-4 px-6 text-slate-700">Above £10,000</td>
                    <td className="py-4 px-6 font-semibold text-slate-900">5%</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-4 px-6 text-slate-700">Above £100,000</td>
                    <td className="py-4 px-6 font-semibold text-slate-900">2.5%</td>
                  </tr>
                  <tr className="bg-emerald-50">
                    <td className="py-4 px-6 font-medium text-emerald-900">
                      <div className="flex items-center space-x-2">
                        <Coins className="w-5 h-5 text-emerald-600" />
                        <span>Crypto Payments</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-emerald-700 font-medium">All tiers</td>
                    <td className="py-4 px-6 font-bold text-emerald-900">0% (where eligible)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-slate-700">
                <strong>Note:</strong> Processing fees are applied only to traditional settlements. Cryptocurrency payments may qualify for reduced or 0% fees depending on asset type. All investments subject to standard regulatory compliance and holding period recommendations.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-6">General Notes</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Compliance</h4>
                  <p className="text-slate-300 text-sm">All tiers subject to AML/KYC compliance requirements</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Flexible Upgrades</h4>
                  <p className="text-slate-300 text-sm">Upgrade tiers anytime as cumulative capital increases</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Performance-Based</h4>
                  <p className="text-slate-300 text-sm">Returns vary based on asset performance</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Capital at Risk</h4>
                  <p className="text-slate-300 text-sm">All investments carry risk; past performance not indicative</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Ready to Get Started?</h3>
            <p className="text-lg text-slate-600 mb-8">
              Apply now and start your investment journey with Kumbra Capital
            </p>
            <button
              onClick={() => onNavigate('apply-account')}
              className="group px-10 py-5 bg-slate-900 text-white rounded-lg font-semibold text-lg hover:bg-slate-800 transform hover:scale-105 transition-all duration-300 shadow-2xl inline-flex items-center space-x-2"
            >
              <span>Apply for Account</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
