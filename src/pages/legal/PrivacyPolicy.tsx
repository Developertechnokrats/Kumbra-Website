import { Lock, Shield } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-16 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center">
              <Lock className="w-8 h-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">Privacy Policy</h1>
          </div>
          <p className="text-xl text-slate-300">
            How we collect, use, and protect your personal information
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8 rounded-r-lg">
          <div className="flex items-start space-x-3">
            <Shield className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <p className="text-sm text-slate-600 mb-2">
                <strong>Last Updated:</strong> October 2025
              </p>
              <p className="text-slate-700">
                Your privacy is important to us. This policy explains how Kumbra Capital Ltd collects, uses, and protects your personal information in accordance with UK data protection laws including GDPR and the Data Protection Act 2018.
              </p>
            </div>
          </div>
        </div>

        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Introduction</h2>
            <p className="text-slate-700 leading-relaxed">
              Kumbra Capital Ltd ("we", "us", or "our") is committed to protecting and respecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
            </p>
            <p className="text-slate-700 leading-relaxed mt-4">
              We are registered with the Information Commissioner's Office (ICO) and comply with all applicable data protection legislation. As a regulated financial services firm, we are also subject to additional requirements under FCA regulations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Information We Collect</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              We collect information that you provide directly to us and information that is automatically collected when you use our services:
            </p>

            <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-3">Personal Information</h3>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Name, address, date of birth, and contact details</li>
              <li>National Insurance number or tax identification</li>
              <li>Identity verification documents (passport, driver's license)</li>
              <li>Employment details and source of wealth information</li>
            </ul>

            <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-3">Financial Information</h3>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Bank account details and payment information</li>
              <li>Investment portfolio details and transaction history</li>
              <li>Financial circumstances and investment objectives</li>
              <li>Risk profile and investment experience</li>
            </ul>

            <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-3">Technical Data</h3>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>IP address, browser type, and operating system</li>
              <li>Pages visited, time spent on pages, and navigation paths</li>
              <li>Device information and unique identifiers</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">3. How We Use Your Information</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              We use the information we collect for the following purposes:
            </p>

            <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-3">Service Provision</h3>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>To provide, maintain, and improve our investment services</li>
              <li>To process transactions and manage your account</li>
              <li>To conduct identity verification and anti-money laundering checks</li>
              <li>To assess your suitability for investment products</li>
            </ul>

            <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-3">Communication</h3>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>To respond to your inquiries and provide customer support</li>
              <li>To send you service updates and important notices</li>
              <li>To provide investment performance reports and statements</li>
              <li>With your consent, to send marketing communications about our services</li>
            </ul>

            <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-3">Compliance and Legal</h3>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>To comply with regulatory requirements and legal obligations</li>
              <li>To detect, prevent, and address fraud and security issues</li>
              <li>To maintain records as required by FCA regulations</li>
              <li>To cooperate with law enforcement and regulatory authorities</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Legal Basis for Processing</h2>
            <p className="text-slate-700 leading-relaxed">
              Under GDPR, we process your personal data based on the following legal grounds:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-slate-700">
              <li><strong>Contract Performance:</strong> Processing necessary to fulfill our contract with you for investment services</li>
              <li><strong>Legal Obligation:</strong> Processing required to comply with FCA regulations, anti-money laundering laws, and tax reporting</li>
              <li><strong>Legitimate Interests:</strong> Processing necessary for our legitimate business interests, such as fraud prevention and business analytics</li>
              <li><strong>Consent:</strong> Where you have given explicit consent for specific processing activities, such as marketing communications</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">5. How We Share Your Information</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              We may share your personal information with the following categories of recipients:
            </p>

            <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-3">Service Providers</h3>
            <p className="text-slate-700 leading-relaxed">
              We work with trusted third-party service providers who assist us in operating our business, including:
            </p>
            <ul className="list-disc pl-6 mt-3 space-y-2 text-slate-700">
              <li>Payment processors and banking partners</li>
              <li>Identity verification and KYC service providers</li>
              <li>IT infrastructure and security providers</li>
              <li>Professional advisors (legal, accounting, audit)</li>
            </ul>

            <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-3">Regulatory and Legal</h3>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Financial Conduct Authority (FCA) and other regulatory bodies</li>
              <li>Law enforcement agencies when legally required</li>
              <li>Tax authorities (HMRC) for reporting purposes</li>
              <li>Courts and legal authorities in response to legal process</li>
            </ul>

            <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-3">Business Transfers</h3>
            <p className="text-slate-700 leading-relaxed">
              In the event of a merger, acquisition, or sale of assets, your information may be transferred to the acquiring entity, subject to appropriate safeguards.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Data Security</h2>
            <p className="text-slate-700 leading-relaxed">
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-slate-700">
              <li>Encryption of data in transit and at rest</li>
              <li>Secure access controls and authentication mechanisms</li>
              <li>Regular security assessments and penetration testing</li>
              <li>Employee training on data protection and confidentiality</li>
              <li>Incident response procedures for data breaches</li>
            </ul>
            <p className="text-slate-700 leading-relaxed mt-4">
              While we strive to protect your personal information, no method of transmission over the internet or electronic storage is 100% secure. We cannot guarantee absolute security but will notify you promptly of any data breach as required by law.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Data Retention</h2>
            <p className="text-slate-700 leading-relaxed">
              We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy and to comply with our legal and regulatory obligations.
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-slate-700">
              <li>Client records: Retained for at least 6 years after the end of the client relationship (FCA requirement)</li>
              <li>Transaction records: Retained for at least 5 years (MiFID II requirement)</li>
              <li>KYC documentation: Retained for at least 5 years after the end of the relationship</li>
              <li>Marketing data: Retained until you withdraw consent or request deletion</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Your Rights</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              Under UK data protection laws, you have the following rights regarding your personal information:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li><strong>Right of Access:</strong> Request a copy of the personal data we hold about you</li>
              <li><strong>Right to Rectification:</strong> Request correction of inaccurate or incomplete data</li>
              <li><strong>Right to Erasure:</strong> Request deletion of your data in certain circumstances</li>
              <li><strong>Right to Restriction:</strong> Request that we limit how we use your data</li>
              <li><strong>Right to Data Portability:</strong> Receive your data in a structured, machine-readable format</li>
              <li><strong>Right to Object:</strong> Object to processing based on legitimate interests or direct marketing</li>
              <li><strong>Right to Withdraw Consent:</strong> Withdraw consent for processing where consent was the legal basis</li>
            </ul>
            <p className="text-slate-700 leading-relaxed mt-4">
              To exercise any of these rights, please contact us using the details provided below. Please note that certain rights may be limited by regulatory requirements that mandate data retention.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">9. International Transfers</h2>
            <p className="text-slate-700 leading-relaxed">
              Your personal information may be transferred to and processed in countries outside the UK and European Economic Area (EEA). Where we transfer data internationally, we ensure appropriate safeguards are in place, including:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-slate-700">
              <li>Standard Contractual Clauses approved by the UK ICO</li>
              <li>Adequacy decisions recognizing equivalent data protection</li>
              <li>Binding Corporate Rules for intra-group transfers</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">10. Cookies and Tracking Technologies</h2>
            <p className="text-slate-700 leading-relaxed">
              We use cookies and similar tracking technologies to enhance your experience on our website. For detailed information about our use of cookies, please see our Cookie Policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">11. Third-Party Links</h2>
            <p className="text-slate-700 leading-relaxed">
              Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites and encourage you to review their privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">12. Changes to This Policy</h2>
            <p className="text-slate-700 leading-relaxed">
              We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of any material changes by posting the new policy on our website and, where appropriate, by email.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">13. Contact Us</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              If you have any questions about this Privacy Policy or wish to exercise your data protection rights, please contact us:
            </p>
            <div className="bg-slate-50 p-6 rounded-lg">
              <p className="text-slate-700"><strong>Data Protection Officer</strong></p>
              <p className="text-slate-700 mt-2">Kumbra Capital Ltd</p>
              <p className="text-slate-700">124 City Road</p>
              <p className="text-slate-700">London EC1V 2NX</p>
              <p className="text-slate-700">United Kingdom</p>
              <p className="text-slate-700 mt-4">
                Email: <a href="mailto:privacy@kumbracapital.com" className="text-blue-600 hover:underline">privacy@kumbracapital.com</a>
              </p>
              <p className="text-slate-700">
                Phone: <a href="tel:+442030510700" className="text-blue-600 hover:underline">+44 (0)20 3051 0700</a>
              </p>
            </div>
            <p className="text-slate-700 leading-relaxed mt-6">
              You also have the right to lodge a complaint with the Information Commissioner's Office (ICO), the UK supervisory authority for data protection issues. Visit{' '}
              <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                www.ico.org.uk
              </a>{' '}
              for more information.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
