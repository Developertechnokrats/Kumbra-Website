import { Cookie } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';

export default function Cookies() {
  const { t, language } = useTranslation();

  return (
    <div className="min-h-screen pt-20 bg-white">
      <section className="py-16 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4 mb-4">
            <Cookie className="w-12 h-12" />
            <h1 className="text-4xl md:text-5xl font-bold">{t('legal.cookiesTitle')}</h1>
          </div>
          <p className="text-slate-300">{t('legal.lastUpdated')}: October 4, 2025</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-slate prose-lg">
          {language === 'en' ? (
            <>
              <h2>What Are Cookies</h2>
              <p>
                Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently and provide information to website owners.
              </p>

              <h2>How We Use Cookies</h2>
              <p>
                Kumbra Capital Ltd. uses cookies to enhance your experience on our website, understand how you use our services, and improve our offerings.
              </p>

              <h2>Types of Cookies We Use</h2>

              <h3>Essential Cookies</h3>
              <p>
                These cookies are necessary for the website to function properly. They enable basic functions like page navigation and access to secure areas of the website. The website cannot function properly without these cookies.
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Cookie Name</th>
                    <th>Purpose</th>
                    <th>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>session_id</td>
                    <td>Maintains your session state</td>
                    <td>Session</td>
                  </tr>
                  <tr>
                    <td>security_token</td>
                    <td>Security and authentication</td>
                    <td>Session</td>
                  </tr>
                  <tr>
                    <td>cookie_consent</td>
                    <td>Stores your cookie preferences</td>
                    <td>1 year</td>
                  </tr>
                </tbody>
              </table>

              <h3>Performance Cookies</h3>
              <p>
                These cookies collect information about how visitors use our website, such as which pages are visited most often. This helps us improve how our website works.
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Cookie Name</th>
                    <th>Purpose</th>
                    <th>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>_ga</td>
                    <td>Google Analytics - tracks user behavior</td>
                    <td>2 years</td>
                  </tr>
                  <tr>
                    <td>_gid</td>
                    <td>Google Analytics - distinguishes users</td>
                    <td>24 hours</td>
                  </tr>
                </tbody>
              </table>

              <h3>Functionality Cookies</h3>
              <p>
                These cookies allow the website to remember choices you make and provide enhanced, more personalized features.
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Cookie Name</th>
                    <th>Purpose</th>
                    <th>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>language_pref</td>
                    <td>Remembers your language preference</td>
                    <td>1 year</td>
                  </tr>
                  <tr>
                    <td>display_mode</td>
                    <td>Remembers display preferences</td>
                    <td>1 year</td>
                  </tr>
                </tbody>
              </table>

              <h3>Marketing Cookies</h3>
              <p>
                These cookies track your online activity to help advertisers deliver more relevant advertising or to limit how many times you see an advertisement. These cookies can share that information with other organizations or advertisers.
              </p>

              <h2>Third-Party Cookies</h2>
              <p>
                Some cookies may be set by third-party services that appear on our pages. We do not control these cookies and you should check the third-party websites for more information about these cookies.
              </p>
              <p>Third-party services we use include:</p>
              <ul>
                <li><strong>Google Analytics:</strong> For website analytics and performance monitoring</li>
                <li><strong>LinkedIn Insights:</strong> For understanding professional audience engagement</li>
                <li><strong>YouTube:</strong> For embedded video content</li>
              </ul>

              <h2>Managing Cookies</h2>
              <p>
                You can control and manage cookies in various ways. Please note that removing or blocking cookies can impact your user experience and parts of our website may no longer be fully accessible.
              </p>

              <h3>Browser Settings</h3>
              <p>
                Most browsers allow you to manage cookies through their settings. You can typically:
              </p>
              <ul>
                <li>View what cookies are stored on your device</li>
                <li>Delete all or specific cookies</li>
                <li>Block third-party cookies</li>
                <li>Block all cookies from specific websites</li>
                <li>Delete all cookies when you close your browser</li>
              </ul>

              <h3>Browser-Specific Instructions</h3>
              <ul>
                <li><strong>Chrome:</strong> Settings &gt; Privacy and security &gt; Cookies and other site data</li>
                <li><strong>Firefox:</strong> Settings &gt; Privacy &amp; Security &gt; Cookies and Site Data</li>
                <li><strong>Safari:</strong> Preferences &gt; Privacy &gt; Cookies and website data</li>
                <li><strong>Edge:</strong> Settings &gt; Cookies and site permissions &gt; Cookies and site data</li>
              </ul>

              <h2>Do Not Track Signals</h2>
              <p>
                Some browsers have a "Do Not Track" feature that lets you tell websites you do not want to have your online activities tracked. We currently do not respond to Do Not Track signals.
              </p>

              <h2>Changes to This Cookie Policy</h2>
              <p>
                We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. Please revisit this page regularly to stay informed about our use of cookies.
              </p>

              <h2>Contact Us</h2>
              <p>If you have questions about our use of cookies, please contact us at:</p>
              <p>
                <strong>Kumbra Capital Ltd.</strong><br />
                124 City Road, London EC1V 2NX, United Kingdom<br />
                Email: privacy@kumbracapital.com<br />
                Phone: +44 (0)20 3051 0700
              </p>
            </>
          ) : (
            <>
              <h2>Was sind Cookies</h2>
              <p>
                Cookies sind kleine Textdateien, die auf Ihrem Gerät abgelegt werden, wenn Sie eine Website besuchen. Sie werden häufig verwendet, um Websites effizienter zu machen und Website-Betreibern Informationen bereitzustellen.
              </p>

              <h2>Wie wir Cookies verwenden</h2>
              <p>
                Kumbra Capital Ltd. verwendet Cookies, um Ihre Erfahrung auf unserer Website zu verbessern, zu verstehen, wie Sie unsere Dienste nutzen, und unsere Angebote zu verbessern.
              </p>

              <h2>Arten von Cookies, die wir verwenden</h2>

              <h3>Essenzielle Cookies</h3>
              <p>
                Diese Cookies sind für das ordnungsgemäße Funktionieren der Website erforderlich. Sie ermöglichen grundlegende Funktionen wie Seitennavigation und Zugriff auf sichere Bereiche der Website. Die Website kann ohne diese Cookies nicht ordnungsgemäß funktionieren.
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Cookie-Name</th>
                    <th>Zweck</th>
                    <th>Dauer</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>session_id</td>
                    <td>Verwaltet Ihren Sitzungsstatus</td>
                    <td>Sitzung</td>
                  </tr>
                  <tr>
                    <td>security_token</td>
                    <td>Sicherheit und Authentifizierung</td>
                    <td>Sitzung</td>
                  </tr>
                  <tr>
                    <td>cookie_consent</td>
                    <td>Speichert Ihre Cookie-Präferenzen</td>
                    <td>1 Jahr</td>
                  </tr>
                </tbody>
              </table>

              <h3>Leistungs-Cookies</h3>
              <p>
                Diese Cookies sammeln Informationen darüber, wie Besucher unsere Website nutzen, z. B. welche Seiten am häufigsten besucht werden. Dies hilft uns, die Funktionsweise unserer Website zu verbessern.
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Cookie-Name</th>
                    <th>Zweck</th>
                    <th>Dauer</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>_ga</td>
                    <td>Google Analytics - verfolgt Benutzerverhalten</td>
                    <td>2 Jahre</td>
                  </tr>
                  <tr>
                    <td>_gid</td>
                    <td>Google Analytics - unterscheidet Benutzer</td>
                    <td>24 Stunden</td>
                  </tr>
                </tbody>
              </table>

              <h3>Funktions-Cookies</h3>
              <p>
                Diese Cookies ermöglichen es der Website, sich an Ihre Entscheidungen zu erinnern und erweiterte, personalisiertere Funktionen bereitzustellen.
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Cookie-Name</th>
                    <th>Zweck</th>
                    <th>Dauer</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>language_pref</td>
                    <td>Merkt sich Ihre Sprachpräferenz</td>
                    <td>1 Jahr</td>
                  </tr>
                  <tr>
                    <td>display_mode</td>
                    <td>Merkt sich Anzeigepräferenzen</td>
                    <td>1 Jahr</td>
                  </tr>
                </tbody>
              </table>

              <h3>Marketing-Cookies</h3>
              <p>
                Diese Cookies verfolgen Ihre Online-Aktivitäten, um Werbetreibenden zu helfen, relevantere Werbung zu liefern oder zu begrenzen, wie oft Sie eine Anzeige sehen. Diese Cookies können diese Informationen mit anderen Organisationen oder Werbetreibenden teilen.
              </p>

              <h2>Cookies von Drittanbietern</h2>
              <p>
                Einige Cookies können von Drittanbieterdiensten gesetzt werden, die auf unseren Seiten erscheinen. Wir kontrollieren diese Cookies nicht, und Sie sollten die Websites der Drittanbieter für weitere Informationen über diese Cookies überprüfen.
              </p>
              <p>Drittanbieterdienste, die wir verwenden, umfassen:</p>
              <ul>
                <li><strong>Google Analytics:</strong> Für Website-Analysen und Leistungsüberwachung</li>
                <li><strong>LinkedIn Insights:</strong> Zum Verständnis des professionellen Publikumsengagements</li>
                <li><strong>YouTube:</strong> Für eingebettete Videoinhalte</li>
              </ul>

              <h2>Cookies verwalten</h2>
              <p>
                Sie können Cookies auf verschiedene Weise kontrollieren und verwalten. Bitte beachten Sie, dass das Entfernen oder Blockieren von Cookies Ihre Benutzererfahrung beeinträchtigen kann und Teile unserer Website möglicherweise nicht mehr vollständig zugänglich sind.
              </p>

              <h3>Browser-Einstellungen</h3>
              <p>
                Die meisten Browser ermöglichen es Ihnen, Cookies über ihre Einstellungen zu verwalten. Sie können normalerweise:
              </p>
              <ul>
                <li>Anzeigen, welche Cookies auf Ihrem Gerät gespeichert sind</li>
                <li>Alle oder bestimmte Cookies löschen</li>
                <li>Cookies von Drittanbietern blockieren</li>
                <li>Alle Cookies von bestimmten Websites blockieren</li>
                <li>Alle Cookies löschen, wenn Sie Ihren Browser schließen</li>
              </ul>

              <h3>Browserspezifische Anweisungen</h3>
              <ul>
                <li><strong>Chrome:</strong> Einstellungen &gt; Datenschutz und Sicherheit &gt; Cookies und andere Websitedaten</li>
                <li><strong>Firefox:</strong> Einstellungen &gt; Datenschutz &amp; Sicherheit &gt; Cookies und Website-Daten</li>
                <li><strong>Safari:</strong> Einstellungen &gt; Datenschutz &gt; Cookies und Website-Daten</li>
                <li><strong>Edge:</strong> Einstellungen &gt; Cookies und Websiteberechtigungen &gt; Cookies und Websitedaten</li>
              </ul>

              <h2>Do Not Track-Signale</h2>
              <p>
                Einige Browser verfügen über eine "Do Not Track"-Funktion, mit der Sie Websites mitteilen können, dass Sie nicht möchten, dass Ihre Online-Aktivitäten verfolgt werden. Wir reagieren derzeit nicht auf Do Not Track-Signale.
              </p>

              <h2>Änderungen an dieser Cookie-Richtlinie</h2>
              <p>
                Wir können diese Cookie-Richtlinie von Zeit zu Zeit aktualisieren, um Änderungen in unseren Praktiken oder aus anderen betrieblichen, rechtlichen oder regulatorischen Gründen widerzuspiegeln. Bitte besuchen Sie diese Seite regelmäßig, um über unsere Verwendung von Cookies informiert zu bleiben.
              </p>

              <h2>Kontaktieren Sie uns</h2>
              <p>Wenn Sie Fragen zu unserer Verwendung von Cookies haben, kontaktieren Sie uns bitte unter:</p>
              <p>
                <strong>Kumbra Capital Ltd.</strong><br />
                124 City Road, London EC1V 2NX, Vereinigtes Königreich<br />
                E-Mail: privacy@kumbracapital.com<br />
                Telefon: +44 (0)20 3051 0700
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
