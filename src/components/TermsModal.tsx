import React from 'react';
import { X } from 'lucide-react';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity bg-gray-900 bg-opacity-75" onClick={onClose}></div>

        <div className="inline-block w-full max-w-4xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900">Terms and Conditions</h3>
            <button
              onClick={onClose}
              className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="px-6 py-6 max-h-[70vh] overflow-y-auto">
            <div className="prose prose-sm max-w-none">
              <h4 className="text-lg font-semibold text-gray-900 mt-0">1. Agreement to Terms</h4>
              <p className="text-gray-700">
                By submitting this account application, you agree to be bound by these Terms and Conditions
                and all applicable laws and regulations. If you do not agree with any of these terms, you are
                prohibited from using or accessing our services.
              </p>

              <h4 className="text-lg font-semibold text-gray-900 mt-6">2. Account Opening</h4>
              <p className="text-gray-700">
                To open an account with us, you must:
              </p>
              <ul className="text-gray-700 list-disc pl-6">
                <li>Be at least 18 years of age</li>
                <li>Provide accurate and complete information</li>
                <li>Not be a citizen or resident of the United States</li>
                <li>Complete all required KYC (Know Your Customer) verification</li>
                <li>Accept our risk disclosure statements</li>
              </ul>

              <h4 className="text-lg font-semibold text-gray-900 mt-6">3. Investment Risks</h4>
              <p className="text-gray-700">
                You acknowledge that:
              </p>
              <ul className="text-gray-700 list-disc pl-6">
                <li>All investments carry risk and you may lose some or all of your invested capital</li>
                <li>Past performance is not indicative of future results</li>
                <li>We do not guarantee any specific investment returns</li>
                <li>You should only invest money you can afford to lose</li>
                <li>You have assessed your own risk tolerance and investment objectives</li>
              </ul>

              <h4 className="text-lg font-semibold text-gray-900 mt-6">4. KYC and Anti-Money Laundering</h4>
              <p className="text-gray-700">
                We are required by law to verify your identity. You agree to:
              </p>
              <ul className="text-gray-700 list-disc pl-6">
                <li>Provide valid identification documents</li>
                <li>Provide proof of address dated within the last 3 months</li>
                <li>Answer questions about the source of your funds</li>
                <li>Update your information if it changes</li>
                <li>Allow us to verify your information with third-party services</li>
              </ul>

              <h4 className="text-lg font-semibold text-gray-900 mt-6">5. Data Protection and Privacy</h4>
              <p className="text-gray-700">
                Your personal data will be processed in accordance with UK GDPR and our Privacy Policy.
                We will use your information to:
              </p>
              <ul className="text-gray-700 list-disc pl-6">
                <li>Verify your identity and comply with legal requirements</li>
                <li>Provide you with investment services</li>
                <li>Communicate with you about your account</li>
                <li>Send you important updates and notifications</li>
              </ul>

              <h4 className="text-lg font-semibold text-gray-900 mt-6">6. Account Security</h4>
              <p className="text-gray-700">
                You are responsible for:
              </p>
              <ul className="text-gray-700 list-disc pl-6">
                <li>Maintaining the confidentiality of your account password</li>
                <li>All activities that occur under your account</li>
                <li>Notifying us immediately of any unauthorized use</li>
                <li>Using a strong, unique password</li>
              </ul>

              <h4 className="text-lg font-semibold text-gray-900 mt-6">7. Fees and Charges</h4>
              <p className="text-gray-700">
                You acknowledge that our services may be subject to fees including but not limited to:
              </p>
              <ul className="text-gray-700 list-disc pl-6">
                <li>Account management fees</li>
                <li>Transaction fees</li>
                <li>Currency conversion fees</li>
                <li>Withdrawal fees</li>
              </ul>
              <p className="text-gray-700">
                Current fee schedules are available upon request and may be updated from time to time.
              </p>

              <h4 className="text-lg font-semibold text-gray-900 mt-6">8. Banking Information</h4>
              <p className="text-gray-700">
                You agree that:
              </p>
              <ul className="text-gray-700 list-disc pl-6">
                <li>Bank account names must match the names on your identification documents</li>
                <li>We may require additional verification for bank account changes</li>
                <li>Withdrawals will only be made to accounts in your name</li>
                <li>You are responsible for ensuring banking details are accurate</li>
              </ul>

              <h4 className="text-lg font-semibold text-gray-900 mt-6">9. Jurisdiction and Regulatory Compliance</h4>
              <p className="text-gray-700">
                Our services are provided from the United Kingdom and are subject to UK financial
                regulations. US citizens and residents are not permitted to use our services due to
                regulatory restrictions.
              </p>

              <h4 className="text-lg font-semibold text-gray-900 mt-6">10. Amendments</h4>
              <p className="text-gray-700">
                We reserve the right to update these terms at any time. We will notify you of any
                material changes via email or through your client portal. Continued use of our services
                after such changes constitutes acceptance of the new terms.
              </p>

              <h4 className="text-lg font-semibold text-gray-900 mt-6">11. Termination</h4>
              <p className="text-gray-700">
                We reserve the right to refuse service or terminate accounts at our discretion,
                particularly in cases of:
              </p>
              <ul className="text-gray-700 list-disc pl-6">
                <li>Providing false or misleading information</li>
                <li>Violation of these terms</li>
                <li>Suspicious or illegal activity</li>
                <li>Failure to complete required verification</li>
              </ul>

              <h4 className="text-lg font-semibold text-gray-900 mt-6">12. Dispute Resolution</h4>
              <p className="text-gray-700">
                Any disputes arising from these terms shall be governed by the laws of England and Wales
                and subject to the exclusive jurisdiction of the courts of England and Wales.
              </p>

              <h4 className="text-lg font-semibold text-gray-900 mt-6">13. Contact Information</h4>
              <p className="text-gray-700">
                If you have any questions about these Terms and Conditions, please contact us through
                your client portal or via email.
              </p>

              <div className="mt-8 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                <p className="text-sm text-gray-600">
                  <strong>Last Updated:</strong> December 2024
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  By clicking "I Accept" and signing this application, you acknowledge that you have read,
                  understood, and agree to be bound by these Terms and Conditions.
                </p>
              </div>
            </div>
          </div>

          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <button
              onClick={onClose}
              className="w-full px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
