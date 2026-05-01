import { Shield, AlertTriangle } from 'lucide-react';

export default function Disclaimer() {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-16 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center">
              <Shield className="w-8 h-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">Risk Disclaimer</h1>
          </div>
          <p className="text-xl text-slate-300">
            Important information regarding investment risks and disclaimers
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-amber-50 border-l-4 border-amber-500 p-6 mb-8 rounded-r-lg">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Important Notice</h3>
              <p className="text-slate-700">
                Please read this disclaimer carefully before using our services or making any investment decisions.
              </p>
            </div>
          </div>
        </div>

        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Investment Risk Warning</h2>
            <p className="text-slate-700 leading-relaxed">
              Investment in financial instruments carries significant risks. The value of investments and the income from them can go down as well as up, and investors may not get back the amount originally invested. Past performance is not a reliable indicator of future results.
            </p>
            <p className="text-slate-700 leading-relaxed mt-4">
              Pre-IPO investments, private equity, and other alternative investments involve substantial risk including illiquidity, lack of diversification, and loss of principal. These investments are suitable only for sophisticated investors who understand and can bear such risks.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">No Investment Advice</h2>
            <p className="text-slate-700 leading-relaxed">
              The information provided on this website and through our services is for informational purposes only and does not constitute investment advice, financial advice, trading advice, or any other sort of advice. You should not treat any of the website's content as such.
            </p>
            <p className="text-slate-700 leading-relaxed mt-4">
              Kumbra Capital Ltd does not recommend that any particular investment or strategy is suitable for any specific person. We strongly recommend that you seek independent financial advice before making any investment decisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Performance Disclaimers</h2>
            <p className="text-slate-700 leading-relaxed">
              Any references to past performance, historical returns, future projections, or estimates are provided for illustrative purposes only and should not be construed as indicative of future performance. Actual results may differ materially from those presented.
            </p>
            <p className="text-slate-700 leading-relaxed mt-4">
              Projected or estimated returns are hypothetical in nature and may not reflect actual future performance. These projections are based on assumptions that may not prove accurate and involve significant elements of subjective judgment.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Market Risks</h2>
            <p className="text-slate-700 leading-relaxed">
              Financial markets are subject to significant volatility and can be affected by various factors including economic conditions, political events, regulatory changes, and market sentiment. These factors can result in rapid and substantial changes in investment values.
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-slate-700">
              <li>Market risk: The risk that investment values will fluctuate due to market conditions</li>
              <li>Liquidity risk: The risk that you may not be able to sell investments when desired</li>
              <li>Currency risk: The risk arising from changes in foreign exchange rates</li>
              <li>Credit risk: The risk that borrowers or counterparties may default on obligations</li>
              <li>Regulatory risk: The risk arising from changes in laws and regulations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Accuracy of Information</h2>
            <p className="text-slate-700 leading-relaxed">
              While we make reasonable efforts to ensure the accuracy and completeness of information provided, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the information.
            </p>
            <p className="text-slate-700 leading-relaxed mt-4">
              Information on this website may contain technical inaccuracies or typographical errors and may be changed or updated without notice. We reserve the right to modify or discontinue any aspect of our services without prior notice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Third-Party Information</h2>
            <p className="text-slate-700 leading-relaxed">
              Our website and communications may contain information obtained from third-party sources which we believe to be reliable. However, we have not independently verified such information and make no representation or warranty as to its accuracy or completeness.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Limitation of Liability</h2>
            <p className="text-slate-700 leading-relaxed">
              To the fullest extent permitted by law, Kumbra Capital Ltd and its directors, officers, employees, and agents shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising out of your use of our services or reliance on information provided.
            </p>
            <p className="text-slate-700 leading-relaxed mt-4">
              This includes but is not limited to damages for loss of profits, revenue, data, or other intangible losses, even if we have been advised of the possibility of such damages.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Professional Advice Required</h2>
            <p className="text-slate-700 leading-relaxed">
              Given the complexity and risks associated with investment decisions, we strongly recommend that you:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-slate-700">
              <li>Consult with qualified independent financial advisors</li>
              <li>Consider your individual financial circumstances and investment objectives</li>
              <li>Understand the specific risks associated with each investment product</li>
              <li>Seek tax advice from qualified professionals regarding tax implications</li>
              <li>Ensure you fully understand the terms and conditions before investing</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Regulatory Status</h2>
            <p className="text-slate-700 leading-relaxed">
              Kumbra Capital Ltd is registered in England and Wales (Company Number: 08257360) and is authorized and regulated by the Financial Conduct Authority (FCA). Our regulatory permissions and the activities we are authorized to conduct can be verified on the FCA Register.
            </p>
            <p className="text-slate-700 leading-relaxed mt-4">
              This disclaimer does not affect your statutory rights or our regulatory obligations under applicable financial services regulations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Jurisdiction</h2>
            <p className="text-slate-700 leading-relaxed">
              This disclaimer is governed by the laws of England and Wales. Our services may not be available in all jurisdictions, and information on this website is not directed at residents of countries where its distribution or use would be contrary to local law or regulation.
            </p>
          </section>

          <div className="bg-slate-50 p-6 rounded-lg mt-8">
            <p className="text-sm text-slate-600">
              <strong>Last Updated:</strong> October 2025
            </p>
            <p className="text-sm text-slate-600 mt-2">
              For questions regarding this disclaimer, please contact us at{' '}
              <a href="mailto:info@kumbracapital.com" className="text-blue-600 hover:underline">
                info@kumbracapital.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
