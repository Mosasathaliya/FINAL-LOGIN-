import { cn } from "@/lib/utils";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      viewBox="0 0 200 200"
      className={cn("w-48 h-auto", className)}
      {...props}
    >
      <defs>
        <linearGradient id="grad-yellow-orange" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "hsl(45, 100%, 50%)" }} />
          <stop offset="100%" style={{ stopColor: "hsl(var(--accent))" }} />
        </linearGradient>
        <linearGradient id="grad-orange-red" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "hsl(var(--accent))" }} />
          <stop offset="100%" style={{ stopColor: "hsl(0, 84%, 60%)" }} />
        </linearGradient>
        <linearGradient id="grad-teal-blue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "hsl(var(--primary))" }} />
          <stop offset="100%" style={{ stopColor: "hsl(180, 80%, 40%)" }} />
        </linearGradient>
      </defs>

      <g className="polygons" opacity="0.9">
        {/* Left-most lobe (Yellow-Orange-Red) */}
        <polygon points="5,85 25,65 42,75" fill="url(#grad-yellow-orange)" />
        <polygon points="25,65 40,50 42,75" fill="url(#grad-yellow-orange)" />
        <polygon points="40,50 60,40 42,75" fill="url(#grad-yellow-orange)" />
        <polygon points="60,40 75,45 42,75" fill="url(#grad-yellow-orange)" />
        <polygon points="5,85 42,75 30,95" fill="url(#grad-orange-red)" />
        <polygon points="30,95 42,75 58,98" fill="url(#grad-orange-red)" />
        <polygon points="42,75 75,45 58,98" fill="url(#grad-orange-red)" />
        <polygon points="75,45 82,65 58,98" fill="url(#grad-orange-red)" />

        {/* Middle lobe (Yellow-Orange-Red) */}
        <polygon points="50,115 65,100 80,118" fill="url(#grad-yellow-orange)" />
        <polygon points="65,100 85,90 80,118" fill="url(#grad-yellow-orange)" />
        <polygon points="85,90 100,95 80,118" fill="url(#grad-yellow-orange)" />
        <polygon points="100,95 110,110 80,118" fill="url(#grad-yellow-orange)" />
        <polygon points="50,115 80,118 68,135" fill="url(#grad-orange-red)" />
        <polygon points="68,135 80,118 95,140" fill="url(#grad-orange-red)" />
        <polygon points="80,118 110,110 95,140" fill="url(#grad-orange-red)" />
        <polygon points="110,110 120,125 95,140" fill="url(#grad-orange-red)" />

        {/* Right-most lobe (Teal-Blue) */}
        <polygon points="90,35 110,25 125,40" fill="url(#grad-teal-blue)" />
        <polygon points="110,25 130,20 125,40" fill="url(#grad-teal-blue)" />
        <polygon points="130,20 150,28 125,40" fill="url(#grad-teal-blue)" />
        <polygon points="150,28 160,45 125,40" fill="url(#grad-teal-blue)" />
        <polygon points="90,35 125,40 110,60" fill="url(#grad-teal-blue)" />
        <polygon points="125,40 160,45 145,68" fill="url(#grad-teal-blue)" />
        <polygon points="160,45 175,60 145,68" fill="url(#grad-teal-blue)" />
        <polygon points="110,60 145,68 128,85" fill="url(#grad-teal-blue)" />
        <polygon points="145,68 175,60 165,90" fill="url(#grad-teal-blue)" />
        <polygon points="175,60 190,80 165,90" fill="url(#grad-teal-blue)" />
        <polygon points="128,85 165,90 150,115" fill="url(#grad-teal-blue)" />
        <polygon points="165,90 190,80 180,110" fill="url(#grad-teal-blue)" />
      </g>

      <g className="network" stroke="hsl(var(--foreground))" strokeWidth="0.5" fill="hsl(var(--foreground))">
        {/* Lines */}
        <path d="M5,85 L25,65 L40,50 L60,40 L75,45 L82,65 L58,98 L42,75 L30,95 L5,85 M50,115 L65,100 L85,90 L100,95 L110,110 L120,125 L95,140 L80,118 L68,135 L50,115 M90,35 L110,25 L130,20 L150,28 L160,45 L175,60 L190,80 L180,110 L150,115 L128,85 L110,60 L90,35 M40,50 L75,45 M42,75 L82,65 M30,95 L58,98 M65,100 L100,95 M80,118 L110,110 M68,135 L95,140 M110,25 L160,45 M125,40 L175,60 M110,60 L145,68 M128,85 L165,90 M150,115 L180,110 M82,65 L85,90 M110,60 L110,110" fill="none" />
        
        {/* Dots */}
        <circle cx="5" cy="85" r="1.5" /><circle cx="25" cy="65" r="1.5" /><circle cx="40" cy="50" r="1.5" /><circle cx="60" cy="40" r="1.5" /><circle cx="75" cy="45" r="1.5" /><circle cx="42" cy="75" r="1.5" /><circle cx="30" cy="95" r="1.5" /><circle cx="58" cy="98" r="1.5" /><circle cx="82" cy="65" r="1.5" />
        <circle cx="50" cy="115" r="1.5" /><circle cx="65" cy="100" r="1.5" /><circle cx="85" cy="90" r="1.5" /><circle cx="100" cy="95" r="1.5" /><circle cx="110" cy="110" r="1.5" /><circle cx="80" cy="118" r="1.5" /><circle cx="68" cy="135" r="1.5" /><circle cx="95" cy="140" r="1.5" /><circle cx="120" cy="125" r="1.5" />
        <circle cx="90" cy="35" r="1.5" /><circle cx="110" cy="25" r="1.5" /><circle cx="130" cy="20" r="1.5" /><circle cx="150" cy="28" r="1.5" /><circle cx="160" cy="45" r="1.5" /><circle cx="125" cy="40" r="1.5" /><circle cx="110" cy="60" r="1.5" /><circle cx="145" cy="68" r="1.5" /><circle cx="175" cy="60" r="1.5" /><circle cx="128" cy="85" r="1.5" /><circle cx="165" cy="90" r="1.5" /><circle cx="190" cy="80" r="1.5" /><circle cx="150" cy="115" r="1.5" /><circle cx="180" cy="110" r="1.5" />
      </g>
    </svg>
  );
};
