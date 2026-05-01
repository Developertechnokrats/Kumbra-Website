import { useState } from 'react';
import { ArrowRight, ArrowLeft, User, Mail, MapPin, Calendar, Shield } from 'lucide-react';

interface PreIPOPersonalInfoProps {
  onNavigate: (page: string, data?: any) => void;
  investmentData: any;
}

export default function PreIPOPersonalInfo({ onNavigate, investmentData }: PreIPOPersonalInfoProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    nationality: '',
    countryOfResidence: '',
    dateOfBirth: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState<any>({});

  const validate = () => {
    const newErrors: any = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.nationality) newErrors.nationality = 'Nationality is required';
    if (!formData.countryOfResidence) newErrors.countryOfResidence = 'Country of residence is required';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    const age = new Date().getFullYear() - new Date(formData.dateOfBirth).getFullYear();
    if (age < 18) newErrors.dateOfBirth = 'You must be at least 18 years old';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = () => {
    if (validate()) {
      onNavigate('preipo-documents', {
        ...investmentData,
        ...formData,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="pt-20 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => onNavigate('preipo-purchase', { company: { name: investmentData.company, price_per_share: investmentData.pricePerShare } })}
            className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>

          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <User className="w-4 h-4" />
              <span>Step 2 of 4</span>
            </div>
            <h1 className="text-5xl font-bold text-slate-900 mb-4">
              We need to know a little bit about you
            </h1>
            <p className="text-xl text-slate-600">
              This information is required for regulatory compliance
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 mb-8">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className={`w-full px-4 py-3 border-2 ${errors.firstName ? 'border-red-300' : 'border-slate-300'} rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent`}
                  placeholder="John"
                />
                {errors.firstName && <p className="text-sm text-red-600 mt-1">{errors.firstName}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className={`w-full px-4 py-3 border-2 ${errors.lastName ? 'border-red-300' : 'border-slate-300'} rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent`}
                  placeholder="Smith"
                />
                {errors.lastName && <p className="text-sm text-red-600 mt-1">{errors.lastName}</p>}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                <Mail className="w-4 h-4 inline mr-2" />
                Email Address *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`w-full px-4 py-3 border-2 ${errors.email ? 'border-red-300' : 'border-slate-300'} rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent`}
                placeholder="john.smith@example.com"
              />
              {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email}</p>}
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Nationality *
                </label>
                <select
                  value={formData.nationality}
                  onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                  className={`w-full px-4 py-3 border-2 ${errors.nationality ? 'border-red-300' : 'border-slate-300'} rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent`}
                >
                  <option value="">Select Nationality</option>
                  <option value="British">British</option>
                  <option value="German">German</option>
                  <option value="French">French</option>
                  <option value="American">American</option>
                  <option value="Other">Other</option>
                </select>
                {errors.nationality && <p className="text-sm text-red-600 mt-1">{errors.nationality}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Country of Residence *
                </label>
                <select
                  value={formData.countryOfResidence}
                  onChange={(e) => setFormData({ ...formData, countryOfResidence: e.target.value })}
                  className={`w-full px-4 py-3 border-2 ${errors.countryOfResidence ? 'border-red-300' : 'border-slate-300'} rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent`}
                >
                  <option value="">Select Country</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Germany">Germany</option>
                  <option value="France">France</option>
                  <option value="United States">United States</option>
                  <option value="Switzerland">Switzerland</option>
                  <option value="Other">Other</option>
                </select>
                {errors.countryOfResidence && <p className="text-sm text-red-600 mt-1">{errors.countryOfResidence}</p>}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                <Calendar className="w-4 h-4 inline mr-2" />
                Date of Birth *
              </label>
              <input
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                className={`w-full px-4 py-3 border-2 ${errors.dateOfBirth ? 'border-red-300' : 'border-slate-300'} rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent`}
                max={new Date(new Date().setFullYear(new Date().getFullYear() - 18)).toISOString().split('T')[0]}
              />
              {errors.dateOfBirth && <p className="text-sm text-red-600 mt-1">{errors.dateOfBirth}</p>}
              <p className="text-sm text-slate-500 mt-1">You must be at least 18 years old</p>
            </div>

            <div className="border-t border-slate-200 pt-6 mt-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center space-x-2">
                <Shield className="w-5 h-5" />
                <span>Create Your Account Password</span>
              </h3>
              <p className="text-sm text-slate-600 mb-4">
                This password will be used to access your client portal and view your investments
              </p>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Password *
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className={`w-full px-4 py-3 border-2 ${errors.password ? 'border-red-300' : 'border-slate-300'} rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent`}
                  placeholder="At least 8 characters"
                />
                {errors.password && <p className="text-sm text-red-600 mt-1">{errors.password}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Confirm Password *
                </label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className={`w-full px-4 py-3 border-2 ${errors.confirmPassword ? 'border-red-300' : 'border-slate-300'} rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent`}
                  placeholder="Re-enter your password"
                />
                {errors.confirmPassword && <p className="text-sm text-red-600 mt-1">{errors.confirmPassword}</p>}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => onNavigate('preipo-purchase', { company: { name: investmentData.company, price_per_share: investmentData.pricePerShare } })}
              className="flex-1 px-8 py-4 bg-white text-slate-900 border-2 border-slate-300 rounded-lg font-semibold hover:border-slate-900 transition-all"
            >
              Back
            </button>
            <button
              onClick={handleContinue}
              className="flex-1 px-8 py-4 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-all flex items-center justify-center space-x-2"
            >
              <span>Continue</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
