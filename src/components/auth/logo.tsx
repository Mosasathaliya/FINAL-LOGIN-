import { cn } from "@/lib/utils"

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
     <svg
      viewBox="0 0 200 135"
      className={cn("w-48 h-auto", className)}
      {...props}
    >
      <defs>
        <linearGradient id="grad-red" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "hsl(var(--accent))", stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: "hsl(0, 84%, 60%)", stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="grad-yellow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "hsl(var(--accent))", stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: "hsl(45, 100%, 50%)", stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="grad-teal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "hsl(var(--primary))", stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: "hsl(180, 80%, 40%)", stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "hsl(var(--primary))", stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: "hsl(220, 90%, 60%)", stopOpacity: 1 }} />
        </linearGradient>
      </defs>

      {/* Left Brain Hemisphere */}
      <g className="brain-left">
        <path d="M78 50 L60 30 L40 45 L50 65 L78 50 Z" fill="url(#grad-red)" />
        <path d="M50 65 L40 45 L20 55 L30 75 L50 65 Z" fill="url(#grad-red)" />
        <path d="M78 50 L50 65 L58 80 L82 65 L78 50 Z" fill="url(#grad-yellow)" />
        <path d="M50 65 L30 75 L40 95 L58 80 L50 65 Z" fill="url(#grad-yellow)" />
        <path d="M82 65 L58 80 L65 98 L88 80 L82 65 Z" fill="url(#grad-yellow)" />
      </g>

      {/* Right Brain Hemisphere */}
      <g className="brain-right">
        <path d="M88 48 L110 35 L125 50 L105 60 L88 48 Z" fill="url(#grad-teal)" />
        <path d="M105 60 L125 50 L140 65 L120 75 L105 60 Z" fill="url(#grad-teal)" />
        <path d="M120 75 L140 65 L155 80 L135 90 L120 75 Z" fill="url(#grad-blue)" />
        <path d="M105 60 L88 48 L82 65 L98 78 L105 60 Z" fill="url(#grad-blue)" />
        <path d="M105 60 L120 75 L98 78 L105 60 Z" fill="url(#grad-blue)" />
        <path d="M120 75 L135 90 L115 105 L98 78 L120 75 Z" fill="url(#grad-blue)" />
      </g>

      {/* Network Lines & Dots */}
      <g className="network" stroke="hsl(var(--foreground))" strokeWidth="0.5" fill="hsl(var(--foreground))">
        {/* Lines */}
        <path d="M110 35 L125 50 L140 65 L155 80 L135 90 L115 105 L98 78 L82 65 L58 80 L40 95 L30 75 L20 55 L40 45 L60 30 L78 50 L88 48 L105 60 L120 75 L135 90" fill="none" />
        <line x1="125" y1="50" x2="105" y2="60" />
        <line x1="88" y1="48" x2="105" y2="60" />
        <line x1="78" y1="50" x2="50" y2="65" />
        <line x1="58" y1="80" x2="82" y2="65" />
        <line x1="120" y1="75" x2="98" y2="78" />

        {/* Dots */}
        <circle cx="110" cy="35" r="1.5" />
        <circle cx="125" cy="50" r="1.5" />
        <circle cx="140" cy="65" r="1.5" />
        <circle cx="155" cy="80" r="1.5" />
        <circle cx="135" cy="90" r="1.5" />
        <circle cx="115" cy="105" r="1.5" />
        <circle cx="98" cy="78" r="1.5" />
        <circle cx="82" cy="65" r="1.5" />
        <circle cx="58" cy="80" r="1.5" />
        <circle cx="40" cy="95" r="1.5" />
        <circle cx="30" cy="75" r="1.5" />
        <circle cx="20" cy="55" r="1.5" />
        <circle cx="40" cy="45" r="1.5" />
        <circle cx="60" cy="30" r="1.5" />
        <circle cx="78" cy="50" r="1.5" />
        <circle cx="88" cy="48" r="1.5" />
        <circle cx="105" cy="60" r="1.5" />
        <circle cx="120" cy="75" r="1.5" />
        <circle cx="50" cy="65" r="1.5" />
      </g>
    </svg>
  );
};
