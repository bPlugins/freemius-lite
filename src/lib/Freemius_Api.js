// import crypto from "crypto";
import axios from "axios";
import CryptoJS from "crypto-js";
// import ApiError from "../errors/ApiError";

class Freemius_Api {
  constructor(_scope, id, publicKey, secretKey) {
    this.endpoint = "https://api.freemius.com";
    this._format = "json";
    this.lastUsedEndpoint = "";
    this.lastUsedHeader = {};
    this._scope = _scope;
    this.id = id;
    this.publicKey = publicKey;
    this.secretKey = secretKey;
  }

  generateSignature(secret, stringToSign) {
    const hash = CryptoJS.HmacSHA256(stringToSign, secret).toString();
    const signature = btoa(hash);
    return signature.replace(/=/g, "");
  }

  generateAuthorizationHeader(resourceUrl, method = "GET", jsonEncodedParams = "", contentType = "") {
    method = method.toUpperCase();
    const id = resourceUrl.match(/\d{3,}/)?.[0];
    const eol = "\n";
    let contentMd5 = "";

    if (["PUT", "POST"].includes(method)) {
      contentMd5 = CryptoJS.MD5(jsonEncodedParams).toString();
    }

    const date = new Date().toUTCString().replace("GMT", "+0000");
    const stringToSign = [method, contentMd5, contentType, date, resourceUrl].join(eol);
    let signature = this.generateSignature(this.secretKey, stringToSign);
    const authType = this.secretKey !== this.publicKey ? "FS" : "FSP";

    const auth = {
      date,
      Authorization: `${authType} ${id}:${this.publicKey}:${signature}`,
      "Content-Type": "application/json",
    };

    if (contentMd5 !== "") {
      auth.content_md5 = contentMd5;
    }

    return auth;
  }

  canonizePath(pPath) {
    pPath = pPath.trim().replace(/^\/+|\/+$/g, "");
    const queryPos = pPath.indexOf("?");
    let query = "";

    if (queryPos !== -1) {
      query = pPath.substring(queryPos);
      pPath = pPath.substring(0, queryPos);
    }

    const formatLength = ("." + this._format).length;
    const start = -formatLength * -1;

    if (pPath.toLowerCase().slice(start) === "." + this._format) {
      pPath = pPath.slice(0, pPath.length - 4);
    }

    let base;

    switch (this._scope) {
      case "app":
        base = "/apps/" + this.id;
        break;
      case "developer":
        base = "/developers/" + this.id;
        break;
      case "store":
        base = "/stores/" + this.id;
        break;
      case "user":
        base = "/users/" + this.id;
        break;
      case "plugin":
        base = "/plugins/" + this.id;
        break;
      case "install":
        base = "/installs/" + this.id;
        break;
      default:
        throw new Error("Scope not implemented.");
    }

    return "/v" + 1 + base + (pPath !== "" ? "/" : "") + pPath + (pPath.indexOf(".") === -1 ? "." + this._format : "") + query;
  }

  Api(path = "", method = "GET", params = {}) {
    const canonizePath = this.canonizePath(path);
    this.lastUsedEndpoint = this.endpoint + canonizePath;
    this.lastUsedHeader = this.generateAuthorizationHeader(canonizePath.split("?")?.[0], method, JSON.stringify(params), "application/json");
    console.log(this.lastUsedHeader);

    return {
      headers: this.lastUsedHeader,
      url: this.lastUsedEndpoint,
      method,
      body: params,
    };

    // fetch(this.lastUsedEndpoint, {
    //   headers: {
    //     ...this.lastUsedHeader,
    //     "Content-Type": "application/json",
    //   },
    // })
    //   .then((res) => res.json())
    //   .then((res) => console.log(res));

    // try {
    //   const response = await axios[method.toLowerCase()](this.lastUsedEndpoint, params, {
    //     headers: {
    //       ...this.lastUsedHeader,
    //       "Content-Type": "application/json",
    //     },
    //   });

    //   return response.data;

    //   const headers = {
    //     ...this.lastUsedHeader,
    //     "Content-Type": "application/json",
    //   };
    //   console.log(headers);
    //   fetch(this.lastUsedEndpoint, {
    //     headers,
    //   })
    //     .then((res) => res.json())
    //     .then((res) => console.log(res));
    // } catch (error) {
    //   //   throw new ApiError(401, error.message, { data: params, headers: this.lastUsedHeader, url: this.lastUsedEndpoint });
    // }
  }
}

export default Freemius_Api;
