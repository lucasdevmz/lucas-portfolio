import React, { useEffect, useState } from 'react'
import {
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Code2,
  Gift,
  Layers,
  MessageCircle,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
  UserCheck,
  UserX,
  Wrench,
  XCircle,
} from 'lucide-react'
import { affiliatePackData } from './data'
import './AffiliatePackSalesPage.css'
import { WhyBuySection } from './WhyBuySection'
import { BackgroundPattern } from '../../components/BackgroundPattern'
import { GuaranteeSealSvg } from './GuaranteeSealSvg'
import { LogoPackConversaoPro } from '../../components/LogoPackConversaoPro'

export const AffiliatePackSalesPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({})

  const markImgError = (key: string) => {
    setImgErrors((prev) => ({ ...prev, [key]: true }))
  }

  const whatsappUrl = `https://wa.me/${affiliatePackData.whatsappNumber}'?text='${encodeURIComponent(
    `Olá! Vi o *${affiliatePackData.brandName}* ${affiliatePackData.canonicalUrl} e quero tirar uma dúvida antes do checkout da Hotmart.`,
  )}`

  useEffect(() => {
    document.title = affiliatePackData.seoTitle

    const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, key)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    upsertMeta('name', 'description', affiliatePackData.seoDescription)
    upsertMeta('property', 'og:title', affiliatePackData.seoTitle)
    upsertMeta('property', 'og:description', affiliatePackData.seoDescription)
    upsertMeta('property', 'og:url', affiliatePackData.canonicalUrl)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('name', 'twitter:card', 'summary_large_image')

    const ogImageUrl = affiliatePackData.ogImage || 'https://lucasalface.com'
    upsertMeta('property', 'og:image', ogImageUrl)

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = affiliatePackData.canonicalUrl

    // Dados Estruturados JSON-LD (Schema.org Product)
    const scriptId = 'pack-conversao-pro-jsonld'
    let script = document.getElementById(scriptId) as HTMLScriptElement | null
    if (!script) {
      script = document.createElement('script')
      script.id = scriptId
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: affiliatePackData.seoTitle,
      image: [ogImageUrl],
      description: affiliatePackData.seoDescription,
      brand: {
        '@type': 'Brand',
        name: affiliatePackData.author.name,
      },
      offers: {
        '@type': 'Offer',
        url: affiliatePackData.canonicalUrl,
        priceCurrency: 'USD',
        price: '29.99',
        priceValidUntil: '2027-12-31',
        availability: 'https://schema.org',
        seller: {
          '@type': 'Person',
          name: affiliatePackData.author.name,
        },
      },
    })

    return () => {
      document.title = 'Lucas Manuel | Desenvolvedor Full Stack'
      const existingScript = document.getElementById(scriptId)
      if (existingScript) {
        existingScript.remove()
      }
    }
  }, [])

  return (
    <div className="ap-wrapper">
      <BackgroundPattern />
      <header className="ap-header">
        <div className="ap-container ap-header-inner">
          <a href="#" className="ap-logo-link" aria-label={affiliatePackData.brandName}>
            <LogoPackConversaoPro className="ap-header-logo" />
          </a>

          <a
            href={affiliatePackData.checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ap-header-btn"
          >
            Quero meu pacote de vendas agora
          </a>
        </div>
      </header>

      <main>
        {/* 1. Hero (Atenção: Resultado + Prazo + Quebra de Objeção) */}
        <section className="ap-hero">
          <div className="ap-container ap-hero-content">
            <div className="ap-eyebrow">
              <ShieldCheck size={16} />
              <span>{affiliatePackData.hero.eyebrow}</span>
            </div>

            <h1 className="ap-title">
              {affiliatePackData.hero.title}{' '}
              <span className="ap-highlight">{affiliatePackData.hero.highlight}</span>
            </h1>

            <p className="ap-subtitle">{affiliatePackData.hero.subtitle}</p>

            <div className="ap-hero-actions">
              <a
                href={affiliatePackData.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ap-btn-primary"
              >
                <span>{affiliatePackData.hero.primaryCta}</span>
                <ArrowRight size={18} />
              </a>
              <a href="#preview-visual" className="ap-btn-secondary">
                {affiliatePackData.hero.secondaryCta}
              </a>
            </div>

            <div className="ap-trust-grid">
              {affiliatePackData.trustStrip.map((item, idx) => (
                <div key={idx} className="ap-trust-item">
                  <CheckCircle2 size={16} className="ap-ok" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Boas-Vindas & Identificação com o Problema */}
        <section className="ap-section ap-section-alt">
          <div className="ap-container ap-welcome-wrap">
            <div className="ap-section-head ap-section-head-centered">
              <span className="ap-pill-badge">
                <AlertCircle size={14} />
                <span>{affiliatePackData.welcomeStory.badge}</span>
              </span>
              <h2>{affiliatePackData.welcomeStory.title}</h2>
            </div>

            <div className="ap-welcome-body">
              {affiliatePackData.welcomeStory.paragraphs.map((paragraph, idx) => (
                <p key={idx} style={{ textAlign: 'center' }}>
                  {paragraph}
                </p>
              ))}
              <blockquote style={{ fontStyle: 'italic' }} className="ap-welcome-quote">
                {affiliatePackData.welcomeStory.highlightQuote}
              </blockquote>
            </div>
          </div>
        </section>

        {/* 3. Preview Visual do Produto */}
        <section id="preview-visual" className="ap-section">
          <div className="ap-container">
            <div className="ap-section-head ap-section-head-centered">
              <span className="ap-pill-badge">
                <MonitorSmartphone size={14} />
                <span>{affiliatePackData.productPreview.badge}</span>
              </span>
              <h2>{affiliatePackData.productPreview.title}</h2>
              <p>{affiliatePackData.productPreview.subtitle}</p>
            </div>

            <div className="ap-showcase-frame">
              {!imgErrors['main-mockup'] ? (
                <img
                  src={affiliatePackData.productPreview.mainMockupUrl}
                  alt={affiliatePackData.productPreview.mainMockupAlt}
                  className="ap-showcase-img"
                  loading="lazy"
                  onError={() => markImgError('main-mockup')}
                />
              ) : (
                <div className="ap-showcase-fallback">
                  <MonitorSmartphone size={40} className="ap-accent-icon" />
                  <strong>Preview Visual: 4 Templates Responsivos (Desktop + Mobile)</strong>
                  <span>
                    Adicione sua imagem em{' '}
                    <code>public{affiliatePackData.productPreview.mainMockupUrl}</code>
                  </span>
                </div>
              )}
            </div>

            <div className="ap-captions-grid">
              {affiliatePackData.productPreview.captions.map((cap, idx) => (
                <div key={idx} className="ap-caption-card">
                  <CheckCircle2 size={18} className="ap-ok" />
                  <div>
                    <strong>{cap.label}</strong>
                    <p>{cap.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="ap-section-cta-center">
              <a
                href={affiliatePackData.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ap-btn-primary"
              >
                <span>{affiliatePackData.productPreview.midPageCta}</span>
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* 4. Para quem é / Para quem não é */}
        <section className="ap-section ap-section-alt">
          <div className="ap-container">
            <div className="ap-section-head ap-section-head-centered">
              <h2>Este produto é para você?</h2>
              <p>Veja rapidamente se este pacote faz sentido para o seu negócio.</p>
            </div>

            <div className="ap-audience-grid">
              <article className="ap-audience-card ap-audience-yes">
                <h3>
                  <UserCheck size={20} className="ap-ok" />
                  <span>{affiliatePackData.audience.forWhoTitle}</span>
                </h3>
                <ul>
                  {affiliatePackData.audience.forWhoItems.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={17} className="ap-ok" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="ap-audience-card ap-audience-no">
                <h3>
                  <UserX size={20} className="ap-no" />
                  <span>{affiliatePackData.audience.notForWhoTitle}</span>
                </h3>
                <ul>
                  {affiliatePackData.audience.notForWhoItems.map((item, idx) => (
                    <li key={idx}>
                      <XCircle size={17} className="ap-no" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <WhyBuySection />

        {/* 5. Produto Principal + Bónus */}
        <section id="incluso" className="ap-section">
          <div className="ap-container">
            <div className="ap-section-head">
              <h2>
                <Layers size={22} className="ap-accent-icon" />
                <span>O que vai encontrar neste produto?</span>
              </h2>
              <p>As duas estruturas essenciais para anunciar e vender como afiliado ou produtor.</p>
            </div>

            <div className="ap-grid-2">
              {affiliatePackData.mainDeliverables.map((item) => (
                <article key={item.id} className="ap-card ap-card-main">
                  {item.previewImage && !imgErrors[item.id] && (
                    <div className="ap-card-thumb">
                      <img
                        src={item.previewImage}
                        alt={item.previewAlt || item.title}
                        loading="lazy"
                        onError={() => markImgError(item.id)}
                      />
                    </div>
                  )}
                  <span className="ap-card-tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>

            <div className="ap-bonus-heading">
              <span className="ap-pill-badge">
                <Gift size={14} />
                Bónus incluídos
              </span>
              <h2>Também você terá Bónus!</h2>
              <p>
                Não são brindes descartáveis: cada bónus tem valor avulso em USD e entra embutido na
                oferta.
              </p>
            </div>

            <div className="ap-grid-2 ap-bonus-grid">
              {affiliatePackData.bonuses.map((bonus) => (
                <article key={bonus.id} className="ap-card ap-card-bonus">
                  {bonus.previewImage && !imgErrors[bonus.id] && (
                    <div className="ap-card-thumb">
                      <img
                        src={bonus.previewImage}
                        alt={bonus.previewAlt || bonus.title}
                        loading="lazy"
                        onError={() => markImgError(bonus.id)}
                      />
                    </div>
                  )}
                  <span className="ap-card-tag">{bonus.tag}</span>
                  {bonus.standaloneValueUsd && (
                    <div className="ap-bonus-value">
                      <span>Valor avulso</span>
                      <strong>{bonus.standaloneValueUsd}</strong>
                    </div>
                  )}
                  <h3>{bonus.title}</h3>
                  <p>{bonus.description}</p>
                </article>
              ))}
            </div>

            <div className="ap-section-cta-center">
              <a
                href={affiliatePackData.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ap-btn-primary"
              >
                <span>Ver condições e garantir os 4 templates</span>
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* 6. Bloco de Autoridade */}
        <section className="ap-section ap-section-alt">
          <div className="ap-container ap-author-section">
            <div className="ap-author-image-wrap">
              {affiliatePackData.author.avatarUrl && !imgErrors['author-avatar'] ? (
                <img
                  src={affiliatePackData.author.avatarUrl}
                  alt={affiliatePackData.author.name}
                  className="ap-author-avatar"
                  loading="lazy"
                  onError={() => markImgError('author-avatar')}
                />
              ) : (
                <div className="ap-author-avatar-fallback">
                  <Code2 size={42} />
                </div>
              )}
            </div>

            <div className="ap-author-content">
              <span className="ap-pill-badge">
                <Award size={14} />
                {affiliatePackData.author.badge}
              </span>
              <h2>{affiliatePackData.author.name}</h2>
              <p className="ap-author-role">{affiliatePackData.author.role}</p>

              {affiliatePackData.author.bio.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}

              <ul className="ap-author-credentials">
                {affiliatePackData.author.credentials.map((cred, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={16} className="ap-ok" />
                    <span>{cred}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 7. Serviços opcionais, preço e garantia */}
        <section id="oferta" className="ap-section">
          <div className="ap-container">
            <div className="ap-section-head ap-section-head-centered">
              <span className="ap-pill-badge">
                <Wrench size={14} />
                Opções de implementação
              </span>
              <h2>Serviços opcionais no checkout da Hotmart</h2>
              <p>{affiliatePackData.pricing.checkoutSelectionNote}</p>
            </div>

            <div className="ap-service-grid">
              {affiliatePackData.serviceOptions.map((srv) => (
                <article key={srv.id} className="ap-service-card">
                  <div className="ap-service-card-heading">
                    <h3>{srv.name}</h3>
                    {srv.badge && <span className="ap-service-badge">{srv.badge}</span>}
                  </div>
                  <p>{srv.summary}</p>
                  <span className="ap-service-note">{srv.checkoutNote}</span>
                </article>
              ))}
            </div>

            <div className="ap-pricing-layout">
              <article className="ap-pricing-card">
                <span className="ap-platform-label">
                  <ShieldCheck size={16} />
                  {affiliatePackData.platformName}
                </span>
                <h2>Acesso Completo ao Pack</h2>
                <p className="ap-pricing-billing">{affiliatePackData.pricing.billingLabel}</p>

                <div className="ap-price-anchor">
                  <span>De</span>
                  <del>{affiliatePackData.pricing.anchorValueUsd}</del>
                </div>

                <div className="ap-current-price">
                  <strong>{affiliatePackData.pricing.currentPriceUsd}</strong>
                  <span>USD</span>
                </div>

                <p className="ap-value-note">{affiliatePackData.pricing.valueBreakdownNote}</p>

                <a
                  href={affiliatePackData.checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ap-btn-primary ap-pricing-cta"
                >
                  <span>{affiliatePackData.pricing.primaryCheckoutCta}</span>
                  <ArrowRight size={18} />
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ap-btn-secondary ap-whatsapp-link"
                >
                  <MessageCircle size={17} />
                  Dúvidas antes de comprar
                </a>

                <p className="ap-checkout-note">
                  {affiliatePackData.pricing.checkoutSelectionNote}
                </p>
              </article>

              <aside className="ap-guarantee-card">
                <div className="ap-guarantee-icon">
                  <ShieldCheck size={34} />
                </div>
                <span className="ap-pill-badge">{affiliatePackData.guarantee.badge}</span>
                <h2>{affiliatePackData.guarantee.title}</h2>
                <p>{affiliatePackData.guarantee.description}</p>
                <div className="ap-guarantee-seal">
                  <CheckCircle2 size={17} />
                  <span>{affiliatePackData.guarantee.platformSeal}</span>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 8. O que é / O que não é */}
        <section className="ap-section ap-section-alt">
          <div className="ap-container">
            <div className="ap-section-head ap-section-head-centered">
              <h2>O que é / O que não é</h2>
              <p>Limites exatos da entrega para alinhar expectativas técnicas.</p>
            </div>

            <div className="ap-clarity-grid">
              <article className="ap-clarity-card ap-clarity-yes">
                <h3>
                  <CheckCircle2 size={20} className="ap-ok" />
                  {affiliatePackData.clarity.isTitle}
                </h3>
                <ul>
                  {affiliatePackData.clarity.isItems.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={17} className="ap-ok" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="ap-clarity-card ap-clarity-no">
                <h3>
                  <XCircle size={20} className="ap-no" />
                  {affiliatePackData.clarity.isNotTitle}
                </h3>
                <ul>
                  {affiliatePackData.clarity.isNotItems.map((item, idx) => (
                    <li key={idx}>
                      <XCircle size={17} className="ap-no" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* 9. FAQ + CTA Final */}
        <section className="ap-section">
          <div className="ap-container ap-faq-container">
            <div className="ap-section-head ap-section-head-centered">
              <span className="ap-pill-badge">
                <Sparkles size={14} />
                Ainda tem dúvidas?
              </span>
              <h2>Perguntas Frequentes</h2>
              <p>Respostas diretas sobre checkout, bónus e personalização.</p>
            </div>

            <div className="ap-faq-list">
              {affiliatePackData.faq.map((item, idx) => {
                const isOpen = openFaq === idx

                return (
                  <div key={idx} className={`ap-faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="ap-faq-question"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{item.question}</span>
                      <ChevronDown size={18} className={isOpen ? 'is-rotated' : ''} />
                    </button>

                    {isOpen && (
                      <div className="ap-faq-answer">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Bloco Final de Conversão */}
        <section className="ap-closing-cta">
          <div className="ap-container ap-closing-content">
            <h2>{affiliatePackData.closingCta.title}</h2>
            <p>{affiliatePackData.closingCta.subtitle}</p>
            <a
              href={affiliatePackData.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ap-btn-primary"
            >
              <span>{affiliatePackData.closingCta.buttonText}</span>
              <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <footer className="ap-footer">
        <div className="ap-container ap-footer-inner">
          <GuaranteeSealSvg size={112} className="ap-footer-seal" />
          <p className="ap-footer-trust">
            Compra 100% segura • Garantia incondicional de 7 dias pela Hotmart
          </p>
          <p>© {new Date().getFullYear()} Lucas Manuel • Pack Conversão Pro</p>
        </div>
      </footer>
    </div>
  )
}

export default AffiliatePackSalesPage
