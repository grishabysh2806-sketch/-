import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { LivingBackground } from './components/LivingBackground';
import { Home } from './pages/Home';
import { Gallery } from './pages/Gallery';
import { About } from './pages/About';
import { ArticleDetail } from './pages/ArticleDetail';
import { PageState } from './types';
import { ContentProvider } from './context/ContentContext';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageState>(PageState.HOME);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Initial loader effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const navigateToArticle = (id: string) => {
    setSelectedArticleId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentPage(PageState.ARTICLE_DETAIL);
  };

  const renderPage = () => {
    switch (currentPage) {
      case PageState.HOME:
        return <Home onNavigateToArticle={navigateToArticle} />;
      case PageState.GALLERY:
        return <Gallery onNavigateToArticle={navigateToArticle} />;
      case PageState.ABOUT:
        return <About />;
      case PageState.ARTICLE_DETAIL:
        return selectedArticleId ? (
          <ArticleDetail 
            articleId={selectedArticleId} 
            onBack={() => setCurrentPage(PageState.GALLERY)}
          />
        ) : <Gallery onNavigateToArticle={navigateToArticle} />;
      default:
        return <Home onNavigateToArticle={navigateToArticle} />;
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
        <div className="text-white text-center">
          <h1 className="text-4xl font-bold tracking-[0.5em] animate-pulse">ПОНЕДЕЛЬНИК</h1>
          <p className="mt-4 text-xs text-gray-500 uppercase tracking-widest">Загрузка Интерфейса</p>
        </div>
      </div>
    );
  }

  return (
    <ContentProvider>
      <div className="antialiased min-h-screen text-slate-100 selection:bg-indigo-500 selection:text-white relative">
        <CustomCursor />
        <LivingBackground />
        <Navbar currentPage={currentPage} setPage={(page) => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          setCurrentPage(page);
        }} />
        <main className="relative z-10">
          {renderPage()}
        </main>
        
        <footer className="relative z-10 border-t border-white/10 bg-black/40 backdrop-blur-lg py-12 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center opacity-50 text-xs uppercase tracking-widest">
            <p>&copy; 2025 Журнал Понедельник. Все права защищены.</p>
            <div className="flex gap-8 mt-4 md:mt-0">
               <a href="#" className="hover:text-white transition-colors">Конфиденциальность</a>
               <a href="#" className="hover:text-white transition-colors">Условия</a>
               <a href="https://t.me/mondeydelnik" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Telegram Канал</a>
            </div>
          </div>
        </footer>
      </div>
    </ContentProvider>
  );
};

export default App;