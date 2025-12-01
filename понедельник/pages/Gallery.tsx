import React from 'react';
import { Reveal } from '../components/Reveal';
import { useContent } from '../context/ContentContext';
import { EditableImage } from '../components/EditableImage';

interface GalleryProps {
  onNavigateToArticle: (id: string) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ onNavigateToArticle }) => {
  const { articles, updateArticleImage } = useContent();

  const handleUpdate = (key: string | undefined, id: string | undefined, url: string) => {
    if (id) {
      updateArticleImage(id, url);
    }
  };

  // Filter out the home grid items to show only main gallery items (ids 1-6)
  const displayArticles = articles.filter(a => ['1','2','3','4','5','6'].includes(a.id));

  return (
    <div className="w-full min-h-screen bg-transparent pt-32 pb-24 px-4 md:px-12">
      <Reveal>
        <header className="mb-24 border-b border-white/10 pb-8 relative z-10">
          <h1 className="text-6xl md:text-9xl font-black text-white tracking-tighter uppercase drop-shadow-lg">Архив</h1>
          <div className="flex justify-between items-end mt-4">
             <p className="text-gray-400 max-w-md backdrop-blur-sm">Полное собрание визуальных эссе и редакторских разворотов.</p>
             <span className="text-white/50 font-mono">2024 — 2025</span>
          </div>
        </header>
      </Reveal>

      <div className="space-y-32">
        {displayArticles.map((article, index) => (
          <div key={article.id} className={`flex flex-col md:flex-row gap-12 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
            
            <div className="w-full md:w-1/2 relative">
              <Reveal delay={0.1}>
                <div className="rounded-sm relative shadow-2xl">
                   <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay z-10 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                   <EditableImage 
                    src={article.imageUrl}
                    alt={article.title}
                    articleId={article.id}
                    onUpdate={handleUpdate}
                    className="w-full aspect-[4/5] filter grayscale hover:grayscale-0"
                   />
                </div>
              </Reveal>
            </div>

            <div className="w-full md:w-1/2 flex flex-col justify-center space-y-6 bg-black/20 backdrop-blur-lg p-8 rounded-xl border border-white/5">
              <Reveal delay={0.2}>
                <span className="text-xs tracking-[0.3em] uppercase text-blue-400 drop-shadow-md">{article.category}</span>
              </Reveal>
              <Reveal delay={0.3}>
                <h2 className="text-5xl md:text-7xl font-bold leading-none uppercase text-white">{article.title}</h2>
              </Reveal>
              <Reveal delay={0.4}>
                <h3 className="text-xl text-gray-300 font-light italic">{article.subtitle}</h3>
              </Reveal>
              <Reveal delay={0.5}>
                <p className="text-gray-400 max-w-sm leading-relaxed border-l border-white/20 pl-4">
                  {article.description}
                </p>
              </Reveal>
              <Reveal delay={0.6}>
                <button 
                  onClick={() => onNavigateToArticle(article.id)}
                  className="group relative w-max px-8 py-3 border border-white/20 rounded-full overflow-hidden hover:border-white transition-colors"
                >
                  <span className="relative z-10 text-xs tracking-widest uppercase group-hover:text-black transition-colors duration-300">
                    Смотреть Эдиториал
                  </span>
                  <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </button>
              </Reveal>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};