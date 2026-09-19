import React, { useEffect, useRef, useState } from 'react';

const BASE = 'rgba(255, 255, 255, 0.045)';

/**
 * Gradient generator for section watermark light sweeps.
 * - Base visual opacity: ~4.5% (within 3–7% spec)
 * - Local sweep illumination: ~22–26% brightness (within 15–25% spec)
 * - Thin light band centered at 50% across a 350% background width
 */
function getWatermarkGradient(theme) {
  switch (theme) {
    case 'blue-cyan':
      // ABOUT, EXPERIENCE, RESUME: Blue (#4F7CFF) → Cyan (#22D3EE)
      return `linear-gradient(90deg, 
        ${BASE} 0%, 
        ${BASE} 40%, 
        rgba(79, 124, 255, 0.12) 45%, 
        rgba(79, 124, 255, 0.22) 48%, 
        rgba(34, 211, 238, 0.26) 51%, 
        rgba(34, 211, 238, 0.12) 55%, 
        ${BASE} 60%, 
        ${BASE} 100%)`;

    case 'blue-violet':
      // PROJECTS, EDUCATION: Blue (#4F7CFF) → Violet (#8B5CF6)
      return `linear-gradient(90deg, 
        ${BASE} 0%, 
        ${BASE} 40%, 
        rgba(79, 124, 255, 0.12) 45%, 
        rgba(79, 124, 255, 0.22) 48%, 
        rgba(139, 92, 246, 0.26) 51%, 
        rgba(139, 92, 246, 0.12) 55%, 
        ${BASE} 60%, 
        ${BASE} 100%)`;

    case 'cyan-blue':
      // INTERNSHIPS: Cyan (#22D3EE) → Blue (#4F7CFF)
      return `linear-gradient(90deg, 
        ${BASE} 0%, 
        ${BASE} 40%, 
        rgba(34, 211, 238, 0.12) 45%, 
        rgba(34, 211, 238, 0.22) 48%, 
        rgba(79, 124, 255, 0.26) 51%, 
        rgba(79, 124, 255, 0.12) 55%, 
        ${BASE} 60%, 
        ${BASE} 100%)`;

    case 'cyan-violet':
      // LABS: Cyan (#22D3EE) → Violet (#8B5CF6)
      return `linear-gradient(90deg, 
        ${BASE} 0%, 
        ${BASE} 40%, 
        rgba(34, 211, 238, 0.12) 45%, 
        rgba(34, 211, 238, 0.22) 48%, 
        rgba(139, 92, 246, 0.26) 51%, 
        rgba(139, 92, 246, 0.12) 55%, 
        ${BASE} 60%, 
        ${BASE} 100%)`;

    case 'violet-blue':
      // SKILLS: Violet (#8B5CF6) → Blue (#4F7CFF)
      return `linear-gradient(90deg, 
        ${BASE} 0%, 
        ${BASE} 40%, 
        rgba(139, 92, 246, 0.12) 45%, 
        rgba(139, 92, 246, 0.22) 48%, 
        rgba(79, 124, 255, 0.26) 51%, 
        rgba(79, 124, 255, 0.12) 55%, 
        ${BASE} 60%, 
        ${BASE} 100%)`;

    case 'violet-magenta':
      // CERTIFICATIONS, ACHIEVEMENTS: Violet (#8B5CF6) → Magenta (#D946EF)
      return `linear-gradient(90deg, 
        ${BASE} 0%, 
        ${BASE} 40%, 
        rgba(139, 92, 246, 0.12) 45%, 
        rgba(139, 92, 246, 0.22) 48%, 
        rgba(217, 70, 239, 0.26) 51%, 
        rgba(217, 70, 239, 0.12) 55%, 
        ${BASE} 60%, 
        ${BASE} 100%)`;

    case 'blue-cyan-violet':
      // CONTACT: Blue (#4F7CFF) → Cyan (#22D3EE) → Violet (#8B5CF6)
      return `linear-gradient(90deg, 
        ${BASE} 0%, 
        ${BASE} 40%, 
        rgba(79, 124, 255, 0.12) 44%, 
        rgba(79, 124, 255, 0.22) 47%, 
        rgba(34, 211, 238, 0.26) 50%, 
        rgba(139, 92, 246, 0.22) 53%, 
        rgba(139, 92, 246, 0.12) 56%, 
        ${BASE} 60%, 
        ${BASE} 100%)`;

    default:
      return `linear-gradient(90deg, 
        ${BASE} 0%, 
        ${BASE} 40%, 
        rgba(79, 124, 255, 0.12) 45%, 
        rgba(34, 211, 238, 0.26) 50%, 
        rgba(79, 124, 255, 0.12) 55%, 
        ${BASE} 60%, 
        ${BASE} 100%)`;
  }
}

/**
 * Responsive font sizing tailored to word length to guarantee zero horizontal overflow
 * on mobile, tablet, and desktop while maintaining large typography.
 */
function getFontSizeClass(text) {
  const len = text.length;
  if (len <= 5) {
    // ABOUT (5), LABS (4)
    return 'text-[14vw] sm:text-[15vw] md:text-[14vw] lg:text-[13vw]';
  }
  if (len <= 7) {
    // SKILLS (6), RESUME (6), CONTACT (7)
    return 'text-[12vw] sm:text-[13vw] md:text-[12vw] lg:text-[11vw]';
  }
  if (len <= 9) {
    // PROJECTS (8), EDUCATION (9)
    return 'text-[10vw] sm:text-[11vw] md:text-[10vw] lg:text-[9vw]';
  }
  if (len <= 11) {
    // INTERNSHIPS (11), EXPERIENCE (10)
    return 'text-[8.5vw] sm:text-[9vw] md:text-[8.5vw] lg:text-[8vw]';
  }
  // ACHIEVEMENTS (12), CERTIFICATIONS (14)
  return 'text-[6.8vw] sm:text-[7.2vw] md:text-[6.8vw] lg:text-[6.2vw]';
}

export default function SectionWatermark({ text, theme = 'blue-cyan', customSize = '' }) {
  const containerRef = useRef(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Observe the containing section element so activation mirrors user's scroll position
    const target = el.parentElement || el;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsActive(entry.isIntersecting);
      },
      {
        // Triggers active when at least 12% of the section is visible in the viewport
        threshold: 0.12,
      }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const gradient = getWatermarkGradient(theme);
  const sizeClass = customSize || getFontSizeClass(text);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0"
      aria-hidden="true"
    >
      <span
        className={`section-watermark-text ${sizeClass} ${isActive ? 'is-active' : ''}`}
        style={{
          backgroundImage: gradient,
          WebkitBackgroundImage: gradient,
        }}
      >
        {text}
      </span>
    </div>
  );
}
