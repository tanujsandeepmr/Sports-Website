import React, { useEffect, useRef, useState } from "react";
import "../Styles/StatsCounter.css";

const CounterCard = ({ icon, target, label }) => {
  const [count, setCount] = useState(0);
  const [startCount, setStartCount] = useState(false);
  const ref = useRef();

  // Detect scroll into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Counter animation
  useEffect(() => {
    if (!startCount) return;

    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 20);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 20);

    return () => clearInterval(timer);
  }, [startCount, target]);

  return (
    <div className="counter-card" ref={ref}>
      <div className="icon">{icon}</div>
      <h2>{count}</h2>
      <p>{label}</p>
    </div>
  );
};

const StatsCounter = () => {
  return (
    <div className="stats-section">
      <CounterCard icon="👤" target={615} label="Players" />
      <CounterCard icon="🏅" target={70} label="Coaches" />
    </div>
  );
};

export default StatsCounter;