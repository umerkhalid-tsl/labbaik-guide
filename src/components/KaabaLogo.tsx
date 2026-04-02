import { cn } from '../lib/utils'

export const KaabaLogo = ({ className, variant = 'primary' }: { className?: string, variant?: 'primary' | 'white' | 'gold' }) => {
  const colors = {
    primary: {
      top: '#0A5A44',
      side1: '#064E3B',
      side2: '#043D2E',
      line: '#B45309'
    },
    white: {
      top: '#FFFFFF',
      side1: '#F3F4F6',
      side2: '#E5E7EB',
      line: '#B45309'
    },
    gold: {
      top: '#FBBF24',
      side1: '#B45309',
      side2: '#92400E',
      line: '#FFFFFF'
    }
  }[variant]

  return (
    <svg 
      viewBox="0 0 100 100" 
      xmlns="http://www.w3.org/2000/svg" 
      className={cn("w-full h-full", className)}
    >
      {/* Base Cube Isometric - Expanded to fill more space */}
      <path d="M50 5 L90 25 L90 75 L50 95 L10 75 L10 25 Z" fill={colors.side1} />
      <path d="M50 5 L90 25 L50 45 L10 25 Z" fill={colors.top} />
      <path d="M50 95 L90 75 L90 25 L50 45 Z" fill={colors.side2} />
      
      {/* Kaaba Door / Portal detail - Positioned for the larger cube */}
      <rect x="42" y="52" width="16" height="22" rx="2" fill={colors.line} fillOpacity="0.8" />
      
      {/* Golden Kiswa line - Thicker for visibility */}
      <path d="M10 28 L50 48 L90 28" fill="none" stroke={colors.line} strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}
