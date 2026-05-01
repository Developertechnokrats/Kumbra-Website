import { useState } from 'react';
import { CheckCircle, Shield, FileText, User, Mail, Phone, MapPin, DollarSign, Briefcase, Lock, Calendar, Globe, MessageSquare, AlertTriangle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useTranslation } from '../hooks/useTranslation';
import { SignaturePad } from '../components/SignaturePad';
import { DocumentUpload } from '../components/DocumentUpload';
import { TermsModal } from '../components/TermsModal';

interface ApplyAccountProps {
  onNavigate: (page: string) => void;
}

interface JointHolder {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  nationality: string;
  email: string;
  phone: string;
}

interface CorporateDirector {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  nationality: string;
  email: string;
  phone: string;
  directorTitle: string;
  isBeneficialOwner: boolean;
  shareholdingPercentage: string;
}

export default function ApplyAccount({ onNavigate }: ApplyAccountProps) {
  const { t } = useTranslation();

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 6;

  const [formData, setFormData] = useState({
    accountType: 'individual',
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    nationality: '',
    email: '',
    phone: '',
    country: '',
    preferredLanguage: 'English',
    englishFluency: 'fluent',
    contactPreference: ['email'],
    riskTolerance: 'moderate',
    employmentStatus: '',
    sourceOfFunds: '',
    password: '',
    confirmPassword: '',
    preferredAssetClass: [] as string[],
    investmentRange: '',
    preferredCurrency: 'GBP',
    bankName: '',
    bankAccountNumber: '',
    bankAccountHolder: '',
    kycUploadPreference: 'now',
    termsAccepted: false,
    digitalSignatureAcknowledged: false,
    identityDocument: null as File | null,
    addressDocument: null as File | null,
    signature: '',
    signatureType: 'drawn' as 'typed' | 'drawn' | 'uploaded',
    jointInvestmentDecisionRights: 'both_signatures',
    jointDispersementRights: 'both_signatures',
    corporateCompanyName: '',
    corporateDomicile: '',
    corporateNatureOfBusiness: '',
    corporateRegistrationNumber: '',
  });

  const [jointHolders, setJointHolders] = useState<JointHolder[]>([
    { firstName: '', lastName: '', dateOfBirth: '', nationality: '', email: '', phone: '' }
  ]);

  const [corporateDirectors, setCorporateDirectors] = useState<CorporateDirector[]>([
    { firstName: '', lastName: '', dateOfBirth: '', nationality: '', email: '', phone: '', directorTitle: '', isBeneficialOwner: false, shareholdingPercentage: '' }
  ]);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [showTermsModal, setShowTermsModal] = useState(false);

  const assetClassOptions = [
    'Pre-IPO Investments',
    'Equities',
    'Fixed Income Bonds',
    'Managed Funds',
    'Alternative Investments',
    'Commodities',
    'Real Estate',
    'Cryptocurrencies'
  ];

  const countries = [
    'United Kingdom', 'Germany', 'France', 'Switzerland', 'Netherlands', 'Spain', 'Italy',
    'Belgium', 'Austria', 'Sweden', 'Norway', 'Denmark', 'Finland', 'Ireland',
    'Portugal', 'Greece', 'Poland', 'Czech Republic', 'Hungary', 'Romania',
    'Australia', 'New Zealand', 'Singapore', 'Hong Kong', 'Japan', 'South Korea',
    'Canada', 'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Other'
  ];

  const languages = [
    'English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 'Dutch',
    'Swedish', 'Norwegian', 'Danish', 'Finnish', 'Polish', 'Czech', 'Hungarian',
    'Romanian', 'Greek', 'Arabic', 'Mandarin', 'Cantonese', 'Japanese', 'Korean', 'Other'
  ];

  const handleCheckboxChange = (option: string, field: 'preferredAssetClass' | 'contactPreference') => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(option)
        ? prev[field].filter((i: string) => i !== option)
        : [...prev[field], option]
    }));
  };

  const addJointHolder = () => {
    setJointHolders([...jointHolders, { firstName: '', lastName: '', dateOfBirth: '', nationality: '', email: '', phone: '' }]);
  };

  const removeJointHolder = (index: number) => {
    setJointHolders(jointHolders.filter((_, i) => i !== index));
  };

  const updateJointHolder = (index: number, field: keyof JointHolder, value: string) => {
    const updated = [...jointHolders];
    updated[index] = { ...updated[index], [field]: value };
    setJointHolders(updated);
  };

  const addCorporateDirector = () => {
    setCorporateDirectors([...corporateDirectors, { firstName: '', lastName: '', dateOfBirth: '', nationality: '', email: '', phone: '', directorTitle: '', isBeneficialOwner: false, shareholdingPercentage: '' }]);
  };

  const removeCorporateDirector = (index: number) => {
    setCorporateDirectors(corporateDirectors.filter((_, i) => i !== index));
  };

  const updateCorporateDirector = (index: number, field: keyof CorporateDirector, value: string | boolean) => {
    const updated = [...corporateDirectors];
    updated[index] = { ...updated[index], [field]: value };
    setCorporateDirectors(updated);
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        if (!formData.accountType) return false;

        if (formData.accountType === 'corporate') {
          if (!formData.corporateCompanyName || !formData.corporateDomicile || !formData.corporateNatureOfBusiness) {
            setError('Please complete all corporate information');
            return false;
          }
          if (corporateDirectors.some(d => !d.firstName || !d.lastName || !d.dateOfBirth || !d.nationality || !d.directorTitle)) {
            setError('Please complete all director information');
            return false;
          }
        } else {
          if (!formData.firstName || !formData.lastName) return false;
          if (!formData.dateOfBirth || !formData.nationality) return false;
          if (!formData.email || !formData.phone) return false;
          if (formData.nationality.toLowerCase() === 'united states' || formData.nationality.toLowerCase() === 'usa') {
            setError('We apologize, but due to regulatory restrictions, we are unable to accept applications from US citizens at this time.');
            return false;
          }
        }

        if (formData.accountType === 'joint') {
          if (jointHolders.some(h => !h.firstName || !h.lastName || !h.dateOfBirth || !h.nationality)) {
            setError('Please complete all joint holder information');
            return false;
          }
          if (!formData.jointInvestmentDecisionRights || !formData.jointDispersementRights) {
            setError('Please specify actioning rights for the joint account');
            return false;
          }
        }
        return true;
      case 2:
        if (!formData.preferredLanguage || !formData.englishFluency) return false;
        if (formData.contactPreference.length === 0) return false;
        if (!formData.riskTolerance || !formData.employmentStatus || !formData.sourceOfFunds) return false;
        return true;
      case 3:
        if (!formData.password || !formData.confirmPassword) return false;
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          return false;
        }
        if (formData.password.length < 8) {
          setError('Password must be at least 8 characters long');
          return false;
        }
        return true;
      case 4:
        if (formData.preferredAssetClass.length === 0) return false;
        if (!formData.investmentRange || !formData.preferredCurrency) return false;
        return true;
      case 5:
        if (formData.kycUploadPreference === 'now') {
          if (!formData.identityDocument || !formData.addressDocument) {
            setError('Please upload both identity and address proof documents, or choose to upload them later');
            return false;
          }
        }
        return true;
      case 6:
        if (!formData.termsAccepted || !formData.digitalSignatureAcknowledged) return false;
        if (!formData.signature) {
          setError('Please provide your signature');
          return false;
        }
        return true;
      default:
        return true;
    }
  };

  const nextStep = () => {
    setError('');
    if (validateStep(currentStep)) {
      setCurrentStep(Math.min(currentStep + 1, totalSteps));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    setError('');
    setCurrentStep(Math.max(currentStep - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const uploadKycDocument = async (
  file: File,
  clientId: string,
  title: 'Proof of Identity' | 'Proof of Address'
) => {
  const safeFileName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, '_');
  const filePath = `${clientId}/${Date.now()}-${safeFileName}`;

  const { data: uploadData, error: uploadError } = await supabase.storage
    .from('client-documents')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (uploadError) {
  console.error('Storage upload error:', uploadError);
  throw new Error(uploadError.message);
}

  const { data: publicUrlData } = supabase.storage
    .from('client-documents')
    .getPublicUrl(uploadData.path);

  const { error: documentError } = await supabase
    .from('documents')
    .insert({
      client_id: clientId,
      type: 'KYC' as any,
      title,
      file_url: publicUrlData.publicUrl,
      file_size: file.size,
      status: 'AVAILABLE' as any,
      requires_signature: false,
      uploaded_by: null,
    } as any);

  if (documentError) {
  console.error('Document insert error:', documentError);
  throw new Error(documentError.message);
}
};

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setSubmitting(true);
  setError('');

  if (!validateStep(currentStep)) {
    setSubmitting(false);
    return;
  }

  try {
    const applicationData: any = {
      account_type: formData.accountType,
      preferred_language: formData.preferredLanguage,
      english_fluency: formData.englishFluency,
      contact_preference: formData.contactPreference,
      risk_tolerance: formData.riskTolerance,
      employment_status: formData.employmentStatus,
      source_of_funds: formData.sourceOfFunds,

      // Password is NOT stored here anymore.
      // It will be sent only to the Client Portal API to create auth.users.

      preferred_asset_class: formData.preferredAssetClass,
      investment_range: formData.investmentRange,
      preferred_currency: formData.preferredCurrency,
      bank_name: formData.bankName || null,
      bank_account_number: formData.bankAccountNumber || null,
      bank_account_holder: formData.bankAccountHolder || null,
      kyc_upload_preference: formData.kycUploadPreference,
      terms_accepted: formData.termsAccepted,
      terms_accepted_at: new Date().toISOString(),
      digital_signature_acknowledged: formData.digitalSignatureAcknowledged,

      // Auto-created portal account status
      status: 'pending',
    };

    if (formData.accountType === 'corporate') {
      applicationData.corporate_company_name = formData.corporateCompanyName;
      applicationData.corporate_domicile = formData.corporateDomicile;
      applicationData.corporate_nature_of_business = formData.corporateNatureOfBusiness;
      applicationData.corporate_registration_number = formData.corporateRegistrationNumber || null;
      applicationData.email = corporateDirectors[0]?.email || 'corporate@temp.com';
      applicationData.phone = corporateDirectors[0]?.phone || '+44 000 0000';
      applicationData.first_name = formData.corporateCompanyName;
      applicationData.last_name = 'Corporate';
      applicationData.country = formData.corporateDomicile || null;
    } else {
      applicationData.first_name = formData.firstName;
      applicationData.last_name = formData.lastName;
      applicationData.date_of_birth = formData.dateOfBirth;
      applicationData.nationality = formData.nationality;
      applicationData.email = formData.email;
      applicationData.phone = formData.phone;
      applicationData.country = formData.country;
    }

    if (formData.accountType === 'joint') {
      applicationData.joint_investment_decision_rights = formData.jointInvestmentDecisionRights;
      applicationData.joint_dispersement_rights = formData.jointDispersementRights;
    }

    console.log('Submitting application data:', applicationData);

    const { data: application, error: submitError } = await supabase
      .from('account_applications')
      .insert([applicationData])
      .select()
      .maybeSingle();

    if (submitError) {
      console.error('Database error:', submitError);
      throw new Error(submitError.message || 'Failed to submit application. Please try again.');
    }

    if (!application) {
      throw new Error('Failed to create application');
    }

    // Create Client Portal auth user + profile + client
    const portalRes = await fetch(
      'https://kumbrasecure.com/api/create-client-from-application',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: application.email,
          password: formData.password,
        }),
      }
    );

    const portalResult = await portalRes.json();

    if (!portalRes.ok) {
      console.error('Portal account creation failed:', portalResult);
      throw new Error(
        portalResult?.error || 'Application saved, but portal account creation failed.'
      );
    }

    if (formData.kycUploadPreference === 'now') {
  if (!portalResult.clientId) {
    throw new Error('Portal account was created, but client ID was not returned for document upload.');
  }

  if (formData.identityDocument) {
    await uploadKycDocument(
      formData.identityDocument,
      portalResult.clientId,
      'Proof of Identity'
    );
  }

  if (formData.addressDocument) {
    await uploadKycDocument(
      formData.addressDocument,
      portalResult.clientId,
      'Proof of Address'
    );
  }
}

    // Update application status after portal account is created
    const { error: statusUpdateError } = await supabase
      .from('account_applications')
      .update({
        status: 'PORTAL_CREATED',
        updated_at: new Date().toISOString(),
      } as any)
      .eq('id', application.id);

    if (statusUpdateError) {
      console.error('Application status update error:', statusUpdateError);
    }

    // Insert joint holders if applicable
    if (formData.accountType === 'joint' && jointHolders.length > 0) {
      const holdersData = jointHolders.map((holder) => ({
        application_id: application.id,
        holder_type: 'joint',
        first_name: holder.firstName,
        last_name: holder.lastName,
        date_of_birth: holder.dateOfBirth,
        nationality: holder.nationality,
        email: holder.email,
        phone: holder.phone,
      }));

      const { error: holdersError } = await supabase
        .from('account_holders')
        .insert(holdersData);

      if (holdersError) throw holdersError;
    }

    // Insert corporate directors if applicable
    if (formData.accountType === 'corporate' && corporateDirectors.length > 0) {
      const directorsData = corporateDirectors.map((director) => ({
        application_id: application.id,
        holder_type: 'corporate_director',
        first_name: director.firstName,
        last_name: director.lastName,
        date_of_birth: director.dateOfBirth,
        nationality: director.nationality,
        email: director.email,
        phone: director.phone,
        director_title: director.directorTitle,
        is_beneficial_owner: director.isBeneficialOwner,
        shareholding_percentage: director.shareholdingPercentage
          ? parseFloat(director.shareholdingPercentage)
          : null,
      }));

      const { error: directorsError } = await supabase
        .from('account_holders')
        .insert(directorsData);

      if (directorsError) throw directorsError;
    }

    // Insert signature
    if (formData.signature) {
      const { error: signatureError } = await supabase
        .from('application_signatures')
        .insert({
          application_id: application.id,
          signature_type: formData.signatureType,
          signature_data: formData.signature,
          legal_acknowledgments: [
            'I acknowledge that this digital signature is legally binding',
            'I confirm that all information provided is accurate and complete',
            'I accept the terms and conditions',
          ],
        });

      if (signatureError) throw signatureError;
    }

    // Send admin notification email
    try {
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-admin-notification`;

      await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          type: 'new_application',
          application_id: application.id,
        }),
      });
    } catch (emailError) {
      console.error('Failed to send admin notification:', emailError);
    }

    setSubmitted(true);
  } catch (err) {
    console.error('Form submission error:', err);
    const errorMessage = err instanceof Error ? err.message : 'An error occurred. Please try again.';
    setError(errorMessage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } finally {
    setSubmitting(false);
  }
};

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex items-center justify-center py-24 px-4">
        <div className="max-w-2xl w-full text-center">
          <div className="bg-white p-12 rounded-2xl shadow-lg border border-slate-200">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-4">{t('apply.successSubmitted')}</h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              {t('apply.successThankYou')}
            </p>
            <div className="bg-blue-50 p-6 rounded-lg mb-8 text-left">
              <p className="text-sm text-slate-700">
                <strong>{t('apply.whatHappensNext')}</strong><br />
                1. {t('apply.complianceReview')}<br />
                2. {t('apply.verifyDocuments')}<br />
                3. {t('apply.portalAccess')}<br />
                4. {t('apply.advisorContact')}
              </p>
            </div>
            <button
              onClick={() => onNavigate('home')}
              className="px-8 py-4 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-all"
            >
              {t('apply.returnHome')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="pt-32 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h1 className="text-5xl font-bold text-slate-900 mb-6">
              {t('apply.openAccount')}
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
              {t('apply.joinPlatform')}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <div key={i} className="flex items-center flex-1">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 font-semibold transition-all ${
                    i + 1 < currentStep
                      ? 'bg-green-600 border-green-600 text-white'
                      : i + 1 === currentStep
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white border-slate-300 text-slate-400'
                  }`}>
                    {i + 1 < currentStep ? '✓' : i + 1}
                  </div>
                  {i < totalSteps - 1 && (
                    <div className={`flex-1 h-1 mx-2 transition-all ${
                      i + 1 < currentStep ? 'bg-green-600' : 'bg-slate-300'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-slate-600 px-2">
              <span>{t('apply.progressSteps.personal')}</span>
              <span>{t('apply.progressSteps.preferences')}</span>
              <span>{t('apply.progressSteps.security')}</span>
              <span>{t('apply.progressSteps.investment')}</span>
              <span>{t('apply.progressSteps.kyc')}</span>
              <span>{t('apply.progressSteps.review')}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">{t('apply.personalInfo')}</h2>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    {t('apply.accountTypeRequired')}
                  </label>
                  <select
                    required
                    value={formData.accountType}
                    onChange={(e) => setFormData({ ...formData, accountType: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="individual">{t('apply.individualAccount')}</option>
                    <option value="joint">{t('apply.jointAccount')}</option>
                    <option value="corporate">{t('apply.corporateAccount')}</option>
                  </select>
                  <p className="text-xs text-slate-500 mt-1">
                    {formData.accountType === 'individual' && t('apply.individualDesc')}
                    {formData.accountType === 'joint' && t('apply.jointDesc')}
                    {formData.accountType === 'corporate' && t('apply.corporateDesc')}
                  </p>
                </div>

                {formData.accountType !== 'corporate' && (
                  <>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          <User className="h-4 w-4 inline mr-2" />
                          {t('apply.firstName')} *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          <User className="h-4 w-4 inline mr-2" />
                          Last Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          <Calendar className="h-4 w-4 inline mr-2" />
                          Date of Birth *
                        </label>
                        <input
                          type="date"
                          required
                          value={formData.dateOfBirth}
                          onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          <Globe className="h-4 w-4 inline mr-2" />
                          Nationality *
                        </label>
                        <select
                          required
                          value={formData.nationality}
                          onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Select nationality</option>
                          {countries.map(country => (
                            <option key={country} value={country}>{country}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {(formData.nationality.toLowerCase() === 'united states' || formData.nationality.toLowerCase() === 'usa') && (
                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
                        <div>
                          <p className="text-sm font-semibold text-red-800">US Citizens Not Permitted</p>
                          <p className="text-sm text-red-600 mt-1">
                            Due to regulatory restrictions, we are unable to accept applications from US citizens at this time.
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          <Mail className="h-4 w-4 inline mr-2" />
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          <Phone className="h-4 w-4 inline mr-2" />
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+44 20 1234 5678"
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        <MapPin className="h-4 w-4 inline mr-2" />
                        Country of Residence *
                      </label>
                      <select
                        required
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select country</option>
                        {countries.map(country => (
                          <option key={country} value={country}>{country}</option>
                        ))}
                      </select>
                    </div>
                  </>
                )}

                {/* Joint Holders Section */}
                {formData.accountType === 'joint' && (
                  <div className="mt-8 space-y-6">
                    <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">Primary Account Holder</h3>
                      <p className="text-sm text-slate-600">
                        The information above represents the primary account holder. Please add secondary account holder(s) below.
                      </p>
                    </div>

                    <div className="p-6 bg-slate-50 rounded-lg border border-slate-200">
                      <h3 className="text-lg font-semibold text-slate-900 mb-4">Secondary Account Holder(s)</h3>
                      {jointHolders.map((holder, index) => (
                        <div key={index} className="mb-6 pb-6 border-b border-slate-200 last:border-0">
                          <div className="flex justify-between items-center mb-4">
                            <h4 className="font-medium text-slate-700">Secondary Holder {index + 1}</h4>
                            {jointHolders.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeJointHolder(index)}
                                className="text-sm text-red-600 hover:text-red-700"
                              >
                                Remove
                              </button>
                            )}
                          </div>
                        <div className="grid md:grid-cols-2 gap-4">
                          <input
                            type="text"
                            placeholder="First Name *"
                            required
                            value={holder.firstName}
                            onChange={(e) => updateJointHolder(index, 'firstName', e.target.value)}
                            className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                          <input
                            type="text"
                            placeholder="Last Name *"
                            required
                            value={holder.lastName}
                            onChange={(e) => updateJointHolder(index, 'lastName', e.target.value)}
                            className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                          <input
                            type="date"
                            required
                            value={holder.dateOfBirth}
                            onChange={(e) => updateJointHolder(index, 'dateOfBirth', e.target.value)}
                            className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                          <select
                            required
                            value={holder.nationality}
                            onChange={(e) => updateJointHolder(index, 'nationality', e.target.value)}
                            className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="">Select nationality</option>
                            {countries.map(country => (
                              <option key={country} value={country}>{country}</option>
                            ))}
                          </select>
                          <input
                            type="email"
                            placeholder="Email *"
                            required
                            value={holder.email}
                            onChange={(e) => updateJointHolder(index, 'email', e.target.value)}
                            className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                          <input
                            type="tel"
                            placeholder="Phone *"
                            required
                            value={holder.phone}
                            onChange={(e) => updateJointHolder(index, 'phone', e.target.value)}
                            className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    ))}
                      <button
                        type="button"
                        onClick={addJointHolder}
                        className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                      >
                        + Add Another Secondary Holder
                      </button>
                    </div>

                    <div className="p-6 bg-amber-50 rounded-lg border border-amber-200">
                      <h3 className="text-lg font-semibold text-slate-900 mb-4">Joint Account Actioning Rights</h3>
                      <p className="text-sm text-slate-600 mb-4">
                        Please specify the signature requirements for account actions. This determines whether one or both account holders must approve transactions.
                      </p>

                      <div className="space-y-6">
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-3">
                            Investment Decisions *
                          </label>
                          <div className="space-y-2">
                            <label className="flex items-start gap-3 cursor-pointer p-3 border-2 border-slate-200 rounded-lg hover:border-blue-500 transition-colors">
                              <input
                                type="radio"
                                name="investmentRights"
                                value="single_signature"
                                checked={formData.jointInvestmentDecisionRights === 'single_signature'}
                                onChange={(e) => setFormData({ ...formData, jointInvestmentDecisionRights: e.target.value })}
                                className="w-5 h-5 text-blue-600 border-slate-300 focus:ring-2 focus:ring-blue-500 mt-0.5"
                              />
                              <div>
                                <span className="font-medium text-slate-900">Single Signature</span>
                                <p className="text-sm text-slate-600 mt-1">Either account holder can make investment decisions independently</p>
                              </div>
                            </label>
                            <label className="flex items-start gap-3 cursor-pointer p-3 border-2 border-slate-200 rounded-lg hover:border-blue-500 transition-colors">
                              <input
                                type="radio"
                                name="investmentRights"
                                value="both_signatures"
                                checked={formData.jointInvestmentDecisionRights === 'both_signatures'}
                                onChange={(e) => setFormData({ ...formData, jointInvestmentDecisionRights: e.target.value })}
                                className="w-5 h-5 text-blue-600 border-slate-300 focus:ring-2 focus:ring-blue-500 mt-0.5"
                              />
                              <div>
                                <span className="font-medium text-slate-900">Both Signatures Required</span>
                                <p className="text-sm text-slate-600 mt-1">All account holders must approve investment decisions</p>
                              </div>
                            </label>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-3">
                            Interest & Money Dispersement *
                          </label>
                          <div className="space-y-2">
                            <label className="flex items-start gap-3 cursor-pointer p-3 border-2 border-slate-200 rounded-lg hover:border-blue-500 transition-colors">
                              <input
                                type="radio"
                                name="dispersementRights"
                                value="single_signature"
                                checked={formData.jointDispersementRights === 'single_signature'}
                                onChange={(e) => setFormData({ ...formData, jointDispersementRights: e.target.value })}
                                className="w-5 h-5 text-blue-600 border-slate-300 focus:ring-2 focus:ring-blue-500 mt-0.5"
                              />
                              <div>
                                <span className="font-medium text-slate-900">Single Signature</span>
                                <p className="text-sm text-slate-600 mt-1">Either account holder can authorize withdrawals and transfers</p>
                              </div>
                            </label>
                            <label className="flex items-start gap-3 cursor-pointer p-3 border-2 border-slate-200 rounded-lg hover:border-blue-500 transition-colors">
                              <input
                                type="radio"
                                name="dispersementRights"
                                value="both_signatures"
                                checked={formData.jointDispersementRights === 'both_signatures'}
                                onChange={(e) => setFormData({ ...formData, jointDispersementRights: e.target.value })}
                                className="w-5 h-5 text-blue-600 border-slate-300 focus:ring-2 focus:ring-blue-500 mt-0.5"
                              />
                              <div>
                                <span className="font-medium text-slate-900">Both Signatures Required</span>
                                <p className="text-sm text-slate-600 mt-1">All account holders must approve withdrawals and transfers</p>
                              </div>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Corporate Account Section */}
                {formData.accountType === 'corporate' && (
                  <div className="mt-8 space-y-6">
                    <div className="p-6 bg-slate-50 rounded-lg border border-slate-200">
                      <h3 className="text-lg font-semibold text-slate-900 mb-4">Corporate Information</h3>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Company Legal Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.corporateCompanyName}
                            onChange={(e) => setFormData({ ...formData, corporateCompanyName: e.target.value })}
                            placeholder="e.g., ABC Holdings Limited"
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                              Company Domicile (Registration Country) *
                            </label>
                            <select
                              required
                              value={formData.corporateDomicile}
                              onChange={(e) => setFormData({ ...formData, corporateDomicile: e.target.value })}
                              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                              <option value="">Select country</option>
                              {countries.map(country => (
                                <option key={country} value={country}>{country}</option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                              Company Registration Number
                            </label>
                            <input
                              type="text"
                              value={formData.corporateRegistrationNumber}
                              onChange={(e) => setFormData({ ...formData, corporateRegistrationNumber: e.target.value })}
                              placeholder="e.g., 12345678"
                              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Nature of Business *
                          </label>
                          <textarea
                            required
                            value={formData.corporateNatureOfBusiness}
                            onChange={(e) => setFormData({ ...formData, corporateNatureOfBusiness: e.target.value })}
                            placeholder="Describe your company's primary business activities..."
                            rows={3}
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-slate-50 rounded-lg border border-slate-200">
                      <h3 className="text-lg font-semibold text-slate-900 mb-4">Company Directors</h3>
                      <p className="text-sm text-slate-600 mb-4">
                        Please provide details for all company directors. At least one director must be listed.
                      </p>

                      {corporateDirectors.map((director, index) => (
                        <div key={index} className="mb-6 pb-6 border-b border-slate-200 last:border-0">
                          <div className="flex justify-between items-center mb-4">
                            <h4 className="font-medium text-slate-700">Director {index + 1}</h4>
                            {corporateDirectors.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeCorporateDirector(index)}
                                className="text-sm text-red-600 hover:text-red-700"
                              >
                                Remove
                              </button>
                            )}
                          </div>

                          <div className="space-y-4">
                            <div className="grid md:grid-cols-2 gap-4">
                              <input
                                type="text"
                                placeholder="First Name *"
                                required
                                value={director.firstName}
                                onChange={(e) => updateCorporateDirector(index, 'firstName', e.target.value)}
                                className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                              <input
                                type="text"
                                placeholder="Last Name *"
                                required
                                value={director.lastName}
                                onChange={(e) => updateCorporateDirector(index, 'lastName', e.target.value)}
                                className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                              <input
                                type="date"
                                required
                                value={director.dateOfBirth}
                                onChange={(e) => updateCorporateDirector(index, 'dateOfBirth', e.target.value)}
                                className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                              <select
                                required
                                value={director.nationality}
                                onChange={(e) => updateCorporateDirector(index, 'nationality', e.target.value)}
                                className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              >
                                <option value="">Select nationality</option>
                                {countries.map(country => (
                                  <option key={country} value={country}>{country}</option>
                                ))}
                              </select>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                              <input
                                type="email"
                                placeholder="Email *"
                                required
                                value={director.email}
                                onChange={(e) => updateCorporateDirector(index, 'email', e.target.value)}
                                className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                              <input
                                type="tel"
                                placeholder="Phone *"
                                required
                                value={director.phone}
                                onChange={(e) => updateCorporateDirector(index, 'phone', e.target.value)}
                                className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                              <input
                                type="text"
                                placeholder="Director Title/Position *"
                                required
                                value={director.directorTitle}
                                onChange={(e) => updateCorporateDirector(index, 'directorTitle', e.target.value)}
                                className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                              <input
                                type="number"
                                placeholder="Shareholding % (if applicable)"
                                min="0"
                                max="100"
                                step="0.01"
                                value={director.shareholdingPercentage}
                                onChange={(e) => updateCorporateDirector(index, 'shareholdingPercentage', e.target.value)}
                                className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>

                            <label className="flex items-center gap-3 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={director.isBeneficialOwner}
                                onChange={(e) => updateCorporateDirector(index, 'isBeneficialOwner', e.target.checked)}
                                className="w-5 h-5 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500"
                              />
                              <span className="text-sm text-slate-700">
                                This director is a beneficial owner (owns 25% or more of the company)
                              </span>
                            </label>
                          </div>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={addCorporateDirector}
                        className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                      >
                        + Add Another Director
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Language & Communication Preferences */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">{t('apply.languageCommunication')}</h2>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-slate-700">
                    <strong>UK-Based Company:</strong> We are headquartered in the United Kingdom.
                    While every effort will be made to place you with an advisor speaking your native tongue,
                    please indicate your English proficiency for optimal service delivery.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      <Globe className="h-4 w-4 inline mr-2" />
                      Preferred Language *
                    </label>
                    <select
                      required
                      value={formData.preferredLanguage}
                      onChange={(e) => setFormData({ ...formData, preferredLanguage: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {languages.map(lang => (
                        <option key={lang} value={lang}>{lang}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      English Fluency *
                    </label>
                    <select
                      required
                      value={formData.englishFluency}
                      onChange={(e) => setFormData({ ...formData, englishFluency: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="native">Native Speaker</option>
                      <option value="fluent">Fluent</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="basic">Basic</option>
                      <option value="none">None</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    <MessageSquare className="h-4 w-4 inline mr-2" />
                    Preferred Contact Methods *
                  </label>
                  <div className="space-y-3">
                    {['Email', 'Phone', 'Secure Client Portal Messaging'].map((method) => (
                      <label key={method} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.contactPreference.includes(method.toLowerCase().replace(' ', '_'))}
                          onChange={() => handleCheckboxChange(method.toLowerCase().replace(' ', '_'), 'contactPreference')}
                          className="w-5 h-5 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-slate-700">{method}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Risk Tolerance *
                  </label>
                  <select
                    required
                    value={formData.riskTolerance}
                    onChange={(e) => setFormData({ ...formData, riskTolerance: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="conservative">Conservative - Minimize risk, steady returns</option>
                    <option value="moderate">Moderate - Balanced approach</option>
                    <option value="balanced">Balanced - Growth with managed risk</option>
                    <option value="growth">Growth - Higher returns, accept volatility</option>
                    <option value="aggressive">Aggressive - Maximum growth potential</option>
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      <Briefcase className="h-4 w-4 inline mr-2" />
                      Employment Status *
                    </label>
                    <select
                      required
                      value={formData.employmentStatus}
                      onChange={(e) => setFormData({ ...formData, employmentStatus: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select status</option>
                      <option value="employed">Employed</option>
                      <option value="self-employed">Self-Employed</option>
                      <option value="business-owner">Business Owner</option>
                      <option value="retired">Retired</option>
                      <option value="student">Student</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Source of Funds *
                    </label>
                    <select
                      required
                      value={formData.sourceOfFunds}
                      onChange={(e) => setFormData({ ...formData, sourceOfFunds: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select source</option>
                      <option value="salary">Salary/Employment Income</option>
                      <option value="business">Business Profits</option>
                      <option value="investments">Investment Returns</option>
                      <option value="inheritance">Inheritance</option>
                      <option value="savings">Savings</option>
                      <option value="property">Property Sale</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Password Setup */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">{t('apply.portalSecurity')}</h2>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-slate-700">
                    <strong>Secure Access:</strong> Create a password for your client portal.
                    You'll use this to access your account, view investments, and communicate with your advisor.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    <Lock className="h-4 w-4 inline mr-2" />
                    Password *
                  </label>
                  <input
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Minimum 8 characters"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <p className="text-xs text-slate-500 mt-1">
                    Use at least 8 characters with a mix of letters, numbers, and symbols
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    <Lock className="h-4 w-4 inline mr-2" />
                    Confirm Password *
                  </label>
                  <input
                    type="password"
                    required
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    placeholder="Re-enter your password"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-600">Passwords do not match</p>
                  </div>
                )}

                {formData.password && formData.password.length < 8 && (
                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-700">Password must be at least 8 characters long</p>
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Investment Preferences */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">{t('apply.investmentPreferences')}</h2>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    Preferred Asset Classes *
                  </label>
                  <div className="grid md:grid-cols-2 gap-3">
                    {assetClassOptions.map((option) => (
                      <label key={option} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.preferredAssetClass.includes(option)}
                          onChange={() => handleCheckboxChange(option, 'preferredAssetClass')}
                          className="w-5 h-5 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="text-slate-700">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    <DollarSign className="h-4 w-4 inline mr-2" />
                    Preferred Currency *
                  </label>
                  <select
                    required
                    value={formData.preferredCurrency}
                    onChange={(e) => setFormData({ ...formData, preferredCurrency: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="GBP">British Pound (GBP £)</option>
                    <option value="EUR">Euro (EUR €)</option>
                    <option value="USD">US Dollar (USD $)</option>
                    <option value="CHF">Swiss Franc (CHF)</option>
                    <option value="AUD">Australian Dollar (AUD)</option>
                    <option value="CAD">Canadian Dollar (CAD)</option>
                    <option value="JPY">Japanese Yen (JPY)</option>
                    <option value="SGD">Singapore Dollar (SGD)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Initial Investment Range *
                  </label>
                  <select
                    required
                    value={formData.investmentRange}
                    onChange={(e) => setFormData({ ...formData, investmentRange: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select range</option>
                    <option value="1000-10000">1,000 - 10,000</option>
                    <option value="10000-25000">10,000 - 25,000</option>
                    <option value="25000-50000">25,000 - 50,000</option>
                    <option value="50000-100000">50,000 - 100,000</option>
                    <option value="100000-250000">100,000 - 250,000</option>
                    <option value="250000-500000">250,000 - 500,000</option>
                    <option value="500000-1000000">500,000 - 1,000,000</option>
                    <option value="1000000+">1,000,000+</option>
                  </select>
                </div>

                <div className="p-6 bg-slate-50 rounded-lg border border-slate-200">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Banking Information (Optional)</h3>
                  <p className="text-sm text-slate-600 mb-4">
                    This information is required for dividend payments and profit distributions.
                    You can add it now or later from your client portal.
                    <strong className="text-slate-900"> Account names must match the names on your ID proof.</strong>
                  </p>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Bank Name
                      </label>
                      <input
                        type="text"
                        value={formData.bankName}
                        onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                        placeholder="e.g., Barclays, HSBC, Lloyds"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Account Holder Name
                      </label>
                      <input
                        type="text"
                        value={formData.bankAccountHolder}
                        onChange={(e) => setFormData({ ...formData, bankAccountHolder: e.target.value })}
                        placeholder="Must match ID documents"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Account Number / IBAN
                      </label>
                      <input
                        type="text"
                        value={formData.bankAccountNumber}
                        onChange={(e) => setFormData({ ...formData, bankAccountNumber: e.target.value })}
                        placeholder="Your bank account number"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: KYC Document Upload */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">{t('apply.kycDocuments')}</h2>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-slate-700">
                    <strong>Required Documents:</strong> We need to verify your identity to comply with regulations.
                    You can upload documents now or choose to submit them later via email or secure link.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    When would you like to upload your documents? *
                  </label>
                  <div className="space-y-3">
                    {[
                      { value: 'now', label: 'Upload Now', desc: 'Upload documents immediately for faster processing' },
                      { value: 'email', label: 'Email Later', desc: 'We\'ll send you an email with upload instructions' },
                      { value: 'later', label: 'Upload from Portal', desc: 'Complete upload after accessing your client portal' }
                    ].map((option) => (
                      <label key={option.value} className="flex items-start gap-3 cursor-pointer p-4 border-2 border-slate-200 rounded-lg hover:border-blue-500 transition-colors">
                        <input
                          type="radio"
                          name="kycPreference"
                          value={option.value}
                          checked={formData.kycUploadPreference === option.value}
                          onChange={(e) => setFormData({ ...formData, kycUploadPreference: e.target.value })}
                          className="w-5 h-5 text-blue-600 border-slate-300 focus:ring-2 focus:ring-blue-500 mt-0.5"
                        />
                        <div>
                          <span className="font-medium text-slate-900">{option.label}</span>
                          <p className="text-sm text-slate-600 mt-1">{option.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {formData.kycUploadPreference === 'now' && (
                  <div className="space-y-6 mt-6 p-6 bg-slate-50 rounded-lg border border-slate-200">
                    <DocumentUpload
                      label="Proof of Identity *"
                      description="National ID card or passport for each account holder"
                      documentType="identity"
                      onFileSelect={(file) => setFormData({ ...formData, identityDocument: file })}
                      value={formData.identityDocument}
                    />

                    <DocumentUpload
                      label="Proof of Address *"
                      description="Utility bill or bank statement dated within the last 3 months"
                      documentType="address"
                      onFileSelect={(file) => setFormData({ ...formData, addressDocument: file })}
                      value={formData.addressDocument}
                    />
                  </div>
                )}
              </div>
            )}

            {/* Step 6: Terms & Signature */}
            {currentStep === 6 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">{t('apply.reviewSign')}</h2>

                <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="font-semibold text-slate-900 mb-2">Application Summary</h3>
                  <div className="text-sm text-slate-700 space-y-1">
                    <p><strong>Account Type:</strong> {formData.accountType.charAt(0).toUpperCase() + formData.accountType.slice(1)}</p>
                    <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
                    <p><strong>Email:</strong> {formData.email}</p>
                    <p><strong>Investment Range:</strong> {formData.investmentRange} {formData.preferredCurrency}</p>
                    <p><strong>Asset Classes:</strong> {formData.preferredAssetClass.join(', ')}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="flex items-start gap-3 cursor-pointer p-4 border-2 border-slate-200 rounded-lg">
                    <input
                      type="checkbox"
                      checked={formData.termsAccepted}
                      onChange={(e) => setFormData({ ...formData, termsAccepted: e.target.checked })}
                      className="w-5 h-5 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500 mt-0.5"
                    />
                    <span className="text-sm text-slate-700">
                      I have read, understood, and agree to the{' '}
                      <button
                        type="button"
                        onClick={() => setShowTermsModal(true)}
                        className="text-blue-600 hover:text-blue-700 font-medium underline"
                      >
                        Terms and Conditions
                      </button>
                      {' '}*
                    </span>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer p-4 border-2 border-slate-200 rounded-lg">
                    <input
                      type="checkbox"
                      checked={formData.digitalSignatureAcknowledged}
                      onChange={(e) => setFormData({ ...formData, digitalSignatureAcknowledged: e.target.checked })}
                      className="w-5 h-5 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500 mt-0.5"
                    />
                    <span className="text-sm text-slate-700">
                      I acknowledge that my digital signature is legally binding and equivalent to my handwritten signature *
                    </span>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer p-4 border-2 border-slate-200 rounded-lg">
                    <input
                      type="checkbox"
                      checked
                      disabled
                      className="w-5 h-5 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500 mt-0.5"
                    />
                    <span className="text-sm text-slate-700">
                      I confirm that all information provided in this application is accurate, complete, and truthful
                    </span>
                  </label>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    Your Signature *
                  </label>
                  <SignaturePad
                    onSignatureChange={(sig, type) => setFormData({ ...formData, signature: sig, signatureType: type })}
                    value={formData.signature}
                    signatureType={formData.signatureType}
                  />
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                  <p className="text-xs text-slate-600">
                    <strong>Legal Notice:</strong> By signing this application, you certify under penalty of perjury that:
                    (1) The information provided is true, accurate, and complete, (2) You are not a US citizen or resident,
                    (3) You understand the risks associated with investment activities, (4) You have read and agree to our
                    Terms and Conditions, Privacy Policy, and Risk Disclosure statements.
                  </p>
                </div>
              </div>
            )}

            {error && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-8 pt-6 border-t border-slate-200">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-lg font-semibold hover:border-slate-900 hover:text-slate-900 transition-all"
                >
                  {t('apply.previous')}
                </button>
              )}

              {currentStep < totalSteps ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all"
                >
                  {t('apply.continue')}
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={submitting || !formData.termsAccepted || !formData.digitalSignatureAcknowledged || !formData.signature}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all"
                >
                  {submitting ? t('apply.submittingApplication') : t('apply.submitApplication')}
                </button>
              )}
            </div>

            <p className="text-xs text-slate-500 mt-6 text-center">
              {t('apply.dataProtection')}
            </p>
          </form>
        </div>
      </div>

      <TermsModal isOpen={showTermsModal} onClose={() => setShowTermsModal(false)} />
    </div>
  );
}
