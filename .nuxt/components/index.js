export { default as IoSocketStatus } from '../..\\node_modules\\nuxt-socket-io\\lib\\components\\SocketStatus.js'
export { default as DataEmpty } from '../..\\components\\DataEmpty.vue'
export { default as Footer } from '../..\\components\\Footer.vue'
export { default as Loading } from '../..\\components\\Loading.vue'
export { default as MainCarousel } from '../..\\components\\mainCarousel.vue'
export { default as Menubar } from '../..\\components\\Menubar.vue'
export { default as Navbar } from '../..\\components\\Navbar.vue'
export { default as RoamingBanner } from '../..\\components\\roaming-banner.vue'
export { default as Tab } from '../..\\components\\Tab.vue'
export { default as CardsActivity } from '../..\\components\\Cards\\Activity.vue'
export { default as CardsCardMenu } from '../..\\components\\Cards\\CardMenu.vue'
export { default as CardsJob } from '../..\\components\\Cards\\job.vue'
export { default as CardsNewsCard } from '../..\\components\\Cards\\NewsCard.vue'
export { default as CardsPackage } from '../..\\components\\Cards\\Package.vue'
export { default as ChatButtonChat } from '../..\\components\\Chat\\buttonChat.vue'
export { default as ChatChatroom } from '../..\\components\\Chat\\Chatroom.vue'
export { default as ChatSelectChatModal } from '../..\\components\\Chat\\Select_Chat_modal.vue'
export { default as NotificationModal } from '../..\\components\\Notification\\Modal.vue'
export { default as SectionsNormalSection } from '../..\\components\\Sections\\NormalSection.vue'
export { default as SectionsPackageSection } from '../..\\components\\Sections\\packageSection.vue'
export { default as SectionsSimpleTable } from '../..\\components\\Sections\\simple-table.vue'
export { default as PopupOpenImage } from '../..\\components\\Popup\\Open-Image.vue'
export { default as PopupOTP } from '../..\\components\\Popup\\OTP.vue'
export { default as Popup } from '../..\\components\\Popup\\Popup.vue'
export { default as PopupPrivacyPolicy } from '../..\\components\\Popup\\Privacy_Policy.vue'
export { default as PopupSocialSharing } from '../..\\components\\Popup\\Social-sharing.vue'
export { default as SIMSimcard } from '../..\\components\\SIM\\simcard.vue'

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
