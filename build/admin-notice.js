/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/components/Notice/AdminNotice.js":
/*!**********************************************!*\
  !*** ./src/components/Notice/AdminNotice.js ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_useWPAjax__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../utils/useWPAjax */ "./src/utils/useWPAjax.js");



const AdminNotice = ({
  title,
  message,
  nonce,
  slug
}) => {
  const noticeRef = react__WEBPACK_IMPORTED_MODULE_0___default().useRef(null);
  const {
    data: response,
    error,
    refetch: dismissNotice
  } = (0,_utils_useWPAjax__WEBPACK_IMPORTED_MODULE_1__["default"])(`fs_notice_dismiss_${slug}`, {
    nonce
  }, true);
  react__WEBPACK_IMPORTED_MODULE_0___default().useEffect(() => {
    setTimeout(() => {
      const dismissBtn = noticeRef.current?.nextElementSibling;
      dismissBtn?.addEventListener("click", () => {
        dismissNotice(message);
      });
    }, 2000);
  }, []);
  react__WEBPACK_IMPORTED_MODULE_0___default().useEffect(() => {
    console.log(response);
  }, [response]);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
    ref: noticeRef,
    style: {
      color: "green",
      fontSize: "15px"
    }
  }, title ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("b", null, title, " ") : "", message);
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AdminNotice);

/***/ }),

/***/ "./src/utils/jsonParse.js":
/*!********************************!*\
  !*** ./src/utils/jsonParse.js ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
const jsonParse = json => {
  let parsedJson = null;
  try {
    parsedJson = JSON.parse(json);
  } catch (error) {
    console.warn(error.message);
  }
  return parsedJson;
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (jsonParse);

/***/ }),

/***/ "./src/utils/useWPAjax.js":
/*!********************************!*\
  !*** ./src/utils/useWPAjax.js ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);

const useWPAjax = (action, params = {}, set = false) => {
  const [isLoading, setIsLoading] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(!set);
  const [isError, setIsError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [data, setData] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  if (!wp.ajax) {
    // eslint-disable-next-line no-console
    console.error("Please use wp-util as a dependency");
    return;
  }
  const sendRequest = (payload = {}) => {
    setIsLoading(true);
    setIsError(false);
    setError(null);
    wp.ajax.post(action, {
      ...params,
      ...payload
    }).done(res => {
      setData(res);
      setIsLoading(false);
    }).fail(error => {
      setIsError(true);
      setError(error);
      setIsLoading(false);
    });
  };
  const request = async (payload = {}) => {
    sendRequest(payload);
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!set) {
      sendRequest(params);
    }
  }, []);
  return {
    data,
    saveData: request,
    refetch: request,
    isLoading,
    isError,
    error
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (useWPAjax);

/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "React" ***!
  \************************/
/***/ ((module) => {

module.exports = window["React"];

/***/ }),

/***/ "react-dom":
/*!***************************!*\
  !*** external "ReactDOM" ***!
  \***************************/
/***/ ((module) => {

module.exports = window["ReactDOM"];

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!************************************!*\
  !*** ./src/opt-in/admin-notice.js ***!
  \************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "react-dom");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_Notice_AdminNotice__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/Notice/AdminNotice */ "./src/components/Notice/AdminNotice.js");
/* harmony import */ var _utils_jsonParse__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils/jsonParse */ "./src/utils/jsonParse.js");

// eslint-disable-next-line react/no-deprecated



document.addEventListener("DOMContentLoaded", () => {
  const notices = document.querySelectorAll(`.fs_notice_board`);
  notices.forEach(dom => {
    const dataset = {
      ...dom.dataset
    } || {};
    Object.keys(dom.dataset).map(key => delete dom.dataset[key]);
    console.log(dom);
    const notice = (0,_utils_jsonParse__WEBPACK_IMPORTED_MODULE_3__["default"])(dataset.notice);
    if (notice.message) {
      dom.classList.add("notice");
      dom.classList.add("notice-success");
      dom.classList.add("is-dismissible");
      dom.setAttribute("id", "message");
    }
    (0,react_dom__WEBPACK_IMPORTED_MODULE_1__.render)((0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_components_Notice_AdminNotice__WEBPACK_IMPORTED_MODULE_2__["default"], {
      ...notice,
      nonce: dataset.nonce,
      slug: dataset.slug
    }), dom);
  });
});
})();

/******/ })()
;
//# sourceMappingURL=admin-notice.js.map