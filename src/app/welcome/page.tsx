"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

export default function SplashPage() {
  const { t } = useTranslation();
  return (
    <Link href="/auth" className="block w-full h-full" passHref>
      <main className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center overflow-hidden cursor-pointer p-4">
        <div className="brain-container text-center relative">
          <div className="relative mb-8">
            <svg
              className="w-36 h-36 md:w-48 md:h-48 mx-auto"
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="brainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#1E293B', stopOpacity: 0.8 }} />
                  <stop offset="50%" style={{ stopColor: '#3B82F6', stopOpacity: 0.3 }} />
                  <stop offset="100%" style={{ stopColor: '#8B5CF6', stopOpacity: 0.5 }} />
                </linearGradient>
                <linearGradient id="brainStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#3B82F6', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#8B5CF6', stopOpacity: 1 }} />
                </linearGradient>
              </defs>

              <path
                d="M100 20 C130 20, 160 40, 160 70 C160 85, 155 95, 150 105 C155 115, 160 125, 160 140 C160 170, 130 180, 100 180 C70 180, 40 170, 40 140 C40 125, 45 115, 50 105 C45 95, 40 85, 40 70 C40 40, 70 20, 100 20 Z"
                fill="url(#brainGradient)"
                stroke="url(#brainStroke)"
                strokeWidth="2"
              />

              <path
                d="M100 25 C100 60, 100 100, 100 175"
                stroke="rgba(59, 130, 246, 0.6)"
                strokeWidth="1"
                strokeDasharray="5,5"
                className="circuit-path"
              />

              <circle cx="70" cy="60" r="4" fill="#3B82F6" className="neural-node" style={{ animationDelay: '0s' }} />
              <circle cx="130" cy="60" r="4" fill="#8B5CF6" className="neural-node" style={{ animationDelay: '0.3s' }} />
              <circle cx="85" cy="90" r="3" fill="#EF4444" className="neural-node" style={{ animationDelay: '0.6s' }} />
              <circle cx="115" cy="90" r="3" fill="#10B981" className="neural-node" style={{ animationDelay: '0.9s' }} />
              <circle cx="70" cy="120" r="4" fill="#F59E0B" className="neural-node" style={{ animationDelay: '1.2s' }} />
              <circle cx="130" cy="120" r="4" fill="#EC4899" className="neural-node" style={{ animationDelay: '1.5s' }} />
              <circle cx="100" cy="140" r="5" fill="#06B6D4" className="neural-node" style={{ animationDelay: '1.8s' }} />

              <line x1="70" y1="60" x2="85" y2="90" stroke="#3B82F6" strokeWidth="2" className="synapse-line" style={{ animationDelay: '0.2s' }} />
              <line x1="130" y1="60" x2="115" y2="90" stroke="#8B5CF6" strokeWidth="2" className="synapse-line" style={{ animationDelay: '0.5s' }} />
              <line x1="85" y1="90" x2="70" y2="120" stroke="#EF4444" strokeWidth="2" className="synapse-line" style={{ animationDelay: '0.8s' }} />
              <line x1="115" y1="90" x2="130" y2="120" stroke="#10B981" strokeWidth="2" className="synapse-line" style={{ animationDelay: '1.1s' }} />
              <line x1="70" y1="120" x2="100" y2="140" stroke="#F59E0B" strokeWidth="2" className="synapse-line" style={{ animationDelay: '1.4s' }} />
              <line x1="130" y1="120" x2="100" y2="140" stroke="#EC4899" strokeWidth="2" className="synapse-line" style={{ animationDelay: '1.7s' }} />

              <path
                d="M60 40 L80 40 L80 50 L120 50 L120 40 L140 40"
                stroke="#06B6D4"
                strokeWidth="1"
                fill="none"
                className="circuit-path"
                style={{ animationDelay: '0.5s' }}
              />
              <path
                d="M50 160 L70 160 L70 150 L130 150 L130 160 L150 160"
                stroke="#06B6D4"
                strokeWidth="1"
                fill="none"
                className="circuit-path"
                style={{ animationDelay: '1s' }}
              />
            </svg>

            <div className="absolute inset-0">
              <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full data-particle" style={{ animationDelay: '0s' }}></div>
              <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-purple-400 rounded-full data-particle" style={{ animationDelay: '0.8s' }}></div>
              <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-cyan-400 rounded-full data-particle" style={{ animationDelay: '1.6s' }}></div>
              <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-green-400 rounded-full data-particle" style={{ animationDelay: '2.4s' }}></div>
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-4 ai-text bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
            {t('splash.title')}
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-8 opacity-80">
            {t('splash.subtitle')}
          </p>

          <Button
            variant="outline"
            className="bg-transparent border-primary/50 text-primary-foreground/80 hover:bg-primary/10 hover:text-primary-foreground animate-pulse"
          >
            {t('splash.button')}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>

          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
            <svg className="w-full h-full" viewBox="0 0 400 400">
              <circle cx="50" cy="50" r="2" fill="#3B82F6" className="neural-node" />
              <circle cx="350" cy="50" r="2" fill="#8B5CF6" className="neural-node" />
              <circle cx="50" cy="350" r="2" fill="#10B981" className="neural-node" />
              <circle cx="350" cy="350" r="2" fill="#EF4444" className="neural-node" />
              <line x1="50" y1="50" x2="350" y2="350" stroke="#3B82F6" strokeWidth="1" className="synapse-line" />
              <line x1="350" y1="50" x2="50" y2="350" stroke="#8B5CF6" strokeWidth="1" className="synapse-line" />
            </svg>
          </div>
        </div>
      </main>
    </Link>
  );
}
