exports.ids = [6];
exports.modules = {

/***/ 574:
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(593);
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add CSS to SSR context
var add = __webpack_require__(5).default
module.exports.__inject__ = function (context) {
  add("0b2964e4", content, true, context)
};

/***/ }),

/***/ 592:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_buttonChat_vue_vue_type_style_index_0_id_43e9185a_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(574);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_buttonChat_vue_vue_type_style_index_0_id_43e9185a_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_buttonChat_vue_vue_type_style_index_0_id_43e9185a_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_buttonChat_vue_vue_type_style_index_0_id_43e9185a_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_buttonChat_vue_vue_type_style_index_0_id_43e9185a_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ 593:
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(4);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(function(i){return i[1]});
// Module
___CSS_LOADER_EXPORT___.push([module.i, ".container[data-v-43e9185a]{position:relative;text-align:right;width:-moz-fit-content;width:fit-content}.container .button[data-v-43e9185a]{bottom:20px;left:0;position:fixed;right:20px;z-index:10005}.container .button .icon[data-v-43e9185a]{color:#fff;font-size:26px!important}.container .button .theme--light.v-btn.v-btn--has-bg[data-v-43e9185a]{background-color:#1e272e!important}", ""]);
// Exports
___CSS_LOADER_EXPORT___.locals = {};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ 638:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXTERNAL MODULE: ./node_modules/vuetify/lib/components/VBtn/VBtn.js
var VBtn = __webpack_require__(441);

// EXTERNAL MODULE: ./node_modules/vuetify/lib/components/transitions/index.js + 2 modules
var transitions = __webpack_require__(69);

// EXTERNAL MODULE: ./node_modules/vuetify/lib/components/VIcon/VIcon.js
var VIcon = __webpack_require__(113);

// CONCATENATED MODULE: ./node_modules/vuetify-loader/lib/loader.js??ref--4!./node_modules/babel-loader/lib??ref--2-0!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--7!./node_modules/@nuxt/components/dist/loader.js??ref--0-0!./node_modules/vue-loader/lib??vue-loader-options!./components/Chat/buttonChat.vue?vue&type=template&id=43e9185a&scoped=true&




var buttonChatvue_type_template_id_43e9185a_scoped_true_render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c('div', {
    directives: [{
      name: "show",
      rawName: "v-show",
      value: !_vm.$store.state.Chatbutton,
      expression: "!$store.state.Chatbutton"
    }],
    attrs: {
      "id": "Button-chat"
    }
  }, [_vm._ssrNode("<div class=\"container\" data-v-43e9185a>", "</div>", [_vm._ssrNode("<div class=\"button\" data-v-43e9185a>", "</div>", [_c(transitions["c" /* VFabTransition */], [_c(VBtn["a" /* default */], {
    attrs: {
      "elevation": "10",
      "fab": ""
    },
    on: {
      "click": _vm.OpenChat
    }
  }, [_c(VIcon["a" /* default */], {
    staticClass: "icon"
  }, [_vm._v("fas fa-comment-alt-lines")])], 1)], 1)], 1)])]);
};
var staticRenderFns = [];

// CONCATENATED MODULE: ./components/Chat/buttonChat.vue?vue&type=template&id=43e9185a&scoped=true&

// CONCATENATED MODULE: ./node_modules/babel-loader/lib??ref--2-0!./node_modules/@nuxt/components/dist/loader.js??ref--0-0!./node_modules/vue-loader/lib??vue-loader-options!./components/Chat/buttonChat.vue?vue&type=script&lang=js&
/* harmony default export */ var buttonChatvue_type_script_lang_js_ = ({
  name: 'Buttonchat',
  data() {
    return {};
  },
  mounted() {},
  methods: {
    OpenChat() {
      this.$store.commit('SET_SELECT_CHAT_MODAL');
    }
  }
});
// CONCATENATED MODULE: ./components/Chat/buttonChat.vue?vue&type=script&lang=js&
 /* harmony default export */ var Chat_buttonChatvue_type_script_lang_js_ = (buttonChatvue_type_script_lang_js_); 
// EXTERNAL MODULE: ./node_modules/vue-loader/lib/runtime/componentNormalizer.js
var componentNormalizer = __webpack_require__(7);

// CONCATENATED MODULE: ./components/Chat/buttonChat.vue



function injectStyles (context) {
  
  var style0 = __webpack_require__(592)
if (style0.__inject__) style0.__inject__(context)

}

/* normalize component */

var component = Object(componentNormalizer["a" /* default */])(
  Chat_buttonChatvue_type_script_lang_js_,
  buttonChatvue_type_template_id_43e9185a_scoped_true_render,
  staticRenderFns,
  false,
  injectStyles,
  "43e9185a",
  "5697a812"
  
)

/* harmony default export */ var buttonChat = __webpack_exports__["default"] = (component.exports);

/***/ })

};;
//# sourceMappingURL=chat-button-chat.js.map