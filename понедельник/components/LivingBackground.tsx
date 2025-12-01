import React, { useEffect, useState } from 'react';

const CHARACTERS = ['M', '01', '⌘', '†', 'А', 'Я', '№', '©', 'II', 'III', 'Ж', '●', 'Monday', '2024'];
const SHAPES = ['circle', 'square', 'triangle', 'line'];

interface FloatingElement {
  id: number;
  type: 'char' | 'shape';
  content: string;
  left: string;
  duration: string;
  delay: string;
  size: string;
  opacity: number;
  rotation: string;
}

export const LivingBackground: React.FC = () => {
  const [elements, setElements] = useState<FloatingElement[]>([]);

  useEffect(() => {
    // Generate random elements on client side
    const count = 25; // Increased count
    const newElements: FloatingElement[] = [];
    
    for (let i = 0; i < count; i++) {
      const isChar = Math.random() > 0.3;
      newElements.push({
        id: i,
        type: isChar ? 'char' : 'shape',
        content: isChar 
          ? CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)] 
          : SHAPES[Math.floor(Math.random() * SHAPES.length)],
        left: `${Math.random() * 100}%`,
        duration: `${20 + Math.random() * 30}s`, // Slower, more elegant
        delay: `-${Math.random() * 20}s`,
        size: isChar ? `${1 + Math.random() * 4}rem` : `${20 + Math.random() * 100}px`,
        opacity: 0.02 + Math.random() * 0.06,
        rotation: `${Math.random() * 360}deg`
      });
    }
    setElements(newElements);
  }, []);

  const renderShape = (shape: string) => {
    switch (shape) {
      case 'circle':
        return <div className="w-full h-full rounded-full border border-white/20" />;
      case 'square':
        return <div className="w-full h-full border border-white/20" />;
      case 'triangle':
        return <div className="w-0 h-0 border-l-[50%] border-r-[50%] border-b-[100%] border-l-transparent border-r-transparent border-b-white/20" />;
      case 'line':
        return <div className="w-[1px] h-full bg-white/20" />;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-zinc-950">
      {/* Subtle organic blobs */}
      <div className="absolute top-0 left-[-10%] w-[50vw] h-[50vw] bg-blue-900/5 rounded-full mix-blend-screen blur-[120px] animate-blob"></div>
      <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] bg-purple-900/5 rounded-full mix-blend-screen blur-[100px] animate-blob" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-[-10%] left-[20%] w-[60vw] h-[60vw] bg-slate-800/5 rounded-full mix-blend-screen blur-[150px] animate-blob" style={{ animationDelay: '4s' }}></div>
      
      {/* Flying Elements Layer */}
      {elements.map((el) => (
        <div
          key={el.id}
          className="absolute bottom-[-20vh] text-white font-mono pointer-events-none animate-fly-up select-none flex items-center justify-center"
          style={{
            left: el.left,
            width: el.type === 'shape' ? el.size : 'auto',
            height: el.type === 'shape' ? el.size : 'auto',
            animationDuration: el.duration,
            animationDelay: el.delay,
            fontSize: el.type === 'char' ? el.size : undefined,
            '--target-opacity': el.opacity,
            transform: `rotate(${el.rotation})`
          } as React.CSSProperties}
        >
          {el.type === 'char' ? el.content : renderShape(el.content)}
        </div>
      ))}
    </div>
  );
};