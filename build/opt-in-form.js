/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/react-dom/client.js":
/*!******************************************!*\
  !*** ./node_modules/react-dom/client.js ***!
  \******************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {



var m = __webpack_require__(/*! react-dom */ "react-dom");
if (false) // removed by dead control flow
{} else {
  var i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
  exports.createRoot = function(c, o) {
    i.usingClientEntryPoint = true;
    try {
      return m.createRoot(c, o);
    } finally {
      i.usingClientEntryPoint = false;
    }
  };
  exports.hydrateRoot = function(c, h, o) {
    i.usingClientEntryPoint = true;
    try {
      return m.hydrateRoot(c, h, o);
    } finally {
      i.usingClientEntryPoint = false;
    }
  };
}


/***/ }),

/***/ "./src/components/OptInForm/OptInFromFreemius.js":
/*!*******************************************************!*\
  !*** ./src/components/OptInForm/OptInFromFreemius.js ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./style.scss */ "./src/components/OptInForm/style.scss");
/* harmony import */ var _utils_useWPAjax__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../utils/useWPAjax */ "./src/utils/useWPAjax.js");

/* eslint-disable react/no-unknown-property */



const OptInFromFreemius = ({
  nonce,
  pluginId
}) => {
  const [showDetails, setShowDetails] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const {
    data
  } = (0,_utils_useWPAjax__WEBPACK_IMPORTED_MODULE_2__["default"])("bsdk_fetch_info_" + pluginId, {
    nonce
  });
  const first_path = data?.menu?.["first-path"] + '-opt-in';
  const return_url = `${data?.admin_url}${first_path ? first_path : "plugins.php"}${first_path?.includes("?") ? "&" : "?"}fs_action=${data?.slug}_activate_new&_wpnonce=${data?.nonce}`;
  console.log(return_url, first_path);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    id: "fs_connect",
    className: "wrap"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-header"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("b", {
    className: "fs-site-icon"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
    className: "dashicons dashicons-wordpress-alt"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-plugin-icon"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("img", {
    src: `https://ps.w.org/${data?.slug}/assets/icon-128x128.png`,
    width: "50",
    height: "50"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("img", {
    className: "fs-connect-logo",
    src: "//img.freemius.com/logo/connect.svg"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-box-container"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-content"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h2", {
    style: {
      textAlign: "center"
    }
  }, "Never miss an important update"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, "Opt in to get email notifications for security & feature updates, educational content, and occasional offers, and to share some basic WordPress environment info. This will help us make the plugin more compatible with your site and better at doing what you need it to.")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-actions"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    id: "skip_activation",
    href: `${data?.admin_url}plugins.php?fs_action=${data?.slug}_skip_activation&is_skip_activation=1&_wpnonce=${data?.nonce}`,
    className: "button button-secondary",
    tabindex: "2"
  }, "Skip"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("form", {
    method: "POST",
    action: data?.freemius_form_action
  }, data?.platform === "freemius" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "sdk_version",
    value: "2.5.12"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "platform_version",
    value: data?.platform_version
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "programming_language_version",
    value: data?.programming_language_version
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "user_firstname",
    value: data?.user_first_name
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "user_lastname",
    value: data?.user_last_name
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "user_email",
    value: data?.user_email
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "plugin_slug",
    value: data?.slug
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "plugin_id",
    value: data?.id
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "plugin_public_key",
    value: data?.public_key
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "plugin_version",
    value: data?.plugin_version
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "return_url",
    value: return_url
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "account_url",
    value: data?.admin_url + `admin.php?_wpnonce=${data?.nonce}`
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "is_premium",
    value: ""
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "is_active",
    value: "1"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "is_uninstalled",
    value: ""
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "is_localhost",
    value: window.location.host === "localhost" ? "1" : ""
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "site_name",
    value: data?.site_name
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "language",
    value: "en-US"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "site_uid",
    value: data?.uid
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "site_url",
    value: data?.site_url
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "is_extensions_tracking_allowed",
    value: "1"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "hidden",
    name: "is_diagnostic_tracking_allowed",
    value: "1"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    className: "button button-primary",
    tabindex: "1",
    type: "submit"
  }, "Allow & Continue"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-permissions"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    className: "fs-trigger wp-core-ui",
    href: "#",
    tabindex: "1",
    style: {
      color: "inherit"
    },
    onClick: e => {
      e.preventDefault();
      setShowDetails(!showDetails);
    }
  }, "This will allow", (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("nobr", {
    className: "button-link",
    style: {
      color: "inherit"
    }
  }, " ", data?.plugin_name), " ", "to", (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("b", {
    className: "fs-arrow"
  })), showDetails && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("ul", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
    id: "fs_permission_user",
    "data-permission-id": "user",
    className: "fs-permission fs-user"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
    className: "dashicons dashicons-admin-users"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-permission-description"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "fs-tooltip-trigger"
  }, "View Basic Profile Info", (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
    className: "dashicons dashicons-editor-help"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "fs-tooltip",
    style: {
      width: "200px"
    }
  }, "Never miss important updates, get security warnings before they become public knowledge, and receive notifications about special offers and awesome new features."))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, "Your WordPress users: first & last name, and email address"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
    id: "fs_permission_site",
    "data-permission-id": "site",
    className: "fs-permission fs-site"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
    className: "dashicons dashicons-admin-links"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-permission-description"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "fs-tooltip-trigger"
  }, "View Basic Website Info", (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
    className: "dashicons dashicons-editor-help"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "fs-tooltip",
    style: {
      width: "200px"
    }
  }, "To provide additional functionality thats relevant to your website, avoid WordPress or PHP version incompatibilities that can break your website, and recognize which languages & regions the plugin should be translated and tailored to."))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, "Homepage URL & title, WP & PHP versions, and site language"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
    id: "fs_permission_events",
    "data-permission-id": "events",
    className: "fs-permission fs-events"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
    className: "dashicons dashicons-admin-plugins"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-permission-description"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, "View Basic Plugin Info"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, "Current plugin & SDK versions, and if active or uninstalled"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
    id: "fs_permission_extensions",
    "data-permission-id": "extensions",
    className: "fs-permission fs-extensions"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
    className: "dashicons dashicons-block-default"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-switch fs-small fs-round fs-on"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-toggle"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-permission-description"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "fs-tooltip-trigger"
  }, "View Plugins & Themes List", (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
    className: "dashicons dashicons-editor-help"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "fs-tooltip",
    style: {
      width: "200px"
    }
  }, "To ensure compatibility and avoid conflicts with your installed plugins and themes."))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, "Names, slugs, versions, and if active or not")))))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-terms"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    className: "fs-tooltip-trigger",
    href: `https://freemius.com/product/opt-in/${data?.id}/${data?.slug}/`,
    target: "_blank",
    rel: "noreferrer",
    tabindex: "1"
  }, "Powered by Freemius"), "\xA0\xA0-\xA0\xA0", (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: "https://freemius.com/privacy/",
    target: "_blank",
    rel: "noreferrer",
    tabindex: "1"
  }, "Privacy Policy"), "\xA0\xA0-\xA0\xA0", (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: `https://freemius.com/product/opt-in/${data?.id}/${data?.slug}/`,
    target: "_blank",
    rel: "noreferrer",
    tabindex: "1"
  }, "Terms of Service")));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (OptInFromFreemius);

/***/ }),

/***/ "./src/components/OptInForm/style.scss":
/*!*********************************************!*\
  !*** ./src/components/OptInForm/style.scss ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./src/components/OptInModal/InitializeActivation.js":
/*!***********************************************************!*\
  !*** ./src/components/OptInModal/InitializeActivation.js ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_useWPAjax__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../utils/useWPAjax */ "./src/utils/useWPAjax.js");



const InitializeActivation = ({
  info,
  nonce
}) => {
  const {
    install_secret_key,
    install_public_key,
    install_id,
    pending_activation = false,
    fs_action,
    is_skip_activation
  } = info;
  const {
    data,
    isLoading,
    refetch
  } = (0,_utils_useWPAjax__WEBPACK_IMPORTED_MODULE_1__["default"])("fs_init", {
    nonce,
    info,
    site: {
      install_id,
      id: install_id,
      plan_id: null,
      public_key: install_public_key,
      secret_key: install_secret_key
    }
  }, true);
  //   const { data: user_data, refetch: fetchUserData } = useWPAjax("fs_api_request", {}, true);

  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    // console.log(info);
    // window.initData = data;
    if (data) {
      window.location.href = data.admin_url + data?.config?.menu?.["first-path"] || window.location.origin + window.location.pathname;
      // console.log(data.admin_url + data?.config?.menu?.["first-path"]);
    }
    console.log({
      data,
      isLoading
    });
  }, [data, isLoading]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    // window.history.pushState("object or string", "Title", window.location.origin + window.location.pathname);
    const data = {};
    if (pending_activation) {
      data.notice = {
        activation_pending: {
          message: `You should receive a confirmation email for {name} to your mailbox at {email}. Please make sure you click the button in that email to complete the opt-in.`,
          title: "Thanks!",
          type: "success",
          id: "activation_pending",
          dismissible: true,
          sticky: true
        }
      };
      // console.log({ data });
    } else {
      // window.history.pushState("object or string", "Title", data.admin_url + data?.config?.menu?.["first-path"]);
      console.log({
        is_skip_activation
      });
    }
    refetch(data);
  }, []);

  //   console.log(info);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    style: {
      display: "flex",
      justifyContent: 'center',
      alignItems: 'center',
      height: '85vh'
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
    height: "100px",
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 200 200"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("rect", {
    fill: "#2F29FF",
    stroke: "#2F29FF",
    "stroke-width": "20",
    width: "30",
    height: "30",
    x: "25",
    y: "85"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("animate", {
    attributeName: "opacity",
    calcMode: "spline",
    dur: "2",
    values: "1;0;1;",
    keySplines: ".5 0 .5 1;.5 0 .5 1",
    repeatCount: "indefinite",
    begin: "-.4"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("rect", {
    fill: "#2F29FF",
    stroke: "#2F29FF",
    "stroke-width": "20",
    width: "30",
    height: "30",
    x: "85",
    y: "85"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("animate", {
    attributeName: "opacity",
    calcMode: "spline",
    dur: "2",
    values: "1;0;1;",
    keySplines: ".5 0 .5 1;.5 0 .5 1",
    repeatCount: "indefinite",
    begin: "-.2"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("rect", {
    fill: "#2F29FF",
    stroke: "#2F29FF",
    "stroke-width": "20",
    width: "30",
    height: "30",
    x: "145",
    y: "85"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("animate", {
    attributeName: "opacity",
    calcMode: "spline",
    dur: "2",
    values: "1;0;1;",
    keySplines: ".5 0 .5 1;.5 0 .5 1",
    repeatCount: "indefinite",
    begin: "0"
  }))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (InitializeActivation);

/***/ }),

/***/ "./src/components/OptInModal/OptInModalFreemius.js":
/*!*********************************************************!*\
  !*** ./src/components/OptInModal/OptInModalFreemius.js ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./style.scss */ "./src/components/OptInModal/style.scss");
/* harmony import */ var _utils_useWPAjax__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../utils/useWPAjax */ "./src/utils/useWPAjax.js");
/* harmony import */ var _v1_SimpleLoader__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../v1/SimpleLoader */ "./src/components/v1/SimpleLoader.js");


// import Freemius_Api from "../../lib/Freemius_Api";



const OptInModalFreemius = ({
  prefix,
  pluginId,
  nonce,
  slug
}) => {
  const [showModal, setShowModal] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [currentlySaving, setCurrentlySaving] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const {
    data,
    isLoading,
    error,
    isError,
    saveData
  } = (0,_utils_useWPAjax__WEBPACK_IMPORTED_MODULE_2__["default"])(`bsdk_fetch_info_${pluginId}`, {
    nonce,
    type: "modal"
  });
  // const { data: fs_response, refetch: fs_Api, isLoading: fsLoading, error: fs_error } = useWPAjax(`fs_api_request`, { nonce }, true);
  const modalBtnRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)();
  const communicationRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)();
  const diagnosticRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)();
  const permissionsRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)();
  const {
    is_events_tracking_allowed,
    is_extensions_tracking_allowed,
    is_site_tracking_allowed,
    is_user_tracking_allowed
  } = data?.data || {};
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!showModal && error) {
      saveData();
    }
  }, [showModal]);
  const handleBtnClick = e => {
    e.preventDefault();
    setShowModal(!showModal);
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    modalBtnRef.current = document.querySelector(`.optInBtn.${slug}`);
    modalBtnRef.current?.addEventListener("click", handleBtnClick);
    communicationRef.current.querySelector(`.fs-opt-out-cancel-button`)?.addEventListener("click", () => {
      communicationRef.current.style.display = "none";
      permissionsRef.current.style.display = "block";
    });

    // Opt out Communication
    communicationRef.current.querySelector(`.fs-opt-out-button`)?.addEventListener("click", e => {
      e.preventDefault();
      saveData({
        thread: "permission_update",
        permissions: "user",
        is_enabled: false
      });
      setCurrentlySaving("user");
    });
    diagnosticRef.current.querySelector(`.fs-opt-out-cancel-button`)?.addEventListener("click", () => {
      diagnosticRef.current.style.display = "none";
      permissionsRef.current.style.display = "block";
    });

    // Opt out Diagnostic
    diagnosticRef.current.querySelector(`.fs-opt-out-button`)?.addEventListener("click", e => {
      e.preventDefault();
      saveData({
        thread: "permission_update",
        permissions: "site",
        is_enabled: false
      });
      setCurrentlySaving("site");
    });
  }, []);

  // Enable/Disable Extension Tracking
  const handleExtension = e => {
    e.preventDefault();
    saveData({
      thread: "permission_update",
      is_enabled: !is_extensions_tracking_allowed,
      permissions: "extensions"
    });
    setCurrentlySaving(e.target?.classList?.contains("fs-switch") ? "extensions-toggle" : "extensions");
  };

  // Enabled Communication Tracking
  const handleCommunication = e => {
    e.preventDefault();
    if (is_user_tracking_allowed) {
      communicationRef.current.style.display = "block";
      permissionsRef.current.style.display = "none";
    } else {
      saveData({
        thread: "permission_update",
        is_enabled: true,
        permissions: "user"
      });
      setCurrentlySaving("user");
    }
  };

  // Enable Diagnostic Tracking
  const handleDiagnostic = e => {
    e.preventDefault();
    if (is_events_tracking_allowed && is_site_tracking_allowed) {
      diagnosticRef.current.style.display = "block";
      permissionsRef.current.style.display = "none";
    } else {
      saveData({
        thread: "permission_update",
        is_enabled: true,
        permissions: "site"
      });
      setCurrentlySaving("site");
    }
  };
  const handleModalClose = e => {
    e.preventDefault();
    setShowModal(false);
    communicationRef.current.style.display = "none";
    diagnosticRef.current.style.display = "none";
    permissionsRef.current.style.display = "block";
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!isLoading && modalBtnRef.current) {
      if (!is_site_tracking_allowed || !is_user_tracking_allowed || !is_events_tracking_allowed || !is_extensions_tracking_allowed) {
        modalBtnRef.current.innerText = "Opt In";
      } else {
        modalBtnRef.current.innerText = "Opt Out";
      }
      if (showModal) {
        communicationRef.current.style.display = "none";
        diagnosticRef.current.style.display = "none";
        permissionsRef.current.style.display = "block";
      }
    }
  }, [data, isLoading]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    console.log({
      data,
      error
    });
    window.b_data = data;
    window.b_error = error;
  }, [data, error]);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    id: `fs_opt_out_${data?.id}`,
    className: `fs-modal fs-modal-opt-out ${showModal ? "active" : ""}`,
    "data-plugin-id": data?.id,
    "data-action": `fs_toggle_permission_tracking_${data?.id}`,
    "data-security": nonce
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-modal-dialog"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-modal-header"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h4", null, "Opt Out"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: "!#",
    className: "fs-close",
    onClick: handleModalClose
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
    className: "dashicons dashicons-no",
    title: "Dismiss"
  }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-opt-out-permissions",
    ref: permissionsRef
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-modal-body"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "notice notice-error inline opt-out-error-message",
    style: {
      display: isError ? "block" : "none"
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, typeof error === "string" ? error : "Something went wrong!")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-permissions fs-open"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-permissions-section fs-communication-permissions"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-permissions-section--header"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    onClick: handleCommunication,
    className: "fs-group-opt-out-button",
    "data-type": "required",
    "data-group-id": "communication",
    "data-is-enabled": is_user_tracking_allowed,
    href: "#",
    disabled: isLoading && currentlySaving === "user"
  }, is_user_tracking_allowed ? "Opt Out" : "Opt In"), isLoading && currentlySaving === "user" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_v1_SimpleLoader__WEBPACK_IMPORTED_MODULE_3__["default"], {
    className: "fs-opt-in-loader",
    style: {
      float: "right"
    }
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "fs-permissions-section--header-title"
  }, "Communication")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
    className: "fs-permissions-section--desc"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("ul", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
    id: "fs_permission_user",
    "data-permission-id": "user",
    className: `fs-permission fs-user ${is_user_tracking_allowed ? "" : "fs-disabled"}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
    className: "dashicons dashicons-admin-users"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-permission-description"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "fs-tooltip-trigger"
  }, "View Basic Profile Info", (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
    className: "dashicons dashicons-editor-help"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "fs-tooltip",
    style: {
      width: "200px"
    }
  }, "Never miss important updates, get security warnings before they become public knowledge, and receive notifications about special offers and awesome new features."))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, "Your WordPress ", "user's", ": first & last name, and email address"))))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("hr", null), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-permissions-section fs-diagnostic-permissions"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-permissions-section--header"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    className: "fs-group-opt-out-button",
    "data-type": "required",
    "data-group-id": "diagnostic",
    "data-is-enabled": "true",
    href: "#",
    onClick: handleDiagnostic,
    disabled: isLoading && currentlySaving === "site"
  }, is_events_tracking_allowed && is_site_tracking_allowed ? "Opt Out" : "Opt In"), isLoading && currentlySaving === "site" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_v1_SimpleLoader__WEBPACK_IMPORTED_MODULE_3__["default"], {
    className: "fs-opt-in-loader",
    style: {
      float: "right"
    }
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "fs-permissions-section--header-title"
  }, "Diagnostic Info")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
    className: "fs-permissions-section--desc"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("ul", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
    id: "fs_permission_site",
    "data-permission-id": "site",
    className: `fs-permission fs-site ${is_site_tracking_allowed ? "" : "fs-disabled"}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
    className: "dashicons dashicons-admin-links"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-permission-description"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "fs-tooltip-trigger"
  }, "View Basic Website Info", (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
    className: "dashicons dashicons-editor-help"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "fs-tooltip",
    style: {
      width: "200px"
    }
  }, "To provide additional functionality ", "that's", " relevant to your website, avoid WordPress or PHP version incompatibilities that can break your website, and recognize which languages & regions the plugin should be translated and tailored to."))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, "Homepage URL & title, WP & PHP versions, and site language"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
    id: "fs_permission_events",
    "data-permission-id": "events",
    className: `fs-permission fs-events ${is_events_tracking_allowed ? "" : "fs-disabled"}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
    className: "dashicons dashicons-admin-plugins"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-permission-description"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, "View Basic Plugin Info"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, "Current plugin & SDK versions, and if active or uninstalled"))))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("hr", null), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-permissions-section fs-extensions-permissions"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-permissions-section--header"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    onClick: handleExtension,
    disabled: isLoading && ["extensions", "extensions-toggle"].includes(currentlySaving),
    className: "fs-group-opt-out-button",
    "data-type": "optional",
    "data-group-id": "extensions",
    "data-is-enabled": "true",
    href: "#"
  }, is_extensions_tracking_allowed ? "Opt Out" : "Opt In"), isLoading && currentlySaving === "extensions" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_v1_SimpleLoader__WEBPACK_IMPORTED_MODULE_3__["default"], {
    className: "fs-opt-in-loader",
    style: {
      float: "right"
    }
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "fs-permissions-section--header-title"
  }, "Extensions")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
    className: "fs-permissions-section--desc"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("ul", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
    id: "fs_permission_extensions",
    "data-permission-id": "extensions",
    className: `fs-permission fs-extensions ${is_extensions_tracking_allowed ? "" : "fs-disabled"}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
    className: "dashicons dashicons-block-default"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    onClick: handleExtension,
    disabled: isLoading && ["extensions", "extensions-toggle"].includes(currentlySaving),
    className: `fs-switch fs-small fs-round fs-${is_extensions_tracking_allowed ? "on" : "off"}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-toggle"
  })), isLoading && currentlySaving === "extensions-toggle" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_v1_SimpleLoader__WEBPACK_IMPORTED_MODULE_3__["default"], {
    className: "fs-opt-in-loader",
    style: {
      float: "right",
      marginTop: "8px"
    }
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-permission-description"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "fs-tooltip-trigger"
  }, "View Plugins & Themes List", (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
    className: "dashicons dashicons-editor-help"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "fs-tooltip",
    style: {
      width: "200px"
    }
  }, "To ensure compatibility and avoid conflicts with your installed plugins and themes."))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, "Names, slugs, versions, and if active or not"))))))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-modal-footer"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    className: "button button-primary button-close",
    tabIndex: "1",
    onClick: () => setShowModal(false)
  }, "Done"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: communicationRef,
    className: "fs-communication-opt-out fs-opt-out-disclaimer",
    "data-group-id": "communication",
    style: {
      display: "none"
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-modal-body"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-modal-panel active"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "notice notice-error inline opt-out-error-message",
    style: {
      display: isError ? "block" : "none"
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, typeof error === "string" ? error : "Something went wrong!")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, "Sharing your name and email allows us to keep you in the loop about new features and important updates, warn you about security issues before they become public knowledge, and send you special offers."), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, "By clicking ", '"Opt Out"', ", ", (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("strong", null, data?.plugin_name), " will no longer be able to view your name and email."))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-modal-footer"
  }, isLoading && currentlySaving === "user" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_v1_SimpleLoader__WEBPACK_IMPORTED_MODULE_3__["default"], {
    className: "fs-opt-in-loader"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    disabled: isLoading,
    className: "fs-opt-out-button",
    tabIndex: "2",
    href: "#"
  }, "Opt Out"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    disabled: isLoading,
    className: "button button-primary fs-opt-out-cancel-button",
    tabIndex: "1"
  }, "Stay Connected"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: diagnosticRef,
    className: "fs-diagnostic-opt-out fs-opt-out-disclaimer",
    "data-group-id": "diagnostic",
    style: {
      display: "none"
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-modal-body"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-modal-panel active"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "notice notice-error inline opt-out-error-message",
    style: {
      display: isError ? "block" : "none"
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, typeof error === "string" ? error : "Something went wrong!")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, "Sharing diagnostic data helps to provide additional functionality", "that's", " relevant to your website, avoid WordPress or PHP version incompatibilities that can break the website, and recognize which languages & regions the plugin should be translated and tailored to."), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, "By clicking ", '"Opt Out"', ", diagnostic data will no longer be sent to ", (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("strong", null, data?.plugin_name), "."))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "fs-modal-footer"
  }, isLoading && currentlySaving === "site" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_v1_SimpleLoader__WEBPACK_IMPORTED_MODULE_3__["default"], {
    className: "fs-opt-in-loader"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    disabled: isLoading,
    className: "fs-opt-out-button",
    tabIndex: "2",
    href: "#"
  }, "Opt Out"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    disabled: isLoading,
    className: "button button-primary fs-opt-out-cancel-button",
    tabIndex: "1"
  }, "Keep Sharing")))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (OptInModalFreemius);

/***/ }),

/***/ "./src/components/OptInModal/style.scss":
/*!**********************************************!*\
  !*** ./src/components/OptInModal/style.scss ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./src/components/v1/SimpleLoader.js":
/*!*******************************************!*\
  !*** ./src/components/v1/SimpleLoader.js ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _simple_loader_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./simple-loader.scss */ "./src/components/v1/simple-loader.scss");


const SimpleLoader = ({
  height = "10px",
  width = "10px",
  color = "#3498db",
  className = "",
  style = {}
}) => {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `simple-loader ${className}`,
    style: {
      height,
      width,
      borderTopColor: color,
      ...style
    }
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SimpleLoader);

/***/ }),

/***/ "./src/components/v1/simple-loader.scss":
/*!**********************************************!*\
  !*** ./src/components/v1/simple-loader.scss ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./src/opt-in/opt-in-form.js":
/*!***********************************!*\
  !*** ./src/opt-in/opt-in-form.js ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getQueryParams: () => (/* binding */ getQueryParams)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom_client__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom/client */ "./node_modules/react-dom/client.js");
/* harmony import */ var _components_OptInModal_OptInModalFreemius__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/OptInModal/OptInModalFreemius */ "./src/components/OptInModal/OptInModalFreemius.js");
/* harmony import */ var _components_OptInForm_OptInFromFreemius__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/OptInForm/OptInFromFreemius */ "./src/components/OptInForm/OptInFromFreemius.js");
/* harmony import */ var _components_OptInModal_InitializeActivation__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../components/OptInModal/InitializeActivation */ "./src/components/OptInModal/InitializeActivation.js");




// eslint-disable-next-line react/no-deprecated
// import { render } from "react-dom";
// import OptInForm from "../components/OptInForm/OptInForm";
// import OptInModal from "../components/OptInModal/OptInModal";



// const { createRoot, render } = ReactDOM;

const bsdkOptInFormHandler = (prefix, slug = "") => {
  const dom = document.getElementById(`${prefix}OptInForm`);
  if (dom) {
    const dataset = {
      ...dom.dataset
    } || {};
    const params = getQueryParams();
    console.log({
      params,
      dataset
    });
    if (params?.fs_action == `${dataset.slug}_activate_new` || params?.fs_action == `${dataset.slug}_skip_activation`) {
      (0,react_dom_client__WEBPACK_IMPORTED_MODULE_1__.createRoot)(dom).render((0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_components_OptInModal_InitializeActivation__WEBPACK_IMPORTED_MODULE_4__["default"], {
        info: params,
        ...dataset
      }));
    } else {
      Object.keys(dom.dataset).map(key => delete dom.dataset[key]);
      (0,react_dom_client__WEBPACK_IMPORTED_MODULE_1__.createRoot)(dom).render((0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_components_OptInForm_OptInFromFreemius__WEBPACK_IMPORTED_MODULE_3__["default"], {
        prefix: prefix,
        ...dataset
      }));
    }
  }
  const modalDom = document.getElementById(`${prefix}OptInModal`);
  if (modalDom) {
    const dataset = {
      ...modalDom.dataset
    } || {};
    Object.keys(modalDom.dataset).map(key => delete modalDom.dataset[key]);
    const params = getQueryParams();
    if (params?.fs_action == `${dataset.slug}_activate_new` || params?.fs_action == `${dataset.slug}_skip_activation`) {
      (0,react_dom_client__WEBPACK_IMPORTED_MODULE_1__.createRoot)(modalDom).render((0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_components_OptInModal_InitializeActivation__WEBPACK_IMPORTED_MODULE_4__["default"], {
        info: params,
        ...dataset
      }));
    } else {
      (0,react_dom_client__WEBPACK_IMPORTED_MODULE_1__.createRoot)(modalDom).render((0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_components_OptInModal_OptInModalFreemius__WEBPACK_IMPORTED_MODULE_2__["default"], {
        prefix: prefix,
        ...dataset
      }));
    }
    // console.log(params);
  }
};
window.bsdkOptInFormHandler = bsdkOptInFormHandler;
function getQueryParams(url = window.location.href) {
  const queryParams = {};
  const queryString = url.split("?")[1];
  if (queryString) {
    const paramPairs = queryString.split("&");
    paramPairs.forEach(pair => {
      const [key, value] = pair.split("=");
      const decodedKey = decodeURIComponent(key);
      const decodedValue = decodeURIComponent(value);
      queryParams[decodedKey] = decodedKey.includes("is") || decodedKey === "pending_activation" ? decodedValue == "1" ? true : false : decodedValue;
    });
  }
  return queryParams;
}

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
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		var deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn, priority) => {
/******/ 			if(chunkIds) {
/******/ 				priority = priority || 0;
/******/ 				for(var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--) deferred[i] = deferred[i - 1];
/******/ 				deferred[i] = [chunkIds, fn, priority];
/******/ 				return;
/******/ 			}
/******/ 			var notFulfilled = Infinity;
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				var [chunkIds, fn, priority] = deferred[i];
/******/ 				var fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if ((priority & 1 === 0 || notFulfilled >= priority) && Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 						if(priority < notFulfilled) notFulfilled = priority;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					var r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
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
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"opt-in-form": 0,
/******/ 			"./style-opt-in-form": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = globalThis["webpackChunkfreemius_lite"] = globalThis["webpackChunkfreemius_lite"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	var __webpack_exports__ = __webpack_require__.O(undefined, ["./style-opt-in-form"], () => (__webpack_require__("./src/opt-in/opt-in-form.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;
//# sourceMappingURL=opt-in-form.js.map