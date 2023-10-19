exports.ids = [14];
exports.modules = {

/***/ 542:
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(578);
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add CSS to SSR context
var add = __webpack_require__(5).default
module.exports.__inject__ = function (context) {
  add("0e195928", content, true, context)
};

/***/ }),

/***/ 577:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Social_sharing_vue_vue_type_style_index_0_id_82bc4ba6_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(542);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Social_sharing_vue_vue_type_style_index_0_id_82bc4ba6_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Social_sharing_vue_vue_type_style_index_0_id_82bc4ba6_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Social_sharing_vue_vue_type_style_index_0_id_82bc4ba6_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Social_sharing_vue_vue_type_style_index_0_id_82bc4ba6_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ 578:
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(4);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(function(i){return i[1]});
// Module
___CSS_LOADER_EXPORT___.push([module.i, ".social-sharing-card[data-v-82bc4ba6]{background-color:#fff;border-radius:.3rem;height:200px;width:100%}.social-sharing-card .bar[data-v-82bc4ba6]{background-color:#fddd1c;border-radius:.3rem .3rem 0 0;height:10px;width:100%}.social-sharing-card .header[data-v-82bc4ba6]{padding:.5rem;text-align:right;width:100%}.social-sharing-card .header i[data-v-82bc4ba6]{color:#fddd1c}.social-sharing-card .content .container[data-v-82bc4ba6]{align-items:center;display:flex;flex-wrap:wrap;gap:2rem;justify-content:center;width:100%}.social-sharing-card .content .container i[data-v-82bc4ba6]{color:#fff;font-size:24px;font-weight:400}", ""]);
// Exports
___CSS_LOADER_EXPORT___.locals = {};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ 580:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXTERNAL MODULE: ./node_modules/vuetify/lib/components/VBtn/VBtn.js
var VBtn = __webpack_require__(441);

// EXTERNAL MODULE: ./node_modules/vuetify/lib/components/VDialog/VDialog.js
var VDialog = __webpack_require__(456);

// CONCATENATED MODULE: ./node_modules/vuetify-loader/lib/loader.js??ref--4!./node_modules/babel-loader/lib??ref--2-0!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--7!./node_modules/@nuxt/components/dist/loader.js??ref--0-0!./node_modules/vue-loader/lib??vue-loader-options!./components/Popup/Social-sharing.vue?vue&type=template&id=82bc4ba6&scoped=true&



var Social_sharingvue_type_template_id_82bc4ba6_scoped_true_render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c('div', {
    attrs: {
      "id": "Social-Sharing"
    }
  }, [_vm._ssrNode("<div class=\"container\" data-v-82bc4ba6>", "</div>", [_c(VDialog["a" /* default */], {
    attrs: {
      "max-width": "600px",
      "persistent": "",
      "dialog-transition": ""
    },
    model: {
      value: _vm.$store.state.socialShare,
      callback: function ($$v) {
        _vm.$set(_vm.$store.state, "socialShare", $$v);
      },
      expression: "$store.state.socialShare"
    }
  }, [[_c('div', {
    staticClass: "social-sharing-card"
  }, [_c('div', {
    staticClass: "bar"
  }), _vm._v(" "), _c('div', {
    staticClass: "header"
  }, [_c(VBtn["a" /* default */], {
    attrs: {
      "color": "success",
      "icon": ""
    },
    on: {
      "click": function ($event) {
        return _vm.$store.commit('SET_SHARE');
      }
    }
  }, [_c('i', {
    staticClass: "far fa-times-circle"
  })])], 1), _vm._v(" "), _c('div', {
    staticClass: "content"
  }, [_c('div', {
    staticClass: "container"
  }, [_c(VBtn["a" /* default */], {
    attrs: {
      "color": "success",
      "fab": ""
    },
    on: {
      "click": _vm.copyUrl
    }
  }, [_c('i', {
    staticClass: "far fa-clone"
  })]), _vm._v(" "), _vm._l(_vm.socials, function (social) {
    return _c('ShareNetwork', {
      key: social.name,
      attrs: {
        "network": social.name,
        "url": _vm.url,
        "title": _vm.title,
        "description": "title",
        "quote": _vm.$t('Social-Sharing.quote'),
        "hashtags": "TPLUSLAOS"
      }
    }, [_c(VBtn["a" /* default */], {
      attrs: {
        "color": "success",
        "fab": ""
      }
    }, [_c('i', {
      class: social.icon
    })])], 1);
  })], 2)])])]], 2)], 1)]);
};
var staticRenderFns = [];

// CONCATENATED MODULE: ./components/Popup/Social-sharing.vue?vue&type=template&id=82bc4ba6&scoped=true&

// CONCATENATED MODULE: ./node_modules/babel-loader/lib??ref--2-0!./node_modules/@nuxt/components/dist/loader.js??ref--0-0!./node_modules/vue-loader/lib??vue-loader-options!./components/Popup/Social-sharing.vue?vue&type=script&lang=js&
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
    this.url = document.URL;
  },
  methods: {
    copyUrl() {
      window.prompt('Copy URL to clipboard: Ctrl+C ,Enter', this.url);
    }
  }
});
// CONCATENATED MODULE: ./components/Popup/Social-sharing.vue?vue&type=script&lang=js&
 /* harmony default export */ var Popup_Social_sharingvue_type_script_lang_js_ = (Social_sharingvue_type_script_lang_js_); 
// EXTERNAL MODULE: ./node_modules/vue-loader/lib/runtime/componentNormalizer.js
var componentNormalizer = __webpack_require__(7);

// CONCATENATED MODULE: ./components/Popup/Social-sharing.vue



function injectStyles (context) {
  
  var style0 = __webpack_require__(577)
if (style0.__inject__) style0.__inject__(context)

}

/* normalize component */

var component = Object(componentNormalizer["a" /* default */])(
  Popup_Social_sharingvue_type_script_lang_js_,
  Social_sharingvue_type_template_id_82bc4ba6_scoped_true_render,
  staticRenderFns,
  false,
  injectStyles,
  "82bc4ba6",
  "78f3715a"
  
)

/* harmony default export */ var Social_sharing = __webpack_exports__["default"] = (component.exports);

/***/ })

};;
//# sourceMappingURL=popup-social-sharing.js.map