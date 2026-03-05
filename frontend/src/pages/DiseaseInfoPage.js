import React, { useState } from 'react';

const DiseaseInfoPage = () => {
  const [selectedDisease, setSelectedDisease] = useState('dengue');

  const diseases = {
    dengue: {
      name: 'Dengue',
      color: 'yellow',
      description: 'A mosquito-borne viral infection affecting millions worldwide.',
      symptoms: ['High fever', 'Headache', 'Joint pain', 'Skin rash', 'Muscle pain'],
      prevention: ['Avoid mosquito bites', 'Remove stagnant water', 'Use insect repellent', 'Wear protective clothing'],
      vaccination: 'Dengvaxia vaccine is available in some regions',
      treatment: 'Rest, fluids, and pain relief medication',
      icon: '🦟',
    },
    malaria: {
      name: 'Malaria',
      color: 'blue',
      description: 'A serious disease spread by mosquitoes carrying parasites.',
      symptoms: ['Fever', 'Chills', 'Sweating', 'Headache', 'Muscle aches'],
      prevention: ['Use mosquito nets', 'Take antimalarial medication', 'Use insect repellent'],
      vaccination: 'Malaria vaccine (RTS,S/Mosquirix) is available',
      treatment: 'Antimalarial drugs such as artemisinin-based combination therapy',
      icon: '🦟',
    },
    covid19: {
      name: 'COVID-19',
      color: 'red',
      description: 'A respiratory illness caused by the SARS-CoV-2 virus.',
      symptoms: ['Fever', 'Cough', 'Fatigue', 'Loss of taste/smell', 'Difficulty breathing'],
      prevention: ['Get vaccinated', 'Wear masks', 'Practice social distancing', 'Maintain hygiene'],
      vaccination: 'COVID-19 vaccines available (Pfizer, Moderna, AstraZeneca, etc.)',
      treatment: 'Supportive care, antiviral medications available',
      icon: '🦠',
    },
    measles: {
      name: 'Measles',
      color: 'pink',
      description: 'A highly contagious viral infection with a distinctive rash.',
      symptoms: ['High fever', 'Cough', 'Runny nose', 'Red eyes', 'Rash'],
      prevention: ['MMR vaccination', 'Avoid contact with infected persons'],
      vaccination: 'MMR vaccine recommended',
      treatment: 'Vitamin A supplementation and supportive care',
      icon: '💉',
    },
    tuberculosis: {
      name: 'Tuberculosis',
      color: 'purple',
      description: 'A serious bacterial infection affecting the lungs.',
      symptoms: ['Persistent cough', 'Chest pain', 'Blood in sputum', 'Fever', 'Night sweats'],
      prevention: ['BCG vaccination for infants', 'Avoid prolonged exposure to infected persons'],
      vaccination: 'BCG vaccine recommended',
      treatment: 'Long-term antibiotic therapy (6+ months)',
      icon: '🫁',
    },
  };

  const disease = diseases[selectedDisease];

  return (
    <div className="min-h-screen pt-8 pb-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Disease Information Hub</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Learn about common diseases, their symptoms, prevention, and treatment options.
          </p>
        </div>

        {/* Disease Selection */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Select a Disease</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {Object.entries(diseases).map(([key, disease]) => (
              <button
                key={key}
                onClick={() => setSelectedDisease(key)}
                className={`p-6 rounded-xl transition-all ${
                  selectedDisease === key
                    ? 'bg-primary text-white shadow-lg scale-105'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary'
                }`}
              >
                <div className="text-4xl mb-2">{disease.icon}</div>
                <p className="font-bold text-lg">{disease.name}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Disease Details */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-10 shadow-lg border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-6xl">{disease.icon}</span>
            <div>
              <h2 className="text-4xl font-bold">{disease.name}</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg mt-2">{disease.description}</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Symptoms */}
            <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900 rounded-lg p-6 border border-red-200 dark:border-red-800">
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                </svg>
                <h3 className="text-xl font-bold text-red-700 dark:text-red-300">Symptoms</h3>
              </div>
              <ul className="space-y-2">
                {disease.symptoms.map((symptom, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                    <span className="text-red-500">✓</span> {symptom}
                  </li>
                ))}
              </ul>
            </div>

            {/* Prevention */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 rounded-lg p-6 border border-green-200 dark:border-green-800">
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                </svg>
                <h3 className="text-xl font-bold text-primary">Prevention</h3>
              </div>
              <ul className="space-y-2">
                {disease.prevention.map((method, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                    <span className="text-primary">✓</span> {method}
                  </li>
                ))}
              </ul>
            </div>

            {/* Vaccination */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5-7l-3-4-3 4H6l6-8 6 8h-4z" />
                </svg>
                <h3 className="text-xl font-bold text-blue-700 dark:text-blue-300">Vaccination</h3>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300">{disease.vaccination}</p>
            </div>

            {/* Treatment */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 rounded-lg p-6 border border-purple-200 dark:border-purple-800">
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-6-3h3v-2h-3v2zm0-4h3V7h-3v5z" />
                </svg>
                <h3 className="text-xl font-bold text-purple-700 dark:text-purple-300">Treatment</h3>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300">{disease.treatment}</p>
            </div>
          </div>

          {/* Important Note */}
          <div className="bg-yellow-50 dark:bg-yellow-950 border-l-4 border-yellow-500 rounded p-6">
            <div className="flex gap-4">
              <span className="text-2xl">⚠️</span>
              <div>
                <h4 className="font-bold text-lg mb-2">Important Note</h4>
                <p className="text-slate-700 dark:text-slate-300">
                  This information is for educational purposes only. If you experience symptoms or have health concerns,
                  please consult with a healthcare professional immediately. In case of emergency, call your local
                  emergency services.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 bg-gradient-to-r from-primary to-emerald-500 rounded-xl p-10 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Still Have Questions?</h3>
          <p className="mb-6 text-lg opacity-90">
            Chat with HealthAI for personalized health advice and more detailed information about any disease.
          </p>
          <a
            href="/chat"
            className="inline-block px-8 py-4 bg-white text-primary font-bold rounded-xl hover:scale-105 transition-transform"
          >
            Start Chatting Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default DiseaseInfoPage;
