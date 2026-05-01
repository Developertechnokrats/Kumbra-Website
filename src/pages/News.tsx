import { Newspaper, TrendingUp, Calendar, ArrowRight, ExternalLink, Rocket, Globe, Building2 } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

interface NewsProps {
  onNavigate: (page: string) => void;
}

export default function News({ onNavigate }: NewsProps) {
  const { t } = useTranslation();

  const featuredArticle = {
    title: 'SpaceX IPO 2026: What Investors Need to Know About the Most Anticipated Public Offering',
    category: 'Pre-IPO Analysis',
    date: '2025-12-15',
    author: 'Kumbra Capital Research',
    excerpt: 'Elon Musk has confirmed SpaceX is planning to go public in 2026, marking what could become the largest technology IPO in history. Our comprehensive analysis examines valuation projections, market implications, and strategic positioning for pre-IPO investors.',
    content: `SpaceX, the aerospace manufacturer and space transportation company founded by Elon Musk, has officially announced plans to pursue an Initial Public Offering in 2026. This highly anticipated move has sent ripples through global investment markets, with analysts projecting a potential valuation exceeding $200 billion.

The decision to go public comes after years of speculation and follows SpaceX's remarkable growth trajectory. The company has revolutionised the space industry through its reusable rocket technology, securing major contracts with NASA and commercial satellite operators worldwide.

Key factors driving the IPO decision include:
- Starlink's rapid subscriber growth exceeding 4 million users globally
- Continued success of the Falcon 9 programme with over 300 successful launches
- Advancing development of Starship, the next-generation heavy-lift launch vehicle
- Strategic positioning for the emerging space economy

For pre-IPO investors, this represents a potentially transformative opportunity. Early positioning in companies like SpaceX before public listing has historically generated substantial returns, though such investments carry elevated risk profiles.

At Kumbra Capital, our Pre-IPO investment team is actively monitoring SpaceX developments and evaluating allocation strategies for qualified investors. Contact your advisor to discuss eligibility and portfolio positioning ahead of this landmark public offering.`,
    image: 'https://images.pexels.com/photos/586030/pexels-photo-586030.jpeg?auto=compress&cs=tinysrgb&w=1200',
  };

  const newsItems = [
    {
      title: 'Stripe IPO Timeline: Fintech Giant Prepares for 2025 Market Debut',
      category: 'Pre-IPO',
      date: '2025-12-10',
      excerpt: 'Payment processing leader Stripe advances IPO preparations with projected valuation of $65 billion, presenting significant opportunities for early-stage investors seeking fintech exposure.',
      image: 'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Global Markets Rally on Positive Economic Data',
      category: 'Market Update',
      date: '2025-12-08',
      excerpt: 'Major indices surge as manufacturing data exceeds expectations, with the FTSE 100 reaching new highs amid strong corporate earnings season and improved economic outlook.',
      image: 'https://images.pexels.com/photos/534216/pexels-photo-534216.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Databricks Eyes $50 Billion Valuation in Anticipated 2025 IPO',
      category: 'Pre-IPO',
      date: '2025-12-05',
      excerpt: 'Data analytics powerhouse Databricks positions for public offering as enterprise AI demand accelerates. Our analysis examines growth metrics and investment implications.',
      image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Fixed Income Outlook: Central Banks Signal Policy Shift',
      category: 'Fixed Income',
      date: '2025-12-01',
      excerpt: 'Bond markets respond positively to indications that interest rate cuts may continue into 2026, presenting attractive entry points for fixed income allocation strategies.',
      image: 'https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'ESG Integration Drives Superior Risk-Adjusted Returns',
      category: 'Managed Funds',
      date: '2025-11-28',
      excerpt: 'Our sustainable investment strategies continue to deliver consistent outperformance while meeting growing institutional demand for responsible investing frameworks.',
      image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Canva Confidentially Files for IPO: Creative Software Unicorn Goes Public',
      category: 'Pre-IPO',
      date: '2025-11-25',
      excerpt: 'Australian design platform Canva has confidentially filed for US IPO, with analysts expecting a valuation exceeding $40 billion as the company expands enterprise offerings.',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  const categories = ['All', 'Market Update', 'Pre-IPO', 'Fixed Income', 'Equities', 'Managed Funds'];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Newspaper className="h-10 w-10 text-slate-900" />
              <h1 className="text-5xl font-bold text-slate-900">{t('news.title')}</h1>
            </div>
            <p className="text-xl text-slate-600 leading-relaxed max-w-4xl">
              {t('news.subtitle')}
            </p>
          </div>

          <div className="mb-12 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl overflow-hidden shadow-2xl">
            <div className="grid lg:grid-cols-2">
              <div className="relative h-64 lg:h-auto">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-transparent lg:hidden"></div>
              </div>
              <div className="p-8 lg:p-12 text-white">
                <div className="flex items-center gap-3 mb-4">
                  <Rocket className="h-5 w-5 text-blue-400" />
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-semibold rounded-full">
                    {featuredArticle.category}
                  </span>
                  <span className="text-slate-400 text-sm">
                    {new Date(featuredArticle.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold mb-4 leading-tight">
                  {featuredArticle.title}
                </h2>
                <p className="text-slate-300 mb-6 leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">{t('news.by')} {featuredArticle.author}</span>
                  <button className="flex items-center gap-2 px-6 py-3 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-colors">
                    {t('news.readFullAnalysis')}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  className="px-6 py-2 bg-white border-2 border-slate-200 rounded-lg font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-900 transition-all"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {newsItems.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-slate-900 text-white text-xs font-semibold rounded-full">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(item.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 mb-4 leading-relaxed">{item.excerpt}</p>
                  <button className="flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all">
                    {t('news.readMore')}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-12 rounded-2xl text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <TrendingUp className="h-8 w-8" />
                  <h2 className="text-3xl font-bold">{t('news.newsletterTitle')}</h2>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  {t('news.newsletterDesc')}
                </p>
              </div>
              <div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    placeholder={t('news.emailPlaceholder')}
                    className="flex-1 px-6 py-4 rounded-lg text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors whitespace-nowrap">
                    {t('news.subscribe')}
                  </button>
                </div>
                <p className="text-sm text-slate-400 mt-3">
                  {t('news.privacyNote')}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">{t('news.featuredResearch')}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-8 rounded-xl border border-blue-100 hover:shadow-md transition-shadow cursor-pointer group">
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {t('news.q4Outlook')}
                </h3>
                <p className="text-slate-600 mb-4">
                  {t('news.q4OutlookDesc')}
                </p>
                <button className="flex items-center gap-2 text-blue-600 font-semibold">
                  <ExternalLink className="h-4 w-4" />
                  {t('news.downloadReport')}
                </button>
              </div>
              <div className="bg-emerald-50 p-8 rounded-xl border border-emerald-100 hover:shadow-md transition-shadow cursor-pointer group">
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">
                  {t('news.preipoGuide')}
                </h3>
                <p className="text-slate-600 mb-4">
                  {t('news.preipoGuideDesc')}
                </p>
                <button className="flex items-center gap-2 text-emerald-600 font-semibold">
                  <ExternalLink className="h-4 w-4" />
                  {t('news.downloadGuide')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
