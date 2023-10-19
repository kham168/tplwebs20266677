exports.ids = [3];
exports.modules = {

/***/ 564:
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(585);
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add CSS to SSR context
var add = __webpack_require__(5).default
module.exports.__inject__ = function (context) {
  add("d1de5716", content, true, context)
};

/***/ }),

/***/ 584:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_job_vue_vue_type_style_index_0_id_745f0b40_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(564);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_job_vue_vue_type_style_index_0_id_745f0b40_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_job_vue_vue_type_style_index_0_id_745f0b40_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_job_vue_vue_type_style_index_0_id_745f0b40_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_job_vue_vue_type_style_index_0_id_745f0b40_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ 585:
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(4);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(function(i){return i[1]});
// Module
___CSS_LOADER_EXPORT___.push([module.i, ".card[data-v-745f0b40]{background-color:#fff;border:1.5px solid #fddd1c;border-radius:.3rem;padding:0 1rem;width:100%}.card .title-job h2[data-v-745f0b40]{-webkit-line-clamp:1;color:#fddd1c;font-size:24px}.card .description p[data-v-745f0b40],.card .title-job h2[data-v-745f0b40]{-webkit-box-orient:vertical;display:-webkit-box;font-weight:500;overflow:hidden;text-align:left;text-overflow:ellipsis}.card .description p[data-v-745f0b40]{-webkit-line-clamp:4;color:#4f4f4f;font-size:14px;line-height:1.5;padding:.5rem 0}.card .item i[data-v-745f0b40],.card span[data-v-745f0b40]{color:#4f4f4f;font-size:14px;margin:.5rem .3rem}.card .item span[data-v-745f0b40]{font-weight:400}.card .action[data-v-745f0b40]{align-items:center;display:flex;justify-content:flex-end;width:100%}", ""]);
// Exports
___CSS_LOADER_EXPORT___.locals = {};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ 636:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXTERNAL MODULE: ./node_modules/vuetify/lib/components/VBtn/VBtn.js
var VBtn = __webpack_require__(441);

// CONCATENATED MODULE: ./node_modules/vuetify-loader/lib/loader.js??ref--4!./node_modules/babel-loader/lib??ref--2-0!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--7!./node_modules/@nuxt/components/dist/loader.js??ref--0-0!./node_modules/vue-loader/lib??vue-loader-options!./components/Cards/job.vue?vue&type=template&id=745f0b40&scoped=true&


var jobvue_type_template_id_745f0b40_scoped_true_render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c('div', {
    attrs: {
      "id": "Jobs"
    }
  }, [_vm._ssrNode("<div class=\"card\" data-v-745f0b40>", "</div>", [_vm._ssrNode("<div class=\"container\" data-v-745f0b40>", "</div>", [_vm._ssrNode("<div class=\"title-job\" data-v-745f0b40><h2 data-v-745f0b40>" + _vm._ssrEscape(_vm._s(_vm.Jobs.title)) + "</h2></div> <div class=\"description\" data-v-745f0b40><p data-v-745f0b40>" + _vm._ssrEscape("\n         " + _vm._s(_vm.Jobs.description) + "\n        ") + "</p></div> <div class=\"jobs-type\" data-v-745f0b40><div class=\"item\" data-v-745f0b40><i class=\"fas fa-user-clock\" data-v-745f0b40></i> <span data-v-745f0b40>Fulltime</span></div> <div class=\"item\" data-v-745f0b40><i class=\"fas fa-map-marker-alt\" data-v-745f0b40></i> <span data-v-745f0b40>Vientiane, Laos</span></div></div> "), _vm._ssrNode("<div class=\"action\" data-v-745f0b40>", "</div>", [_c(VBtn["a" /* default */], {
    attrs: {
      "color": "success"
    },
    on: {
      "click": function ($event) {
        return _vm.$router.push({
          name: 'FindJobs-apply',
          params: {
            apply: _vm.Jobs.title
          }
        });
      }
    }
  }, [_vm._v("Apply")])], 1)], 2)])]);
};
var staticRenderFns = [];

// CONCATENATED MODULE: ./components/Cards/job.vue?vue&type=template&id=745f0b40&scoped=true&

// CONCATENATED MODULE: ./node_modules/babel-loader/lib??ref--2-0!./node_modules/@nuxt/components/dist/loader.js??ref--0-0!./node_modules/vue-loader/lib??vue-loader-options!./components/Cards/job.vue?vue&type=script&lang=js&
/* harmony default export */ var jobvue_type_script_lang_js_ = ({
  name: 'TplusNuxtProjectJob',
  props: ['Jobs'],
  data() {
    return {};
  },
  mounted() {},
  methods: {}
});
// CONCATENATED MODULE: ./components/Cards/job.vue?vue&type=script&lang=js&
 /* harmony default export */ var Cards_jobvue_type_script_lang_js_ = (jobvue_type_script_lang_js_); 
// EXTERNAL MODULE: ./node_modules/vue-loader/lib/runtime/componentNormalizer.js
var componentNormalizer = __webpack_require__(7);

// CONCATENATED MODULE: ./components/Cards/job.vue



function injectStyles (context) {
  
  var style0 = __webpack_require__(584)
if (style0.__inject__) style0.__inject__(context)

}

/* normalize component */

var component = Object(componentNormalizer["a" /* default */])(
  Cards_jobvue_type_script_lang_js_,
  jobvue_type_template_id_745f0b40_scoped_true_render,
  staticRenderFns,
  false,
  injectStyles,
  "745f0b40",
  "00388ccd"
  
)

/* harmony default export */ var job = __webpack_exports__["default"] = (component.exports);

/***/ })

};;
//# sourceMappingURL=cards-job.js.map