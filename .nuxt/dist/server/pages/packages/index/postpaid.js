exports.ids = [47];
exports.modules = {

/***/ 605:
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(672);
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add CSS to SSR context
var add = __webpack_require__(5).default
module.exports.__inject__ = function (context) {
  add("3858dfa1", content, true, context)
};

/***/ }),

/***/ 667:
/***/ (function(module, exports, __webpack_require__) {

var map = {
	"./Daily.jpg": 668,
	"./Monthly.jpg": 669,
	"./Weekly.jpg": 670
};


function webpackContext(req) {
	var id = webpackContextResolve(req);
	return __webpack_require__(id);
}
function webpackContextResolve(req) {
	if(!__webpack_require__.o(map, req)) {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	}
	return map[req];
}
webpackContext.keys = function webpackContextKeys() {
	return Object.keys(map);
};
webpackContext.resolve = webpackContextResolve;
module.exports = webpackContext;
webpackContext.id = 667;

/***/ }),

/***/ 668:
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "img/Daily.d1f58e4.jpg";

/***/ }),

/***/ 669:
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "img/Monthly.9cf8b22.jpg";

/***/ }),

/***/ 670:
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "img/Weekly.485e766.jpg";

/***/ }),

/***/ 671:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_postpaid_vue_vue_type_style_index_0_id_2b617f56_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(605);
/* harmony import */ var _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_postpaid_vue_vue_type_style_index_0_id_2b617f56_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_postpaid_vue_vue_type_style_index_0_id_2b617f56_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_postpaid_vue_vue_type_style_index_0_id_2b617f56_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_vue_style_loader_index_js_ref_7_oneOf_1_0_node_modules_css_loader_dist_cjs_js_ref_7_oneOf_1_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_dist_cjs_js_ref_7_oneOf_1_2_node_modules_sass_loader_dist_cjs_js_ref_7_oneOf_1_3_node_modules_nuxt_components_dist_loader_js_ref_0_0_node_modules_vue_loader_lib_index_js_vue_loader_options_postpaid_vue_vue_type_style_index_0_id_2b617f56_prod_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));


/***/ }),

/***/ 672:
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(4);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(function(i){return i[1]});
// Module
___CSS_LOADER_EXPORT___.push([module.i, ".prepaid-container .categories[data-v-2b617f56]{padding:1rem 0;width:100%}.prepaid-container .categories .chip-container[data-v-2b617f56]{align-items:center;display:flex;justify-content:center;width:100%}.prepaid-container .categories .chip-container .Chips[data-v-2b617f56]{background-color:#fff;border:1.5px solid #000;border-radius:50px;color:#000;font-size:14px;font-weight:500;margin:0 1rem;padding:15px}.prepaid-container .categories .chip-container .isActive[data-v-2b617f56]{background-color:#fddd1c;border:1.5px solid #fddd1c;border-radius:50px;color:#000;font-size:14px;font-weight:500;margin:0 1rem;padding:15px}.prepaid-container .categories .chip-container .theme--light.v-chip--active[data-v-2b617f56]:before,.prepaid-container .categories .chip-container .theme--light.v-chip--active[data-v-2b617f56]:hover:before{opacity:0}.prepaid-container .content[data-v-2b617f56]{align-items:center;display:flex;justify-content:center;margin:0;width:100%}.prepaid-container .content .table[data-v-2b617f56]{padding:0;width:80%}.v-toolbar__content[data-v-2b617f56],.v-toolbar__extension[data-v-2b617f56]{padding:0!important}@media(max-width:912px){.prepaid-container .content .table[data-v-2b617f56]{width:100%}}", ""]);
// Exports
___CSS_LOADER_EXPORT___.locals = {};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ 759:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXTERNAL MODULE: ./node_modules/vuetify/lib/components/VGrid/VCol.js
var VCol = __webpack_require__(453);

// EXTERNAL MODULE: ./node_modules/vuetify/lib/components/VImg/VImg.js + 2 modules
var VImg = __webpack_require__(86);

// EXTERNAL MODULE: ./node_modules/vuetify/lib/components/VGrid/VRow.js
var VRow = __webpack_require__(452);

// CONCATENATED MODULE: ./node_modules/vuetify-loader/lib/loader.js??ref--4!./node_modules/babel-loader/lib??ref--2-0!./node_modules/vue-loader/lib/loaders/templateLoader.js??ref--7!./node_modules/@nuxt/components/dist/loader.js??ref--0-0!./node_modules/vue-loader/lib??vue-loader-options!./pages/packages/index/postpaid.vue?vue&type=template&id=2b617f56&scoped=true&




var postpaidvue_type_template_id_2b617f56_scoped_true_render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c('div', {
    attrs: {
      "id": "prepaid-page"
    }
  }, [_vm._ssrNode("<div class=\"section-type-package\" data-v-2b617f56>", "</div>", [_vm._ssrNode("<div class=\"package-type-container\" data-v-2b617f56>", "</div>", [_c(VRow["a" /* default */], _vm._l(_vm.categories, function (item, i) {
    return _c(VCol["a" /* default */], {
      key: i,
      attrs: {
        "cols": "4",
        "sm": "4",
        "md": "4",
        "xl": "4",
        "lg": "4"
      }
    }, [_c('div', {
      staticClass: "card-package-type transition",
      on: {
        "click": function ($event) {
          return _vm.ShowPackage(item.id);
        }
      }
    }, [_c('div', {
      staticClass: "image"
    }, [_c(VImg["a" /* default */], {
      attrs: {
        "src": __webpack_require__(667)(`./${item.img}`)
      }
    })], 1)])]);
  }), 1)], 1)])]);
};
var staticRenderFns = [];

// CONCATENATED MODULE: ./pages/packages/index/postpaid.vue?vue&type=template&id=2b617f56&scoped=true&

// CONCATENATED MODULE: ./node_modules/babel-loader/lib??ref--2-0!./node_modules/@nuxt/components/dist/loader.js??ref--0-0!./node_modules/vue-loader/lib??vue-loader-options!./pages/packages/index/postpaid.vue?vue&type=script&lang=js&
/* harmony default export */ var postpaidvue_type_script_lang_js_ = ({
  name: 'TplusNuxtProjectIndex',
  head: {
    title: 'Postpaid Package',
    meta: [{
      charset: 'utf-8'
    }, {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1'
    }, {
      hid: 'description',
      name: 'description',
      content: 'my website description'
    }],
    link: [{
      rel: 'icon',
      type: 'image/x-icon',
      href: '/White-tplus-logo.png'
    }]
  },
  data() {
    return {
      categories: [{
        id: 1,
        img: 'Daily.jpg'
      }, {
        id: 2,
        img: 'Weekly.jpg'
      }, {
        id: 3,
        img: 'Monthly.jpg'
      }]
    };
  },
  mounted() {},
  methods: {
    ShowPackage(id) {
      this.$router.push({
        name: 'packages-index-category-post-postId',
        params: {
          postId: id
        }
      });
    }
  },
  created() {}
});
// CONCATENATED MODULE: ./pages/packages/index/postpaid.vue?vue&type=script&lang=js&
 /* harmony default export */ var index_postpaidvue_type_script_lang_js_ = (postpaidvue_type_script_lang_js_); 
// EXTERNAL MODULE: ./node_modules/vue-loader/lib/runtime/componentNormalizer.js
var componentNormalizer = __webpack_require__(7);

// CONCATENATED MODULE: ./pages/packages/index/postpaid.vue



function injectStyles (context) {
  
  var style0 = __webpack_require__(671)
if (style0.__inject__) style0.__inject__(context)

}

/* normalize component */

var component = Object(componentNormalizer["a" /* default */])(
  index_postpaidvue_type_script_lang_js_,
  postpaidvue_type_template_id_2b617f56_scoped_true_render,
  staticRenderFns,
  false,
  injectStyles,
  "2b617f56",
  "1262157d"
  
)

/* harmony default export */ var postpaid = __webpack_exports__["default"] = (component.exports);

/***/ })

};;
//# sourceMappingURL=postpaid.js.map