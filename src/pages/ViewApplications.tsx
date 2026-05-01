import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { FileText, User, Calendar, Globe, Mail, Phone, DollarSign, AlertCircle, CheckCircle, Clock } from 'lucide-react';

interface Application {
  id: string;
  account_type: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  country: string;
  nationality: string;
  date_of_birth: string;
  investment_range: string;
  preferred_currency: string;
  preferred_asset_class: string[];
  status: string;
  created_at: string;
  corporate_company_name?: string;
  corporate_domicile?: string;
  corporate_nature_of_business?: string;
}

interface Holder {
  id: string;
  holder_type: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  date_of_birth: string;
  nationality: string;
  director_title?: string;
  is_beneficial_owner?: boolean;
  shareholding_percentage?: number;
}

export default function ViewApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [holders, setHolders] = useState<Holder[]>([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from('account_applications')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      setApplications(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  const fetchHolders = async (applicationId: string) => {
    try {
      const { data, error: fetchError } = await supabase
        .from('account_holders')
        .select('*')
        .eq('application_id', applicationId);

      if (fetchError) throw fetchError;
      setHolders(data || []);
    } catch (err) {
      console.error('Failed to load holders:', err);
    }
  };

  const viewDetails = (app: Application) => {
    setSelectedApp(app);
    fetchHolders(app.id);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'text-green-700 bg-green-50 border-green-200';
      case 'rejected': return 'text-red-700 bg-red-50 border-red-200';
      case 'under_review': return 'text-blue-700 bg-blue-50 border-blue-200';
      default: return 'text-slate-700 bg-slate-50 border-slate-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4" />;
      case 'rejected': return <AlertCircle className="h-4 w-4" />;
      case 'under_review': return <Clock className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading applications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900">Account Applications</h1>
          <p className="text-slate-600 mt-2">View and manage submitted applications</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-slate-200 shadow-sm">
              <div className="p-4 border-b border-slate-200">
                <h2 className="font-semibold text-slate-900">Applications ({applications.length})</h2>
              </div>
              <div className="divide-y divide-slate-200 max-h-[600px] overflow-y-auto">
                {applications.length === 0 ? (
                  <div className="p-8 text-center">
                    <FileText className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-500">No applications yet</p>
                  </div>
                ) : (
                  applications.map((app) => (
                    <button
                      key={app.id}
                      onClick={() => viewDetails(app)}
                      className={`w-full p-4 text-left hover:bg-slate-50 transition-colors ${
                        selectedApp?.id === app.id ? 'bg-slate-50 border-l-4 border-l-blue-500' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-slate-900">
                            {app.account_type === 'corporate' ? app.corporate_company_name : `${app.first_name} ${app.last_name}`}
                          </p>
                          <p className="text-sm text-slate-500">{app.email}</p>
                        </div>
                        <span className={`px-2 py-1 text-xs font-medium rounded border ${getStatusColor(app.status)}`}>
                          {app.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Calendar className="h-3 w-3" />
                        {new Date(app.created_at).toLocaleDateString()}
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            {selectedApp ? (
              <div className="bg-white rounded-lg border border-slate-200 shadow-sm">
                <div className="p-6 border-b border-slate-200">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">
                        {selectedApp.account_type === 'corporate' ? selectedApp.corporate_company_name : `${selectedApp.first_name} ${selectedApp.last_name}`}
                      </h2>
                      <p className="text-slate-600 mt-1">Application ID: {selectedApp.id}</p>
                    </div>
                    <div className={`px-3 py-2 rounded-lg border font-medium flex items-center gap-2 ${getStatusColor(selectedApp.status)}`}>
                      {getStatusIcon(selectedApp.status)}
                      <span className="capitalize">{selectedApp.status.replace('_', ' ')}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Account Information</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="flex items-start gap-3">
                        <User className="h-5 w-5 text-slate-400 mt-0.5" />
                        <div>
                          <p className="text-sm text-slate-500">Account Type</p>
                          <p className="font-medium text-slate-900 capitalize">{selectedApp.account_type}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Calendar className="h-5 w-5 text-slate-400 mt-0.5" />
                        <div>
                          <p className="text-sm text-slate-500">Submitted</p>
                          <p className="font-medium text-slate-900">
                            {new Date(selectedApp.created_at).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {selectedApp.account_type === 'corporate' ? (
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-4">Corporate Details</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-slate-500">Company Name</p>
                          <p className="font-medium text-slate-900">{selectedApp.corporate_company_name}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-500">Domicile</p>
                          <p className="font-medium text-slate-900">{selectedApp.corporate_domicile}</p>
                        </div>
                        <div className="md:col-span-2">
                          <p className="text-sm text-slate-500">Nature of Business</p>
                          <p className="font-medium text-slate-900">{selectedApp.corporate_nature_of_business}</p>
                        </div>
                      </div>

                      {holders.length > 0 && (
                        <div className="mt-6">
                          <h4 className="font-semibold text-slate-900 mb-3">Directors</h4>
                          <div className="space-y-3">
                            {holders.map((holder) => (
                              <div key={holder.id} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                                <div className="grid md:grid-cols-2 gap-3">
                                  <div>
                                    <p className="text-sm text-slate-500">Name</p>
                                    <p className="font-medium text-slate-900">{holder.first_name} {holder.last_name}</p>
                                  </div>
                                  <div>
                                    <p className="text-sm text-slate-500">Title</p>
                                    <p className="font-medium text-slate-900">{holder.director_title}</p>
                                  </div>
                                  <div>
                                    <p className="text-sm text-slate-500">Email</p>
                                    <p className="font-medium text-slate-900">{holder.email}</p>
                                  </div>
                                  <div>
                                    <p className="text-sm text-slate-500">Phone</p>
                                    <p className="font-medium text-slate-900">{holder.phone}</p>
                                  </div>
                                  {holder.shareholding_percentage && (
                                    <div>
                                      <p className="text-sm text-slate-500">Shareholding</p>
                                      <p className="font-medium text-slate-900">{holder.shareholding_percentage}%</p>
                                    </div>
                                  )}
                                  {holder.is_beneficial_owner && (
                                    <div>
                                      <p className="text-sm text-green-600 font-medium">✓ Beneficial Owner</p>
                                    </div>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-4">Personal Details</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3">
                          <Mail className="h-5 w-5 text-slate-400 mt-0.5" />
                          <div>
                            <p className="text-sm text-slate-500">Email</p>
                            <p className="font-medium text-slate-900">{selectedApp.email}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Phone className="h-5 w-5 text-slate-400 mt-0.5" />
                          <div>
                            <p className="text-sm text-slate-500">Phone</p>
                            <p className="font-medium text-slate-900">{selectedApp.phone}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Calendar className="h-5 w-5 text-slate-400 mt-0.5" />
                          <div>
                            <p className="text-sm text-slate-500">Date of Birth</p>
                            <p className="font-medium text-slate-900">{selectedApp.date_of_birth}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Globe className="h-5 w-5 text-slate-400 mt-0.5" />
                          <div>
                            <p className="text-sm text-slate-500">Nationality</p>
                            <p className="font-medium text-slate-900">{selectedApp.nationality}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Globe className="h-5 w-5 text-slate-400 mt-0.5" />
                          <div>
                            <p className="text-sm text-slate-500">Country</p>
                            <p className="font-medium text-slate-900">{selectedApp.country}</p>
                          </div>
                        </div>
                      </div>

                      {holders.length > 0 && (
                        <div className="mt-6">
                          <h4 className="font-semibold text-slate-900 mb-3">Joint Account Holders</h4>
                          <div className="space-y-3">
                            {holders.map((holder) => (
                              <div key={holder.id} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                                <div className="grid md:grid-cols-2 gap-3">
                                  <div>
                                    <p className="text-sm text-slate-500">Name</p>
                                    <p className="font-medium text-slate-900">{holder.first_name} {holder.last_name}</p>
                                  </div>
                                  <div>
                                    <p className="text-sm text-slate-500">Email</p>
                                    <p className="font-medium text-slate-900">{holder.email}</p>
                                  </div>
                                  <div>
                                    <p className="text-sm text-slate-500">Date of Birth</p>
                                    <p className="font-medium text-slate-900">{holder.date_of_birth}</p>
                                  </div>
                                  <div>
                                    <p className="text-sm text-slate-500">Nationality</p>
                                    <p className="font-medium text-slate-900">{holder.nationality}</p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Investment Preferences</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="flex items-start gap-3">
                        <DollarSign className="h-5 w-5 text-slate-400 mt-0.5" />
                        <div>
                          <p className="text-sm text-slate-500">Investment Range</p>
                          <p className="font-medium text-slate-900">{selectedApp.investment_range} {selectedApp.preferred_currency}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <FileText className="h-5 w-5 text-slate-400 mt-0.5" />
                        <div>
                          <p className="text-sm text-slate-500">Preferred Asset Classes</p>
                          <p className="font-medium text-slate-900">
                            {selectedApp.preferred_asset_class?.join(', ') || 'None specified'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-12 text-center">
                <FileText className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">Select an application to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
