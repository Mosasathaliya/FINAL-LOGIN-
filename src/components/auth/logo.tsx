import { cn } from "@/lib/utils";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      viewBox="0 0 200 200"
      className={cn("w-48 h-auto", className)}
      {...props}
    >
      <defs>
        <linearGradient id="grad-left-lobe" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="hsl(var(--accent))" />
          <stop offset="100%" stopColor="hsl(0, 100%, 50%)" />
        </linearGradient>
        <linearGradient id="grad-right-lobe" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="hsl(180, 100%, 50%)" />
          <stop offset="100%" stopColor="hsl(var(--primary))" />
        </linearGradient>
      </defs>

      {/* Left Lobe Polygons */}
      <g fill="url(#grad-left-lobe)" opacity="0.9">
        <polygon points="100,50 90,40 80,45" />
        <polygon points="90,40 80,45 75,55" />
        <polygon points="80,45 75,55 70,70" />
        <polygon points="75,55 70,70 73,85" />
        <polygon points="70,70 73,85 68,100" />
        <polygon points="73,85 68,100 75,115" />
        <polygon points="68,100 75,115 70,130" />
        <polygon points="75,115 70,130 80,145" />
        <polygon points="70,130 80,145 85,155" />
        <polygon points="80,145 85,155 95,150" />
        <polygon points="100,50 90,40 98,60" />
        <polygon points="90,40 98,60 85,75" />
        <polygon points="98,60 85,75 95,90" />
        <polygon points="85,75 95,90 88,105" />
        <polygon points="95,90 88,105 98,120" />
        <polygon points="88,105 98,120 90,135" />
        <polygon points="98,120 90,135 95,150" />
        <polygon points="100,50 98,60 100,80" />
        <polygon points="98,60 100,80 95,90" />
        <polygon points="100,80 95,90 100,110" />
        <polygon points="95,90 100,110 98,120" />
        <polygon points="100,110 98,120 100,140" />
        <polygon points="98,120 100,140 95,150" />
      </g>

      {/* Right Lobe Polygons */}
      <g fill="url(#grad-right-lobe)" opacity="0.9">
        <polygon points="100,50 110,40 120,45" />
        <polygon points="110,40 120,45 125,55" />
        <polygon points="120,45 125,55 130,70" />
        <polygon points="125,55 130,70 127,85" />
        <polygon points="130,70 127,85 132,100" />
        <polygon points="127,85 132,100 125,115" />
        <polygon points="132,100 125,115 130,130" />
        <polygon points="125,115 130,130 120,145" />
        <polygon points="130,130 120,145 115,155" />
        <polygon points="120,145 115,155 105,150" />
        <polygon points="100,50 102,60 110,40" />
        <polygon points="110,40 102,60 115,75" />
        <polygon points="102,60 115,75 105,90" />
        <polygon points="115,75 105,90 112,105" />
        <polygon points="105,90 112,105 102,120" />
        <polygon points="112,105 102,120 110,135" />
        <polygon points="102,120 110,135 105,150" />
        <polygon points="100,50 102,60 100,80" />
        <polygon points="102,60 100,80 105,90" />
        <polygon points="100,80 105,90 100,110" />
        <polygon points="105,90 100,110 102,120" />
        <polygon points="100,110 102,120 100,140" />
        <polygon points="102,120 100,140 105,150" />
      </g>

      {/* Network Overlay */}
      <g stroke="hsl(var(--foreground))" strokeWidth="1" fill="hsl(var(--foreground))">
        {/* Lines */}
        <path d="M90,40 L75,55 L70,70 L73,85 L68,100 L75,115 L80,145 L95,150" fill="none" />
        <path d="M80,45 L85,75 L95,90 L88,105 L98,120 L90,135" fill="none" />
        <path d="M100,50 L100,150" fill="none" />
        <path d="M110,40 L125,55 L130,70 L127,85 L132,100 L125,115 L120,145 L105,150" fill="none" />
        <path d="M120,45 L115,75 L105,90 L112,105 L102,120 L110,135" fill="none" />
        <path d="M90,40 L110,40 M75,55 L85,75 M70,70 L95,90 M73,85 L88,105 M68,100 L98,120 M75,115 L90,135 M80,145 L95,150" fill="none" />
        <path d="M110,40 L120,45 M115,75 L125,55 M105,90 L130,70 M112,105 L127,85 M102,120 L132,100 M110,135 L125,115 M105,150 L120,145" fill="none" />

        {/* Dots */}
        <circle cx="90" cy="40" r="2" /><circle cx="80" cy="45" r="2" /><circle cx="75" cy="55" r="2" /><circle cx="70" cy="70" r="2" /><circle cx="73" cy="85" r="2" /><circle cx="68" cy="100" r="2" /><circle cx="75" cy="115" r="2" /><circle cx="70" cy="130" r="2" /><circle cx="80" cy="145" r="2" /><circle cx="85" cy="155" r="2" /><circle cx="95" cy="150" r="2" />
        <circle cx="100" cy="50" r="2" /><circle cx="98" cy="60" r="2" /><circle cx="85" cy="75" r="2" /><circle cx="95" cy="90" r="2" /><circle cx="88" cy="105" r="2" /><circle cx="98" cy="120" r="2" /><circle cx="90" cy="135" r="2" />
        <circle cx="110" cy="40" r="2" /><circle cx="120" cy="45" r="2" /><circle cx="125" cy="55" r="2" /><circle cx="130" cy="70" r="2" /><circle cx="127" cy="85" r="2" /><circle cx="132" cy="100" r="2" /><circle cx="125" cy="115" r="2" /><circle cx="130" cy="130" r="2" /><circle cx="120" cy="145" r="2" /><circle cx="115" cy="155" r="2" /><circle cx="105" cy="150" r="2" />
        <circle cx="102" cy="60" r="2" /><circle cx="115" cy="75" r="2" /><circle cx="105" cy="90" r="2" /><circle cx="112" cy="105" r="2" /><circle cx="102" cy="120" r="2" /><circle cx="110" cy="135" r="2" />
      </g>
    </svg>
  );
};
