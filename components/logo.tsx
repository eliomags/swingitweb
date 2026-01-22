'use client'

import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showText?: boolean
}

export function Logo({ className, size = 'md', showText = true }: LogoProps) {
  const sizes = {
    sm: { icon: 32, text: 'text-lg' },
    md: { icon: 48, text: 'text-2xl' },
    lg: { icon: 64, text: 'text-3xl' },
    xl: { icon: 96, text: 'text-5xl' },
  }

  const { icon, text } = sizes[size]

  return (
    <div className={cn('flex items-center gap-3', className)}>
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary"
      >
        {/* Elegant swing arc */}
        <path
          d="M20 25 Q50 5 80 25"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        
        {/* Left swing rope */}
        <line
          x1="32"
          y1="20"
          x2="35"
          y2="55"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        
        {/* Right swing rope */}
        <line
          x1="68"
          y1="20"
          x2="65"
          y2="55"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        
        {/* Swing seat */}
        <line
          x1="30"
          y1="58"
          x2="70"
          y2="58"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        
        {/* Left figure - simplified elegant silhouette */}
        <ellipse
          cx="40"
          cy="42"
          rx="6"
          ry="7"
          fill="currentColor"
        />
        <path
          d="M40 49 L40 56"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        
        {/* Right figure - simplified elegant silhouette */}
        <ellipse
          cx="60"
          cy="42"
          rx="6"
          ry="7"
          fill="currentColor"
        />
        <path
          d="M60 49 L60 56"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        
        {/* Connection heart between figures */}
        <path
          d="M48 48 C48 45 50 44 50 46 C50 44 52 45 52 48 C52 50 50 52 50 52 C50 52 48 50 48 48"
          fill="currentColor"
          opacity="0.6"
        />
      </svg>
      
      {showText && (
        <span className={cn('font-serif font-light tracking-[0.2em] text-foreground', text)}>
          DUET
        </span>
      )}
    </div>
  )
}

export function LogoMark({ className, size = 48 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('text-primary', className)}
    >
      {/* Elegant swing arc */}
      <path
        d="M20 25 Q50 5 80 25"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      
      {/* Left swing rope */}
      <line
        x1="32"
        y1="20"
        x2="35"
        y2="55"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      
      {/* Right swing rope */}
      <line
        x1="68"
        y1="20"
        x2="65"
        y2="55"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      
      {/* Swing seat */}
      <line
        x1="30"
        y1="58"
        x2="70"
        y2="58"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      
      {/* Left figure */}
      <ellipse
        cx="40"
        cy="42"
        rx="6"
        ry="7"
        fill="currentColor"
      />
      <path
        d="M40 49 L40 56"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      
      {/* Right figure */}
      <ellipse
        cx="60"
        cy="42"
        rx="6"
        ry="7"
        fill="currentColor"
      />
      <path
        d="M60 49 L60 56"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      
      {/* Heart */}
      <path
        d="M48 48 C48 45 50 44 50 46 C50 44 52 45 52 48 C52 50 50 52 50 52 C50 52 48 50 48 48"
        fill="currentColor"
        opacity="0.6"
      />
    </svg>
  )
}
