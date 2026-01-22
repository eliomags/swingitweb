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
        {/* Elegant swing arc - curved top bar */}
        <path
          d="M15 22 Q50 2 85 22"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Left swing rope */}
        <line
          x1="30"
          y1="16"
          x2="34"
          y2="52"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Right swing rope */}
        <line
          x1="70"
          y1="16"
          x2="66"
          y2="52"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Swing seat */}
        <line
          x1="28"
          y1="55"
          x2="72"
          y2="55"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Left figure - elegant minimalistic silhouette */}
        <circle
          cx="40"
          cy="38"
          r="6"
          fill="currentColor"
        />
        <path
          d="M40 44 L40 54"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Left figure legs dangling */}
        <path
          d="M38 54 L36 66"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M42 54 L44 66"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Right figure - elegant minimalistic silhouette */}
        <circle
          cx="60"
          cy="38"
          r="6"
          fill="currentColor"
        />
        <path
          d="M60 44 L60 54"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Right figure legs dangling */}
        <path
          d="M58 54 L56 66"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M62 54 L64 66"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Subtle connection - hands touching in the middle */}
        <path
          d="M44 48 Q50 46 56 48"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
      </svg>

      {showText && (
        <span className={cn('font-serif font-light tracking-[0.15em] text-foreground', text)}>
          SWINGIT
        </span>
      )}
    </div>
  )
}

export function LogoMark({ className, size = 'md' }: { className?: string; size?: 'sm' | 'md' | 'lg' | 'xl' | number }) {
  const sizes = {
    sm: 32,
    md: 48,
    lg: 64,
    xl: 96,
  }
  const iconSize = typeof size === 'number' ? size : sizes[size]

  return (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('text-primary', className)}
    >
      {/* Elegant swing arc */}
      <path
        d="M15 22 Q50 2 85 22"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Left swing rope */}
      <line
        x1="30"
        y1="16"
        x2="34"
        y2="52"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Right swing rope */}
      <line
        x1="70"
        y1="16"
        x2="66"
        y2="52"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Swing seat */}
      <line
        x1="28"
        y1="55"
        x2="72"
        y2="55"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Left figure */}
      <circle
        cx="40"
        cy="38"
        r="6"
        fill="currentColor"
      />
      <path
        d="M40 44 L40 54"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M38 54 L36 66"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M42 54 L44 66"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Right figure */}
      <circle
        cx="60"
        cy="38"
        r="6"
        fill="currentColor"
      />
      <path
        d="M60 44 L60 54"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M58 54 L56 66"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M62 54 L64 66"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Hands touching */}
      <path
        d="M44 48 Q50 46 56 48"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
    </svg>
  )
}
