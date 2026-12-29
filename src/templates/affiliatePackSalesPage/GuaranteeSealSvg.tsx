interface GuaranteeSealSvgProps {
  size?: number
  className?: string
}

export const GuaranteeSealSvg: React.FC<GuaranteeSealSvgProps> = ({
  size = 136,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 180 180"
      fill="none"
      role="img"
      aria-label="Selo de Garantia Incondicional de 7 Dias"
      className={className}
    >
      <defs>
        {/* Gradiente Esmeralda Principal */}
        <linearGradient
          id="sealEmeraldGrad"
          x1="20"
          y1="15"
          x2="160"
          y2="165"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="50%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>

        {/* Gradiente Dourado Sutil para Estrelas e Detalhes */}
        <linearGradient
          id="sealGoldGrad"
          x1="40"
          y1="30"
          x2="140"
          y2="150"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>

        {/* Fundo Interno Escuro */}
        <radialGradient id="sealBgGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#090d14" />
        </radialGradient>

        {/* Caminhos curvos para o texto superior e inferior */}
        <path id="topArcPath" d="M 32,90 A 58,58 0 1,1 148,90" />
        <path id="bottomArcPath" d="M 150,94 A 60,60 0 0,1 30,94" />
      </defs>

      {/* Brilho externo suave */}
      <circle cx="90" cy="90" r="84" fill="rgba(16, 185, 129, 0.08)" />

      {/* Anel externo serrilhado / medalha */}
      <circle
        cx="90"
        cy="90"
        r="78"
        fill="url(#sealBgGrad)"
        stroke="url(#sealEmeraldGrad)"
        strokeWidth="3"
      />

      {/* Anel pontilhado interno */}
      <circle
        cx="90"
        cy="90"
        r="70"
        fill="none"
        stroke="rgba(110, 231, 183, 0.35)"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />

      {/* Miolo central */}
      <circle
        cx="90"
        cy="90"
        r="46"
        fill="#0d131d"
        stroke="rgba(16, 185, 129, 0.45)"
        strokeWidth="1.5"
      />

      {/* Texto Curvo Superior: GARANTIA TOTAL */}
      <text
        fill="#6ee7b7"
        fontSize="10.5"
        fontWeight="800"
        letterSpacing="2.4"
        fontFamily="Inter, system-ui, sans-serif"
      >
        <textPath href="#topArcPath" startOffset="50%" textAnchor="middle">
          GARANTIA TOTAL
        </textPath>
      </text>

      {/* Texto Curvo Inferior: 100% SEGURO */}
      <text
        fill="#cbd5e1"
        fontSize="9.5"
        fontWeight="700"
        letterSpacing="2.1"
        fontFamily="Inter, system-ui, sans-serif"
      >
        <textPath href="#bottomArcPath" startOffset="50%" textAnchor="middle">
          RISCO ZERO
        </textPath>
      </text>

      {/* Estrelas laterais douradas */}
      <polygon
        points="31,90 33.2,94.5 38,95.2 34.5,98.6 35.3,103.4 31,101.1 26.7,103.4 27.5,98.6 24,95.2 28.8,94.5"
        fill="url(#sealGoldGrad)"
      />
      <polygon
        points="149,90 151.2,94.5 156,95.2 152.5,98.6 153.3,103.4 149,101.1 144.7,103.4 145.5,98.6 142,95.2 146.8,94.5"
        fill="url(#sealGoldGrad)"
      />

      {/* Número 7 em destaque no centro */}
      <text
        x="90"
        y="96"
        textAnchor="middle"
        fill="url(#sealEmeraldGrad)"
        fontSize="44"
        fontWeight="900"
        fontFamily="Inter, system-ui, sans-serif"
      >
        7
      </text>

      {/* Palavra DIAS abaixo do 7 */}
      <text
        x="90"
        y="115"
        textAnchor="middle"
        fill="#f8fafc"
        fontSize="12"
        fontWeight="800"
        letterSpacing="3"
        fontFamily="Inter, system-ui, sans-serif"
      >
        DIAS
      </text>

      {/* Fita inferior com selo de verificação */}
      <g transform="translate(53, 146)">
        <rect x="0" y="0" width="74" height="22" rx="11" fill="url(#sealEmeraldGrad)" />
        <text
          x="37"
          y="14.5"
          textAnchor="middle"
          fill="#052218"
          fontSize="9.5"
          fontWeight="800"
          letterSpacing="1.2"
          fontFamily="Inter, system-ui, sans-serif"
        >
          HOTMART
        </text>
      </g>
    </svg>
  )
}
