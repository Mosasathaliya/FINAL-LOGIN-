
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { cn } from '@/lib/utils';

export default function WelcomePage() {
  const { t, language } = useTranslation();
  return (
    <Link href="/auth" className="block w-full h-full" passHref>
        <main className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center overflow-hidden cursor-pointer p-4">
            <div className="brain-container text-center relative">
                <div className="relative mb-8">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-64 h-64 border-2 border-blue-400/30 rounded-full energy-ring" style={{animationDelay: '0s'}}></div>
                        <div className="absolute w-72 h-72 border border-purple-400/20 rounded-full energy-ring" style={{animationDelay: '1s'}}></div>
                        <div className="absolute w-80 h-80 border border-cyan-400/15 rounded-full energy-ring" style={{animationDelay: '2s'}}></div>
                    </div>
                    
                    <svg className="w-48 h-48 md:w-56 md:h-56 mx-auto relative z-10" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <radialGradient id="modernGradient" cx="50%" cy="40%" r="60%">
                                <stop offset="0%" style={{stopColor:'#1E293B',stopOpacity:0.9}} />
                                <stop offset="70%" style={{stopColor:'#3B82F6',stopOpacity:0.4}} />
                                <stop offset="100%" style={{stopColor:'#8B5CF6',stopOpacity:0.6}} />
                            </radialGradient>
                            <linearGradient id="glowStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style={{stopColor:'#3B82F6',stopOpacity:1}} />
                                <stop offset="50%" style={{stopColor:'#06B6D4',stopOpacity:1}} />
                                <stop offset="100%" style={{stopColor:'#8B5CF6',stopOpacity:1}} />
                            </linearGradient>
                        </defs>
                        
                        <path d="M100 30 C125 30, 150 45, 150 70 C150 80, 148 88, 145 95 C148 105, 150 115, 150 130 C150 155, 125 170, 100 170 C75 170, 50 155, 50 130 C50 115, 52 105, 55 95 C52 88, 50 80, 50 70 C50 45, 75 30, 100 30 Z" 
                              fill="url(#modernGradient)" 
                              stroke="url(#glowStroke)" 
                              strokeWidth="3"/>
                        
                        <circle cx="75" cy="70" r="6" fill="#3B82F6" className="neural-node" style={{animationDelay: '0s'}}/>
                        <circle cx="125" cy="70" r="6" fill="#8B5CF6" className="neural-node" style={{animationDelay: '0.4s'}}/>
                        <circle cx="100" cy="100" r="8" fill="#06B6D4" className="neural-node" style={{animationDelay: '0.8s'}}/>
                        <circle cx="80" cy="130" r="5" fill="#10B981" className="neural-node" style={{animationDelay: '1.2s'}}/>
                        <circle cx="120" cy="130" r="5" fill="#EC4899" className="neural-node" style={{animationDelay: '1.6s'}}/>
                        
                        <line x1="75" y1="70" x2="100" y2="100" stroke="#3B82F6" strokeWidth="3" className="synapse-line" style={{animationDelay: '0.2s'}}/>
                        <line x1="125" y1="70" x2="100" y2="100" stroke="#8B5CF6" strokeWidth="3" className="synapse-line" style={{animationDelay: '0.6s'}}/>
                        <line x1="100" y1="100" x2="80" y2="130" stroke="#06B6D4" strokeWidth="3" className="synapse-line" style={{animationDelay: '1s'}}/>
                        <line x1="100" y1="100" x2="120" y2="130" stroke="#06B6D4" strokeWidth="3" className="synapse-line" style={{animationDelay: '1.4s'}}/>
                    </svg>
                    
                    <div className="absolute inset-0">
                        <div className="absolute top-1/4 left-1/4 w-2 h-2 md:w-3 md:h-3 bg-blue-400 rounded-full data-particle" style={{animationDelay: '0s'}}></div>
                        <div className="absolute top-1/3 right-1/4 w-1 h-1 md:w-2 md:h-2 bg-purple-400 rounded-full data-particle" style={{animationDelay: '1s'}}></div>
                        <div className="absolute bottom-1/3 left-1/3 w-1 h-1 md:w-2 md:h-2 bg-cyan-400 rounded-full data-particle" style={{animationDelay: '2s'}}></div>
                        <div className="absolute top-1/2 right-1/3 w-2 h-2 md:w-3 md:h-3 bg-green-400 rounded-full data-particle" style={{animationDelay: '0.5s'}}></div>
                        <div className="absolute bottom-1/4 right-1/2 w-1 h-1 md:w-2 md:h-2 bg-pink-400 rounded-full data-particle" style={{animationDelay: '1.5s'}}></div>
                    </div>
                </div>
                
                <h1 className="text-4xl md:text-6xl font-bold mb-4 ai-text bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
                    {t('welcome.title')}
                </h1>
                
                <p className={cn(
                  "text-md md:text-xl text-gray-300 mb-8 opacity-80",
                  language === 'ar' && 'tracking-normal',
                  language === 'en' && 'tracking-widest'
                )}>
                    {t('welcome.subtitle')}
                </p>
                
                <Button
                    variant="default"
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-purple-600 hover:to-cyan-500 text-white font-bold py-6 px-10 md:py-7 md:px-12 rounded-2xl transform hover:scale-110 transition-all duration-300 shadow-xl hover:shadow-2xl backdrop-blur-sm border border-white/20 text-md md:text-lg"
                >
                    <Zap className="mr-3 h-5 w-5" />
                    {t('welcome.button')}
                </Button>
            </div>
        </main>
    </Link>
  );
}
