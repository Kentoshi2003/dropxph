import { useEffect, useRef, ReactNode } from 'react';

interface ParallaxSectionProps {
  children: ReactNode;
  backgroundImage: string;
  speed?: number; // 0 to 1, where 1 is fixed and 0 is normal scroll
  className?: string;
  overlayColor?: string;
}

export function ParallaxSection({ 
  children, 
  backgroundImage, 
  speed = 0.5, 
  className = "",
  overlayColor = "rgba(0,0,0,0.5)"
}: ParallaxSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const scrolled = window.scrollY;
      const sectionTop = sectionRef.current.offsetTop;
      const sectionHeight = sectionRef.current.offsetHeight;
      
      // Only animate if in view
      if (scrolled + window.innerHeight > sectionTop && scrolled < sectionTop + sectionHeight) {
        const yPos = (scrolled - sectionTop) * speed;
        sectionRef.current.style.backgroundPositionY = `${yPos}px`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <div 
      ref={sectionRef}
      className={`relative overflow-hidden bg-cover bg-center ${className}`}
      style={{ 
        backgroundImage: `url(${backgroundImage})`,
        // We set initial position to center or top?? 
        // Background-attachment fixed is simpler but has mobile issues. 
        // Using JS for background-position-y.
        backgroundAttachment: 'scroll', 
      }}
    >
      <div 
        className="absolute inset-0" 
        style={{ backgroundColor: overlayColor }}
      />
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
}
