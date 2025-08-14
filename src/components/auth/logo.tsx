import { cn } from "@/lib/utils";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      viewBox="0 0 200 200"
      className={cn("w-48 h-auto", className)}
      {...props}
    >
      <defs>
        <linearGradient id="grad-brain" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
          <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.9" />
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Main Brain Shape with Gradient */}
      <g filter="url(#glow)">
        <path
          fill="url(#grad-brain)"
          d="M142.5,41.5c-9.6-6.1-22.3-7.5-34.2-4.4c-11.2,2.9-20.9,9.4-28,17.9c-4.9,5.9-8.8,12.8-11.4,20.2
             c-3.6,10.3-4.3,21.5-2.2,32.3c2.4,12.3,8.9,23.3,18.4,31.7c8.1,7.2,18.2,11.8,29.1,13.2c12.5,1.7,25-1,35.9-8.1
             c10.2-6.6,18-16.6,22.2-28.1c3.8-10.4,4.1-21.8,1.2-32.5c-2.8-10.2-8.9-19.3-17.2-26.4
             C152.1,47.9,147,44.2,142.5,41.5z"
        />
      </g>
      
      {/* Stylized Folds and Lobes */}
      <g stroke="hsl(var(--foreground))" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.6">
        {/* Temporal Lobe */}
        <path d="M72,125 Q85,145 110,142" />
        
        {/* Parietal Lobe */}
        <path d="M90,70 Q110,60 130,75" />
        <path d="M100,90 Q120,85 145,100" />
        <path d="M148,110 Q140,125 120,130" />

        {/* Frontal Lobe */}
        <path d="M85,85 Q70,95 75,115" />
        <path d="M105,65 Q90,50 80,65" />
        
        {/* Occipital Lobe */}
        <path d="M155,80 Q165,95 150,115" />
      </g>
      
      {/* Neural Network Overlay */}
      <g fill="hsl(var(--foreground))" opacity="0.8">
        <circle cx="80" cy="65" r="2.5" />
        <circle cx="75" cy="115" r="2.5" />
        <circle cx="110" cy="142" r="2.5" />
        <circle cx="120" cy="130" r="2" />
        <circle cx="145" cy="100" r="2.5" />
        <circle cx="150" cy="115" r="2" />
        <circle cx="130" cy="75" r="2" />
        <circle cx="105" cy="90" r="2.5" />
      </g>

    </svg>
  );
};
