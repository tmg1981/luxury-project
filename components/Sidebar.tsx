
import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: Language;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, lang }) => {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'fa';

  const menuItems = [
    { id: 'dashboard', label: t.dashboard, icon: '📊' },
    { id: 'creator', label: t.contentGen, icon: '✨' },
    { id: 'links', label: t.linkManager, icon: '🔗' },
    { id: 'automation', label: t.automation, icon: '🤖' },
    { id: 'analytics', label: t.analytics, icon: '📈' },
  ];

  return (
    <div className={`w-64 bg-[#0a192f] border-r border-[#d4af37]/30 h-screen sticky top-0 flex flex-col ${isRtl ? 'order-last border-l border-r-0' : ''}`}>
      <div className="p-8 border-b border-[#d4af37]/30">
        <h1 className="text-2xl font-bold luxury-gold tracking-widest text-center">LUXFLOW</h1>
        <p className="text-[10px] text-center opacity-60 uppercase tracking-tighter mt-1">Affiliate Excellence</p>
      </div>
      
      <nav className="flex-1 py-6">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center px-8 py-4 transition-all duration-300 ${
              activeTab === item.id 
                ? 'bg-[#d4af37]/10 border-r-4 border-[#d4af37] text-[#d4af37]' 
                : 'text-gray-400 hover:text-[#d4af37] hover:bg-[#d4af37]/5'
            } ${isRtl ? 'flex-row-reverse text-right active:border-r-0 active:border-l-4' : ''}`}
          >
            <span className={`text-xl ${isRtl ? 'ml-4' : 'mr-4'}`}>{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-[#d4af37]/20">
        <div className="flex items-center space-x-3 p-3 rounded-lg bg-[#1a365d]/50">
          <div className="w-10 h-10 rounded-full bg-luxury-gold flex items-center justify-center text-navy font-bold">
            JD
          </div>
          <div>
            <p className="text-sm font-semibold luxury-gold">Admin User</p>
            <p className="text-xs text-gray-400 italic">Premium Plan</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
