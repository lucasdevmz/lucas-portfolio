import {
  Zap,
  LockOpen,
  Layers,
  Infinity as InfinityIcon,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react'
import './WhyBuySection.css'

interface ComparisonRow {
  criterion: string
  packPro: string
  freeBuilders: string
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Velocidade no Tráfego Pago',
    packPro: 'Carregamento instantâneo em React (não perde cliques no 3G/4G)',
    freeBuilders: 'Scripts pesados que atrasam a abertura e queimam verba de anúncios',
  },
  {
    criterion: 'Propriedade e Independência',
    packPro: 'Código 100% seu: hospede grátis na Vercel/Netlify com seu domínio',
    freeBuilders: 'Você fica preso à plataforma; se mudar de rede, perde a estrutura',
  },
  {
    criterion: 'Design e Credibilidade',
    packPro: 'Visual moderno sob medida, sem cara de "template padrão"',
    freeBuilders: 'Layouts genéricos que o público já reconhece e ignora',
  },
  {
    criterion: 'Limite de Projetos',
    packPro: 'Duplique a pasta e crie páginas ilimitadas para vários produtos',
    freeBuilders: 'Limitações de blocos, subdomínios ou cobranças por recursos extras',
  },
  {
    criterion: 'Custo ao Longo do Tempo',
    packPro: 'Pagamento único de $29.99 (zero mensalidades para sempre)',
    freeBuilders: 'Planos mensais recorrentes ou taxas extras para liberar recursos',
  },
]

export const WhyBuySection: React.FC = () => {
  return (
    <section className="ap-section ap-section-alt" id="por-que-comprar">
      <div className="ap-container">
        <div className="ap-section-head">
          <span className="ap-pill-badge">
            <Sparkles size={15} />
            <span>COMPARATIVO REAL</span>
          </span>
          <h2>
            Por que comprar este pacote se já existem construtores gratuitos na Hotmart e em outros
            sites?
          </h2>
          <p>
            Ferramentas gratuitas quebram o galho no início, mas quem leva tráfego pago e vendas a
            sério esbarra rápido em lentidão, bloqueios e visual genérico. Veja a diferença na
            prática:
          </p>
        </div>

        {/* 4 Pilares de Diferenciação */}
        <div className="ap-why-grid">
          <article className="ap-why-card">
            <div className="ap-why-icon">
              <Zap size={22} />
            </div>
            <h3>1. Velocidade que salva seus anúncios</h3>
            <p>
              Cada segundo de atraso faz o visitante fechar a página antes mesmo de ver a oferta. O
              código em <strong>React + TypeScript</strong> abre em milissegundos no telemóvel.
            </p>
          </article>

          <article className="ap-why-card">
            <div className="ap-why-icon">
              <LockOpen size={22} />
            </div>
            <h3>2. O código é seu — sem ficar refém</h3>
            <p>
              Não dependa das regras ou quedas de um construtor. Você pode publicar gratuitamente na{' '}
              <strong>Vercel ou Netlify</strong>, ligar seu domínio próprio e usar em qualquer
              plataforma (Hotmart, Kiwify, Monetizze, etc.).
            </p>
          </article>

          <article className="ap-why-card">
            <div className="ap-why-icon">
              <Layers size={22} />
            </div>
            <h3>3. Estrutura validada para conversão</h3>
            <p>
              Não é apenas um layout bonito: já vem com <strong>VSL sem distrações</strong>,
              <strong>Oferta Direta</strong>, bloco <em>"O que é / O que não é"</em>, ancoragem de
              bônus e FAQ estratégico.
            </p>
          </article>

          <article className="ap-why-card">
            <div className="ap-why-icon">
              <InfinityIcon size={22} />
            </div>
            <h3>4. Uso ilimitado sem mensalidade</h3>
            <p>
              Você paga <strong>apenas uma vez ($29.99)</strong> e pode duplicar o projeto para
              lançar quantos produtos, páginas de captura ou links da bio quiser.
            </p>
          </article>
        </div>

        {/* Tabela Comparativa */}
        <div className="ap-compare-wrap">
          <div
            className="ap-compare-table"
            role="table"
            aria-label="Comparativo Pack Conversão Pro vs Construtores Gratuitos"
          >
            <div className="ap-compare-row ap-compare-header" role="row">
              <div
                className="ap-compare-cell"
                role="columnheader"
                style={{ textTransform: 'uppercase' }}
              >
                Critério
              </div>
              <div
                className="ap-compare-cell ap-compare-pro"
                role="columnheader"
                style={{ textTransform: 'uppercase' }}
              >
                Pack Conversão Pro (React + TS)
              </div>
              <div
                className="ap-compare-cell ap-compare-other"
                role="columnheader"
                style={{ textTransform: 'uppercase' }}
              >
                Construtores Gratuitos / Genéricos
              </div>
            </div>

            {COMPARISON_ROWS.map((row) => (
              <div key={row.criterion} className="ap-compare-row" role="row">
                <div className="ap-compare-cell ap-compare-criterion" role="cell">
                  {row.criterion}
                </div>
                <div className="ap-compare-cell ap-compare-pro" role="cell">
                  <CheckCircle2 size={18} className="ap-ok" />
                  <span>{row.packPro}</span>
                </div>
                <div className="ap-compare-cell ap-compare-other" role="cell">
                  <XCircle size={18} className="ap-no" />
                  <span>{row.freeBuilders}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="ap-section-cta-center">
          <a href="#checkout" className="ap-btn-primary">
            <span>Quero ter minha própria estrutura profissional</span>
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}
