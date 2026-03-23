import React, { useState, useEffect, useRef } from 'react';

const BeeCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);
  const requestRef = useRef();
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const createParticle = (x, y) => {
    const isGlitter = Math.random() > 0.7;
    return {
      id: Math.random(),
      x: x + (Math.random() - 0.5) * 15,
      y: y + (Math.random() - 0.5) * 15,
      vx: (Math.random() - 0.5) * 2.5,
      vy: Math.random() * 2 + 0.5,
      size: isGlitter ? Math.random() * 5 + 3 : Math.random() * 3 + 1,
      life: 1,
      color: isGlitter ? '#fffbeb' : '#fbbf24',
      glow: isGlitter ? '0 0 12px #fff' : '0 0 8px #f59e0b',
      rotation: Math.random() * 360,
      rv: (Math.random() - 0.5) * 10,
    };
  };

  const updateParticles = () => {
    setParticles((prevParticles) => {
      const newParticles = [...prevParticles];
      // More intensive spawning for "glittery" feel
      if (Math.random() > 0.1) {
        newParticles.push(createParticle(mouseRef.current.x, mouseRef.current.y));
      }

      return newParticles
        .map((p) => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy,
          rotation: p.rotation + p.rv,
          life: p.life - 0.015,
        }))
        .filter((p) => p.life > 0);
    });

    requestRef.current = requestAnimationFrame(updateParticles);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(updateParticles);
    return () => cancelAnimationFrame(requestRef.current);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {/* Background Glow following bee */}
      <div 
        className="absolute w-40 h-40 bg-honey-500/10 rounded-full blur-[60px]"
        style={{
          left: mousePos.x - 80,
          top: mousePos.y - 80,
          transition: 'left 0.15s ease-out, top 0.15s ease-out'
        }}
      />

      {/* Golden Dust Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: p.glow,
            opacity: p.life,
            transform: `rotate(${p.rotation}deg) scale(${p.life})`,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }}
        />
      ))}

      {/* Enhanced Honey Bee Cursor */}
      <div
        className="absolute transition-transform duration-100 ease-out"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          transform: `translate(-50%, -50%) rotate(${(mouseRef.current.x - mousePos.x) * 2}deg)`,
        }}
      >
        <svg
          width="50"
          height="50"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_0_15px_rgba(251,191,36,0.9)]"
        >
          <defs>
            <linearGradient id="bee-body" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <radialGradient id="wing-gradient">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.8)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0.1)" />
            </radialGradient>
          </defs>

          {/* Wings - Left Upper */}
          <path
            d="M50 40 C20 10 5 25 10 50 C15 70 40 60 50 50"
            fill="url(#wing-gradient)"
            stroke="white"
            strokeWidth="0.5"
            className="animate-wing-left"
            style={{ animationDuration: '0.08s' }}
          />
          {/* Wings - Left Lower */}
          <path
            d="M50 50 C30 65 20 75 25 85 C30 95 45 80 50 70"
            fill="rgba(255, 255, 255, 0.2)"
            className="animate-wing-left"
            style={{ animationDuration: '0.12s', animationDelay: '0.05s' }}
          />
          
          {/* Wings - Right Upper */}
          <path
            d="M50 40 C80 10 95 25 90 50 C85 70 60 60 50 50"
            fill="url(#wing-gradient)"
            stroke="white"
            strokeWidth="0.5"
            className="animate-wing-right"
            style={{ animationDuration: '0.08s' }}
          />
          {/* Wings - Right Lower */}
          <path
            d="M50 50 C70 65 80 75 75 85 C70 95 55 80 50 70"
            fill="rgba(255, 255, 255, 0.2)"
            className="animate-wing-right"
            style={{ animationDuration: '0.12s', animationDelay: '0.05s' }}
          />

          {/* Bee Body (Thorax & Abdomen) */}
          <ellipse cx="50" cy="55" rx="14" ry="22" fill="url(#bee-body)" />
          
          {/* Stripes */}
          <path d="M37 45 Q50 42 63 45" stroke="#451a03" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M35 55 Q50 52 65 55" stroke="#451a03" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M38 65 Q50 62 62 65" stroke="#451a03" strokeWidth="4" strokeLinecap="round" fill="none" />
          
          {/* Head */}
          <circle cx="50" cy="35" r="10" fill="#f59e0b" />
          <circle cx="46" cy="33" r="2.5" fill="#000" />
          <circle cx="54" cy="33" r="2.5" fill="#000" />
          
          {/* Antennae */}
          <path d="M44 28 Q40 15 32 18" stroke="#451a03" strokeWidth="1.5" fill="none" />
          <path d="M56 28 Q60 15 68 18" stroke="#451a03" strokeWidth="1.5" fill="none" />
          
          {/* Little stinger */}
          <path d="M50 77 L50 85" stroke="#451a03" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};

export default BeeCursor;
