import { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let animationFrameId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) setIsVisible(true);

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) ${isHovered ? 'scale(1.6)' : 'scale(1)'}`;
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) ${isHovered ? 'scale(1.35)' : 'scale(1)'}`;
      animationFrameId = requestAnimationFrame(animate);
    };

    const onMouseOver = (e) => {
      if (e.target.closest('a, button, [role="button"], input, select, textarea, .cursor-hover, [data-hoverable]')) {
        setIsHovered(true);
      }
    };

    const onMouseOut = (e) => {
      if (e.target.closest('a, button, [role="button"], input, select, textarea, .cursor-hover, [data-hoverable]')) {
        setIsHovered(false);
      }
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    document.documentElement.addEventListener('mouseenter', onMouseEnter);

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      document.documentElement.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isVisible, isHovered]);

  return (
    <>
      {/* Luminous Core Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-3 h-3 rounded-full pointer-events-none z-[99999] transition-opacity duration-200 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          backgroundColor: '#00F0FF',
          boxShadow: '0 0 10px #00F0FF, 0 0 20px rgba(0, 240, 255, 0.9)',
          willChange: 'transform',
        }}
      />
      {/* Smooth Trailing Spider Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 w-9 h-9 rounded-full pointer-events-none z-[99998] transition-all duration-200 ease-out ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          border: isHovered ? '2px solid #FF0055' : '1.5px solid rgba(0, 240, 255, 0.7)',
          backgroundColor: isHovered ? 'rgba(255, 0, 85, 0.12)' : 'rgba(0, 240, 255, 0.03)',
          boxShadow: isHovered
            ? '0 0 25px rgba(255, 0, 85, 0.6), inset 0 0 12px rgba(255, 0, 85, 0.25)'
            : '0 0 16px rgba(0, 240, 255, 0.25)',
          willChange: 'transform',
        }}
      />
    </>
  );
}

