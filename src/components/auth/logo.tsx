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
        <path
          fill="hsl(var(--primary))"
          d="M128 32C84 32 48 68.36 48 112c0 35.23 21.12 65.28 50.47 79.08.5.24 1.04.45 1.57.65 2.11.8 4.3.97 6.47.97h1.49c33.56 0 62.4-23.16 70.33-54.55C190.11 101.44 163.63 48.33 128 32z"
        />
        {/* Right Hemisphere */}
        <path
          fill="hsl(var(--accent))"
          d="M128 32c44 0 80 36.36 80 80 0 35.23-21.12 65.28-50.47 79.08-.5.24-1.04.45-1.57.65-2.11.8-4.3.97-6.47.97h-1.49c-33.56 0-62.4-23.16-70.33-54.55C65.89 101.44 92.37 48.33 128 32z"
          opacity="0.75"
        />
        {/* Stylized Folds/Gyri */}
        <path
          fill="hsl(var(--foreground))"
          d="M112 112c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm32 0c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm-16-32c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm0 64c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"
          opacity="0.1"
        />
        <path
          stroke="hsl(var(--foreground))"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          d="M128 128v24m-16-40a16 16 0 100 32m32-32a16 16 0 100 32"
          opacity="0.2"
        />
      </g>
    </svg>
  )
}
