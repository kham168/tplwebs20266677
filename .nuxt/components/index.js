<<<<<<< HEAD
export { default as IoSocketStatus } from '../..\\node_modules\\nuxt-socket-io\\lib\\components\\SocketStatus.js'
export { default as DataEmpty } from '../..\\components\\DataEmpty.vue'
export { default as Footer } from '../..\\components\\Footer.vue'
export { default as Loading } from '../..\\components\\Loading.vue'
export { default as MainCarousel } from '../..\\components\\mainCarousel.vue'
export { default as Menubar } from '../..\\components\\Menubar.vue'
export { default as Navbar } from '../..\\components\\Navbar.vue'
export { default as Tab } from '../..\\components\\Tab.vue'
export { default as CardsActivity } from '../..\\components\\Cards\\Activity.vue'
export { default as CardsCardMenu } from '../..\\components\\Cards\\CardMenu.vue'
export { default as CardsJob } from '../..\\components\\Cards\\job.vue'
export { default as CardsNewsCard } from '../..\\components\\Cards\\NewsCard.vue'
export { default as CardsPackage } from '../..\\components\\Cards\\Package.vue'
export { default as ChatButtonChat } from '../..\\components\\Chat\\buttonChat.vue'
export { default as ChatChatroom } from '../..\\components\\Chat\\Chatroom.vue'
export { default as NotificationModal } from '../..\\components\\Notification\\Modal.vue'
export { default as PopupOpenImage } from '../..\\components\\Popup\\Open-Image.vue'
export { default as PopupOTP } from '../..\\components\\Popup\\OTP.vue'
export { default as PopupSocialSharing } from '../..\\components\\Popup\\Social-sharing.vue'
export { default as SectionsNormalSection } from '../..\\components\\Sections\\NormalSection.vue'
export { default as SectionsPackageSection } from '../..\\components\\Sections\\packageSection.vue'
export { default as SectionsSimpleTable } from '../..\\components\\Sections\\simple-table.vue'
export { default as SIMSimcard } from '../..\\components\\SIM\\simcard.vue'
=======
export const IoSocketStatus = () => import('../..\\node_modules\\nuxt-socket-io\\lib\\components\\SocketStatus.js' /* webpackChunkName: "components/io-socket-status" */).then(c => wrapFunctional(c.default || c))
export const Carousel = () => import('../..\\components\\Carousel.vue' /* webpackChunkName: "components/carousel" */).then(c => wrapFunctional(c.default || c))
export const DataEmpty = () => import('../..\\components\\DataEmpty.vue' /* webpackChunkName: "components/data-empty" */).then(c => wrapFunctional(c.default || c))
export const Footer = () => import('../..\\components\\Footer.vue' /* webpackChunkName: "components/footer" */).then(c => wrapFunctional(c.default || c))
export const HomeNav = () => import('../..\\components\\homeNav.vue' /* webpackChunkName: "components/home-nav" */).then(c => wrapFunctional(c.default || c))
export const Loading = () => import('../..\\components\\Loading.vue' /* webpackChunkName: "components/loading" */).then(c => wrapFunctional(c.default || c))
export const MainCarousel = () => import('../..\\components\\mainCarousel.vue' /* webpackChunkName: "components/main-carousel" */).then(c => wrapFunctional(c.default || c))
export const Menubar = () => import('../..\\components\\Menubar.vue' /* webpackChunkName: "components/menubar" */).then(c => wrapFunctional(c.default || c))
export const Navbar = () => import('../..\\components\\Navbar.vue' /* webpackChunkName: "components/navbar" */).then(c => wrapFunctional(c.default || c))
export const Tab = () => import('../..\\components\\Tab.vue' /* webpackChunkName: "components/tab" */).then(c => wrapFunctional(c.default || c))
export const CardsActivity = () => import('../..\\components\\Cards\\Activity.vue' /* webpackChunkName: "components/cards-activity" */).then(c => wrapFunctional(c.default || c))
export const CardsCardMenu = () => import('../..\\components\\Cards\\CardMenu.vue' /* webpackChunkName: "components/cards-card-menu" */).then(c => wrapFunctional(c.default || c))
export const CardsGame = () => import('../..\\components\\Cards\\Game.vue' /* webpackChunkName: "components/cards-game" */).then(c => wrapFunctional(c.default || c))
export const CardsJob = () => import('../..\\components\\Cards\\job.vue' /* webpackChunkName: "components/cards-job" */).then(c => wrapFunctional(c.default || c))
export const CardsNewsCard = () => import('../..\\components\\Cards\\NewsCard.vue' /* webpackChunkName: "components/cards-news-card" */).then(c => wrapFunctional(c.default || c))
export const CardsPackage = () => import('../..\\components\\Cards\\Package.vue' /* webpackChunkName: "components/cards-package" */).then(c => wrapFunctional(c.default || c))
export const CardsSIMCard = () => import('../..\\components\\Cards\\SIMCard.vue' /* webpackChunkName: "components/cards-s-i-m-card" */).then(c => wrapFunctional(c.default || c))
export const ChatButtonChat = () => import('../..\\components\\Chat\\buttonChat.vue' /* webpackChunkName: "components/chat-button-chat" */).then(c => wrapFunctional(c.default || c))
export const ChatChatroom = () => import('../..\\components\\Chat\\Chatroom.vue' /* webpackChunkName: "components/chat-chatroom" */).then(c => wrapFunctional(c.default || c))
export const NotificationModal = () => import('../..\\components\\Notification\\Modal.vue' /* webpackChunkName: "components/notification-modal" */).then(c => wrapFunctional(c.default || c))
export const PopupOpenImage = () => import('../..\\components\\Popup\\Open-Image.vue' /* webpackChunkName: "components/popup-open-image" */).then(c => wrapFunctional(c.default || c))
export const PopupOTP = () => import('../..\\components\\Popup\\OTP.vue' /* webpackChunkName: "components/popup-o-t-p" */).then(c => wrapFunctional(c.default || c))
export const PopupSocialSharing = () => import('../..\\components\\Popup\\Social-sharing.vue' /* webpackChunkName: "components/popup-social-sharing" */).then(c => wrapFunctional(c.default || c))
export const SIMSimcard = () => import('../..\\components\\SIM\\simcard.vue' /* webpackChunkName: "components/s-i-m-simcard" */).then(c => wrapFunctional(c.default || c))
>>>>>>> fc05e408536b8faf7ec83680db9ffe1a537a7796

// nuxt/nuxt.js#8607
function wrapFunctional(options) {
  if (!options || !options.functional) {
    return options
  }

  const propKeys = Array.isArray(options.props) ? options.props : Object.keys(options.props || {})

  return {
    render(h) {
      const attrs = {}
      const props = {}

      for (const key in this.$attrs) {
        if (propKeys.includes(key)) {
          props[key] = this.$attrs[key]
        } else {
          attrs[key] = this.$attrs[key]
        }
      }

      return h(options, {
        on: this.$listeners,
        attrs,
        props,
        scopedSlots: this.$scopedSlots,
      }, this.$slots.default)
    }
  }
}
