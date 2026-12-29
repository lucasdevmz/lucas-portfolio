import React from 'react'

export const BackgroundPattern: React.FC = () => {
  return (
    <div className="pf-bg-root" aria-hidden="true">
      <svg className="pf-bg-svg" width="100%" height="100%">
        <defs>
          <pattern id="portfolio-grid-circles" width="48" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="var(--border-color)"
              strokeOpacity="0.28"
              strokeWidth="0.8"
            />
            <circle
              cx="24"
              cy="24"
              r="5.5"
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.09"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#portfolio-grid-circles)" />
      </svg>

      <div className="pf-bg-glow" />
    </div>
  )
}
