"use client";

import { useState, useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import { useRouter } from "next/navigation";

// Floating Particles Component
function ParticlesBackground() {
  return (
    <div className="particles-bg">
      {[...Array(25)].map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${10 + Math.random() * 10}s`,
          }}
        />
      ))}
    </div>
  );
}

// Hero Section
function HeroSection({ onScroll }) {
  return (
    <section className="section relative">
      <div className="fade-in flex flex-col items-center text-center z-10">
        {/* Big Heart */}
        <div className="heartbeat mb-6">
          <span className="text-8xl md:text-9xl">💖</span>
        </div>

        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold glow-text-pink"
          style={{ fontFamily: 'var(--font-playfair)', color: '#FF6B6B' }}
        >
          In every universe,
        </h1>
        <h2
          className="mt-4 text-3xl md:text-5xl lg:text-6xl font-semibold glow-text-purple"
          style={{ fontFamily: 'var(--font-playfair)', color: '#DA70D6' }}
        >
          my heart chose you.
        </h2>

        <p
          className="mt-8 text-lg md:text-xl max-w-2xl glass-card px-8 py-4"
          style={{ fontFamily: 'var(--font-inter)', color: '#666' }}
        >
          A love story written in the stars, sealed with every heartbeat.
        </p>
      </div>

      <button
        onClick={onScroll}
        className="scroll-indicator opacity-70 hover:opacity-100 transition-opacity cursor-pointer bg-transparent border-none"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-sm" style={{ color: '#FF69B4' }}>Scroll to begin</span>
          <span className="text-2xl" style={{ color: '#FF69B4' }}>↓</span>
        </div>
      </button>
    </section>
  );
}

// Story Section with Typewriter
function StorySection() {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const storyRef = useRef(null);

  const fullStory = `From the moment I saw you, something magical happened. Like two constellations destined to align, we found each other. You became my light in the darkness, my strength when I'm weak, my reason to smile every single day. Every moment with you feels infinite, precious, perfect. This isn't just love... it's our destiny written in the stars.`;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.3 }
    );

    if (storyRef.current) {
      observer.observe(storyRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (hasStarted && currentIndex < fullStory.length) {
      const timer = setTimeout(() => {
        setDisplayText(fullStory.slice(0, currentIndex + 1));
        setCurrentIndex(prev => prev + 1);
      }, 35);
      return () => clearTimeout(timer);
    }
  }, [hasStarted, currentIndex, fullStory]);

  return (
    <section ref={storyRef} className="section">
      <div className="max-w-4xl mx-auto text-center px-4">
        <h2
          className="text-3xl md:text-4xl font-bold mb-12 glow-text-pink"
          style={{ fontFamily: 'var(--font-playfair)', color: '#FF6B6B' }}
        >
          Our Story 💕
        </h2>

        <div className="glass-card p-8 md:p-12 relative">
          <div className="absolute -left-2 top-4 text-5xl opacity-40" style={{ color: '#FF69B4' }}>"</div>
          <p
            className="text-xl md:text-2xl leading-relaxed"
            style={{ fontFamily: 'var(--font-dancing)', color: '#666' }}
          >
            {displayText}
            <span className="typewriter-cursor" />
          </p>
          <div className="absolute -right-2 bottom-4 text-5xl opacity-40" style={{ color: '#FF69B4' }}>"</div>
        </div>
      </div>
    </section>
  );
}


// Emotional Build-up Section
function EmotionalSection() {
  const quotes = [
    "You are my greatest adventure.",
    "With you, I am home.",
    "My heart beats only for you.",
    "You are my forever.",
    "Every love story is beautiful, but ours is my favorite.",
  ];

  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex(prev => (prev + 1) % quotes.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [quotes.length]);

  return (
    <section className="section">
      <div className="text-center">
        <div className="heartbeat mb-8">
          <span className="text-8xl md:text-9xl">💗</span>
        </div>

        <p
          className="text-3xl md:text-5xl transition-all duration-700 glow-text-pink"
          style={{ fontFamily: 'var(--font-dancing)', color: '#FF6B6B' }}
        >
          {quotes[quoteIndex]}
        </p>
      </div>
    </section>
  );
}

// Final Proposal Section
function ProposalSection({ onYes, onNo, noPosition }) {
  return (
    <section className="section gradient-proposal">
      <div className="text-center fade-in">
        <h2
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 glow-text-purple"
          style={{ fontFamily: 'var(--font-playfair)', color: '#DA70D6' }}
        >
          Will you be
        </h2>
        <h2
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-12 glow-text-pink"
          style={{ fontFamily: 'var(--font-playfair)', color: '#FF6B6B' }}
        >
          my Valentine? 💖
        </h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 mt-8 relative">
          <button
            onClick={onYes}
            className="btn-yes heartbeat"
          >
            YES 💖
          </button>

          <button
            onClick={onNo}
            className="btn-no"
            style={{
              transform: `translate(${noPosition.x}px, ${noPosition.y}px)`,
              transition: 'transform 0.3s ease'
            }}
            onMouseEnter={onNo}
          >
            No...
          </button>
        </div>
      </div>
    </section>
  );
}

// Main Page Component
export default function ValentinePage() {
  const [isMounted, setIsMounted] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const router = useRouter();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleYes = () => {
    // Epic confetti explosion
    const colors = ['#FF69B4', '#FFB6C1', '#DDA0DD', '#FF6B6B', '#ffffff'];

    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.6 },
      colors: colors
    });

    // Multiple confetti bursts
    setTimeout(() => {
      confetti({
        particleCount: 100,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
    }, 200);

    setTimeout(() => {
      confetti({
        particleCount: 100,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });
    }, 400);

    // Navigate to love letter page after confetti
    setTimeout(() => {
      router.push('/love-letter');
    }, 1500);
  };

  const handleNo = () => {
    // Move No button to random position
    const x = (Math.random() - 0.5) * 300;
    const y = (Math.random() - 0.5) * 200;
    setNoPosition({ x, y });
  };

  const scrollToStory = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  if (!isMounted) return null;

  return (
    <main className="relative">
      <ParticlesBackground />

      <HeroSection onScroll={scrollToStory} />
      <StorySection />

      <EmotionalSection />
      <ProposalSection
        onYes={handleYes}
        onNo={handleNo}
        noPosition={noPosition}
      />
    </main>
  );
}
