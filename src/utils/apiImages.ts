import ecombaStorefrontImage from '../assets/projects/ecomba/home-page-ecomba-public.png'
import ecombaAdminImage from '../assets/projects/ecomba/ecomba-overview-admin.jpg'
import ecombaApiProductsImage from '../assets/projects/ecomba-api/get-products.png'
import ecombaApiCategoriesImage from '../assets/projects/ecomba-api/get-categories.png'
import ecombaApiLoginImage from '../assets/projects/ecomba-api/post-auth-login.png'
import ecombaApiCreateProductImage from '../assets/projects/ecomba-api/post-create-products.png'
import clientFlowHomeImage from '../assets/projects/clientflow/clientflow-home-page.png'
import clientFlowOverviewImage from '../assets/projects/clientflow/clientflow-overview-admin.png'
import clientFlowClientsImage from '../assets/projects/clientflow/clientflow-client-admin.png'
import clientFlowServicesImage from '../assets/projects/clientflow/clientflow-service-page.png'
import digitalStoreHomeImage from '../assets/projects/digital-store/home.png'
import digitalStoreCategoriesImage from '../assets/projects/digital-store/categories.png'
import digitalStoreProductImage from '../assets/projects/digital-store/detail-page.png'
import digitalStoreCartImage from '../assets/projects/digital-store/cart.png'
import digitalStoreCheckoutImage from '../assets/projects/digital-store/checout-page.png'
import digitalStoreAdminImage from '../assets/projects/digital-store/general-view.png'
import digitalStoreAdminProductsImage from '../assets/projects/digital-store/admin-product.png'
import digitalStoreAdminOrdersImage from '../assets/projects/digital-store/order.png'
import ecombaHomePage from '../assets/projects/ecomba/ecomba-home.png'
import ecombaCatalogProducts from '../assets/projects/ecomba/catalogo.jpg'
import ecombaDetailsProduct from '../assets/projects/ecomba/detalhes.jpg'
import ecombaCartPage from '../assets/projects/ecomba/carrinha.jpg'
import ecombaChackoutPage from '../assets/projects/ecomba/checkout.jpg'
import ecombaOverviewPage from '../assets/projects/ecomba/ecomba-overview-admin.jpg'
import ecombaProductGerencePage from '../assets/projects/ecomba/produtos.jpg'
import ecombaCategoryGerencePage from '../assets/projects/ecomba/categorias.jpg'
import ecombaPersonalizationPage from '../assets/projects/ecomba/personalizacao.jpg'

type GalleryImage = {
  src: string
  titleKey: string
}

export const ecombaImages: GalleryImage[] = [
  { src: ecombaStorefrontImage, titleKey: 'projects.ecomba.gallery.storefront' },
  { src: ecombaHomePage, titleKey: 'projects.ecomba.gallery.home' },
  { src: ecombaCatalogProducts, titleKey: 'projects.ecomba.gallery.catalog' },
  { src: ecombaDetailsProduct, titleKey: 'projects.ecomba.gallery.detail' },
  { src: ecombaCartPage, titleKey: 'projects.ecomba.gallery.cart' },
  { src: ecombaChackoutPage, titleKey: 'projects.ecomba.gallery.checkout' },
  { src: ecombaOverviewPage, titleKey: 'projects.ecomba.gallery.overview' },
  { src: ecombaProductGerencePage, titleKey: 'projects.ecomba.gallery.products' },
  { src: ecombaCategoryGerencePage, titleKey: 'projects.ecomba.gallery.category' },
  { src: ecombaPersonalizationPage, titleKey: 'projects.ecomba.gallery.personalization' },
  { src: ecombaAdminImage, titleKey: 'projects.ecomba.gallery.admin' },
  { src: ecombaApiProductsImage, titleKey: 'projects.ecomba.gallery.apiProducts' },
  { src: ecombaApiCategoriesImage, titleKey: 'projects.ecomba.gallery.apiCategories' },
  { src: ecombaApiLoginImage, titleKey: 'projects.ecomba.gallery.apiLogin' },
  { src: ecombaApiCreateProductImage, titleKey: 'projects.ecomba.gallery.apiCreateProduct' },
]

export const clientflowImages: GalleryImage[] = [
  { src: clientFlowHomeImage, titleKey: 'projects.clientflow.gallery.home' },
  { src: clientFlowOverviewImage, titleKey: 'projects.clientflow.gallery.overview' },
  { src: clientFlowClientsImage, titleKey: 'projects.clientflow.gallery.clients' },
  { src: clientFlowServicesImage, titleKey: 'projects.clientflow.gallery.services' },
]

export const digitalStoreImages: GalleryImage[] = [
  { src: digitalStoreHomeImage, titleKey: 'projects.digitalStore.gallery.home' },
  { src: digitalStoreCategoriesImage, titleKey: 'projects.digitalStore.gallery.categories' },
  { src: digitalStoreProductImage, titleKey: 'projects.digitalStore.gallery.product' },
  { src: digitalStoreCartImage, titleKey: 'projects.digitalStore.gallery.cart' },
  { src: digitalStoreCheckoutImage, titleKey: 'projects.digitalStore.gallery.checkout' },
  { src: digitalStoreAdminImage, titleKey: 'projects.digitalStore.gallery.admin' },
  { src: digitalStoreAdminProductsImage, titleKey: 'projects.digitalStore.gallery.adminProducts' },
  { src: digitalStoreAdminOrdersImage, titleKey: 'projects.digitalStore.gallery.adminOrders' },
]
