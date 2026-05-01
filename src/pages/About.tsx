import { Heart, Lightbulb, Award, Users, MapPin } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

export default function About() {
  const { t } = useTranslation();

  const values = [
    {
      icon: Shield,
      title: t('about.integrity'),
      description: t('about.integrityDesc'),
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Award,
      title: t('about.excellence'),
      description: t('about.excellenceDesc'),
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Lightbulb,
      title: t('about.innovation'),
      description: t('about.innovationDesc'),
      color: 'from-orange-500 to-amber-500',
    },
    {
      icon: Heart,
      title: t('about.client'),
      description: t('about.clientDesc'),
      color: 'from-slate-700 to-slate-900',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-24 bg-gradient-to-br from-slate-900 to-slate-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fadeInUp">
            {t('about.title')}
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto animate-fadeInUp animation-delay-200">
            {t('about.subtitle')}
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fadeInLeft">
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/159888/pexels-photo-159888.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Financial District"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
              </div>
            </div>

            <div className="space-y-8 animate-fadeInRight">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                  {t('about.mission')}
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  {t('about.missionText')}
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                  {t('about.vision')}
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  {t('about.visionText')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              {t('about.values')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="group relative overflow-hidden p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${value.color}`}></div>

                <div className={`w-14 h-14 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <value.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              {t('about.offices')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-500 animate-fadeInUp">
              <div className="relative h-64">
                <img
                  src="https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="London Office"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
              </div>
              <div className="p-8 bg-white">
                <div className="flex items-center space-x-2 mb-4">
                  <MapPin className="w-6 h-6 text-blue-600" />
                  <h3 className="text-2xl font-bold text-slate-900">{t('about.london')}</h3>
                </div>
                <p className="text-slate-600">
                  {t('about.londonAddress')}
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-500 animate-fadeInUp animation-delay-200">
              <div className="relative h-64">
                <img
                  src="https://images.pexels.com/photos/2412609/pexels-photo-2412609.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Frankfurt Office"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
              </div>
              <div className="p-8 bg-white">
                <div className="flex items-center space-x-2 mb-4">
                  <MapPin className="w-6 h-6 text-emerald-600" />
                  <h3 className="text-2xl font-bold text-slate-900">{t('about.frankfurt')}</h3>
                </div>
                <p className="text-slate-600">
                  {t('about.frankfurtAddress')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              {t('about.team')}
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              {t('about.teamDesc')}
            </p>
          </div>

          <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Professional Team"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent flex items-end">
              <div className="p-8 text-white">
                <Users className="w-12 h-12 mb-4" />
                <h3 className="text-3xl font-bold mb-2">Expert Advisory Team</h3>
                <p className="text-lg text-slate-200">Dedicated to your financial success</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Shield(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
