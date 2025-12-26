
import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { generateFashionContent, generateFashionImage } from '../services/geminiService';

interface ContentCreatorProps {
  lang: Language;
}

const ContentCreator: React.FC<ContentCreatorProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'fa';
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    captionEn: string;
    captionFa: string;
    hashtags: string[];
    imageUrl: string;
  } | null>(null);

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const [content, imageUrl] = await Promise.all([
        generateFashionContent(prompt),
        generateFashionImage(prompt)
      ]);
      setResult({ ...content, imageUrl });
    } catch (error) {
      console.error(error);
      alert("Error generating content. Please check API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`max-w-4xl mx-auto space-y-8 animate-fadeIn ${isRtl ? 'font-arabic' : ''}`}>
      <div className="text-center">
        <h2 className="text-3xl font-bold luxury-gold">{t.generatePost}</h2>
        <p className="text-gray-400 mt-2">Elevate your affiliate game with bespoke AI aesthetics.</p>
      </div>

      <div className="bg-[#1a365d]/20 border border-[#d4af37]/30 p-8 rounded-2xl shadow-2xl">
        <div className="flex flex-col space-y-4">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={t.promptPlaceholder}
            className={`w-full h-32 bg-[#0a192f] border border-[#d4af37]/30 rounded-lg p-4 focus:outline-none focus:border-[#d4af37] transition-all text-gray-200 ${isRtl ? 'text-right' : ''}`}
          />
          <button
            onClick={handleGenerate}
            disabled={loading || !prompt}
            className="w-full bg-luxury-gold text-[#0a192f] font-bold py-4 rounded-lg hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-navy"></div>
                <span>{t.generating}</span>
              </>
            ) : (
              <>
                <span>✨</span>
                <span>{t.generatePost}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {result && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-slideUp">
          <div className="bg-[#1a365d]/30 border border-[#d4af37]/20 p-4 rounded-xl">
            <img src={result.imageUrl} alt="AI Generated Fashion" className="w-full h-auto rounded-lg shadow-lg border border-[#d4af37]/10" />
            <div className="mt-4 flex space-x-2">
               <button className="flex-1 py-2 bg-[#d4af37]/20 luxury-gold rounded font-medium hover:bg-[#d4af37]/30">{t.save}</button>
               <button className="flex-1 py-2 bg-[#3b82f6]/20 text-blue-400 rounded font-medium hover:bg-[#3b82f6]/30">{t.schedule}</button>
            </div>
          </div>
          <div className="space-y-4">
            <div className="p-6 bg-[#1a365d]/30 border border-[#d4af37]/20 rounded-xl">
              <h4 className="text-xs uppercase tracking-widest luxury-gold mb-2">English Caption</h4>
              <p className="text-sm text-gray-300 leading-relaxed">{result.captionEn}</p>
            </div>
            <div className="p-6 bg-[#1a365d]/30 border border-[#d4af37]/20 rounded-xl">
              <h4 className="text-xs uppercase tracking-widest luxury-gold mb-2 text-right">کپشن فارسی</h4>
              <p className="text-sm text-gray-300 leading-relaxed text-right font-arabic">{result.captionFa}</p>
            </div>
            <div className="p-4 bg-[#1a365d]/30 border border-[#d4af37]/20 rounded-xl flex flex-wrap gap-2">
              {result.hashtags.map((tag, i) => (
                <span key={i} className="text-xs text-[#d4af37]/80">#{tag}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentCreator;
