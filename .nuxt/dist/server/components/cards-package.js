exports.ids = [5];
exports.modules = {

/***/ 485:
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(500);
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add CSS to SSR context
var add = __webpack_require__(5).default
module.exports.__inject__ = function (context) {
  add("b5bfd934", content, true, context)
};

/***/ }),

/***/ 499:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Package_vue_vue_type_style_index_0_id_293fed67_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(485);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Package_vue_vue_type_style_index_0_id_293fed67_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Package_vue_vue_type_style_index_0_id_293fed67_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Package_vue_vue_type_style_index_0_id_293fed67_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Package_vue_vue_type_style_index_0_id_293fed67_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ 500:
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(4);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(false);
// Module
___CSS_LOADER_EXPORT___.push([module.i, ".package-card[data-v-293fed67]{width:100%;height:100%;border-radius:.3rem;box-shadow:0 3px 5px rgba(0,0,0,.04);overflow:hidden}.package-card .image-poster[data-v-293fed67]{width:100%;height:100%;overflow:hidden;-o-object-fit:contain;object-fit:contain}.package-card .title[data-v-293fed67]{width:100%;height:40px;padding:.5rem 1rem;background-color:#fff}.package-card .title[data-v-293fed67],.package-card .title h4[data-v-293fed67]{display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden;text-overflow:ellipsis}.package-card .title h4[data-v-293fed67]{width:90%;font-size:14px;font-weight:500;line-height:28px;color:#000}.package-card .description[data-v-293fed67]{width:100%;height:85px;padding:1rem;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-overflow:ellipsis}.package-card .description p[data-v-293fed67]{font-size:14px}.package-card .card-actions[data-v-293fed67]{width:100%;padding:1rem;display:inline-flex;justify-content:flex-end;align-items:center}", ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ 501:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// CONCATENATED MODULE: ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@nuxt/components/dist/loader.js??ref--0-0!./node_modules/vue-loader/lib??vue-loader-options!./components/Cards/Package.vue?vue&type=template&id=293fed67&scoped=true&
var render = function () {var _vm=this;var _h=_vm.$createElement;var _c=_vm._self._c||_h;return _c('div',{attrs:{"id":"Package-card"}},[_c('router-link',{attrs:{"to":{ name: 'packages-slug', params: { slug: _vm.listItem.slug } }}},[_c('div',{staticClass:"package-card transition"},[_c('div',{staticClass:"image-poster"},[_c('v-img',{attrs:{"src":_vm.listItem.image,"alt":"package-poster"}})],1),_vm._v(" "),_c('div',{staticClass:"card-content"},[_c('div',{staticClass:"title"},[_c('h4',[_vm._v(_vm._s(_vm.listItem.title))])])])])])],1)}
var staticRenderFns = []


// CONCATENATED MODULE: ./components/Cards/Package.vue?vue&type=template&id=293fed67&scoped=true&

// EXTERNAL MODULE: ./node_modules/vuex/dist/vuex.common.js
var vuex_common = __webpack_require__(22);

// CONCATENATED MODULE: ./node_modules/babel-loader/lib??ref--2-0!./node_modules/@nuxt/components/dist/loader.js??ref--0-0!./node_modules/vue-loader/lib??vue-loader-options!./components/Cards/Package.vue?vue&type=script&lang=js&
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

/* harmony default export */ var Packagevue_type_script_lang_js_ = ({
  name: 'Package',
  props: ['listItem'],

  data() {
    return {};
  },

  mounted() {},

  methods: { ...Object(vuex_common["mapGetters"])({
      auth: 'user/isAuth'
    }),

    usePackage() {
      if (!this.auth()) {
        this.$router.push({
          name: 'LoginForm-login'
        });
      } else {
        this.$store.commit('SET_PACKAGE_DETAIL');
      }
    }

  }
});
// CONCATENATED MODULE: ./components/Cards/Package.vue?vue&type=script&lang=js&
 /* harmony default export */ var Cards_Packagevue_type_script_lang_js_ = (Packagevue_type_script_lang_js_); 
// EXTERNAL MODULE: ./node_modules/vue-loader/lib/runtime/componentNormalizer.js
var componentNormalizer = __webpack_require__(8);

// EXTERNAL MODULE: ./node_modules/vuetify-loader/lib/runtime/installComponents.js
var installComponents = __webpack_require__(9);
var installComponents_default = /*#__PURE__*/__webpack_require__.n(installComponents);

// EXTERNAL MODULE: ./node_modules/vuetify/lib/components/VImg/VImg.js + 2 modules
var VImg = __webpack_require__(89);

// CONCATENATED MODULE: ./components/Cards/Package.vue



function injectStyles (context) {
  
  var style0 = __webpack_require__(499)
if (style0.__inject__) style0.__inject__(context)

}

/* normalize component */

var component = Object(componentNormalizer["a" /* default */])(
  Cards_Packagevue_type_script_lang_js_,
  render,
  staticRenderFns,
  false,
  injectStyles,
  "293fed67",
  "e1cbf7bc"
  
)

/* harmony default export */ var Package = __webpack_exports__["default"] = (component.exports);

/* vuetify-loader */


installComponents_default()(component, {VImg: VImg["a" /* default */]})


/***/ })

};;
//# sourceMappingURL=cards-package.js.map