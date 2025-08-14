
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LoadingPage() {
    const router = useRouter();

    useEffect(() => {
        const timer = setTimeout(() => {
            router.push('/welcome');
        }, 4000); // 4 seconds, matching the progress bar animation

        return () => clearTimeout(timer);
    }, [router]);

    return (
        <>
            <style jsx global>{`
                @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cairo:wght@300;400;600;700;900&display=swap');
                
                .loading-body {
                    font-family: 'Cairo', 'Amiri', serif;
                    overflow: hidden;
                    height: 100vh;
                    width: 100vw;
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                
                .animated-bg {
                    background: linear-gradient(-45deg, #0f172a, #1e293b, #0f766e, #134e4a, #1f2937);
                    background-size: 400% 400%;
                    animation: gradientShift 6s ease infinite;
                    position: relative;
                    overflow: hidden;
                }
                
                @keyframes gradientShift {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                
                .saudi-landmarks {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    opacity: 0.15;
                    z-index: 1;
                }
                
                .landmark {
                    position: absolute;
                    animation: landmark-float 8s ease-in-out infinite;
                }
                
                .landmark:nth-child(1) { animation-delay: 0s; }
                .landmark:nth-child(2) { animation-delay: 2s; }
                .landmark:nth-child(3) { animation-delay: 4s; }
                .landmark:nth-child(4) { animation-delay: 6s; }
                .landmark:nth-child(5) { animation-delay: 1s; }
                .landmark:nth-child(6) { animation-delay: 3s; }
                .landmark:nth-child(7) { animation-delay: 5s; }
                
                @keyframes landmark-float {
                    0%, 100% {
                        transform: translateY(0px) scale(1) rotate(0deg);
                        opacity: 0.1;
                    }
                    25% {
                        transform: translateY(-20px) scale(1.05) rotate(2deg);
                        opacity: 0.2;
                    }
                    50% {
                        transform: translateY(-10px) scale(1.1) rotate(-1deg);
                        opacity: 0.25;
                    }
                    75% {
                        transform: translateY(-15px) scale(1.03) rotate(1deg);
                        opacity: 0.15;
                    }
                }
                
                .moving-landmark {
                    position: absolute;
                    animation: landmark-move 15s linear infinite;
                    opacity: 0.1;
                }
                
                @keyframes landmark-move {
                    0% {
                        transform: translateX(-200px) scale(0.8);
                        opacity: 0;
                    }
                    10% {
                        opacity: 0.15;
                    }
                    90% {
                        opacity: 0.15;
                    }
                    100% {
                        transform: translateX(calc(100vw + 200px)) scale(0.8);
                        opacity: 0;
                    }
                }
                
                .particle {
                    position: absolute;
                    background: rgba(16, 185, 129, 0.4);
                    border-radius: 50%;
                    animation: float-particle 4s infinite linear;
                }
                
                @keyframes float-particle {
                    0% {
                        transform: translateY(100vh) rotate(0deg);
                        opacity: 0;
                    }
                    10% {
                        opacity: 0.8;
                    }
                    90% {
                        opacity: 0.8;
                    }
                    100% {
                        transform: translateY(-50px) rotate(360deg);
                        opacity: 0;
                    }
                }
                
                .main-container {
                    animation: slideInUp 1s ease-out;
                    height: 100vh;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    padding: 1rem;
                }
                
                @keyframes slideInUp {
                    0% {
                        transform: translateY(50px);
                        opacity: 0;
                    }
                    100% {
                        transform: translateY(0);
                        opacity: 1;
                    }
                }
                
                .robot-head-container {
                    animation: robot-mobile-float 2.5s ease-in-out infinite;
                    filter: drop-shadow(0 0 20px rgba(16, 185, 129, 0.8));
                }
                
                @keyframes robot-mobile-float {
                    0%, 100% { 
                        transform: translateY(0px) scale(1);
                        filter: drop-shadow(0 0 20px rgba(16, 185, 129, 0.8));
                    }
                    50% { 
                        transform: translateY(-10px) scale(1.02);
                        filter: drop-shadow(0 0 25px rgba(52, 211, 153, 0.9));
                    }
                }
                
                .robot-head {
                    animation: robot-mobile-transform 3s ease-in-out infinite;
                }
                
                @keyframes robot-mobile-transform {
                    0%, 100% { 
                        transform: scale(1) rotateY(0deg);
                        filter: brightness(1);
                    }
                    50% { 
                        transform: scale(1.03) rotateY(5deg);
                        filter: brightness(1.2);
                    }
                }
                
                .dynamic-eye {
                    animation: eye-mobile-morph 2s ease-in-out infinite;
                }
                
                @keyframes eye-mobile-morph {
                    0%, 100% { 
                        transform: scale(1);
                    }
                    50% { 
                        transform: scale(1.1);
                    }
                }
                
                .glow-title {
                    background: linear-gradient(45deg, #d97706, #f59e0b, #fbbf24, #f59e0b, #d97706);
                    background-size: 200% 200%;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    text-shadow: 0 0 20px rgba(251, 191, 36, 0.3);
                    animation: professional-gradient 4s ease-in-out infinite;
                }
                
                @keyframes professional-gradient {
                    0%, 100% { 
                        background-position: 0% 50%;
                    }
                    50% { 
                        background-position: 100% 50%;
                    }
                }
                
                .progress-container {
                    position: relative;
                    overflow: hidden;
                    border-radius: 15px;
                    background: rgba(15, 23, 42, 0.7);
                    backdrop-filter: blur(5px);
                    border: 1px solid rgba(16, 185, 129, 0.3);
                }
                
                .progress-bar {
                    background: linear-gradient(90deg, #10b981, #34d399, #6ee7b7);
                    background-size: 200% 100%;
                    animation: progress-mobile-fill 4s ease-in-out, shimmer-mobile 1.5s linear infinite;
                    animation-fill-mode: forwards;
                }
                
                @keyframes progress-mobile-fill {
                    0% { width: 0%; }
                    100% { width: 100%; }
                }
                
                @keyframes shimmer-mobile {
                    0% { background-position: 0% 50%; }
                    100% { background-position: 200% 50%; }
                }
                
                .loading-dots span {
                    animation: dot-mobile-bounce 1.2s ease-in-out infinite;
                }
                
                .loading-dots span:nth-child(2) { animation-delay: 0.15s; }
                .loading-dots span:nth-child(3) { animation-delay: 0.3s; }
                .loading-dots span:nth-child(4) { animation-delay: 0.45s; }
                
                @keyframes dot-mobile-bounce {
                    0%, 60%, 100% { transform: translateY(0); }
                    30% { transform: translateY(-5px); }
                }
                
                .sparkle {
                    position: absolute;
                    background: #fbbf24;
                    border-radius: 50%;
                    animation: sparkle-mobile-twinkle 1.5s ease-in-out infinite;
                }
                
                @keyframes sparkle-mobile-twinkle {
                    0%, 100% { 
                        opacity: 0;
                        transform: scale(0);
                    }
                    50% { 
                        opacity: 1;
                        transform: scale(1);
                    }
                }
                
                @media (max-width: 480px) {
                    .main-container {
                        padding: 0.5rem;
                    }
                    
                    .glow-title {
                        font-size: 2rem;
                    }
                    
                    .robot-head-container svg {
                        width: 200px;
                        height: 160px;
                    }
                }
                
                @media (min-width: 481px) and (max-width: 768px) {
                    .glow-title {
                        font-size: 2.5rem;
                    }
                    
                    .robot-head-container svg {
                        width: 220px;
                        height: 180px;
                    }
                }
            `}</style>
            <div className="loading-body animated-bg flex items-center justify-center">
                <div className="saudi-landmarks">
                    <div className="landmark" style={{ top: '5%', left: '10%' }}>
                        <svg width="50" height="80" viewBox="0 0 50 80" fill="none">
                            <rect x="18" y="15" width="14" height="60" fill="#4b5563" opacity="0.3"/>
                            <rect x="20" y="17" width="10" height="56" fill="#6b7280" opacity="0.4"/>
                            <ellipse cx="25" cy="25" rx="12" ry="8" fill="none" stroke="#d97706" strokeWidth="2" opacity="0.5"/>
                            <rect x="22" y="20" width="1" height="50" fill="#fbbf24" opacity="0.3"/>
                            <rect x="27" y="20" width="1" height="50" fill="#fbbf24" opacity="0.3"/>
                            <rect x="15" y="70" width="20" height="8" fill="#374151" opacity="0.4"/>
                        </svg>
                    </div>
                    <div className="landmark" style={{ top: '15%', right: '15%' }}>
                        <svg width="40" height="70" viewBox="0 0 40 70" fill="none">
                            <rect x="15" y="20" width="10" height="45" fill="#4b5563" opacity="0.3"/>
                            <path d="M20 5 L10 20 L30 20 Z" fill="#d97706" opacity="0.4"/>
                            <circle cx="20" cy="12" r="3" fill="#fbbf24" opacity="0.6"/>
                            <rect x="17" y="25" width="1" height="35" fill="#f59e0b" opacity="0.3"/>
                            <rect x="22" y="25" width="1" height="35" fill="#f59e0b" opacity="0.3"/>
                            <rect x="12" y="60" width="16" height="8" fill="#374151" opacity="0.4"/>
                        </svg>
                    </div>
                    <div className="landmark" style={{ bottom: '25%', left: '20%' }}>
                        <svg width="30" height="90" viewBox="0 0 30 90" fill="none">
                            <rect x="13" y="30" width="4" height="55" fill="#6b7280" opacity="0.3"/>
                            <ellipse cx="15" cy="25" rx="8" ry="4" fill="#d97706" opacity="0.4"/>
                            <rect x="14" y="5" width="2" height="25" fill="#4b5563" opacity="0.4"/>
                            <circle cx="15" cy="8" r="2" fill="#ef4444" opacity="0.6">
                                <animate attributeName="opacity" values="0.6;0.2;0.6" dur="2s" repeatCount="indefinite"/>
                            </circle>
                            <rect x="10" y="80" width="10" height="8" fill="#374151" opacity="0.4"/>
                        </svg>
                    </div>
                    <div className="landmark" style={{ top: '30%', right: '25%' }}>
                        <svg width="60" height="65" viewBox="0 0 60 65" fill="none">
                            <rect x="5" y="25" width="12" height="35" fill="#4b5563" opacity="0.3"/>
                            <rect x="7" y="27" width="8" height="31" fill="#6b7280" opacity="0.3"/>
                            <rect x="20" y="15" width="15" height="45" fill="#374151" opacity="0.3"/>
                            <rect x="22" y="17" width="11" height="41" fill="#4b5563" opacity="0.3"/>
                            <rect x="38" y="20" width="10" height="40" fill="#6b7280" opacity="0.3"/>
                            <rect x="40" y="22" width="6" height="36" fill="#9ca3af" opacity="0.3"/>
                            <rect x="24" y="20" width="1" height="35" fill="#fbbf24" opacity="0.2"/>
                            <rect x="28" y="20" width="1" height="35" fill="#fbbf24" opacity="0.2"/>
                            <rect x="32" y="20" width="1" height="35" fill="#fbbf24" opacity="0.2"/>
                        </svg>
                    </div>
                    <div className="landmark" style={{ bottom: '15%', right: '20%' }}>
                        <svg width="70" height="40" viewBox="0 0 70 40" fill="none">
                            <ellipse cx="35" cy="25" rx="30" ry="12" fill="#4b5563" opacity="0.3"/>
                            <ellipse cx="35" cy="20" rx="25" ry="10" fill="#d97706" opacity="0.4"/>
                            <rect x="33" y="5" width="4" height="20" fill="#f59e0b" opacity="0.4"/>
                            <circle cx="35" cy="8" r="3" fill="#fbbf24" opacity="0.5"/>
                            <rect x="30" y="30" width="10" height="8" fill="#374151" opacity="0.4"/>
                        </svg>
                    </div>
                    <div className="landmark" style={{ bottom: '35%', left: '35%' }}>
                        <svg width="80" height="25" viewBox="0 0 80 25" fill="none">
                            <rect x="0" y="18" width="80" height="4" fill="#10b981" opacity="0.3"/>
                            <rect x="30" y="10" width="20" height="12" fill="#059669" opacity="0.4"/>
                            <path d="M25 10 L40 5 L55 10 Z" fill="#34d399" opacity="0.3"/>
                            <rect x="45" y="15" width="25" height="6" rx="3" fill="#6ee7b7" opacity="0.4">
                                <animateTransform attributeName="transform" type="translateX" values="0;20;0" dur="8s" repeatCount="indefinite"/>
                            </rect>
                        </svg>
                    </div>
                    <div className="landmark" style={{ bottom: '5%', left: '5%' }}>
                        <svg width="90" height="30" viewBox="0 0 90 30" fill="none">
                            <rect x="0" y="20" width="8" height="8" fill="#374151" opacity="0.2"/>
                            <rect x="10" y="15" width="6" height="13" fill="#4b5563" opacity="0.2"/>
                            <rect x="18" y="18" width="10" height="10" fill="#374151" opacity="0.2"/>
                            <rect x="30" y="12" width="8" height="16" fill="#4b5563" opacity="0.2"/>
                            <rect x="40" y="16" width="12" height="12" fill="#374151" opacity="0.2"/>
                            <rect x="54" y="14" width="7" height="14" fill="#4b5563" opacity="0.2"/>
                            <rect x="63" y="19" width="9" height="9" fill="#374151" opacity="0.2"/>
                            <rect x="74" y="17" width="6" height="11" fill="#4b5563" opacity="0.2"/>
                            <rect x="82" y="21" width="8" height="7" fill="#374151" opacity="0.2"/>
                            <circle cx="4" cy="22" r="0.5" fill="#fbbf24" opacity="0.4"/>
                            <circle cx="13" cy="18" r="0.5" fill="#fbbf24" opacity="0.4"/>
                            <circle cx="23" cy="21" r="0.5" fill="#fbbf24" opacity="0.4"/>
                            <circle cx="34" cy="16" r="0.5" fill="#fbbf24" opacity="0.4"/>
                            <circle cx="46" cy="20" r="0.5" fill="#fbbf24" opacity="0.4"/>
                            <circle cx="58" cy="18" r="0.5" fill="#fbbf24" opacity="0.4"/>
                            <circle cx="67" cy="22" r="0.5" fill="#fbbf24" opacity="0.4"/>
                            <circle cx="78" cy="20" r="0.5" fill="#fbbf24" opacity="0.4"/>
                            <circle cx="86" cy="23" r="0.5" fill="#fbbf24" opacity="0.4"/>
                        </svg>
                    </div>
                </div>
                <div className="moving-landmark" style={{ top: '15%', animationDelay: '0s' }}>
                    <svg width="35" height="45" viewBox="0 0 35 45" fill="none">
                        <rect x="12" y="10" width="11" height="30" fill="#10b981" opacity="0.4"/>
                        <rect x="10" y="35" width="15" height="8" fill="#059669" opacity="0.5"/>
                        <circle cx="17.5" cy="8" r="6" fill="#fbbf24" opacity="0.6"/>
                    </svg>
                </div>
                <div className="moving-landmark" style={{ top: '50%', animationDelay: '5s' }}>
                    <svg width="40" height="30" viewBox="0 0 40 30" fill="none">
                        <rect x="5" y="15" width="30" height="12" fill="#d97706" opacity="0.4"/>
                        <path d="M0 15 L20 5 L40 15 Z" fill="#92400e" opacity="0.5"/>
                        <rect x="15" y="18" width="3" height="8" fill="#1f2937" opacity="0.6"/>
                    </svg>
                </div>
                <div className="moving-landmark" style={{ top: '75%', animationDelay: '10s' }}>
                    <svg width="45" height="20" viewBox="0 0 45 20" fill="none">
                        <path d="M0 15 Q12 5 25 12 Q35 18 45 8 L45 20 L0 20 Z" fill="#f59e0b" opacity="0.3"/>
                    </svg>
                </div>
                <div className="particle" style={{ left: '15%', width: '3px', height: '3px', animationDelay: '0s' }}></div>
                <div className="particle" style={{ left: '35%', width: '4px', height: '4px', animationDelay: '1s' }}></div>
                <div className="particle" style={{ left: '55%', width: '3px', height: '3px', animationDelay: '2s' }}></div>
                <div className="particle" style={{ left: '75%', width: '4px', height: '4px', animationDelay: '3s' }}></div>
                <div className="particle" style={{ left: '85%', width: '3px', height: '3px', animationDelay: '1.5s' }}></div>

                <div className="main-container text-center text-white w-full relative z-10">
                    <div className="mb-6">
                        <h1 className="text-4xl md:text-5xl font-black mb-3 glow-title">سرعة الإتقان</h1>
                        <div className="text-sm md:text-base text-emerald-200 font-bold tracking-wider">
                            <span className="inline-block animate-pulse">SPEED</span>
                            <span className="mx-1">•</span>
                            <span className="inline-block animate-pulse" style={{ animationDelay: '0.3s' }}>OF</span>
                            <span className="mx-1">•</span>
                            <span className="inline-block animate-pulse" style={{ animationDelay: '0.6s' }}>MASTERY</span>
                        </div>
                    </div>
                    <div className="relative mb-6">
                        <div className="robot-head-container relative z-10">
                            <svg width="220" height="180" viewBox="0 0 300 250" className="mx-auto">
                                <defs>
                                    <linearGradient id="mobileMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" style={{ stopColor: '#e5e7eb', stopOpacity: 1 }} />
                                        <stop offset="50%" style={{ stopColor: '#6b7280', stopOpacity: 1 }} />
                                        <stop offset="100%" style={{ stopColor: '#1f2937', stopOpacity: 1 }} />
                                    </linearGradient>
                                    <linearGradient id="mobileDarkMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" style={{ stopColor: '#4b5563', stopOpacity: 1 }} />
                                        <stop offset="100%" style={{ stopColor: '#111827', stopOpacity: 1 }} />
                                    </linearGradient>
                                    <radialGradient id="mobileEye" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" style={{ stopColor: '#fbbf24', stopOpacity: 1 }} />
                                        <stop offset="100%" style={{ stopColor: '#92400e', stopOpacity: 0.8 }} />
                                    </radialGradient>
                                    <radialGradient id="mobileLED" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
                                        <stop offset="100%" style={{ stopColor: '#1e3a8a', stopOpacity: 0.6 }} />
                                    </radialGradient>
                                </defs>
                                <g className="robot-head">
                                    <ellipse cx="150" cy="120" rx="48" ry="58" fill="url(#mobileMetal)"/>
                                    <ellipse cx="150" cy="118" rx="45" ry="55" fill="url(#mobileDarkMetal)" opacity="0.9"/>
                                    <ellipse cx="150" cy="95" rx="38" ry="18" fill="url(#mobileMetal)" opacity="0.95"/>
                                    <ellipse cx="150" cy="93" rx="35" ry="15" fill="#9ca3af" opacity="0.7"/>
                                    <g className="dynamic-eye">
                                        <ellipse cx="130" cy="115" rx="14" ry="16" fill="#1f2937" opacity="0.9"/>
                                        <ellipse cx="130" cy="114" rx="12" ry="14" fill="#111827"/>
                                        <circle cx="130" cy="115" r="10" fill="url(#mobileEye)">
                                            <animate attributeName="r" values="10;11;10" dur="3s" repeatCount="indefinite"/>
                                        </circle>
                                        <circle cx="130" cy="115" r="7" fill="#d97706" opacity="0.9">
                                            <animate attributeName="opacity" values="0.9;0.7;0.9" dur="2s" repeatCount="indefinite"/>
                                        </circle>
                                        <circle cx="130" cy="115" r="3" fill="#000000">
                                            <animate attributeName="r" values="3;4;3" dur="2.5s" repeatCount="indefinite"/>
                                        </circle>
                                        <ellipse cx="127" cy="112" rx="2.5" ry="3.5" fill="#ffffff" opacity="0.8"/>
                                        <ellipse cx="132" cy="117" rx="1" ry="1.5" fill="#ffffff" opacity="0.6"/>
                                        <circle cx="130" cy="115" r="13" fill="none" stroke="url(#mobileLED)" strokeWidth="0.5" opacity="0.6"/>
                                    </g>
                                    <g className="dynamic-eye">
                                        <ellipse cx="170" cy="115" rx="14" ry="16" fill="#1f2937" opacity="0.9"/>
                                        <ellipse cx="170" cy="114" rx="12" ry="14" fill="#111827"/>
                                        <circle cx="170" cy="115" r="10" fill="url(#mobileEye)">
                                            <animate attributeName="r" values="10;11;10" dur="3s" repeatCount="indefinite" begin="0.5s"/>
                                        </circle>
                                        <circle cx="170" cy="115" r="7" fill="#d97706" opacity="0.9">
                                            <animate attributeName="opacity" values="0.7;0.9;0.7" dur="2s" repeatCount="indefinite" begin="0.5s"/>
                                        </circle>
                                        <circle cx="170" cy="115" r="3" fill="#000000">
                                            <animate attributeName="r" values="3;4;3" dur="2.5s" repeatCount="indefinite" begin="0.5s"/>
                                        </circle>
                                        <ellipse cx="173" cy="112" rx="2.5" ry="3.5" fill="#ffffff" opacity="0.8"/>
                                        <ellipse cx="168" cy="117" rx="1" ry="1.5" fill="#ffffff" opacity="0.6"/>
                                        <circle cx="170" cy="115" r="13" fill="none" stroke="url(#mobileLED)" strokeWidth="0.5" opacity="0.6"/>
                                    </g>
                                    <ellipse cx="150" cy="130" rx="5" ry="8" fill="url(#mobileDarkMetal)" opacity="0.9"/>
                                    <ellipse cx="150" cy="129" rx="4" ry="6" fill="#4b5563"/>
                                    <circle cx="148" cy="132" r="1" fill="#111827"/>
                                    <circle cx="152" cy="132" r="1" fill="#111827"/>
                                    <circle cx="150" cy="127" r="1.5" fill="url(#mobileLED)" opacity="0.8">
                                        <animate attributeName="opacity" values="0.8;0.4;0.8" dur="2s" repeatCount="indefinite"/>
                                    </circle>
                                    <ellipse cx="150" cy="150" rx="18" ry="5" fill="url(#mobileDarkMetal)" opacity="0.9"/>
                                    <ellipse cx="150" cy="149" rx="16" ry="4" fill="#111827"/>
                                    <rect x="136" y="148" width="28" height="0.5" fill="#4b5563" opacity="0.6"/>
                                    <rect x="136" y="150" width="28" height="0.5" fill="#4b5563" opacity="0.4"/>
                                    <rect x="136" y="152" width="28" height="0.5" fill="#4b5563" opacity="0.6"/>
                                    <g className="mouth-display">
                                        <rect x="138" y="149" width="1.5" height="2" fill="url(#mobileLED)" opacity="0.7">
                                            <animate attributeName="height" values="2;3;2" dur="0.6s" repeatCount="indefinite"/>
                                            <animate attributeName="opacity" values="0.7;1;0.7" dur="1.2s" repeatCount="indefinite"/>
                                        </rect>
                                        <rect x="142" y="149" width="1.5" height="1.5" fill="url(#mobileLED)" opacity="0.6">
                                            <animate attributeName="height" values="1.5;2.5;1.5" dur="0.6s" repeatCount="indefinite" begin="0.1s"/>
                                            <animate attributeName="opacity" values="0.6;0.9;0.6" dur="1.2s" repeatCount="indefinite" begin="0.1s"/>
                                        </rect>
                                        <rect x="146" y="149" width="1.5" height="3" fill="url(#mobileLED)" opacity="0.8">
                                            <animate attributeName="height" values="3;4;3" dur="0.6s" repeatCount="indefinite" begin="0.2s"/>
                                            <animate attributeName="opacity" values="0.8;1;0.8" dur="1.2s" repeatCount="indefinite" begin="0.2s"/>
                                        </rect>
                                        <rect x="150" y="149" width="1.5" height="1" fill="url(#mobileLED)" opacity="0.5">
                                            <animate attributeName="height" values="1;2.5;1" dur="0.6s" repeatCount="indefinite" begin="0.3s"/>
                                            <animate attributeName="opacity" values="0.5;0.9;0.5" dur="1.2s" repeatCount="indefinite" begin="0.3s"/>
                                        </rect>
                                        <rect x="154" y="149" width="1.5" height="2.5" fill="url(#mobileLED)" opacity="0.7">
                                            <animate attributeName="height" values="2.5;3.5;2.5" dur="0.6s" repeatCount="indefinite" begin="0.4s"/>
                                            <animate attributeName="opacity" values="0.7;1;0.7" dur="1.2s" repeatCount="indefinite" begin="0.4s"/>
                                        </rect>
                                        <rect x="158" y="149" width="1.5" height="1.5" fill="url(#mobileLED)" opacity="0.6">
                                            <animate attributeName="height" values="1.5;3;1.5" dur="0.6s" repeatCount="indefinite" begin="0.5s"/>
                                            <animate attributeName="opacity" values="0.6;0.8;0.6" dur="1.2s" repeatCount="indefinite" begin="0.5s"/>
                                        </rect>
                                        <rect x="162" y="149" width="1.5" height="2" fill="url(#mobileLED)" opacity="0.7">
                                            <animate attributeName="height" values="2;3;2" dur="0.6s" repeatCount="indefinite" begin="0.6s"/>
                                            <animate attributeName="opacity" values="0.7;0.9;0.7" dur="1.2s" repeatCount="indefinite" begin="0.6s"/>
                                        </rect>
                                    </g>
                                    <rect x="124" y="72" width="2.5" height="12" rx="1" fill="url(#mobileDarkMetal)" opacity="0.9"/>
                                    <circle cx="125.25" cy="69" r="1.5" fill="url(#mobileLED)" opacity="0.8">
                                        <animate attributeName="opacity" values="0.8;0.4;0.8" dur="2s" repeatCount="indefinite"/>
                                    </circle>
                                    <rect x="173.5" y="72" width="2.5" height="12" rx="1" fill="url(#mobileDarkMetal)" opacity="0.9"/>
                                    <circle cx="174.75" cy="69" r="1.5" fill="url(#mobileLED)" opacity="0.8">
                                        <animate attributeName="opacity" values="0.4;0.8;0.4" dur="2s" repeatCount="indefinite" begin="0.5s"/>
                                    </circle>
                                    <ellipse cx="150" cy="185" rx="14" ry="8" fill="url(#mobileMetal)" opacity="0.9"/>
                                    <ellipse cx="150" cy="183" rx="12" ry="6" fill="#6b7280" opacity="0.7"/>
                                    <rect x="142" y="190" width="16" height="3" rx="1" fill="url(#mobileDarkMetal)" opacity="0.8"/>
                                    <rect x="144" y="191" width="12" height="1" fill="url(#mobileLED)" opacity="0.6"/>
                                    <ellipse cx="135" cy="100" rx="2" ry="1" fill="#9ca3af" opacity="0.6"/>
                                    <ellipse cx="165" cy="100" rx="2" ry="1" fill="#9ca3af" opacity="0.6"/>
                                    <ellipse cx="150" cy="88" rx="3" ry="1.5" fill="#9ca3af" opacity="0.7"/>
                                    <ellipse cx="115" cy="120" rx="8" ry="25" fill="url(#mobileDarkMetal)" opacity="0.6"/>
                                    <ellipse cx="185" cy="120" rx="8" ry="25" fill="url(#mobileDarkMetal)" opacity="0.6"/>
                                    <rect x="110" y="115" width="10" height="0.5" fill="#4b5563" opacity="0.4"/>
                                    <rect x="110" y="120" width="10" height="0.5" fill="#4b5563" opacity="0.4"/>
                                    <rect x="110" y="125" width="10" height="0.5" fill="#4b5563" opacity="0.4"/>
                                    <rect x="180" y="115" width="10" height="0.5" fill="#4b5563" opacity="0.4"/>
                                    <rect x="180" y="120" width="10" height="0.5" fill="#4b5563" opacity="0.4"/>
                                    <rect x="180" y="125" width="10" height="0.5" fill="#4b5563" opacity="0.4"/>
                                </g>
                            </svg>
                        </div>
                        <div className="sparkle" style={{ top: '15%', left: '20%', width: '4px', height: '4px', animationDelay: '0s' }}></div>
                        <div className="sparkle" style={{ top: '25%', right: '20%', width: '3px', height: '3px', animationDelay: '0.5s' }}></div>
                        <div className="sparkle" style={{ bottom: '25%', left: '15%', width: '4px', height: '4px', animationDelay: '1s' }}></div>
                        <div className="sparkle" style={{ bottom: '15%', right: '15%', width: '3px', height: '3px', animationDelay: '1.5s' }}></div>
                    </div>
                    <div className="mb-6">
                        <p className="text-lg md:text-xl font-black text-yellow-300 mb-2">نحو مستقبل رقمي مزدهر</p>
                        <div className="flex justify-center items-center space-x-2 text-sm text-yellow-200 mb-2">
                            <span>🇸🇦</span>
                            <span>رؤية 2030</span>
                            <span>•</span>
                            <span>الذكاء الاصطناعي</span>
                            <span>🚀</span>
                        </div>
                        <p className="text-xs text-emerald-200 italic">"Towards a Thriving Digital Future"</p>
                    </div>
                    <div className="mb-6">
                        <div className="progress-container w-full h-4 mb-4">
                            <div className="progress-bar h-full rounded-full"></div>
                        </div>
                        <div className="loading-dots text-lg text-emerald-200 font-semibold">
                            جاري التحميل<span>.</span><span>.</span><span>.</span><span>.</span>
                        </div>
                        <p className="text-xs text-emerald-300 mt-1">يتم تحضير التجربة الرقمية</p>
                    </div>
                    <div className="text-sm text-emerald-300">
                        <div className="flex justify-center items-center space-x-2 mb-2">
                            <span>🇸🇦</span>
                            <p className="font-bold">المملكة العربية السعودية</p>
                            <span>🇸🇦</span>
                        </div>
                        <p className="text-xs font-semibold bg-gradient-to-r from-emerald-400 to-yellow-400 bg-clip-text text-transparent">
                            حيث يلتقي الذكاء الاصطناعي بالإبداع البشري
                        </p>
                        <p className="text-xs mt-1 opacity-75">Where AI meets Human Creativity</p>
                    </div>
                </div>
            </div>
        </>
    );
}
