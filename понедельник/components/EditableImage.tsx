import React from 'react';

interface EditableImageProps {
  src: string;
  alt: string;
  className?: string;
  imageKey?: string; // For general static images
  articleId?: string; // For article images
  onUpdate: (key: string | undefined, id: string | undefined, url: string) => void;
}

export const EditableImage: React.FC<EditableImageProps> = ({ 
  src, 
  alt, 
  className = "", 
  imageKey, 
  articleId, 
  onUpdate 
}) => {
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          // Log the base64 string to console so the user can copy it into their code if desired
          console.log(`[MONDAY DEV TOOL] Image Data for ${imageKey || articleId}:`, reader.result);
          console.log("To save this permanently, copy the string above and paste it into constants.ts or ContentContext.tsx");
          
          onUpdate(imageKey, articleId, reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className={`relative group overflow-hidden ${className}`}>
      <img 
        src={src} 
        alt={alt} 
        className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105" 
      />
      
      {/* Edit Overlay */}
      <label className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer">
        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex flex-col items-center gap-2">
          <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center bg-white/10 backdrop-blur-md hover:bg-white hover:text-black transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </div>
          <span className="text-xs uppercase tracking-widest text-white font-medium drop-shadow-md">Изменить фото</span>
        </div>
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleFileChange} 
          className="hidden" 
        />
      </label>
    </div>
  );
};