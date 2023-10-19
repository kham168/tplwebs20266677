export const IoSocketStatus = () => import('../..\\node_modules\\nuxt-socket-io\\lib\\components\\SocketStatus.js' /* webpackChunkName: "components/io-socket-status" */).then(c => wrapFunctional(c.default || c))
export const DataEmpty = () => import('../..\\components\\DataEmpty.vue' /* webpackChunkName: "components/data-empty" */).then(c => wrapFunctional(c.default || c))
export const Footer = () => import('../..\\components\\Footer.vue' /* webpackChunkName: "components/footer" */).then(c => wrapFunctional(c.default || c))
export const Loading = () => import('../..\\components\\Loading.vue' /* webpackChunkName: "components/loading" */).then(c => wrapFunctional(c.default || c))
export const MainCarousel = () => import('../..\\components\\mainCarousel.vue' /* webpackChunkName: "components/main-carousel" */).then(c => wrapFunctional(c.default || c))
export const Menubar = () => import('../..\\components\\Menubar.vue' /* webpackChunkName: "components/menubar" */).then(c => wrapFunctional(c.default || c))
export const Navbar = () => import('../..\\components\\Navbar.vue' /* webpackChunkName: "components/navbar" */).then(c => wrapFunctional(c.default || c))
export const RoamingBanner = () => import('../..\\components\\roaming-banner.vue' /* webpackChunkName: "components/roaming-banner" */).then(c => wrapFunctional(c.default || c))
export const Tab = () => import('../..\\components\\Tab.vue' /* webpackChunkName: "components/tab" */).then(c => wrapFunctional(c.default || c))
export const CardsActivity = () => import('../..\\components\\Cards\\Activity.vue' /* webpackChunkName: "components/cards-activity" */).then(c => wrapFunctional(c.default || c))
export const CardsCardMenu = () => import('../..\\components\\Cards\\CardMenu.vue' /* webpackChunkName: "components/cards-card-menu" */).then(c => wrapFunctional(c.default || c))
export const CardsJob = () => import('../..\\components\\Cards\\job.vue' /* webpackChunkName: "components/cards-job" */).then(c => wrapFunctional(c.default || c))
export const CardsNewsCard = () => import('../..\\components\\Cards\\NewsCard.vue' /* webpackChunkName: "components/cards-news-card" */).then(c => wrapFunctional(c.default || c))
export const CardsPackage = () => import('../..\\components\\Cards\\Package.vue' /* webpackChunkName: "components/cards-package" */).then(c => wrapFunctional(c.default || c))
export const ChatButtonChat = () => import('../..\\components\\Chat\\buttonChat.vue' /* webpackChunkName: "components/chat-button-chat" */).then(c => wrapFunctional(c.default || c))
export const ChatChatroom = () => import('../..\\components\\Chat\\Chatroom.vue' /* webpackChunkName: "components/chat-chatroom" */).then(c => wrapFunctional(c.default || c))
export const ChatSelectChatModal = () => import('../..\\components\\Chat\\Select_Chat_modal.vue' /* webpackChunkName: "components/chat-select-chat-modal" */).then(c => wrapFunctional(c.default || c))
export const NotificationModal = () => import('../..\\components\\Notification\\Modal.vue' /* webpackChunkName: "components/notification-modal" */).then(c => wrapFunctional(c.default || c))
export const PopupOpenImage = () => import('../..\\components\\Popup\\Open-Image.vue' /* webpackChunkName: "components/popup-open-image" */).then(c => wrapFunctional(c.default || c))
export const PopupOTP = () => import('../..\\components\\Popup\\OTP.vue' /* webpackChunkName: "components/popup-o-t-p" */).then(c => wrapFunctional(c.default || c))
export const Popup = () => import('../..\\components\\Popup\\Popup.vue' /* webpackChunkName: "components/popup" */).then(c => wrapFunctional(c.default || c))
export const PopupPrivacyPolicy = () => import('../..\\components\\Popup\\Privacy_Policy.vue' /* webpackChunkName: "components/popup-privacy-policy" */).then(c => wrapFunctional(c.default || c))
export const PopupSocialSharing = () => import('../..\\components\\Popup\\Social-sharing.vue' /* webpackChunkName: "components/popup-social-sharing" */).then(c => wrapFunctional(c.default || c))
export const SIMSimcard = () => import('../..\\components\\SIM\\simcard.vue' /* webpackChunkName: "components/s-i-m-simcard" */).then(c => wrapFunctional(c.default || c))
export const SectionsNormalSection = () => import('../..\\components\\Sections\\NormalSection.vue' /* webpackChunkName: "components/sections-normal-section" */).then(c => wrapFunctional(c.default || c))
export const SectionsPackageSection = () => import('../..\\components\\Sections\\packageSection.vue' /* webpackChunkName: "components/sections-package-section" */).then(c => wrapFunctional(c.default || c))
export const SectionsSimpleTable = () => import('../..\\components\\Sections\\simple-table.vue' /* webpackChunkName: "components/sections-simple-table" */).then(c => wrapFunctional(c.default || c))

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
