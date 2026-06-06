import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorGlow() {
  const [isMobile, setIsMobile] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isTextInputHovered, setIsTextInputHovered] = useState(false);
  const [cursorText, setCursorText] = useState('');

  // Mouse position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for cursor trail
  const springConfig = { damping: 40, stiffness: 350, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  // Ambient background spotlight position (slower spring)
  const glowX = useSpring(mouseX, { damping: 60, stiffness: 120 });
  const glowY = useSpring(mouseY, { damping: 60, stiffness: 120 });

  useEffect(() => {
    // Detect mobile/tablet
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Track hovered elements for cursor morphing
    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      
      const isInteractive = target.closest('a') || 
                            target.closest('button') || 
                            target.closest('.interactive-pill') || 
                            target.closest('[role="button"]') ||
                            target.closest('input[type="range"]');
                            
      const textHover = target.closest('.split-img-wrapper') || 
                        target.closest('.bento-card') || 
                        target.closest('.hero-title');

      const isText = target.closest('input[type="text"]') ||
                     target.closest('input[type="email"]') ||
                     target.closest('textarea');

      if (isText) {
        setIsTextInputHovered(true);
      } else {
        setIsTextInputHovered(false);
      }

      if (isInteractive || textHover) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }

      if (textHover) {
        setCursorText('VIEW');
      } else {
        setCursorText('');
      }
    };

    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  if (isMobile || isTextInputHovered) return null;

  return (
    <>
      {/* Soft Ambient Spotlight */}
      <motion.div
        className="ambient-glow-cursor"
        style={{
          left: glowX,
          top: glowY,
        }}
      />

      {/* Main Custom Cursor Dot */}
      <motion.div
        style={{
          left: cursorX,
          top: cursorY,
          position: 'fixed',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 10000,
        }}
        animate={{
          width: isHovered ? (cursorText ? 80 : 50) : 10,
          height: isHovered ? (cursorText ? 80 : 50) : 10,
          backgroundColor: isHovered ? 'rgba(255, 42, 42, 0.05)' : 'transparent',
          border: isHovered ? '1px solid #ff2a2a' : '1.5px solid #0a0a0a',
          borderRadius: '50%'
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      >
        {cursorText && (
          <span 
            style={{
              color: '#0a0a0a',
              fontSize: '10px',
              fontFamily: "'Space Mono', monospace",
              letterSpacing: '0.15em',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              width: '100%'
            }}
          >
            {cursorText}
          </span>
        )}
      </motion.div>
    </>
  );
}
