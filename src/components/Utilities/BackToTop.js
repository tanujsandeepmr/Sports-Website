import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

const BackToTop = () => {
  const { scrollYProgress } = useScroll();
  
  // Smooth out the progress value for the circle stroke
  const scrollValue = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30
  });

  // Only show the button after scrolling 15% of the page
  const opacity = useTransform(scrollYProgress, [0, 0.15], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.15], [0.5, 1]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.div
      style={{ 
        position: 'fixed', 
        /* CHANGED: Increased from 30px to 100px to sit above the SearchBot */
        bottom: '10px', 
        right: '30px', 
        zIndex: 1000,
        opacity,
        scale,
        cursor: 'pointer' 
      }}
      onClick={scrollToTop}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <svg width="60" height="60" viewBox="0 0 100 100">
        {/* Background Circle */}
        <circle
          cx="50" cy="50" r="40"
          stroke="rgba(255, 255, 255, 0.2)"
          strokeWidth="8"
          fill="rgba(26, 35, 126, 0.8)" /* PDY Blue with transparency */
        />
        {/* Progress Circle */}
        <motion.circle
          cx="50" cy="50" r="40"
          stroke="#ffb300" /* PDY Gold */
          strokeWidth="8"
          fill="none"
          strokeDasharray="0 1"
          style={{ pathLength: scrollValue }}
          strokeLinecap="round"
        />
        {/* Arrow Icon */}
        <path
          d="M30 60 L50 40 L70 60"
          fill="none"
          stroke="white"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
};

export default BackToTop;