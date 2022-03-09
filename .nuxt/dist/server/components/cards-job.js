exports.ids = [3];
exports.modules = {

/***/ 554:
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(573);
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add CSS to SSR context
var add = __webpack_require__(5).default
module.exports.__inject__ = function (context) {
  add("3ece69b0", content, true, context)
};

/***/ }),

/***/ 572:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_job_vue_vue_type_style_index_0_id_745f0b40_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(554);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_job_vue_vue_type_style_index_0_id_745f0b40_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_job_vue_vue_type_style_index_0_id_745f0b40_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_job_vue_vue_type_style_index_0_id_745f0b40_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_job_vue_vue_type_style_index_0_id_745f0b40_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ 573:
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(4);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(false);
// Module
___CSS_LOADER_EXPORT___.push([module.i, ".card[data-v-745f0b40]{width:100%;border-radius:.3rem;border:1.5px solid #fddd1c;background-color:#fff;padding:0 1rem}.card .title-job h2[data-v-745f0b40]{font-size:24px;color:#fddd1c;-webkit-line-clamp:1}.card .description p[data-v-745f0b40],.card .title-job h2[data-v-745f0b40]{font-weight:500;text-align:left;display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden;text-overflow:ellipsis}.card .description p[data-v-745f0b40]{font-size:14px;color:#4f4f4f;line-height:1.5;padding:.5rem 0;-webkit-line-clamp:4}.card .item i[data-v-745f0b40],.card span[data-v-745f0b40]{font-size:14px;margin:.5rem .3rem;color:#4f4f4f}.card .item span[data-v-745f0b40]{font-weight:400}.card .action[data-v-745f0b40]{width:100%;display:flex;justify-content:flex-end;align-items:center}", ""]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ 618:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// CONCATENATED MODULE: ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@nuxt/components/dist/loader.js??ref--0-0!./node_modules/vue-loader/lib??vue-loader-options!./components/Cards/job.vue?vue&type=template&id=745f0b40&scoped=true&
var render = function () {var _vm=this;var _h=_vm.$createElement;var _c=_vm._self._c||_h;return _c('div',{attrs:{"id":"Jobs"}},[_vm._ssrNode("<div class=\"card\" data-v-745f0b40>","</div>",[_vm._ssrNode("<div class=\"container\" data-v-745f0b40>","</div>",[_vm._ssrNode("<div class=\"title-job\" data-v-745f0b40><h2 data-v-745f0b40>"+_vm._ssrEscape(_vm._s(_vm.Jobs.title))+"</h2></div> <div class=\"description\" data-v-745f0b40><p data-v-745f0b40>"+_vm._ssrEscape("\n         "+_vm._s(_vm.Jobs.description)+"\n        ")+"</p></div> <div class=\"jobs-type\" data-v-745f0b40><div class=\"item\" data-v-745f0b40><i class=\"fas fa-user-clock\" data-v-745f0b40></i> <span data-v-745f0b40>Fulltime</span></div> <div class=\"item\" data-v-745f0b40><i class=\"fas fa-map-marker-alt\" data-v-745f0b40></i> <span data-v-745f0b40>Vientiane, Laos</span></div></div> "),_vm._ssrNode("<div class=\"action\" data-v-745f0b40>","</div>",[_c('v-btn',{attrs:{"color":"success"},on:{"click":function($event){return _vm.$router.push({name:'FindJobs-apply',params:{apply:_vm.Jobs.title}})}}},[_vm._v("Apply")])],1)],2)])])}
var staticRenderFns = []


// CONCATENATED MODULE: ./components/Cards/job.vue?vue&type=template&id=745f0b40&scoped=true&

// CONCATENATED MODULE: ./node_modules/babel-loader/lib??ref--2-0!./node_modules/@nuxt/components/dist/loader.js??ref--0-0!./node_modules/vue-loader/lib??vue-loader-options!./components/Cards/job.vue?vue&type=script&lang=js&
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
var componentNormalizer = __webpack_require__(8);

// EXTERNAL MODULE: ./node_modules/vuetify-loader/lib/runtime/installComponents.js
var installComponents = __webpack_require__(9);
var installComponents_default = /*#__PURE__*/__webpack_require__.n(installComponents);

// EXTERNAL MODULE: ./node_modules/vuetify/lib/components/VBtn/VBtn.js + 1 modules
var VBtn = __webpack_require__(441);

// CONCATENATED MODULE: ./components/Cards/job.vue



function injectStyles (context) {
  
  var style0 = __webpack_require__(572)
if (style0.__inject__) style0.__inject__(context)

}

/* normalize component */

var component = Object(componentNormalizer["a" /* default */])(
  Cards_jobvue_type_script_lang_js_,
  render,
  staticRenderFns,
  false,
  injectStyles,
  "745f0b40",
  "328d0a79"
  
)

/* harmony default export */ var job = __webpack_exports__["default"] = (component.exports);

/* vuetify-loader */


installComponents_default()(component, {VBtn: VBtn["a" /* default */]})


/***/ })

};;
//# sourceMappingURL=cards-job.js.map