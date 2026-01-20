
import React, { useState } from 'react';
import { CONTENT } from './constants';
import { Language, GuidelineItem } from './types';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');

  const toggleLanguage = () => {
    setLang(prev => (prev === 'en' ? 'mm' : 'en'));
  };

  const data = CONTENT[lang];

  return (
    <div className={`min-h-screen pb-20 ${lang === 'mm' ? 'mm-font' : ''}`}>
      {/* Header Section */}
      <header className="bg-blue-700 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 md:py-6 flex justify-between items-center">
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">{data.header.title}</h1>
            <p className="text-sm text-blue-100 opacity-90">{data.header.subtitle}</p>
          </div>
          <div className="flex flex-col items-end">
            <button
              onClick={toggleLanguage}
              className="bg-white text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold shadow hover:bg-blue-50 transition-colors flex items-center gap-2 mb-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
              {lang === 'en' ? 'မြန်မာ' : 'English'}
            </button>
            <span className="text-xs bg-blue-800 px-2 py-0.5 rounded text-blue-200">
              {data.header.version}
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 mt-6 space-y-8">
        {/* Intro Card */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-blue-100">
          <p className="text-slate-700 leading-relaxed text-lg italic border-l-4 border-blue-500 pl-4">
            {data.intro}
          </p>
        </div>

        {/* OIs Section */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-red-100 text-red-600 rounded-lg">
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>
            </div>
            <h2 className="text-2xl font-bold text-slate-800">{data.sections.ois.title}</h2>
          </div>
          <p className="text-slate-500 mb-6 px-1">{data.sections.ois.intro}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Fix: Cast Object.values to GuidelineItem[] to resolve unknown type errors on lines 59 and 76 */}
            {(Object.values(data.sections.ois.items) as GuidelineItem[]).map((item, idx) => (
              <SectionCard key={idx} title={item.title} content={item.content} color="red" />
            ))}
          </div>
        </section>

        {/* NCDs Section */}
        <section>
          <div className="flex items-center gap-3 mb-4">
             <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
             </div>
            <h2 className="text-2xl font-bold text-slate-800">{data.sections.ncds.title}</h2>
          </div>
          <p className="text-slate-500 mb-6 px-1">{data.sections.ncds.intro}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {/* Fix: Cast Object.values to GuidelineItem[] to resolve unknown type errors on lines 59 and 76 */}
             {(Object.values(data.sections.ncds.items) as GuidelineItem[]).map((item, idx) => (
              <SectionCard key={idx} title={item.title} content={item.content} color="green" />
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-16 bg-slate-100 border-t border-slate-200 py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">
            Based on Myanmar National HIV Clinical Management Guidelines, 6th Edition.
            <br />
            For clinical use by registered healthcare providers only.
          </p>
        </div>
      </footer>
    </div>
  );
};

// Fix: Updated SectionCard props to handle the full GuidelineItem content range (strings and sub-items)
const SectionCard: React.FC<{ 
  title: string; 
  content: GuidelineItem['content']; 
  color: 'red' | 'green' | 'blue' 
}> = ({ title, content, color }) => {
  const colorMap = {
    red: 'border-t-red-500 text-red-700',
    green: 'border-t-green-500 text-green-700',
    blue: 'border-t-blue-500 text-blue-700'
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-slate-200 border-t-4 ${colorMap[color]} overflow-hidden hover:shadow-md transition-shadow`}>
      <div className="p-5">
        <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
          {title}
        </h3>
        {Array.isArray(content) ? (
          <ul className="space-y-2">
            {content.map((item, i) => {
              // Fix: Check type of item to handle both string and GuidelineSubItem content
              if (typeof item === 'string') {
                return (
                  <li key={i} className="flex gap-2 text-slate-600 text-sm leading-relaxed">
                    <span className="text-slate-300">•</span>
                    <span>{item}</span>
                  </li>
                );
              } else {
                return (
                  <li key={i} className="flex flex-col gap-1 text-slate-600 text-sm leading-relaxed mb-2">
                    <span className="font-semibold text-slate-800">{item.label}</span>
                    <span className="pl-4 border-l border-slate-100">{item.description}</span>
                  </li>
                );
              }
            })}
          </ul>
        ) : (
          <p className="text-slate-600 text-sm leading-relaxed">{content}</p>
        )}
      </div>
    </div>
  );
};

export default App;
