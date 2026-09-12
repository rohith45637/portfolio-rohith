import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

export default function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        const scrollPercent = (totalScroll / windowHeight) * 100;
        setScrollProgress(scrollPercent);
      }
      setShowBackToTop(totalScroll > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Cyber Telemetry Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-[2.5px] z-50 bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#00F0FF] via-[#0A84FF] to-[#8B5CF6] transition-all duration-75 ease-out shadow-[0_0_8px_#00F0FF]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#0D1424]/90 border border-[#00F0FF]/40 text-[#00F0FF] hover:bg-[#00F0FF] hover:text-[#070A10] shadow-[0_4px_20px_rgba(0,240,255,0.3)] transition-all duration-200 transform hover:scale-110 active:scale-95"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}
    </>
  );
}
