
import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { Language } from '../types';
import { TRANSLATIONS, MOCK_ANALYTICS, KO_FI_LINK, DISCOUNT_CODE } from '../constants';

interface DashboardProps {
  lang: Language;
}

const Dashboard: React.FC<DashboardProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'fa';

  const stats = [
    { label: t.totalSales, value: '$12,450', change: '+12%', icon: '💰' },
    { label: t.clicks, value: '45.2K', change: '+8%', icon: '🖱️' },
    { label: t.engagement, value: '5.8%', change: '+2%', icon: '❤️' },
    { label: t.discountCode, value: DISCOUNT_CODE, change: 'Active', icon: '🎫' },
  ];

  return (
    <div className={`space-y-8 animate-fadeIn ${isRtl ? 'font-arabic' : ''}`}>
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold luxury-gold">{t.welcome}</h2>
          <p className="text-gray-400 mt-1">Real-time performance metrics for your luxury portfolio.</p>
        </div>
        <button className="px-6 py-2 border border-[#d4af37] luxury-gold rounded hover:bg-[#d4af37] hover:text-[#0a192f] transition-all">
          {t.exportReport}
        </button>
      </div>

      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6`}>
        {stats.map((stat, i) => (
          <div key={i} className="bg-[#1a365d]/30 border border-[#d4af37]/20 p-6 rounded-xl hover:border-[#d4af37]/50 transition-all gold-glow">
            <div className="flex justify-between items-start">
              <span className="text-2xl">{stat.icon}</span>
              <span className={`text-xs px-2 py-1 rounded ${stat.change.includes('+') ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'}`}>
                {stat.change}
              </span>
            </div>
            <p className="text-gray-400 text-sm mt-4">{stat.label}</p>
            <h3 className="text-2xl font-bold mt-1 luxury-gold">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#1a365d]/20 border border-[#d4af37]/20 p-6 rounded-xl">
          <h3 className="text-lg font-bold mb-6 flex items-center">
            <span className="mr-2">📈</span> {t.analytics} - Sales & Traffic
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_ANALYTICS}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d4af37" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#d4af37" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#d4af3722" />
                <XAxis dataKey="date" stroke="#d4af37" fontSize={12} />
                <YAxis stroke="#d4af37" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a192f', borderColor: '#d4af37', color: '#f3f4f6' }}
                  itemStyle={{ color: '#d4af37' }}
                />
                <Area type="monotone" dataKey="clicks" stroke="#d4af37" fillOpacity={1} fill="url(#colorSales)" />
                <Area type="monotone" dataKey="sales" stroke="#3b82f6" fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#1a365d]/20 border border-[#d4af37]/20 p-6 rounded-xl">
          <h3 className="text-lg font-bold mb-6 flex items-center">
            <span className="mr-2">🔗</span> {t.activeLink}
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-[#0a192f] border border-[#d4af37]/40 rounded break-all font-mono text-sm text-blue-400">
              {KO_FI_LINK}
            </div>
            <p className="text-sm text-gray-400 italic">
              Status: <span className="text-green-400">Operational</span>
            </p>
            <div className="pt-4 border-t border-[#d4af37]/10">
              <h4 className="text-sm font-bold luxury-gold mb-2">Social Integrations</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex justify-between"><span>Instagram Bio</span> <span className="text-green-400">Linked</span></li>
                <li className="flex justify-between"><span>Pinterest Pins</span> <span className="text-green-400">Active</span></li>
                <li className="flex justify-between"><span>Email Signature</span> <span className="text-gray-500">Pending</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
