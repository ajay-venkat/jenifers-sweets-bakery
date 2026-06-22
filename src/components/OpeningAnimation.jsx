import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

export const OpeningAnimation = ({ onComplete }) => {
  const containerRef = useRef();
  const imageRef = useRef();
  const textRef = useRef();
  const particlesRef = useRef();

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      }
    });

    // Initial state: Image heavily scaled up (macro shot)
    gsap.set(imageRef.current, { scale: 2.5, opacity: 0 });
    gsap.set(textRef.current, { opacity: 0, y: 30 });
    gsap.set(particlesRef.current, { opacity: 0 });

    // Fade in image
    tl.to(imageRef.current, {
      opacity: 1,
      duration: 1.5,
      ease: "power2.inOut"
    });

    // Slow cinematic zoom out
    tl.to(imageRef.current, {
      scale: 1,
      duration: 4,
      ease: "power1.inOut"
    }, "-=1");

    // Fade in particles and text
    tl.to([particlesRef.current, textRef.current], {
      opacity: 1,
      y: 0,
      duration: 1.5,
      stagger: 0.3,
      ease: "power2.out"
    }, "-=3");

    // Hold for a moment to let them appreciate the realism
    tl.to({}, { duration: 1.5 });

    // Portal exit transition: Zoom way in and fade to white
    tl.to(imageRef.current, {
      scale: 4,
      opacity: 0,
      duration: 1.5,
      ease: "power4.in"
    });
    
    tl.to(textRef.current, {
      opacity: 0,
      scale: 1.5,
      duration: 1,
      ease: "power3.in"
    }, "-=1.5");

    tl.to(containerRef.current, {
      opacity: 0,
      duration: 1,
      ease: "power2.inOut"
    }, "-=0.5");

  }, [onComplete]);

  return (
    <div 
      ref={containerRef} 
      className="portal-overlay" 
      style={{ 
        background: '#000', 
        position: 'fixed', 
        top: 0, left: 0, width: '100vw', height: '100vh', 
        zIndex: 9999, overflow: 'hidden' 
      }}
    >
      {/* High-quality realistic background image */}
      <div 
        ref={imageRef}
        style={{
          position: 'absolute',
          top: 0, left: 0, width: '100%', height: '100%',
          backgroundImage: 'url(https://images.unsplash.com/photo-1557308536-ee471ef2c390?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.7)'
        }}
      />
      
      {/* Sparkle/Particle layer overlay (CSS based) */}
      <div 
        ref={particlesRef}
        style={{
          position: 'absolute',
          top: 0, left: 0, width: '100%', height: '100%',
          background: 'radial-gradient(circle, rgba(234, 77, 128, 0.2) 0%, rgba(0,0,0,0.6) 100%)',
          pointerEvents: 'none',
          mixBlendMode: 'screen'
        }}
      />

      {/* Cinematic Text overlay */}
      <div 
        ref={textRef}
        style={{
          position: 'relative',
          zIndex: 10,
          textAlign: 'center',
          color: '#fff',
          fontFamily: 'var(--font-serif)',
          textShadow: '0 4px 20px rgba(0,0,0,0.8)'
        }}
      >
        <h1 style={{ fontSize: '4rem', letterSpacing: '6px', marginBottom: '10px', color: '#fff' }}>JENIFER'S</h1>
        <p style={{ fontSize: '1.5rem', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--color-primary)' }}>
          Sweets & Bakery
        </p>
      </div>
    </div>
  );
};

export default OpeningAnimation;
