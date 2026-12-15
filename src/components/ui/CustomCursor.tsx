import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [targetPos, setTargetPos] = useState({ x: -200, y: -200 });
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Disable on touch devices and screen widths below desktop (1024px)
    const checkTouch = () => {
      const isTouch =
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia('(pointer: coarse)').matches ||
        window.innerWidth < 1024;
      setIsTouchDevice(isTouch);
      return isTouch;
    };

    if (checkTouch()) return;

    const handleResize = () => {
      checkTouch();
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (checkTouch()) return;
      setIsVisible(true);
      setTargetPos({ x: e.clientX, y: e.clientY });

      // Check if hovering interactive 3D or custom target
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest('[data-cursor]');
      if (interactive) {
        const text = interactive.getAttribute('data-cursor') || '';
        setCursorText(text);
        setIsHovered(true);
      } else if (target.closest('button, a, input, select, [role="button"]')) {
        setCursorText('');
        setIsHovered(true);
      } else {
        setCursorText('');
        setIsHovered(false);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Smooth lag animation
    let animationFrameId: number;
    const updateCursor = () => {
      setPos((prev) => ({
        x: prev.x + (targetPos.x - prev.x) * 0.22,
        y: prev.y + (targetPos.y - prev.y) * 0.22
      }));
      animationFrameId = requestAnimationFrame(updateCursor);
    };

    animationFrameId = requestAnimationFrame(updateCursor);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (isTouchDevice || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none">
      {/* Outer Ring */}
      <div
        className="absolute rounded-full border transition-[width,height,background-color,border-color] duration-200 ease-out flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          width: cursorText ? '84px' : isHovered ? '46px' : '28px',
          height: cursorText ? '84px' : isHovered ? '46px' : '28px',
          borderColor: isHovered ? 'rgba(180, 154, 117, 0.75)' : 'rgba(255, 255, 255, 0.25)',
          backgroundColor: cursorText ? 'rgba(9, 9, 9, 0.85)' : isHovered ? 'rgba(180, 154, 117, 0.12)' : 'transparent',
          backdropFilter: cursorText ? 'blur(8px)' : 'none'
        }}
      >
        {cursorText && (
          <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#B49A75] text-center font-bold px-1 animate-fadeIn">
            {cursorText}
          </span>
        )}
      </div>

      {/* Center Dot */}
      <div
        className="absolute w-1.5 h-1.5 bg-[#B49A75] rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-75"
        style={{
          left: `${targetPos.x}px`,
          top: `${targetPos.y}px`,
          opacity: cursorText ? 0 : 1
        }}
      />
    </div>
  );
};
