import { cn } from "@/lib/utils"

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      className={cn("h-32 w-32", className)}
      {...props}
    >
      <g>
        {/* Left Hemisphere */}
        <path fill="hsl(var(--primary))" d="M128 25.4L64 50.8l-32 50.8L64 127l32 50.8 32-25.4-32-50.8 32-50.8z" />
        <path fill="hsl(var(--accent))" d="M64 50.8L32 101.6 64 127l32 50.8 32 25.4-32-25.4-32-50.8 32-50.8-32-25.4z" opacity="0.6" />
        
        {/* Right Hemisphere */}
        <path fill="hsl(var(--primary))" d="M128 25.4l64 25.4 32 50.8-32 25.4-32 50.8-32-25.4 32-50.8-32-50.8z" />
        <path fill="hsl(var(--accent))" d="M192 50.8l32 50.8-32 25.4-32 50.8-32 25.4 32-25.4 32-50.8-32-50.8 32-25.4z" opacity="0.6" />

        {/* Center Connection */}
        <path fill="hsl(var(--foreground))" d="M128 127l-32 50.8L128 203.2l32-25.4-32-50.8z" opacity="0.3"/>
      </g>
    </svg>
  )
}
