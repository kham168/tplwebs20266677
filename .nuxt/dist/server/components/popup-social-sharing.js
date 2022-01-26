exports.ids = [12];
exports.modules = {

/***/ 519:
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(550);
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add CSS to SSR context
var add = __webpack_require__(5).default
module.exports.__inject__ = function (context) {
  add("7733344a", content, true, context)
};

/***/ }),

/***/ 549:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Social_sharing_vue_vue_type_style_index_0_id_0a9a279b_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(519);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Social_sharing_vue_vue_type_style_index_0_id_0a9a279b_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Social_sharing_vue_vue_type_style_index_0_id_0a9a279b_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Social_sharing_vue_vue_type_style_index_0_id_0a9a279b_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Social_sharing_vue_vue_type_style_index_0_id_0a9a279b_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ 550:
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(4);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(false);
// Module
___CSS_LOADER_EXPORT___.push([module.i, ".social-sharing-card[data-v-0a9a279b]{width:100%;height:200px;background-color:#fff;border-radius:.3rem}.social-sharing-card .bar[data-v-0a9a279b]{width:100%;height:10px;border-radius:.3rem .3rem 0 0;background-color:#fddd1c}.social-sharing-card .header[data-v-0a9a279b]{width:100%;text-align:right;padding:.5rem}.social-sharing-card .header i[data-v-0a9a279b]{color:#fddd1c}.social-sharing-card .content .container[data-v-0a9a279b]{width:100%;display:flex;justify-content:center;align-items:center;flex-wrap:wrap;grid-gap:2rem;gap:2rem}.social-sharing-card .content .container i[data-v-0a9a279b]{font-size:24px;font-weight:400;color:#fff}", ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ 558:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// CONCATENATED MODULE: ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@nuxt/components/dist/loader.js??ref--0-0!./node_modules/vue-loader/lib??vue-loader-options!./components/Popup/Social-sharing.vue?vue&type=template&id=0a9a279b&scoped=true&
var render = function () {var _vm=this;var _h=_vm.$createElement;var _c=_vm._self._c||_h;return _c('div',{attrs:{"id":"Social-Sharing"}},[_vm._ssrNode("<div class=\"container\" data-v-0a9a279b>","</div>",[_c('v-dialog',{attrs:{"max-width":"600px","persistent":"","dialog-transition":""},model:{value:(_vm.$store.state.socialShare),callback:function ($$v) {_vm.$set(_vm.$store.state, "socialShare", $$v)},expression:"$store.state.socialShare"}},[[_c('div',{staticClass:"social-sharing-card"},[_c('div',{staticClass:"bar"}),_vm._v(" "),_c('div',{staticClass:"header"},[_c('v-btn',{attrs:{"color":"success","icon":""},on:{"click":function($event){return _vm.$store.commit('SET_SHARE')}}},[_c('i',{staticClass:"far fa-times-circle"})])],1),_vm._v(" "),_c('div',{staticClass:"content"},[_c('div',{staticClass:"container"},[_c('v-btn',{attrs:{"color":"success","fab":""},on:{"click":_vm.copyUrl}},[_c('i',{staticClass:"far fa-clone"})]),_vm._v(" "),_vm._l((_vm.socials),function(social){return _c('ShareNetwork',{key:social.name,attrs:{"network":social.name,"url":_vm.url,"title":_vm.title,"description":"title","quote":_vm.$t('Social-Sharing.quote'),"hashtags":"TPLUSLAOS"}},[_c('v-btn',{attrs:{"color":"success","fab":""}},[_c('i',{class:social.icon})])],1)})],2)])])]],2)],1)])}
var staticRenderFns = []


// CONCATENATED MODULE: ./components/Popup/Social-sharing.vue?vue&type=template&id=0a9a279b&scoped=true&

// CONCATENATED MODULE: ./node_modules/babel-loader/lib??ref--2-0!./node_modules/@nuxt/components/dist/loader.js??ref--0-0!./node_modules/vue-loader/lib??vue-loader-options!./components/Popup/Social-sharing.vue?vue&type=script&lang=js&
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
/* harmony default export */ var Social_sharingvue_type_script_lang_js_ = ({
  name: 'SocialSharing',
  props: ['title'],

  data() {
    return {
      dialog: true,
      url: null,
      socials: [{
        name: 'Facebook',
        icon: 'fab fa-facebook'
      }, {
        name: 'Whatsapp',
        icon: 'fab fa-whatsapp'
      }, {
        name: 'Twitter',
        icon: 'fab fa-twitter'
      }]
    };
  },

  mounted() {
    this.url = window.location.href;
  },

  methods: {
    async copyUrl() {
      const url = window.location.href;
      await navigator.clipboard.writeText(url);
    }

  }
});
// CONCATENATED MODULE: ./components/Popup/Social-sharing.vue?vue&type=script&lang=js&
 /* harmony default export */ var Popup_Social_sharingvue_type_script_lang_js_ = (Social_sharingvue_type_script_lang_js_); 
// EXTERNAL MODULE: ./node_modules/vue-loader/lib/runtime/componentNormalizer.js
var componentNormalizer = __webpack_require__(8);

// EXTERNAL MODULE: ./node_modules/vuetify-loader/lib/runtime/installComponents.js
var installComponents = __webpack_require__(9);
var installComponents_default = /*#__PURE__*/__webpack_require__.n(installComponents);

// EXTERNAL MODULE: ./node_modules/vuetify/lib/components/VBtn/VBtn.js + 1 modules
var VBtn = __webpack_require__(430);

// EXTERNAL MODULE: ./node_modules/vuetify/lib/components/VDialog/VDialog.js
var VDialog = __webpack_require__(445);

// CONCATENATED MODULE: ./components/Popup/Social-sharing.vue



function injectStyles (context) {
  
  var style0 = __webpack_require__(549)
if (style0.__inject__) style0.__inject__(context)

}

/* normalize component */

var component = Object(componentNormalizer["a" /* default */])(
  Popup_Social_sharingvue_type_script_lang_js_,
  render,
  staticRenderFns,
  false,
  injectStyles,
  "0a9a279b",
  "a4ea79b2"
  
)

/* harmony default export */ var Social_sharing = __webpack_exports__["default"] = (component.exports);

/* vuetify-loader */



installComponents_default()(component, {VBtn: VBtn["a" /* default */],VDialog: VDialog["a" /* default */]})


/***/ })

};;
//# sourceMappingURL=popup-social-sharing.js.map