import React from 'react';
import { PageState } from '../types';

interface NavbarProps {
  setPage: (page: PageState) => void;
  currentPage: PageState;
}

export const Navbar: React.FC<NavbarProps> = ({ setPage, currentPage }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-40 px-6 py-6 mix-blend-difference text-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center backdrop-blur-sm bg-black/5 p-4 rounded-full border border-white/10">
        <button 
          onClick={() => setPage(PageState.HOME)} 
          className="text-xl font-bold tracking-tighter hover:opacity-70 transition-opacity uppercase"
        >
          MONDAY | ПОНЕДЕЛЬНИК
        </button>

        <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
          <button 
            onClick={() => setPage(PageState.HOME)}
            className={`${currentPage === PageState.HOME ? 'opacity-100' : 'opacity-50'} hover:opacity-100 transition-opacity`}
          >
            Обложка
          </button>
          <button 
            onClick={() => setPage(PageState.GALLERY)}
            className={`${currentPage === PageState.GALLERY ? 'opacity-100' : 'opacity-50'} hover:opacity-100 transition-opacity`}
          >
            Коллекции
          </button>
          <button 
            onClick={() => setPage(PageState.ABOUT)}
            className={`${currentPage === PageState.ABOUT ? 'opacity-100' : 'opacity-50'} hover:opacity-100 transition-opacity`}
          >
            Манифест
          </button>
        </div>

        <a 
          href="https://t.me/mondeydelnik"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm border border-white/30 px-4 py-1.5 rounded-full hover:bg-white hover:text-black transition-all duration-300"
        >
          Подписаться
        </a>
      </div>
    </nav>
  );
};