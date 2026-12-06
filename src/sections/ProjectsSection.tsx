import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import { ecombaImages, clientflowImages, digitalStoreImages } from '../utils/apiImages'
const digitalStoreUrl = 'https://digital-store-red.vercel.app/'
const ecombaUrl = 'https://ecomba.vercel.app/'
const clientflowUrl = 'https://clientflow-web-fovm.vercel.app/'

type GalleryProject = 'ecomba' | 'clientflow' | 'digitalStore'

function ProjectsSection() {
  const { t } = useTranslation()
  const shouldReduceMotion = useReducedMotion()

  const [selectedProject, setSelectedProject] = useState<GalleryProject | null>(null)
  const [activeProject, setActiveProject] = useState<GalleryProject>('ecomba')
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const currentImages =
    selectedProject === 'ecomba'
      ? ecombaImages
      : selectedProject === 'clientflow'
        ? clientflowImages
        : digitalStoreImages

  const openGallery = (project: GalleryProject) => {
    setSelectedProject(project)
    setSelectedImage(0)
  }

  const closeGallery = () => {
    setSelectedProject(null)
    setSelectedImage(null)
  }

  const showPreviousImage = () => {
    setSelectedImage((current) =>
      current === null ? null : (current - 1 + currentImages.length) % currentImages.length,
    )
  }

  const showNextImage = () => {
    setSelectedImage((current) => (current === null ? null : (current + 1) % currentImages.length))
  }

  const cardVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  }

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <motion.p
          className="section-label"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          {t('projects.label')}
        </motion.p>

        <motion.h2
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {t('projects.title')}
        </motion.h2>

        <motion.p
          className="projects-description"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {t('projects.description')}
        </motion.p>

        <motion.div
          className={`projects-grid projects-grid--active-${activeProject}`}
          onMouseLeave={() => setActiveProject('ecomba')}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            staggerChildren: shouldReduceMotion ? 0 : 0.15,
          }}
        >
          {/* ECOMBA — PROJECTO PRINCIPAL */}
          <motion.article
            className={`project-card project-card--ecomba ${activeProject === 'ecomba' ? 'is-active' : ''}`}
            variants={cardVariants}
            onMouseEnter={() => setActiveProject('ecomba')}
          >
            <button
              type="button"
              className="project-preview project-image-preview"
              onClick={() => openGallery('ecomba')}
              aria-label={`${t('projects.gallery.view')}: Ecomba`}
            >
              <motion.img
                src={ecombaImages[0].src}
                alt={t('projects.ecomba.gallery.storefront')}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                transition={{ duration: 0.4 }}
              />
              <span>{t('projects.gallery.view')}</span>
            </button>

            <div className="project-content">
              <p className="project-category">{t('projects.ecomba.category')}</p>

              <h3>{t('projects.ecomba.title')}</h3>

              <p className="project-description">{t('projects.ecomba.description')}</p>

              <div className="project-technologies">
                {['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'].map(
                  (technology) => (
                    <span key={technology}>{technology}</span>
                  ),
                )}
              </div>

              <button
                type="button"
                className="project-gallery-button"
                onClick={() => openGallery('ecomba')}
              >
                {t('projects.ecomba.explore')}
              </button>
              <a
                href={ecombaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-explore-button"
              >
                {' '}
                {t('projects.ecomba.demo')}
                <ExternalLink size={16} />
              </a>
            </div>
          </motion.article>

          {/* CLIENTFLOW */}
          <motion.article
            className={`project-card project-card--clientflow ${activeProject === 'clientflow' ? 'is-active' : ''}`}
            variants={cardVariants}
            onMouseEnter={() => setActiveProject('clientflow')}
          >
            <button
              type="button"
              className="project-preview project-image-preview"
              onClick={() => openGallery('clientflow')}
              aria-label={`${t('projects.gallery.view')}: ClientFlow`}
            >
              <motion.img
                src={clientflowImages[0].src}
                alt={t('projects.clientflow.gallery.home')}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                transition={{ duration: 0.4 }}
              />
              <span>{t('projects.gallery.view')}</span>
            </button>

            <div className="project-content">
              <p className="project-category">{t('projects.clientflow.category')}</p>

              <h3>{t('projects.clientflow.title')}</h3>

              <p className="project-description">{t('projects.clientflow.description')}</p>

              <div className="project-technologies">
                {[
                  'React',
                  'TypeScript',
                  'Vite',
                  'Tailwind CSS',
                  'Node.js',
                  'Express',
                  'Prisma',
                  'PostgreSQL',
                ].map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <button
                type="button"
                className="project-gallery-button"
                onClick={() => openGallery('clientflow')}
              >
                {t('projects.clientflow.explore')}
              </button>
              <a
                href={clientflowUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-explore-button"
              >
                {' '}
                {t('projects.clientflow.demo')}
                <ExternalLink size={16} />
              </a>
            </div>
          </motion.article>

          {/* DIGITAL STORE */}
          <motion.article
            className={`project-card project-card--digital-store ${activeProject === 'digitalStore' ? 'is-active' : ''}`}
            variants={cardVariants}
            onMouseEnter={() => setActiveProject('digitalStore')}
          >
            <button
              type="button"
              className="project-preview project-image-preview"
              onClick={() => openGallery('digitalStore')}
              aria-label={`${t('projects.gallery.view')}: Digital Store`}
            >
              <motion.img
                src={digitalStoreImages[0].src}
                alt={t('projects.digitalStore.gallery.home')}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                transition={{ duration: 0.4 }}
              />
              <span>{t('projects.gallery.view')}</span>
            </button>

            <div className="project-content">
              <p className="project-category">{t('projects.digitalStore.category')}</p>

              <h3>{t('projects.digitalStore.title')}</h3>

              <p className="project-description">{t('projects.digitalStore.description')}</p>

              <div className="project-technologies">
                {['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router'].map(
                  (technology) => (
                    <span key={technology}>{technology}</span>
                  ),
                )}
              </div>

              <button
                type="button"
                className="project-gallery-button"
                onClick={() => openGallery('digitalStore')}
              >
                {t('projects.digitalStore.explore')}
              </button>

              <a
                href={digitalStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-explore-button"
              >
                {t('projects.digitalStore.demo')}
                <ExternalLink size={16} />
              </a>
            </div>
          </motion.article>
        </motion.div>
      </div>

      {/* GALERIA */}
      <AnimatePresence>
        {selectedProject !== null && selectedImage !== null && (
          <motion.div
            className="project-gallery-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.25,
            }}
            onClick={closeGallery}
          >
            <motion.div
              className="project-gallery-modal"
              initial={
                shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96, y: 20 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="project-gallery-header">
                <div>
                  <p>{t(`projects.${selectedProject}.title`)}</p>

                  <h3>{t(currentImages[selectedImage].titleKey)}</h3>
                </div>

                <button
                  type="button"
                  onClick={closeGallery}
                  aria-label={t('projects.gallery.close')}
                >
                  <X size={22} />
                </button>
              </div>

              <div className="project-gallery-image">
                <button
                  type="button"
                  onClick={showPreviousImage}
                  aria-label={t('projects.gallery.previous')}
                >
                  <ChevronLeft size={24} />
                </button>

                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${selectedProject}-${selectedImage}`}
                    src={currentImages[selectedImage].src}
                    alt={t(currentImages[selectedImage].titleKey)}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.2,
                    }}
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={showNextImage}
                  aria-label={t('projects.gallery.next')}
                >
                  <ChevronRight size={24} />
                </button>
              </div>

              <div className="project-gallery-footer">
                <span>
                  {selectedImage + 1} / {currentImages.length}
                </span>

                <div className="project-gallery-thumbnails">
                  {currentImages.map((image, index) => (
                    <button
                      type="button"
                      key={image.titleKey}
                      className={selectedImage === index ? 'active' : ''}
                      onClick={() => setSelectedImage(index)}
                      aria-label={`${t('projects.gallery.view')}: ${t(image.titleKey)}`}
                      aria-current={selectedImage === index ? 'true' : undefined}
                    >
                      <img src={image.src} alt="" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default ProjectsSection
