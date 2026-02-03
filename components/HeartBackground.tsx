
import React, { useEffect, useState } from 'react';

const HeartBackground: React.FC = () => {
  const [hearts, setHearts] = useState<{ id: number; left: string; size: string; duration: string }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart = {
        id: Date.now(),
        left: `${Math.random() * 100}%`,
        size: `${Math.random() * (30 - 10) + 10}px`,
        duration: `${Math.random() * (10 - 5) + 5}s`,
      };
      setHearts((prev) => [...prev.slice(-20), newHeart]);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="heart text-rose-300 opacity-60"
          style={{
            left: heart.left,
            fontSize: heart.size,
            animationDuration: heart.duration,
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
};

export default HeartBackground;
