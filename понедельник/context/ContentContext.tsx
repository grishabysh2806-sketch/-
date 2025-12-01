import React, { createContext, useContext, useState } from 'react';
import { ARTICLES } from '../constants';
import { Article } from '../types';

interface ContentContextType {
  images: Record<string, string>;
  updateImage: (key: string, url: string) => void;
  articles: Article[];
  updateArticleImage: (id: string, url: string) => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

// Initial images defined in code. To make images permanent across devices,
// replace these URLs with your hosted image URLs or Base64 strings.
const INITIAL_IMAGES: Record<string, string> = {
  'home_hero': 'https://images.unsplash.com/photo-1594205426993-9c595c255267?q=80&w=1920',
  'home_grid_1': 'https://images.unsplash.com/photo-1480796927426-f609979314bd?q=80&w=1200',
  'home_grid_2': 'https://images.unsplash.com/photo-1518640027989-a30d5d7e498e?q=80&w=800',
  'home_grid_3': 'https://images.unsplash.com/photo-1516820208784-270b250dd0a3?q=80&w=1200',
};

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // We use state, but we initialize strictly from constants/code.
  // No localStorage checks here.
  const [images, setImages] = useState<Record<string, string>>(INITIAL_IMAGES);
  const [articles, setArticles] = useState<Article[]>(ARTICLES);

  const updateImage = (key: string, url: string) => {
    setImages(prev => ({ ...prev, [key]: url }));
  };

  const updateArticleImage = (id: string, url: string) => {
    setArticles(prev => prev.map(article => 
      article.id === id ? { ...article, imageUrl: url } : article
    ));
  };

  return (
    <ContentContext.Provider value={{ images, updateImage, articles, updateArticleImage }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (context === undefined) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};