import React, { useEffect } from 'react';
import { useContent } from '../context/ContentContext';
import { EditableImage } from '../components/EditableImage';
import { Reveal } from '../components/Reveal';

interface ArticleDetailProps {
  articleId: string;
  onBack: () => void;
}

export const ArticleDetail: React.FC<ArticleDetailProps> = ({ articleId, onBack }) => {
  const { articles, updateArticleImage } = useContent();
  
  const article = articles.find(a => a.id === articleId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [articleId]);

  if (!article) return <div className="min-h-screen flex items-center justify-center">Статья не найдена</div>;

  const handleUpdate = (key: string | undefined, id: string | undefined, url: string) => {
    if (id) {
        updateArticleImage(id, url);
    }
  };

  return (
    <div className="min-h-screen bg-black/20 text-white pb-32">
      {/* Hero Image */}
      <div className="relative w-full h-[80vh]">
         <EditableImage 
            src={article.imageUrl}
            alt={article.title}
            articleId={article.id}
            onUpdate={handleUpdate}
            className="w-full h-full object-cover grayscale opacity-80"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
         
         <div className="absolute bottom-12 left-6 md:left-12 z-20">
            <Reveal>
                <div className="flex items-center gap-4 mb-4">
                    <button onClick={onBack} className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    </button>
                    <span className="text-sm tracking-widest uppercase bg-white/10 backdrop-blur-md px-3 py-1 rounded-full">{article.category}</span>
                </div>
            </Reveal>
            <Reveal delay={0.1}>
                <h1 className="text-6xl md:text-9xl font-bold uppercase tracking-tighter leading-none">{article.title}</h1>
            </Reveal>
            <Reveal delay={0.2}>
                <p className="text-xl md:text-3xl font-light text-gray-300 mt-2">{article.subtitle}</p>
            </Reveal>
         </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-24 space-y-16">
        <Reveal>
             <p className="text-2xl font-serif italic text-gray-400 border-l-2 border-white/20 pl-6 leading-relaxed">
                {article.description}
             </p>
        </Reveal>

        {article.content?.map((block, idx) => (
            <div key={idx}>
                {block.type === 'header' && (
                    <Reveal>
                        <h2 className="text-4xl font-bold uppercase mb-8 mt-12">{block.value}</h2>
                    </Reveal>
                )}
                {block.type === 'text' && (
                    <Reveal>
                         <p className="text-lg text-gray-300 leading-loose mb-8 font-light text-justify">{block.value}</p>
                    </Reveal>
                )}
                {block.type === 'image' && (
                    <Reveal>
                        <div className="my-12 relative aspect-video overflow-hidden rounded-lg shadow-2xl">
                             {/* Since these inner content images are dynamic, we handle them as read-only for now or could extend EditableImage if needed. 
                                 For simplicity in this step, using standard img, but EditableImage could be used if we assigned unique IDs to blocks. */}
                             <img src={block.value} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Detail" />
                        </div>
                    </Reveal>
                )}
            </div>
        ))}

        <div className="pt-24 flex justify-center">
            <button onClick={onBack} className="group relative px-12 py-4 border border-white/20 rounded-full overflow-hidden hover:border-white transition-colors">
                <span className="relative z-10 text-sm uppercase tracking-widest group-hover:text-black transition-colors">Вернуться назад</span>
                <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </button>
        </div>
      </div>
    </div>
  );
};