import { CheckCircle, Download, ArrowRight, FileText, Calendar, DollarSign, TrendingUp } from 'lucide-react';

interface PreIPOConfirmationProps {
  onNavigate: (page: string) => void;
  investmentData: any;
}

export default function PreIPOConfirmation({ onNavigate, investmentData }: PreIPOConfirmationProps) {
  const confirmationNumber = `KUM-${Date.now().toString().slice(-8)}`;
  const currentDate = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      minimumFractionDigits: 2,
    }).format(amount);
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

  const handleDownloadReceipt = () => {
    const receiptContent = `
KUMBRA CAPITAL LTD
Investment Confirmation Receipt
=====================================

Confirmation Number: ${confirmationNumber}
Date: ${currentDate}

INVESTOR INFORMATION
-------------------------------------
Name: ${investmentData.firstName} ${investmentData.lastName}
Email: ${investmentData.email}
Nationality: ${investmentData.nationality}
Country of Residence: ${investmentData.countryOfResidence}

INVESTMENT DETAILS
-------------------------------------
Company: ${investmentData.company}
Number of Shares: ${investmentData.shares}
Price per Share: ${formatCurrency(investmentData.pricePerShare)}
Total Investment: ${formatCurrency(investmentData.totalAmount)}

IMPORTANT INFORMATION
-------------------------------------
- Shares must be held for minimum 6 months post-IPO
- Investment subject to document verification
${investmentData.documentsSkipped ? '- Verification documents pending upload\n' : ''}
- This is a pre-IPO investment with associated risks
- Capital at risk - value may decrease

For questions or support:
Email: info@kumbracapital.com
Phone: +44 (0)20 3051 0700

© ${new Date().getFullYear()} Kumbra Capital Ltd. All rights reserved.
Company Number: 12345678 | LEI: 123456789ABCDEFGH
    `.trim();

    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Kumbra-Investment-Receipt-${confirmationNumber}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      <div className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-emerald-100 rounded-full mb-6">
              <CheckCircle className="w-16 h-16 text-emerald-600" />
            </div>
            <h1 className="text-5xl font-bold text-slate-900 mb-4">
              Investment Complete!
            </h1>
            <p className="text-xl text-slate-600">
              Thank you for investing with Kumbra Capital
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 p-8 mb-8">
            <div className="text-center mb-8 pb-8 border-b border-slate-200">
              <p className="text-sm text-slate-600 mb-2">Confirmation Number</p>
              <p className="text-3xl font-bold text-slate-900 font-mono">{confirmationNumber}</p>
              <p className="text-sm text-slate-500 mt-2">{currentDate}</p>
            </div>

            <div className="mb-8">
              <div className="flex items-center justify-center mb-6">
                <img
                  src={getCompanyLogoUrl(investmentData.company)}
                  alt={`${investmentData.company} logo`}
                  className="w-24 h-24 rounded-xl object-contain bg-white border-2 border-slate-200 p-3 shadow-lg"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">Investment Summary</h2>

              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 mb-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Investor Name</p>
                    <p className="text-lg font-semibold text-slate-900">{investmentData.firstName} {investmentData.lastName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Email</p>
                    <p className="text-lg font-semibold text-slate-900">{investmentData.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Company</p>
                    <p className="text-lg font-semibold text-slate-900">{investmentData.company}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Shares Purchased</p>
                    <p className="text-lg font-semibold text-slate-900">{investmentData.shares} shares</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Price per Share</p>
                    <p className="text-lg font-semibold text-slate-900">{formatCurrency(investmentData.pricePerShare)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Total Investment</p>
                    <p className="text-2xl font-bold text-emerald-600">{formatCurrency(investmentData.totalAmount)}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleDownloadReceipt}
                className="w-full flex items-center justify-center space-x-2 px-6 py-4 bg-slate-100 text-slate-900 rounded-lg font-semibold hover:bg-slate-200 transition-all"
              >
                <Download className="w-5 h-5" />
                <span>Download Receipt for Your Records</span>
              </button>
            </div>

            <div className="space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <div className="flex items-start space-x-3">
                  <FileText className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-blue-900 mb-2">What Happens Next?</h3>
                    <ul className="text-blue-800 text-sm space-y-2">
                      <li>• You will receive a confirmation email within 24 hours</li>
                      <li>• Our compliance team will review your documentation</li>
                      {investmentData.documentsSkipped && (
                        <li className="font-semibold">• Please upload your verification documents via your client portal</li>
                      )}
                      <li>• Once approved, your shares will be allocated to your account</li>
                      <li>• You can track your investment through your client portal</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-xl p-6">
                <div className="flex items-start space-x-3">
                  <Calendar className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-orange-900 mb-2">Important: Holding Period</h3>
                    <p className="text-orange-800 text-sm leading-relaxed">
                      Remember, you must hold these shares for a minimum of <strong>6 months after the company's IPO listing</strong>. This is a regulatory requirement that cannot be waived. We will notify you when your shares become eligible for sale.
                    </p>
                  </div>
                </div>
              </div>

              {investmentData.documentsSkipped && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                  <div className="flex items-start space-x-3">
                    <FileText className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-red-900 mb-2">Action Required: Upload Documents</h3>
                      <p className="text-red-800 text-sm leading-relaxed mb-3">
                        Your investment is currently <strong>pending</strong> until you upload and our compliance team approves your verification documents. Please log in to your client portal and upload:
                      </p>
                      <ul className="text-red-800 text-sm space-y-1 ml-4">
                        <li>• Valid photo identification (passport or national ID)</li>
                        <li>• Proof of address (dated within last 3 months)</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white mb-8">
            <h2 className="text-2xl font-bold mb-4">Access Your Client Portal</h2>
            <p className="text-slate-300 mb-6">
              Log in to your client portal to view your investments, track performance, upload documents, and explore new opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onNavigate('portal')}
                className="flex-1 px-8 py-4 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-all flex items-center justify-center space-x-2"
              >
                <span>Go to Client Portal</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => onNavigate('home')}
                className="flex-1 px-8 py-4 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-600 transition-all"
              >
                Return to Home
              </button>
            </div>
          </div>

          <div className="text-center">
            <p className="text-slate-600 mb-2">Need help or have questions?</p>
            <p className="text-slate-900 font-semibold">
              Email: info@kumbracapital.com | Phone: +44 (0)20 3051 0700
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
