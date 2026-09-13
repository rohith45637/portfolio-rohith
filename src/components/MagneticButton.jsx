import React, { useRef, useState } from 'react';

export default function MagneticButton({ children, className = '', href, download, onClick, target, rel, ...props }) {
  const btnRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    // Disable magnetic effect on touch or when reduced motion is preferred
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Subtle magnetic pull: max 6px
    const distanceX = (e.clientX - centerX) * 0.15;
    const distanceY = (e.clientY - centerY) * 0.15;

    const clampedX = Math.max(-6, Math.min(6, distanceX));
    const clampedY = Math.max(-6, Math.min(6, distanceY));

    setOffset({ x: clampedX, y: clampedY });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const Component = href ? 'a' : 'button';

  return (
    <div
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: offset.x === 0 && offset.y === 0 ? 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)' : 'transform 0.08s ease-out',
      }}
      className="inline-block will-change-transform"
    >
 <Component
 href={href}
 download={download}
 onClick={onClick}
 target={target}
 rel={rel}
 className={className}
 {...props}
 >
 {children}
 </Component>
 </div>
 );
}
