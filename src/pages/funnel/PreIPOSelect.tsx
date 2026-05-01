import { useState, useEffect } from 'react';
import { X, TrendingUp, Building2, MapPin, Calendar, DollarSign, ArrowRight, Info } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface Company {
  id: string;
  name: string;
  slug: string;
  description: string;
  industry: string;
  founded_year: number;
  headquarters: string;
  valuation: number;
  price_per_share: number;
  minimum_shares: number;
  potential_gains: string;
  key_highlights: string[];
}

interface PreIPOSelectProps {
  onNavigate: (page: string, data?: any) => void;
}

export default function PreIPOSelect({ onNavigate }: PreIPOSelectProps) {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const { data, error } = await supabase
        .from('preipo_companies')
        .select('*')
        .eq('active', true)
        .order('name');

      if (error) throw error;
      setCompanies(data || []);
    } catch (error) {
      console.error('Error fetching companies:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatValuation = (amount: number) => {
    if (amount >= 1000000000) {
      return `$${(amount / 1000000000).toFixed(1)}B`;
    }
    return `$${(amount / 1000000).toFixed(0)}M`;
  };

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

  const handleSelectCompany = (company: Company) => {
    onNavigate('preipo-purchase', { company });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-slate-900 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading investment opportunities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-slate-900 mb-4">
              Select Your Investment
            </h1>
            <p className="text-xl text-slate-600">
              Choose from our curated selection of pre-IPO opportunities
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {companies.map((company) => (
              <div
                key={company.id}
                className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 overflow-hidden hover:border-slate-900 transition-all duration-300 group"
              >
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src={getCompanyLogoUrl(company.name)}
                        alt={`${company.name} logo`}
                        className="w-12 h-12 rounded-lg object-contain bg-white border border-slate-200 p-1"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                      <h3 className="text-2xl font-bold text-slate-900">{company.name}</h3>
                    </div>
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold">
                      Active
                    </span>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-2 text-sm text-slate-600">
                      <Building2 className="w-4 h-4" />
                      <span>{company.industry}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-slate-600">
                      <MapPin className="w-4 h-4" />
                      <span>{company.headquarters}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-slate-600">
                      <Calendar className="w-4 h-4" />
                      <span>Founded {company.founded_year}</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4 mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-slate-600">Valuation</span>
                      <span className="text-lg font-bold text-slate-900">{formatValuation(company.valuation)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">Price per Share</span>
                      <span className="text-lg font-bold text-emerald-600">{formatCurrency(company.price_per_share)}</span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <button
                      onClick={() => setSelectedCompany(company)}
                      className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-slate-100 text-slate-700 rounded-lg font-semibold hover:bg-slate-200 transition-all"
                    >
                      <Info className="w-4 h-4" />
                      <span>Learn More</span>
                    </button>
                    <button
                      onClick={() => handleSelectCompany(company)}
                      className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-all group-hover:scale-105"
                    >
                      <span>Invest Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedCompany && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <img
                  src={getCompanyLogoUrl(selectedCompany.name)}
                  alt={`${selectedCompany.name} logo`}
                  className="w-16 h-16 rounded-xl object-contain bg-white border border-slate-200 p-2"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                <h2 className="text-3xl font-bold text-slate-900">{selectedCompany.name}</h2>
              </div>
              <button
                onClick={() => setSelectedCompany(null)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8">
              <div className="mb-8">
                <div className="flex items-center space-x-4 mb-6">
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                    {selectedCompany.industry}
                  </span>
                  <span className="text-slate-600">Founded {selectedCompany.founded_year}</span>
                  <span className="text-slate-600">• {selectedCompany.headquarters}</span>
                </div>

                <p className="text-lg text-slate-700 leading-relaxed mb-6">
                  {selectedCompany.description}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-slate-50 rounded-xl p-6">
                  <h4 className="font-semibold text-slate-900 mb-2">Current Valuation</h4>
                  <p className="text-3xl font-bold text-slate-900">{formatValuation(selectedCompany.valuation)}</p>
                </div>
                <div className="bg-emerald-50 rounded-xl p-6">
                  <h4 className="font-semibold text-slate-900 mb-2">Share Price</h4>
                  <p className="text-3xl font-bold text-emerald-600">{formatCurrency(selectedCompany.price_per_share)}</p>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Key Highlights</h3>
                <ul className="space-y-3">
                  {selectedCompany.key_highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center mt-0.5">
                        <TrendingUp className="w-4 h-4 text-emerald-600" />
                      </div>
                      <span className="text-slate-700">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-50 rounded-xl p-6 mb-8">
                <h3 className="text-xl font-bold text-slate-900 mb-3">Potential Returns</h3>
                <p className="text-slate-700 leading-relaxed">{selectedCompany.potential_gains}</p>
                <p className="text-sm text-slate-500 mt-3">
                  *Projections are estimates only. Past performance does not guarantee future results. All investments carry risk.
                </p>
              </div>

              <div className="bg-slate-50 rounded-xl p-6 mb-8">
                <h3 className="text-xl font-bold text-slate-900 mb-3">Investment Details</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Minimum Investment</p>
                    <p className="text-lg font-semibold text-slate-900">{formatCurrency(1000)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Maximum Investment</p>
                    <p className="text-lg font-semibold text-slate-900">{formatCurrency(5000)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Minimum Shares</p>
                    <p className="text-lg font-semibold text-slate-900">{selectedCompany.minimum_shares} shares</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Holding Period</p>
                    <p className="text-lg font-semibold text-slate-900">6 months post-IPO</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleSelectCompany(selectedCompany)}
                className="w-full px-8 py-4 bg-slate-900 text-white rounded-lg font-bold text-lg hover:bg-slate-800 transition-all flex items-center justify-center space-x-2"
              >
                <span>Proceed to Investment</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
