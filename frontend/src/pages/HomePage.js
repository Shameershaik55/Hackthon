import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <main className="relative">
      {/* Hero Section */}
      <section className="container mx-auto px-6 pt-12 pb-24 flex flex-col lg:flex-row items-center gap-16 relative">
        {/* Left Content */}
        <div className="flex-1 max-w-2xl text-center lg:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            AI-Powered Public Health
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl font-black leading-[1.1] text-slate-900 dark:text-slate-100 mb-8 tracking-tight">
            Your AI Health <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-500">Guardian.</span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed font-medium">
            Experience the next generation of public health support. Get instant, accurate medical guidance tailored to
            your local environment with our fluid AI interface.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Link
              to="/chat"
              className="w-full sm:w-auto px-10 py-5 bg-primary text-white rounded-xl font-bold text-lg shadow-xl shadow-primary/30 hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm6-6H6V7h14v1z" />
              </svg>
              Consult HealthAI Now
            </Link>
            <button className="w-full sm:w-auto px-10 py-5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              View Demo
            </button>
          </div>

          {/* Social Proof */}
          <div className="mt-12 flex items-center justify-center lg:justify-start gap-4 text-slate-400 text-sm font-medium">
            <div className="flex -space-x-3">
              <img
                className="w-10 h-10 rounded-full border-2 border-background-light dark:border-background-dark ring-1 ring-slate-200 dark:ring-slate-700"
                src="https://i.pravatar.cc/40?img=1"
                alt="User 1"
              />
              <img
                className="w-10 h-10 rounded-full border-2 border-background-light dark:border-background-dark ring-1 ring-slate-200 dark:ring-slate-700"
                src="https://i.pravatar.cc/40?img=2"
                alt="User 2"
              />
              <img
                className="w-10 h-10 rounded-full border-2 border-background-light dark:border-background-dark ring-1 ring-slate-200 dark:ring-slate-700"
                src="https://i.pravatar.cc/40?img=3"
                alt="User 3"
              />
            </div>
            <span>Trusted by 50k+ users worldwide</span>
          </div>
        </div>

        {/* Right Visual */}
        <div className="flex-1 relative w-full max-w-xl">
          <div className="relative w-full aspect-square bg-gradient-to-tr from-primary/20 to-emerald-500/10 rounded-full p-8 animate-pulse">
            <div className="w-full h-full rounded-full overflow-hidden border-8 border-white/20 dark:border-slate-800/20 shadow-2xl relative bg-gradient-to-br from-primary/30 to-emerald-500/30 flex items-center justify-center">
              {/* Chat Bubble Mock */}
              <div className="w-64 h-64 bg-white/10 backdrop-blur-3xl rounded-3xl border border-white/20 shadow-2xl flex flex-col p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  </div>
                  <div className="h-4 w-32 bg-primary/20 rounded-full"></div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 w-full bg-white/20 rounded-full"></div>
                  <div className="h-3 w-4/5 bg-white/20 rounded-full"></div>
                  <div className="h-3 w-1/2 bg-white/20 rounded-full"></div>
                </div>
                <div className="mt-auto self-end w-40 h-10 bg-primary rounded-xl opacity-60"></div>
              </div>
            </div>
          </div>

          {/* Floating Icons */}
          <div className="absolute top-0 right-0 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 animate-bounce">
            <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
            </svg>
          </div>
          <div className="absolute bottom-10 left-0 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700">
            <svg className="w-8 h-8 text-emerald-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM7 12.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm5 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm5 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
            </svg>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-24 bg-white dark:bg-slate-900/50 rounded-xl">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl font-extrabold mb-6 tracking-tight">Advanced Capabilities</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Our platform is designed for global impact, providing immediate medical assistance regardless of your
            location or language.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="group p-10 rounded-xl bg-background-light dark:bg-background-dark border border-slate-100 dark:border-slate-800 hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-primary/5">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V9l-7-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-4">Real-time Advice</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Instant health insights powered by the latest medical data and real-time disease tracking.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="group p-10 rounded-xl bg-background-light dark:bg-background-dark border border-slate-100 dark:border-slate-800 hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-primary/5">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.87 15.07L17.6 7.5H13V2h-2v5.5H6.4l4.87 7.57zM12 18.5c1.38 0 2.5 1.12 2.5 2.5s-1.12 2.5-2.5 2.5-2.5-1.12-2.5-2.5 1.12-2.5 2.5-2.5z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-4">Multilingual Support</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Breaking language barriers for universal healthcare access in over 100+ native dialects.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="group p-10 rounded-xl bg-background-light dark:bg-background-dark border border-slate-100 dark:border-slate-800 hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-primary/5">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5s-5 2.24-5 5v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-4">Secure Privacy</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Your health data is encrypted end-to-end and handled with the highest global security standards.
            </p>
          </div>
        </div>
      </section>

      {/* Disease Awareness Section */}
      <section className="container mx-auto px-6 py-24 overflow-hidden">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1">
            <h2 className="text-4xl font-extrabold mb-8 tracking-tight leading-tight">
              Proactive Disease <br />
              <span className="text-primary">Awareness & Prevention</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
              Stay ahead of local health threats. Our AI monitors regional outbreaks and provides specific preventative
              measures tailored to your environment.
            </p>

            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <svg className="w-6 h-6 text-primary bg-primary/10 p-2 rounded-lg" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                </svg>
                <div>
                  <h4 className="font-bold text-lg">Localized Alerts</h4>
                  <p className="text-slate-500">Get notified about health trends in your specific area.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <svg className="w-6 h-6 text-primary bg-primary/10 p-2 rounded-lg" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                </svg>
                <div>
                  <h4 className="font-bold text-lg">Actionable Tips</h4>
                  <p className="text-slate-500">Concrete steps to reduce risk of common regional diseases.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Right Side - Cards */}
          <div className="flex-1 relative h-[500px] w-full mt-10 lg:mt-0">
            {/* Dengue Card */}
            <div className="absolute top-0 right-10 w-4/5 h-[320px] rounded-xl overflow-hidden shadow-2xl z-10 hover:-translate-y-4 transition-transform group cursor-pointer border-4 border-white dark:border-slate-800 bg-gradient-to-b from-yellow-600/30 to-red-600/30">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest">
                    Active Warning
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Dengue Prevention</h3>
                <p className="text-white/70 text-sm">Eliminate standing water and use nets during dusk and dawn.</p>
              </div>
            </div>

            {/* Malaria Card */}
            <div className="absolute bottom-0 left-0 w-4/5 h-[320px] rounded-xl overflow-hidden shadow-2xl z-20 hover:-translate-y-4 transition-transform group cursor-pointer border-4 border-white dark:border-slate-800 bg-gradient-to-b from-blue-600/30 to-purple-600/30">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest">
                    Seasonal Info
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Malaria Protection</h3>
                <p className="text-white/70 text-sm">Latest guidelines on chemoprophylaxis and protective clothing.</p>
              </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -z-0"></div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
