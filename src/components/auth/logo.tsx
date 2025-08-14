import { cn } from "@/lib/utils";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      viewBox="0 0 200 200"
      className={cn("w-48 h-auto", className)}
      {...props}
    >
      <defs>
         <linearGradient id="grad-teal-blue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "hsl(var(--primary))" }} />
          <stop offset="100%" style={{ stopColor: "hsl(180, 80%, 40%)" }} />
        </linearGradient>
        <linearGradient id="grad-yellow-orange" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "hsl(45, 100%, 50%)" }} />
          <stop offset="100%" style={{ stopColor: "hsl(var(--accent))" }} />
        </linearGradient>
      </defs>

      {/* Brain Shape Polygons - Side View */}
      <g className="polygons" opacity="0.9">
        {/* Main Cerebrum (Teal/Blue) */}
        <polygon points="100,20 80,25 70,40" fill="url(#grad-teal-blue)" />
        <polygon points="100,20 125,22 135,45" fill="url(#grad-teal-blue)" />
        <polygon points="135,45 155,55 160,80" fill="url(#grad-teal-blue)" />
        <polygon points="160,80 150,110 130,130" fill="url(#grad-teal-blue)" />
        <polygon points="130,130 100,145 80,135" fill="url(#grad-teal-blue)" />
        <polygon points="80,135 60,120 70,90" fill="url(#grad-teal-blue)" />
        <polygon points="70,90 70,40 100,20" fill="url(#grad-teal-blue)" />
        <polygon points="100,55 135,45 125,22" fill="url(#grad-teal-blue)" />
        <polygon points="100,55 135,45 155,55" fill="url(#grad-teal-blue)" />
        <polygon points="100,55 155,55 160,80" fill="url(#grad-teal-blue)" />
        <polygon points="100,55 160,80 150,110" fill="url(#grad-teal-blue)" />
        <polygon points="100,55 150,110 130,130" fill="url(#grad-teal-blue)" />
        <polygon points="100,55 130,130 100,145" fill="url(#grad-teal-blue)" />
        <polygon points="100,55 100,145 80,135" fill="url(#grad-teal-blue)" />
        <polygon points="100,55 80,135 60,120" fill="url(#grad-teal-blue)" />
        <polygon points="100,55 60,120 70,90" fill="url(#grad-teal-blue)" />
        <polygon points="100,55 70,90 70,40" fill="url(#grad-teal-blue)" />
        <polygon points="100,55 70,40 80,25" fill="url(#grad-teal-blue)" />
        <polygon points="100,55 80,25 100,20" fill="url(#grad-teal-blue)" />

        {/* Temporal Lobe & Brainstem (Yellow/Orange) */}
        <polygon points="70,90 60,120 50,115" fill="url(#grad-yellow-orange)" />
        <polygon points="60,120 80,135 75,145" fill="url(#grad-yellow-orange)" />
        <polygon points="75,145 80,160 90,170" fill="url(#grad-yellow-orange)" />
        <polygon points="90,170 100,165 100,145" fill="url(#grad-yellow-orange)" />
        <polygon points="80,135 100,145 75,145" fill="url(#grad-yellow-orange)" />
        <polygon points="70,90 85,105 80,135" fill="url(#grad-yellow-orange)" />
        <polygon points="70,90 85,105 60,120" fill="url(#grad-yellow-orange)" />
      </g>
      
      {/* Network Overlay */}
      <g className="network" stroke="hsl(var(--foreground))" strokeWidth="0.5" fill="hsl(var(--foreground))">
        {/* Lines */}
        <path d="M100,20 L125,22 L155,55 L160,80 L150,110 L130,130 L100,145 L80,135 L60,120 L50,115 L70,90 L70,40 L80,25 L100,20 M100,55 L135,45 M100,55 L160,80 M100,55 L130,130 M100,55 L80,135 M100,55 L70,90 M70,90 L85,105 L80,135 L75,145 L90,170 L100,165 L100,145" fill="none" />
        
        {/* Dots */}
        <circle cx="100" cy="20" r="1.5" /><circle cx="80" cy="25" r="1.5" /><circle cx="70" cy="40" r="1.5" /><circle cx="125" cy="22" r="1.5" /><circle cx="135" cy="45" r="1.5" /><circle cx="155" cy="55" r="1.5" /><circle cx="160" cy="80" r="1.5" /><circle cx="150" cy="110" r="1.5" /><circle cx="130" cy="130" r="1.5" /><circle cx="100" cy="145" r="1.5" /><circle cx="80" cy="135" r="1.5" /><circle cx="60" cy="120" r="1.5" /><circle cx="70" cy="90" r="1.5" /><circle cx="100" cy="55" r="1.5" />
        <circle cx="50" cy="115" r="1.5" /><circle cx="75" cy="145" r="1.5" /><circle cx="80" cy="160" r="1.5" /><circle cx="90" cy="170" r="1.5" /><circle cx="100" cy="165" r="1.5" /><circle cx="85" cy="105" r="1.5" />
      </g>
    </svg>
  );
};
