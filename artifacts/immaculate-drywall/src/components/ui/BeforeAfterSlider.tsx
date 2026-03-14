import { useState, useRef, useEffect, useCallback } from "react";
import { ChevronsLeftRight } from "lucide-react";

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  beforeAlt?: string;
  afterAlt?: string;
  aspectRatio?: "16/9" | "4/3";
  priority?: boolean;
  beforeSrcSet?: string;
  afterSrcSet?: string;
  imageSizes?: string;
}

export function BeforeAfterSlider({ before, after, beforeAlt = "Before repair", afterAlt = "After repair", aspectRatio = "16/9", priority = false, beforeSrcSet, afterSrcSet, imageSizes }: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPos(percent);
  };

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    const step = 2;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSliderPos((prev) => Math.max(0, prev - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSliderPos((prev) => Math.min(100, prev + step));
    }
  }, []);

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
  const imgLoading = priority ? "eager" : "lazy";
  const imgFetchPriority = priority ? "high" : undefined;

  return (
    <div 
      ref={containerRef}
      role="img"
      aria-label={`Before and after comparison: ${beforeAlt} vs ${afterAlt}`}
      className={`relative w-full ${aspectClass} overflow-hidden rounded-2xl shadow-2xl border border-border/50 select-none group touch-none`}
      onMouseMove={(e) => isDragging && handleMove(e.clientX)}
      onTouchMove={(e) => {
        if (isDragging) {
          e.preventDefault();
          handleMove(e.touches[0].clientX);
        }
      }}
    >
      {!loaded && (
        <div
          className="absolute inset-0 skeleton z-20 transition-opacity duration-300"
          aria-hidden="true"
        />
      )}

      <img 
        src={after} 
        srcSet={afterSrcSet}
        sizes={imageSizes}
        alt={afterAlt}
        loading={imgLoading}
        fetchPriority={imgFetchPriority}
        width={800}
        height={aspectRatio === "16/9" ? 450 : 600}
        onLoad={() => setLoaded(true)}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none" 
      />
      
      <img
        src={before}
        srcSet={beforeSrcSet}
        sizes={imageSizes}
        alt={beforeAlt}
        loading={imgLoading}
        fetchPriority={imgFetchPriority}
        width={800}
        height={aspectRatio === "16/9" ? 450 : 600}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      />
      
      <div
        className="absolute top-0 bottom-0 w-1 bg-white pointer-events-none z-10 shadow-[0_0_15px_rgba(0,0,0,0.4)]"
        style={{ left: `${sliderPos}%` }}
      >
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.25)] flex items-center justify-center text-primary cursor-ew-resize hover:scale-110 hover:bg-muted transition-transform active:scale-95 z-20"
          tabIndex={0}
          role="slider"
          aria-label="Drag to compare before and after images"
          aria-valuenow={Math.round(sliderPos)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuetext={`Showing ${Math.round(sliderPos)}% before image`}
          onKeyDown={handleKeyDown}
          onMouseDown={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onTouchStart={() => {
            setIsDragging(true);
          }}
          style={{ pointerEvents: 'auto' }}
        >
          <ChevronsLeftRight className="w-6 h-6" />
        </div>
      </div>
      
      <span className="sr-only">Before image: {beforeAlt}. After image: {afterAlt}. Use the slider to compare.</span>
      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-full tracking-wider z-10 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100 shadow-md" aria-hidden="true">
        BEFORE
      </div>
      <div className="absolute top-4 right-4 bg-accent/90 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-full tracking-wider z-10 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100 shadow-md" aria-hidden="true">
        AFTER
      </div>
    </div>
  );
}
