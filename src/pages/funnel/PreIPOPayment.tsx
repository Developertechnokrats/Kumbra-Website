import { useState } from 'react';
import { ArrowRight, ArrowLeft, CreditCard, Lock, AlertCircle } from 'lucide-react';

interface PreIPOPaymentProps {
  onNavigate: (page: string, data?: any) => void;
  investmentData: any;
}

export default function PreIPOPayment({ onNavigate, investmentData }: PreIPOPaymentProps) {
  const [processing, setProcessing] = useState(false);

  const handlePayment = async () => {
    setProcessing(true);
    setTimeout(() => {
      onNavigate('preipo-confirmation', investmentData);
    }, 2000);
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
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => onNavigate('preipo-documents', investmentData)}
            className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 mb-8"
            disabled={processing}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>

          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <CreditCard className="w-4 h-4" />
              <span>Step 4 of 4</span>
            </div>
            <h1 className="text-5xl font-bold text-slate-900 mb-4">
              Complete Your Payment
            </h1>
            <p className="text-xl text-slate-600">
              Secure payment processing powered by Stripe
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Investment Summary</h2>

            <div className="bg-slate-50 rounded-xl p-6 mb-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                  <span className="text-slate-700">Company</span>
                  <span className="font-semibold text-slate-900">{investmentData.company}</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                  <span className="text-slate-700">Number of Shares</span>
                  <span className="font-semibold text-slate-900">{investmentData.shares}</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                  <span className="text-slate-700">Price per Share</span>
                  <span className="font-semibold text-slate-900">{formatCurrency(investmentData.pricePerShare)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-slate-900">Total Amount</span>
                  <span className="text-3xl font-bold text-emerald-600">{formatCurrency(investmentData.totalAmount)}</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
              <div className="flex items-start space-x-3">
                <Lock className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-blue-900 mb-2">Secure Payment</h3>
                  <p className="text-blue-800 text-sm leading-relaxed">
                    Your payment information is encrypted and secure. We use industry-standard SSL encryption and never store your full card details.
                  </p>
                </div>
              </div>
            </div>

            {investmentData.documentsSkipped && (
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 mb-6">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-orange-900 mb-2">Pending Document Verification</h3>
                    <p className="text-orange-800 text-sm leading-relaxed">
                      Your investment will be held pending until you upload your verification documents and they are approved by our compliance team. You can upload these documents from your client portal after completing payment.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center space-x-2">
              <CreditCard className="w-6 h-6" />
              <span>Payment Information</span>
            </h2>

            <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl p-12 text-center border-2 border-dashed border-slate-400">
              <CreditCard className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                Stripe Payment Integration
              </h3>
              <p className="text-slate-600 mb-6">
                Payment processing interface will be integrated here
              </p>
              <p className="text-sm text-slate-500">
                This is a placeholder for the Stripe payment form. In production, this will display the secure Stripe Elements payment interface.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => onNavigate('preipo-documents', investmentData)}
              disabled={processing}
              className="flex-1 px-8 py-4 bg-white text-slate-900 border-2 border-slate-300 rounded-lg font-semibold hover:border-slate-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Back
            </button>
            <button
              onClick={handlePayment}
              disabled={processing}
              className="flex-1 px-8 py-4 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition-all disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {processing ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <Lock className="w-5 h-5" />
                  <span>Complete Payment - {formatCurrency(investmentData.totalAmount)}</span>
                </>
              )}
            </button>
          </div>

          <p className="text-center text-xs text-slate-500 mt-6">
            By completing this payment, you confirm that you have read and agree to all terms and conditions.
          </p>
        </div>
      </div>
    </div>
  );
}
