import React, { useState } from 'react'
import {
  Sparkles,
  Rocket,
  CreditCard,
  Package,
  Users,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  X,
  MessageCircle,
  Code2,
} from 'lucide-react'
import './LinkBio.css'

interface BioLinkItem {
  id: string
  title: string
  subtitle: string
  url?: string
  badge?: string
  featured?: boolean
  icon: React.ReactNode
  isAffiliateTrigger?: boolean
}

const AFFILIATE_RECRUITING_URL =
  'https://affiliate.hotmart.com/affiliate-recruiting/view/4623P109097861'

const BIO_LINKS: BioLinkItem[] = [
  {
    id: 'sales-page',
    title: 'Página de Vendas Oficial',
    subtitle: 'Veja as 4 páginas por dentro, bônus e garantia de 7 dias',
    url: 'https://go.hotmart.com/D109097840B',
    badge: 'MAIS ACESSADO',
    featured: true,
    icon: <Rocket size={20} />,
  },
  {
    id: 'checkout',
    title: 'Garantir Acesso Agora ($29.99)',
    subtitle: 'Pagamento único • Acesso imediato ao código na Hotmart',
    url: 'https://pay.hotmart.com/D109097840B?checkoutMode=10',
    badge: '79% OFF',
    icon: <CreditCard size={20} />,
  },
  {
    id: 'product-page',
    title: 'Página do Produto na Hotmart',
    subtitle: 'Detalhes técnicos, entregáveis e serviços opcionais',
    url: 'https://go.hotmart.com/D109097840B?dp=1',
    icon: <Package size={20} />,
  },
  {
    id: 'affiliates',
    title: 'Seja Afiliado — 50% de Comissão',
    subtitle: 'Lucre divulgando o Pack Conversão Pro + Ranking Mensal',
    url: AFFILIATE_RECRUITING_URL,
    badge: 'PARCERIA',
    icon: <Users size={20} />,
    isAffiliateTrigger: true,
  },
]

export const LinkBio: React.FC = () => {
  const [affiliateModalOpen, setAffiliateModalOpen] = useState(false)

  return (
    <div className="lb-wrapper">
      {/* Camada de fundo: Grade + Círculo dentro de cada célula + Brilho */}
      <svg className="lb-bg-pattern" aria-hidden="true">
        <defs>
          <pattern id="lb-grid-circles" width="44" height="44" patternUnits="userSpaceOnUse">
            <path
              d="M 44 0 L 0 0 0 44"
              fill="none"
              stroke="rgba(148, 163, 184, 0.14)"
              strokeWidth="1"
            />
            <circle
              cx="22"
              cy="22"
              r="7"
              fill="none"
              stroke="rgba(16, 185, 129, 0.22)"
              strokeWidth="1.2"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#lb-grid-circles)" />
      </svg>

      <div className="lb-bg-glow" aria-hidden="true" />

      <main className="lb-container">
        {/* Cabeçalho do Perfil */}
        <header className="lb-profile">
          <div className="lb-avatar-ring">
            <div className="lb-avatar">
              <Code2 size={32} />
            </div>
            <span className="lb-status-dot" title="Disponível" />
          </div>

          <div className="lb-eyebrow">
            <Sparkles size={14} />
            <span>PACK CONVERSÃO PRO</span>
          </div>

          <h1 className="lb-name">Lucas Manuel</h1>
          <p className="lb-bio">
            Estruturas de alta conversão em <strong>React + TypeScript</strong> para produtores,
            afiliados e negócios digitais. Zero mensalidade.
          </p>

          <div className="lb-pills">
            <span>⚡ Carregamento Instantâneo</span>
            <span>🔒 Compra Segura Hotmart</span>
          </div>
        </header>

        {/* Lista de Links */}
        <section className="lb-links-list" aria-label="Links principais">
          {BIO_LINKS.map((item) => {
            if (item.isAffiliateTrigger) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAffiliateModalOpen(true)}
                  className="lb-link-card lb-link-affiliate"
                >
                  <div className="lb-link-icon">{item.icon}</div>
                  <div className="lb-link-body">
                    <div className="lb-link-top">
                      <strong>{item.title}</strong>
                      {item.badge && <span className="lb-badge">{item.badge}</span>}
                    </div>
                    <span>{item.subtitle}</span>
                  </div>
                  <ArrowUpRight size={19} className="lb-arrow" />
                </button>
              )
            }

            return (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`lb-link-card ${item.featured ? 'lb-link-featured' : ''}`}
              >
                <div className="lb-link-icon">{item.icon}</div>
                <div className="lb-link-body">
                  <div className="lb-link-top">
                    <strong>{item.title}</strong>
                    {item.badge && (
                      <span className={`lb-badge ${item.featured ? 'lb-badge-dark' : ''}`}>
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span>{item.subtitle}</span>
                </div>
                <ArrowUpRight size={19} className="lb-arrow" />
              </a>
            )
          })}
        </section>

        {/* Rodapé */}
        <footer className="lb-footer">
          <div className="lb-footer-trust">
            <ShieldCheck size={16} />
            <span>Garantia incondicional de 7 dias • Suporte oficial</span>
          </div>
          <p>© {new Date().getFullYear()} Lucas Manuel • Pack Conversão Pro</p>
        </footer>
      </main>

      {/* Modal de Recrutamento de Afiliados */}
      {affiliateModalOpen && (
        <div
          className="lb-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="affiliate-modal-title"
          onClick={() => setAffiliateModalOpen(false)}
        >
          <div className="lb-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lb-modal-close"
              aria-label="Fechar"
              onClick={() => setAffiliateModalOpen(false)}
            >
              <X size={20} />
            </button>

            <div className="lb-eyebrow">
              <Users size={14} />
              <span>PROGRAMA DE AFILIADOS</span>
            </div>

            <h2 id="affiliate-modal-title">Lucre 50% de Comissão por Venda</h2>
            <p className="lb-modal-desc">
              Divulgue um produto de alta demanda para produtores, coprodutores e afiliados que
              precisam de páginas rápidas e profissionais.
            </p>

            <ul className="lb-modal-list">
              <li>
                <CheckCircle2 size={17} />
                <span>
                  <strong>50% de comissão</strong> direta na Hotmart ($29.99)
                </span>
              </li>
              <li>
                <CheckCircle2 size={17} />
                <span>
                  <strong>4 páginas inclusas</strong> + aulas passo a passo na área de membros
                </span>
              </li>
              <li>
                <CheckCircle2 size={17} />
                <span>
                  <strong>Ranking Mensal</strong> com premiação extra em dólar (USD)
                </span>
              </li>
              <li>
                <CheckCircle2 size={17} />
                <span>Kit com mockups e copies prontas para divulgar</span>
              </li>
            </ul>

            <div className="lb-modal-actions">
              <a
                href={AFFILIATE_RECRUITING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="lb-btn-primary"
              >
                <span>Solicitar Afiliação na Hotmart</span>
                <ArrowUpRight size={18} />
              </a>

              <a href="mailto:equipeecomba@gmail.com" className="lb-btn-secondary">
                <MessageCircle size={17} />
                <span>Falar com Suporte (equipeecomba@gmail.com)</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default LinkBio
