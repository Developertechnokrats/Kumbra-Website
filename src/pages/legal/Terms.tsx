import { FileText } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';

export default function Terms() {
  const { t, language } = useTranslation();

  return (
    <div className="min-h-screen pt-20 bg-white">
      <section className="py-16 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4 mb-4">
            <FileText className="w-12 h-12" />
            <h1 className="text-4xl md:text-5xl font-bold">{t('legal.termsTitle')}</h1>
          </div>
          <p className="text-slate-300">{t('legal.lastUpdated')}: October 4, 2025</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-slate prose-lg">
          {language === 'en' ? (
            <>
              <h2>Agreement to Terms</h2>
              <p>
                By accessing or using the services provided by Kumbra Capital Ltd. ("Company", "we", "our", or "us"), you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not access our services.
              </p>

              <h2>Use of Services</h2>
              <h3>Eligibility</h3>
              <p>
                Our services are intended for use by qualified investors who meet specific financial and experience criteria. By using our services, you represent and warrant that:
              </p>
              <ul>
                <li>You are at least 18 years of age</li>
                <li>You have the legal capacity to enter into binding contracts</li>
                <li>You meet the eligibility requirements for the investment services you seek</li>
                <li>All information you provide is accurate, current, and complete</li>
              </ul>

              <h3>Account Registration</h3>
              <p>
                To access certain services, you may be required to register for an account. You agree to:
              </p>
              <ul>
                <li>Provide accurate and complete registration information</li>
                <li>Maintain the security of your account credentials</li>
                <li>Promptly update your information to keep it accurate and current</li>
                <li>Notify us immediately of any unauthorized use of your account</li>
              </ul>

              <h2>Investment Services</h2>
              <h3>Advisory Relationship</h3>
              <p>
                Kumbra Capital Ltd. provides investment advisory services. Our relationship with you is based on trust and transparency. We will:
              </p>
              <ul>
                <li>Act in your best interests when providing investment advice</li>
                <li>Provide information about investment opportunities we believe are suitable for you</li>
                <li>Disclose any conflicts of interest</li>
                <li>Maintain confidentiality of your information</li>
              </ul>

              <h3>No Guarantee of Returns</h3>
              <p>
                All investments carry risk. We do not guarantee any specific investment returns or outcomes. Past performance is not indicative of future results.
              </p>

              <h2>Intellectual Property</h2>
              <p>
                The content, design, graphics, and other materials on our website are protected by intellectual property rights and are owned by or licensed to Kumbra Capital Ltd. You may not reproduce, distribute, or create derivative works without our express written permission.
              </p>

              <h2>Prohibited Activities</h2>
              <p>You agree not to:</p>
              <ul>
                <li>Use our services for any unlawful purpose</li>
                <li>Attempt to gain unauthorized access to our systems or networks</li>
                <li>Interfere with or disrupt the operation of our services</li>
                <li>Impersonate any person or entity</li>
                <li>Collect or harvest information about other users</li>
                <li>Use automated systems to access our services without permission</li>
              </ul>

              <h2>Fees and Payment</h2>
              <p>
                Our fee structure will be disclosed to you before you engage our services. Fees may include:
              </p>
              <ul>
                <li>Advisory fees based on assets under management</li>
                <li>Transaction fees for specific investment services</li>
                <li>Performance-based fees where applicable and permitted by law</li>
              </ul>
              <p>All fees are subject to applicable taxes.</p>

              <h2>Termination</h2>
              <p>
                Either party may terminate the advisory relationship at any time with written notice. Upon termination:
              </p>
              <ul>
                <li>You remain responsible for any fees incurred prior to termination</li>
                <li>We will return any documentation and property belonging to you</li>
                <li>Confidentiality obligations continue after termination</li>
              </ul>

              <h2>Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by law, Kumbra Capital Ltd. shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our services.
              </p>

              <h2>Indemnification</h2>
              <p>
                You agree to indemnify and hold harmless Kumbra Capital Ltd. from any claims, damages, losses, or expenses arising from your breach of these Terms or your use of our services.
              </p>

              <h2>Governing Law</h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of England and Wales. Any disputes shall be subject to the exclusive jurisdiction of the courts of England and Wales.
              </p>

              <h2>Changes to Terms</h2>
              <p>
                We reserve the right to modify these Terms at any time. We will notify you of material changes by posting the updated Terms on our website and updating the "Last Updated" date.
              </p>

              <h2>Contact Information</h2>
              <p>For questions about these Terms, please contact us at:</p>
              <p>
                <strong>Kumbra Capital Ltd.</strong><br />
                124 City Road, London EC1V 2NX, United Kingdom<br />
                Email: legal@kumbracapital.com<br />
                Phone: +44 (0)20 3051 0700
              </p>
            </>
          ) : (
            <>
              <h2>Zustimmung zu den Bedingungen</h2>
              <p>
                Durch den Zugriff auf oder die Nutzung der von Kumbra Capital Ltd. ("Unternehmen", "wir", "unser" oder "uns") bereitgestellten Dienste erklären Sie sich damit einverstanden, an diese Nutzungsbedingungen gebunden zu sein. Wenn Sie mit einem Teil dieser Bedingungen nicht einverstanden sind, dürfen Sie nicht auf unsere Dienste zugreifen.
              </p>

              <h2>Nutzung der Dienste</h2>
              <h3>Berechtigung</h3>
              <p>
                Unsere Dienste sind für die Nutzung durch qualifizierte Anleger bestimmt, die bestimmte finanzielle und Erfahrungskriterien erfüllen. Durch die Nutzung unserer Dienste versichern und gewährleisten Sie, dass:
              </p>
              <ul>
                <li>Sie mindestens 18 Jahre alt sind</li>
                <li>Sie die rechtliche Fähigkeit haben, verbindliche Verträge abzuschließen</li>
                <li>Sie die Zulassungsvoraussetzungen für die von Ihnen gewünschten Investmentdienstleistungen erfüllen</li>
                <li>Alle von Ihnen bereitgestellten Informationen genau, aktuell und vollständig sind</li>
              </ul>

              <h3>Kontoregistrierung</h3>
              <p>
                Um auf bestimmte Dienste zugreifen zu können, müssen Sie möglicherweise ein Konto registrieren. Sie verpflichten sich:
              </p>
              <ul>
                <li>Genaue und vollständige Registrierungsinformationen bereitzustellen</li>
                <li>Die Sicherheit Ihrer Kontoanmeldeinformationen aufrechtzuerhalten</li>
                <li>Ihre Informationen umgehend zu aktualisieren, um sie genau und aktuell zu halten</li>
                <li>Uns unverzüglich über eine unbefugte Nutzung Ihres Kontos zu informieren</li>
              </ul>

              <h2>Investmentdienstleistungen</h2>
              <h3>Beratungsbeziehung</h3>
              <p>
                Kumbra Capital Ltd. bietet Anlageberatungsdienste an. Unsere Beziehung zu Ihnen basiert auf Vertrauen und Transparenz. Wir werden:
              </p>
              <ul>
                <li>In Ihrem besten Interesse handeln, wenn wir Anlageberatung anbieten</li>
                <li>Informationen über Anlagemöglichkeiten bereitstellen, die wir für Sie für geeignet halten</li>
                <li>Interessenkonflikte offenlegen</li>
                <li>Die Vertraulichkeit Ihrer Informationen wahren</li>
              </ul>

              <h3>Keine Garantie für Renditen</h3>
              <p>
                Alle Investitionen sind mit Risiken verbunden. Wir garantieren keine spezifischen Anlagerenditen oder -ergebnisse. Die Wertentwicklung in der Vergangenheit ist kein Hinweis auf zukünftige Ergebnisse.
              </p>

              <h2>Geistiges Eigentum</h2>
              <p>
                Der Inhalt, das Design, die Grafiken und andere Materialien auf unserer Website sind durch Rechte an geistigem Eigentum geschützt und sind Eigentum von oder lizenziert an Kumbra Capital Ltd. Sie dürfen ohne unsere ausdrückliche schriftliche Genehmigung keine Reproduktionen, Verteilungen oder abgeleitete Werke erstellen.
              </p>

              <h2>Verbotene Aktivitäten</h2>
              <p>Sie verpflichten sich, nicht:</p>
              <ul>
                <li>Unsere Dienste für rechtswidrige Zwecke zu nutzen</li>
                <li>Zu versuchen, unbefugten Zugriff auf unsere Systeme oder Netzwerke zu erlangen</li>
                <li>Den Betrieb unserer Dienste zu stören oder zu unterbrechen</li>
                <li>Sich als eine andere Person oder Organisation auszugeben</li>
                <li>Informationen über andere Benutzer zu sammeln oder zu ernten</li>
                <li>Automatisierte Systeme zu verwenden, um ohne Erlaubnis auf unsere Dienste zuzugreifen</li>
              </ul>

              <h2>Gebühren und Zahlung</h2>
              <p>
                Unsere Gebührenstruktur wird Ihnen offengelegt, bevor Sie unsere Dienste in Anspruch nehmen. Gebühren können umfassen:
              </p>
              <ul>
                <li>Beratungsgebühren basierend auf dem verwalteten Vermögen</li>
                <li>Transaktionsgebühren für bestimmte Investmentdienstleistungen</li>
                <li>Leistungsbasierte Gebühren, wo anwendbar und gesetzlich zulässig</li>
              </ul>
              <p>Alle Gebühren unterliegen den geltenden Steuern.</p>

              <h2>Kündigung</h2>
              <p>
                Jede Partei kann die Beratungsbeziehung jederzeit mit schriftlicher Mitteilung beenden. Bei Kündigung:
              </p>
              <ul>
                <li>Bleiben Sie für alle vor der Kündigung entstandenen Gebühren verantwortlich</li>
                <li>Werden wir alle Ihnen gehörenden Dokumente und Eigentum zurückgeben</li>
                <li>Bestehen Vertraulichkeitsverpflichtungen nach der Kündigung fort</li>
              </ul>

              <h2>Haftungsbeschränkung</h2>
              <p>
                Im größtmöglichen gesetzlich zulässigen Umfang haftet Kumbra Capital Ltd. nicht für indirekte, zufällige, besondere, Folge- oder Strafschäden, die sich aus Ihrer Nutzung unserer Dienste ergeben.
              </p>

              <h2>Schadloshaltung</h2>
              <p>
                Sie verpflichten sich, Kumbra Capital Ltd. von allen Ansprüchen, Schäden, Verlusten oder Kosten freizustellen, die sich aus Ihrer Verletzung dieser Bedingungen oder Ihrer Nutzung unserer Dienste ergeben.
              </p>

              <h2>Anwendbares Recht</h2>
              <p>
                Diese Bedingungen unterliegen den Gesetzen von England und Wales und sind nach diesen auszulegen. Alle Streitigkeiten unterliegen der ausschließlichen Gerichtsbarkeit der Gerichte von England und Wales.
              </p>

              <h2>Änderungen der Bedingungen</h2>
              <p>
                Wir behalten uns das Recht vor, diese Bedingungen jederzeit zu ändern. Wir werden Sie über wesentliche Änderungen informieren, indem wir die aktualisierten Bedingungen auf unserer Website veröffentlichen und das Datum "Zuletzt aktualisiert" aktualisieren.
              </p>

              <h2>Kontaktinformationen</h2>
              <p>Für Fragen zu diesen Bedingungen kontaktieren Sie uns bitte unter:</p>
              <p>
                <strong>Kumbra Capital Ltd.</strong><br />
                124 City Road, London EC1V 2NX, Vereinigtes Königreich<br />
                E-Mail: legal@kumbracapital.com<br />
                Telefon: +44 (0)20 3051 0700
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
