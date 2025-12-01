import React, { useState } from 'react';
import { Reveal } from '../components/Reveal';
import { analyzeFashionTrend } from '../services/geminiService';
import { useContent } from '../context/ContentContext';
import { EditableImage } from '../components/EditableImage';

interface HomeProps {
  onNavigateToArticle: (id: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigateToArticle }) => {
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { images, updateImage } = useContent();

  const handleAiAnalysis = async () => {
    setLoading(true);
    const text = await analyzeFashionTrend("Текущая коллекция: Молодые люди в костюмах, темное освещение, снег, авангардные позы, бруталистские фоны, интеллектуализм, ирония.");
    setAiInsight(text);
    setLoading(false);
  };

  const handleImageUpdate = (key: string | undefined, id: string | undefined, url: string) => {
    if (key) {
      updateImage(key, url);
    }
  };

  return (
    <div className="w-full min-h-screen bg-transparent text-white selection:bg-white selection:text-black">
      
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Subtle foreground fog for depth - kept light */}
        <div className="absolute inset-0 z-0 pointer-events-none">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-gradient-to-b from-transparent via-white/5 to-transparent rounded-full blur-[100px] opacity-20 animate-pulse-slow"></div>
        </div>

        <div className="z-10 text-center space-y-6 px-4 mix-blend-difference">
          <Reveal>
            <h1 className="text-[12vw] leading-[0.85] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 uppercase drop-shadow-2xl">
              Понедельник
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-xl md:text-2xl font-light tracking-[0.2em] uppercase text-gray-400">
              Цифровой выпуск .01
            </p>
          </Reveal>
        </div>

        <div className="absolute bottom-12 animate-bounce">
          <svg className="w-6 h-6 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Philosophy Section (Text Heavy) */}
      <section className="min-h-screen flex items-center justify-center px-8 md:px-24 py-32 bg-black/5 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto text-center md:text-left">
          <Reveal>
            <h2 className="text-3xl md:text-6xl font-bold mb-12 leading-tight">
              Мы определяем стиль не тем, что вы носите, <span className="text-gray-500">а тем, как вы стоите.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="flex flex-col md:flex-row gap-12 text-lg text-gray-400 font-light leading-relaxed">
              <p>
                В бетонных джунглях современного города "Понедельник" — это не день недели.
                Это состояние души. Это начало. Это холодный воздух, бьющий в лицо при выходе из метро.
                Это четкий силуэт пальто на фоне заснеженного парка.
              </p>
              <p>
                Мы курируем абсурдное, интеллектуальное и безупречно острое.
                Это не быстрая мода. Это медленное наблюдение.
              </p>
            </div>
          </Reveal>
          
          <div className="mt-16 flex justify-center md:justify-start">
            <button 
              onClick={handleAiAnalysis}
              className="group relative px-8 py-4 bg-white/90 text-black rounded-full overflow-hidden transition-all hover:scale-105 hover:bg-white shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]"
            >
              <span className="relative z-10 flex items-center gap-2 font-semibold">
                {loading ? 'Консультация с ИИ...' : 'Сгенерировать Философию'}
                {!loading && <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
              </span>
            </button>
          </div>

          {aiInsight && (
            <Reveal>
              <div className="mt-8 p-6 border-l-2 border-white/20 bg-black/40 backdrop-blur-md rounded-r-xl shadow-2xl">
                <p className="text-xl font-serif italic text-white/90">"{aiInsight}"</p>
                <p className="text-xs mt-2 text-gray-500 uppercase tracking-widest">— Редактор Gemini AI</p>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* Large Image Parallax Section */}
      <section className="relative h-[150vh] bg-transparent">
        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
           <EditableImage 
            src={images['home_hero']} 
            alt="Editorial" 
            className="absolute inset-0 w-full h-full grayscale hover:grayscale-0"
            imageKey="home_hero"
            onUpdate={handleImageUpdate}
           />
           {/* Vignette removed/reduced to simple tint */}
           <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>
           
           <div className="relative z-10 text-center p-12 bg-black/30 backdrop-blur-md border border-white/10 max-w-2xl mx-4 rounded-xl pointer-events-none">
              <Reveal>
                <h3 className="text-5xl font-bold mb-4">Ренессанс Костюма</h3>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-lg text-gray-200">Формальная одежда больше не про офис. Это сопротивление обыденности.</p>
              </Reveal>
           </div>
        </div>
      </section>

      {/* Grid Layout (Bento Box style) */}
      <section className="px-4 py-32 bg-transparent">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Reveal>
            <div 
              onClick={() => onNavigateToArticle('urban-textures')}
              className="col-span-1 md:col-span-2 aspect-video relative group overflow-hidden rounded-2xl shadow-2xl border border-white/5 cursor-pointer"
            >
              <EditableImage 
                src={images['home_grid_1']}
                alt="Urban"
                className="w-full h-full transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                imageKey="home_grid_1"
                onUpdate={handleImageUpdate}
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none transition-opacity duration-500" />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 pointer-events-none transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h4 className="text-3xl font-bold text-white mb-2">Городские Текстуры</h4>
                <div className="overflow-hidden">
                   <p className="text-gray-300 transform translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                     Поиск мягкости в бетоне. Исследование тактильных ощущений в агрессивной среде.
                   </p>
                </div>
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 text-xs uppercase tracking-widest border border-white/30 self-start px-3 py-1 rounded-full w-max">
                    Читать далее
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div 
                onClick={() => onNavigateToArticle('architects')}
                className="aspect-[3/4] relative group overflow-hidden rounded-2xl bg-black/20 backdrop-blur-md border border-white/5 shadow-2xl cursor-pointer"
            >
               <EditableImage 
                src={images['home_grid_2']}
                alt="Architects"
                className="w-full h-full opacity-80 transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                imageKey="home_grid_2"
                onUpdate={handleImageUpdate}
              />
               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none" />
               <div className="absolute top-6 left-6 border border-white/20 px-3 py-1 rounded-full text-xs uppercase backdrop-blur-md bg-black/30 pointer-events-none">Интервью</div>
               
               <div className="absolute bottom-0 left-0 right-0 p-6 pointer-events-none transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                 <h4 className="text-xl font-bold mb-2">Архитекторы</h4>
                  <div className="overflow-hidden">
                    <p className="text-sm text-gray-300 transform translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                      Строители будущего. О тех, кто проектирует образы жизни.
                    </p>
                  </div>
                 <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 text-xs uppercase tracking-widest text-gray-300">
                    Смотреть
                 </div>
               </div>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="aspect-[3/4] relative group overflow-hidden rounded-2xl cursor-pointer bg-black/20 backdrop-blur-md border border-white/5 shadow-2xl hover:bg-white/10 transition-colors">
               <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-transparent group-hover:scale-105 transition-transform duration-500">
                 <span className="text-6xl mb-4 text-white/80 animate-pulse">⌘</span>
                 <h4 className="text-2xl font-bold mb-2">Только Digital</h4>
                 <p className="text-gray-400 text-sm">Почему печать — это пережиток прошлого.</p>
               </div>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div 
              onClick={() => onNavigateToArticle('night-watch')}
              className="col-span-1 md:col-span-2 aspect-video relative group overflow-hidden rounded-2xl shadow-2xl border border-white/5 cursor-pointer"
            >
              <EditableImage 
                src={images['home_grid_3']}
                alt="Night Watch"
                className="w-full h-full transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                imageKey="home_grid_3"
                onUpdate={handleImageUpdate}
              />
               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none transition-opacity duration-500" />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 pointer-events-none transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h4 className="text-3xl font-bold text-white mb-2">Ночной Дозор</h4>
                <div className="overflow-hidden">
                   <p className="text-gray-300 transform translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                     Эстетика вспышки и тени. Репортаж из глубин ночной жизни.
                   </p>
                </div>
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 text-xs uppercase tracking-widest border border-white/30 self-start px-3 py-1 rounded-full w-max">
                    Читать репортаж
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
};