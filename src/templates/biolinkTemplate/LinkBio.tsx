import React, { useState } from 'react'
import {
  Sparkles,
  Rocket,
  CreditCard,
  Package,
  Users,
  ArrowUpRight,
  CheckCircle2,
  X,
  MessageCircle,
  Zap,
  Lock,
} from 'lucide-react'
import './LinkBio.css'
import { BackgroundPattern } from '../../components/BackgroundPattern'
import profiliImage from '/images/logo_curto.jpg'
import { GuaranteeSealSvg } from '../affiliatePackSalesPage/GuaranteeSealSvg'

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
    title: 'Página de vendas oficial',
    subtitle: 'Veja as 4 páginas por dentro, bônus e garantia de 7 dias',
    url: 'https://go.hotmart.com/D109097840B',
    badge: 'MAIS ACESSADO',
    featured: true,
    icon: <Rocket size={20} />,
  },
  {
    id: 'checkout',
    title: 'Garantir acesso agora por apenas $29.99',
    subtitle: 'Pagamento único e acesso imediato ao código',
    url: 'https://pay.hotmart.com/D109097840B?checkoutMode=10',
    badge: '79% OFF',
    icon: <CreditCard size={20} />,
  },
  {
    id: 'product-page',
    title: 'Página do produto na Hotmart',
    subtitle: 'Detalhes técnicos, entregáveis e serviços opcionais',
    url: 'https://go.hotmart.com/D109097840B?dp=1',
    icon: <Package size={20} />,
  },
  {
    id: 'affiliates',
    title: 'Seja afiliado e ganhe 50% de comissão',
    subtitle: `Lucre divulgando o Pack Conversão Pro para produtores, coprodutores e afiliados`,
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
      <BackgroundPattern />

      <div className="lb-bg-glow" aria-hidden="true" />

      <main className="lb-container">
        {/* Cabeçalho do Perfil */}
        <header className="lb-profile">
          <div className="lb-avatar-ring">
            <div className="lb-avatar">
              <img src={profiliImage} alt="profile image" />
            </div>
            <span className="lb-status-dot" title="Disponível" />
          </div>

          <div className="lb-eyebrow">
            <Sparkles size={14} />
            <span>PACK CONVERSÃO PRO</span>
          </div>

          <h1 className="lb-name">Páginas de vendas rápidas que transformam cliques em lucro</h1>
          <p className="lb-bio">
            Estruturas prontas em <strong>React + TypeScript</strong> para produtores, afiliados e negócios digitais. Carregamento instantâneo e zero mensalidade.
          </p>

          <div className="lb-pills">
            <span
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Zap size={24} style={{ marginRight: 4 }} /> Carregamento Instantâneo
            </span>
            <span
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Lock size={24} style={{ marginRight: 4 }} /> Compra Segura Hotmart
            </span>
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
          <div className="ap-container lb-footer-trust ap-footer-inner">
                   <GuaranteeSealSvg size={112} className="ap-footer-seal" />
                   <p className="ap-footer-trust">
                     Compra 100% segura
                   </p>
                   <p>© {new Date().getFullYear()} Lucas Manuel • Pack Conversão Pro</p>
                 </div>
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
                <span>Solicitar afiliação na Hotmart</span>
                <ArrowUpRight size={18} />
              </a>

              <a href="mailto:equipeecomba@gmail.com" className="lb-btn-secondary">
                <MessageCircle size={17} />
                <span>Falar com suporte de afiliados</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default LinkBio
