import { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, PieChart as PieChartIcon, FileText, LogOut } from 'lucide-react';
import { supabase } from '../lib/supabase';
import PieChart from '../components/PieChart';
import BarChart from '../components/BarChart';

interface ClientPortalProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export default function ClientPortal({ onNavigate, onLogout }: ClientPortalProps) {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUser(user);

        const { data: profileData } = await supabase
          .from('client_profiles')
          .select('*')
          .eq('id', user.id)
          .maybeSingle();

        if (profileData) {
          setProfile(profileData);
        }
      }
    };

    fetchUserData();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    onLogout();
    onNavigate('home');
  };

  const portfolioAllocation = [
    { label: 'Equities', value: 45, color: '#3b82f6' },
    { label: 'Fixed Income', value: 30, color: '#10b981' },
    { label: 'Managed Funds', value: 20, color: '#f59e0b' },
    { label: 'Pre-IPO', value: 5, color: '#8b5cf6' },
  ];

  const performanceData = [
    { label: 'This Month', value: 3.2, color: '#3b82f6' },
    { label: '3 Months', value: 8.7, color: '#10b981' },
    { label: '6 Months', value: 15.4, color: '#f59e0b' },
    { label: 'YTD', value: 22.3, color: '#ef4444' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-start mb-12">
            <div>
              <h1 className="text-5xl font-bold text-slate-900 mb-4">
                Welcome back{profile?.first_name ? `, ${profile.first_name}` : ''}
              </h1>
              <p className="text-xl text-slate-600">
                Here's your portfolio overview and recent activity
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-slate-300 text-slate-700 rounded-lg font-semibold hover:border-slate-900 hover:text-slate-900 transition-all"
            >
              <LogOut className="h-5 w-5" />
              Logout
            </button>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-16">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl text-white shadow-lg">
              <DollarSign className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-1">
                £{profile?.total_invested?.toLocaleString() || '0'}
              </div>
              <div className="text-blue-100">Total Invested</div>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-xl text-white shadow-lg">
              <TrendingUp className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-1">£875,420</div>
              <div className="text-green-100">Current Value</div>
            </div>
            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-6 rounded-xl text-white shadow-lg">
              <TrendingUp className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-1">+22.3%</div>
              <div className="text-emerald-100">YTD Return</div>
            </div>
            <div className="bg-gradient-to-br from-amber-500 to-amber-600 p-6 rounded-xl text-white shadow-lg">
              <PieChartIcon className="h-10 w-10 mb-3 opacity-90" />
              <div className="text-3xl font-bold mb-1">12</div>
              <div className="text-amber-100">Active Holdings</div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <PieChart data={portfolioAllocation} title="Portfolio Allocation" />
            <BarChart
              data={performanceData}
              title="Performance Overview"
              yAxisLabel="Return percentage by period"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Recent Transactions</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                  <div>
                    <div className="font-semibold text-slate-900">Purchase - Tech Growth Fund</div>
                    <div className="text-sm text-slate-600">October 2, 2025</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-slate-900">£50,000</div>
                    <div className="text-sm text-green-600">+5.2%</div>
                  </div>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                  <div>
                    <div className="font-semibold text-slate-900">Dividend - Corporate Bonds</div>
                    <div className="text-sm text-slate-600">September 28, 2025</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-green-600">+£2,450</div>
                    <div className="text-sm text-slate-600">Quarterly</div>
                  </div>
                </div>
                <div className="flex justify-between items-center pb-4">
                  <div>
                    <div className="font-semibold text-slate-900">Purchase - UK Equities</div>
                    <div className="text-sm text-slate-600">September 15, 2025</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-slate-900">£75,000</div>
                    <div className="text-sm text-green-600">+12.8%</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Account Information</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                  <span className="text-slate-600">Account Status</span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                    {profile?.account_status?.toUpperCase() || 'ACTIVE'}
                  </span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                  <span className="text-slate-600">Member Since</span>
                  <span className="text-slate-900 font-semibold">
                    {profile?.created_at ? new Date(profile.created_at).toLocaleDateString('en-GB', {
                      month: 'long',
                      year: 'numeric'
                    }) : 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                  <span className="text-slate-600">Email</span>
                  <span className="text-slate-900 font-semibold">{user?.email || 'N/A'}</span>
                </div>
                <div className="flex justify-between items-center pb-4">
                  <span className="text-slate-600">Country</span>
                  <span className="text-slate-900 font-semibold">{profile?.country || 'N/A'}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-12 rounded-2xl text-white">
            <div className="flex items-center gap-3 mb-6">
              <FileText className="h-8 w-8" />
              <h2 className="text-3xl font-bold">Documents & Reports</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 p-6 rounded-xl hover:bg-white/20 transition-all cursor-pointer">
                <h3 className="font-semibold mb-2">Q3 2025 Statement</h3>
                <p className="text-sm text-slate-300 mb-3">Quarterly account statement</p>
                <button className="text-sm text-blue-300 hover:text-blue-200 font-semibold">
                  Download PDF →
                </button>
              </div>
              <div className="bg-white/10 p-6 rounded-xl hover:bg-white/20 transition-all cursor-pointer">
                <h3 className="font-semibold mb-2">Tax Documents 2025</h3>
                <p className="text-sm text-slate-300 mb-3">Annual tax reporting</p>
                <button className="text-sm text-blue-300 hover:text-blue-200 font-semibold">
                  Download PDF →
                </button>
              </div>
              <div className="bg-white/10 p-6 rounded-xl hover:bg-white/20 transition-all cursor-pointer">
                <h3 className="font-semibold mb-2">Investment Policy</h3>
                <p className="text-sm text-slate-300 mb-3">Your investment strategy</p>
                <button className="text-sm text-blue-300 hover:text-blue-200 font-semibold">
                  Download PDF →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
