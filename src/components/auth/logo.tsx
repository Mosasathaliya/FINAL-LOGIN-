import { cn } from "@/lib/utils";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      viewBox="0 0 250 220"
      className={cn("w-48 h-auto", className)}
      {...props}
    >
      <defs>
        <linearGradient id="grad-left" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="50%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#EF4444" />
        </linearGradient>
        <linearGradient id="grad-right" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="50%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>
      </defs>

      {/* Left Hemisphere Polygons */}
      <g fill="url(#grad-left)">
        <path d="M125 110 L110 80 L80 60 L50 75 L30 110 L50 145 L80 160 L110 140 Z" />
        <path d="M110 80 L125 40 L100 10 L80 30 L80 60 Z" />
        <path d="M50 75 L20 100 L30 110 Z" />
        <path d="M80 60 L80 30 L50 45 L50 75 Z" />
        <path d="M30 110 L20 100 L10 120 L30 140 Z" />
        <path d="M50 145 L30 140 L40 170 L55 190 L80 180 L80 160 Z" />
        <path d="M80 160 L110 140 L125 150 L110 170 L80 180 Z" />
        <path d="M125 110 L110 140 L125 150 Z" />
        <path d="M125 110 L110 80 L125 40 L125 80 Z" />
        <path d="M80 30 L100 10 L115 25 L125 40 L110 80 L80 60 Z" />
        <path d="M125 150 L110 170 L95 200 L125 210 Z" />
      </g>
      
      {/* Right Hemisphere Polygons */}
      <g fill="url(#grad-right)">
        <path d="M125 110 L140 80 L170 60 L200 75 L220 110 L200 145 L170 160 L140 140 Z" />
        <path d="M140 80 L125 40 L150 10 L170 30 L170 60 Z" />
        <path d="M200 75 L230 100 L220 110 Z" />
        <path d="M170 60 L170 30 L200 45 L200 75 Z" />
        <path d="M220 110 L230 100 L240 120 L220 140 Z" />
        <path d="M200 145 L220 140 L210 170 L195 190 L170 180 L170 160 Z" />
        <path d="M170 160 L140 140 L125 150 L140 170 L170 180 Z" />
        <path d="M125 110 L140 140 L125 150 Z" />
        <path d="M125 110 L140 80 L125 40 L125 80 Z" />
        <path d="M170 30 L150 10 L135 25 L125 40 L140 80 L170 60 Z" />
        <path d="M125 150 L140 170 L155 200 L125 210 Z" />
      </g>

      {/* Neural network overlay */}
      <g>
        {/* Lines */}
        <path d="M100 10 L80 30 L50 45 L50 75 L30 110 L10 120 L30 140 L40 170 L55 190 L80 180 L95 200 L125 210 M125 110 L110 80 L125 40 M80 60 L110 80 M50 75 L80 60 M80 30 L115 25 M110 80 L80 60 M30 110 L50 145 L80 160 L110 140 L125 110 M80 160 L80 180 M110 140 L110 170 M150 10 L170 30 L200 45 L200 75 L220 110 L240 120 L220 140 L210 170 L195 190 L170 180 L155 200 L125 210 M125 110 L140 80 L125 40 M170 60 L140 80 M200 75 L170 60 M170 30 L135 25 M140 80 L170 60 M220 110 L200 145 L170 160 L140 140 L125 110 M170 160 L170 180 M140 140 L140 170" 
              fill="none" stroke="white" strokeWidth="1" strokeOpacity="0.5"/>

        {/* Nodes */}
        <circle cx="100" cy="10" r="3" fill="white" />
        <circle cx="150" cy="10" r="3" fill="white" />
        <circle cx="80" cy="30" r="3" fill="white" />
        <circle cx="170" cy="30" r="3" fill="white" />
        <circle cx="115" cy="25" r="3" fill="white" />
        <circle cx="135" cy="25" r="3" fill="white" />
        <circle cx="125" cy="40" r="4" fill="white" />
        <circle cx="50" cy="45" r="3" fill="white" />
        <circle cx="200" cy="45" r="3" fill="white" />
        <circle cx="80" cy="60" r="4" fill="white" />
        <circle cx="170" cy="60" r="4" fill="white" />
        <circle cx="50" cy="75" r="3" fill="white" />
        <circle cx="200" cy="75" r="3" fill="white" />
        <circle cx="110" cy="80" r="4" fill="white" />
        <circle cx="140" cy="80" r="4" fill="white" />
        <circle cx="125" cy="80" r="3" fill="white" />
        <circle cx="230" cy="100" r="3" fill="white" />
        <circle cx="20" cy="100" r="3" fill="white" />
        <circle cx="30" cy="110" r="4" fill="white" />
        <circle cx="220" cy="110" r="4" fill="white" />
        <circle cx="125" cy="110" r="5" fill="white" />
        <circle cx="10" cy="120" r="3" fill="white" />
        <circle cx="240" cy="120" r="3" fill="white" />
        <circle cx="30" cy="140" r="3" fill="white" />
        <circle cx="220" cy="140" r="3" fill="white" />
        <circle cx="50" cy="145" r="3" fill="white" />
        <circle cx="200" cy="145" r="3" fill="white" />
        <circle cx="110" cy="140" r="4" fill="white" />
        <circle cx="140" cy="140" r="4" fill="white" />
        <circle cx="125" cy="150" r="5" fill="white" />
        <circle cx="80" cy="160" r="4" fill="white" />
        <circle cx="170" cy="160" r="4" fill="white" />
        <circle cx="40" cy="170" r="3" fill="white" />
        <circle cx="210" cy="170" r="3" fill="white" />
        <circle cx="110" cy="170" r="3" fill="white" />
        <circle cx="140" cy="170" r="3" fill="white" />
        <circle cx="80" cy="180" r="3" fill="white" />
        <circle cx="170" cy="180" r="3" fill="white" />
        <circle cx="55" cy="190" r="3" fill="white" />
        <circle cx="195" cy="190" r="3" fill="white" />
        <circle cx="95" cy="200" r="3" fill="white" />
        <circle cx="155" cy="200" r="3" fill="white" />
        <circle cx="125" cy="210" r="4" fill="white" />
      </g>
    </svg>
  );
};
