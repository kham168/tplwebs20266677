exports.ids = [16];
exports.modules = {

/***/ 532:
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(559);
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add CSS to SSR context
var add = __webpack_require__(5).default
module.exports.__inject__ = function (context) {
  add("28963718", content, true, context)
};

/***/ }),

/***/ 557:
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "img/SIM-Icon.5525c8a.svg";

/***/ }),

/***/ 558:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_simcard_vue_vue_type_style_index_0_id_7eac10d6_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(532);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_simcard_vue_vue_type_style_index_0_id_7eac10d6_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_simcard_vue_vue_type_style_index_0_id_7eac10d6_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_simcard_vue_vue_type_style_index_0_id_7eac10d6_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_simcard_vue_vue_type_style_index_0_id_7eac10d6_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ 559:
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(4);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(function(i){return i[1]});
// Module
___CSS_LOADER_EXPORT___.push([module.i, ".card[data-v-7eac10d6]{border:2px solid #fddd1c;border-radius:1rem;height:-moz-fit-content;height:fit-content;position:relative;width:100%}.card .header[data-v-7eac10d6]{align-items:center;display:flex;padding:.5rem .2rem 0 1rem;width:100%}.card .header .bar[data-v-7eac10d6]{background-color:#000;height:20px;width:4px}.card .header span[data-v-7eac10d6]{color:#000;font-size:16px;font-weight:500;margin:0 .5rem}.card .header .text[data-v-7eac10d6]{color:#fddd1c}.card .header .excusive[data-v-7eac10d6]{background-color:#fddd1c}.card .card-body[data-v-7eac10d6]{height:100px;padding:10px 0 0;width:100%}.card .card-body[data-v-7eac10d6],.card .footer[data-v-7eac10d6]{font-size:18px;font-weight:500;text-align:center}.card .footer[data-v-7eac10d6]{background-color:#fddd1c;border-radius:0 1rem 0 .8rem;bottom:0;color:#fff;margin-top:.2rem;padding:3px 0;position:absolute;width:70%}.card .sim-icon[data-v-7eac10d6]{align-items:center;display:flex;justify-content:center;margin:1rem 0;padding:.5rem;width:100%}@media(max-width:768px){.card .sim-icon[data-v-7eac10d6]{margin:.5rem 0 0;padding:0;width:80%}}", ""]);
// Exports
___CSS_LOADER_EXPORT___.locals = {};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ 562:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXTERNAL MODULE: ./node_modules/vuetify/lib/components/VGrid/VCol.js
var VCol = __webpack_require__(454);

// EXTERNAL MODULE: ./node_modules/vuetify/lib/components/VImg/VImg.js + 2 modules
var VImg = __webpack_require__(87);

// EXTERNAL MODULE: ./node_modules/vuetify/lib/components/VGrid/VRow.js
var VRow = __webpack_require__(453);

// CONCATENATED MODULE: ./node_modules/vuetify-loader/lib/loader.js??ref--4!./node_modules/babel-loader/lib??ref--2-0!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--7!./node_modules/@nuxt/components/dist/loader.js??ref--0-0!./node_modules/vue-loader/lib??vue-loader-options!./components/SIM/simcard.vue?vue&type=template&id=7eac10d6&scoped=true&




var simcardvue_type_template_id_7eac10d6_scoped_true_render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c('div', {
    attrs: {
      "id": "SIM"
    }
  }, [_c('router-link', {
    attrs: {
      "to": {
        name: 'new-number-buy-sim',
        query: {
          number: _vm.TodoList.MSISDN,
          type: _vm.type
        }
      }
    }
  }, [_c('div', {
    staticClass: "card"
  }, [_c(VRow["a" /* default */], [_c(VCol["a" /* default */], {
    attrs: {
      "cols": "8"
    }
  }, [_c('div', {
    staticClass: "header"
  }, [_c('div', {
    staticClass: "bar"
  }), _vm._v(" "), _c('span', [_vm._v(_vm._s(_vm.$t('SimCard.simCard')))])]), _vm._v(" "), _c('div', {
    staticClass: "card-body"
  }, [_c('h3', [_vm._v(_vm._s(_vm.TodoList.MSISDN))])]), _vm._v(" "), _c('div', {
    staticClass: "footer"
  }, [_c('span', [_vm._v(_vm._s(_vm.FormatMoney(_vm.TodoList.Price)))])])]), _vm._v(" "), _c(VCol["a" /* default */], {
    attrs: {
      "cols": "4"
    }
  }, [_c('div', {
    staticClass: "sim-icon"
  }, [_c(VImg["a" /* default */], {
    attrs: {
      "src": __webpack_require__(557),
      "alt": "SIM-icon"
    }
  })], 1)])], 1)], 1)])], 1);
};
var staticRenderFns = [];

// CONCATENATED MODULE: ./components/SIM/simcard.vue?vue&type=template&id=7eac10d6&scoped=true&

// CONCATENATED MODULE: ./node_modules/babel-loader/lib??ref--2-0!./node_modules/@nuxt/components/dist/loader.js??ref--0-0!./node_modules/vue-loader/lib??vue-loader-options!./components/SIM/simcard.vue?vue&type=script&lang=js&
/* harmony default export */ var simcardvue_type_script_lang_js_ = ({
  name: 'TplusNuxtProjectSimcard',
  props: ['TodoList', 'type'],
  data() {
    return {};
  },
  mounted() {},
  methods: {
    FormatMoney(amount) {
      var formatter = new Intl.NumberFormat('la-LA', {
        style: 'currency',
        currency: 'LAK'
      });
      return formatter.format(amount);
    }
  }
});
// CONCATENATED MODULE: ./components/SIM/simcard.vue?vue&type=script&lang=js&
 /* harmony default export */ var SIM_simcardvue_type_script_lang_js_ = (simcardvue_type_script_lang_js_); 
// EXTERNAL MODULE: ./node_modules/vue-loader/lib/runtime/componentNormalizer.js
var componentNormalizer = __webpack_require__(7);

// CONCATENATED MODULE: ./components/SIM/simcard.vue



function injectStyles (context) {
  
  var style0 = __webpack_require__(558)
if (style0.__inject__) style0.__inject__(context)

}

/* normalize component */

var component = Object(componentNormalizer["a" /* default */])(
  SIM_simcardvue_type_script_lang_js_,
  simcardvue_type_template_id_7eac10d6_scoped_true_render,
  staticRenderFns,
  false,
  injectStyles,
  "7eac10d6",
  "12b6d02b"
  
)

/* harmony default export */ var simcard = __webpack_exports__["default"] = (component.exports);

/***/ })

};;
//# sourceMappingURL=s-i-m-simcard.js.map