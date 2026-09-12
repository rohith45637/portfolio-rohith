import React, { useEffect, useRef, useState } from 'react';

export default function Statement({ 
  primary = "SECURITY IS NOT A FEATURE.",
  secondary = "IT IS THE FOUNDATIONAL ARCHITECTURE." 
}) {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.25 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="py-24 sm:py-32 relative overflow-hidden flex items-center justify-center text-center px-4"
    >
      {/* Background Low Opacity Ambient Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden opacity-[0.03]">
        <span className="text-8xl sm:text-9xl md:text-[14rem] font-extrabold tracking-tighter text-white font-mono whitespace-nowrap">
          SYSTEM_SECURE
        </span>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto space-y-4">
        <p className="text-xs font-mono text-[#22D3EE] tracking-widest uppercase">
          // CORE PHILOSOPHY
        </p>

        <h2 className={`text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#F5F5F5] leading-tight transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          {primary}
        </h2>

        <p className={`text-base sm:text-xl font-mono text-[#A1A1AA] transition-all duration-1000 delay-300 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}>
          {secondary}
        </p>
      </div>
    </section>
  );
}
