import React from 'react';
import { Reveal } from '../components/Reveal';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-transparent text-white flex items-center justify-center p-8 pt-32">
      <div className="max-w-3xl w-full space-y-16 relative z-10">
        <Reveal>
          <div className="border-b border-white/20 pb-8 backdrop-blur-sm">
             <h1 className="text-5xl md:text-7xl font-bold uppercase drop-shadow-lg">Манифест</h1>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="text-xl md:text-3xl font-light leading-relaxed space-y-8 bg-black/30 backdrop-blur-md p-8 rounded-2xl border border-white/5 shadow-2xl">
            <p>
              ПОНЕДЕЛЬНИК (MONDAY) — независимое цифровое издание, посвященное эстетике повседневного интеллектуала.
            </p>
            <p className="text-gray-300">
              Мы верим в силу тренча, символизм костюма и драму русской зимы. Мы не продаем одежду. Мы документируем образ жизни.
            </p>
            <p>
              Основано в цифровом эфире. Вдохновлено улицами.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 pt-16 border-t border-white/10 bg-black/20 backdrop-blur-sm p-8 rounded-xl">
            <div>
              <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-4">Главный Инженер</h3>
              <p className="text-lg font-serif">Бушуев Г.</p>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-4">Фотография и Видение</h3>
              <p className="text-lg leading-loose">
                Иван<br/>
                Кирилл<br/>
                Виталий<br/>
                Григорий<br/>
                Роман
              </p>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-4">Контакты</h3>
              <p className="text-lg text-blue-400 underline decoration-1 underline-offset-4 cursor-pointer hover:text-blue-300">hello@monday.art</p>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-4">Соцсети</h3>
              <a href="https://t.me/mondeydelnik" target="_blank" className="text-lg hover:text-white transition-colors">t.me/mondeydelnik</a>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
};