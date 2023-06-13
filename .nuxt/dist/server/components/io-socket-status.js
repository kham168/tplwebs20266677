exports.ids = [8];
exports.modules = {

/***/ 744:
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(745);
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
__webpack_require__(5).default("534930f3", content, true)

/***/ }),

/***/ 745:
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(4);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(function(i){return i[1]});
// Module
___CSS_LOADER_EXPORT___.push([module.i, ".socket-status.label{text-align:left;width:100%}.socket-status.grid{display:grid;grid-template-columns:1fr 1fr}.socket-status.grid:hover{background-color:rgba(0,0,0,.075);color:#212529}.socket-status.striped:nth-of-type(odd){background-color:rgba(0,0,0,.05)}.socket-status.col-key{border-top:1px solid #dee2e6;font-weight:700;grid-column:1;padding:.75rem;text-align:right}.socket-status.col-val{border-top:1px solid #dee2e6;grid-column:2;padding:.75rem;text-align:left}", ""]);
// Exports
___CSS_LOADER_EXPORT___.locals = {};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ 750:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _SocketStatus_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(744);
/* harmony import */ var _SocketStatus_css__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_SocketStatus_css__WEBPACK_IMPORTED_MODULE_0__);

/* harmony default export */ __webpack_exports__["default"] = ({
  render (h) {
    if (!this.status.connectUrl) { return h() }
    const label = h('label', {
      staticClass: 'socket-status label'
    }, [
      h('b', 'Status for: '),
      this.status.connectUrl
    ])
    const entries = []
    for (const entry of this.statusTbl) {
      const entryElm = h('div', {
        staticClass: 'socket-status grid striped'
      }, [
        h('span', {
          staticClass: 'socket-status col-key'
        }, entry.item),
        h('span', {
          staticClass: 'socket-status col-val'
        }, entry.info)
      ])
      entries.push(entryElm)
    }

    return h('div', [
      label,
      entries
    ])
  },
  props: {
    status: {
      type: Object,
      default () {
        return {}
      }
    }
  },
  computed: {
    statusTbl () {
      const { status } = this
      let err
      const items = Object.entries(status).reduce((arr, [item, info]) => {
        if (item !== 'connectUrl' && info !== undefined && info !== '') {
          if (item.match(/Error|Failed/)) {
            err = true
          }
          arr.push({
            item,
            info: typeof info === 'string'
              ? info
              : info.toString()
          })
        }
        return arr
      }, [])

      if (!err) {
        items.unshift({ item: 'status', info: 'OK' })
      }

      return items
    }
  }
});


/***/ })

};;
//# sourceMappingURL=io-socket-status.js.map