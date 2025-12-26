
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ContentCreator from './components/ContentCreator';
import { Language } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [lang, setLang] = useState<Language>('en');

  const toggleLang = () => {
    setLang(prev => prev === 'en' ? 'fa' : 'en');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard lang={lang} />;
      case 'creator':
        return <ContentCreator lang={lang} />;
      default:
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center p-12 border border-[#d4af37]/20 rounded-3xl bg-[#1a365d]/20">
              <h3 className="text-2xl luxury-gold mb-4 italic">Feature Coming Soon</h3>
              <p className="text-gray-400">The module "{activeTab}" is currently under development for the next collection.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`flex min-h-screen luxury-gradient text-gray-100 ${lang === 'fa' ? 'flex-row-reverse' : ''}`}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} lang={lang} />
      
      <main className="flex-1 flex flex-col min-w-0">
        <header className={`h-16 border-b border-[#d4af37]/20 flex items-center justify-between px-8 bg-[#0a192f]/80 backdrop-blur-md sticky top-0 z-50 ${lang === 'fa' ? 'flex-row-reverse' : ''}`}>
          <div className="flex items-center space-x-4">
            <button 
              onClick={toggleLang}
              className="px-3 py-1 border border-[#d4af37] text-xs font-bold luxury-gold rounded hover:bg-[#d4af37] hover:text-navy transition-all"
            >
              {lang === 'en' ? 'FA' : 'EN'}
            </button>
            <div className="h-4 w-[1px] bg-[#d4af37]/30"></div>
            <span className="text-xs uppercase tracking-widest text-gray-400">Collection: Spring/Summer 2024</span>
          </div>

          <div className="flex items-center space-x-6">
             <div className="relative group cursor-pointer">
                <span className="text-xl">🔔</span>
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
             </div>
             <div className="w-8 h-8 rounded bg-[#d4af37] flex items-center justify-center text-[#0a192f] font-bold">
                A
             </div>
          </div>
        </header>

        <div className="flex-1 p-8 overflow-y-auto">
          {renderContent()}
        </div>
      </main>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
        .animate-slideUp {
          animation: slideUp 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
