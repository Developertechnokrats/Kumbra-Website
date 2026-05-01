import { useState } from 'react';
import { ArrowRight, ArrowLeft, Upload, FileText, AlertCircle, CheckCircle, Shield } from 'lucide-react';

interface PreIPODocumentsProps {
  onNavigate: (page: string, data?: any) => void;
  investmentData: any;
}

export default function PreIPODocuments({ onNavigate, investmentData }: PreIPODocumentsProps) {
  const [idDocument, setIdDocument] = useState<File | null>(null);
  const [addressProof, setAddressProof] = useState<File | null>(null);
  const [skipDocuments, setSkipDocuments] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'id' | 'address') => {
    const file = e.target.files?.[0];
    if (file) {
      if (type === 'id') {
        setIdDocument(file);
      } else {
        setAddressProof(file);
      }
    }
  };

  const handleContinue = () => {
    onNavigate('preipo-payment', {
      ...investmentData,
      idDocument: idDocument?.name || null,
      addressProof: addressProof?.name || null,
      documentsSkipped: skipDocuments,
    });
  };

  const canContinue = skipDocuments || (idDocument && addressProof);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="pt-20 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => onNavigate('preipo-personal-info', investmentData)}
            className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>

          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Shield className="w-4 h-4" />
              <span>Step 3 of 4</span>
            </div>
            <h1 className="text-5xl font-bold text-slate-900 mb-4">
              Verification Documents
            </h1>
            <p className="text-xl text-slate-600">
              Required for compliance with international AML laws
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-blue-900 mb-2">Why We Need These Documents</h3>
                <p className="text-blue-800 leading-relaxed">
                  To comply with international anti-money laundering (AML) and know-your-customer (KYC) regulations, we must collect and verify identification documents for all investors. This protects both you and us from fraud and ensures a secure investment environment.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Required Documents</h2>

            <div className="mb-8">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center space-x-2">
                <FileText className="w-5 h-5" />
                <span>1. Photo Identification</span>
              </h3>
              <p className="text-slate-600 mb-4 text-sm">
                One of the following documents:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 text-sm mb-4 ml-4">
                <li>Valid passport (photo page)</li>
                <li>Government-issued national photo ID card</li>
                <li>Driver's license (both sides)</li>
              </ul>

              <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-slate-900 transition-all cursor-pointer bg-slate-50">
                <input
                  type="file"
                  id="id-upload"
                  onChange={(e) => handleFileUpload(e, 'id')}
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="hidden"
                />
                <label htmlFor="id-upload" className="cursor-pointer">
                  {idDocument ? (
                    <div className="flex items-center justify-center space-x-3">
                      <CheckCircle className="w-8 h-8 text-emerald-600" />
                      <div className="text-left">
                        <p className="font-semibold text-slate-900">{idDocument.name}</p>
                        <p className="text-sm text-slate-600">Click to change</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <Upload className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                      <p className="font-semibold text-slate-900 mb-1">Click to upload or drag and drop</p>
                      <p className="text-sm text-slate-500">PDF, JPG, or PNG (max 10MB)</p>
                    </>
                  )}
                </label>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center space-x-2">
                <FileText className="w-5 h-5" />
                <span>2. Proof of Address</span>
              </h3>
              <p className="text-slate-600 mb-4 text-sm">
                Document must be dated within the last 3 months:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 text-sm mb-4 ml-4">
                <li>Utility bill (electricity, gas, water, internet)</li>
                <li>Bank statement</li>
                <li>Government-issued document showing your address</li>
                <li>Tax document or council tax bill</li>
              </ul>

              <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-slate-900 transition-all cursor-pointer bg-slate-50">
                <input
                  type="file"
                  id="address-upload"
                  onChange={(e) => handleFileUpload(e, 'address')}
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="hidden"
                />
                <label htmlFor="address-upload" className="cursor-pointer">
                  {addressProof ? (
                    <div className="flex items-center justify-center space-x-3">
                      <CheckCircle className="w-8 h-8 text-emerald-600" />
                      <div className="text-left">
                        <p className="font-semibold text-slate-900">{addressProof.name}</p>
                        <p className="text-sm text-slate-600">Click to change</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <Upload className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                      <p className="font-semibold text-slate-900 mb-1">Click to upload or drag and drop</p>
                      <p className="text-sm text-slate-500">PDF, JPG, or PNG (max 10MB)</p>
                    </>
                  )}
                </label>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 mb-8">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-orange-900 mb-2">Don't have your documents ready?</h3>
                <p className="text-orange-800 leading-relaxed mb-3">
                  Not a problem! You can upload these documents later. However, please note that your investment will not be finalized until all required documents have been received and approved by our compliance department.
                </p>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={skipDocuments}
                    onChange={(e) => {
                      setSkipDocuments(e.target.checked);
                      if (e.target.checked) {
                        setIdDocument(null);
                        setAddressProof(null);
                      }
                    }}
                    className="w-4 h-4 text-orange-600 border-orange-300 rounded focus:ring-2 focus:ring-orange-500"
                  />
                  <span className="text-orange-900 font-medium">I'll upload my documents later</span>
                </label>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => onNavigate('preipo-personal-info', investmentData)}
              className="flex-1 px-8 py-4 bg-white text-slate-900 border-2 border-slate-300 rounded-lg font-semibold hover:border-slate-900 transition-all"
            >
              Back
            </button>
            <button
              onClick={handleContinue}
              disabled={!canContinue}
              className="flex-1 px-8 py-4 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-all disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              <span>Continue to Payment</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {!canContinue && !skipDocuments && (
            <p className="text-center text-sm text-slate-500 mt-4">
              Please upload both documents or check the box to upload later
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
