import { useState, useRef, useEffect } from "react";
import { ChevronsLeftRight } from "lucide-react";

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  aspectRatio?: "16/9" | "4/3";
  objectPosition?: string;
}

export function BeforeAfterSlider({ before, after, aspectRatio = "16/9", objectPosition }: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPos(percent);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  const aspectClass = aspectRatio === "16/9" ? "aspect-[4/3] md:aspect-[16/9]" : "aspect-[4/3]";

  return (
    <div 
      ref={containerRef}
      className={`relative w-full ${aspectClass} overflow-hidden rounded-2xl shadow-2xl border border-border/50 select-none group touch-none`}
      onMouseMove={(e) => isDragging && handleMove(e.clientX)}
      onTouchMove={(e) => {
        if (isDragging) {
          e.preventDefault();
          handleMove(e.touches[0].clientX);
        }
      }}
    >
      {/* After image (Background) */}
      <img 
        src={after} 
        alt="After repair" 
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={objectPosition ? { objectPosition } : undefined}
      />
      
      {/* Before image (Foreground, clipped) */}
      <img
        src={before}
        alt="Before repair"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)`, ...(objectPosition ? { objectPosition } : {}) }}
      />
      
      {/* Drag handle line */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white pointer-events-none z-10 shadow-[0_0_15px_rgba(0,0,0,0.4)]"
        style={{ left: `${sliderPos}%` }}
      >
        {/* Handle button */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.25)] flex items-center justify-center text-primary cursor-ew-resize hover:scale-110 hover:bg-muted transition-all active:scale-95 z-20"
          onMouseDown={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onTouchStart={(e) => {
            setIsDragging(true);
          }}
          style={{ pointerEvents: 'auto' }}
        >
          <ChevronsLeftRight className="w-6 h-6" />
        </div>
      </div>
      
      {/* Badges */}
      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-full tracking-wider z-10 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100 shadow-md">
        BEFORE
      </div>
      <div className="absolute top-4 right-4 bg-accent/90 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-full tracking-wider z-10 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100 shadow-md">
        AFTER
      </div>
    </div>
  );
}
