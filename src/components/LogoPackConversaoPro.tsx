interface LogoProps {
  className?: string;
}

export const LogoPackConversaoPro: React.FC<LogoProps> = ({ className = 'ap-header-logo' }) => (
  <svg
    viewBox="0 0 380 80"
    fill="none"
    xmlns="http://w3.org"
    className={className}
    role="img"
    aria-label="Pack Conversão Pro"
  >
    <defs>
      <filter id="pcp-ring-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* Círculo base e anel verde neon */}
    <circle cx="40" cy="40" r="36" fill="#0B1116" stroke="#1E293B" strokeWidth="3" />
    <circle
      cx="40"
      cy="40"
      r="31.5"
      stroke="#10B981"
      strokeWidth="2"
      filter="url(#pcp-ring-glow)"
    />

    {/* 1. Letra P (Esquerda - Verde Esmeralda encorpado) */}
    <path
      d="M15 27H24.5C29.5 27 32.5 30 32.5 34.8C32.5 39.6 29.5 42.6 24.5 42.6H20.5V53H15V27ZM20.5 37.8H24C26.2 37.8 27.3 36.7 27.3 34.8C27.3 32.9 26.2 31.8 24 31.8H20.5V37.8Z"
      fill="#10B981"
    />

    {/* 2. Letra C (Centro - Branco grosso com pontas em chevron) */}
    <path
      d="M46.5 32.5C42 32.5 39 35.5 39 40C39 44.5 42 47.5 46.5 47.5H48.5L51.5 50.2L48.5 53H45.8C38.2 53 33.2 47.8 33.2 40C33.2 32.2 38.2 27 45.8 27H48.5L51.5 29.8L48.5 32.5H46.5Z"
      fill="#FFFFFF"
    />
    {/* Chevron interno no arco do C */}
    <path
      d="M36.5 36.5L33.5 40L36.5 43.5"
      stroke="#0B1116"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* 3. Letra P (Direita - Dupla camada Verde + Contorno Branco) */}
    <path
      d="M52.5 27H60.5C65.5 27 68.5 30 68.5 34.8C68.5 39.6 65.5 42.6 60.5 42.6H57.5V53H52.5V27Z"
      fill="#10B981"
    />
    {/* Contorno branco sobreposto na curva do P direito */}
    <path
      d="M55.5 30.2H60.2C63.6 30.2 65.6 32 65.6 34.8C65.6 37.6 63.6 39.4 60.2 39.4H55.5V49.8"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Texto da Marca */}
    <text
      x="90"
      y="48"
      fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
      fontSize="26"
      fontWeight="800"
      letterSpacing="-0.5"
    >
      <tspan fill="#FFFFFF">Pack </tspan>
      <tspan fill="#10B981">Conversão </tspan>
      <tspan fill="#FFFFFF">Pro</tspan>
    </text>
  </svg>
);
