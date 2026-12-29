import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowDown,
  ArrowRight,
  Check,
  Code2,
  Database,
  Globe2,
  Layers3,
  Mail,
  Menu,
  Server,
  ShieldCheck,
  ShoppingBag,
  X,
} from 'lucide-react'
import { ecombaImages } from '../utils/apiImages'
import '../styles/ecomba-sales.css'
import { translations } from '../utils/translations'

type Language = 'pt' | 'en'

const technologies = [
  'React',
  'TypeScript',
  'Node.js',
  'Express',
  'Prisma',
  'PostgreSQL',
  'REST API',
  'Docker Compose',
]

const featureIcons = [ShoppingBag, Database, Layers3, ShieldCheck, Check, Globe2]
const emailAddress = 'equipeecomba@gmail.com'
const emailLink = `mailto:${emailAddress}?subject=${encodeURIComponent('Ecomba — Pedido de informações sobre aquisição')}`

function EcombaSalesPage() {
  const [language, setLanguage] = useState<Language>('pt')
  const [menuOpen, setMenuOpen] = useState(false)
  const content = translations[language]

  useEffect(() => {
    const metadata = [
      {
        selector: 'meta[name="description"]',
        attribute: 'content',
        value:
          language === 'pt'
            ? 'Conheça a Ecomba: plataforma full-stack de e-commerce com loja pública, painel administrativo, API REST, documentação e código-fonte disponível para aquisição.'
            : 'Explore Ecomba, a full-stack e-commerce platform with public storefront, admin dashboard, REST API, documentation and source code available for acquisition.',
      },
      {
        selector: 'link[rel="canonical"]',
        attribute: 'href',
        value: 'https://www.lucasalface.com/ecomba',
      },
      {
        selector: 'meta[property="og:title"]',
        attribute: 'content',
        value: 'Ecomba — Full-Stack E-commerce Platform',
      },
      {
        selector: 'meta[property="og:description"]',
        attribute: 'content',
        value:
          language === 'pt'
            ? 'Plataforma de e-commerce com loja pública, painel administrativo e API REST. Código-fonte disponível para aquisição.'
            : 'E-commerce platform with public storefront, admin dashboard and REST API. Source code available for acquisition.',
      },
      {
        selector: 'meta[property="og:url"]',
        attribute: 'content',
        value: 'https://www.lucasalface.com/ecomba',
      },
      {
        selector: 'meta[name="twitter:title"]',
        attribute: 'content',
        value: 'Ecomba — Full-Stack E-commerce Platform',
      },
      {
        selector: 'meta[name="twitter:description"]',
        attribute: 'content',
        value:
          language === 'pt'
            ? 'Código-fonte de uma plataforma full-stack de e-commerce disponível para aquisição.'
            : 'Full-stack e-commerce platform source code available for acquisition.',
      },
    ]

    const previousValues = metadata.map(({ selector, attribute, value }) => {
      const element = document.querySelector(selector)
      const previous = element?.getAttribute(attribute)
      if (element) element.setAttribute(attribute, value)
      return { element, attribute, previous }
    })

    const previousTitle = document.title
    const previousLang = document.documentElement.lang

    document.title = 'Ecomba — Full-Stack E-commerce Platform'
    document.documentElement.lang = language === 'pt' ? 'pt' : 'en'

    return () => {
      document.title = previousTitle
      document.documentElement.lang = previousLang
      previousValues.forEach(({ element, attribute, previous }) => {
        if (!element) return
        if (previous == null) element.removeAttribute(attribute)
        else element.setAttribute(attribute, previous)
      })
    }
  }, [language])

  const navIds = ['platform', 'features', 'technology', 'installation', 'acquisition']

  return (
    <div className="ecomba-sales">
      <header className="es-header">
        <a className="es-brand" href="/ecomba" aria-label="Ecomba">
          <span className="es-brand-mark">E</span>
          <span>
            ECOMBA<span className="es-brand-dot">.</span>
          </span>
        </a>

        <nav className={menuOpen ? 'es-nav is-open' : 'es-nav'}>
          {content.nav.map((item, index) => (
            <a key={item} href={`#${navIds[index]}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
        </nav>

        <div className="es-header-actions">
          <button
            className="es-language"
            type="button"
            onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')}
            aria-label="Change language"
          >
            <Globe2 size={15} />
            {language.toUpperCase()}
          </button>
          <a className="es-header-cta" href={emailLink}>
            {content.contact}
          </a>
          <button
            className="es-menu-toggle"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="es-hero" id="platform">
          <div className="es-hero-glow" />
          <div className="es-container es-hero-grid">
            <motion.div
              className="es-hero-copy"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="es-eyebrow">
                <span />
                {content.eyebrow}
              </span>
              <h1>{content.headline}</h1>
              <p className="es-hero-description">{content.intro}</p>
              <div className="es-hero-actions">
                <a className="es-button es-button-primary" href="#platform-details">
                  {content.explore}
                  <ArrowDown size={17} />
                </a>
                <a className="es-button es-button-outline" href={emailLink}>
                  {content.contact}
                  <ArrowRight size={17} />
                </a>
              </div>
              <div className="es-status">
                <span />
                {content.status}
              </div>
              <a
                className="es-demo-link"
                href="https://ecomba.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                <Globe2 size={16} />
                {content.demoLabel}
                <ArrowRight size={15} />
              </a>
              <p className="es-demo-notice">{content.demoNotice}</p>
            </motion.div>

            <motion.div
              className="es-hero-visual"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <div className="es-visual-frame">
                <div className="es-visual-topbar">
                  <div className="es-window-dots">
                    <i />
                    <i />
                    <i />
                  </div>
                  <span>ecomba.vercel.app</span>
                  <span className="es-lock">●</span>
                </div>
                <img src={ecombaImages[0].src} alt="Ecomba public storefront preview" />
              </div>
              <div className="es-floating-card">
                <span className="es-floating-icon">
                  <Code2 size={19} />
                </span>
                <span>
                  <strong>Full-stack</strong>
                  <small>Storefront · Admin · API</small>
                </span>
              </div>
              <div className="es-visual-orbit" />
            </motion.div>
          </div>
          <div className="es-hero-bottom">
            <span>{language === 'pt' ? 'COMÉRCIO DIGITAL FULL-STACK' : 'FULL-STACK COMMERCE'}</span>
            <span>{language === 'pt' ? 'DESENVOLVIDO COM PROPÓSITO' : 'BUILT WITH PURPOSE'}</span>
          </div>
        </section>

        <section className="es-overview es-section" id="platform-details">
          <div className="es-container">
            <div className="es-section-heading">
              <span className="es-kicker">01 / PLATFORM</span>
              <h2>{content.overview}</h2>
              <p>{content.overviewText}</p>
            </div>
            <div className="es-platform-grid">
              {[
                {
                  icon: ShoppingBag,
                  title: content.storefront,
                  text: content.storefrontText,
                  number: '01',
                },
                { icon: Layers3, title: content.admin, text: content.adminText, number: '02' },
                { icon: Database, title: content.api, text: content.apiText, number: '03' },
              ].map((item) => (
                <article className="es-platform-card" key={item.number}>
                  <div className="es-card-top">
                    <span>{item.number}</span>
                    <item.icon size={23} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <div className="es-card-line" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="es-features es-section" id="features">
          <div className="es-container">
            <div className="es-section-heading">
              <span className="es-kicker">02 / CAPABILITIES</span>
              <h2>{content.featuresTitle}</h2>
              <p>{content.featuresIntro}</p>
            </div>
            <div className="es-features-grid">
              {content.features.map(([title, description], index) => {
                const Icon = featureIcons[index]
                return (
                  <article className="es-feature" key={title}>
                    <span className="es-feature-icon">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="es-technology es-section" id="technology">
          <div className="es-container es-tech-layout">
            <div className="es-section-heading">
              <span className="es-kicker">03 / TECHNOLOGY</span>
              <h2>{content.technology}</h2>
              <p>{content.technologyText}</p>
            </div>
            <div className="es-tech-list">
              {technologies.map((technology, index) => (
                <div className="es-tech-item" key={technology}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{technology}</strong>
                  <Check size={16} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="es-gallery es-section">
          <div className="es-container">
            <div className="es-section-heading">
              <span className="es-kicker">
                {language === 'pt' ? '04 / DEMONSTRAÇÃO' : '04 / PRODUCT PREVIEW'}
              </span>
              <h2>{content.gallery}</h2>
              <p>{content.galleryText}</p>
            </div>
            <div className="es-gallery-grid">
              {ecombaImages.slice(0, 10).map((image, index) => (
                <figure
                  className={`es-gallery-item es-gallery-item-${index + 1}`}
                  key={`${image.titleKey}-${index}`}
                >
                  <img src={image.src} alt={content.galleryLabels[index]} loading="lazy" />
                  <figcaption>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {content.galleryLabels[index]}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="es-installation es-section" id="installation">
          <div className="es-container">
            <div className="es-section-heading">
              <span className="es-kicker">{content.installationKicker}</span>
              <h2>{content.installationTitle}</h2>
              <p>{content.installationText}</p>
            </div>
            <div className="es-install-grid">
              <article className="es-install-card">
                <span className="es-install-icon">
                  <Server size={22} />
                </span>
                <span className="es-install-subtitle">{content.dockerSubtitle}</span>
                <h3>{content.dockerTitle}</h3>
                <p>{content.dockerText}</p>
                <ul>
                  {content.dockerSteps.map((step) => (
                    <li key={step}>
                      <Check size={15} />
                      {step}
                    </li>
                  ))}
                </ul>
              </article>
              <article className="es-install-card">
                <span className="es-install-icon">
                  <Code2 size={22} />
                </span>
                <span className="es-install-subtitle">{content.manualSubtitle}</span>
                <h3>{content.manualTitle}</h3>
                <p>{content.manualText}</p>
                <ul>
                  {content.manualSteps.map((step) => (
                    <li key={step}>
                      <Check size={15} />
                      {step}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
            <p className="es-install-note">
              <ShieldCheck size={18} />
              {content.installNote}
            </p>
          </div>
        </section>

        <section className="es-acquisition es-section" id="acquisition">
          <div className="es-container">
            <div className="es-section-heading">
              <span className="es-kicker">
                {language === 'pt' ? '06 / AQUISIÇÃO' : '06 / ACQUISITION'}
              </span>
              <h2>{content.included}</h2>
            </div>
            <div className="es-acquisition-grid">
              <ul className="es-deliverables">
                {content.deliverables.map((item) => (
                  <li key={item}>
                    <Check size={17} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="es-acquisition-options">
                <article className="es-price-card">
                  <span className="es-price-label">{content.licenseLabel}</span>
                  <h3>{content.licenseTitle}</h3>
                  <strong className="es-price">{content.licensePrice}</strong>
                  <span className="es-negotiable">{content.negotiable}</span>
                  <p>{content.licenseText}</p>
                  <ul>
                    {content.licensePoints.map((item) => (
                      <li key={item}>
                        <Check size={15} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    className="es-button es-button-primary"
                    href={`${emailLink}&body=${encodeURIComponent('Tenho interesse na licença de utilização da Ecomba. Gostaria de receber mais informações.')}`}
                  >
                    {content.licenseCta}
                    <ArrowRight size={17} />
                  </a>
                </article>
                <article className="es-price-card es-exclusive-card">
                  <span className="es-price-label">{content.exclusiveLabel}</span>
                  <h3>{content.exclusiveTitle}</h3>
                  <strong className="es-price es-exclusive-price">{content.exclusivePrice}</strong>
                  <p>{content.exclusiveText}</p>
                  <ul>
                    {content.exclusivePoints.map((item) => (
                      <li key={item}>
                        <Check size={15} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    className="es-button es-button-outline"
                    href={`${emailLink}&body=${encodeURIComponent('Tenho interesse em discutir a aquisição exclusiva da Ecomba.')}`}
                  >
                    {content.exclusiveCta}
                    <ArrowRight size={17} />
                  </a>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="es-delivery es-section">
          <div className="es-container es-delivery-inner">
            <div className="es-section-heading">
              <span className="es-kicker">
                {language === 'pt' ? '07 / ENTREGA' : '07 / HANDOVER'}
              </span>
              <h2>{content.deliveryTitle}</h2>
              <p>{content.deliveryText}</p>
            </div>
            <ul className="es-delivery-list">
              {content.deliveryItems.map((item) => (
                <li key={item}>
                  <Check size={17} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="es-conditions es-section">
          <div className="es-container es-conditions-inner">
            <div className="es-conditions-heading">
              <ShieldCheck size={25} />
              <div>
                <h2>{content.conditions}</h2>
                <p>{content.conditionsText}</p>
              </div>
            </div>
            <ul>
              {content.caveats.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="es-contact">
          <div className="es-contact-glow" />
          <div className="es-container es-contact-inner">
            <span className="es-kicker">{content.contactKicker}</span>
            <h2>{content.contactTitle}</h2>
            <p>{content.contactText}</p>
            <a className="es-button es-button-primary" href={emailLink}>
              <Mail size={18} />
              {content.email}
              <ArrowRight size={17} />
            </a>
            <span className="es-contact-email">{emailAddress}</span>
          </div>
        </section>
      </main>

      <footer className="es-footer">
        <div className="es-container es-footer-inner">
          <a className="es-brand" href="/ecomba">
            <span className="es-brand-mark">E</span>
            <span>
              ECOMBA<span className="es-brand-dot">.</span>
            </span>
          </a>
          <span>
            {content.footer} · © {new Date().getFullYear()} Lucas Manuel Alface
          </span>
          <a href="/">
            {content.back}
            <ArrowRight size={14} />
          </a>
        </div>
      </footer>
    </div>
  )
}

export default EcombaSalesPage
