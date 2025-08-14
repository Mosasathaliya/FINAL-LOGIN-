import { cn } from "@/lib/utils"

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 170"
      className={cn("h-32 w-32", className)}
      {...props}
    >
      <g>
        {/* Left Hemisphere - Yellow/Orange/Red parts */}
        <path
          fill="hsl(var(--accent))"
          d="M73.2,85.2l-18.4,18.4l-9.8,2.1l-10.7,11.8l-8,8.7l-9.1-1.1l-11.7,4.8l-5.5,14.6l10.9,13.8l20.4-1.9l19.5-12.8l10.7-10.7l16.1-23.7l6.5-20.9l-12-13.1L73.2,85.2z"
          opacity="0.8"
        />
        <path
          fill="hsl(var(--accent))"
          d="M82.8,47.8l-13.1,19.5l-10.7,11.8l-9.6,6.1l20.4,12.8l16.1-2.2l12-13.1l-3.2-17.2l-12-17.2L82.8,47.8z"
        />
        <path
          fill="hsl(var(--accent))"
          d="M102.3,21.9l-19.5,25.9l19.5,18.4l13.1-9.6l-3.2-16.1l-10-18.4L102.3,21.9z"
          opacity="0.9"
        />

        {/* Right Hemisphere - Blue/Teal parts */}
        <path
          fill="hsl(var(--primary))"
          d="M102.3,21.9L90.4,46.7l-3.2,16.1l12,13.1l3.2,17.2l-1.1,10.7l21.6,28l13.9,1.1l22.7-13.9l17.2-19.5l4.3-21.6l-10.7-22.7l-15-21.6l-19.5-16.1L102.3,21.9z"
        />

        {/* Plexus Network Overlay */}
        <path
          fill="none"
          stroke="hsl(var(--foreground))"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.5"
          d="M102.3,21.9l-11.9,24.8l-3.2,16.1l12,13.1l3.2,17.2l-1.1,10.7l21.6,28l13.9,1.1l22.7-13.9l17.2-19.5l4.3-21.6l-10.7-22.7l-15-21.6l-19.5-16.1L102.3,21.9 M114.3,64l-3.2-17.2 M111,77.1l-1.1,10.7 M111,77.1l21.6,28 M132.6,105.1l13.9,1.1 M146.5,106.2l22.7-13.9 M169.2,92.3l17.2-19.5 M186.4,72.8l4.3-21.6 M190.7,51.2l-10.7-22.7 M180,28.5l-15-21.6 M165,6.9l-19.5-16.1 M114.3,64l-23.9-17.3 M87.2,62.9l-10.7,11.8 M111,77.1l-12.1-2.2 M111.1,77.1l3.1-13.1 M132.6,105.1l-17.7-26.9 M132.6,105.1l-21.6-28 M146.5,106.2l-13.9-1.1 M146.5,106.2l-33.5-28 M169.2,92.3l-22.7,13.9 M169.2,92.3l-36.6-14.1 M186.4,72.8l-17.2,19.5 M180,28.5l-15,21.6 M165,6.9l-45.5,39.8"
        />

        {/* Plexus Dots */}
        <circle cx="102.3" cy="21.9" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
        <circle cx="90.4" cy="46.7" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
        <circle cx="87.2" cy="62.9" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
        <circle cx="111.1" cy="77.1" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
        <circle cx="132.6" cy="105.1" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
        <circle cx="146.5" cy="106.2" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
        <circle cx="169.2" cy="92.3" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
        <circle cx="186.4" cy="72.8" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
        <circle cx="190.7" cy="51.2" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
        <circle cx="180" cy="28.5" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
        <circle cx="165" cy="6.9" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
        <circle cx="119.5" cy="5.8" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
        <circle cx="114.3" cy="64" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
        <circle cx="123.3" cy="46.7" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
        <circle cx="145.5" cy="47.8" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
        <circle cx="165" cy="48.9" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
        <circle cx="173.5" cy="64" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
        <circle cx="155.5" cy="80.3" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
        <circle cx="135.8" cy="78.1" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
        <circle cx="115.4" cy="87.8" r="2" fill="hsl(var(--foreground))" opacity="0.9" />
      </g>
    </svg>
  )
}
