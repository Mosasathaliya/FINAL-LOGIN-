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

      {/* Brain Shape Polygons */}
      <g className="polygons" opacity="0.9">
        {/* Left Hemisphere (Teal/Blue) */}
        <polygon points="100,20 80,25 70,40" fill="url(#grad-teal-blue)" />
        <polygon points="80,25 60,22 70,40" fill="url(#grad-teal-blue)" />
        <polygon points="60,22 45,30 70,40" fill="url(#grad-teal-blue)" />
        <polygon points="45,30 38,45 70,40" fill="url(#grad-teal-blue)" />
        <polygon points="70,40 65,60 38,45" fill="url(#grad-teal-blue)" />
        <polygon points="65,60 50,75 38,45" fill="url(#grad-teal-blue)" />
        <polygon points="65,60 80,70 50,75" fill="url(#grad-teal-blue)" />
        <polygon points="80,70 100,55 65,60" fill="url(#grad-teal-blue)" />
        <polygon points="100,20 100,55 80,25" fill="url(#grad-teal-blue)" />
        <polygon points="80,70 100,80 100,55" fill="url(#grad-teal-blue)" />
        <polygon points="50,75 75,95 80,70" fill="url(#grad-teal-blue)" />
        <polygon points="75,95 90,110 80,70" fill="url(#grad-teal-blue)" />
        <polygon points="100,80 90,110 80,70" fill="url(#grad-teal-blue)" />
        
        {/* Right Hemisphere (Yellow/Orange) */}
        <polygon points="100,20 120,25 130,40" fill="url(#grad-yellow-orange)" />
        <polygon points="120,25 140,22 130,40" fill="url(#grad-yellow-orange)" />
        <polygon points="140,22 155,30 130,40" fill="url(#grad-yellow-orange)" />
        <polygon points="155,30 162,45 130,40" fill="url(#grad-yellow-orange)" />
        <polygon points="130,40 135,60 162,45" fill="url(#grad-yellow-orange)" />
        <polygon points="135,60 150,75 162,45" fill="url(#grad-yellow-orange)" />
        <polygon points="135,60 120,70 150,75" fill="url(#grad-yellow-orange)" />
        <polygon points="120,70 100,55 135,60" fill="url(#grad-yellow-orange)" />
        <polygon points="100,20 100,55 120,25" fill="url(#grad-yellow-orange)" />
        <polygon points="120,70 100,80 100,55" fill="url(#grad-yellow-orange)" />
        <polygon points="150,75 125,95 120,70" fill="url(#grad-yellow-orange)" />
        <polygon points="125,95 110,110 120,70" fill="url(#grad-yellow-orange)" />
        <polygon points="100,80 110,110 120,70" fill="url(#grad-yellow-orange)" />

        {/* Cerebellum/Stem (Mix) */}
        <polygon points="75,95 100,120 90,110" fill="url(#grad-teal-blue)" />
        <polygon points="125,95 100,120 110,110" fill="url(#grad-yellow-orange)" />
        <polygon points="90,110 100,140 100,120" fill="url(#grad-teal-blue)" />
        <polygon points="110,110 100,140 100,120" fill="url(#grad-yellow-orange)" />
        <polygon points="95,145 105,145 100,140" fill="url(#grad-teal-blue)" />
      </g>

      {/* Network Overlay */}
      <g className="network" stroke="hsl(var(--foreground))" strokeWidth="0.5" fill="hsl(var(--foreground))">
        {/* Lines */}
        <path d="M100,20 L80,25 L60,22 L45,30 L38,45 L50,75 L65,60 L70,40 L80,25 M100,20 L120,25 L140,22 L155,30 L162,45 L150,75 L135,60 L130,40 L120,25 M70,40 L100,55 L130,40 M65,60 L80,70 L100,80 L120,70 L135,60 M50,75 L75,95 L90,110 L100,120 L110,110 L125,95 L150,75 M90,110 L100,140 L105,145 M110,110 L100,140" fill="none" />
        
        {/* Dots */}
        <circle cx="100" cy="20" r="1.5" /><circle cx="80" cy="25" r="1.5" /><circle cx="60" cy="22" r="1.5" /><circle cx="45" cy="30" r="1.5" /><circle cx="38" cy="45" r="1.5" /><circle cx="70" cy="40" r="1.5" /><circle cx="65" cy="60" r="1.5" /><circle cx="50" cy="75" r="1.5" /><circle cx="80" cy="70" r="1.5" /><circle cx="100" cy="55" r="1.5" /><circle cx="100" cy="80" r="1.5" /><circle cx="75" cy="95" r="1.5" /><circle cx="90" cy="110" r="1.5" />
        <circle cx="120" cy="25" r="1.5" /><circle cx="140" cy="22" r="1.5" /><circle cx="155" cy="30" r="1.5" /><circle cx="162" cy="45" r="1.5" /><circle cx="130" cy="40" r="1.5" /><circle cx="135" cy="60" r="1.5" /><circle cx="150" cy="75" r="1.5" /><circle cx="120" cy="70" r="1.5" /><circle cx="125" cy="95" r="1.5" /><circle cx="110" cy="110" r="1.5" />
        <circle cx="100" cy="120" r="1.5" /><circle cx="100" cy="140" r="1.5" /><circle cx="95" cy="145" r="1.5" /><circle cx="105" cy="145" r="1.5" />
      </g>
    </svg>
  );
};
