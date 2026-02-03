"use client";

import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import dynamic from 'next/dynamic';

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

// Floating Hearts
function FloatingHearts() {
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {[...Array(15)].map((_, i) => (
                <div
                    key={i}
                    className="floating-heart absolute text-2xl md:text-4xl"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 6}s`,
                        animationDuration: `${4 + Math.random() * 4}s`,
                    }}
                >
                    {['💖', '💗', '💕', '💜', '🩷'][Math.floor(Math.random() * 5)]}
                </div>
            ))}
        </div>
    );
}

// Particles
function ParticlesBackground() {
    return (
        <div className="particles-bg">
            {[...Array(20)].map((_, i) => (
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

export default function LoveLetterPage() {
    const [isMounted, setIsMounted] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showLetter, setShowLetter] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        setIsPlaying(true);

        // Celebration confetti
        const colors = ['#FF69B4', '#FFB6C1', '#DDA0DD', '#FF6B6B'];

        const interval = setInterval(() => {
            confetti({
                particleCount: 20,
                angle: Math.random() * 360,
                spread: 60,
                origin: { x: Math.random(), y: Math.random() * 0.5 },
                colors: colors
            });
        }, 3000);

        // Show letter with delay
        setTimeout(() => setShowLetter(true), 500);

        return () => clearInterval(interval);
    }, []);

    if (!isMounted) return null;

    return (
        <main className="min-h-screen relative overflow-hidden py-12 px-4">
            <ParticlesBackground />
            <FloatingHearts />

            {/* Background Music */}
            <div className="hidden">
                <ReactPlayer
                    url="https://www.youtube.com/watch?v=450p7goxZqg"
                    playing={isPlaying}
                    volume={0.4}
                    loop
                />
            </div>

            <div className="relative z-10 w-full flex flex-col items-center px-4">
                {/* Header */}
                <div className={`text-center mb-12 transition-all duration-1000 ${showLetter ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="heartbeat inline-block mb-6">
                        <span className="text-7xl md:text-8xl">💍</span>
                    </div>
                    <h1
                        className="text-4xl md:text-6xl font-bold glow-text-pink mb-4"
                        style={{ fontFamily: 'var(--font-playfair)', color: '#FF6B6B' }}
                    >
                        She Said YES! 💖
                    </h1>
                    <p
                        className="text-xl md:text-2xl"
                        style={{ fontFamily: 'var(--font-dancing)', color: '#DA70D6' }}
                    >
                        And now, a letter from my heart to yours...
                    </p>
                </div>

                {/* Love Letter */}
                <div
                    className={`letter-container transition-all duration-1000 delay-500 ${showLetter ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                >
                    <div className="text-center mb-8">
                        <span className="text-4xl">💌</span>
                    </div>

                    <div style={{ fontFamily: 'var(--font-dancing)' }}>
                        <p className="letter-text mb-6" style={{ color: '#FF6B6B' }}>
                            My Dearest Love,
                        </p>

                        <p className="letter-text mb-6">
                            From the very first moment our paths crossed, I felt something rare and beautiful begin.
                            What started on April 29, 2022 slowly turned into the most meaningful journey of my life,
                            and every year since has only shown me how special what we share truly is.
                        </p>

                        <p className="letter-text mb-6">
                            You've seen me at my weakest and stood by me through my lowest moments,
                            believing in me even when I struggled to believe in myself. Your support, your patience,
                            and the way you always find it in your heart to forgive me have taught me what real love looks like.
                            We've been through tough times, faced challenges that could have pulled us apart,
                            yet we never let go of each other, and that strength means everything to me.
                        </p>

                        <p className="letter-text mb-6">
                            Every day with you feels like a blessing I never want to take for granted.
                            You are my best friend, my safe place, and my constant. With you, even the hardest moments
                            turned into lessons, and the simplest ones became memories I'll always hold close.
                        </p>

                        <p className="letter-text mb-8">
                            As we move toward completing four beautiful years together, I want you to know this with all my heart.
                            I love you more than words can ever fully express. I promise to keep choosing you, supporting you,
                            and loving you through everything, always and forever. You are my everything.
                        </p>

                        <div className="text-right">
                            <p className="letter-text mb-2" style={{ color: '#DA70D6' }}>
                                Forever Yours,
                            </p>
                            <p
                                className="text-3xl md:text-4xl glow-text-pink"
                                style={{ fontFamily: 'var(--font-dancing)', color: '#FF6B6B' }}
                            >
                                Your Pra❤️
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer Message */}
                <div
                    className={`text-center mt-12 transition-all duration-1000 delay-1000 ${showLetter ? 'opacity-100' : 'opacity-0'}`}
                >
                    <p
                        className="text-2xl md:text-3xl glow-text-purple"
                        style={{ fontFamily: 'var(--font-playfair)', color: '#DA70D6' }}
                    >
                        I Love You More Than Words Could Ever Say
                    </p>
                    <div className="mt-8 flex justify-center gap-4 text-4xl">
                        <span className="heartbeat" style={{ animationDelay: '0s' }}>💖</span>
                        <span className="heartbeat" style={{ animationDelay: '0.2s' }}>💗</span>
                        <span className="heartbeat" style={{ animationDelay: '0.4s' }}>💕</span>
                        <span className="heartbeat" style={{ animationDelay: '0.6s' }}>💜</span>
                        <span className="heartbeat" style={{ animationDelay: '0.8s' }}>💖</span>
                    </div>
                </div>
            </div>
        </main>
    );
}
