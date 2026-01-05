import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgress = () => {
  // 1. Get the scroll percentage (value between 0 and 1)
  const { scrollYProgress } = useScroll();
  
  // 2. Attach a spring for a smooth, high-end feel
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      style={{
        scaleX,
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '4px', // Minimalist thickness
        background: 'linear-gradient(90deg, #fae52bff, #0730d1ff)', // Gold to Blue
        transformOrigin: 'left', // Crucial: ensures it grows from the left side
        zIndex: 100000, // Stays above everything (Top Bar, Header, etc.)
      }}
    />
  );
};

export default ScrollProgress;