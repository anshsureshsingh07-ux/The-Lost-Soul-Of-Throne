import React from "react";

interface Book3DProps {
  coverUrl: string;
}

export default function Book3D({ coverUrl }: Book3DProps) {
  return (
    <div className="book-wrapper flex items-center justify-center p-8 select-none">
      <div className="book-container relative w-[240px] h-[360px] md:w-[280px] md:h-[420px] transition-all duration-500 cursor-grab active:cursor-grabbing">
        
        {/* Book shadow on ground */}
        <div className="absolute -inset-2 bg-[#8B0000]/10 rounded-lg blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Book pages (Right side edge) */}
        <div 
          className="absolute top-1 right-[2px] w-[26px] h-[calc(100%-8px)] bg-[#f4ece1] rounded-r shadow-inner"
          style={{
            transform: "rotateY(90deg) translateZ(13px)",
            transformOrigin: "right center",
            backgroundImage: "linear-gradient(to right, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.02) 20%, #f4ece1 40%, rgba(0,0,0,0.1) 100%)",
            backgroundSize: "4px 100%"
          }}
        />

        {/* Spine of the book (Left side edge) */}
        <div className="book-spine absolute top-0 left-0 w-[30px] h-full rounded-l" />

        {/* Book Face (Cover) */}
        <div className="absolute inset-0 w-full h-full rounded-r overflow-hidden shadow-2xl book-shadow border-r border-t border-b border-gold/20">
          <img 
            src={coverUrl} 
            alt="The Lost Soul of Throne Cover Art" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {/* Gilded Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25 mix-blend-multiply" />
          <div className="absolute inset-x-0 bottom-4 text-center px-4 pointer-events-none">
            <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-gold font-semibold">Ansh Singh</span>
          </div>
          
          {/* Subtle light reflections */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
