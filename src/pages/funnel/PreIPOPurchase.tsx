import { useState, useEffect } from 'react';
import { ArrowRight, ArrowLeft, DollarSign, AlertCircle, CheckCircle, Info } from 'lucide-react';

interface Company {
  name: string;
  slug: string;
  price_per_share: number;
  minimum_shares: number;
}

interface PreIPOPurchaseProps {
  onNavigate: (page: string, data?: any) => void;
  company: Company;
}

export default function PreIPOPurchase({ onNavigate, company }: PreIPOPurchaseProps) {
  const [shares, setShares] = useState(company.minimum_shares);
  const [totalAmount, setTotalAmount] = useState(0);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  const minInvestment = 1000;
  const maxInvestment = 5000;

  const getCompanyLogoUrl = (companyName: string) => {
    const domainMap: { [key: string]: string } = {
      'SpaceX': 'spacex.com',
      'Starlink': 'starlink.com',
      'Databricks': 'databricks.com',
      'Stripe': 'stripe.com',
      'Ramp': 'ramp.com',
      'Canva': 'canva.com',
    };
    const domain = domainMap[companyName] || `${companyName.toLowerCase()}.com`;
    return `https://logo.clearbit.com/${domain}`;
  };

  useEffect(() => {
    const total = shares * company.price_per_share;
    setTotalAmount(total);
  }, [shares, company.price_per_share]);

  const handleSharesChange = (value: number) => {
    if (value >= company.minimum_shares) {
      const total = value * company.price_per_share;
      if (total >= minInvestment && total <= maxInvestment) {
        setShares(value);
      }
    }
  };

  const handleContinue = () => {
    if (!termsAccepted) {
      alert('Please accept the terms and conditions to continue');
      return;
    }

    onNavigate('preipo-personal-info', {
      company: company.name,
      shares,
      pricePerShare: company.price_per_share,
      totalAmount,
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => onNavigate('preipo-select')}
            className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Selection</span>
          </button>

          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <img
                src={getCompanyLogoUrl(company.name)}
                alt={`${company.name} logo`}
                className="w-20 h-20 rounded-xl object-contain bg-white border-2 border-slate-200 p-2"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
            <h1 className="text-5xl font-bold text-slate-900 mb-4">
              Investment in {company.name}
            </h1>
            <p className="text-xl text-slate-600">
              Choose your investment amount
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 mb-8">
            <div className="mb-8">
              <label className="block text-lg font-semibold text-slate-900 mb-4">
                Number of Shares
              </label>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => handleSharesChange(shares - 1)}
                  className="px-4 py-3 bg-slate-100 hover:bg-slate-200 rounded-lg font-semibold text-slate-700 transition-all"
                  disabled={shares <= company.minimum_shares || totalAmount - company.price_per_share < minInvestment}
                >
                  -
                </button>
                <input
                  type="number"
                  value={shares}
                  onChange={(e) => handleSharesChange(parseInt(e.target.value) || company.minimum_shares)}
                  className="flex-1 px-6 py-4 text-center text-2xl font-bold border-2 border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                  min={company.minimum_shares}
                />
                <button
                  onClick={() => handleSharesChange(shares + 1)}
                  className="px-4 py-3 bg-slate-100 hover:bg-slate-200 rounded-lg font-semibold text-slate-700 transition-all"
                  disabled={totalAmount + company.price_per_share > maxInvestment}
                >
                  +
                </button>
              </div>
              <p className="text-sm text-slate-500 mt-2">
                Minimum {company.minimum_shares} shares required
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-6 mb-8">
              <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-200">
                <span className="text-slate-700">Price per Share</span>
                <span className="text-xl font-semibold text-slate-900">{formatCurrency(company.price_per_share)}</span>
              </div>
              <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-200">
                <span className="text-slate-700">Number of Shares</span>
                <span className="text-xl font-semibold text-slate-900">{shares}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-slate-900">Total Investment</span>
                <span className="text-3xl font-bold text-emerald-600">{formatCurrency(totalAmount)}</span>
              </div>
            </div>

            {totalAmount < minInvestment && (
              <div className="flex items-start space-x-3 p-4 bg-orange-50 border border-orange-200 rounded-lg mb-6">
                <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-orange-800">
                  Minimum investment is {formatCurrency(minInvestment)}. Please increase your share quantity.
                </p>
              </div>
            )}

            {totalAmount > maxInvestment && (
              <div className="flex items-start space-x-3 p-4 bg-orange-50 border border-orange-200 rounded-lg mb-6">
                <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-orange-800">
                  Maximum investment is {formatCurrency(maxInvestment)}. Please reduce your share quantity.
                </p>
              </div>
            )}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <div className="flex items-start space-x-3">
              <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-blue-900 mb-2">Important: Holding Period Requirement</h3>
                <p className="text-blue-800 leading-relaxed mb-3">
                  You must hold these shares for a minimum of <strong>6 months after the company's IPO listing</strong> on the public market. This holding period is mandatory and cannot be waived.
                </p>
                <p className="text-sm text-blue-700">
                  During this period, you will not be able to sell or transfer your shares. After the 6-month period expires, you will have full control to manage your shares as you see fit.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 mb-8">
            <div className="flex items-start space-x-3 mb-4">
              <input
                type="checkbox"
                id="terms"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="w-5 h-5 text-slate-900 border-slate-300 rounded focus:ring-2 focus:ring-slate-900 mt-0.5"
              />
              <label htmlFor="terms" className="text-slate-700 cursor-pointer">
                I have read and accept the{' '}
                <button
                  onClick={() => setShowTerms(true)}
                  className="text-blue-600 hover:text-blue-700 font-semibold underline"
                >
                  Terms and Conditions
                </button>
              </label>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => onNavigate('preipo-select')}
              className="flex-1 px-8 py-4 bg-white text-slate-900 border-2 border-slate-300 rounded-lg font-semibold hover:border-slate-900 transition-all"
            >
              Back
            </button>
            <button
              onClick={handleContinue}
              disabled={!termsAccepted || totalAmount < minInvestment || totalAmount > maxInvestment}
              className="flex-1 px-8 py-4 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-all disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              <span>Continue</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {showTerms && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">Terms and Conditions</h2>
              <button
                onClick={() => setShowTerms(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg font-semibold transition-all"
              >
                Close
              </button>
            </div>

            <div className="p-8 space-y-6 text-slate-700">
              <section>
                <h3 className="text-xl font-bold text-slate-900 mb-3">1. Investment Terms</h3>
                <p className="leading-relaxed mb-2">
                  By proceeding with this investment, you agree to purchase shares in {company.name} at the price of {formatCurrency(company.price_per_share)} per share, with a minimum investment of {formatCurrency(minInvestment)} and maximum of {formatCurrency(maxInvestment)}.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-bold text-slate-900 mb-3">2. Holding Period</h3>
                <p className="leading-relaxed mb-2">
                  You acknowledge and agree that you must hold all purchased shares for a minimum period of six (6) months following the company's initial public offering (IPO) date. During this mandatory holding period, you will not be permitted to sell, transfer, or otherwise dispose of your shares.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-bold text-slate-900 mb-3">3. Risk Acknowledgment</h3>
                <p className="leading-relaxed mb-2">
                  You understand and acknowledge that:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Pre-IPO investments carry significant risk and may result in total loss of capital</li>
                  <li>There is no guarantee the company will complete an IPO</li>
                  <li>Share values may decrease as well as increase</li>
                  <li>Past performance does not guarantee future results</li>
                  <li>Your investment is illiquid until after the IPO and mandatory holding period</li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-bold text-slate-900 mb-3">4. Regulatory Compliance</h3>
                <p className="leading-relaxed mb-2">
                  You agree to provide all required documentation for KYC (Know Your Customer) and AML (Anti-Money Laundering) compliance. Your investment will not be finalized until all documentation has been reviewed and approved by our compliance department.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-bold text-slate-900 mb-3">5. Payment Terms</h3>
                <p className="leading-relaxed mb-2">
                  Payment must be completed in full before share allocation. All payments are non-refundable once the investment has been confirmed and shares have been allocated, except as required by law.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-bold text-slate-900 mb-3">6. Investor Eligibility</h3>
                <p className="leading-relaxed mb-2">
                  By proceeding, you confirm that you meet the eligibility requirements for this investment, including any applicable income, net worth, or sophistication requirements under relevant securities regulations.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-bold text-slate-900 mb-3">7. Information Accuracy</h3>
                <p className="leading-relaxed mb-2">
                  You certify that all information provided during the investment process is accurate, complete, and truthful. Any false or misleading information may result in rejection of your investment or legal consequences.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-bold text-slate-900 mb-3">8. Governing Law</h3>
                <p className="leading-relaxed mb-2">
                  These terms are governed by the laws of England and Wales. Any disputes arising from this investment will be subject to the exclusive jurisdiction of the courts of England and Wales.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-bold text-slate-900 mb-3">9. Changes to Terms</h3>
                <p className="leading-relaxed mb-2">
                  Kumbra Capital reserves the right to modify these terms at any time. Material changes will be communicated to investors prior to implementation.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-bold text-slate-900 mb-3">10. Contact Information</h3>
                <p className="leading-relaxed mb-2">
                  For questions regarding these terms, please contact us at info@kumbracapital.com or +44 (0)20 3051 0700.
                </p>
              </section>

              <div className="bg-slate-100 rounded-xl p-6 mt-8">
                <p className="text-sm text-slate-600">
                  Last Updated: {new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
