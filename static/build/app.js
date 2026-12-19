function Cb(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var ud = { exports: {} }, qr = {}, pd = { exports: {} }, Qe = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gm;
function Eb() {
  if (Gm) return Qe;
  Gm = 1;
  var e = Symbol.for("react.element"), n = Symbol.for("react.portal"), i = Symbol.for("react.fragment"), a = Symbol.for("react.strict_mode"), l = Symbol.for("react.profiler"), o = Symbol.for("react.provider"), d = Symbol.for("react.context"), f = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), p = Symbol.for("react.memo"), g = Symbol.for("react.lazy"), b = Symbol.iterator;
  function v(V) {
    return V === null || typeof V != "object" ? null : (V = b && V[b] || V["@@iterator"], typeof V == "function" ? V : null);
  }
  var y = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, E = Object.assign, P = {};
  function M(V, U, be) {
    this.props = V, this.context = U, this.refs = P, this.updater = be || y;
  }
  M.prototype.isReactComponent = {}, M.prototype.setState = function(V, U) {
    if (typeof V != "object" && typeof V != "function" && V != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, V, U, "setState");
  }, M.prototype.forceUpdate = function(V) {
    this.updater.enqueueForceUpdate(this, V, "forceUpdate");
  };
  function j() {
  }
  j.prototype = M.prototype;
  function k(V, U, be) {
    this.props = V, this.context = U, this.refs = P, this.updater = be || y;
  }
  var $ = k.prototype = new j();
  $.constructor = k, E($, M.prototype), $.isPureReactComponent = !0;
  var S = Array.isArray, L = Object.prototype.hasOwnProperty, R = { current: null }, C = { key: !0, ref: !0, __self: !0, __source: !0 };
  function N(V, U, be) {
    var ae, se = {}, D = null, B = null;
    if (U != null) for (ae in U.ref !== void 0 && (B = U.ref), U.key !== void 0 && (D = "" + U.key), U) L.call(U, ae) && !C.hasOwnProperty(ae) && (se[ae] = U[ae]);
    var I = arguments.length - 2;
    if (I === 1) se.children = be;
    else if (1 < I) {
      for (var G = Array(I), oe = 0; oe < I; oe++) G[oe] = arguments[oe + 2];
      se.children = G;
    }
    if (V && V.defaultProps) for (ae in I = V.defaultProps, I) se[ae] === void 0 && (se[ae] = I[ae]);
    return { $$typeof: e, type: V, key: D, ref: B, props: se, _owner: R.current };
  }
  function H(V, U) {
    return { $$typeof: e, type: V.type, key: U, ref: V.ref, props: V.props, _owner: V._owner };
  }
  function A(V) {
    return typeof V == "object" && V !== null && V.$$typeof === e;
  }
  function T(V) {
    var U = { "=": "=0", ":": "=2" };
    return "$" + V.replace(/[=:]/g, function(be) {
      return U[be];
    });
  }
  var z = /\/+/g;
  function F(V, U) {
    return typeof V == "object" && V !== null && V.key != null ? T("" + V.key) : U.toString(36);
  }
  function ie(V, U, be, ae, se) {
    var D = typeof V;
    (D === "undefined" || D === "boolean") && (V = null);
    var B = !1;
    if (V === null) B = !0;
    else switch (D) {
      case "string":
      case "number":
        B = !0;
        break;
      case "object":
        switch (V.$$typeof) {
          case e:
          case n:
            B = !0;
        }
    }
    if (B) return B = V, se = se(B), V = ae === "" ? "." + F(B, 0) : ae, S(se) ? (be = "", V != null && (be = V.replace(z, "$&/") + "/"), ie(se, U, be, "", function(oe) {
      return oe;
    })) : se != null && (A(se) && (se = H(se, be + (!se.key || B && B.key === se.key ? "" : ("" + se.key).replace(z, "$&/") + "/") + V)), U.push(se)), 1;
    if (B = 0, ae = ae === "" ? "." : ae + ":", S(V)) for (var I = 0; I < V.length; I++) {
      D = V[I];
      var G = ae + F(D, I);
      B += ie(D, U, be, G, se);
    }
    else if (G = v(V), typeof G == "function") for (V = G.call(V), I = 0; !(D = V.next()).done; ) D = D.value, G = ae + F(D, I++), B += ie(D, U, be, G, se);
    else if (D === "object") throw U = String(V), Error("Objects are not valid as a React child (found: " + (U === "[object Object]" ? "object with keys {" + Object.keys(V).join(", ") + "}" : U) + "). If you meant to render a collection of children, use an array instead.");
    return B;
  }
  function ge(V, U, be) {
    if (V == null) return V;
    var ae = [], se = 0;
    return ie(V, ae, "", "", function(D) {
      return U.call(be, D, se++);
    }), ae;
  }
  function te(V) {
    if (V._status === -1) {
      var U = V._result;
      U = U(), U.then(function(be) {
        (V._status === 0 || V._status === -1) && (V._status = 1, V._result = be);
      }, function(be) {
        (V._status === 0 || V._status === -1) && (V._status = 2, V._result = be);
      }), V._status === -1 && (V._status = 0, V._result = U);
    }
    if (V._status === 1) return V._result.default;
    throw V._result;
  }
  var le = { current: null }, X = { transition: null }, re = { ReactCurrentDispatcher: le, ReactCurrentBatchConfig: X, ReactCurrentOwner: R };
  function ee() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Qe.Children = { map: ge, forEach: function(V, U, be) {
    ge(V, function() {
      U.apply(this, arguments);
    }, be);
  }, count: function(V) {
    var U = 0;
    return ge(V, function() {
      U++;
    }), U;
  }, toArray: function(V) {
    return ge(V, function(U) {
      return U;
    }) || [];
  }, only: function(V) {
    if (!A(V)) throw Error("React.Children.only expected to receive a single React element child.");
    return V;
  } }, Qe.Component = M, Qe.Fragment = i, Qe.Profiler = l, Qe.PureComponent = k, Qe.StrictMode = a, Qe.Suspense = m, Qe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = re, Qe.act = ee, Qe.cloneElement = function(V, U, be) {
    if (V == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + V + ".");
    var ae = E({}, V.props), se = V.key, D = V.ref, B = V._owner;
    if (U != null) {
      if (U.ref !== void 0 && (D = U.ref, B = R.current), U.key !== void 0 && (se = "" + U.key), V.type && V.type.defaultProps) var I = V.type.defaultProps;
      for (G in U) L.call(U, G) && !C.hasOwnProperty(G) && (ae[G] = U[G] === void 0 && I !== void 0 ? I[G] : U[G]);
    }
    var G = arguments.length - 2;
    if (G === 1) ae.children = be;
    else if (1 < G) {
      I = Array(G);
      for (var oe = 0; oe < G; oe++) I[oe] = arguments[oe + 2];
      ae.children = I;
    }
    return { $$typeof: e, type: V.type, key: se, ref: D, props: ae, _owner: B };
  }, Qe.createContext = function(V) {
    return V = { $$typeof: d, _currentValue: V, _currentValue2: V, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, V.Provider = { $$typeof: o, _context: V }, V.Consumer = V;
  }, Qe.createElement = N, Qe.createFactory = function(V) {
    var U = N.bind(null, V);
    return U.type = V, U;
  }, Qe.createRef = function() {
    return { current: null };
  }, Qe.forwardRef = function(V) {
    return { $$typeof: f, render: V };
  }, Qe.isValidElement = A, Qe.lazy = function(V) {
    return { $$typeof: g, _payload: { _status: -1, _result: V }, _init: te };
  }, Qe.memo = function(V, U) {
    return { $$typeof: p, type: V, compare: U === void 0 ? null : U };
  }, Qe.startTransition = function(V) {
    var U = X.transition;
    X.transition = {};
    try {
      V();
    } finally {
      X.transition = U;
    }
  }, Qe.unstable_act = ee, Qe.useCallback = function(V, U) {
    return le.current.useCallback(V, U);
  }, Qe.useContext = function(V) {
    return le.current.useContext(V);
  }, Qe.useDebugValue = function() {
  }, Qe.useDeferredValue = function(V) {
    return le.current.useDeferredValue(V);
  }, Qe.useEffect = function(V, U) {
    return le.current.useEffect(V, U);
  }, Qe.useId = function() {
    return le.current.useId();
  }, Qe.useImperativeHandle = function(V, U, be) {
    return le.current.useImperativeHandle(V, U, be);
  }, Qe.useInsertionEffect = function(V, U) {
    return le.current.useInsertionEffect(V, U);
  }, Qe.useLayoutEffect = function(V, U) {
    return le.current.useLayoutEffect(V, U);
  }, Qe.useMemo = function(V, U) {
    return le.current.useMemo(V, U);
  }, Qe.useReducer = function(V, U, be) {
    return le.current.useReducer(V, U, be);
  }, Qe.useRef = function(V) {
    return le.current.useRef(V);
  }, Qe.useState = function(V) {
    return le.current.useState(V);
  }, Qe.useSyncExternalStore = function(V, U, be) {
    return le.current.useSyncExternalStore(V, U, be);
  }, Qe.useTransition = function() {
    return le.current.useTransition();
  }, Qe.version = "18.3.1", Qe;
}
var Km;
function Au() {
  return Km || (Km = 1, pd.exports = Eb()), pd.exports;
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ym;
function Mb() {
  if (Ym) return qr;
  Ym = 1;
  var e = Au(), n = Symbol.for("react.element"), i = Symbol.for("react.fragment"), a = Object.prototype.hasOwnProperty, l = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, o = { key: !0, ref: !0, __self: !0, __source: !0 };
  function d(f, m, p) {
    var g, b = {}, v = null, y = null;
    p !== void 0 && (v = "" + p), m.key !== void 0 && (v = "" + m.key), m.ref !== void 0 && (y = m.ref);
    for (g in m) a.call(m, g) && !o.hasOwnProperty(g) && (b[g] = m[g]);
    if (f && f.defaultProps) for (g in m = f.defaultProps, m) b[g] === void 0 && (b[g] = m[g]);
    return { $$typeof: n, type: f, key: v, ref: y, props: b, _owner: l.current };
  }
  return qr.Fragment = i, qr.jsx = d, qr.jsxs = d, qr;
}
var Qm;
function Pb() {
  return Qm || (Qm = 1, ud.exports = Mb()), ud.exports;
}
var w = Pb(), Z = Au();
const Ru = /* @__PURE__ */ Cb(Z);
var So = {}, fd = { exports: {} }, fn = {}, md = { exports: {} }, hd = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Xm;
function Lb() {
  return Xm || (Xm = 1, (function(e) {
    function n(X, re) {
      var ee = X.length;
      X.push(re);
      e: for (; 0 < ee; ) {
        var V = ee - 1 >>> 1, U = X[V];
        if (0 < l(U, re)) X[V] = re, X[ee] = U, ee = V;
        else break e;
      }
    }
    function i(X) {
      return X.length === 0 ? null : X[0];
    }
    function a(X) {
      if (X.length === 0) return null;
      var re = X[0], ee = X.pop();
      if (ee !== re) {
        X[0] = ee;
        e: for (var V = 0, U = X.length, be = U >>> 1; V < be; ) {
          var ae = 2 * (V + 1) - 1, se = X[ae], D = ae + 1, B = X[D];
          if (0 > l(se, ee)) D < U && 0 > l(B, se) ? (X[V] = B, X[D] = ee, V = D) : (X[V] = se, X[ae] = ee, V = ae);
          else if (D < U && 0 > l(B, ee)) X[V] = B, X[D] = ee, V = D;
          else break e;
        }
      }
      return re;
    }
    function l(X, re) {
      var ee = X.sortIndex - re.sortIndex;
      return ee !== 0 ? ee : X.id - re.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var o = performance;
      e.unstable_now = function() {
        return o.now();
      };
    } else {
      var d = Date, f = d.now();
      e.unstable_now = function() {
        return d.now() - f;
      };
    }
    var m = [], p = [], g = 1, b = null, v = 3, y = !1, E = !1, P = !1, M = typeof setTimeout == "function" ? setTimeout : null, j = typeof clearTimeout == "function" ? clearTimeout : null, k = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function $(X) {
      for (var re = i(p); re !== null; ) {
        if (re.callback === null) a(p);
        else if (re.startTime <= X) a(p), re.sortIndex = re.expirationTime, n(m, re);
        else break;
        re = i(p);
      }
    }
    function S(X) {
      if (P = !1, $(X), !E) if (i(m) !== null) E = !0, te(L);
      else {
        var re = i(p);
        re !== null && le(S, re.startTime - X);
      }
    }
    function L(X, re) {
      E = !1, P && (P = !1, j(N), N = -1), y = !0;
      var ee = v;
      try {
        for ($(re), b = i(m); b !== null && (!(b.expirationTime > re) || X && !T()); ) {
          var V = b.callback;
          if (typeof V == "function") {
            b.callback = null, v = b.priorityLevel;
            var U = V(b.expirationTime <= re);
            re = e.unstable_now(), typeof U == "function" ? b.callback = U : b === i(m) && a(m), $(re);
          } else a(m);
          b = i(m);
        }
        if (b !== null) var be = !0;
        else {
          var ae = i(p);
          ae !== null && le(S, ae.startTime - re), be = !1;
        }
        return be;
      } finally {
        b = null, v = ee, y = !1;
      }
    }
    var R = !1, C = null, N = -1, H = 5, A = -1;
    function T() {
      return !(e.unstable_now() - A < H);
    }
    function z() {
      if (C !== null) {
        var X = e.unstable_now();
        A = X;
        var re = !0;
        try {
          re = C(!0, X);
        } finally {
          re ? F() : (R = !1, C = null);
        }
      } else R = !1;
    }
    var F;
    if (typeof k == "function") F = function() {
      k(z);
    };
    else if (typeof MessageChannel < "u") {
      var ie = new MessageChannel(), ge = ie.port2;
      ie.port1.onmessage = z, F = function() {
        ge.postMessage(null);
      };
    } else F = function() {
      M(z, 0);
    };
    function te(X) {
      C = X, R || (R = !0, F());
    }
    function le(X, re) {
      N = M(function() {
        X(e.unstable_now());
      }, re);
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(X) {
      X.callback = null;
    }, e.unstable_continueExecution = function() {
      E || y || (E = !0, te(L));
    }, e.unstable_forceFrameRate = function(X) {
      0 > X || 125 < X ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : H = 0 < X ? Math.floor(1e3 / X) : 5;
    }, e.unstable_getCurrentPriorityLevel = function() {
      return v;
    }, e.unstable_getFirstCallbackNode = function() {
      return i(m);
    }, e.unstable_next = function(X) {
      switch (v) {
        case 1:
        case 2:
        case 3:
          var re = 3;
          break;
        default:
          re = v;
      }
      var ee = v;
      v = re;
      try {
        return X();
      } finally {
        v = ee;
      }
    }, e.unstable_pauseExecution = function() {
    }, e.unstable_requestPaint = function() {
    }, e.unstable_runWithPriority = function(X, re) {
      switch (X) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          X = 3;
      }
      var ee = v;
      v = X;
      try {
        return re();
      } finally {
        v = ee;
      }
    }, e.unstable_scheduleCallback = function(X, re, ee) {
      var V = e.unstable_now();
      switch (typeof ee == "object" && ee !== null ? (ee = ee.delay, ee = typeof ee == "number" && 0 < ee ? V + ee : V) : ee = V, X) {
        case 1:
          var U = -1;
          break;
        case 2:
          U = 250;
          break;
        case 5:
          U = 1073741823;
          break;
        case 4:
          U = 1e4;
          break;
        default:
          U = 5e3;
      }
      return U = ee + U, X = { id: g++, callback: re, priorityLevel: X, startTime: ee, expirationTime: U, sortIndex: -1 }, ee > V ? (X.sortIndex = ee, n(p, X), i(m) === null && X === i(p) && (P ? (j(N), N = -1) : P = !0, le(S, ee - V))) : (X.sortIndex = U, n(m, X), E || y || (E = !0, te(L))), X;
    }, e.unstable_shouldYield = T, e.unstable_wrapCallback = function(X) {
      var re = v;
      return function() {
        var ee = v;
        v = re;
        try {
          return X.apply(this, arguments);
        } finally {
          v = ee;
        }
      };
    };
  })(hd)), hd;
}
var Zm;
function Tb() {
  return Zm || (Zm = 1, md.exports = Lb()), md.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Jm;
function Ab() {
  if (Jm) return fn;
  Jm = 1;
  var e = Au(), n = Tb();
  function i(t) {
    for (var s = "https://reactjs.org/docs/error-decoder.html?invariant=" + t, r = 1; r < arguments.length; r++) s += "&args[]=" + encodeURIComponent(arguments[r]);
    return "Minified React error #" + t + "; visit " + s + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var a = /* @__PURE__ */ new Set(), l = {};
  function o(t, s) {
    d(t, s), d(t + "Capture", s);
  }
  function d(t, s) {
    for (l[t] = s, t = 0; t < s.length; t++) a.add(s[t]);
  }
  var f = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), m = Object.prototype.hasOwnProperty, p = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, g = {}, b = {};
  function v(t) {
    return m.call(b, t) ? !0 : m.call(g, t) ? !1 : p.test(t) ? b[t] = !0 : (g[t] = !0, !1);
  }
  function y(t, s, r, c) {
    if (r !== null && r.type === 0) return !1;
    switch (typeof s) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return c ? !1 : r !== null ? !r.acceptsBooleans : (t = t.toLowerCase().slice(0, 5), t !== "data-" && t !== "aria-");
      default:
        return !1;
    }
  }
  function E(t, s, r, c) {
    if (s === null || typeof s > "u" || y(t, s, r, c)) return !0;
    if (c) return !1;
    if (r !== null) switch (r.type) {
      case 3:
        return !s;
      case 4:
        return s === !1;
      case 5:
        return isNaN(s);
      case 6:
        return isNaN(s) || 1 > s;
    }
    return !1;
  }
  function P(t, s, r, c, u, h, _) {
    this.acceptsBooleans = s === 2 || s === 3 || s === 4, this.attributeName = c, this.attributeNamespace = u, this.mustUseProperty = r, this.propertyName = t, this.type = s, this.sanitizeURL = h, this.removeEmptyString = _;
  }
  var M = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t) {
    M[t] = new P(t, 0, !1, t, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(t) {
    var s = t[0];
    M[s] = new P(s, 1, !1, t[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(t) {
    M[t] = new P(t, 2, !1, t.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(t) {
    M[t] = new P(t, 2, !1, t, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t) {
    M[t] = new P(t, 3, !1, t.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(t) {
    M[t] = new P(t, 3, !0, t, null, !1, !1);
  }), ["capture", "download"].forEach(function(t) {
    M[t] = new P(t, 4, !1, t, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(t) {
    M[t] = new P(t, 6, !1, t, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(t) {
    M[t] = new P(t, 5, !1, t.toLowerCase(), null, !1, !1);
  });
  var j = /[\-:]([a-z])/g;
  function k(t) {
    return t[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t) {
    var s = t.replace(
      j,
      k
    );
    M[s] = new P(s, 1, !1, t, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t) {
    var s = t.replace(j, k);
    M[s] = new P(s, 1, !1, t, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(t) {
    var s = t.replace(j, k);
    M[s] = new P(s, 1, !1, t, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(t) {
    M[t] = new P(t, 1, !1, t.toLowerCase(), null, !1, !1);
  }), M.xlinkHref = new P("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(t) {
    M[t] = new P(t, 1, !1, t.toLowerCase(), null, !0, !0);
  });
  function $(t, s, r, c) {
    var u = M.hasOwnProperty(s) ? M[s] : null;
    (u !== null ? u.type !== 0 : c || !(2 < s.length) || s[0] !== "o" && s[0] !== "O" || s[1] !== "n" && s[1] !== "N") && (E(s, r, u, c) && (r = null), c || u === null ? v(s) && (r === null ? t.removeAttribute(s) : t.setAttribute(s, "" + r)) : u.mustUseProperty ? t[u.propertyName] = r === null ? u.type === 3 ? !1 : "" : r : (s = u.attributeName, c = u.attributeNamespace, r === null ? t.removeAttribute(s) : (u = u.type, r = u === 3 || u === 4 && r === !0 ? "" : "" + r, c ? t.setAttributeNS(c, s, r) : t.setAttribute(s, r))));
  }
  var S = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, L = Symbol.for("react.element"), R = Symbol.for("react.portal"), C = Symbol.for("react.fragment"), N = Symbol.for("react.strict_mode"), H = Symbol.for("react.profiler"), A = Symbol.for("react.provider"), T = Symbol.for("react.context"), z = Symbol.for("react.forward_ref"), F = Symbol.for("react.suspense"), ie = Symbol.for("react.suspense_list"), ge = Symbol.for("react.memo"), te = Symbol.for("react.lazy"), le = Symbol.for("react.offscreen"), X = Symbol.iterator;
  function re(t) {
    return t === null || typeof t != "object" ? null : (t = X && t[X] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var ee = Object.assign, V;
  function U(t) {
    if (V === void 0) try {
      throw Error();
    } catch (r) {
      var s = r.stack.trim().match(/\n( *(at )?)/);
      V = s && s[1] || "";
    }
    return `
` + V + t;
  }
  var be = !1;
  function ae(t, s) {
    if (!t || be) return "";
    be = !0;
    var r = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (s) if (s = function() {
        throw Error();
      }, Object.defineProperty(s.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(s, []);
        } catch (Q) {
          var c = Q;
        }
        Reflect.construct(t, [], s);
      } else {
        try {
          s.call();
        } catch (Q) {
          c = Q;
        }
        t.call(s.prototype);
      }
      else {
        try {
          throw Error();
        } catch (Q) {
          c = Q;
        }
        t();
      }
    } catch (Q) {
      if (Q && c && typeof Q.stack == "string") {
        for (var u = Q.stack.split(`
`), h = c.stack.split(`
`), _ = u.length - 1, O = h.length - 1; 1 <= _ && 0 <= O && u[_] !== h[O]; ) O--;
        for (; 1 <= _ && 0 <= O; _--, O--) if (u[_] !== h[O]) {
          if (_ !== 1 || O !== 1)
            do
              if (_--, O--, 0 > O || u[_] !== h[O]) {
                var q = `
` + u[_].replace(" at new ", " at ");
                return t.displayName && q.includes("<anonymous>") && (q = q.replace("<anonymous>", t.displayName)), q;
              }
            while (1 <= _ && 0 <= O);
          break;
        }
      }
    } finally {
      be = !1, Error.prepareStackTrace = r;
    }
    return (t = t ? t.displayName || t.name : "") ? U(t) : "";
  }
  function se(t) {
    switch (t.tag) {
      case 5:
        return U(t.type);
      case 16:
        return U("Lazy");
      case 13:
        return U("Suspense");
      case 19:
        return U("SuspenseList");
      case 0:
      case 2:
      case 15:
        return t = ae(t.type, !1), t;
      case 11:
        return t = ae(t.type.render, !1), t;
      case 1:
        return t = ae(t.type, !0), t;
      default:
        return "";
    }
  }
  function D(t) {
    if (t == null) return null;
    if (typeof t == "function") return t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case C:
        return "Fragment";
      case R:
        return "Portal";
      case H:
        return "Profiler";
      case N:
        return "StrictMode";
      case F:
        return "Suspense";
      case ie:
        return "SuspenseList";
    }
    if (typeof t == "object") switch (t.$$typeof) {
      case T:
        return (t.displayName || "Context") + ".Consumer";
      case A:
        return (t._context.displayName || "Context") + ".Provider";
      case z:
        var s = t.render;
        return t = t.displayName, t || (t = s.displayName || s.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
      case ge:
        return s = t.displayName || null, s !== null ? s : D(t.type) || "Memo";
      case te:
        s = t._payload, t = t._init;
        try {
          return D(t(s));
        } catch {
        }
    }
    return null;
  }
  function B(t) {
    var s = t.type;
    switch (t.tag) {
      case 24:
        return "Cache";
      case 9:
        return (s.displayName || "Context") + ".Consumer";
      case 10:
        return (s._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return t = s.render, t = t.displayName || t.name || "", s.displayName || (t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return s;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return D(s);
      case 8:
        return s === N ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof s == "function") return s.displayName || s.name || null;
        if (typeof s == "string") return s;
    }
    return null;
  }
  function I(t) {
    switch (typeof t) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function G(t) {
    var s = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (s === "checkbox" || s === "radio");
  }
  function oe(t) {
    var s = G(t) ? "checked" : "value", r = Object.getOwnPropertyDescriptor(t.constructor.prototype, s), c = "" + t[s];
    if (!t.hasOwnProperty(s) && typeof r < "u" && typeof r.get == "function" && typeof r.set == "function") {
      var u = r.get, h = r.set;
      return Object.defineProperty(t, s, { configurable: !0, get: function() {
        return u.call(this);
      }, set: function(_) {
        c = "" + _, h.call(this, _);
      } }), Object.defineProperty(t, s, { enumerable: r.enumerable }), { getValue: function() {
        return c;
      }, setValue: function(_) {
        c = "" + _;
      }, stopTracking: function() {
        t._valueTracker = null, delete t[s];
      } };
    }
  }
  function ve(t) {
    t._valueTracker || (t._valueTracker = oe(t));
  }
  function ne(t) {
    if (!t) return !1;
    var s = t._valueTracker;
    if (!s) return !0;
    var r = s.getValue(), c = "";
    return t && (c = G(t) ? t.checked ? "true" : "false" : t.value), t = c, t !== r ? (s.setValue(t), !0) : !1;
  }
  function me(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Se(t, s) {
    var r = s.checked;
    return ee({}, s, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: r ?? t._wrapperState.initialChecked });
  }
  function Ne(t, s) {
    var r = s.defaultValue == null ? "" : s.defaultValue, c = s.checked != null ? s.checked : s.defaultChecked;
    r = I(s.value != null ? s.value : r), t._wrapperState = { initialChecked: c, initialValue: r, controlled: s.type === "checkbox" || s.type === "radio" ? s.checked != null : s.value != null };
  }
  function we(t, s) {
    s = s.checked, s != null && $(t, "checked", s, !1);
  }
  function Ze(t, s) {
    we(t, s);
    var r = I(s.value), c = s.type;
    if (r != null) c === "number" ? (r === 0 && t.value === "" || t.value != r) && (t.value = "" + r) : t.value !== "" + r && (t.value = "" + r);
    else if (c === "submit" || c === "reset") {
      t.removeAttribute("value");
      return;
    }
    s.hasOwnProperty("value") ? De(t, s.type, r) : s.hasOwnProperty("defaultValue") && De(t, s.type, I(s.defaultValue)), s.checked == null && s.defaultChecked != null && (t.defaultChecked = !!s.defaultChecked);
  }
  function Fe(t, s, r) {
    if (s.hasOwnProperty("value") || s.hasOwnProperty("defaultValue")) {
      var c = s.type;
      if (!(c !== "submit" && c !== "reset" || s.value !== void 0 && s.value !== null)) return;
      s = "" + t._wrapperState.initialValue, r || s === t.value || (t.value = s), t.defaultValue = s;
    }
    r = t.name, r !== "" && (t.name = ""), t.defaultChecked = !!t._wrapperState.initialChecked, r !== "" && (t.name = r);
  }
  function De(t, s, r) {
    (s !== "number" || me(t.ownerDocument) !== t) && (r == null ? t.defaultValue = "" + t._wrapperState.initialValue : t.defaultValue !== "" + r && (t.defaultValue = "" + r));
  }
  var Ae = Array.isArray;
  function qe(t, s, r, c) {
    if (t = t.options, s) {
      s = {};
      for (var u = 0; u < r.length; u++) s["$" + r[u]] = !0;
      for (r = 0; r < t.length; r++) u = s.hasOwnProperty("$" + t[r].value), t[r].selected !== u && (t[r].selected = u), u && c && (t[r].defaultSelected = !0);
    } else {
      for (r = "" + I(r), s = null, u = 0; u < t.length; u++) {
        if (t[u].value === r) {
          t[u].selected = !0, c && (t[u].defaultSelected = !0);
          return;
        }
        s !== null || t[u].disabled || (s = t[u]);
      }
      s !== null && (s.selected = !0);
    }
  }
  function We(t, s) {
    if (s.dangerouslySetInnerHTML != null) throw Error(i(91));
    return ee({}, s, { value: void 0, defaultValue: void 0, children: "" + t._wrapperState.initialValue });
  }
  function Ge(t, s) {
    var r = s.value;
    if (r == null) {
      if (r = s.children, s = s.defaultValue, r != null) {
        if (s != null) throw Error(i(92));
        if (Ae(r)) {
          if (1 < r.length) throw Error(i(93));
          r = r[0];
        }
        s = r;
      }
      s == null && (s = ""), r = s;
    }
    t._wrapperState = { initialValue: I(r) };
  }
  function Be(t, s) {
    var r = I(s.value), c = I(s.defaultValue);
    r != null && (r = "" + r, r !== t.value && (t.value = r), s.defaultValue == null && t.defaultValue !== r && (t.defaultValue = r)), c != null && (t.defaultValue = "" + c);
  }
  function Xe(t) {
    var s = t.textContent;
    s === t._wrapperState.initialValue && s !== "" && s !== null && (t.value = s);
  }
  function He(t) {
    switch (t) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function st(t, s) {
    return t == null || t === "http://www.w3.org/1999/xhtml" ? He(s) : t === "http://www.w3.org/2000/svg" && s === "foreignObject" ? "http://www.w3.org/1999/xhtml" : t;
  }
  var it, _t = (function(t) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(s, r, c, u) {
      MSApp.execUnsafeLocalFunction(function() {
        return t(s, r, c, u);
      });
    } : t;
  })(function(t, s) {
    if (t.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in t) t.innerHTML = s;
    else {
      for (it = it || document.createElement("div"), it.innerHTML = "<svg>" + s.valueOf().toString() + "</svg>", s = it.firstChild; t.firstChild; ) t.removeChild(t.firstChild);
      for (; s.firstChild; ) t.appendChild(s.firstChild);
    }
  });
  function Mt(t, s) {
    if (s) {
      var r = t.firstChild;
      if (r && r === t.lastChild && r.nodeType === 3) {
        r.nodeValue = s;
        return;
      }
    }
    t.textContent = s;
  }
  var Ut = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, Jt = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Ut).forEach(function(t) {
    Jt.forEach(function(s) {
      s = s + t.charAt(0).toUpperCase() + t.substring(1), Ut[s] = Ut[t];
    });
  });
  function je(t, s, r) {
    return s == null || typeof s == "boolean" || s === "" ? "" : r || typeof s != "number" || s === 0 || Ut.hasOwnProperty(t) && Ut[t] ? ("" + s).trim() : s + "px";
  }
  function Me(t, s) {
    t = t.style;
    for (var r in s) if (s.hasOwnProperty(r)) {
      var c = r.indexOf("--") === 0, u = je(r, s[r], c);
      r === "float" && (r = "cssFloat"), c ? t.setProperty(r, u) : t[r] = u;
    }
  }
  var Ke = ee({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Re(t, s) {
    if (s) {
      if (Ke[t] && (s.children != null || s.dangerouslySetInnerHTML != null)) throw Error(i(137, t));
      if (s.dangerouslySetInnerHTML != null) {
        if (s.children != null) throw Error(i(60));
        if (typeof s.dangerouslySetInnerHTML != "object" || !("__html" in s.dangerouslySetInnerHTML)) throw Error(i(61));
      }
      if (s.style != null && typeof s.style != "object") throw Error(i(62));
    }
  }
  function ut(t, s) {
    if (t.indexOf("-") === -1) return typeof s.is == "string";
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Ue = null;
  function lt(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var pe = null, ye = null, Ie = null;
  function Ye(t) {
    if (t = Er(t)) {
      if (typeof pe != "function") throw Error(i(280));
      var s = t.stateNode;
      s && (s = Oa(s), pe(t.stateNode, t.type, s));
    }
  }
  function St(t) {
    ye ? Ie ? Ie.push(t) : Ie = [t] : ye = t;
  }
  function hn() {
    if (ye) {
      var t = ye, s = Ie;
      if (Ie = ye = null, Ye(t), s) for (t = 0; t < s.length; t++) Ye(s[t]);
    }
  }
  function Gn(t, s) {
    return t(s);
  }
  function Rn() {
  }
  var an = !1;
  function ws(t, s, r) {
    if (an) return t(s, r);
    an = !0;
    try {
      return Gn(t, s, r);
    } finally {
      an = !1, (ye !== null || Ie !== null) && (Rn(), hn());
    }
  }
  function _n(t, s) {
    var r = t.stateNode;
    if (r === null) return null;
    var c = Oa(r);
    if (c === null) return null;
    r = c[s];
    e: switch (s) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (c = !c.disabled) || (t = t.type, c = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !c;
        break e;
      default:
        t = !1;
    }
    if (t) return null;
    if (r && typeof r != "function") throw Error(i(231, s, typeof r));
    return r;
  }
  var at = !1;
  if (f) try {
    var Wt = {};
    Object.defineProperty(Wt, "passive", { get: function() {
      at = !0;
    } }), window.addEventListener("test", Wt, Wt), window.removeEventListener("test", Wt, Wt);
  } catch {
    at = !1;
  }
  function Bt(t, s, r, c, u, h, _, O, q) {
    var Q = Array.prototype.slice.call(arguments, 3);
    try {
      s.apply(r, Q);
    } catch (ue) {
      this.onError(ue);
    }
  }
  var Pe = !1, Kn = null, ct = !1, Sn = null, Ws = { onError: function(t) {
    Pe = !0, Kn = t;
  } };
  function Nn(t, s, r, c, u, h, _, O, q) {
    Pe = !1, Kn = null, Bt.apply(Ws, arguments);
  }
  function rs(t, s, r, c, u, h, _, O, q) {
    if (Nn.apply(this, arguments), Pe) {
      if (Pe) {
        var Q = Kn;
        Pe = !1, Kn = null;
      } else throw Error(i(198));
      ct || (ct = !0, Sn = Q);
    }
  }
  function Yn(t) {
    var s = t, r = t;
    if (t.alternate) for (; s.return; ) s = s.return;
    else {
      t = s;
      do
        s = t, (s.flags & 4098) !== 0 && (r = s.return), t = s.return;
      while (t);
    }
    return s.tag === 3 ? r : null;
  }
  function rr(t) {
    if (t.tag === 13) {
      var s = t.memoizedState;
      if (s === null && (t = t.alternate, t !== null && (s = t.memoizedState)), s !== null) return s.dehydrated;
    }
    return null;
  }
  function ar(t) {
    if (Yn(t) !== t) throw Error(i(188));
  }
  function ga(t) {
    var s = t.alternate;
    if (!s) {
      if (s = Yn(t), s === null) throw Error(i(188));
      return s !== t ? null : t;
    }
    for (var r = t, c = s; ; ) {
      var u = r.return;
      if (u === null) break;
      var h = u.alternate;
      if (h === null) {
        if (c = u.return, c !== null) {
          r = c;
          continue;
        }
        break;
      }
      if (u.child === h.child) {
        for (h = u.child; h; ) {
          if (h === r) return ar(u), t;
          if (h === c) return ar(u), s;
          h = h.sibling;
        }
        throw Error(i(188));
      }
      if (r.return !== c.return) r = u, c = h;
      else {
        for (var _ = !1, O = u.child; O; ) {
          if (O === r) {
            _ = !0, r = u, c = h;
            break;
          }
          if (O === c) {
            _ = !0, c = u, r = h;
            break;
          }
          O = O.sibling;
        }
        if (!_) {
          for (O = h.child; O; ) {
            if (O === r) {
              _ = !0, r = h, c = u;
              break;
            }
            if (O === c) {
              _ = !0, c = h, r = u;
              break;
            }
            O = O.sibling;
          }
          if (!_) throw Error(i(189));
        }
      }
      if (r.alternate !== c) throw Error(i(190));
    }
    if (r.tag !== 3) throw Error(i(188));
    return r.stateNode.current === r ? t : s;
  }
  function gi(t) {
    return t = ga(t), t !== null ? va(t) : null;
  }
  function va(t) {
    if (t.tag === 5 || t.tag === 6) return t;
    for (t = t.child; t !== null; ) {
      var s = va(t);
      if (s !== null) return s;
      t = t.sibling;
    }
    return null;
  }
  var vi = n.unstable_scheduleCallback, Gs = n.unstable_cancelCallback, or = n.unstable_shouldYield, on = n.unstable_requestPaint, dt = n.unstable_now, lr = n.unstable_getCurrentPriorityLevel, yi = n.unstable_ImmediatePriority, kp = n.unstable_UserBlockingPriority, ya = n.unstable_NormalPriority, B0 = n.unstable_LowPriority, wp = n.unstable_IdlePriority, ba = null, Qn = null;
  function F0(t) {
    if (Qn && typeof Qn.onCommitFiberRoot == "function") try {
      Qn.onCommitFiberRoot(ba, t, void 0, (t.current.flags & 128) === 128);
    } catch {
    }
  }
  var jn = Math.clz32 ? Math.clz32 : H0, q0 = Math.log, z0 = Math.LN2;
  function H0(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (q0(t) / z0 | 0) | 0;
  }
  var xa = 64, ka = 4194304;
  function cr(t) {
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return t & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return t;
    }
  }
  function wa(t, s) {
    var r = t.pendingLanes;
    if (r === 0) return 0;
    var c = 0, u = t.suspendedLanes, h = t.pingedLanes, _ = r & 268435455;
    if (_ !== 0) {
      var O = _ & ~u;
      O !== 0 ? c = cr(O) : (h &= _, h !== 0 && (c = cr(h)));
    } else _ = r & ~u, _ !== 0 ? c = cr(_) : h !== 0 && (c = cr(h));
    if (c === 0) return 0;
    if (s !== 0 && s !== c && (s & u) === 0 && (u = c & -c, h = s & -s, u >= h || u === 16 && (h & 4194240) !== 0)) return s;
    if ((c & 4) !== 0 && (c |= r & 16), s = t.entangledLanes, s !== 0) for (t = t.entanglements, s &= c; 0 < s; ) r = 31 - jn(s), u = 1 << r, c |= t[r], s &= ~u;
    return c;
  }
  function U0(t, s) {
    switch (t) {
      case 1:
      case 2:
      case 4:
        return s + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return s + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function W0(t, s) {
    for (var r = t.suspendedLanes, c = t.pingedLanes, u = t.expirationTimes, h = t.pendingLanes; 0 < h; ) {
      var _ = 31 - jn(h), O = 1 << _, q = u[_];
      q === -1 ? ((O & r) === 0 || (O & c) !== 0) && (u[_] = U0(O, s)) : q <= s && (t.expiredLanes |= O), h &= ~O;
    }
  }
  function Al(t) {
    return t = t.pendingLanes & -1073741825, t !== 0 ? t : t & 1073741824 ? 1073741824 : 0;
  }
  function _p() {
    var t = xa;
    return xa <<= 1, (xa & 4194240) === 0 && (xa = 64), t;
  }
  function Rl(t) {
    for (var s = [], r = 0; 31 > r; r++) s.push(t);
    return s;
  }
  function dr(t, s, r) {
    t.pendingLanes |= s, s !== 536870912 && (t.suspendedLanes = 0, t.pingedLanes = 0), t = t.eventTimes, s = 31 - jn(s), t[s] = r;
  }
  function G0(t, s) {
    var r = t.pendingLanes & ~s;
    t.pendingLanes = s, t.suspendedLanes = 0, t.pingedLanes = 0, t.expiredLanes &= s, t.mutableReadLanes &= s, t.entangledLanes &= s, s = t.entanglements;
    var c = t.eventTimes;
    for (t = t.expirationTimes; 0 < r; ) {
      var u = 31 - jn(r), h = 1 << u;
      s[u] = 0, c[u] = -1, t[u] = -1, r &= ~h;
    }
  }
  function Nl(t, s) {
    var r = t.entangledLanes |= s;
    for (t = t.entanglements; r; ) {
      var c = 31 - jn(r), u = 1 << c;
      u & s | t[c] & s && (t[c] |= s), r &= ~u;
    }
  }
  var rt = 0;
  function Sp(t) {
    return t &= -t, 1 < t ? 4 < t ? (t & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var $p, jl, Cp, Ep, Mp, Il = !1, _a = [], _s = null, Ss = null, $s = null, ur = /* @__PURE__ */ new Map(), pr = /* @__PURE__ */ new Map(), Cs = [], K0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Pp(t, s) {
    switch (t) {
      case "focusin":
      case "focusout":
        _s = null;
        break;
      case "dragenter":
      case "dragleave":
        Ss = null;
        break;
      case "mouseover":
      case "mouseout":
        $s = null;
        break;
      case "pointerover":
      case "pointerout":
        ur.delete(s.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        pr.delete(s.pointerId);
    }
  }
  function fr(t, s, r, c, u, h) {
    return t === null || t.nativeEvent !== h ? (t = { blockedOn: s, domEventName: r, eventSystemFlags: c, nativeEvent: h, targetContainers: [u] }, s !== null && (s = Er(s), s !== null && jl(s)), t) : (t.eventSystemFlags |= c, s = t.targetContainers, u !== null && s.indexOf(u) === -1 && s.push(u), t);
  }
  function Y0(t, s, r, c, u) {
    switch (s) {
      case "focusin":
        return _s = fr(_s, t, s, r, c, u), !0;
      case "dragenter":
        return Ss = fr(Ss, t, s, r, c, u), !0;
      case "mouseover":
        return $s = fr($s, t, s, r, c, u), !0;
      case "pointerover":
        var h = u.pointerId;
        return ur.set(h, fr(ur.get(h) || null, t, s, r, c, u)), !0;
      case "gotpointercapture":
        return h = u.pointerId, pr.set(h, fr(pr.get(h) || null, t, s, r, c, u)), !0;
    }
    return !1;
  }
  function Lp(t) {
    var s = Ks(t.target);
    if (s !== null) {
      var r = Yn(s);
      if (r !== null) {
        if (s = r.tag, s === 13) {
          if (s = rr(r), s !== null) {
            t.blockedOn = s, Mp(t.priority, function() {
              Cp(r);
            });
            return;
          }
        } else if (s === 3 && r.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = r.tag === 3 ? r.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Sa(t) {
    if (t.blockedOn !== null) return !1;
    for (var s = t.targetContainers; 0 < s.length; ) {
      var r = Ol(t.domEventName, t.eventSystemFlags, s[0], t.nativeEvent);
      if (r === null) {
        r = t.nativeEvent;
        var c = new r.constructor(r.type, r);
        Ue = c, r.target.dispatchEvent(c), Ue = null;
      } else return s = Er(r), s !== null && jl(s), t.blockedOn = r, !1;
      s.shift();
    }
    return !0;
  }
  function Tp(t, s, r) {
    Sa(t) && r.delete(s);
  }
  function Q0() {
    Il = !1, _s !== null && Sa(_s) && (_s = null), Ss !== null && Sa(Ss) && (Ss = null), $s !== null && Sa($s) && ($s = null), ur.forEach(Tp), pr.forEach(Tp);
  }
  function mr(t, s) {
    t.blockedOn === s && (t.blockedOn = null, Il || (Il = !0, n.unstable_scheduleCallback(n.unstable_NormalPriority, Q0)));
  }
  function hr(t) {
    function s(u) {
      return mr(u, t);
    }
    if (0 < _a.length) {
      mr(_a[0], t);
      for (var r = 1; r < _a.length; r++) {
        var c = _a[r];
        c.blockedOn === t && (c.blockedOn = null);
      }
    }
    for (_s !== null && mr(_s, t), Ss !== null && mr(Ss, t), $s !== null && mr($s, t), ur.forEach(s), pr.forEach(s), r = 0; r < Cs.length; r++) c = Cs[r], c.blockedOn === t && (c.blockedOn = null);
    for (; 0 < Cs.length && (r = Cs[0], r.blockedOn === null); ) Lp(r), r.blockedOn === null && Cs.shift();
  }
  var bi = S.ReactCurrentBatchConfig, $a = !0;
  function X0(t, s, r, c) {
    var u = rt, h = bi.transition;
    bi.transition = null;
    try {
      rt = 1, Dl(t, s, r, c);
    } finally {
      rt = u, bi.transition = h;
    }
  }
  function Z0(t, s, r, c) {
    var u = rt, h = bi.transition;
    bi.transition = null;
    try {
      rt = 4, Dl(t, s, r, c);
    } finally {
      rt = u, bi.transition = h;
    }
  }
  function Dl(t, s, r, c) {
    if ($a) {
      var u = Ol(t, s, r, c);
      if (u === null) tc(t, s, c, Ca, r), Pp(t, c);
      else if (Y0(u, t, s, r, c)) c.stopPropagation();
      else if (Pp(t, c), s & 4 && -1 < K0.indexOf(t)) {
        for (; u !== null; ) {
          var h = Er(u);
          if (h !== null && $p(h), h = Ol(t, s, r, c), h === null && tc(t, s, c, Ca, r), h === u) break;
          u = h;
        }
        u !== null && c.stopPropagation();
      } else tc(t, s, c, null, r);
    }
  }
  var Ca = null;
  function Ol(t, s, r, c) {
    if (Ca = null, t = lt(c), t = Ks(t), t !== null) if (s = Yn(t), s === null) t = null;
    else if (r = s.tag, r === 13) {
      if (t = rr(s), t !== null) return t;
      t = null;
    } else if (r === 3) {
      if (s.stateNode.current.memoizedState.isDehydrated) return s.tag === 3 ? s.stateNode.containerInfo : null;
      t = null;
    } else s !== t && (t = null);
    return Ca = t, null;
  }
  function Ap(t) {
    switch (t) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (lr()) {
          case yi:
            return 1;
          case kp:
            return 4;
          case ya:
          case B0:
            return 16;
          case wp:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Es = null, Vl = null, Ea = null;
  function Rp() {
    if (Ea) return Ea;
    var t, s = Vl, r = s.length, c, u = "value" in Es ? Es.value : Es.textContent, h = u.length;
    for (t = 0; t < r && s[t] === u[t]; t++) ;
    var _ = r - t;
    for (c = 1; c <= _ && s[r - c] === u[h - c]; c++) ;
    return Ea = u.slice(t, 1 < c ? 1 - c : void 0);
  }
  function Ma(t) {
    var s = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && s === 13 && (t = 13)) : t = s, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Pa() {
    return !0;
  }
  function Np() {
    return !1;
  }
  function gn(t) {
    function s(r, c, u, h, _) {
      this._reactName = r, this._targetInst = u, this.type = c, this.nativeEvent = h, this.target = _, this.currentTarget = null;
      for (var O in t) t.hasOwnProperty(O) && (r = t[O], this[O] = r ? r(h) : h[O]);
      return this.isDefaultPrevented = (h.defaultPrevented != null ? h.defaultPrevented : h.returnValue === !1) ? Pa : Np, this.isPropagationStopped = Np, this;
    }
    return ee(s.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var r = this.nativeEvent;
      r && (r.preventDefault ? r.preventDefault() : typeof r.returnValue != "unknown" && (r.returnValue = !1), this.isDefaultPrevented = Pa);
    }, stopPropagation: function() {
      var r = this.nativeEvent;
      r && (r.stopPropagation ? r.stopPropagation() : typeof r.cancelBubble != "unknown" && (r.cancelBubble = !0), this.isPropagationStopped = Pa);
    }, persist: function() {
    }, isPersistent: Pa }), s;
  }
  var xi = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(t) {
    return t.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Bl = gn(xi), gr = ee({}, xi, { view: 0, detail: 0 }), J0 = gn(gr), Fl, ql, vr, La = ee({}, gr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Hl, button: 0, buttons: 0, relatedTarget: function(t) {
    return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
  }, movementX: function(t) {
    return "movementX" in t ? t.movementX : (t !== vr && (vr && t.type === "mousemove" ? (Fl = t.screenX - vr.screenX, ql = t.screenY - vr.screenY) : ql = Fl = 0, vr = t), Fl);
  }, movementY: function(t) {
    return "movementY" in t ? t.movementY : ql;
  } }), jp = gn(La), e1 = ee({}, La, { dataTransfer: 0 }), t1 = gn(e1), n1 = ee({}, gr, { relatedTarget: 0 }), zl = gn(n1), s1 = ee({}, xi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), i1 = gn(s1), r1 = ee({}, xi, { clipboardData: function(t) {
    return "clipboardData" in t ? t.clipboardData : window.clipboardData;
  } }), a1 = gn(r1), o1 = ee({}, xi, { data: 0 }), Ip = gn(o1), l1 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, c1 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, d1 = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function u1(t) {
    var s = this.nativeEvent;
    return s.getModifierState ? s.getModifierState(t) : (t = d1[t]) ? !!s[t] : !1;
  }
  function Hl() {
    return u1;
  }
  var p1 = ee({}, gr, { key: function(t) {
    if (t.key) {
      var s = l1[t.key] || t.key;
      if (s !== "Unidentified") return s;
    }
    return t.type === "keypress" ? (t = Ma(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? c1[t.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Hl, charCode: function(t) {
    return t.type === "keypress" ? Ma(t) : 0;
  }, keyCode: function(t) {
    return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
  }, which: function(t) {
    return t.type === "keypress" ? Ma(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
  } }), f1 = gn(p1), m1 = ee({}, La, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Dp = gn(m1), h1 = ee({}, gr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Hl }), g1 = gn(h1), v1 = ee({}, xi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), y1 = gn(v1), b1 = ee({}, La, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), x1 = gn(b1), k1 = [9, 13, 27, 32], Ul = f && "CompositionEvent" in window, yr = null;
  f && "documentMode" in document && (yr = document.documentMode);
  var w1 = f && "TextEvent" in window && !yr, Op = f && (!Ul || yr && 8 < yr && 11 >= yr), Vp = " ", Bp = !1;
  function Fp(t, s) {
    switch (t) {
      case "keyup":
        return k1.indexOf(s.keyCode) !== -1;
      case "keydown":
        return s.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function qp(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var ki = !1;
  function _1(t, s) {
    switch (t) {
      case "compositionend":
        return qp(s);
      case "keypress":
        return s.which !== 32 ? null : (Bp = !0, Vp);
      case "textInput":
        return t = s.data, t === Vp && Bp ? null : t;
      default:
        return null;
    }
  }
  function S1(t, s) {
    if (ki) return t === "compositionend" || !Ul && Fp(t, s) ? (t = Rp(), Ea = Vl = Es = null, ki = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(s.ctrlKey || s.altKey || s.metaKey) || s.ctrlKey && s.altKey) {
          if (s.char && 1 < s.char.length) return s.char;
          if (s.which) return String.fromCharCode(s.which);
        }
        return null;
      case "compositionend":
        return Op && s.locale !== "ko" ? null : s.data;
      default:
        return null;
    }
  }
  var $1 = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function zp(t) {
    var s = t && t.nodeName && t.nodeName.toLowerCase();
    return s === "input" ? !!$1[t.type] : s === "textarea";
  }
  function Hp(t, s, r, c) {
    St(c), s = ja(s, "onChange"), 0 < s.length && (r = new Bl("onChange", "change", null, r, c), t.push({ event: r, listeners: s }));
  }
  var br = null, xr = null;
  function C1(t) {
    cf(t, 0);
  }
  function Ta(t) {
    var s = Ci(t);
    if (ne(s)) return t;
  }
  function E1(t, s) {
    if (t === "change") return s;
  }
  var Up = !1;
  if (f) {
    var Wl;
    if (f) {
      var Gl = "oninput" in document;
      if (!Gl) {
        var Wp = document.createElement("div");
        Wp.setAttribute("oninput", "return;"), Gl = typeof Wp.oninput == "function";
      }
      Wl = Gl;
    } else Wl = !1;
    Up = Wl && (!document.documentMode || 9 < document.documentMode);
  }
  function Gp() {
    br && (br.detachEvent("onpropertychange", Kp), xr = br = null);
  }
  function Kp(t) {
    if (t.propertyName === "value" && Ta(xr)) {
      var s = [];
      Hp(s, xr, t, lt(t)), ws(C1, s);
    }
  }
  function M1(t, s, r) {
    t === "focusin" ? (Gp(), br = s, xr = r, br.attachEvent("onpropertychange", Kp)) : t === "focusout" && Gp();
  }
  function P1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown") return Ta(xr);
  }
  function L1(t, s) {
    if (t === "click") return Ta(s);
  }
  function T1(t, s) {
    if (t === "input" || t === "change") return Ta(s);
  }
  function A1(t, s) {
    return t === s && (t !== 0 || 1 / t === 1 / s) || t !== t && s !== s;
  }
  var In = typeof Object.is == "function" ? Object.is : A1;
  function kr(t, s) {
    if (In(t, s)) return !0;
    if (typeof t != "object" || t === null || typeof s != "object" || s === null) return !1;
    var r = Object.keys(t), c = Object.keys(s);
    if (r.length !== c.length) return !1;
    for (c = 0; c < r.length; c++) {
      var u = r[c];
      if (!m.call(s, u) || !In(t[u], s[u])) return !1;
    }
    return !0;
  }
  function Yp(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Qp(t, s) {
    var r = Yp(t);
    t = 0;
    for (var c; r; ) {
      if (r.nodeType === 3) {
        if (c = t + r.textContent.length, t <= s && c >= s) return { node: r, offset: s - t };
        t = c;
      }
      e: {
        for (; r; ) {
          if (r.nextSibling) {
            r = r.nextSibling;
            break e;
          }
          r = r.parentNode;
        }
        r = void 0;
      }
      r = Yp(r);
    }
  }
  function Xp(t, s) {
    return t && s ? t === s ? !0 : t && t.nodeType === 3 ? !1 : s && s.nodeType === 3 ? Xp(t, s.parentNode) : "contains" in t ? t.contains(s) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(s) & 16) : !1 : !1;
  }
  function Zp() {
    for (var t = window, s = me(); s instanceof t.HTMLIFrameElement; ) {
      try {
        var r = typeof s.contentWindow.location.href == "string";
      } catch {
        r = !1;
      }
      if (r) t = s.contentWindow;
      else break;
      s = me(t.document);
    }
    return s;
  }
  function Kl(t) {
    var s = t && t.nodeName && t.nodeName.toLowerCase();
    return s && (s === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || s === "textarea" || t.contentEditable === "true");
  }
  function R1(t) {
    var s = Zp(), r = t.focusedElem, c = t.selectionRange;
    if (s !== r && r && r.ownerDocument && Xp(r.ownerDocument.documentElement, r)) {
      if (c !== null && Kl(r)) {
        if (s = c.start, t = c.end, t === void 0 && (t = s), "selectionStart" in r) r.selectionStart = s, r.selectionEnd = Math.min(t, r.value.length);
        else if (t = (s = r.ownerDocument || document) && s.defaultView || window, t.getSelection) {
          t = t.getSelection();
          var u = r.textContent.length, h = Math.min(c.start, u);
          c = c.end === void 0 ? h : Math.min(c.end, u), !t.extend && h > c && (u = c, c = h, h = u), u = Qp(r, h);
          var _ = Qp(
            r,
            c
          );
          u && _ && (t.rangeCount !== 1 || t.anchorNode !== u.node || t.anchorOffset !== u.offset || t.focusNode !== _.node || t.focusOffset !== _.offset) && (s = s.createRange(), s.setStart(u.node, u.offset), t.removeAllRanges(), h > c ? (t.addRange(s), t.extend(_.node, _.offset)) : (s.setEnd(_.node, _.offset), t.addRange(s)));
        }
      }
      for (s = [], t = r; t = t.parentNode; ) t.nodeType === 1 && s.push({ element: t, left: t.scrollLeft, top: t.scrollTop });
      for (typeof r.focus == "function" && r.focus(), r = 0; r < s.length; r++) t = s[r], t.element.scrollLeft = t.left, t.element.scrollTop = t.top;
    }
  }
  var N1 = f && "documentMode" in document && 11 >= document.documentMode, wi = null, Yl = null, wr = null, Ql = !1;
  function Jp(t, s, r) {
    var c = r.window === r ? r.document : r.nodeType === 9 ? r : r.ownerDocument;
    Ql || wi == null || wi !== me(c) || (c = wi, "selectionStart" in c && Kl(c) ? c = { start: c.selectionStart, end: c.selectionEnd } : (c = (c.ownerDocument && c.ownerDocument.defaultView || window).getSelection(), c = { anchorNode: c.anchorNode, anchorOffset: c.anchorOffset, focusNode: c.focusNode, focusOffset: c.focusOffset }), wr && kr(wr, c) || (wr = c, c = ja(Yl, "onSelect"), 0 < c.length && (s = new Bl("onSelect", "select", null, s, r), t.push({ event: s, listeners: c }), s.target = wi)));
  }
  function Aa(t, s) {
    var r = {};
    return r[t.toLowerCase()] = s.toLowerCase(), r["Webkit" + t] = "webkit" + s, r["Moz" + t] = "moz" + s, r;
  }
  var _i = { animationend: Aa("Animation", "AnimationEnd"), animationiteration: Aa("Animation", "AnimationIteration"), animationstart: Aa("Animation", "AnimationStart"), transitionend: Aa("Transition", "TransitionEnd") }, Xl = {}, ef = {};
  f && (ef = document.createElement("div").style, "AnimationEvent" in window || (delete _i.animationend.animation, delete _i.animationiteration.animation, delete _i.animationstart.animation), "TransitionEvent" in window || delete _i.transitionend.transition);
  function Ra(t) {
    if (Xl[t]) return Xl[t];
    if (!_i[t]) return t;
    var s = _i[t], r;
    for (r in s) if (s.hasOwnProperty(r) && r in ef) return Xl[t] = s[r];
    return t;
  }
  var tf = Ra("animationend"), nf = Ra("animationiteration"), sf = Ra("animationstart"), rf = Ra("transitionend"), af = /* @__PURE__ */ new Map(), of = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Ms(t, s) {
    af.set(t, s), o(s, [t]);
  }
  for (var Zl = 0; Zl < of.length; Zl++) {
    var Jl = of[Zl], j1 = Jl.toLowerCase(), I1 = Jl[0].toUpperCase() + Jl.slice(1);
    Ms(j1, "on" + I1);
  }
  Ms(tf, "onAnimationEnd"), Ms(nf, "onAnimationIteration"), Ms(sf, "onAnimationStart"), Ms("dblclick", "onDoubleClick"), Ms("focusin", "onFocus"), Ms("focusout", "onBlur"), Ms(rf, "onTransitionEnd"), d("onMouseEnter", ["mouseout", "mouseover"]), d("onMouseLeave", ["mouseout", "mouseover"]), d("onPointerEnter", ["pointerout", "pointerover"]), d("onPointerLeave", ["pointerout", "pointerover"]), o("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), o("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), o("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), o("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), o("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), o("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var _r = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), D1 = new Set("cancel close invalid load scroll toggle".split(" ").concat(_r));
  function lf(t, s, r) {
    var c = t.type || "unknown-event";
    t.currentTarget = r, rs(c, s, void 0, t), t.currentTarget = null;
  }
  function cf(t, s) {
    s = (s & 4) !== 0;
    for (var r = 0; r < t.length; r++) {
      var c = t[r], u = c.event;
      c = c.listeners;
      e: {
        var h = void 0;
        if (s) for (var _ = c.length - 1; 0 <= _; _--) {
          var O = c[_], q = O.instance, Q = O.currentTarget;
          if (O = O.listener, q !== h && u.isPropagationStopped()) break e;
          lf(u, O, Q), h = q;
        }
        else for (_ = 0; _ < c.length; _++) {
          if (O = c[_], q = O.instance, Q = O.currentTarget, O = O.listener, q !== h && u.isPropagationStopped()) break e;
          lf(u, O, Q), h = q;
        }
      }
    }
    if (ct) throw t = Sn, ct = !1, Sn = null, t;
  }
  function ht(t, s) {
    var r = s[oc];
    r === void 0 && (r = s[oc] = /* @__PURE__ */ new Set());
    var c = t + "__bubble";
    r.has(c) || (df(s, t, 2, !1), r.add(c));
  }
  function ec(t, s, r) {
    var c = 0;
    s && (c |= 4), df(r, t, c, s);
  }
  var Na = "_reactListening" + Math.random().toString(36).slice(2);
  function Sr(t) {
    if (!t[Na]) {
      t[Na] = !0, a.forEach(function(r) {
        r !== "selectionchange" && (D1.has(r) || ec(r, !1, t), ec(r, !0, t));
      });
      var s = t.nodeType === 9 ? t : t.ownerDocument;
      s === null || s[Na] || (s[Na] = !0, ec("selectionchange", !1, s));
    }
  }
  function df(t, s, r, c) {
    switch (Ap(s)) {
      case 1:
        var u = X0;
        break;
      case 4:
        u = Z0;
        break;
      default:
        u = Dl;
    }
    r = u.bind(null, s, r, t), u = void 0, !at || s !== "touchstart" && s !== "touchmove" && s !== "wheel" || (u = !0), c ? u !== void 0 ? t.addEventListener(s, r, { capture: !0, passive: u }) : t.addEventListener(s, r, !0) : u !== void 0 ? t.addEventListener(s, r, { passive: u }) : t.addEventListener(s, r, !1);
  }
  function tc(t, s, r, c, u) {
    var h = c;
    if ((s & 1) === 0 && (s & 2) === 0 && c !== null) e: for (; ; ) {
      if (c === null) return;
      var _ = c.tag;
      if (_ === 3 || _ === 4) {
        var O = c.stateNode.containerInfo;
        if (O === u || O.nodeType === 8 && O.parentNode === u) break;
        if (_ === 4) for (_ = c.return; _ !== null; ) {
          var q = _.tag;
          if ((q === 3 || q === 4) && (q = _.stateNode.containerInfo, q === u || q.nodeType === 8 && q.parentNode === u)) return;
          _ = _.return;
        }
        for (; O !== null; ) {
          if (_ = Ks(O), _ === null) return;
          if (q = _.tag, q === 5 || q === 6) {
            c = h = _;
            continue e;
          }
          O = O.parentNode;
        }
      }
      c = c.return;
    }
    ws(function() {
      var Q = h, ue = lt(r), fe = [];
      e: {
        var de = af.get(t);
        if (de !== void 0) {
          var _e = Bl, Ee = t;
          switch (t) {
            case "keypress":
              if (Ma(r) === 0) break e;
            case "keydown":
            case "keyup":
              _e = f1;
              break;
            case "focusin":
              Ee = "focus", _e = zl;
              break;
            case "focusout":
              Ee = "blur", _e = zl;
              break;
            case "beforeblur":
            case "afterblur":
              _e = zl;
              break;
            case "click":
              if (r.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              _e = jp;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              _e = t1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              _e = g1;
              break;
            case tf:
            case nf:
            case sf:
              _e = i1;
              break;
            case rf:
              _e = y1;
              break;
            case "scroll":
              _e = J0;
              break;
            case "wheel":
              _e = x1;
              break;
            case "copy":
            case "cut":
            case "paste":
              _e = a1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              _e = Dp;
          }
          var Le = (s & 4) !== 0, Ct = !Le && t === "scroll", K = Le ? de !== null ? de + "Capture" : null : de;
          Le = [];
          for (var W = Q, Y; W !== null; ) {
            Y = W;
            var he = Y.stateNode;
            if (Y.tag === 5 && he !== null && (Y = he, K !== null && (he = _n(W, K), he != null && Le.push($r(W, he, Y)))), Ct) break;
            W = W.return;
          }
          0 < Le.length && (de = new _e(de, Ee, null, r, ue), fe.push({ event: de, listeners: Le }));
        }
      }
      if ((s & 7) === 0) {
        e: {
          if (de = t === "mouseover" || t === "pointerover", _e = t === "mouseout" || t === "pointerout", de && r !== Ue && (Ee = r.relatedTarget || r.fromElement) && (Ks(Ee) || Ee[as])) break e;
          if ((_e || de) && (de = ue.window === ue ? ue : (de = ue.ownerDocument) ? de.defaultView || de.parentWindow : window, _e ? (Ee = r.relatedTarget || r.toElement, _e = Q, Ee = Ee ? Ks(Ee) : null, Ee !== null && (Ct = Yn(Ee), Ee !== Ct || Ee.tag !== 5 && Ee.tag !== 6) && (Ee = null)) : (_e = null, Ee = Q), _e !== Ee)) {
            if (Le = jp, he = "onMouseLeave", K = "onMouseEnter", W = "mouse", (t === "pointerout" || t === "pointerover") && (Le = Dp, he = "onPointerLeave", K = "onPointerEnter", W = "pointer"), Ct = _e == null ? de : Ci(_e), Y = Ee == null ? de : Ci(Ee), de = new Le(he, W + "leave", _e, r, ue), de.target = Ct, de.relatedTarget = Y, he = null, Ks(ue) === Q && (Le = new Le(K, W + "enter", Ee, r, ue), Le.target = Y, Le.relatedTarget = Ct, he = Le), Ct = he, _e && Ee) t: {
              for (Le = _e, K = Ee, W = 0, Y = Le; Y; Y = Si(Y)) W++;
              for (Y = 0, he = K; he; he = Si(he)) Y++;
              for (; 0 < W - Y; ) Le = Si(Le), W--;
              for (; 0 < Y - W; ) K = Si(K), Y--;
              for (; W--; ) {
                if (Le === K || K !== null && Le === K.alternate) break t;
                Le = Si(Le), K = Si(K);
              }
              Le = null;
            }
            else Le = null;
            _e !== null && uf(fe, de, _e, Le, !1), Ee !== null && Ct !== null && uf(fe, Ct, Ee, Le, !0);
          }
        }
        e: {
          if (de = Q ? Ci(Q) : window, _e = de.nodeName && de.nodeName.toLowerCase(), _e === "select" || _e === "input" && de.type === "file") var Te = E1;
          else if (zp(de)) if (Up) Te = T1;
          else {
            Te = P1;
            var Oe = M1;
          }
          else (_e = de.nodeName) && _e.toLowerCase() === "input" && (de.type === "checkbox" || de.type === "radio") && (Te = L1);
          if (Te && (Te = Te(t, Q))) {
            Hp(fe, Te, r, ue);
            break e;
          }
          Oe && Oe(t, de, Q), t === "focusout" && (Oe = de._wrapperState) && Oe.controlled && de.type === "number" && De(de, "number", de.value);
        }
        switch (Oe = Q ? Ci(Q) : window, t) {
          case "focusin":
            (zp(Oe) || Oe.contentEditable === "true") && (wi = Oe, Yl = Q, wr = null);
            break;
          case "focusout":
            wr = Yl = wi = null;
            break;
          case "mousedown":
            Ql = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ql = !1, Jp(fe, r, ue);
            break;
          case "selectionchange":
            if (N1) break;
          case "keydown":
          case "keyup":
            Jp(fe, r, ue);
        }
        var Ve;
        if (Ul) e: {
          switch (t) {
            case "compositionstart":
              var ze = "onCompositionStart";
              break e;
            case "compositionend":
              ze = "onCompositionEnd";
              break e;
            case "compositionupdate":
              ze = "onCompositionUpdate";
              break e;
          }
          ze = void 0;
        }
        else ki ? Fp(t, r) && (ze = "onCompositionEnd") : t === "keydown" && r.keyCode === 229 && (ze = "onCompositionStart");
        ze && (Op && r.locale !== "ko" && (ki || ze !== "onCompositionStart" ? ze === "onCompositionEnd" && ki && (Ve = Rp()) : (Es = ue, Vl = "value" in Es ? Es.value : Es.textContent, ki = !0)), Oe = ja(Q, ze), 0 < Oe.length && (ze = new Ip(ze, t, null, r, ue), fe.push({ event: ze, listeners: Oe }), Ve ? ze.data = Ve : (Ve = qp(r), Ve !== null && (ze.data = Ve)))), (Ve = w1 ? _1(t, r) : S1(t, r)) && (Q = ja(Q, "onBeforeInput"), 0 < Q.length && (ue = new Ip("onBeforeInput", "beforeinput", null, r, ue), fe.push({ event: ue, listeners: Q }), ue.data = Ve));
      }
      cf(fe, s);
    });
  }
  function $r(t, s, r) {
    return { instance: t, listener: s, currentTarget: r };
  }
  function ja(t, s) {
    for (var r = s + "Capture", c = []; t !== null; ) {
      var u = t, h = u.stateNode;
      u.tag === 5 && h !== null && (u = h, h = _n(t, r), h != null && c.unshift($r(t, h, u)), h = _n(t, s), h != null && c.push($r(t, h, u))), t = t.return;
    }
    return c;
  }
  function Si(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5);
    return t || null;
  }
  function uf(t, s, r, c, u) {
    for (var h = s._reactName, _ = []; r !== null && r !== c; ) {
      var O = r, q = O.alternate, Q = O.stateNode;
      if (q !== null && q === c) break;
      O.tag === 5 && Q !== null && (O = Q, u ? (q = _n(r, h), q != null && _.unshift($r(r, q, O))) : u || (q = _n(r, h), q != null && _.push($r(r, q, O)))), r = r.return;
    }
    _.length !== 0 && t.push({ event: s, listeners: _ });
  }
  var O1 = /\r\n?/g, V1 = /\u0000|\uFFFD/g;
  function pf(t) {
    return (typeof t == "string" ? t : "" + t).replace(O1, `
`).replace(V1, "");
  }
  function Ia(t, s, r) {
    if (s = pf(s), pf(t) !== s && r) throw Error(i(425));
  }
  function Da() {
  }
  var nc = null, sc = null;
  function ic(t, s) {
    return t === "textarea" || t === "noscript" || typeof s.children == "string" || typeof s.children == "number" || typeof s.dangerouslySetInnerHTML == "object" && s.dangerouslySetInnerHTML !== null && s.dangerouslySetInnerHTML.__html != null;
  }
  var rc = typeof setTimeout == "function" ? setTimeout : void 0, B1 = typeof clearTimeout == "function" ? clearTimeout : void 0, ff = typeof Promise == "function" ? Promise : void 0, F1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof ff < "u" ? function(t) {
    return ff.resolve(null).then(t).catch(q1);
  } : rc;
  function q1(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function ac(t, s) {
    var r = s, c = 0;
    do {
      var u = r.nextSibling;
      if (t.removeChild(r), u && u.nodeType === 8) if (r = u.data, r === "/$") {
        if (c === 0) {
          t.removeChild(u), hr(s);
          return;
        }
        c--;
      } else r !== "$" && r !== "$?" && r !== "$!" || c++;
      r = u;
    } while (r);
    hr(s);
  }
  function Ps(t) {
    for (; t != null; t = t.nextSibling) {
      var s = t.nodeType;
      if (s === 1 || s === 3) break;
      if (s === 8) {
        if (s = t.data, s === "$" || s === "$!" || s === "$?") break;
        if (s === "/$") return null;
      }
    }
    return t;
  }
  function mf(t) {
    t = t.previousSibling;
    for (var s = 0; t; ) {
      if (t.nodeType === 8) {
        var r = t.data;
        if (r === "$" || r === "$!" || r === "$?") {
          if (s === 0) return t;
          s--;
        } else r === "/$" && s++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  var $i = Math.random().toString(36).slice(2), Xn = "__reactFiber$" + $i, Cr = "__reactProps$" + $i, as = "__reactContainer$" + $i, oc = "__reactEvents$" + $i, z1 = "__reactListeners$" + $i, H1 = "__reactHandles$" + $i;
  function Ks(t) {
    var s = t[Xn];
    if (s) return s;
    for (var r = t.parentNode; r; ) {
      if (s = r[as] || r[Xn]) {
        if (r = s.alternate, s.child !== null || r !== null && r.child !== null) for (t = mf(t); t !== null; ) {
          if (r = t[Xn]) return r;
          t = mf(t);
        }
        return s;
      }
      t = r, r = t.parentNode;
    }
    return null;
  }
  function Er(t) {
    return t = t[Xn] || t[as], !t || t.tag !== 5 && t.tag !== 6 && t.tag !== 13 && t.tag !== 3 ? null : t;
  }
  function Ci(t) {
    if (t.tag === 5 || t.tag === 6) return t.stateNode;
    throw Error(i(33));
  }
  function Oa(t) {
    return t[Cr] || null;
  }
  var lc = [], Ei = -1;
  function Ls(t) {
    return { current: t };
  }
  function gt(t) {
    0 > Ei || (t.current = lc[Ei], lc[Ei] = null, Ei--);
  }
  function pt(t, s) {
    Ei++, lc[Ei] = t.current, t.current = s;
  }
  var Ts = {}, Gt = Ls(Ts), ln = Ls(!1), Ys = Ts;
  function Mi(t, s) {
    var r = t.type.contextTypes;
    if (!r) return Ts;
    var c = t.stateNode;
    if (c && c.__reactInternalMemoizedUnmaskedChildContext === s) return c.__reactInternalMemoizedMaskedChildContext;
    var u = {}, h;
    for (h in r) u[h] = s[h];
    return c && (t = t.stateNode, t.__reactInternalMemoizedUnmaskedChildContext = s, t.__reactInternalMemoizedMaskedChildContext = u), u;
  }
  function cn(t) {
    return t = t.childContextTypes, t != null;
  }
  function Va() {
    gt(ln), gt(Gt);
  }
  function hf(t, s, r) {
    if (Gt.current !== Ts) throw Error(i(168));
    pt(Gt, s), pt(ln, r);
  }
  function gf(t, s, r) {
    var c = t.stateNode;
    if (s = s.childContextTypes, typeof c.getChildContext != "function") return r;
    c = c.getChildContext();
    for (var u in c) if (!(u in s)) throw Error(i(108, B(t) || "Unknown", u));
    return ee({}, r, c);
  }
  function Ba(t) {
    return t = (t = t.stateNode) && t.__reactInternalMemoizedMergedChildContext || Ts, Ys = Gt.current, pt(Gt, t), pt(ln, ln.current), !0;
  }
  function vf(t, s, r) {
    var c = t.stateNode;
    if (!c) throw Error(i(169));
    r ? (t = gf(t, s, Ys), c.__reactInternalMemoizedMergedChildContext = t, gt(ln), gt(Gt), pt(Gt, t)) : gt(ln), pt(ln, r);
  }
  var os = null, Fa = !1, cc = !1;
  function yf(t) {
    os === null ? os = [t] : os.push(t);
  }
  function U1(t) {
    Fa = !0, yf(t);
  }
  function As() {
    if (!cc && os !== null) {
      cc = !0;
      var t = 0, s = rt;
      try {
        var r = os;
        for (rt = 1; t < r.length; t++) {
          var c = r[t];
          do
            c = c(!0);
          while (c !== null);
        }
        os = null, Fa = !1;
      } catch (u) {
        throw os !== null && (os = os.slice(t + 1)), vi(yi, As), u;
      } finally {
        rt = s, cc = !1;
      }
    }
    return null;
  }
  var Pi = [], Li = 0, qa = null, za = 0, $n = [], Cn = 0, Qs = null, ls = 1, cs = "";
  function Xs(t, s) {
    Pi[Li++] = za, Pi[Li++] = qa, qa = t, za = s;
  }
  function bf(t, s, r) {
    $n[Cn++] = ls, $n[Cn++] = cs, $n[Cn++] = Qs, Qs = t;
    var c = ls;
    t = cs;
    var u = 32 - jn(c) - 1;
    c &= ~(1 << u), r += 1;
    var h = 32 - jn(s) + u;
    if (30 < h) {
      var _ = u - u % 5;
      h = (c & (1 << _) - 1).toString(32), c >>= _, u -= _, ls = 1 << 32 - jn(s) + u | r << u | c, cs = h + t;
    } else ls = 1 << h | r << u | c, cs = t;
  }
  function dc(t) {
    t.return !== null && (Xs(t, 1), bf(t, 1, 0));
  }
  function uc(t) {
    for (; t === qa; ) qa = Pi[--Li], Pi[Li] = null, za = Pi[--Li], Pi[Li] = null;
    for (; t === Qs; ) Qs = $n[--Cn], $n[Cn] = null, cs = $n[--Cn], $n[Cn] = null, ls = $n[--Cn], $n[Cn] = null;
  }
  var vn = null, yn = null, yt = !1, Dn = null;
  function xf(t, s) {
    var r = Ln(5, null, null, 0);
    r.elementType = "DELETED", r.stateNode = s, r.return = t, s = t.deletions, s === null ? (t.deletions = [r], t.flags |= 16) : s.push(r);
  }
  function kf(t, s) {
    switch (t.tag) {
      case 5:
        var r = t.type;
        return s = s.nodeType !== 1 || r.toLowerCase() !== s.nodeName.toLowerCase() ? null : s, s !== null ? (t.stateNode = s, vn = t, yn = Ps(s.firstChild), !0) : !1;
      case 6:
        return s = t.pendingProps === "" || s.nodeType !== 3 ? null : s, s !== null ? (t.stateNode = s, vn = t, yn = null, !0) : !1;
      case 13:
        return s = s.nodeType !== 8 ? null : s, s !== null ? (r = Qs !== null ? { id: ls, overflow: cs } : null, t.memoizedState = { dehydrated: s, treeContext: r, retryLane: 1073741824 }, r = Ln(18, null, null, 0), r.stateNode = s, r.return = t, t.child = r, vn = t, yn = null, !0) : !1;
      default:
        return !1;
    }
  }
  function pc(t) {
    return (t.mode & 1) !== 0 && (t.flags & 128) === 0;
  }
  function fc(t) {
    if (yt) {
      var s = yn;
      if (s) {
        var r = s;
        if (!kf(t, s)) {
          if (pc(t)) throw Error(i(418));
          s = Ps(r.nextSibling);
          var c = vn;
          s && kf(t, s) ? xf(c, r) : (t.flags = t.flags & -4097 | 2, yt = !1, vn = t);
        }
      } else {
        if (pc(t)) throw Error(i(418));
        t.flags = t.flags & -4097 | 2, yt = !1, vn = t;
      }
    }
  }
  function wf(t) {
    for (t = t.return; t !== null && t.tag !== 5 && t.tag !== 3 && t.tag !== 13; ) t = t.return;
    vn = t;
  }
  function Ha(t) {
    if (t !== vn) return !1;
    if (!yt) return wf(t), yt = !0, !1;
    var s;
    if ((s = t.tag !== 3) && !(s = t.tag !== 5) && (s = t.type, s = s !== "head" && s !== "body" && !ic(t.type, t.memoizedProps)), s && (s = yn)) {
      if (pc(t)) throw _f(), Error(i(418));
      for (; s; ) xf(t, s), s = Ps(s.nextSibling);
    }
    if (wf(t), t.tag === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(i(317));
      e: {
        for (t = t.nextSibling, s = 0; t; ) {
          if (t.nodeType === 8) {
            var r = t.data;
            if (r === "/$") {
              if (s === 0) {
                yn = Ps(t.nextSibling);
                break e;
              }
              s--;
            } else r !== "$" && r !== "$!" && r !== "$?" || s++;
          }
          t = t.nextSibling;
        }
        yn = null;
      }
    } else yn = vn ? Ps(t.stateNode.nextSibling) : null;
    return !0;
  }
  function _f() {
    for (var t = yn; t; ) t = Ps(t.nextSibling);
  }
  function Ti() {
    yn = vn = null, yt = !1;
  }
  function mc(t) {
    Dn === null ? Dn = [t] : Dn.push(t);
  }
  var W1 = S.ReactCurrentBatchConfig;
  function Mr(t, s, r) {
    if (t = r.ref, t !== null && typeof t != "function" && typeof t != "object") {
      if (r._owner) {
        if (r = r._owner, r) {
          if (r.tag !== 1) throw Error(i(309));
          var c = r.stateNode;
        }
        if (!c) throw Error(i(147, t));
        var u = c, h = "" + t;
        return s !== null && s.ref !== null && typeof s.ref == "function" && s.ref._stringRef === h ? s.ref : (s = function(_) {
          var O = u.refs;
          _ === null ? delete O[h] : O[h] = _;
        }, s._stringRef = h, s);
      }
      if (typeof t != "string") throw Error(i(284));
      if (!r._owner) throw Error(i(290, t));
    }
    return t;
  }
  function Ua(t, s) {
    throw t = Object.prototype.toString.call(s), Error(i(31, t === "[object Object]" ? "object with keys {" + Object.keys(s).join(", ") + "}" : t));
  }
  function Sf(t) {
    var s = t._init;
    return s(t._payload);
  }
  function $f(t) {
    function s(K, W) {
      if (t) {
        var Y = K.deletions;
        Y === null ? (K.deletions = [W], K.flags |= 16) : Y.push(W);
      }
    }
    function r(K, W) {
      if (!t) return null;
      for (; W !== null; ) s(K, W), W = W.sibling;
      return null;
    }
    function c(K, W) {
      for (K = /* @__PURE__ */ new Map(); W !== null; ) W.key !== null ? K.set(W.key, W) : K.set(W.index, W), W = W.sibling;
      return K;
    }
    function u(K, W) {
      return K = Bs(K, W), K.index = 0, K.sibling = null, K;
    }
    function h(K, W, Y) {
      return K.index = Y, t ? (Y = K.alternate, Y !== null ? (Y = Y.index, Y < W ? (K.flags |= 2, W) : Y) : (K.flags |= 2, W)) : (K.flags |= 1048576, W);
    }
    function _(K) {
      return t && K.alternate === null && (K.flags |= 2), K;
    }
    function O(K, W, Y, he) {
      return W === null || W.tag !== 6 ? (W = rd(Y, K.mode, he), W.return = K, W) : (W = u(W, Y), W.return = K, W);
    }
    function q(K, W, Y, he) {
      var Te = Y.type;
      return Te === C ? ue(K, W, Y.props.children, he, Y.key) : W !== null && (W.elementType === Te || typeof Te == "object" && Te !== null && Te.$$typeof === te && Sf(Te) === W.type) ? (he = u(W, Y.props), he.ref = Mr(K, W, Y), he.return = K, he) : (he = go(Y.type, Y.key, Y.props, null, K.mode, he), he.ref = Mr(K, W, Y), he.return = K, he);
    }
    function Q(K, W, Y, he) {
      return W === null || W.tag !== 4 || W.stateNode.containerInfo !== Y.containerInfo || W.stateNode.implementation !== Y.implementation ? (W = ad(Y, K.mode, he), W.return = K, W) : (W = u(W, Y.children || []), W.return = K, W);
    }
    function ue(K, W, Y, he, Te) {
      return W === null || W.tag !== 7 ? (W = ri(Y, K.mode, he, Te), W.return = K, W) : (W = u(W, Y), W.return = K, W);
    }
    function fe(K, W, Y) {
      if (typeof W == "string" && W !== "" || typeof W == "number") return W = rd("" + W, K.mode, Y), W.return = K, W;
      if (typeof W == "object" && W !== null) {
        switch (W.$$typeof) {
          case L:
            return Y = go(W.type, W.key, W.props, null, K.mode, Y), Y.ref = Mr(K, null, W), Y.return = K, Y;
          case R:
            return W = ad(W, K.mode, Y), W.return = K, W;
          case te:
            var he = W._init;
            return fe(K, he(W._payload), Y);
        }
        if (Ae(W) || re(W)) return W = ri(W, K.mode, Y, null), W.return = K, W;
        Ua(K, W);
      }
      return null;
    }
    function de(K, W, Y, he) {
      var Te = W !== null ? W.key : null;
      if (typeof Y == "string" && Y !== "" || typeof Y == "number") return Te !== null ? null : O(K, W, "" + Y, he);
      if (typeof Y == "object" && Y !== null) {
        switch (Y.$$typeof) {
          case L:
            return Y.key === Te ? q(K, W, Y, he) : null;
          case R:
            return Y.key === Te ? Q(K, W, Y, he) : null;
          case te:
            return Te = Y._init, de(
              K,
              W,
              Te(Y._payload),
              he
            );
        }
        if (Ae(Y) || re(Y)) return Te !== null ? null : ue(K, W, Y, he, null);
        Ua(K, Y);
      }
      return null;
    }
    function _e(K, W, Y, he, Te) {
      if (typeof he == "string" && he !== "" || typeof he == "number") return K = K.get(Y) || null, O(W, K, "" + he, Te);
      if (typeof he == "object" && he !== null) {
        switch (he.$$typeof) {
          case L:
            return K = K.get(he.key === null ? Y : he.key) || null, q(W, K, he, Te);
          case R:
            return K = K.get(he.key === null ? Y : he.key) || null, Q(W, K, he, Te);
          case te:
            var Oe = he._init;
            return _e(K, W, Y, Oe(he._payload), Te);
        }
        if (Ae(he) || re(he)) return K = K.get(Y) || null, ue(W, K, he, Te, null);
        Ua(W, he);
      }
      return null;
    }
    function Ee(K, W, Y, he) {
      for (var Te = null, Oe = null, Ve = W, ze = W = 0, Ot = null; Ve !== null && ze < Y.length; ze++) {
        Ve.index > ze ? (Ot = Ve, Ve = null) : Ot = Ve.sibling;
        var tt = de(K, Ve, Y[ze], he);
        if (tt === null) {
          Ve === null && (Ve = Ot);
          break;
        }
        t && Ve && tt.alternate === null && s(K, Ve), W = h(tt, W, ze), Oe === null ? Te = tt : Oe.sibling = tt, Oe = tt, Ve = Ot;
      }
      if (ze === Y.length) return r(K, Ve), yt && Xs(K, ze), Te;
      if (Ve === null) {
        for (; ze < Y.length; ze++) Ve = fe(K, Y[ze], he), Ve !== null && (W = h(Ve, W, ze), Oe === null ? Te = Ve : Oe.sibling = Ve, Oe = Ve);
        return yt && Xs(K, ze), Te;
      }
      for (Ve = c(K, Ve); ze < Y.length; ze++) Ot = _e(Ve, K, ze, Y[ze], he), Ot !== null && (t && Ot.alternate !== null && Ve.delete(Ot.key === null ? ze : Ot.key), W = h(Ot, W, ze), Oe === null ? Te = Ot : Oe.sibling = Ot, Oe = Ot);
      return t && Ve.forEach(function(Fs) {
        return s(K, Fs);
      }), yt && Xs(K, ze), Te;
    }
    function Le(K, W, Y, he) {
      var Te = re(Y);
      if (typeof Te != "function") throw Error(i(150));
      if (Y = Te.call(Y), Y == null) throw Error(i(151));
      for (var Oe = Te = null, Ve = W, ze = W = 0, Ot = null, tt = Y.next(); Ve !== null && !tt.done; ze++, tt = Y.next()) {
        Ve.index > ze ? (Ot = Ve, Ve = null) : Ot = Ve.sibling;
        var Fs = de(K, Ve, tt.value, he);
        if (Fs === null) {
          Ve === null && (Ve = Ot);
          break;
        }
        t && Ve && Fs.alternate === null && s(K, Ve), W = h(Fs, W, ze), Oe === null ? Te = Fs : Oe.sibling = Fs, Oe = Fs, Ve = Ot;
      }
      if (tt.done) return r(
        K,
        Ve
      ), yt && Xs(K, ze), Te;
      if (Ve === null) {
        for (; !tt.done; ze++, tt = Y.next()) tt = fe(K, tt.value, he), tt !== null && (W = h(tt, W, ze), Oe === null ? Te = tt : Oe.sibling = tt, Oe = tt);
        return yt && Xs(K, ze), Te;
      }
      for (Ve = c(K, Ve); !tt.done; ze++, tt = Y.next()) tt = _e(Ve, K, ze, tt.value, he), tt !== null && (t && tt.alternate !== null && Ve.delete(tt.key === null ? ze : tt.key), W = h(tt, W, ze), Oe === null ? Te = tt : Oe.sibling = tt, Oe = tt);
      return t && Ve.forEach(function($b) {
        return s(K, $b);
      }), yt && Xs(K, ze), Te;
    }
    function Ct(K, W, Y, he) {
      if (typeof Y == "object" && Y !== null && Y.type === C && Y.key === null && (Y = Y.props.children), typeof Y == "object" && Y !== null) {
        switch (Y.$$typeof) {
          case L:
            e: {
              for (var Te = Y.key, Oe = W; Oe !== null; ) {
                if (Oe.key === Te) {
                  if (Te = Y.type, Te === C) {
                    if (Oe.tag === 7) {
                      r(K, Oe.sibling), W = u(Oe, Y.props.children), W.return = K, K = W;
                      break e;
                    }
                  } else if (Oe.elementType === Te || typeof Te == "object" && Te !== null && Te.$$typeof === te && Sf(Te) === Oe.type) {
                    r(K, Oe.sibling), W = u(Oe, Y.props), W.ref = Mr(K, Oe, Y), W.return = K, K = W;
                    break e;
                  }
                  r(K, Oe);
                  break;
                } else s(K, Oe);
                Oe = Oe.sibling;
              }
              Y.type === C ? (W = ri(Y.props.children, K.mode, he, Y.key), W.return = K, K = W) : (he = go(Y.type, Y.key, Y.props, null, K.mode, he), he.ref = Mr(K, W, Y), he.return = K, K = he);
            }
            return _(K);
          case R:
            e: {
              for (Oe = Y.key; W !== null; ) {
                if (W.key === Oe) if (W.tag === 4 && W.stateNode.containerInfo === Y.containerInfo && W.stateNode.implementation === Y.implementation) {
                  r(K, W.sibling), W = u(W, Y.children || []), W.return = K, K = W;
                  break e;
                } else {
                  r(K, W);
                  break;
                }
                else s(K, W);
                W = W.sibling;
              }
              W = ad(Y, K.mode, he), W.return = K, K = W;
            }
            return _(K);
          case te:
            return Oe = Y._init, Ct(K, W, Oe(Y._payload), he);
        }
        if (Ae(Y)) return Ee(K, W, Y, he);
        if (re(Y)) return Le(K, W, Y, he);
        Ua(K, Y);
      }
      return typeof Y == "string" && Y !== "" || typeof Y == "number" ? (Y = "" + Y, W !== null && W.tag === 6 ? (r(K, W.sibling), W = u(W, Y), W.return = K, K = W) : (r(K, W), W = rd(Y, K.mode, he), W.return = K, K = W), _(K)) : r(K, W);
    }
    return Ct;
  }
  var Ai = $f(!0), Cf = $f(!1), Wa = Ls(null), Ga = null, Ri = null, hc = null;
  function gc() {
    hc = Ri = Ga = null;
  }
  function vc(t) {
    var s = Wa.current;
    gt(Wa), t._currentValue = s;
  }
  function yc(t, s, r) {
    for (; t !== null; ) {
      var c = t.alternate;
      if ((t.childLanes & s) !== s ? (t.childLanes |= s, c !== null && (c.childLanes |= s)) : c !== null && (c.childLanes & s) !== s && (c.childLanes |= s), t === r) break;
      t = t.return;
    }
  }
  function Ni(t, s) {
    Ga = t, hc = Ri = null, t = t.dependencies, t !== null && t.firstContext !== null && ((t.lanes & s) !== 0 && (dn = !0), t.firstContext = null);
  }
  function En(t) {
    var s = t._currentValue;
    if (hc !== t) if (t = { context: t, memoizedValue: s, next: null }, Ri === null) {
      if (Ga === null) throw Error(i(308));
      Ri = t, Ga.dependencies = { lanes: 0, firstContext: t };
    } else Ri = Ri.next = t;
    return s;
  }
  var Zs = null;
  function bc(t) {
    Zs === null ? Zs = [t] : Zs.push(t);
  }
  function Ef(t, s, r, c) {
    var u = s.interleaved;
    return u === null ? (r.next = r, bc(s)) : (r.next = u.next, u.next = r), s.interleaved = r, ds(t, c);
  }
  function ds(t, s) {
    t.lanes |= s;
    var r = t.alternate;
    for (r !== null && (r.lanes |= s), r = t, t = t.return; t !== null; ) t.childLanes |= s, r = t.alternate, r !== null && (r.childLanes |= s), r = t, t = t.return;
    return r.tag === 3 ? r.stateNode : null;
  }
  var Rs = !1;
  function xc(t) {
    t.updateQueue = { baseState: t.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Mf(t, s) {
    t = t.updateQueue, s.updateQueue === t && (s.updateQueue = { baseState: t.baseState, firstBaseUpdate: t.firstBaseUpdate, lastBaseUpdate: t.lastBaseUpdate, shared: t.shared, effects: t.effects });
  }
  function us(t, s) {
    return { eventTime: t, lane: s, tag: 0, payload: null, callback: null, next: null };
  }
  function Ns(t, s, r) {
    var c = t.updateQueue;
    if (c === null) return null;
    if (c = c.shared, (Je & 2) !== 0) {
      var u = c.pending;
      return u === null ? s.next = s : (s.next = u.next, u.next = s), c.pending = s, ds(t, r);
    }
    return u = c.interleaved, u === null ? (s.next = s, bc(c)) : (s.next = u.next, u.next = s), c.interleaved = s, ds(t, r);
  }
  function Ka(t, s, r) {
    if (s = s.updateQueue, s !== null && (s = s.shared, (r & 4194240) !== 0)) {
      var c = s.lanes;
      c &= t.pendingLanes, r |= c, s.lanes = r, Nl(t, r);
    }
  }
  function Pf(t, s) {
    var r = t.updateQueue, c = t.alternate;
    if (c !== null && (c = c.updateQueue, r === c)) {
      var u = null, h = null;
      if (r = r.firstBaseUpdate, r !== null) {
        do {
          var _ = { eventTime: r.eventTime, lane: r.lane, tag: r.tag, payload: r.payload, callback: r.callback, next: null };
          h === null ? u = h = _ : h = h.next = _, r = r.next;
        } while (r !== null);
        h === null ? u = h = s : h = h.next = s;
      } else u = h = s;
      r = { baseState: c.baseState, firstBaseUpdate: u, lastBaseUpdate: h, shared: c.shared, effects: c.effects }, t.updateQueue = r;
      return;
    }
    t = r.lastBaseUpdate, t === null ? r.firstBaseUpdate = s : t.next = s, r.lastBaseUpdate = s;
  }
  function Ya(t, s, r, c) {
    var u = t.updateQueue;
    Rs = !1;
    var h = u.firstBaseUpdate, _ = u.lastBaseUpdate, O = u.shared.pending;
    if (O !== null) {
      u.shared.pending = null;
      var q = O, Q = q.next;
      q.next = null, _ === null ? h = Q : _.next = Q, _ = q;
      var ue = t.alternate;
      ue !== null && (ue = ue.updateQueue, O = ue.lastBaseUpdate, O !== _ && (O === null ? ue.firstBaseUpdate = Q : O.next = Q, ue.lastBaseUpdate = q));
    }
    if (h !== null) {
      var fe = u.baseState;
      _ = 0, ue = Q = q = null, O = h;
      do {
        var de = O.lane, _e = O.eventTime;
        if ((c & de) === de) {
          ue !== null && (ue = ue.next = {
            eventTime: _e,
            lane: 0,
            tag: O.tag,
            payload: O.payload,
            callback: O.callback,
            next: null
          });
          e: {
            var Ee = t, Le = O;
            switch (de = s, _e = r, Le.tag) {
              case 1:
                if (Ee = Le.payload, typeof Ee == "function") {
                  fe = Ee.call(_e, fe, de);
                  break e;
                }
                fe = Ee;
                break e;
              case 3:
                Ee.flags = Ee.flags & -65537 | 128;
              case 0:
                if (Ee = Le.payload, de = typeof Ee == "function" ? Ee.call(_e, fe, de) : Ee, de == null) break e;
                fe = ee({}, fe, de);
                break e;
              case 2:
                Rs = !0;
            }
          }
          O.callback !== null && O.lane !== 0 && (t.flags |= 64, de = u.effects, de === null ? u.effects = [O] : de.push(O));
        } else _e = { eventTime: _e, lane: de, tag: O.tag, payload: O.payload, callback: O.callback, next: null }, ue === null ? (Q = ue = _e, q = fe) : ue = ue.next = _e, _ |= de;
        if (O = O.next, O === null) {
          if (O = u.shared.pending, O === null) break;
          de = O, O = de.next, de.next = null, u.lastBaseUpdate = de, u.shared.pending = null;
        }
      } while (!0);
      if (ue === null && (q = fe), u.baseState = q, u.firstBaseUpdate = Q, u.lastBaseUpdate = ue, s = u.shared.interleaved, s !== null) {
        u = s;
        do
          _ |= u.lane, u = u.next;
        while (u !== s);
      } else h === null && (u.shared.lanes = 0);
      ti |= _, t.lanes = _, t.memoizedState = fe;
    }
  }
  function Lf(t, s, r) {
    if (t = s.effects, s.effects = null, t !== null) for (s = 0; s < t.length; s++) {
      var c = t[s], u = c.callback;
      if (u !== null) {
        if (c.callback = null, c = r, typeof u != "function") throw Error(i(191, u));
        u.call(c);
      }
    }
  }
  var Pr = {}, Zn = Ls(Pr), Lr = Ls(Pr), Tr = Ls(Pr);
  function Js(t) {
    if (t === Pr) throw Error(i(174));
    return t;
  }
  function kc(t, s) {
    switch (pt(Tr, s), pt(Lr, t), pt(Zn, Pr), t = s.nodeType, t) {
      case 9:
      case 11:
        s = (s = s.documentElement) ? s.namespaceURI : st(null, "");
        break;
      default:
        t = t === 8 ? s.parentNode : s, s = t.namespaceURI || null, t = t.tagName, s = st(s, t);
    }
    gt(Zn), pt(Zn, s);
  }
  function ji() {
    gt(Zn), gt(Lr), gt(Tr);
  }
  function Tf(t) {
    Js(Tr.current);
    var s = Js(Zn.current), r = st(s, t.type);
    s !== r && (pt(Lr, t), pt(Zn, r));
  }
  function wc(t) {
    Lr.current === t && (gt(Zn), gt(Lr));
  }
  var xt = Ls(0);
  function Qa(t) {
    for (var s = t; s !== null; ) {
      if (s.tag === 13) {
        var r = s.memoizedState;
        if (r !== null && (r = r.dehydrated, r === null || r.data === "$?" || r.data === "$!")) return s;
      } else if (s.tag === 19 && s.memoizedProps.revealOrder !== void 0) {
        if ((s.flags & 128) !== 0) return s;
      } else if (s.child !== null) {
        s.child.return = s, s = s.child;
        continue;
      }
      if (s === t) break;
      for (; s.sibling === null; ) {
        if (s.return === null || s.return === t) return null;
        s = s.return;
      }
      s.sibling.return = s.return, s = s.sibling;
    }
    return null;
  }
  var _c = [];
  function Sc() {
    for (var t = 0; t < _c.length; t++) _c[t]._workInProgressVersionPrimary = null;
    _c.length = 0;
  }
  var Xa = S.ReactCurrentDispatcher, $c = S.ReactCurrentBatchConfig, ei = 0, kt = null, At = null, It = null, Za = !1, Ar = !1, Rr = 0, G1 = 0;
  function Kt() {
    throw Error(i(321));
  }
  function Cc(t, s) {
    if (s === null) return !1;
    for (var r = 0; r < s.length && r < t.length; r++) if (!In(t[r], s[r])) return !1;
    return !0;
  }
  function Ec(t, s, r, c, u, h) {
    if (ei = h, kt = s, s.memoizedState = null, s.updateQueue = null, s.lanes = 0, Xa.current = t === null || t.memoizedState === null ? X1 : Z1, t = r(c, u), Ar) {
      h = 0;
      do {
        if (Ar = !1, Rr = 0, 25 <= h) throw Error(i(301));
        h += 1, It = At = null, s.updateQueue = null, Xa.current = J1, t = r(c, u);
      } while (Ar);
    }
    if (Xa.current = to, s = At !== null && At.next !== null, ei = 0, It = At = kt = null, Za = !1, s) throw Error(i(300));
    return t;
  }
  function Mc() {
    var t = Rr !== 0;
    return Rr = 0, t;
  }
  function Jn() {
    var t = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return It === null ? kt.memoizedState = It = t : It = It.next = t, It;
  }
  function Mn() {
    if (At === null) {
      var t = kt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = At.next;
    var s = It === null ? kt.memoizedState : It.next;
    if (s !== null) It = s, At = t;
    else {
      if (t === null) throw Error(i(310));
      At = t, t = { memoizedState: At.memoizedState, baseState: At.baseState, baseQueue: At.baseQueue, queue: At.queue, next: null }, It === null ? kt.memoizedState = It = t : It = It.next = t;
    }
    return It;
  }
  function Nr(t, s) {
    return typeof s == "function" ? s(t) : s;
  }
  function Pc(t) {
    var s = Mn(), r = s.queue;
    if (r === null) throw Error(i(311));
    r.lastRenderedReducer = t;
    var c = At, u = c.baseQueue, h = r.pending;
    if (h !== null) {
      if (u !== null) {
        var _ = u.next;
        u.next = h.next, h.next = _;
      }
      c.baseQueue = u = h, r.pending = null;
    }
    if (u !== null) {
      h = u.next, c = c.baseState;
      var O = _ = null, q = null, Q = h;
      do {
        var ue = Q.lane;
        if ((ei & ue) === ue) q !== null && (q = q.next = { lane: 0, action: Q.action, hasEagerState: Q.hasEagerState, eagerState: Q.eagerState, next: null }), c = Q.hasEagerState ? Q.eagerState : t(c, Q.action);
        else {
          var fe = {
            lane: ue,
            action: Q.action,
            hasEagerState: Q.hasEagerState,
            eagerState: Q.eagerState,
            next: null
          };
          q === null ? (O = q = fe, _ = c) : q = q.next = fe, kt.lanes |= ue, ti |= ue;
        }
        Q = Q.next;
      } while (Q !== null && Q !== h);
      q === null ? _ = c : q.next = O, In(c, s.memoizedState) || (dn = !0), s.memoizedState = c, s.baseState = _, s.baseQueue = q, r.lastRenderedState = c;
    }
    if (t = r.interleaved, t !== null) {
      u = t;
      do
        h = u.lane, kt.lanes |= h, ti |= h, u = u.next;
      while (u !== t);
    } else u === null && (r.lanes = 0);
    return [s.memoizedState, r.dispatch];
  }
  function Lc(t) {
    var s = Mn(), r = s.queue;
    if (r === null) throw Error(i(311));
    r.lastRenderedReducer = t;
    var c = r.dispatch, u = r.pending, h = s.memoizedState;
    if (u !== null) {
      r.pending = null;
      var _ = u = u.next;
      do
        h = t(h, _.action), _ = _.next;
      while (_ !== u);
      In(h, s.memoizedState) || (dn = !0), s.memoizedState = h, s.baseQueue === null && (s.baseState = h), r.lastRenderedState = h;
    }
    return [h, c];
  }
  function Af() {
  }
  function Rf(t, s) {
    var r = kt, c = Mn(), u = s(), h = !In(c.memoizedState, u);
    if (h && (c.memoizedState = u, dn = !0), c = c.queue, Tc(If.bind(null, r, c, t), [t]), c.getSnapshot !== s || h || It !== null && It.memoizedState.tag & 1) {
      if (r.flags |= 2048, jr(9, jf.bind(null, r, c, u, s), void 0, null), Dt === null) throw Error(i(349));
      (ei & 30) !== 0 || Nf(r, s, u);
    }
    return u;
  }
  function Nf(t, s, r) {
    t.flags |= 16384, t = { getSnapshot: s, value: r }, s = kt.updateQueue, s === null ? (s = { lastEffect: null, stores: null }, kt.updateQueue = s, s.stores = [t]) : (r = s.stores, r === null ? s.stores = [t] : r.push(t));
  }
  function jf(t, s, r, c) {
    s.value = r, s.getSnapshot = c, Df(s) && Of(t);
  }
  function If(t, s, r) {
    return r(function() {
      Df(s) && Of(t);
    });
  }
  function Df(t) {
    var s = t.getSnapshot;
    t = t.value;
    try {
      var r = s();
      return !In(t, r);
    } catch {
      return !0;
    }
  }
  function Of(t) {
    var s = ds(t, 1);
    s !== null && Fn(s, t, 1, -1);
  }
  function Vf(t) {
    var s = Jn();
    return typeof t == "function" && (t = t()), s.memoizedState = s.baseState = t, t = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Nr, lastRenderedState: t }, s.queue = t, t = t.dispatch = Q1.bind(null, kt, t), [s.memoizedState, t];
  }
  function jr(t, s, r, c) {
    return t = { tag: t, create: s, destroy: r, deps: c, next: null }, s = kt.updateQueue, s === null ? (s = { lastEffect: null, stores: null }, kt.updateQueue = s, s.lastEffect = t.next = t) : (r = s.lastEffect, r === null ? s.lastEffect = t.next = t : (c = r.next, r.next = t, t.next = c, s.lastEffect = t)), t;
  }
  function Bf() {
    return Mn().memoizedState;
  }
  function Ja(t, s, r, c) {
    var u = Jn();
    kt.flags |= t, u.memoizedState = jr(1 | s, r, void 0, c === void 0 ? null : c);
  }
  function eo(t, s, r, c) {
    var u = Mn();
    c = c === void 0 ? null : c;
    var h = void 0;
    if (At !== null) {
      var _ = At.memoizedState;
      if (h = _.destroy, c !== null && Cc(c, _.deps)) {
        u.memoizedState = jr(s, r, h, c);
        return;
      }
    }
    kt.flags |= t, u.memoizedState = jr(1 | s, r, h, c);
  }
  function Ff(t, s) {
    return Ja(8390656, 8, t, s);
  }
  function Tc(t, s) {
    return eo(2048, 8, t, s);
  }
  function qf(t, s) {
    return eo(4, 2, t, s);
  }
  function zf(t, s) {
    return eo(4, 4, t, s);
  }
  function Hf(t, s) {
    if (typeof s == "function") return t = t(), s(t), function() {
      s(null);
    };
    if (s != null) return t = t(), s.current = t, function() {
      s.current = null;
    };
  }
  function Uf(t, s, r) {
    return r = r != null ? r.concat([t]) : null, eo(4, 4, Hf.bind(null, s, t), r);
  }
  function Ac() {
  }
  function Wf(t, s) {
    var r = Mn();
    s = s === void 0 ? null : s;
    var c = r.memoizedState;
    return c !== null && s !== null && Cc(s, c[1]) ? c[0] : (r.memoizedState = [t, s], t);
  }
  function Gf(t, s) {
    var r = Mn();
    s = s === void 0 ? null : s;
    var c = r.memoizedState;
    return c !== null && s !== null && Cc(s, c[1]) ? c[0] : (t = t(), r.memoizedState = [t, s], t);
  }
  function Kf(t, s, r) {
    return (ei & 21) === 0 ? (t.baseState && (t.baseState = !1, dn = !0), t.memoizedState = r) : (In(r, s) || (r = _p(), kt.lanes |= r, ti |= r, t.baseState = !0), s);
  }
  function K1(t, s) {
    var r = rt;
    rt = r !== 0 && 4 > r ? r : 4, t(!0);
    var c = $c.transition;
    $c.transition = {};
    try {
      t(!1), s();
    } finally {
      rt = r, $c.transition = c;
    }
  }
  function Yf() {
    return Mn().memoizedState;
  }
  function Y1(t, s, r) {
    var c = Os(t);
    if (r = { lane: c, action: r, hasEagerState: !1, eagerState: null, next: null }, Qf(t)) Xf(s, r);
    else if (r = Ef(t, s, r, c), r !== null) {
      var u = tn();
      Fn(r, t, c, u), Zf(r, s, c);
    }
  }
  function Q1(t, s, r) {
    var c = Os(t), u = { lane: c, action: r, hasEagerState: !1, eagerState: null, next: null };
    if (Qf(t)) Xf(s, u);
    else {
      var h = t.alternate;
      if (t.lanes === 0 && (h === null || h.lanes === 0) && (h = s.lastRenderedReducer, h !== null)) try {
        var _ = s.lastRenderedState, O = h(_, r);
        if (u.hasEagerState = !0, u.eagerState = O, In(O, _)) {
          var q = s.interleaved;
          q === null ? (u.next = u, bc(s)) : (u.next = q.next, q.next = u), s.interleaved = u;
          return;
        }
      } catch {
      } finally {
      }
      r = Ef(t, s, u, c), r !== null && (u = tn(), Fn(r, t, c, u), Zf(r, s, c));
    }
  }
  function Qf(t) {
    var s = t.alternate;
    return t === kt || s !== null && s === kt;
  }
  function Xf(t, s) {
    Ar = Za = !0;
    var r = t.pending;
    r === null ? s.next = s : (s.next = r.next, r.next = s), t.pending = s;
  }
  function Zf(t, s, r) {
    if ((r & 4194240) !== 0) {
      var c = s.lanes;
      c &= t.pendingLanes, r |= c, s.lanes = r, Nl(t, r);
    }
  }
  var to = { readContext: En, useCallback: Kt, useContext: Kt, useEffect: Kt, useImperativeHandle: Kt, useInsertionEffect: Kt, useLayoutEffect: Kt, useMemo: Kt, useReducer: Kt, useRef: Kt, useState: Kt, useDebugValue: Kt, useDeferredValue: Kt, useTransition: Kt, useMutableSource: Kt, useSyncExternalStore: Kt, useId: Kt, unstable_isNewReconciler: !1 }, X1 = { readContext: En, useCallback: function(t, s) {
    return Jn().memoizedState = [t, s === void 0 ? null : s], t;
  }, useContext: En, useEffect: Ff, useImperativeHandle: function(t, s, r) {
    return r = r != null ? r.concat([t]) : null, Ja(
      4194308,
      4,
      Hf.bind(null, s, t),
      r
    );
  }, useLayoutEffect: function(t, s) {
    return Ja(4194308, 4, t, s);
  }, useInsertionEffect: function(t, s) {
    return Ja(4, 2, t, s);
  }, useMemo: function(t, s) {
    var r = Jn();
    return s = s === void 0 ? null : s, t = t(), r.memoizedState = [t, s], t;
  }, useReducer: function(t, s, r) {
    var c = Jn();
    return s = r !== void 0 ? r(s) : s, c.memoizedState = c.baseState = s, t = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: t, lastRenderedState: s }, c.queue = t, t = t.dispatch = Y1.bind(null, kt, t), [c.memoizedState, t];
  }, useRef: function(t) {
    var s = Jn();
    return t = { current: t }, s.memoizedState = t;
  }, useState: Vf, useDebugValue: Ac, useDeferredValue: function(t) {
    return Jn().memoizedState = t;
  }, useTransition: function() {
    var t = Vf(!1), s = t[0];
    return t = K1.bind(null, t[1]), Jn().memoizedState = t, [s, t];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(t, s, r) {
    var c = kt, u = Jn();
    if (yt) {
      if (r === void 0) throw Error(i(407));
      r = r();
    } else {
      if (r = s(), Dt === null) throw Error(i(349));
      (ei & 30) !== 0 || Nf(c, s, r);
    }
    u.memoizedState = r;
    var h = { value: r, getSnapshot: s };
    return u.queue = h, Ff(If.bind(
      null,
      c,
      h,
      t
    ), [t]), c.flags |= 2048, jr(9, jf.bind(null, c, h, r, s), void 0, null), r;
  }, useId: function() {
    var t = Jn(), s = Dt.identifierPrefix;
    if (yt) {
      var r = cs, c = ls;
      r = (c & ~(1 << 32 - jn(c) - 1)).toString(32) + r, s = ":" + s + "R" + r, r = Rr++, 0 < r && (s += "H" + r.toString(32)), s += ":";
    } else r = G1++, s = ":" + s + "r" + r.toString(32) + ":";
    return t.memoizedState = s;
  }, unstable_isNewReconciler: !1 }, Z1 = {
    readContext: En,
    useCallback: Wf,
    useContext: En,
    useEffect: Tc,
    useImperativeHandle: Uf,
    useInsertionEffect: qf,
    useLayoutEffect: zf,
    useMemo: Gf,
    useReducer: Pc,
    useRef: Bf,
    useState: function() {
      return Pc(Nr);
    },
    useDebugValue: Ac,
    useDeferredValue: function(t) {
      var s = Mn();
      return Kf(s, At.memoizedState, t);
    },
    useTransition: function() {
      var t = Pc(Nr)[0], s = Mn().memoizedState;
      return [t, s];
    },
    useMutableSource: Af,
    useSyncExternalStore: Rf,
    useId: Yf,
    unstable_isNewReconciler: !1
  }, J1 = { readContext: En, useCallback: Wf, useContext: En, useEffect: Tc, useImperativeHandle: Uf, useInsertionEffect: qf, useLayoutEffect: zf, useMemo: Gf, useReducer: Lc, useRef: Bf, useState: function() {
    return Lc(Nr);
  }, useDebugValue: Ac, useDeferredValue: function(t) {
    var s = Mn();
    return At === null ? s.memoizedState = t : Kf(s, At.memoizedState, t);
  }, useTransition: function() {
    var t = Lc(Nr)[0], s = Mn().memoizedState;
    return [t, s];
  }, useMutableSource: Af, useSyncExternalStore: Rf, useId: Yf, unstable_isNewReconciler: !1 };
  function On(t, s) {
    if (t && t.defaultProps) {
      s = ee({}, s), t = t.defaultProps;
      for (var r in t) s[r] === void 0 && (s[r] = t[r]);
      return s;
    }
    return s;
  }
  function Rc(t, s, r, c) {
    s = t.memoizedState, r = r(c, s), r = r == null ? s : ee({}, s, r), t.memoizedState = r, t.lanes === 0 && (t.updateQueue.baseState = r);
  }
  var no = { isMounted: function(t) {
    return (t = t._reactInternals) ? Yn(t) === t : !1;
  }, enqueueSetState: function(t, s, r) {
    t = t._reactInternals;
    var c = tn(), u = Os(t), h = us(c, u);
    h.payload = s, r != null && (h.callback = r), s = Ns(t, h, u), s !== null && (Fn(s, t, u, c), Ka(s, t, u));
  }, enqueueReplaceState: function(t, s, r) {
    t = t._reactInternals;
    var c = tn(), u = Os(t), h = us(c, u);
    h.tag = 1, h.payload = s, r != null && (h.callback = r), s = Ns(t, h, u), s !== null && (Fn(s, t, u, c), Ka(s, t, u));
  }, enqueueForceUpdate: function(t, s) {
    t = t._reactInternals;
    var r = tn(), c = Os(t), u = us(r, c);
    u.tag = 2, s != null && (u.callback = s), s = Ns(t, u, c), s !== null && (Fn(s, t, c, r), Ka(s, t, c));
  } };
  function Jf(t, s, r, c, u, h, _) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(c, h, _) : s.prototype && s.prototype.isPureReactComponent ? !kr(r, c) || !kr(u, h) : !0;
  }
  function em(t, s, r) {
    var c = !1, u = Ts, h = s.contextType;
    return typeof h == "object" && h !== null ? h = En(h) : (u = cn(s) ? Ys : Gt.current, c = s.contextTypes, h = (c = c != null) ? Mi(t, u) : Ts), s = new s(r, h), t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = no, t.stateNode = s, s._reactInternals = t, c && (t = t.stateNode, t.__reactInternalMemoizedUnmaskedChildContext = u, t.__reactInternalMemoizedMaskedChildContext = h), s;
  }
  function tm(t, s, r, c) {
    t = s.state, typeof s.componentWillReceiveProps == "function" && s.componentWillReceiveProps(r, c), typeof s.UNSAFE_componentWillReceiveProps == "function" && s.UNSAFE_componentWillReceiveProps(r, c), s.state !== t && no.enqueueReplaceState(s, s.state, null);
  }
  function Nc(t, s, r, c) {
    var u = t.stateNode;
    u.props = r, u.state = t.memoizedState, u.refs = {}, xc(t);
    var h = s.contextType;
    typeof h == "object" && h !== null ? u.context = En(h) : (h = cn(s) ? Ys : Gt.current, u.context = Mi(t, h)), u.state = t.memoizedState, h = s.getDerivedStateFromProps, typeof h == "function" && (Rc(t, s, h, r), u.state = t.memoizedState), typeof s.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (s = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), s !== u.state && no.enqueueReplaceState(u, u.state, null), Ya(t, r, u, c), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308);
  }
  function Ii(t, s) {
    try {
      var r = "", c = s;
      do
        r += se(c), c = c.return;
      while (c);
      var u = r;
    } catch (h) {
      u = `
Error generating stack: ` + h.message + `
` + h.stack;
    }
    return { value: t, source: s, stack: u, digest: null };
  }
  function jc(t, s, r) {
    return { value: t, source: null, stack: r ?? null, digest: s ?? null };
  }
  function Ic(t, s) {
    try {
      console.error(s.value);
    } catch (r) {
      setTimeout(function() {
        throw r;
      });
    }
  }
  var eb = typeof WeakMap == "function" ? WeakMap : Map;
  function nm(t, s, r) {
    r = us(-1, r), r.tag = 3, r.payload = { element: null };
    var c = s.value;
    return r.callback = function() {
      co || (co = !0, Xc = c), Ic(t, s);
    }, r;
  }
  function sm(t, s, r) {
    r = us(-1, r), r.tag = 3;
    var c = t.type.getDerivedStateFromError;
    if (typeof c == "function") {
      var u = s.value;
      r.payload = function() {
        return c(u);
      }, r.callback = function() {
        Ic(t, s);
      };
    }
    var h = t.stateNode;
    return h !== null && typeof h.componentDidCatch == "function" && (r.callback = function() {
      Ic(t, s), typeof c != "function" && (Is === null ? Is = /* @__PURE__ */ new Set([this]) : Is.add(this));
      var _ = s.stack;
      this.componentDidCatch(s.value, { componentStack: _ !== null ? _ : "" });
    }), r;
  }
  function im(t, s, r) {
    var c = t.pingCache;
    if (c === null) {
      c = t.pingCache = new eb();
      var u = /* @__PURE__ */ new Set();
      c.set(s, u);
    } else u = c.get(s), u === void 0 && (u = /* @__PURE__ */ new Set(), c.set(s, u));
    u.has(r) || (u.add(r), t = mb.bind(null, t, s, r), s.then(t, t));
  }
  function rm(t) {
    do {
      var s;
      if ((s = t.tag === 13) && (s = t.memoizedState, s = s !== null ? s.dehydrated !== null : !0), s) return t;
      t = t.return;
    } while (t !== null);
    return null;
  }
  function am(t, s, r, c, u) {
    return (t.mode & 1) === 0 ? (t === s ? t.flags |= 65536 : (t.flags |= 128, r.flags |= 131072, r.flags &= -52805, r.tag === 1 && (r.alternate === null ? r.tag = 17 : (s = us(-1, 1), s.tag = 2, Ns(r, s, 1))), r.lanes |= 1), t) : (t.flags |= 65536, t.lanes = u, t);
  }
  var tb = S.ReactCurrentOwner, dn = !1;
  function en(t, s, r, c) {
    s.child = t === null ? Cf(s, null, r, c) : Ai(s, t.child, r, c);
  }
  function om(t, s, r, c, u) {
    r = r.render;
    var h = s.ref;
    return Ni(s, u), c = Ec(t, s, r, c, h, u), r = Mc(), t !== null && !dn ? (s.updateQueue = t.updateQueue, s.flags &= -2053, t.lanes &= ~u, ps(t, s, u)) : (yt && r && dc(s), s.flags |= 1, en(t, s, c, u), s.child);
  }
  function lm(t, s, r, c, u) {
    if (t === null) {
      var h = r.type;
      return typeof h == "function" && !id(h) && h.defaultProps === void 0 && r.compare === null && r.defaultProps === void 0 ? (s.tag = 15, s.type = h, cm(t, s, h, c, u)) : (t = go(r.type, null, c, s, s.mode, u), t.ref = s.ref, t.return = s, s.child = t);
    }
    if (h = t.child, (t.lanes & u) === 0) {
      var _ = h.memoizedProps;
      if (r = r.compare, r = r !== null ? r : kr, r(_, c) && t.ref === s.ref) return ps(t, s, u);
    }
    return s.flags |= 1, t = Bs(h, c), t.ref = s.ref, t.return = s, s.child = t;
  }
  function cm(t, s, r, c, u) {
    if (t !== null) {
      var h = t.memoizedProps;
      if (kr(h, c) && t.ref === s.ref) if (dn = !1, s.pendingProps = c = h, (t.lanes & u) !== 0) (t.flags & 131072) !== 0 && (dn = !0);
      else return s.lanes = t.lanes, ps(t, s, u);
    }
    return Dc(t, s, r, c, u);
  }
  function dm(t, s, r) {
    var c = s.pendingProps, u = c.children, h = t !== null ? t.memoizedState : null;
    if (c.mode === "hidden") if ((s.mode & 1) === 0) s.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, pt(Oi, bn), bn |= r;
    else {
      if ((r & 1073741824) === 0) return t = h !== null ? h.baseLanes | r : r, s.lanes = s.childLanes = 1073741824, s.memoizedState = { baseLanes: t, cachePool: null, transitions: null }, s.updateQueue = null, pt(Oi, bn), bn |= t, null;
      s.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, c = h !== null ? h.baseLanes : r, pt(Oi, bn), bn |= c;
    }
    else h !== null ? (c = h.baseLanes | r, s.memoizedState = null) : c = r, pt(Oi, bn), bn |= c;
    return en(t, s, u, r), s.child;
  }
  function um(t, s) {
    var r = s.ref;
    (t === null && r !== null || t !== null && t.ref !== r) && (s.flags |= 512, s.flags |= 2097152);
  }
  function Dc(t, s, r, c, u) {
    var h = cn(r) ? Ys : Gt.current;
    return h = Mi(s, h), Ni(s, u), r = Ec(t, s, r, c, h, u), c = Mc(), t !== null && !dn ? (s.updateQueue = t.updateQueue, s.flags &= -2053, t.lanes &= ~u, ps(t, s, u)) : (yt && c && dc(s), s.flags |= 1, en(t, s, r, u), s.child);
  }
  function pm(t, s, r, c, u) {
    if (cn(r)) {
      var h = !0;
      Ba(s);
    } else h = !1;
    if (Ni(s, u), s.stateNode === null) io(t, s), em(s, r, c), Nc(s, r, c, u), c = !0;
    else if (t === null) {
      var _ = s.stateNode, O = s.memoizedProps;
      _.props = O;
      var q = _.context, Q = r.contextType;
      typeof Q == "object" && Q !== null ? Q = En(Q) : (Q = cn(r) ? Ys : Gt.current, Q = Mi(s, Q));
      var ue = r.getDerivedStateFromProps, fe = typeof ue == "function" || typeof _.getSnapshotBeforeUpdate == "function";
      fe || typeof _.UNSAFE_componentWillReceiveProps != "function" && typeof _.componentWillReceiveProps != "function" || (O !== c || q !== Q) && tm(s, _, c, Q), Rs = !1;
      var de = s.memoizedState;
      _.state = de, Ya(s, c, _, u), q = s.memoizedState, O !== c || de !== q || ln.current || Rs ? (typeof ue == "function" && (Rc(s, r, ue, c), q = s.memoizedState), (O = Rs || Jf(s, r, O, c, de, q, Q)) ? (fe || typeof _.UNSAFE_componentWillMount != "function" && typeof _.componentWillMount != "function" || (typeof _.componentWillMount == "function" && _.componentWillMount(), typeof _.UNSAFE_componentWillMount == "function" && _.UNSAFE_componentWillMount()), typeof _.componentDidMount == "function" && (s.flags |= 4194308)) : (typeof _.componentDidMount == "function" && (s.flags |= 4194308), s.memoizedProps = c, s.memoizedState = q), _.props = c, _.state = q, _.context = Q, c = O) : (typeof _.componentDidMount == "function" && (s.flags |= 4194308), c = !1);
    } else {
      _ = s.stateNode, Mf(t, s), O = s.memoizedProps, Q = s.type === s.elementType ? O : On(s.type, O), _.props = Q, fe = s.pendingProps, de = _.context, q = r.contextType, typeof q == "object" && q !== null ? q = En(q) : (q = cn(r) ? Ys : Gt.current, q = Mi(s, q));
      var _e = r.getDerivedStateFromProps;
      (ue = typeof _e == "function" || typeof _.getSnapshotBeforeUpdate == "function") || typeof _.UNSAFE_componentWillReceiveProps != "function" && typeof _.componentWillReceiveProps != "function" || (O !== fe || de !== q) && tm(s, _, c, q), Rs = !1, de = s.memoizedState, _.state = de, Ya(s, c, _, u);
      var Ee = s.memoizedState;
      O !== fe || de !== Ee || ln.current || Rs ? (typeof _e == "function" && (Rc(s, r, _e, c), Ee = s.memoizedState), (Q = Rs || Jf(s, r, Q, c, de, Ee, q) || !1) ? (ue || typeof _.UNSAFE_componentWillUpdate != "function" && typeof _.componentWillUpdate != "function" || (typeof _.componentWillUpdate == "function" && _.componentWillUpdate(c, Ee, q), typeof _.UNSAFE_componentWillUpdate == "function" && _.UNSAFE_componentWillUpdate(c, Ee, q)), typeof _.componentDidUpdate == "function" && (s.flags |= 4), typeof _.getSnapshotBeforeUpdate == "function" && (s.flags |= 1024)) : (typeof _.componentDidUpdate != "function" || O === t.memoizedProps && de === t.memoizedState || (s.flags |= 4), typeof _.getSnapshotBeforeUpdate != "function" || O === t.memoizedProps && de === t.memoizedState || (s.flags |= 1024), s.memoizedProps = c, s.memoizedState = Ee), _.props = c, _.state = Ee, _.context = q, c = Q) : (typeof _.componentDidUpdate != "function" || O === t.memoizedProps && de === t.memoizedState || (s.flags |= 4), typeof _.getSnapshotBeforeUpdate != "function" || O === t.memoizedProps && de === t.memoizedState || (s.flags |= 1024), c = !1);
    }
    return Oc(t, s, r, c, h, u);
  }
  function Oc(t, s, r, c, u, h) {
    um(t, s);
    var _ = (s.flags & 128) !== 0;
    if (!c && !_) return u && vf(s, r, !1), ps(t, s, h);
    c = s.stateNode, tb.current = s;
    var O = _ && typeof r.getDerivedStateFromError != "function" ? null : c.render();
    return s.flags |= 1, t !== null && _ ? (s.child = Ai(s, t.child, null, h), s.child = Ai(s, null, O, h)) : en(t, s, O, h), s.memoizedState = c.state, u && vf(s, r, !0), s.child;
  }
  function fm(t) {
    var s = t.stateNode;
    s.pendingContext ? hf(t, s.pendingContext, s.pendingContext !== s.context) : s.context && hf(t, s.context, !1), kc(t, s.containerInfo);
  }
  function mm(t, s, r, c, u) {
    return Ti(), mc(u), s.flags |= 256, en(t, s, r, c), s.child;
  }
  var Vc = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Bc(t) {
    return { baseLanes: t, cachePool: null, transitions: null };
  }
  function hm(t, s, r) {
    var c = s.pendingProps, u = xt.current, h = !1, _ = (s.flags & 128) !== 0, O;
    if ((O = _) || (O = t !== null && t.memoizedState === null ? !1 : (u & 2) !== 0), O ? (h = !0, s.flags &= -129) : (t === null || t.memoizedState !== null) && (u |= 1), pt(xt, u & 1), t === null)
      return fc(s), t = s.memoizedState, t !== null && (t = t.dehydrated, t !== null) ? ((s.mode & 1) === 0 ? s.lanes = 1 : t.data === "$!" ? s.lanes = 8 : s.lanes = 1073741824, null) : (_ = c.children, t = c.fallback, h ? (c = s.mode, h = s.child, _ = { mode: "hidden", children: _ }, (c & 1) === 0 && h !== null ? (h.childLanes = 0, h.pendingProps = _) : h = vo(_, c, 0, null), t = ri(t, c, r, null), h.return = s, t.return = s, h.sibling = t, s.child = h, s.child.memoizedState = Bc(r), s.memoizedState = Vc, t) : Fc(s, _));
    if (u = t.memoizedState, u !== null && (O = u.dehydrated, O !== null)) return nb(t, s, _, c, O, u, r);
    if (h) {
      h = c.fallback, _ = s.mode, u = t.child, O = u.sibling;
      var q = { mode: "hidden", children: c.children };
      return (_ & 1) === 0 && s.child !== u ? (c = s.child, c.childLanes = 0, c.pendingProps = q, s.deletions = null) : (c = Bs(u, q), c.subtreeFlags = u.subtreeFlags & 14680064), O !== null ? h = Bs(O, h) : (h = ri(h, _, r, null), h.flags |= 2), h.return = s, c.return = s, c.sibling = h, s.child = c, c = h, h = s.child, _ = t.child.memoizedState, _ = _ === null ? Bc(r) : { baseLanes: _.baseLanes | r, cachePool: null, transitions: _.transitions }, h.memoizedState = _, h.childLanes = t.childLanes & ~r, s.memoizedState = Vc, c;
    }
    return h = t.child, t = h.sibling, c = Bs(h, { mode: "visible", children: c.children }), (s.mode & 1) === 0 && (c.lanes = r), c.return = s, c.sibling = null, t !== null && (r = s.deletions, r === null ? (s.deletions = [t], s.flags |= 16) : r.push(t)), s.child = c, s.memoizedState = null, c;
  }
  function Fc(t, s) {
    return s = vo({ mode: "visible", children: s }, t.mode, 0, null), s.return = t, t.child = s;
  }
  function so(t, s, r, c) {
    return c !== null && mc(c), Ai(s, t.child, null, r), t = Fc(s, s.pendingProps.children), t.flags |= 2, s.memoizedState = null, t;
  }
  function nb(t, s, r, c, u, h, _) {
    if (r)
      return s.flags & 256 ? (s.flags &= -257, c = jc(Error(i(422))), so(t, s, _, c)) : s.memoizedState !== null ? (s.child = t.child, s.flags |= 128, null) : (h = c.fallback, u = s.mode, c = vo({ mode: "visible", children: c.children }, u, 0, null), h = ri(h, u, _, null), h.flags |= 2, c.return = s, h.return = s, c.sibling = h, s.child = c, (s.mode & 1) !== 0 && Ai(s, t.child, null, _), s.child.memoizedState = Bc(_), s.memoizedState = Vc, h);
    if ((s.mode & 1) === 0) return so(t, s, _, null);
    if (u.data === "$!") {
      if (c = u.nextSibling && u.nextSibling.dataset, c) var O = c.dgst;
      return c = O, h = Error(i(419)), c = jc(h, c, void 0), so(t, s, _, c);
    }
    if (O = (_ & t.childLanes) !== 0, dn || O) {
      if (c = Dt, c !== null) {
        switch (_ & -_) {
          case 4:
            u = 2;
            break;
          case 16:
            u = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            u = 32;
            break;
          case 536870912:
            u = 268435456;
            break;
          default:
            u = 0;
        }
        u = (u & (c.suspendedLanes | _)) !== 0 ? 0 : u, u !== 0 && u !== h.retryLane && (h.retryLane = u, ds(t, u), Fn(c, t, u, -1));
      }
      return sd(), c = jc(Error(i(421))), so(t, s, _, c);
    }
    return u.data === "$?" ? (s.flags |= 128, s.child = t.child, s = hb.bind(null, t), u._reactRetry = s, null) : (t = h.treeContext, yn = Ps(u.nextSibling), vn = s, yt = !0, Dn = null, t !== null && ($n[Cn++] = ls, $n[Cn++] = cs, $n[Cn++] = Qs, ls = t.id, cs = t.overflow, Qs = s), s = Fc(s, c.children), s.flags |= 4096, s);
  }
  function gm(t, s, r) {
    t.lanes |= s;
    var c = t.alternate;
    c !== null && (c.lanes |= s), yc(t.return, s, r);
  }
  function qc(t, s, r, c, u) {
    var h = t.memoizedState;
    h === null ? t.memoizedState = { isBackwards: s, rendering: null, renderingStartTime: 0, last: c, tail: r, tailMode: u } : (h.isBackwards = s, h.rendering = null, h.renderingStartTime = 0, h.last = c, h.tail = r, h.tailMode = u);
  }
  function vm(t, s, r) {
    var c = s.pendingProps, u = c.revealOrder, h = c.tail;
    if (en(t, s, c.children, r), c = xt.current, (c & 2) !== 0) c = c & 1 | 2, s.flags |= 128;
    else {
      if (t !== null && (t.flags & 128) !== 0) e: for (t = s.child; t !== null; ) {
        if (t.tag === 13) t.memoizedState !== null && gm(t, r, s);
        else if (t.tag === 19) gm(t, r, s);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === s) break e;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === s) break e;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
      c &= 1;
    }
    if (pt(xt, c), (s.mode & 1) === 0) s.memoizedState = null;
    else switch (u) {
      case "forwards":
        for (r = s.child, u = null; r !== null; ) t = r.alternate, t !== null && Qa(t) === null && (u = r), r = r.sibling;
        r = u, r === null ? (u = s.child, s.child = null) : (u = r.sibling, r.sibling = null), qc(s, !1, u, r, h);
        break;
      case "backwards":
        for (r = null, u = s.child, s.child = null; u !== null; ) {
          if (t = u.alternate, t !== null && Qa(t) === null) {
            s.child = u;
            break;
          }
          t = u.sibling, u.sibling = r, r = u, u = t;
        }
        qc(s, !0, r, null, h);
        break;
      case "together":
        qc(s, !1, null, null, void 0);
        break;
      default:
        s.memoizedState = null;
    }
    return s.child;
  }
  function io(t, s) {
    (s.mode & 1) === 0 && t !== null && (t.alternate = null, s.alternate = null, s.flags |= 2);
  }
  function ps(t, s, r) {
    if (t !== null && (s.dependencies = t.dependencies), ti |= s.lanes, (r & s.childLanes) === 0) return null;
    if (t !== null && s.child !== t.child) throw Error(i(153));
    if (s.child !== null) {
      for (t = s.child, r = Bs(t, t.pendingProps), s.child = r, r.return = s; t.sibling !== null; ) t = t.sibling, r = r.sibling = Bs(t, t.pendingProps), r.return = s;
      r.sibling = null;
    }
    return s.child;
  }
  function sb(t, s, r) {
    switch (s.tag) {
      case 3:
        fm(s), Ti();
        break;
      case 5:
        Tf(s);
        break;
      case 1:
        cn(s.type) && Ba(s);
        break;
      case 4:
        kc(s, s.stateNode.containerInfo);
        break;
      case 10:
        var c = s.type._context, u = s.memoizedProps.value;
        pt(Wa, c._currentValue), c._currentValue = u;
        break;
      case 13:
        if (c = s.memoizedState, c !== null)
          return c.dehydrated !== null ? (pt(xt, xt.current & 1), s.flags |= 128, null) : (r & s.child.childLanes) !== 0 ? hm(t, s, r) : (pt(xt, xt.current & 1), t = ps(t, s, r), t !== null ? t.sibling : null);
        pt(xt, xt.current & 1);
        break;
      case 19:
        if (c = (r & s.childLanes) !== 0, (t.flags & 128) !== 0) {
          if (c) return vm(t, s, r);
          s.flags |= 128;
        }
        if (u = s.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), pt(xt, xt.current), c) break;
        return null;
      case 22:
      case 23:
        return s.lanes = 0, dm(t, s, r);
    }
    return ps(t, s, r);
  }
  var ym, zc, bm, xm;
  ym = function(t, s) {
    for (var r = s.child; r !== null; ) {
      if (r.tag === 5 || r.tag === 6) t.appendChild(r.stateNode);
      else if (r.tag !== 4 && r.child !== null) {
        r.child.return = r, r = r.child;
        continue;
      }
      if (r === s) break;
      for (; r.sibling === null; ) {
        if (r.return === null || r.return === s) return;
        r = r.return;
      }
      r.sibling.return = r.return, r = r.sibling;
    }
  }, zc = function() {
  }, bm = function(t, s, r, c) {
    var u = t.memoizedProps;
    if (u !== c) {
      t = s.stateNode, Js(Zn.current);
      var h = null;
      switch (r) {
        case "input":
          u = Se(t, u), c = Se(t, c), h = [];
          break;
        case "select":
          u = ee({}, u, { value: void 0 }), c = ee({}, c, { value: void 0 }), h = [];
          break;
        case "textarea":
          u = We(t, u), c = We(t, c), h = [];
          break;
        default:
          typeof u.onClick != "function" && typeof c.onClick == "function" && (t.onclick = Da);
      }
      Re(r, c);
      var _;
      r = null;
      for (Q in u) if (!c.hasOwnProperty(Q) && u.hasOwnProperty(Q) && u[Q] != null) if (Q === "style") {
        var O = u[Q];
        for (_ in O) O.hasOwnProperty(_) && (r || (r = {}), r[_] = "");
      } else Q !== "dangerouslySetInnerHTML" && Q !== "children" && Q !== "suppressContentEditableWarning" && Q !== "suppressHydrationWarning" && Q !== "autoFocus" && (l.hasOwnProperty(Q) ? h || (h = []) : (h = h || []).push(Q, null));
      for (Q in c) {
        var q = c[Q];
        if (O = u != null ? u[Q] : void 0, c.hasOwnProperty(Q) && q !== O && (q != null || O != null)) if (Q === "style") if (O) {
          for (_ in O) !O.hasOwnProperty(_) || q && q.hasOwnProperty(_) || (r || (r = {}), r[_] = "");
          for (_ in q) q.hasOwnProperty(_) && O[_] !== q[_] && (r || (r = {}), r[_] = q[_]);
        } else r || (h || (h = []), h.push(
          Q,
          r
        )), r = q;
        else Q === "dangerouslySetInnerHTML" ? (q = q ? q.__html : void 0, O = O ? O.__html : void 0, q != null && O !== q && (h = h || []).push(Q, q)) : Q === "children" ? typeof q != "string" && typeof q != "number" || (h = h || []).push(Q, "" + q) : Q !== "suppressContentEditableWarning" && Q !== "suppressHydrationWarning" && (l.hasOwnProperty(Q) ? (q != null && Q === "onScroll" && ht("scroll", t), h || O === q || (h = [])) : (h = h || []).push(Q, q));
      }
      r && (h = h || []).push("style", r);
      var Q = h;
      (s.updateQueue = Q) && (s.flags |= 4);
    }
  }, xm = function(t, s, r, c) {
    r !== c && (s.flags |= 4);
  };
  function Ir(t, s) {
    if (!yt) switch (t.tailMode) {
      case "hidden":
        s = t.tail;
        for (var r = null; s !== null; ) s.alternate !== null && (r = s), s = s.sibling;
        r === null ? t.tail = null : r.sibling = null;
        break;
      case "collapsed":
        r = t.tail;
        for (var c = null; r !== null; ) r.alternate !== null && (c = r), r = r.sibling;
        c === null ? s || t.tail === null ? t.tail = null : t.tail.sibling = null : c.sibling = null;
    }
  }
  function Yt(t) {
    var s = t.alternate !== null && t.alternate.child === t.child, r = 0, c = 0;
    if (s) for (var u = t.child; u !== null; ) r |= u.lanes | u.childLanes, c |= u.subtreeFlags & 14680064, c |= u.flags & 14680064, u.return = t, u = u.sibling;
    else for (u = t.child; u !== null; ) r |= u.lanes | u.childLanes, c |= u.subtreeFlags, c |= u.flags, u.return = t, u = u.sibling;
    return t.subtreeFlags |= c, t.childLanes = r, s;
  }
  function ib(t, s, r) {
    var c = s.pendingProps;
    switch (uc(s), s.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Yt(s), null;
      case 1:
        return cn(s.type) && Va(), Yt(s), null;
      case 3:
        return c = s.stateNode, ji(), gt(ln), gt(Gt), Sc(), c.pendingContext && (c.context = c.pendingContext, c.pendingContext = null), (t === null || t.child === null) && (Ha(s) ? s.flags |= 4 : t === null || t.memoizedState.isDehydrated && (s.flags & 256) === 0 || (s.flags |= 1024, Dn !== null && (ed(Dn), Dn = null))), zc(t, s), Yt(s), null;
      case 5:
        wc(s);
        var u = Js(Tr.current);
        if (r = s.type, t !== null && s.stateNode != null) bm(t, s, r, c, u), t.ref !== s.ref && (s.flags |= 512, s.flags |= 2097152);
        else {
          if (!c) {
            if (s.stateNode === null) throw Error(i(166));
            return Yt(s), null;
          }
          if (t = Js(Zn.current), Ha(s)) {
            c = s.stateNode, r = s.type;
            var h = s.memoizedProps;
            switch (c[Xn] = s, c[Cr] = h, t = (s.mode & 1) !== 0, r) {
              case "dialog":
                ht("cancel", c), ht("close", c);
                break;
              case "iframe":
              case "object":
              case "embed":
                ht("load", c);
                break;
              case "video":
              case "audio":
                for (u = 0; u < _r.length; u++) ht(_r[u], c);
                break;
              case "source":
                ht("error", c);
                break;
              case "img":
              case "image":
              case "link":
                ht(
                  "error",
                  c
                ), ht("load", c);
                break;
              case "details":
                ht("toggle", c);
                break;
              case "input":
                Ne(c, h), ht("invalid", c);
                break;
              case "select":
                c._wrapperState = { wasMultiple: !!h.multiple }, ht("invalid", c);
                break;
              case "textarea":
                Ge(c, h), ht("invalid", c);
            }
            Re(r, h), u = null;
            for (var _ in h) if (h.hasOwnProperty(_)) {
              var O = h[_];
              _ === "children" ? typeof O == "string" ? c.textContent !== O && (h.suppressHydrationWarning !== !0 && Ia(c.textContent, O, t), u = ["children", O]) : typeof O == "number" && c.textContent !== "" + O && (h.suppressHydrationWarning !== !0 && Ia(
                c.textContent,
                O,
                t
              ), u = ["children", "" + O]) : l.hasOwnProperty(_) && O != null && _ === "onScroll" && ht("scroll", c);
            }
            switch (r) {
              case "input":
                ve(c), Fe(c, h, !0);
                break;
              case "textarea":
                ve(c), Xe(c);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof h.onClick == "function" && (c.onclick = Da);
            }
            c = u, s.updateQueue = c, c !== null && (s.flags |= 4);
          } else {
            _ = u.nodeType === 9 ? u : u.ownerDocument, t === "http://www.w3.org/1999/xhtml" && (t = He(r)), t === "http://www.w3.org/1999/xhtml" ? r === "script" ? (t = _.createElement("div"), t.innerHTML = "<script><\/script>", t = t.removeChild(t.firstChild)) : typeof c.is == "string" ? t = _.createElement(r, { is: c.is }) : (t = _.createElement(r), r === "select" && (_ = t, c.multiple ? _.multiple = !0 : c.size && (_.size = c.size))) : t = _.createElementNS(t, r), t[Xn] = s, t[Cr] = c, ym(t, s, !1, !1), s.stateNode = t;
            e: {
              switch (_ = ut(r, c), r) {
                case "dialog":
                  ht("cancel", t), ht("close", t), u = c;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  ht("load", t), u = c;
                  break;
                case "video":
                case "audio":
                  for (u = 0; u < _r.length; u++) ht(_r[u], t);
                  u = c;
                  break;
                case "source":
                  ht("error", t), u = c;
                  break;
                case "img":
                case "image":
                case "link":
                  ht(
                    "error",
                    t
                  ), ht("load", t), u = c;
                  break;
                case "details":
                  ht("toggle", t), u = c;
                  break;
                case "input":
                  Ne(t, c), u = Se(t, c), ht("invalid", t);
                  break;
                case "option":
                  u = c;
                  break;
                case "select":
                  t._wrapperState = { wasMultiple: !!c.multiple }, u = ee({}, c, { value: void 0 }), ht("invalid", t);
                  break;
                case "textarea":
                  Ge(t, c), u = We(t, c), ht("invalid", t);
                  break;
                default:
                  u = c;
              }
              Re(r, u), O = u;
              for (h in O) if (O.hasOwnProperty(h)) {
                var q = O[h];
                h === "style" ? Me(t, q) : h === "dangerouslySetInnerHTML" ? (q = q ? q.__html : void 0, q != null && _t(t, q)) : h === "children" ? typeof q == "string" ? (r !== "textarea" || q !== "") && Mt(t, q) : typeof q == "number" && Mt(t, "" + q) : h !== "suppressContentEditableWarning" && h !== "suppressHydrationWarning" && h !== "autoFocus" && (l.hasOwnProperty(h) ? q != null && h === "onScroll" && ht("scroll", t) : q != null && $(t, h, q, _));
              }
              switch (r) {
                case "input":
                  ve(t), Fe(t, c, !1);
                  break;
                case "textarea":
                  ve(t), Xe(t);
                  break;
                case "option":
                  c.value != null && t.setAttribute("value", "" + I(c.value));
                  break;
                case "select":
                  t.multiple = !!c.multiple, h = c.value, h != null ? qe(t, !!c.multiple, h, !1) : c.defaultValue != null && qe(
                    t,
                    !!c.multiple,
                    c.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof u.onClick == "function" && (t.onclick = Da);
              }
              switch (r) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  c = !!c.autoFocus;
                  break e;
                case "img":
                  c = !0;
                  break e;
                default:
                  c = !1;
              }
            }
            c && (s.flags |= 4);
          }
          s.ref !== null && (s.flags |= 512, s.flags |= 2097152);
        }
        return Yt(s), null;
      case 6:
        if (t && s.stateNode != null) xm(t, s, t.memoizedProps, c);
        else {
          if (typeof c != "string" && s.stateNode === null) throw Error(i(166));
          if (r = Js(Tr.current), Js(Zn.current), Ha(s)) {
            if (c = s.stateNode, r = s.memoizedProps, c[Xn] = s, (h = c.nodeValue !== r) && (t = vn, t !== null)) switch (t.tag) {
              case 3:
                Ia(c.nodeValue, r, (t.mode & 1) !== 0);
                break;
              case 5:
                t.memoizedProps.suppressHydrationWarning !== !0 && Ia(c.nodeValue, r, (t.mode & 1) !== 0);
            }
            h && (s.flags |= 4);
          } else c = (r.nodeType === 9 ? r : r.ownerDocument).createTextNode(c), c[Xn] = s, s.stateNode = c;
        }
        return Yt(s), null;
      case 13:
        if (gt(xt), c = s.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (yt && yn !== null && (s.mode & 1) !== 0 && (s.flags & 128) === 0) _f(), Ti(), s.flags |= 98560, h = !1;
          else if (h = Ha(s), c !== null && c.dehydrated !== null) {
            if (t === null) {
              if (!h) throw Error(i(318));
              if (h = s.memoizedState, h = h !== null ? h.dehydrated : null, !h) throw Error(i(317));
              h[Xn] = s;
            } else Ti(), (s.flags & 128) === 0 && (s.memoizedState = null), s.flags |= 4;
            Yt(s), h = !1;
          } else Dn !== null && (ed(Dn), Dn = null), h = !0;
          if (!h) return s.flags & 65536 ? s : null;
        }
        return (s.flags & 128) !== 0 ? (s.lanes = r, s) : (c = c !== null, c !== (t !== null && t.memoizedState !== null) && c && (s.child.flags |= 8192, (s.mode & 1) !== 0 && (t === null || (xt.current & 1) !== 0 ? Rt === 0 && (Rt = 3) : sd())), s.updateQueue !== null && (s.flags |= 4), Yt(s), null);
      case 4:
        return ji(), zc(t, s), t === null && Sr(s.stateNode.containerInfo), Yt(s), null;
      case 10:
        return vc(s.type._context), Yt(s), null;
      case 17:
        return cn(s.type) && Va(), Yt(s), null;
      case 19:
        if (gt(xt), h = s.memoizedState, h === null) return Yt(s), null;
        if (c = (s.flags & 128) !== 0, _ = h.rendering, _ === null) if (c) Ir(h, !1);
        else {
          if (Rt !== 0 || t !== null && (t.flags & 128) !== 0) for (t = s.child; t !== null; ) {
            if (_ = Qa(t), _ !== null) {
              for (s.flags |= 128, Ir(h, !1), c = _.updateQueue, c !== null && (s.updateQueue = c, s.flags |= 4), s.subtreeFlags = 0, c = r, r = s.child; r !== null; ) h = r, t = c, h.flags &= 14680066, _ = h.alternate, _ === null ? (h.childLanes = 0, h.lanes = t, h.child = null, h.subtreeFlags = 0, h.memoizedProps = null, h.memoizedState = null, h.updateQueue = null, h.dependencies = null, h.stateNode = null) : (h.childLanes = _.childLanes, h.lanes = _.lanes, h.child = _.child, h.subtreeFlags = 0, h.deletions = null, h.memoizedProps = _.memoizedProps, h.memoizedState = _.memoizedState, h.updateQueue = _.updateQueue, h.type = _.type, t = _.dependencies, h.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }), r = r.sibling;
              return pt(xt, xt.current & 1 | 2), s.child;
            }
            t = t.sibling;
          }
          h.tail !== null && dt() > Vi && (s.flags |= 128, c = !0, Ir(h, !1), s.lanes = 4194304);
        }
        else {
          if (!c) if (t = Qa(_), t !== null) {
            if (s.flags |= 128, c = !0, r = t.updateQueue, r !== null && (s.updateQueue = r, s.flags |= 4), Ir(h, !0), h.tail === null && h.tailMode === "hidden" && !_.alternate && !yt) return Yt(s), null;
          } else 2 * dt() - h.renderingStartTime > Vi && r !== 1073741824 && (s.flags |= 128, c = !0, Ir(h, !1), s.lanes = 4194304);
          h.isBackwards ? (_.sibling = s.child, s.child = _) : (r = h.last, r !== null ? r.sibling = _ : s.child = _, h.last = _);
        }
        return h.tail !== null ? (s = h.tail, h.rendering = s, h.tail = s.sibling, h.renderingStartTime = dt(), s.sibling = null, r = xt.current, pt(xt, c ? r & 1 | 2 : r & 1), s) : (Yt(s), null);
      case 22:
      case 23:
        return nd(), c = s.memoizedState !== null, t !== null && t.memoizedState !== null !== c && (s.flags |= 8192), c && (s.mode & 1) !== 0 ? (bn & 1073741824) !== 0 && (Yt(s), s.subtreeFlags & 6 && (s.flags |= 8192)) : Yt(s), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(i(156, s.tag));
  }
  function rb(t, s) {
    switch (uc(s), s.tag) {
      case 1:
        return cn(s.type) && Va(), t = s.flags, t & 65536 ? (s.flags = t & -65537 | 128, s) : null;
      case 3:
        return ji(), gt(ln), gt(Gt), Sc(), t = s.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (s.flags = t & -65537 | 128, s) : null;
      case 5:
        return wc(s), null;
      case 13:
        if (gt(xt), t = s.memoizedState, t !== null && t.dehydrated !== null) {
          if (s.alternate === null) throw Error(i(340));
          Ti();
        }
        return t = s.flags, t & 65536 ? (s.flags = t & -65537 | 128, s) : null;
      case 19:
        return gt(xt), null;
      case 4:
        return ji(), null;
      case 10:
        return vc(s.type._context), null;
      case 22:
      case 23:
        return nd(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var ro = !1, Qt = !1, ab = typeof WeakSet == "function" ? WeakSet : Set, $e = null;
  function Di(t, s) {
    var r = t.ref;
    if (r !== null) if (typeof r == "function") try {
      r(null);
    } catch (c) {
      $t(t, s, c);
    }
    else r.current = null;
  }
  function Hc(t, s, r) {
    try {
      r();
    } catch (c) {
      $t(t, s, c);
    }
  }
  var km = !1;
  function ob(t, s) {
    if (nc = $a, t = Zp(), Kl(t)) {
      if ("selectionStart" in t) var r = { start: t.selectionStart, end: t.selectionEnd };
      else e: {
        r = (r = t.ownerDocument) && r.defaultView || window;
        var c = r.getSelection && r.getSelection();
        if (c && c.rangeCount !== 0) {
          r = c.anchorNode;
          var u = c.anchorOffset, h = c.focusNode;
          c = c.focusOffset;
          try {
            r.nodeType, h.nodeType;
          } catch {
            r = null;
            break e;
          }
          var _ = 0, O = -1, q = -1, Q = 0, ue = 0, fe = t, de = null;
          t: for (; ; ) {
            for (var _e; fe !== r || u !== 0 && fe.nodeType !== 3 || (O = _ + u), fe !== h || c !== 0 && fe.nodeType !== 3 || (q = _ + c), fe.nodeType === 3 && (_ += fe.nodeValue.length), (_e = fe.firstChild) !== null; )
              de = fe, fe = _e;
            for (; ; ) {
              if (fe === t) break t;
              if (de === r && ++Q === u && (O = _), de === h && ++ue === c && (q = _), (_e = fe.nextSibling) !== null) break;
              fe = de, de = fe.parentNode;
            }
            fe = _e;
          }
          r = O === -1 || q === -1 ? null : { start: O, end: q };
        } else r = null;
      }
      r = r || { start: 0, end: 0 };
    } else r = null;
    for (sc = { focusedElem: t, selectionRange: r }, $a = !1, $e = s; $e !== null; ) if (s = $e, t = s.child, (s.subtreeFlags & 1028) !== 0 && t !== null) t.return = s, $e = t;
    else for (; $e !== null; ) {
      s = $e;
      try {
        var Ee = s.alternate;
        if ((s.flags & 1024) !== 0) switch (s.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Ee !== null) {
              var Le = Ee.memoizedProps, Ct = Ee.memoizedState, K = s.stateNode, W = K.getSnapshotBeforeUpdate(s.elementType === s.type ? Le : On(s.type, Le), Ct);
              K.__reactInternalSnapshotBeforeUpdate = W;
            }
            break;
          case 3:
            var Y = s.stateNode.containerInfo;
            Y.nodeType === 1 ? Y.textContent = "" : Y.nodeType === 9 && Y.documentElement && Y.removeChild(Y.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(i(163));
        }
      } catch (he) {
        $t(s, s.return, he);
      }
      if (t = s.sibling, t !== null) {
        t.return = s.return, $e = t;
        break;
      }
      $e = s.return;
    }
    return Ee = km, km = !1, Ee;
  }
  function Dr(t, s, r) {
    var c = s.updateQueue;
    if (c = c !== null ? c.lastEffect : null, c !== null) {
      var u = c = c.next;
      do {
        if ((u.tag & t) === t) {
          var h = u.destroy;
          u.destroy = void 0, h !== void 0 && Hc(s, r, h);
        }
        u = u.next;
      } while (u !== c);
    }
  }
  function ao(t, s) {
    if (s = s.updateQueue, s = s !== null ? s.lastEffect : null, s !== null) {
      var r = s = s.next;
      do {
        if ((r.tag & t) === t) {
          var c = r.create;
          r.destroy = c();
        }
        r = r.next;
      } while (r !== s);
    }
  }
  function Uc(t) {
    var s = t.ref;
    if (s !== null) {
      var r = t.stateNode;
      switch (t.tag) {
        case 5:
          t = r;
          break;
        default:
          t = r;
      }
      typeof s == "function" ? s(t) : s.current = t;
    }
  }
  function wm(t) {
    var s = t.alternate;
    s !== null && (t.alternate = null, wm(s)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (s = t.stateNode, s !== null && (delete s[Xn], delete s[Cr], delete s[oc], delete s[z1], delete s[H1])), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  function _m(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 4;
  }
  function Sm(t) {
    e: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || _m(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.flags & 2 || t.child === null || t.tag === 4) continue e;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Wc(t, s, r) {
    var c = t.tag;
    if (c === 5 || c === 6) t = t.stateNode, s ? r.nodeType === 8 ? r.parentNode.insertBefore(t, s) : r.insertBefore(t, s) : (r.nodeType === 8 ? (s = r.parentNode, s.insertBefore(t, r)) : (s = r, s.appendChild(t)), r = r._reactRootContainer, r != null || s.onclick !== null || (s.onclick = Da));
    else if (c !== 4 && (t = t.child, t !== null)) for (Wc(t, s, r), t = t.sibling; t !== null; ) Wc(t, s, r), t = t.sibling;
  }
  function Gc(t, s, r) {
    var c = t.tag;
    if (c === 5 || c === 6) t = t.stateNode, s ? r.insertBefore(t, s) : r.appendChild(t);
    else if (c !== 4 && (t = t.child, t !== null)) for (Gc(t, s, r), t = t.sibling; t !== null; ) Gc(t, s, r), t = t.sibling;
  }
  var Ft = null, Vn = !1;
  function js(t, s, r) {
    for (r = r.child; r !== null; ) $m(t, s, r), r = r.sibling;
  }
  function $m(t, s, r) {
    if (Qn && typeof Qn.onCommitFiberUnmount == "function") try {
      Qn.onCommitFiberUnmount(ba, r);
    } catch {
    }
    switch (r.tag) {
      case 5:
        Qt || Di(r, s);
      case 6:
        var c = Ft, u = Vn;
        Ft = null, js(t, s, r), Ft = c, Vn = u, Ft !== null && (Vn ? (t = Ft, r = r.stateNode, t.nodeType === 8 ? t.parentNode.removeChild(r) : t.removeChild(r)) : Ft.removeChild(r.stateNode));
        break;
      case 18:
        Ft !== null && (Vn ? (t = Ft, r = r.stateNode, t.nodeType === 8 ? ac(t.parentNode, r) : t.nodeType === 1 && ac(t, r), hr(t)) : ac(Ft, r.stateNode));
        break;
      case 4:
        c = Ft, u = Vn, Ft = r.stateNode.containerInfo, Vn = !0, js(t, s, r), Ft = c, Vn = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Qt && (c = r.updateQueue, c !== null && (c = c.lastEffect, c !== null))) {
          u = c = c.next;
          do {
            var h = u, _ = h.destroy;
            h = h.tag, _ !== void 0 && ((h & 2) !== 0 || (h & 4) !== 0) && Hc(r, s, _), u = u.next;
          } while (u !== c);
        }
        js(t, s, r);
        break;
      case 1:
        if (!Qt && (Di(r, s), c = r.stateNode, typeof c.componentWillUnmount == "function")) try {
          c.props = r.memoizedProps, c.state = r.memoizedState, c.componentWillUnmount();
        } catch (O) {
          $t(r, s, O);
        }
        js(t, s, r);
        break;
      case 21:
        js(t, s, r);
        break;
      case 22:
        r.mode & 1 ? (Qt = (c = Qt) || r.memoizedState !== null, js(t, s, r), Qt = c) : js(t, s, r);
        break;
      default:
        js(t, s, r);
    }
  }
  function Cm(t) {
    var s = t.updateQueue;
    if (s !== null) {
      t.updateQueue = null;
      var r = t.stateNode;
      r === null && (r = t.stateNode = new ab()), s.forEach(function(c) {
        var u = gb.bind(null, t, c);
        r.has(c) || (r.add(c), c.then(u, u));
      });
    }
  }
  function Bn(t, s) {
    var r = s.deletions;
    if (r !== null) for (var c = 0; c < r.length; c++) {
      var u = r[c];
      try {
        var h = t, _ = s, O = _;
        e: for (; O !== null; ) {
          switch (O.tag) {
            case 5:
              Ft = O.stateNode, Vn = !1;
              break e;
            case 3:
              Ft = O.stateNode.containerInfo, Vn = !0;
              break e;
            case 4:
              Ft = O.stateNode.containerInfo, Vn = !0;
              break e;
          }
          O = O.return;
        }
        if (Ft === null) throw Error(i(160));
        $m(h, _, u), Ft = null, Vn = !1;
        var q = u.alternate;
        q !== null && (q.return = null), u.return = null;
      } catch (Q) {
        $t(u, s, Q);
      }
    }
    if (s.subtreeFlags & 12854) for (s = s.child; s !== null; ) Em(s, t), s = s.sibling;
  }
  function Em(t, s) {
    var r = t.alternate, c = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Bn(s, t), es(t), c & 4) {
          try {
            Dr(3, t, t.return), ao(3, t);
          } catch (Le) {
            $t(t, t.return, Le);
          }
          try {
            Dr(5, t, t.return);
          } catch (Le) {
            $t(t, t.return, Le);
          }
        }
        break;
      case 1:
        Bn(s, t), es(t), c & 512 && r !== null && Di(r, r.return);
        break;
      case 5:
        if (Bn(s, t), es(t), c & 512 && r !== null && Di(r, r.return), t.flags & 32) {
          var u = t.stateNode;
          try {
            Mt(u, "");
          } catch (Le) {
            $t(t, t.return, Le);
          }
        }
        if (c & 4 && (u = t.stateNode, u != null)) {
          var h = t.memoizedProps, _ = r !== null ? r.memoizedProps : h, O = t.type, q = t.updateQueue;
          if (t.updateQueue = null, q !== null) try {
            O === "input" && h.type === "radio" && h.name != null && we(u, h), ut(O, _);
            var Q = ut(O, h);
            for (_ = 0; _ < q.length; _ += 2) {
              var ue = q[_], fe = q[_ + 1];
              ue === "style" ? Me(u, fe) : ue === "dangerouslySetInnerHTML" ? _t(u, fe) : ue === "children" ? Mt(u, fe) : $(u, ue, fe, Q);
            }
            switch (O) {
              case "input":
                Ze(u, h);
                break;
              case "textarea":
                Be(u, h);
                break;
              case "select":
                var de = u._wrapperState.wasMultiple;
                u._wrapperState.wasMultiple = !!h.multiple;
                var _e = h.value;
                _e != null ? qe(u, !!h.multiple, _e, !1) : de !== !!h.multiple && (h.defaultValue != null ? qe(
                  u,
                  !!h.multiple,
                  h.defaultValue,
                  !0
                ) : qe(u, !!h.multiple, h.multiple ? [] : "", !1));
            }
            u[Cr] = h;
          } catch (Le) {
            $t(t, t.return, Le);
          }
        }
        break;
      case 6:
        if (Bn(s, t), es(t), c & 4) {
          if (t.stateNode === null) throw Error(i(162));
          u = t.stateNode, h = t.memoizedProps;
          try {
            u.nodeValue = h;
          } catch (Le) {
            $t(t, t.return, Le);
          }
        }
        break;
      case 3:
        if (Bn(s, t), es(t), c & 4 && r !== null && r.memoizedState.isDehydrated) try {
          hr(s.containerInfo);
        } catch (Le) {
          $t(t, t.return, Le);
        }
        break;
      case 4:
        Bn(s, t), es(t);
        break;
      case 13:
        Bn(s, t), es(t), u = t.child, u.flags & 8192 && (h = u.memoizedState !== null, u.stateNode.isHidden = h, !h || u.alternate !== null && u.alternate.memoizedState !== null || (Qc = dt())), c & 4 && Cm(t);
        break;
      case 22:
        if (ue = r !== null && r.memoizedState !== null, t.mode & 1 ? (Qt = (Q = Qt) || ue, Bn(s, t), Qt = Q) : Bn(s, t), es(t), c & 8192) {
          if (Q = t.memoizedState !== null, (t.stateNode.isHidden = Q) && !ue && (t.mode & 1) !== 0) for ($e = t, ue = t.child; ue !== null; ) {
            for (fe = $e = ue; $e !== null; ) {
              switch (de = $e, _e = de.child, de.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Dr(4, de, de.return);
                  break;
                case 1:
                  Di(de, de.return);
                  var Ee = de.stateNode;
                  if (typeof Ee.componentWillUnmount == "function") {
                    c = de, r = de.return;
                    try {
                      s = c, Ee.props = s.memoizedProps, Ee.state = s.memoizedState, Ee.componentWillUnmount();
                    } catch (Le) {
                      $t(c, r, Le);
                    }
                  }
                  break;
                case 5:
                  Di(de, de.return);
                  break;
                case 22:
                  if (de.memoizedState !== null) {
                    Lm(fe);
                    continue;
                  }
              }
              _e !== null ? (_e.return = de, $e = _e) : Lm(fe);
            }
            ue = ue.sibling;
          }
          e: for (ue = null, fe = t; ; ) {
            if (fe.tag === 5) {
              if (ue === null) {
                ue = fe;
                try {
                  u = fe.stateNode, Q ? (h = u.style, typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none") : (O = fe.stateNode, q = fe.memoizedProps.style, _ = q != null && q.hasOwnProperty("display") ? q.display : null, O.style.display = je("display", _));
                } catch (Le) {
                  $t(t, t.return, Le);
                }
              }
            } else if (fe.tag === 6) {
              if (ue === null) try {
                fe.stateNode.nodeValue = Q ? "" : fe.memoizedProps;
              } catch (Le) {
                $t(t, t.return, Le);
              }
            } else if ((fe.tag !== 22 && fe.tag !== 23 || fe.memoizedState === null || fe === t) && fe.child !== null) {
              fe.child.return = fe, fe = fe.child;
              continue;
            }
            if (fe === t) break e;
            for (; fe.sibling === null; ) {
              if (fe.return === null || fe.return === t) break e;
              ue === fe && (ue = null), fe = fe.return;
            }
            ue === fe && (ue = null), fe.sibling.return = fe.return, fe = fe.sibling;
          }
        }
        break;
      case 19:
        Bn(s, t), es(t), c & 4 && Cm(t);
        break;
      case 21:
        break;
      default:
        Bn(
          s,
          t
        ), es(t);
    }
  }
  function es(t) {
    var s = t.flags;
    if (s & 2) {
      try {
        e: {
          for (var r = t.return; r !== null; ) {
            if (_m(r)) {
              var c = r;
              break e;
            }
            r = r.return;
          }
          throw Error(i(160));
        }
        switch (c.tag) {
          case 5:
            var u = c.stateNode;
            c.flags & 32 && (Mt(u, ""), c.flags &= -33);
            var h = Sm(t);
            Gc(t, h, u);
            break;
          case 3:
          case 4:
            var _ = c.stateNode.containerInfo, O = Sm(t);
            Wc(t, O, _);
            break;
          default:
            throw Error(i(161));
        }
      } catch (q) {
        $t(t, t.return, q);
      }
      t.flags &= -3;
    }
    s & 4096 && (t.flags &= -4097);
  }
  function lb(t, s, r) {
    $e = t, Mm(t);
  }
  function Mm(t, s, r) {
    for (var c = (t.mode & 1) !== 0; $e !== null; ) {
      var u = $e, h = u.child;
      if (u.tag === 22 && c) {
        var _ = u.memoizedState !== null || ro;
        if (!_) {
          var O = u.alternate, q = O !== null && O.memoizedState !== null || Qt;
          O = ro;
          var Q = Qt;
          if (ro = _, (Qt = q) && !Q) for ($e = u; $e !== null; ) _ = $e, q = _.child, _.tag === 22 && _.memoizedState !== null ? Tm(u) : q !== null ? (q.return = _, $e = q) : Tm(u);
          for (; h !== null; ) $e = h, Mm(h), h = h.sibling;
          $e = u, ro = O, Qt = Q;
        }
        Pm(t);
      } else (u.subtreeFlags & 8772) !== 0 && h !== null ? (h.return = u, $e = h) : Pm(t);
    }
  }
  function Pm(t) {
    for (; $e !== null; ) {
      var s = $e;
      if ((s.flags & 8772) !== 0) {
        var r = s.alternate;
        try {
          if ((s.flags & 8772) !== 0) switch (s.tag) {
            case 0:
            case 11:
            case 15:
              Qt || ao(5, s);
              break;
            case 1:
              var c = s.stateNode;
              if (s.flags & 4 && !Qt) if (r === null) c.componentDidMount();
              else {
                var u = s.elementType === s.type ? r.memoizedProps : On(s.type, r.memoizedProps);
                c.componentDidUpdate(u, r.memoizedState, c.__reactInternalSnapshotBeforeUpdate);
              }
              var h = s.updateQueue;
              h !== null && Lf(s, h, c);
              break;
            case 3:
              var _ = s.updateQueue;
              if (_ !== null) {
                if (r = null, s.child !== null) switch (s.child.tag) {
                  case 5:
                    r = s.child.stateNode;
                    break;
                  case 1:
                    r = s.child.stateNode;
                }
                Lf(s, _, r);
              }
              break;
            case 5:
              var O = s.stateNode;
              if (r === null && s.flags & 4) {
                r = O;
                var q = s.memoizedProps;
                switch (s.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    q.autoFocus && r.focus();
                    break;
                  case "img":
                    q.src && (r.src = q.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (s.memoizedState === null) {
                var Q = s.alternate;
                if (Q !== null) {
                  var ue = Q.memoizedState;
                  if (ue !== null) {
                    var fe = ue.dehydrated;
                    fe !== null && hr(fe);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(i(163));
          }
          Qt || s.flags & 512 && Uc(s);
        } catch (de) {
          $t(s, s.return, de);
        }
      }
      if (s === t) {
        $e = null;
        break;
      }
      if (r = s.sibling, r !== null) {
        r.return = s.return, $e = r;
        break;
      }
      $e = s.return;
    }
  }
  function Lm(t) {
    for (; $e !== null; ) {
      var s = $e;
      if (s === t) {
        $e = null;
        break;
      }
      var r = s.sibling;
      if (r !== null) {
        r.return = s.return, $e = r;
        break;
      }
      $e = s.return;
    }
  }
  function Tm(t) {
    for (; $e !== null; ) {
      var s = $e;
      try {
        switch (s.tag) {
          case 0:
          case 11:
          case 15:
            var r = s.return;
            try {
              ao(4, s);
            } catch (q) {
              $t(s, r, q);
            }
            break;
          case 1:
            var c = s.stateNode;
            if (typeof c.componentDidMount == "function") {
              var u = s.return;
              try {
                c.componentDidMount();
              } catch (q) {
                $t(s, u, q);
              }
            }
            var h = s.return;
            try {
              Uc(s);
            } catch (q) {
              $t(s, h, q);
            }
            break;
          case 5:
            var _ = s.return;
            try {
              Uc(s);
            } catch (q) {
              $t(s, _, q);
            }
        }
      } catch (q) {
        $t(s, s.return, q);
      }
      if (s === t) {
        $e = null;
        break;
      }
      var O = s.sibling;
      if (O !== null) {
        O.return = s.return, $e = O;
        break;
      }
      $e = s.return;
    }
  }
  var cb = Math.ceil, oo = S.ReactCurrentDispatcher, Kc = S.ReactCurrentOwner, Pn = S.ReactCurrentBatchConfig, Je = 0, Dt = null, Pt = null, qt = 0, bn = 0, Oi = Ls(0), Rt = 0, Or = null, ti = 0, lo = 0, Yc = 0, Vr = null, un = null, Qc = 0, Vi = 1 / 0, fs = null, co = !1, Xc = null, Is = null, uo = !1, Ds = null, po = 0, Br = 0, Zc = null, fo = -1, mo = 0;
  function tn() {
    return (Je & 6) !== 0 ? dt() : fo !== -1 ? fo : fo = dt();
  }
  function Os(t) {
    return (t.mode & 1) === 0 ? 1 : (Je & 2) !== 0 && qt !== 0 ? qt & -qt : W1.transition !== null ? (mo === 0 && (mo = _p()), mo) : (t = rt, t !== 0 || (t = window.event, t = t === void 0 ? 16 : Ap(t.type)), t);
  }
  function Fn(t, s, r, c) {
    if (50 < Br) throw Br = 0, Zc = null, Error(i(185));
    dr(t, r, c), ((Je & 2) === 0 || t !== Dt) && (t === Dt && ((Je & 2) === 0 && (lo |= r), Rt === 4 && Vs(t, qt)), pn(t, c), r === 1 && Je === 0 && (s.mode & 1) === 0 && (Vi = dt() + 500, Fa && As()));
  }
  function pn(t, s) {
    var r = t.callbackNode;
    W0(t, s);
    var c = wa(t, t === Dt ? qt : 0);
    if (c === 0) r !== null && Gs(r), t.callbackNode = null, t.callbackPriority = 0;
    else if (s = c & -c, t.callbackPriority !== s) {
      if (r != null && Gs(r), s === 1) t.tag === 0 ? U1(Rm.bind(null, t)) : yf(Rm.bind(null, t)), F1(function() {
        (Je & 6) === 0 && As();
      }), r = null;
      else {
        switch (Sp(c)) {
          case 1:
            r = yi;
            break;
          case 4:
            r = kp;
            break;
          case 16:
            r = ya;
            break;
          case 536870912:
            r = wp;
            break;
          default:
            r = ya;
        }
        r = Fm(r, Am.bind(null, t));
      }
      t.callbackPriority = s, t.callbackNode = r;
    }
  }
  function Am(t, s) {
    if (fo = -1, mo = 0, (Je & 6) !== 0) throw Error(i(327));
    var r = t.callbackNode;
    if (Bi() && t.callbackNode !== r) return null;
    var c = wa(t, t === Dt ? qt : 0);
    if (c === 0) return null;
    if ((c & 30) !== 0 || (c & t.expiredLanes) !== 0 || s) s = ho(t, c);
    else {
      s = c;
      var u = Je;
      Je |= 2;
      var h = jm();
      (Dt !== t || qt !== s) && (fs = null, Vi = dt() + 500, si(t, s));
      do
        try {
          pb();
          break;
        } catch (O) {
          Nm(t, O);
        }
      while (!0);
      gc(), oo.current = h, Je = u, Pt !== null ? s = 0 : (Dt = null, qt = 0, s = Rt);
    }
    if (s !== 0) {
      if (s === 2 && (u = Al(t), u !== 0 && (c = u, s = Jc(t, u))), s === 1) throw r = Or, si(t, 0), Vs(t, c), pn(t, dt()), r;
      if (s === 6) Vs(t, c);
      else {
        if (u = t.current.alternate, (c & 30) === 0 && !db(u) && (s = ho(t, c), s === 2 && (h = Al(t), h !== 0 && (c = h, s = Jc(t, h))), s === 1)) throw r = Or, si(t, 0), Vs(t, c), pn(t, dt()), r;
        switch (t.finishedWork = u, t.finishedLanes = c, s) {
          case 0:
          case 1:
            throw Error(i(345));
          case 2:
            ii(t, un, fs);
            break;
          case 3:
            if (Vs(t, c), (c & 130023424) === c && (s = Qc + 500 - dt(), 10 < s)) {
              if (wa(t, 0) !== 0) break;
              if (u = t.suspendedLanes, (u & c) !== c) {
                tn(), t.pingedLanes |= t.suspendedLanes & u;
                break;
              }
              t.timeoutHandle = rc(ii.bind(null, t, un, fs), s);
              break;
            }
            ii(t, un, fs);
            break;
          case 4:
            if (Vs(t, c), (c & 4194240) === c) break;
            for (s = t.eventTimes, u = -1; 0 < c; ) {
              var _ = 31 - jn(c);
              h = 1 << _, _ = s[_], _ > u && (u = _), c &= ~h;
            }
            if (c = u, c = dt() - c, c = (120 > c ? 120 : 480 > c ? 480 : 1080 > c ? 1080 : 1920 > c ? 1920 : 3e3 > c ? 3e3 : 4320 > c ? 4320 : 1960 * cb(c / 1960)) - c, 10 < c) {
              t.timeoutHandle = rc(ii.bind(null, t, un, fs), c);
              break;
            }
            ii(t, un, fs);
            break;
          case 5:
            ii(t, un, fs);
            break;
          default:
            throw Error(i(329));
        }
      }
    }
    return pn(t, dt()), t.callbackNode === r ? Am.bind(null, t) : null;
  }
  function Jc(t, s) {
    var r = Vr;
    return t.current.memoizedState.isDehydrated && (si(t, s).flags |= 256), t = ho(t, s), t !== 2 && (s = un, un = r, s !== null && ed(s)), t;
  }
  function ed(t) {
    un === null ? un = t : un.push.apply(un, t);
  }
  function db(t) {
    for (var s = t; ; ) {
      if (s.flags & 16384) {
        var r = s.updateQueue;
        if (r !== null && (r = r.stores, r !== null)) for (var c = 0; c < r.length; c++) {
          var u = r[c], h = u.getSnapshot;
          u = u.value;
          try {
            if (!In(h(), u)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (r = s.child, s.subtreeFlags & 16384 && r !== null) r.return = s, s = r;
      else {
        if (s === t) break;
        for (; s.sibling === null; ) {
          if (s.return === null || s.return === t) return !0;
          s = s.return;
        }
        s.sibling.return = s.return, s = s.sibling;
      }
    }
    return !0;
  }
  function Vs(t, s) {
    for (s &= ~Yc, s &= ~lo, t.suspendedLanes |= s, t.pingedLanes &= ~s, t = t.expirationTimes; 0 < s; ) {
      var r = 31 - jn(s), c = 1 << r;
      t[r] = -1, s &= ~c;
    }
  }
  function Rm(t) {
    if ((Je & 6) !== 0) throw Error(i(327));
    Bi();
    var s = wa(t, 0);
    if ((s & 1) === 0) return pn(t, dt()), null;
    var r = ho(t, s);
    if (t.tag !== 0 && r === 2) {
      var c = Al(t);
      c !== 0 && (s = c, r = Jc(t, c));
    }
    if (r === 1) throw r = Or, si(t, 0), Vs(t, s), pn(t, dt()), r;
    if (r === 6) throw Error(i(345));
    return t.finishedWork = t.current.alternate, t.finishedLanes = s, ii(t, un, fs), pn(t, dt()), null;
  }
  function td(t, s) {
    var r = Je;
    Je |= 1;
    try {
      return t(s);
    } finally {
      Je = r, Je === 0 && (Vi = dt() + 500, Fa && As());
    }
  }
  function ni(t) {
    Ds !== null && Ds.tag === 0 && (Je & 6) === 0 && Bi();
    var s = Je;
    Je |= 1;
    var r = Pn.transition, c = rt;
    try {
      if (Pn.transition = null, rt = 1, t) return t();
    } finally {
      rt = c, Pn.transition = r, Je = s, (Je & 6) === 0 && As();
    }
  }
  function nd() {
    bn = Oi.current, gt(Oi);
  }
  function si(t, s) {
    t.finishedWork = null, t.finishedLanes = 0;
    var r = t.timeoutHandle;
    if (r !== -1 && (t.timeoutHandle = -1, B1(r)), Pt !== null) for (r = Pt.return; r !== null; ) {
      var c = r;
      switch (uc(c), c.tag) {
        case 1:
          c = c.type.childContextTypes, c != null && Va();
          break;
        case 3:
          ji(), gt(ln), gt(Gt), Sc();
          break;
        case 5:
          wc(c);
          break;
        case 4:
          ji();
          break;
        case 13:
          gt(xt);
          break;
        case 19:
          gt(xt);
          break;
        case 10:
          vc(c.type._context);
          break;
        case 22:
        case 23:
          nd();
      }
      r = r.return;
    }
    if (Dt = t, Pt = t = Bs(t.current, null), qt = bn = s, Rt = 0, Or = null, Yc = lo = ti = 0, un = Vr = null, Zs !== null) {
      for (s = 0; s < Zs.length; s++) if (r = Zs[s], c = r.interleaved, c !== null) {
        r.interleaved = null;
        var u = c.next, h = r.pending;
        if (h !== null) {
          var _ = h.next;
          h.next = u, c.next = _;
        }
        r.pending = c;
      }
      Zs = null;
    }
    return t;
  }
  function Nm(t, s) {
    do {
      var r = Pt;
      try {
        if (gc(), Xa.current = to, Za) {
          for (var c = kt.memoizedState; c !== null; ) {
            var u = c.queue;
            u !== null && (u.pending = null), c = c.next;
          }
          Za = !1;
        }
        if (ei = 0, It = At = kt = null, Ar = !1, Rr = 0, Kc.current = null, r === null || r.return === null) {
          Rt = 1, Or = s, Pt = null;
          break;
        }
        e: {
          var h = t, _ = r.return, O = r, q = s;
          if (s = qt, O.flags |= 32768, q !== null && typeof q == "object" && typeof q.then == "function") {
            var Q = q, ue = O, fe = ue.tag;
            if ((ue.mode & 1) === 0 && (fe === 0 || fe === 11 || fe === 15)) {
              var de = ue.alternate;
              de ? (ue.updateQueue = de.updateQueue, ue.memoizedState = de.memoizedState, ue.lanes = de.lanes) : (ue.updateQueue = null, ue.memoizedState = null);
            }
            var _e = rm(_);
            if (_e !== null) {
              _e.flags &= -257, am(_e, _, O, h, s), _e.mode & 1 && im(h, Q, s), s = _e, q = Q;
              var Ee = s.updateQueue;
              if (Ee === null) {
                var Le = /* @__PURE__ */ new Set();
                Le.add(q), s.updateQueue = Le;
              } else Ee.add(q);
              break e;
            } else {
              if ((s & 1) === 0) {
                im(h, Q, s), sd();
                break e;
              }
              q = Error(i(426));
            }
          } else if (yt && O.mode & 1) {
            var Ct = rm(_);
            if (Ct !== null) {
              (Ct.flags & 65536) === 0 && (Ct.flags |= 256), am(Ct, _, O, h, s), mc(Ii(q, O));
              break e;
            }
          }
          h = q = Ii(q, O), Rt !== 4 && (Rt = 2), Vr === null ? Vr = [h] : Vr.push(h), h = _;
          do {
            switch (h.tag) {
              case 3:
                h.flags |= 65536, s &= -s, h.lanes |= s;
                var K = nm(h, q, s);
                Pf(h, K);
                break e;
              case 1:
                O = q;
                var W = h.type, Y = h.stateNode;
                if ((h.flags & 128) === 0 && (typeof W.getDerivedStateFromError == "function" || Y !== null && typeof Y.componentDidCatch == "function" && (Is === null || !Is.has(Y)))) {
                  h.flags |= 65536, s &= -s, h.lanes |= s;
                  var he = sm(h, O, s);
                  Pf(h, he);
                  break e;
                }
            }
            h = h.return;
          } while (h !== null);
        }
        Dm(r);
      } catch (Te) {
        s = Te, Pt === r && r !== null && (Pt = r = r.return);
        continue;
      }
      break;
    } while (!0);
  }
  function jm() {
    var t = oo.current;
    return oo.current = to, t === null ? to : t;
  }
  function sd() {
    (Rt === 0 || Rt === 3 || Rt === 2) && (Rt = 4), Dt === null || (ti & 268435455) === 0 && (lo & 268435455) === 0 || Vs(Dt, qt);
  }
  function ho(t, s) {
    var r = Je;
    Je |= 2;
    var c = jm();
    (Dt !== t || qt !== s) && (fs = null, si(t, s));
    do
      try {
        ub();
        break;
      } catch (u) {
        Nm(t, u);
      }
    while (!0);
    if (gc(), Je = r, oo.current = c, Pt !== null) throw Error(i(261));
    return Dt = null, qt = 0, Rt;
  }
  function ub() {
    for (; Pt !== null; ) Im(Pt);
  }
  function pb() {
    for (; Pt !== null && !or(); ) Im(Pt);
  }
  function Im(t) {
    var s = Bm(t.alternate, t, bn);
    t.memoizedProps = t.pendingProps, s === null ? Dm(t) : Pt = s, Kc.current = null;
  }
  function Dm(t) {
    var s = t;
    do {
      var r = s.alternate;
      if (t = s.return, (s.flags & 32768) === 0) {
        if (r = ib(r, s, bn), r !== null) {
          Pt = r;
          return;
        }
      } else {
        if (r = rb(r, s), r !== null) {
          r.flags &= 32767, Pt = r;
          return;
        }
        if (t !== null) t.flags |= 32768, t.subtreeFlags = 0, t.deletions = null;
        else {
          Rt = 6, Pt = null;
          return;
        }
      }
      if (s = s.sibling, s !== null) {
        Pt = s;
        return;
      }
      Pt = s = t;
    } while (s !== null);
    Rt === 0 && (Rt = 5);
  }
  function ii(t, s, r) {
    var c = rt, u = Pn.transition;
    try {
      Pn.transition = null, rt = 1, fb(t, s, r, c);
    } finally {
      Pn.transition = u, rt = c;
    }
    return null;
  }
  function fb(t, s, r, c) {
    do
      Bi();
    while (Ds !== null);
    if ((Je & 6) !== 0) throw Error(i(327));
    r = t.finishedWork;
    var u = t.finishedLanes;
    if (r === null) return null;
    if (t.finishedWork = null, t.finishedLanes = 0, r === t.current) throw Error(i(177));
    t.callbackNode = null, t.callbackPriority = 0;
    var h = r.lanes | r.childLanes;
    if (G0(t, h), t === Dt && (Pt = Dt = null, qt = 0), (r.subtreeFlags & 2064) === 0 && (r.flags & 2064) === 0 || uo || (uo = !0, Fm(ya, function() {
      return Bi(), null;
    })), h = (r.flags & 15990) !== 0, (r.subtreeFlags & 15990) !== 0 || h) {
      h = Pn.transition, Pn.transition = null;
      var _ = rt;
      rt = 1;
      var O = Je;
      Je |= 4, Kc.current = null, ob(t, r), Em(r, t), R1(sc), $a = !!nc, sc = nc = null, t.current = r, lb(r), on(), Je = O, rt = _, Pn.transition = h;
    } else t.current = r;
    if (uo && (uo = !1, Ds = t, po = u), h = t.pendingLanes, h === 0 && (Is = null), F0(r.stateNode), pn(t, dt()), s !== null) for (c = t.onRecoverableError, r = 0; r < s.length; r++) u = s[r], c(u.value, { componentStack: u.stack, digest: u.digest });
    if (co) throw co = !1, t = Xc, Xc = null, t;
    return (po & 1) !== 0 && t.tag !== 0 && Bi(), h = t.pendingLanes, (h & 1) !== 0 ? t === Zc ? Br++ : (Br = 0, Zc = t) : Br = 0, As(), null;
  }
  function Bi() {
    if (Ds !== null) {
      var t = Sp(po), s = Pn.transition, r = rt;
      try {
        if (Pn.transition = null, rt = 16 > t ? 16 : t, Ds === null) var c = !1;
        else {
          if (t = Ds, Ds = null, po = 0, (Je & 6) !== 0) throw Error(i(331));
          var u = Je;
          for (Je |= 4, $e = t.current; $e !== null; ) {
            var h = $e, _ = h.child;
            if (($e.flags & 16) !== 0) {
              var O = h.deletions;
              if (O !== null) {
                for (var q = 0; q < O.length; q++) {
                  var Q = O[q];
                  for ($e = Q; $e !== null; ) {
                    var ue = $e;
                    switch (ue.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Dr(8, ue, h);
                    }
                    var fe = ue.child;
                    if (fe !== null) fe.return = ue, $e = fe;
                    else for (; $e !== null; ) {
                      ue = $e;
                      var de = ue.sibling, _e = ue.return;
                      if (wm(ue), ue === Q) {
                        $e = null;
                        break;
                      }
                      if (de !== null) {
                        de.return = _e, $e = de;
                        break;
                      }
                      $e = _e;
                    }
                  }
                }
                var Ee = h.alternate;
                if (Ee !== null) {
                  var Le = Ee.child;
                  if (Le !== null) {
                    Ee.child = null;
                    do {
                      var Ct = Le.sibling;
                      Le.sibling = null, Le = Ct;
                    } while (Le !== null);
                  }
                }
                $e = h;
              }
            }
            if ((h.subtreeFlags & 2064) !== 0 && _ !== null) _.return = h, $e = _;
            else e: for (; $e !== null; ) {
              if (h = $e, (h.flags & 2048) !== 0) switch (h.tag) {
                case 0:
                case 11:
                case 15:
                  Dr(9, h, h.return);
              }
              var K = h.sibling;
              if (K !== null) {
                K.return = h.return, $e = K;
                break e;
              }
              $e = h.return;
            }
          }
          var W = t.current;
          for ($e = W; $e !== null; ) {
            _ = $e;
            var Y = _.child;
            if ((_.subtreeFlags & 2064) !== 0 && Y !== null) Y.return = _, $e = Y;
            else e: for (_ = W; $e !== null; ) {
              if (O = $e, (O.flags & 2048) !== 0) try {
                switch (O.tag) {
                  case 0:
                  case 11:
                  case 15:
                    ao(9, O);
                }
              } catch (Te) {
                $t(O, O.return, Te);
              }
              if (O === _) {
                $e = null;
                break e;
              }
              var he = O.sibling;
              if (he !== null) {
                he.return = O.return, $e = he;
                break e;
              }
              $e = O.return;
            }
          }
          if (Je = u, As(), Qn && typeof Qn.onPostCommitFiberRoot == "function") try {
            Qn.onPostCommitFiberRoot(ba, t);
          } catch {
          }
          c = !0;
        }
        return c;
      } finally {
        rt = r, Pn.transition = s;
      }
    }
    return !1;
  }
  function Om(t, s, r) {
    s = Ii(r, s), s = nm(t, s, 1), t = Ns(t, s, 1), s = tn(), t !== null && (dr(t, 1, s), pn(t, s));
  }
  function $t(t, s, r) {
    if (t.tag === 3) Om(t, t, r);
    else for (; s !== null; ) {
      if (s.tag === 3) {
        Om(s, t, r);
        break;
      } else if (s.tag === 1) {
        var c = s.stateNode;
        if (typeof s.type.getDerivedStateFromError == "function" || typeof c.componentDidCatch == "function" && (Is === null || !Is.has(c))) {
          t = Ii(r, t), t = sm(s, t, 1), s = Ns(s, t, 1), t = tn(), s !== null && (dr(s, 1, t), pn(s, t));
          break;
        }
      }
      s = s.return;
    }
  }
  function mb(t, s, r) {
    var c = t.pingCache;
    c !== null && c.delete(s), s = tn(), t.pingedLanes |= t.suspendedLanes & r, Dt === t && (qt & r) === r && (Rt === 4 || Rt === 3 && (qt & 130023424) === qt && 500 > dt() - Qc ? si(t, 0) : Yc |= r), pn(t, s);
  }
  function Vm(t, s) {
    s === 0 && ((t.mode & 1) === 0 ? s = 1 : (s = ka, ka <<= 1, (ka & 130023424) === 0 && (ka = 4194304)));
    var r = tn();
    t = ds(t, s), t !== null && (dr(t, s, r), pn(t, r));
  }
  function hb(t) {
    var s = t.memoizedState, r = 0;
    s !== null && (r = s.retryLane), Vm(t, r);
  }
  function gb(t, s) {
    var r = 0;
    switch (t.tag) {
      case 13:
        var c = t.stateNode, u = t.memoizedState;
        u !== null && (r = u.retryLane);
        break;
      case 19:
        c = t.stateNode;
        break;
      default:
        throw Error(i(314));
    }
    c !== null && c.delete(s), Vm(t, r);
  }
  var Bm;
  Bm = function(t, s, r) {
    if (t !== null) if (t.memoizedProps !== s.pendingProps || ln.current) dn = !0;
    else {
      if ((t.lanes & r) === 0 && (s.flags & 128) === 0) return dn = !1, sb(t, s, r);
      dn = (t.flags & 131072) !== 0;
    }
    else dn = !1, yt && (s.flags & 1048576) !== 0 && bf(s, za, s.index);
    switch (s.lanes = 0, s.tag) {
      case 2:
        var c = s.type;
        io(t, s), t = s.pendingProps;
        var u = Mi(s, Gt.current);
        Ni(s, r), u = Ec(null, s, c, t, u, r);
        var h = Mc();
        return s.flags |= 1, typeof u == "object" && u !== null && typeof u.render == "function" && u.$$typeof === void 0 ? (s.tag = 1, s.memoizedState = null, s.updateQueue = null, cn(c) ? (h = !0, Ba(s)) : h = !1, s.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, xc(s), u.updater = no, s.stateNode = u, u._reactInternals = s, Nc(s, c, t, r), s = Oc(null, s, c, !0, h, r)) : (s.tag = 0, yt && h && dc(s), en(null, s, u, r), s = s.child), s;
      case 16:
        c = s.elementType;
        e: {
          switch (io(t, s), t = s.pendingProps, u = c._init, c = u(c._payload), s.type = c, u = s.tag = yb(c), t = On(c, t), u) {
            case 0:
              s = Dc(null, s, c, t, r);
              break e;
            case 1:
              s = pm(null, s, c, t, r);
              break e;
            case 11:
              s = om(null, s, c, t, r);
              break e;
            case 14:
              s = lm(null, s, c, On(c.type, t), r);
              break e;
          }
          throw Error(i(
            306,
            c,
            ""
          ));
        }
        return s;
      case 0:
        return c = s.type, u = s.pendingProps, u = s.elementType === c ? u : On(c, u), Dc(t, s, c, u, r);
      case 1:
        return c = s.type, u = s.pendingProps, u = s.elementType === c ? u : On(c, u), pm(t, s, c, u, r);
      case 3:
        e: {
          if (fm(s), t === null) throw Error(i(387));
          c = s.pendingProps, h = s.memoizedState, u = h.element, Mf(t, s), Ya(s, c, null, r);
          var _ = s.memoizedState;
          if (c = _.element, h.isDehydrated) if (h = { element: c, isDehydrated: !1, cache: _.cache, pendingSuspenseBoundaries: _.pendingSuspenseBoundaries, transitions: _.transitions }, s.updateQueue.baseState = h, s.memoizedState = h, s.flags & 256) {
            u = Ii(Error(i(423)), s), s = mm(t, s, c, r, u);
            break e;
          } else if (c !== u) {
            u = Ii(Error(i(424)), s), s = mm(t, s, c, r, u);
            break e;
          } else for (yn = Ps(s.stateNode.containerInfo.firstChild), vn = s, yt = !0, Dn = null, r = Cf(s, null, c, r), s.child = r; r; ) r.flags = r.flags & -3 | 4096, r = r.sibling;
          else {
            if (Ti(), c === u) {
              s = ps(t, s, r);
              break e;
            }
            en(t, s, c, r);
          }
          s = s.child;
        }
        return s;
      case 5:
        return Tf(s), t === null && fc(s), c = s.type, u = s.pendingProps, h = t !== null ? t.memoizedProps : null, _ = u.children, ic(c, u) ? _ = null : h !== null && ic(c, h) && (s.flags |= 32), um(t, s), en(t, s, _, r), s.child;
      case 6:
        return t === null && fc(s), null;
      case 13:
        return hm(t, s, r);
      case 4:
        return kc(s, s.stateNode.containerInfo), c = s.pendingProps, t === null ? s.child = Ai(s, null, c, r) : en(t, s, c, r), s.child;
      case 11:
        return c = s.type, u = s.pendingProps, u = s.elementType === c ? u : On(c, u), om(t, s, c, u, r);
      case 7:
        return en(t, s, s.pendingProps, r), s.child;
      case 8:
        return en(t, s, s.pendingProps.children, r), s.child;
      case 12:
        return en(t, s, s.pendingProps.children, r), s.child;
      case 10:
        e: {
          if (c = s.type._context, u = s.pendingProps, h = s.memoizedProps, _ = u.value, pt(Wa, c._currentValue), c._currentValue = _, h !== null) if (In(h.value, _)) {
            if (h.children === u.children && !ln.current) {
              s = ps(t, s, r);
              break e;
            }
          } else for (h = s.child, h !== null && (h.return = s); h !== null; ) {
            var O = h.dependencies;
            if (O !== null) {
              _ = h.child;
              for (var q = O.firstContext; q !== null; ) {
                if (q.context === c) {
                  if (h.tag === 1) {
                    q = us(-1, r & -r), q.tag = 2;
                    var Q = h.updateQueue;
                    if (Q !== null) {
                      Q = Q.shared;
                      var ue = Q.pending;
                      ue === null ? q.next = q : (q.next = ue.next, ue.next = q), Q.pending = q;
                    }
                  }
                  h.lanes |= r, q = h.alternate, q !== null && (q.lanes |= r), yc(
                    h.return,
                    r,
                    s
                  ), O.lanes |= r;
                  break;
                }
                q = q.next;
              }
            } else if (h.tag === 10) _ = h.type === s.type ? null : h.child;
            else if (h.tag === 18) {
              if (_ = h.return, _ === null) throw Error(i(341));
              _.lanes |= r, O = _.alternate, O !== null && (O.lanes |= r), yc(_, r, s), _ = h.sibling;
            } else _ = h.child;
            if (_ !== null) _.return = h;
            else for (_ = h; _ !== null; ) {
              if (_ === s) {
                _ = null;
                break;
              }
              if (h = _.sibling, h !== null) {
                h.return = _.return, _ = h;
                break;
              }
              _ = _.return;
            }
            h = _;
          }
          en(t, s, u.children, r), s = s.child;
        }
        return s;
      case 9:
        return u = s.type, c = s.pendingProps.children, Ni(s, r), u = En(u), c = c(u), s.flags |= 1, en(t, s, c, r), s.child;
      case 14:
        return c = s.type, u = On(c, s.pendingProps), u = On(c.type, u), lm(t, s, c, u, r);
      case 15:
        return cm(t, s, s.type, s.pendingProps, r);
      case 17:
        return c = s.type, u = s.pendingProps, u = s.elementType === c ? u : On(c, u), io(t, s), s.tag = 1, cn(c) ? (t = !0, Ba(s)) : t = !1, Ni(s, r), em(s, c, u), Nc(s, c, u, r), Oc(null, s, c, !0, t, r);
      case 19:
        return vm(t, s, r);
      case 22:
        return dm(t, s, r);
    }
    throw Error(i(156, s.tag));
  };
  function Fm(t, s) {
    return vi(t, s);
  }
  function vb(t, s, r, c) {
    this.tag = t, this.key = r, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = s, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = c, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ln(t, s, r, c) {
    return new vb(t, s, r, c);
  }
  function id(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function yb(t) {
    if (typeof t == "function") return id(t) ? 1 : 0;
    if (t != null) {
      if (t = t.$$typeof, t === z) return 11;
      if (t === ge) return 14;
    }
    return 2;
  }
  function Bs(t, s) {
    var r = t.alternate;
    return r === null ? (r = Ln(t.tag, s, t.key, t.mode), r.elementType = t.elementType, r.type = t.type, r.stateNode = t.stateNode, r.alternate = t, t.alternate = r) : (r.pendingProps = s, r.type = t.type, r.flags = 0, r.subtreeFlags = 0, r.deletions = null), r.flags = t.flags & 14680064, r.childLanes = t.childLanes, r.lanes = t.lanes, r.child = t.child, r.memoizedProps = t.memoizedProps, r.memoizedState = t.memoizedState, r.updateQueue = t.updateQueue, s = t.dependencies, r.dependencies = s === null ? null : { lanes: s.lanes, firstContext: s.firstContext }, r.sibling = t.sibling, r.index = t.index, r.ref = t.ref, r;
  }
  function go(t, s, r, c, u, h) {
    var _ = 2;
    if (c = t, typeof t == "function") id(t) && (_ = 1);
    else if (typeof t == "string") _ = 5;
    else e: switch (t) {
      case C:
        return ri(r.children, u, h, s);
      case N:
        _ = 8, u |= 8;
        break;
      case H:
        return t = Ln(12, r, s, u | 2), t.elementType = H, t.lanes = h, t;
      case F:
        return t = Ln(13, r, s, u), t.elementType = F, t.lanes = h, t;
      case ie:
        return t = Ln(19, r, s, u), t.elementType = ie, t.lanes = h, t;
      case le:
        return vo(r, u, h, s);
      default:
        if (typeof t == "object" && t !== null) switch (t.$$typeof) {
          case A:
            _ = 10;
            break e;
          case T:
            _ = 9;
            break e;
          case z:
            _ = 11;
            break e;
          case ge:
            _ = 14;
            break e;
          case te:
            _ = 16, c = null;
            break e;
        }
        throw Error(i(130, t == null ? t : typeof t, ""));
    }
    return s = Ln(_, r, s, u), s.elementType = t, s.type = c, s.lanes = h, s;
  }
  function ri(t, s, r, c) {
    return t = Ln(7, t, c, s), t.lanes = r, t;
  }
  function vo(t, s, r, c) {
    return t = Ln(22, t, c, s), t.elementType = le, t.lanes = r, t.stateNode = { isHidden: !1 }, t;
  }
  function rd(t, s, r) {
    return t = Ln(6, t, null, s), t.lanes = r, t;
  }
  function ad(t, s, r) {
    return s = Ln(4, t.children !== null ? t.children : [], t.key, s), s.lanes = r, s.stateNode = { containerInfo: t.containerInfo, pendingChildren: null, implementation: t.implementation }, s;
  }
  function bb(t, s, r, c, u) {
    this.tag = s, this.containerInfo = t, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Rl(0), this.expirationTimes = Rl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Rl(0), this.identifierPrefix = c, this.onRecoverableError = u, this.mutableSourceEagerHydrationData = null;
  }
  function od(t, s, r, c, u, h, _, O, q) {
    return t = new bb(t, s, r, O, q), s === 1 ? (s = 1, h === !0 && (s |= 8)) : s = 0, h = Ln(3, null, null, s), t.current = h, h.stateNode = t, h.memoizedState = { element: c, isDehydrated: r, cache: null, transitions: null, pendingSuspenseBoundaries: null }, xc(h), t;
  }
  function xb(t, s, r) {
    var c = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: R, key: c == null ? null : "" + c, children: t, containerInfo: s, implementation: r };
  }
  function qm(t) {
    if (!t) return Ts;
    t = t._reactInternals;
    e: {
      if (Yn(t) !== t || t.tag !== 1) throw Error(i(170));
      var s = t;
      do {
        switch (s.tag) {
          case 3:
            s = s.stateNode.context;
            break e;
          case 1:
            if (cn(s.type)) {
              s = s.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        s = s.return;
      } while (s !== null);
      throw Error(i(171));
    }
    if (t.tag === 1) {
      var r = t.type;
      if (cn(r)) return gf(t, r, s);
    }
    return s;
  }
  function zm(t, s, r, c, u, h, _, O, q) {
    return t = od(r, c, !0, t, u, h, _, O, q), t.context = qm(null), r = t.current, c = tn(), u = Os(r), h = us(c, u), h.callback = s ?? null, Ns(r, h, u), t.current.lanes = u, dr(t, u, c), pn(t, c), t;
  }
  function yo(t, s, r, c) {
    var u = s.current, h = tn(), _ = Os(u);
    return r = qm(r), s.context === null ? s.context = r : s.pendingContext = r, s = us(h, _), s.payload = { element: t }, c = c === void 0 ? null : c, c !== null && (s.callback = c), t = Ns(u, s, _), t !== null && (Fn(t, u, _, h), Ka(t, u, _)), _;
  }
  function bo(t) {
    if (t = t.current, !t.child) return null;
    switch (t.child.tag) {
      case 5:
        return t.child.stateNode;
      default:
        return t.child.stateNode;
    }
  }
  function Hm(t, s) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var r = t.retryLane;
      t.retryLane = r !== 0 && r < s ? r : s;
    }
  }
  function ld(t, s) {
    Hm(t, s), (t = t.alternate) && Hm(t, s);
  }
  function kb() {
    return null;
  }
  var Um = typeof reportError == "function" ? reportError : function(t) {
    console.error(t);
  };
  function cd(t) {
    this._internalRoot = t;
  }
  xo.prototype.render = cd.prototype.render = function(t) {
    var s = this._internalRoot;
    if (s === null) throw Error(i(409));
    yo(t, s, null, null);
  }, xo.prototype.unmount = cd.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var s = t.containerInfo;
      ni(function() {
        yo(null, t, null, null);
      }), s[as] = null;
    }
  };
  function xo(t) {
    this._internalRoot = t;
  }
  xo.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var s = Ep();
      t = { blockedOn: null, target: t, priority: s };
      for (var r = 0; r < Cs.length && s !== 0 && s < Cs[r].priority; r++) ;
      Cs.splice(r, 0, t), r === 0 && Lp(t);
    }
  };
  function dd(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function ko(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11 && (t.nodeType !== 8 || t.nodeValue !== " react-mount-point-unstable "));
  }
  function Wm() {
  }
  function wb(t, s, r, c, u) {
    if (u) {
      if (typeof c == "function") {
        var h = c;
        c = function() {
          var Q = bo(_);
          h.call(Q);
        };
      }
      var _ = zm(s, c, t, 0, null, !1, !1, "", Wm);
      return t._reactRootContainer = _, t[as] = _.current, Sr(t.nodeType === 8 ? t.parentNode : t), ni(), _;
    }
    for (; u = t.lastChild; ) t.removeChild(u);
    if (typeof c == "function") {
      var O = c;
      c = function() {
        var Q = bo(q);
        O.call(Q);
      };
    }
    var q = od(t, 0, !1, null, null, !1, !1, "", Wm);
    return t._reactRootContainer = q, t[as] = q.current, Sr(t.nodeType === 8 ? t.parentNode : t), ni(function() {
      yo(s, q, r, c);
    }), q;
  }
  function wo(t, s, r, c, u) {
    var h = r._reactRootContainer;
    if (h) {
      var _ = h;
      if (typeof u == "function") {
        var O = u;
        u = function() {
          var q = bo(_);
          O.call(q);
        };
      }
      yo(s, _, t, u);
    } else _ = wb(r, s, t, u, c);
    return bo(_);
  }
  $p = function(t) {
    switch (t.tag) {
      case 3:
        var s = t.stateNode;
        if (s.current.memoizedState.isDehydrated) {
          var r = cr(s.pendingLanes);
          r !== 0 && (Nl(s, r | 1), pn(s, dt()), (Je & 6) === 0 && (Vi = dt() + 500, As()));
        }
        break;
      case 13:
        ni(function() {
          var c = ds(t, 1);
          if (c !== null) {
            var u = tn();
            Fn(c, t, 1, u);
          }
        }), ld(t, 1);
    }
  }, jl = function(t) {
    if (t.tag === 13) {
      var s = ds(t, 134217728);
      if (s !== null) {
        var r = tn();
        Fn(s, t, 134217728, r);
      }
      ld(t, 134217728);
    }
  }, Cp = function(t) {
    if (t.tag === 13) {
      var s = Os(t), r = ds(t, s);
      if (r !== null) {
        var c = tn();
        Fn(r, t, s, c);
      }
      ld(t, s);
    }
  }, Ep = function() {
    return rt;
  }, Mp = function(t, s) {
    var r = rt;
    try {
      return rt = t, s();
    } finally {
      rt = r;
    }
  }, pe = function(t, s, r) {
    switch (s) {
      case "input":
        if (Ze(t, r), s = r.name, r.type === "radio" && s != null) {
          for (r = t; r.parentNode; ) r = r.parentNode;
          for (r = r.querySelectorAll("input[name=" + JSON.stringify("" + s) + '][type="radio"]'), s = 0; s < r.length; s++) {
            var c = r[s];
            if (c !== t && c.form === t.form) {
              var u = Oa(c);
              if (!u) throw Error(i(90));
              ne(c), Ze(c, u);
            }
          }
        }
        break;
      case "textarea":
        Be(t, r);
        break;
      case "select":
        s = r.value, s != null && qe(t, !!r.multiple, s, !1);
    }
  }, Gn = td, Rn = ni;
  var _b = { usingClientEntryPoint: !1, Events: [Er, Ci, Oa, St, hn, td] }, Fr = { findFiberByHostInstance: Ks, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Sb = { bundleType: Fr.bundleType, version: Fr.version, rendererPackageName: Fr.rendererPackageName, rendererConfig: Fr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: S.ReactCurrentDispatcher, findHostInstanceByFiber: function(t) {
    return t = gi(t), t === null ? null : t.stateNode;
  }, findFiberByHostInstance: Fr.findFiberByHostInstance || kb, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var _o = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!_o.isDisabled && _o.supportsFiber) try {
      ba = _o.inject(Sb), Qn = _o;
    } catch {
    }
  }
  return fn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = _b, fn.createPortal = function(t, s) {
    var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!dd(s)) throw Error(i(200));
    return xb(t, s, null, r);
  }, fn.createRoot = function(t, s) {
    if (!dd(t)) throw Error(i(299));
    var r = !1, c = "", u = Um;
    return s != null && (s.unstable_strictMode === !0 && (r = !0), s.identifierPrefix !== void 0 && (c = s.identifierPrefix), s.onRecoverableError !== void 0 && (u = s.onRecoverableError)), s = od(t, 1, !1, null, null, r, !1, c, u), t[as] = s.current, Sr(t.nodeType === 8 ? t.parentNode : t), new cd(s);
  }, fn.findDOMNode = function(t) {
    if (t == null) return null;
    if (t.nodeType === 1) return t;
    var s = t._reactInternals;
    if (s === void 0)
      throw typeof t.render == "function" ? Error(i(188)) : (t = Object.keys(t).join(","), Error(i(268, t)));
    return t = gi(s), t = t === null ? null : t.stateNode, t;
  }, fn.flushSync = function(t) {
    return ni(t);
  }, fn.hydrate = function(t, s, r) {
    if (!ko(s)) throw Error(i(200));
    return wo(null, t, s, !0, r);
  }, fn.hydrateRoot = function(t, s, r) {
    if (!dd(t)) throw Error(i(405));
    var c = r != null && r.hydratedSources || null, u = !1, h = "", _ = Um;
    if (r != null && (r.unstable_strictMode === !0 && (u = !0), r.identifierPrefix !== void 0 && (h = r.identifierPrefix), r.onRecoverableError !== void 0 && (_ = r.onRecoverableError)), s = zm(s, null, t, 1, r ?? null, u, !1, h, _), t[as] = s.current, Sr(t), c) for (t = 0; t < c.length; t++) r = c[t], u = r._getVersion, u = u(r._source), s.mutableSourceEagerHydrationData == null ? s.mutableSourceEagerHydrationData = [r, u] : s.mutableSourceEagerHydrationData.push(
      r,
      u
    );
    return new xo(s);
  }, fn.render = function(t, s, r) {
    if (!ko(s)) throw Error(i(200));
    return wo(null, t, s, !1, r);
  }, fn.unmountComponentAtNode = function(t) {
    if (!ko(t)) throw Error(i(40));
    return t._reactRootContainer ? (ni(function() {
      wo(null, null, t, !1, function() {
        t._reactRootContainer = null, t[as] = null;
      });
    }), !0) : !1;
  }, fn.unstable_batchedUpdates = td, fn.unstable_renderSubtreeIntoContainer = function(t, s, r, c) {
    if (!ko(r)) throw Error(i(200));
    if (t == null || t._reactInternals === void 0) throw Error(i(38));
    return wo(t, s, r, !1, c);
  }, fn.version = "18.3.1-next-f1338f8080-20240426", fn;
}
var eh;
function Rb() {
  if (eh) return fd.exports;
  eh = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (n) {
        console.error(n);
      }
  }
  return e(), fd.exports = Ab(), fd.exports;
}
var th;
function Nb() {
  if (th) return So;
  th = 1;
  var e = Rb();
  return So.createRoot = e.createRoot, So.hydrateRoot = e.hydrateRoot, So;
}
var _v = Nb();
const xe = {
  user: null,
  profiles: {},
  verifications: [],
  unreadNotifications: 0,
  publicSettings: {
    platform_title: "AutoSphere Moto",
    inspection_fee_bike: 699,
    parts_commission_rate: 0.05,
    inspection_commission_rate: 0.15
  }
};
async function ce(e, n = {}) {
  const i = {
    credentials: "same-origin",
    headers: {},
    ...n
  };
  i.body && !(i.body instanceof FormData) && (i.headers["Content-Type"] = "application/json", typeof i.body != "string" && (i.body = JSON.stringify(i.body)));
  const a = await fetch(e, i), l = a.headers.get("content-type") || "";
  let o = null;
  if (l.includes("application/json") ? o = await a.json() : a.ok || (o = { detail: await a.text() }), !a.ok) {
    const d = jb(o, a.status), f = new Error(d);
    throw f.status = a.status, f.data = o, f;
  }
  return o;
}
function jb(e, n) {
  return e ? typeof e.detail == "string" ? e.detail : Array.isArray(e.detail) ? e.detail.map((i) => {
    const a = Array.isArray(i.loc) ? i.loc.slice(1).join(".") : "";
    return a ? `${a}: ${i.msg}` : i.msg;
  }).join(" | ") : `Request failed (HTTP ${n})` : `Request failed (HTTP ${n})`;
}
async function ys(e, n, i = null, a = null) {
  const l = new FormData();
  return l.append("file", e), l.append("visibility", n), i && l.append("access_scope_type", i), a && l.append("access_scope_id", String(a)), ce("/api/files/upload", { method: "POST", body: l });
}
async function qs() {
  try {
    const e = await ce("/api/orders/settings/public");
    xe.publicSettings = e;
  } catch {
  }
  try {
    const e = await ce("/api/auth/me");
    xe.user = e.user, xe.profiles = e.profiles || {}, xe.verifications = e.verifications || [], xe.unreadNotifications = e.unread_notifications || 0;
  } catch {
    xe.user = null, xe.profiles = {}, xe.verifications = [], xe.unreadNotifications = 0;
  }
}
function jt(...e) {
  return !xe.user || !Array.isArray(xe.user.roles) ? !1 : e.some((n) => xe.user.roles.includes(n));
}
const Ib = {
  identity_verified: "Identity verified",
  vehicle_documents_reviewed: "Vehicle documents reviewed",
  ownership_evidence_reviewed: "Ownership evidence reviewed",
  business_verified: "Business verified",
  address_reviewed: "Address reviewed",
  authorized_dealer: "Authorized dealer"
}, Sv = "autosphere_favorites_v1", $v = "autosphere_bike_compare_v1", Xi = 3;
function Nu() {
  try {
    const e = localStorage.getItem(Sv), n = e ? JSON.parse(e) : [];
    return Array.isArray(n) ? n.map(Number) : [];
  } catch {
    return [];
  }
}
function Cv(e) {
  const n = Number(e), i = new Set(Nu());
  let a = !1;
  i.has(n) ? i.delete(n) : (i.add(n), a = !0);
  try {
    localStorage.setItem(Sv, JSON.stringify([...i]));
  } catch {
  }
  return a;
}
function kn() {
  try {
    const e = localStorage.getItem($v), n = e ? JSON.parse(e) : [];
    return Array.isArray(n) ? [...new Set(n.map(Number).filter((i) => Number.isFinite(i) && i > 0))].slice(0, Xi) : [];
  } catch {
    return [];
  }
}
function gs(e) {
  const n = [...new Set(e.map(Number).filter((i) => Number.isFinite(i) && i > 0))].slice(0, Xi);
  try {
    localStorage.setItem($v, JSON.stringify(n));
  } catch {
  }
  return window.dispatchEvent(new CustomEvent("autosphere:compare-change", { detail: { ids: n } })), n;
}
function Uo(e) {
  const n = Number(e), i = kn();
  return i.includes(n) ? { selected: !1, limitHit: !1, ids: gs(i.filter((o) => o !== n)) } : i.length >= Xi ? { selected: !1, limitHit: !0, ids: i } : { selected: !0, limitHit: !1, ids: gs([...i, n]) };
}
function Db() {
  return gs([]);
}
function x(e) {
  return e == null ? "" : String(e).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function gd(e, n = "") {
  const i = String(e ?? ""), a = String(n || "").trim();
  if (!a) return x(i);
  const l = i.toLowerCase().indexOf(a.toLowerCase());
  if (l === -1) return x(i);
  const o = i.slice(0, l), d = i.slice(l, l + a.length), f = i.slice(l + a.length);
  return `${x(o)}<mark class="hs-mark">${x(d)}</mark>${x(f)}`;
}
function ke(e) {
  return e == null || Number.isNaN(Number(e)) ? "—" : "₹" + Number(e).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}
function zt(e) {
  return e == null ? "—" : Number(e).toLocaleString("en-IN") + " km";
}
function Tn(e) {
  return e ? String(e).slice(0, 10) : "—";
}
function nt(e, n = "info", i = "•") {
  return `<span class="badge badge-${x(n)}"><span aria-hidden="true">${x(i)}</span> ${x(e)}</span>`;
}
function bt(e) {
  const n = String(e || "").toLowerCase();
  return n === "confirmed_fit" ? nt(n.replaceAll("_", " "), "accent", "✓") : ["approved", "completed", "confirmed_simulated", "simulated_paid", "simulated_settled", "buy", "good", "valid", "accepted", "resolved"].includes(n) ? nt(n.replaceAll("_", " "), "success", "✓") : ["pending_review", "pending", "due_soon", "negotiate", "fair", "attention", "possible_match", "quoted", "countered", "in_progress", "assigned", "partner_accepted", "scheduled", "submitted", "reopened"].includes(n) ? nt(n.replaceAll("_", " "), "warn", "◐") : ["rejected", "avoid", "overdue", "expired", "expiring_soon", "critical", "cancelled", "partner_rejected", "blocked", "revoked", "attention_required", "revision_required"].includes(n) ? nt(n.replaceAll("_", " "), "danger", "!") : nt(n.replaceAll("_", " "), "info", "•");
}
function Ev(e = []) {
  return !e || e.length === 0 ? nt("No verified badges yet", "warn", "○") : e.map((n) => nt(Ib[n] || n.replaceAll("_", " "), "accent", "✓")).join(" ");
}
function oi() {
  return `
    <svg width="160" height="86" viewBox="0 0 120 72" fill="none" aria-hidden="true">
      <circle cx="28" cy="50" r="14" stroke="var(--muted)" stroke-width="3.2"/>
      <circle cx="92" cy="50" r="14" stroke="var(--muted)" stroke-width="3.2"/>
      <path d="M28 50L48 28H72L92 50M54 28L46 18H36M72 28L78 18H88" stroke="var(--accent)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
}
function ju(e, n = {}) {
  var y, E, P;
  const { highlightQuery: i = "", extraClass: a = "" } = n, l = e.vehicle, o = e.gallery && e.gallery.length ? `<img src="${x(e.gallery[0].url)}" alt="${x(l.year + " " + l.make + " " + l.model)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.closest('.other-photo').dataset.imgError='1';this.outerHTML='<div class=&quot;img-fallback&quot; style=&quot;display:flex;align-items:center;justify-content:center;width:100%;height:100%;color:var(--muted);font-size:12px;&quot;>Image unavailable</div>';" />` : oi(), f = Nu().includes(Number(e.id)), m = kn().includes(Number(e.id)), p = ((y = e.seller) == null ? void 0 : y.verified_badges) || [], g = p.length ? `${p.length} verified check${p.length > 1 ? "s" : ""}` : ((E = e.seller) == null ? void 0 : E.seller_type) === "dealer" ? "Dealer listing" : "Private owner", b = e.approved_inspection ? `<span class="badge-360 is-ppi" title="Approved PPI Report">✓ PPI ${x(e.approved_inspection.recommendation)}</span>` : "", v = e.is_demo ? '<span class="badge-360 is-demo">DEMO</span>' : "";
  return `
    <article class="other-card ${x(a)}" data-listing-id="${e.id}">
      <div class="other-photo">${o}</div>
      <div class="other-body essai-carte">
        <div class="essai-tete">
          <div class="essai-titre">
            <h3>
              <a class="card-link" href="/listings/${e.id}" data-link>
                ${gd(`${l.make} ${l.model}`, i)}
              </a>
            </h3>
            <p class="essai-lieu">
              <span>${gd(l.city || "India", i)}${l.variant ? ` · ${gd(l.variant, i)}` : ""}</span>
              ${b}
              ${v}
            </p>
          </div>
          <div class="card-actions">
            <button
              type="button"
              class="card-act card-compare-btn"
              data-compare-id="${e.id}"
              aria-pressed="${m ? "true" : "false"}"
              title="${m ? "Remove from comparison" : "Add motorcycle to comparison"}"
            >
              ${m ? "✓ Compare" : "+ Compare"}
            </button>
            <button
              type="button"
              class="card-act card-signet"
              data-fav-id="${e.id}"
              aria-label="Save to favorites"
              aria-pressed="${f ? "true" : "false"}"
              title="${f ? "Saved" : "Save motorcycle"}"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3.2l2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6-4.4-4.3 6.1-.9z"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="other-infos">
          <dl>
            <div><dd>${x(l.year)}</dd><dt>Year</dt></div>
            <div><dd>${zt(l.odometer_km)}</dd><dt>Odometer</dt></div>
            <div><dd>${x(l.engine_spec || l.fuel_type)} · ${x(l.transmission)}</dd><dt>Engine</dt></div>
            <div><dd>${x(g)}</dd><dt>Verification</dt></div>
          </dl>

          <div class="essai-pied">
            <div>
              <p class="other-price">${ke(e.asking_price)}</p>
              <span class="small-text muted">${e.negotiable ? "Negotiable" : "Fixed price"} · ${x(((P = e.seller) == null ? void 0 : P.display_name) || "Seller")}</span>
            </div>
            <a class="card-contact" href="/listings/${e.id}" data-link>Inspect →</a>
          </div>
        </div>
      </div>
    </article>`;
}
function Wo(e = document) {
  const n = kn();
  e.querySelectorAll("[data-compare-id]").forEach((i) => {
    const a = n.includes(Number(i.dataset.compareId));
    i.setAttribute("aria-pressed", a ? "true" : "false"), i.textContent = a ? "✓ Compare" : "+ Compare", i.title = a ? "Remove from comparison" : "Add motorcycle to comparison";
  });
}
function Iu(e) {
  e && (Wo(e), e.querySelectorAll("[data-compare-id]").forEach((n) => {
    n.addEventListener("click", (i) => {
      if (i.preventDefault(), i.stopPropagation(), Uo(n.dataset.compareId).limitHit) {
        J(`Compare up to ${Xi} motorcycles at once. Remove one first.`, "error");
        return;
      }
      Wo(document);
    });
  }));
}
function Du(e) {
  e && e.querySelectorAll("[data-fav-id]").forEach((n) => {
    n.addEventListener("click", (i) => {
      i.preventDefault(), i.stopPropagation();
      const a = Cv(n.dataset.favId);
      n.setAttribute("aria-pressed", a ? "true" : "false"), n.title = a ? "Saved" : "Save motorcycle", J(a ? "Added to saved motorcycles." : "Removed from saved motorcycles.", "info");
    });
  });
}
function Ob(e = "bike", n = "") {
  const i = [
    { id: "engine", label: "Engine", x: 65, y: 55, w: 72, h: 42 },
    { id: "filters_fluids", label: "Filters & Fluids", x: 148, y: 55, w: 86, h: 42 },
    { id: "transmission", label: "Chain & Gearbox", x: 245, y: 55, w: 94, h: 42 },
    { id: "brakes", label: "Brakes", x: 65, y: 112, w: 78, h: 42 },
    { id: "suspension", label: "Suspension", x: 155, y: 112, w: 86, h: 42 },
    { id: "electrical", label: "Electrical", x: 252, y: 112, w: 78, h: 42 },
    { id: "body", label: "Fairing & Body", x: 344, y: 82, w: 92, h: 46 }
  ], a = "Interactive Motorcycle System Explorer", l = i.map((o) => {
    const d = n === o.id;
    return `
        <g class="diagram-zone ${d ? "active" : ""}" data-zone="${o.id}" tabindex="0" role="button" aria-label="Filter ${o.label} parts">
          <rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" rx="5"
                fill="${d ? "var(--accent)" : "var(--surface)"}"
                stroke="${d ? "var(--accent)" : "var(--border-strong)"}" stroke-width="${d ? "2" : "1.2"}"/>
          <text x="${o.x + o.w / 2}" y="${o.y + o.h / 2 + 4}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${d ? "#ffffff" : "var(--ink)"}">${o.label}</text>
        </g>`;
  }).join("");
  return `
    <div class="diagram-box">
      <div class="flex-between" style="margin-bottom:10px;">
        <strong style="color:var(--heading-ink);">${x(a)}</strong>
        <button type="button" class="btn btn-ghost btn-sm" data-zone="">Clear zone filter</button>
      </div>
      <svg viewBox="0 0 460 180" width="100%" style="max-height:205px;display:block;background:var(--bg);border-radius:6px;border:1px solid var(--border);" role="img" aria-label="${x(a)}">
        <rect x="20" y="25" width="420" height="140" rx="16" fill="var(--surface-alt)" stroke="var(--border-strong)" stroke-dasharray="5 4"/>
        <text x="230" y="42" text-anchor="middle" font-size="10.5" letter-spacing="1.2" fill="var(--muted)">2-WHEELER SYSTEM ZONES (CLICK TO FILTER)</text>
        ${l}
      </svg>
    </div>`;
}
function Vb(e = {}) {
  const n = Object.entries(e);
  if (!n.length)
    return '<p class="small-text muted">No expense records logged yet to chart.</p>';
  const i = Math.max(...n.map(([, o]) => Number(o)), 1), a = n.map(([o, d], f) => {
    const m = f * 32 + 12, p = Math.max(10, Math.round(Number(d) / i * 210));
    return `
        <text x="4" y="${m + 14}" font-size="11" fill="var(--muted)" font-weight="500">${x(o.toUpperCase())}</text>
        <rect x="108" y="${m}" width="${p}" height="18" rx="3" fill="var(--accent)"/>
        <text x="${116 + p}" y="${m + 13}" font-size="11" fill="var(--ink)" font-weight="500">${x(ke(d))}</text>`;
  }).join("");
  return `<svg viewBox="0 0 420 ${n.length * 32 + 18}" width="100%" role="img" aria-label="Ownership expense breakdown chart">${a}</svg>`;
}
function J(e, n = "info") {
  const i = document.getElementById("toast-region");
  if (!i) return;
  const a = document.createElement("div");
  a.className = `toast ${n}`, a.textContent = e, i.appendChild(a), setTimeout(() => {
    a.remove();
  }, 4200);
}
let Gr = null;
function wt(e, n, i = null) {
  const a = document.getElementById("modal-root"), l = document.getElementById("modal-title"), o = document.getElementById("modal-body");
  !a || !l || !o || (a.classList.contains("hidden") && document.activeElement instanceof HTMLElement && (Gr = document.activeElement), l.textContent = e, o.innerHTML = n, a.classList.remove("hidden"), i && i(o), requestAnimationFrame(() => {
    const d = o.querySelector("input:not([type='hidden']):not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), a[href]") || document.getElementById("modal-close-btn");
    d == null || d.focus({ preventScroll: !0 });
  }));
}
function ft() {
  const e = document.getElementById("modal-root");
  e && e.classList.add("hidden"), Gr && Gr.isConnected && Gr.focus({ preventScroll: !0 }), Gr = null;
}
function sn(e, n, i = "") {
  return `
    <div class="state-box">
      <h3 class="h3">${x(e)}</h3>
      <p class="muted">${x(n)}</p>
      ${i}
    </div>`;
}
function vl(e) {
  return `
    <div class="alert alert-danger">
      <h2 class="h3">Permission Denied</h2>
      <p>Your account does not currently have access to this workspace (requires: <strong>${x(e)}</strong>).</p>
      <a href="/account" data-link class="btn btn-secondary btn-sm">Go to Account</a>
    </div>`;
}
function wn() {
  const e = `${window.location.pathname}${window.location.search}`;
  return e && e !== "/account" ? `/account?next=${encodeURIComponent(e)}` : "/account";
}
async function ot(e, n) {
  const i = (e == null ? void 0 : e.tagName) === "FORM" ? e.querySelector('button[type="submit"], input[type="submit"]') : e;
  if (i != null && i.disabled) return;
  const a = i ? i.textContent : "";
  i && (i.disabled = !0, i.dataset.origLabel = a, i.textContent && (i.textContent = "Working…"));
  try {
    return await n();
  } finally {
    i && (i.disabled = !1, i.textContent = i.dataset.origLabel ?? a);
  }
}
function nh() {
  const e = new URLSearchParams(window.location.search).get("next") || "";
  return e.startsWith("/") && !e.startsWith("//") && e !== "/account" ? e : "/account";
}
function sh(e) {
  try {
    const n = JSON.parse(e || "[]");
    return Array.isArray(n) ? n : [];
  } catch {
    return [];
  }
}
async function Ao(e, n) {
  if (!xe.user) {
    e.innerHTML = `
      <div class="page-header-editorial">
        <div>
          <span class="eyebrow-label"><span class="status-dot"></span> Identity &amp; Role Access</span>
          <h1 class="h1" style="margin-top:10px;">Account Sign In or Registration</h1>
          <p class="muted">Access your garage, inspection bookings, reverse auctions, messages, and role dashboards.</p>
        </div>
      </div>
      <div class="grid grid-2">
        <form id="login-form" class="card form-grid">
          <h2 class="h2 full">Sign In</h2>
          <div class="field full"><label for="login-email">Username or Email</label><input id="login-email" name="email" type="text" placeholder="admin or email@example.com" required /></div>
          <div class="field full"><label for="login-pass">Password</label><input id="login-pass" name="password" type="password" required /></div>
          <div class="field full"><button type="submit" class="btn btn-primary">Sign In</button></div>
          ${xe.publicSettings.enable_demo_role_hint ? `
            <div class="field full">
              <div class="small-text muted" style="margin-bottom:6px;">Quick-fill seeded account username (enter local password):</div>
              <div class="flex-row">
                <button type="button" class="btn btn-ghost btn-sm fill-user-btn" data-u="aarav.mehta@autosphere.in">Customer</button>
                <button type="button" class="btn btn-ghost btn-sm fill-user-btn" data-u="rohan.deshmukh@autosphere.in">Seller</button>
                <button type="button" class="btn btn-ghost btn-sm fill-user-btn" data-u="apex.moto@autosphere.in">Dealer</button>
                <button type="button" class="btn btn-ghost btn-sm fill-user-btn" data-u="kaveri.spares@autosphere.in">Parts Seller</button>
                <button type="button" class="btn btn-ghost btn-sm fill-user-btn" data-u="vikram.joshi@autosphere.in">Inspector</button>
                <button type="button" class="btn btn-ghost btn-sm fill-user-btn" data-u="precision.pitstop@autosphere.in">Garage Partner</button>
                <button type="button" class="btn btn-ghost btn-sm fill-user-btn" data-u="admin">Admin</button>
              </div>
            </div>` : ""}
        </form>

        <form id="register-form" class="card form-grid">
          <h2 class="h2 full">Create Account</h2>
          <div class="field"><label>Full Name</label><input name="full_name" required /></div>
          <div class="field"><label>Email</label><input name="email" type="email" required /></div>
          <div class="field"><label>Password (min 8 chars)</label><input name="password" type="password" minlength="8" required /></div>
          <div class="field">
            <label>Account Role</label>
            <select name="role">
              <option value="customer">Customer (Buyer / Owner)</option>
              <option value="individual_seller">Individual Vehicle Seller</option>
              <option value="dealer">Registered Vehicle Dealer</option>
              <option value="parts_seller">Spare Parts Seller</option>
              <option value="garage_partner">Garage / Mechanic Partner</option>
            </select>
          </div>
          <div class="field"><label>City</label><input name="city" placeholder="e.g. Pune" /></div>
          <div class="field"><label>State</label><input name="state" placeholder="e.g. Maharashtra" /></div>
          <div class="field full"><label>Phone (stored masked only)</label><input name="phone" placeholder="Optional" /></div>
          <div class="field full"><button type="submit" class="btn btn-primary">Register Account</button></div>
        </form>
      </div>
    `, e.querySelectorAll(".fill-user-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const v = document.getElementById("login-email"), y = document.getElementById("login-pass");
        v && (v.value = b.dataset.u), y == null || y.focus();
      });
    });
    const p = document.getElementById("login-form");
    p.addEventListener("submit", (b) => {
      b.preventDefault(), ot(p, async () => {
        const v = new FormData(p);
        try {
          await ce("/api/auth/login", {
            method: "POST",
            body: { email: v.get("email"), password: v.get("password") }
          }), await qs(), n(), J("Signed in successfully!", "success"), window.appNavigate(nh());
        } catch (y) {
          J(y.message, "error");
        }
      });
    });
    const g = document.getElementById("register-form");
    g.addEventListener("submit", (b) => {
      b.preventDefault(), ot(g, async () => {
        const v = new FormData(g);
        try {
          await ce("/api/auth/register", {
            method: "POST",
            body: {
              full_name: v.get("full_name"),
              email: v.get("email"),
              password: v.get("password"),
              role: v.get("role"),
              city: v.get("city") || null,
              state: v.get("state") || null,
              phone: v.get("phone") || null
            }
          }), await qs(), n(), J("Account created and signed in!", "success"), window.appNavigate(nh());
        } catch (y) {
          J(y.message, "error");
        }
      });
    });
    return;
  }
  const i = xe.user, a = xe.profiles.garage_partner, l = xe.profiles.dealer;
  let o = [], d = [];
  try {
    const [p, g] = await Promise.all([
      ce("/api/orders"),
      ce("/api/auth/notifications")
    ]);
    o = p.orders || [], d = g.notifications || [];
  } catch {
  }
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Member Profile &amp; Trust</span>
        <h1 class="h1" style="margin-top:10px;">${x(i.full_name)}</h1>
        <p class="muted">${x(i.email)} • Roles: ${i.roles.map((p) => nt(p, "info", "•")).join(" ")}</p>
        <div class="flex-row" style="margin-top:10px;">${Ev(i.verified_badges)}</div>
      </div>
      <button type="button" id="btn-logout" class="btn btn-secondary">Sign Out</button>
    </div>

    <div class="grid grid-2 section-block">
      <form id="profile-form" class="card form-grid">
        <h2 class="h2 full">Profile &amp; Partner Capabilities</h2>
        <div class="field"><label>Full Name</label><input name="full_name" value="${x(i.full_name)}" required /></div>
        <div class="field"><label>City</label><input name="city" value="${x(i.city || "")}" /></div>
        <div class="field"><label>State</label><input name="state" value="${x(i.state || "")}" /></div>
        <div class="field"><label>Update Phone (masked)</label><input name="phone" placeholder="Leave blank to keep ${x(i.phone_masked || "unset")}" /></div>
        ${l ? `
          <div class="field"><label>Business Name</label><input name="business_name" value="${x(l.business_name)}" /></div>
          <div class="field"><label>GSTIN Reference</label><input name="gstin_ref" value="${x(l.gstin_ref || "")}" /></div>
        ` : ""}
        ${a ? `
          <div class="field"><label>Workshop Name</label><input name="workshop_name" value="${x(a.workshop_name)}" /></div>
          <div class="field">
            <label>Availability</label>
            <select name="availability_status">
              <option value="available" ${a.availability_status === "available" ? "selected" : ""}>Available</option>
              <option value="busy" ${a.availability_status === "busy" ? "selected" : ""}>Busy</option>
              <option value="unavailable" ${a.availability_status === "unavailable" ? "selected" : ""}>Unavailable</option>
            </select>
          </div>
          <div class="field"><label>Capabilities (comma-separated)</label><input name="capabilities" value="${x(sh(a.capabilities_json).join(", "))}" /></div>
          <div class="field"><label>Service Areas (comma-separated)</label><input name="service_areas" value="${x(sh(a.service_areas_json).join(", "))}" /></div>
        ` : ""}
        <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Update Profile</button></div>
      </form>

      <form id="verif-form" class="card form-grid">
        <h2 class="h2 full">Submit Verification Request</h2>
        <p class="small-text muted full">Badges reflect specific checked criteria — never vague "100% verified".</p>
        <div class="field full">
          <label>Verification Badge Type</label>
          <select name="badge_type">
            <option value="identity_verified">Identity verified</option>
            <option value="vehicle_documents_reviewed">Vehicle documents reviewed</option>
            <option value="ownership_evidence_reviewed">Ownership evidence reviewed</option>
            <option value="business_verified">Business verified</option>
            <option value="address_reviewed">Address reviewed</option>
            <option value="authorized_dealer">Authorized dealer</option>
          </select>
        </div>
        <div class="field full"><label>Evidence Summary</label><textarea name="evidence_note" required placeholder="Describe submitted ID, GSTIN, or authorization reference"></textarea></div>
        <div class="field full"><label>Private Evidence File (optional, admin-only access)</label><input id="verif-file" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp" /></div>
        <div class="field full"><button type="submit" class="btn btn-secondary btn-sm">Submit for Admin Review</button></div>
        <div class="field full">
          <h3 class="h3">Your Verification Submissions</h3>
          ${xe.verifications.map((p) => `<div class="small-text">${x(p.badge_type)} — ${bt(p.status)} ${p.review_notes ? `(${x(p.review_notes)})` : ""}</div>`).join("") || '<p class="small-text muted">None submitted yet.</p>'}
        </div>
      </form>
    </div>

    <div class="grid grid-2 section-block">
      <div class="card" id="simulated-orders-container">
        <h2 class="h3">Simulated Orders</h2>
        <p class="small-text muted">All orders below are academic prototype simulations.</p>
        <div id="simulated-orders-body"></div>
      </div>

      <div class="card" id="hybrid-payment-records-container">
        <h2 class="h3">Hybrid Payment Records</h2>
        <p class="small-text muted">Linked simulated payment and refund/follow-up status for your orders.</p>
        <div id="hybrid-payment-records-body"></div>
      </div>
    </div>

    <div class="card">
      <h2 class="h3">Notifications (${xe.unreadNotifications} unread)</h2>
      ${d.length ? `
        <div class="stack">
          ${d.slice(0, 10).map(
    (p) => `
            <div class="flex-between" style="border-top:1px solid var(--border);padding-top:6px;">
              <div>
                <strong>${x(p.title)}</strong>
                <div class="small-text muted">${x(p.body)} • ${Tn(p.created_at)}</div>
              </div>
              ${p.is_read ? '<span class="small-text muted">Read</span>' : `<button type="button" class="btn btn-ghost btn-sm mark-read-btn" data-id="${p.id}">Mark Read</button>`}
            </div>`
  ).join("")}
        </div>` : '<p class="small-text muted">No notifications.</p>'}
    </div>
  `;
  const f = (p) => ["created_simulated", "confirmed_simulated"].includes(p.order_status) && (p.buyer_id === i.id || jt("admin")), m = () => {
    const p = document.getElementById("simulated-orders-body"), g = document.getElementById("hybrid-payment-records-body");
    if (!p || !g) return;
    if (!o.length) {
      p.innerHTML = '<p class="small-text muted">No orders recorded yet.</p>', g.innerHTML = '<p class="small-text muted">No hybrid payment records yet.</p>';
      return;
    }
    p.innerHTML = `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Order</th><th>Type</th><th>Total</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${o.map(
      (v) => `
              <tr>
                <td>#${v.id} • ${x(v.item_summary)}</td>
                <td>${x(v.order_type)}</td>
                <td class="tabular">${ke(v.total_amount)}</td>
                <td>${bt(v.order_status)}</td>
                <td>${f(v) ? `<button type="button" class="btn btn-danger btn-sm cancel-order-btn" data-order-id="${v.id}">Cancel Order</button>` : '<span class="small-text muted">—</span>'}</td>
              </tr>`
    ).join("")}
          </tbody>
        </table>
      </div>`;
    const b = o.filter((v) => v.payment_record);
    b.length ? g.innerHTML = `
        <div class="table-wrap">
          <table>
            <thead><tr><th>Simulated Ref</th><th>Order</th><th>Payment</th><th>Order Status</th><th>Action</th></tr></thead>
            <tbody>
              ${b.map((v) => {
      const y = v.payment_record, E = v.order_status === "cancelled" ? y.status === "simulated_paid" ? '<div class="small-text muted" style="margin-top:4px;">Manual refund follow-up required (auto-refund unsupported)</div>' : '<div class="small-text muted" style="margin-top:4px;">No charge settled</div>' : "";
      return `
                  <tr>
                    <td class="mono-tag">${x(y.simulated_ref)}<div class="small-text muted">${x(y.method)}</div></td>
                    <td>#${v.id}<div class="tabular small-text">${ke(y.amount)}</div></td>
                    <td>${bt(y.status)}${E}</td>
                    <td>${bt(v.order_status)}</td>
                    <td>${f(v) ? `<button type="button" class="btn btn-danger btn-sm cancel-order-btn" data-order-id="${v.id}">Cancel Order</button>` : '<span class="small-text muted">—</span>'}</td>
                  </tr>`;
    }).join("")}
            </tbody>
          </table>
        </div>` : g.innerHTML = '<p class="small-text muted">No hybrid payment records yet.</p>', document.querySelectorAll(".cancel-order-btn").forEach((v) => {
      v.addEventListener("click", () => {
        const y = Number(v.dataset.orderId), E = o.find((M) => M.id === y);
        if (!E || !f(E)) return;
        const P = E.payment_record ? E.payment_record.status : "none";
        wt(
          `Cancel Order #${E.id}`,
          `
            <div class="stack">
              <div class="alert alert-danger small-text">
                <strong>Warning:</strong> Cancelling this order is permanent and cannot be undone.
                ${P === "simulated_paid" ? " Automatic refund is not supported; the payment will remain marked 'simulated_paid' for manual follow-up." : ""}
              </div>
              <div class="small-text">
                <div><strong>Order:</strong> #${E.id} • ${x(E.item_summary)}</div>
                <div><strong>Total:</strong> ${ke(E.total_amount)}</div>
                <div><strong>Order Status:</strong> ${x(E.order_status)}</div>
                <div><strong>Payment Status:</strong> ${x(P)}</div>
              </div>
              <form id="cancel-order-form" class="form-grid">
                <div class="field full">
                  <label for="cancel-reason">Cancellation Reason (optional)</label>
                  <input id="cancel-reason" name="reason" maxlength="400" placeholder="e.g. Changed mind / ordered by mistake" />
                </div>
                <div id="cancel-order-err" class="alert alert-danger small-text full hidden" role="alert"></div>
                <div class="field full flex-row" style="justify-content:flex-end;">
                  <button type="button" id="cancel-modal-dismiss" class="btn btn-secondary btn-sm">Keep Order</button>
                  <button type="submit" class="btn btn-danger btn-sm">Confirm Cancel Order</button>
                </div>
              </form>
            </div>
          `,
          (M) => {
            var $;
            ($ = M.querySelector("#cancel-modal-dismiss")) == null || $.addEventListener("click", ft);
            const j = M.querySelector("#cancel-order-form"), k = M.querySelector("#cancel-order-err");
            j.addEventListener("submit", (S) => {
              S.preventDefault(), k.classList.add("hidden"), ot(j, async () => {
                const L = new FormData(j);
                try {
                  const R = await ce(`/api/orders/${E.id}/cancel`, {
                    method: "POST",
                    body: { reason: L.get("reason") || null }
                  });
                  o = (await ce("/api/orders")).orders || [], m(), ft(), J(R.refund_notice || `Order #${E.id} cancelled.`, "info");
                } catch (R) {
                  k.textContent = R.message, k.classList.remove("hidden"), J(R.message, "error");
                }
              });
            });
          }
        );
      });
    });
  };
  m(), document.getElementById("btn-logout").addEventListener("click", async () => {
    try {
      await ce("/api/auth/logout", { method: "POST" }), await qs(), n(), J("Signed out.", "info"), window.appNavigate("/");
    } catch (p) {
      J(p.message, "error");
    }
  }), document.getElementById("profile-form").addEventListener("submit", async (p) => {
    p.preventDefault();
    const g = new FormData(p.target), b = {
      full_name: g.get("full_name"),
      city: g.get("city") || null,
      state: g.get("state") || null,
      phone: g.get("phone") || null,
      business_name: g.get("business_name") || null,
      gstin_ref: g.get("gstin_ref") || null,
      workshop_name: g.get("workshop_name") || null,
      availability_status: g.get("availability_status") || null,
      capabilities: g.get("capabilities") ? String(g.get("capabilities")).split(",").map((v) => v.trim()).filter(Boolean) : null,
      service_areas: g.get("service_areas") ? String(g.get("service_areas")).split(",").map((v) => v.trim()).filter(Boolean) : null
    };
    try {
      await ce("/api/auth/profile", { method: "PUT", body: b }), await qs(), n(), J("Profile updated!", "success"), Ao(e, n);
    } catch (v) {
      J(v.message, "error");
    }
  }), document.getElementById("verif-form").addEventListener("submit", async (p) => {
    p.preventDefault();
    const g = new FormData(p.target), b = document.getElementById("verif-file");
    try {
      let v = null;
      b.files && b.files[0] && (v = (await ys(b.files[0], "private_doc", "verification")).file.id), await ce("/api/auth/verifications", {
        method: "POST",
        body: { badge_type: g.get("badge_type"), evidence_note: g.get("evidence_note"), evidence_file_id: v }
      }), await qs(), J("Verification submitted for admin review!", "success"), Ao(e, n);
    } catch (v) {
      J(v.message, "error");
    }
  }), e.querySelectorAll(".mark-read-btn").forEach((p) => {
    p.addEventListener("click", async () => {
      try {
        await ce(`/api/auth/notifications/${p.dataset.id}/read`, { method: "POST" }), await qs(), n(), Ao(e, n);
      } catch (g) {
        J(g.message, "error");
      }
    });
  });
}
function Bb(e) {
  if (e.status === "accepted") return "Order Confirmed";
  if (e.status === "cancelled") return "Cancelled";
  if (e.status === "expired") return "Expired";
  const n = new Date(e.expires_at).getTime() - Date.now();
  if (n <= 0) return "Expired";
  const i = Math.floor(n / 36e5), a = Math.floor(n % 36e5 / 6e4);
  return `${i}h ${a}m remaining`;
}
async function Fb(e) {
  if (!xe.user) {
    e.innerHTML = sn(
      "Sign in to use Reverse Auction (Buyer Request / Seller Quotation)",
      "Post a spare-part requirement for your motorcycle, receive competing quotations from parts sellers, counteroffer, and create a clearly labelled simulated order.",
      `<a href="${x(wn())}" data-link class="btn btn-primary">Sign In</a>`
    );
    return;
  }
  const n = new URLSearchParams(window.location.search), i = jt("parts_seller", "admin"), a = jt("admin");
  let l = [];
  try {
    l = (await ce("/api/garage/vehicles")).vehicles || [];
  } catch {
    l = [];
  }
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Buyer Requests &amp; Competing Quotes</span>
        <h1 class="h1" style="margin-top:10px;">Reverse Auction</h1>
        <p class="muted">Buyers submit part requirements; verified parts sellers compete with quotations, warranty, and delivery terms.</p>
      </div>
      <div class="flex-row">
        <button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="mine">My Part Requests</button>
        ${i ? '<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="matching">Matching Open Requests</button>' : ""}
        ${i ? '<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="my_quotes">My Seller Quotes</button>' : ""}
        ${a ? '<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="all">All Requests (Admin)</button>' : ""}
        <button type="button" id="btn-new-part-req" class="btn btn-primary">+ Post Part Request</button>
      </div>
    </div>

    <div class="alert alert-demo small-text section-block">
      <strong>Simulated Order Policy:</strong> Accepting a quotation requires explicit confirmation and creates a clearly labelled
      <strong>SIMULATED ORDER</strong> for academic prototype demonstration. No real funds are transferred.
    </div>

    <div id="ra-list" class="stack"><div class="spinner"></div></div>
  `;
  let o = i && !jt("customer") ? "matching" : "mine";
  const d = () => {
    e.querySelectorAll(".ra-scope").forEach((p) => {
      const g = p.dataset.scope === o;
      p.classList.toggle("btn-primary", g), p.classList.toggle("btn-secondary", !g), p.setAttribute("aria-pressed", String(g));
    });
  }, f = (p = {}) => {
    wt(
      "Post Reverse Auction Part Request",
      `
      <form id="new-req-form" class="form-grid">
        <div class="field full">
          <label for="ra-gv-pick">Auto-fill from My Garage (optional)</label>
          <select id="ra-gv-pick" name="garage_vehicle_id">
            <option value="">-- Enter manually --</option>
            ${l.filter((g) => g.vehicle.category === "bike").map(
        (g) => `<option value="${g.garage_vehicle.id}" ${String(g.garage_vehicle.id) === String(p.garage_vehicle_id || "") ? "selected" : ""} data-cat="bike" data-make="${x(g.vehicle.make)}" data-model="${x(g.vehicle.model)}" data-year="${g.vehicle.year}">${x(g.vehicle.year)} ${x(g.vehicle.make)} ${x(g.vehicle.model)}</option>`
      ).join("")}
          </select>
        </div>
        <input type="hidden" id="ra-cat" name="vehicle_category" value="bike"/>
        <div class="field"><label>Category</label><input value="Motorcycle (2-Wheeler)" disabled/></div>
        <div class="field"><label for="ra-year">Year</label><input id="ra-year" name="year" type="number" min="1980" max="2027" value="${x(p.year || "2024")}" required/></div>
        <div class="field">
          <label for="ra-make">Make</label>
          <select id="ra-make" name="make" required disabled>
            <option value="">Loading makes...</option>
          </select>
        </div>
        <div class="field">
          <label for="ra-model">Model</label>
          <select id="ra-model" name="model" required disabled>
            <option value="">Select model</option>
          </select>
        </div>
        <div class="field">
          <label for="ra-part-category">Part Category</label>
          <select id="ra-part-category" name="part_category" required disabled>
            <option value="">Loading categories...</option>
          </select>
        </div>
        <div class="field">
          <label for="ra-part-name">Part Name</label>
          <select id="ra-part-name" name="part_name" required disabled>
            <option value="">Select part name</option>
          </select>
        </div>
        <div class="field"><label for="ra-oem">OEM Number (optional)</label><input id="ra-oem" name="oem_number" value="${x(p.oem_number || "")}"/></div>
        <div class="field"><label for="ra-cond">Condition Preference</label><select id="ra-cond" name="condition_pref"><option value="any">Any</option><option value="new_oem">New OEM</option><option value="new_aftermarket">New Aftermarket</option><option value="refurbished">Refurbished</option><option value="used">Used</option></select></div>
        <div class="field"><label for="ra-qty">Quantity</label><input id="ra-qty" name="quantity" type="number" min="1" value="1" required/></div>
        <div class="field"><label for="ra-budget">Max Budget (₹, optional)</label><input id="ra-budget" name="budget_max" type="number" min="100"/></div>
        <div class="field"><label for="ra-loc">Location</label><input id="ra-loc" name="location" required value="${x(xe.user.city || "Pune")}"/></div>
        <div class="field"><label for="ra-exp">Expiry (hours)</label><input id="ra-exp" name="expires_in_hours" type="number" min="1" max="720" value="72"/></div>
        <div class="field full"><label for="ra-notes">Notes</label><textarea id="ra-notes" name="notes" placeholder="Specify brand preference, OEM code, or urgent delivery needs"></textarea></div>
        <div id="ra-form-error" class="alert alert-danger small-text full hidden" role="alert"></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Post Part Request</button></div>
      </form>
      `,
      (g) => {
        const b = g.querySelector("#ra-gv-pick"), v = g.querySelector("#ra-make"), y = g.querySelector("#ra-model"), E = g.querySelector("#ra-part-category"), P = g.querySelector("#ra-part-name"), M = g.querySelector("#ra-form-error"), j = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Map(), $ = (H, A) => {
          const T = (H || "").trim(), z = (A || "").trim();
          !T || !z || (j.has(T) || j.set(T, /* @__PURE__ */ new Set()), j.get(T).add(z));
        }, S = (H, A) => {
          const T = (H || "").trim(), z = (A || "").trim();
          !T || !z || (k.has(T) || k.set(T, /* @__PURE__ */ new Set()), k.get(T).add(z));
        }, L = (H, A = "") => {
          const T = (H || "").trim();
          if (!T) {
            y.innerHTML = '<option value="">Select model</option>', y.value = "", y.disabled = !0;
            return;
          }
          const z = j.get(T) || /* @__PURE__ */ new Set(), F = Array.from(z).sort((ge, te) => ge.localeCompare(te));
          A && !F.some((ge) => ge.toLowerCase() === A.toLowerCase()) && F.unshift(A), y.innerHTML = [
            '<option value="">Select model</option>',
            ...F.map((ge) => `<option value="${x(ge)}">${x(ge)}</option>`)
          ].join("");
          const ie = F.find((ge) => ge.toLowerCase() === (A || "").toLowerCase());
          y.value = ie || "", y.disabled = !1;
        }, R = (H, A = "") => {
          const T = (H || "").trim();
          if (!T) {
            P.innerHTML = '<option value="">Select part name</option>', P.value = "", P.disabled = !0;
            return;
          }
          const z = k.get(T) || /* @__PURE__ */ new Set(), F = Array.from(z).sort((ge, te) => ge.localeCompare(te));
          A && !F.some((ge) => ge.toLowerCase() === A.toLowerCase()) && F.unshift(A), P.innerHTML = [
            '<option value="">Select part name</option>',
            ...F.map((ge) => `<option value="${x(ge)}">${x(ge)}</option>`)
          ].join("");
          const ie = F.find((ge) => ge.toLowerCase() === (A || "").toLowerCase());
          P.value = ie || "", P.disabled = !1;
        }, C = () => {
          const H = b.selectedOptions[0];
          if (H && H.value) {
            g.querySelector("#ra-cat").value = H.dataset.cat, g.querySelector("#ra-year").value = H.dataset.year;
            const A = H.dataset.make || "", T = H.dataset.model || "";
            $(A, T);
            const z = Array.from(j.keys()).find((F) => F.toLowerCase() === A.toLowerCase()) || A;
            if (z && !Array.from(v.options).some((F) => F.value === z)) {
              const F = document.createElement("option");
              F.value = z, F.textContent = z, v.appendChild(F);
            }
            v.value = z, L(z, T);
          }
        };
        v.addEventListener("change", () => {
          L(v.value, "");
        }), E.addEventListener("change", () => {
          R(E.value, "");
        }), b.addEventListener("change", C), Promise.all([
          ce("/api/catalog/motorcycles").catch(() => ({ motorcycles: [] })),
          ce("/api/catalog/part-categories").catch(() => ({ categories: [] })),
          ce("/api/catalog/parts").catch(() => ({ parts: [] }))
        ]).then(([H, A, T]) => {
          var ge;
          (H.motorcycles || []).forEach((te) => {
            $(te.brand_name, te.model_name);
          }), l.filter((te) => te.vehicle.category === "bike").forEach((te) => $(te.vehicle.make, te.vehicle.model)), p.make && p.model && $(p.make, p.model);
          const z = Array.from(j.keys()).sort((te, le) => te.localeCompare(le));
          if (v.innerHTML = [
            '<option value="">Select make</option>',
            ...z.map((te) => `<option value="${x(te)}">${x(te)}</option>`)
          ].join(""), v.disabled = !1, (A.categories || []).forEach((te) => {
            te.name && !k.has(te.name) && k.set(te.name, /* @__PURE__ */ new Set());
          }), (T.parts || []).forEach((te) => {
            S(te.category_name, te.part_name);
          }), p.part_name) {
            const te = p.part_category || ((ge = (T.parts || []).find((le) => (le.part_name || "").toLowerCase() === p.part_name.toLowerCase())) == null ? void 0 : ge.category_name) || "Brakes";
            S(te, p.part_name), p._resolvedCategory = te;
          }
          const F = Array.from(k.keys()).sort((te, le) => te.localeCompare(le));
          if (E.innerHTML = [
            '<option value="">Select part category</option>',
            ...F.map((te) => `<option value="${x(te)}">${x(te)}</option>`)
          ].join(""), E.disabled = !1, b.value)
            C();
          else if (p.make) {
            const te = z.find((le) => le.toLowerCase() === p.make.toLowerCase()) || p.make;
            v.value = te, L(te, p.model || "");
          } else
            L("", "");
          const ie = p._resolvedCategory || p.part_category || "";
          if (ie) {
            const te = F.find((le) => le.toLowerCase() === ie.toLowerCase()) || ie;
            E.value = te, R(te, p.part_name || "");
          } else
            R("", "");
        }).catch(() => {
          M.textContent = "Failed to load catalog dropdown options. Please close and try again.", M.classList.remove("hidden"), v.disabled = !1, E.disabled = !1;
        });
        const N = g.querySelector("#new-req-form");
        N.addEventListener("submit", (H) => {
          if (H.preventDefault(), M.classList.add("hidden"), !v.value || !y.value || !E.value || !P.value) {
            M.textContent = "Please select Make, Model, Part Category, and Part Name.", M.classList.remove("hidden");
            return;
          }
          ot(N, async () => {
            const A = new FormData(N);
            try {
              await ce("/api/reverse-auction/requests", {
                method: "POST",
                body: {
                  garage_vehicle_id: A.get("garage_vehicle_id") ? Number(A.get("garage_vehicle_id")) : null,
                  vehicle_category: A.get("vehicle_category"),
                  make: A.get("make"),
                  model: A.get("model"),
                  year: Number(A.get("year")),
                  part_name: A.get("part_name"),
                  part_category: A.get("part_category"),
                  oem_number: A.get("oem_number") || null,
                  condition_pref: A.get("condition_pref"),
                  quantity: Number(A.get("quantity")),
                  budget_max: A.get("budget_max") ? Number(A.get("budget_max")) : null,
                  location: A.get("location"),
                  expires_in_hours: Number(A.get("expires_in_hours")),
                  notes: A.get("notes") || null
                }
              }), ft(), o = "mine", J("Reverse auction request posted!", "success"), m();
            } catch (T) {
              M.textContent = T.message, M.classList.remove("hidden"), J(T.message, "error");
            }
          });
        });
      }
    );
  }, m = async () => {
    var g;
    d();
    const p = document.getElementById("ra-list");
    try {
      const b = await ce(`/api/reverse-auction/requests?scope=${o}`);
      if (!b.requests.length) {
        p.innerHTML = sn(
          "No part requests in this view",
          o === "mine" ? "Post a spare-part request or check Matching Open Requests if you sell parts." : "No matching open requests right now.",
          '<button type="button" id="ra-empty-post" class="btn btn-primary btn-sm">+ Post Part Request</button>'
        ), (g = p.querySelector("#ra-empty-post")) == null || g.addEventListener("click", () => f());
        return;
      }
      p.innerHTML = b.requests.map((v) => {
        const y = v.buyer_id === xe.user.id, E = ["open", "quoted", "reopened"].includes(v.status), P = i && !y && E, M = (y || a) && ["open", "quoted", "expired"].includes(v.status), j = (y || a) && E;
        return `
          <article class="card">
            <div class="flex-between">
              <div>
                <h2 class="h2">#${v.id} • ${x(v.part_name)} (Qty: ${v.quantity})</h2>
                <p class="small-text muted">
                  Vehicle: ${x(v.year)} ${x(v.make)} ${x(v.model)} ${x(v.variant || "")} (${x(v.vehicle_category)})
                  ${v.oem_number ? `• OEM: <code>${x(v.oem_number)}</code>` : ""}
                  • Condition Pref: ${x(v.condition_pref)} • Location: ${x(v.location)}
                  • Buyer: ${x(v.buyer_name)}
                </p>
              </div>
              <div style="text-align:right;">
                ${bt(v.status)}
                <div class="small-text muted" style="margin-top:4px;">⏱ ${x(Bb(v))}</div>
                ${v.budget_max ? `<div class="small-text">Target Budget: ${ke(v.budget_max)}</div>` : ""}
              </div>
            </div>
            ${v.notes ? `<p class="small-text">${x(v.notes)}</p>` : ""}

            <div class="flex-row" style="margin:8px 0;">
              ${P ? `<button type="button" class="btn btn-primary btn-sm quote-btn" data-req-id="${v.id}">Submit Seller Quotation</button>` : ""}
              ${M ? `<button type="button" class="btn btn-secondary btn-sm reopen-btn" data-req-id="${v.id}">↻ Reopen Request (+72h)</button>` : ""}
              ${j ? `<button type="button" class="btn btn-ghost btn-sm cancel-req-btn" data-req-id="${v.id}">✕ Cancel Request</button>` : ""}
              ${y ? "" : `<button type="button" class="btn btn-ghost btn-sm chat-ra-btn" data-req-id="${v.id}" data-user-id="${v.buyer_id}" data-part="${x(v.part_name)}">💬 Message Buyer</button>`}
            </div>

            ${v.quotations.length ? `
              <div class="table-wrap" style="margin-top:8px;">
                <table>
                  <thead>
                    <tr>
                      <th>Seller &amp; Reputation</th>
                      <th>Fitment &amp; Condition</th>
                      <th>Quote Breakdown</th>
                      <th>Warranty &amp; ETA</th>
                      <th>Status &amp; Counteroffers</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${v.quotations.map((k) => {
          var A;
          const $ = E && !["accepted", "rejected", "withdrawn"].includes(k.status), S = k.seller_id === xe.user.id, L = $ && (y || S || a), R = $ && (y || a), C = $ && (S || a), N = (A = k.counter_offers) != null && A.length ? k.counter_offers[k.counter_offers.length - 1] : null, H = $ && N && N.status === "pending" && (N.sender_role === "buyer" && (S || a) || N.sender_role === "seller" && (y || a));
          return `
                        <tr>
                          <td>
                            <strong>${x(k.seller_name)}</strong>
                            <div class="small-text muted">${x(k.seller_city || "")} • ★ ${Number(k.seller_rating || 0).toFixed(1)} (${k.seller_completed_orders} orders)</div>
                          </td>
                          <td>
                            ${nt(k.fitment_label, k.fitment_confidence === "confirmed_fit" ? "accent" : "warn", "•")}
                            <div class="small-text muted">${x(k.condition.replaceAll("_", " "))}</div>
                          </td>
                          <td class="tabular">
                            Unit: ${ke(k.effective_unit_price)} × ${v.quantity}<br/>
                            Delivery: ${ke(k.delivery_fee)}<br/>
                            <strong>Total: ${ke(k.effective_total)}</strong>
                          </td>
                          <td class="small-text">${x(k.warranty_terms)}<div class="muted">${k.delivery_days} day(s)</div></td>
                          <td>
                            ${bt(k.status)}
                            ${k.counter_offers.map((T) => `<div class="small-text muted">${x(T.sender_role)}: ${ke(T.proposed_price)} (${x(T.status)})${T.message ? ` — “${x(T.message)}”` : ""}</div>`).join("")}
                          </td>
                          <td>
                            <div class="stack" style="gap:6px;">
                              ${H ? `
                                <button type="button" class="btn btn-success btn-sm co-resp-btn" data-quote-id="${k.id}" data-action="accepted">✓ Accept Counter (${ke(N.proposed_price)})</button>
                                <button type="button" class="btn btn-danger btn-sm co-resp-btn" data-quote-id="${k.id}" data-action="rejected">✕ Decline Counter</button>
                              ` : ""}
                              ${L ? `<button type="button" class="btn btn-secondary btn-sm counter-btn" data-quote-id="${k.id}" data-unit="${k.effective_unit_price}">Counteroffer</button>` : ""}
                              ${R ? `<button type="button" class="btn btn-primary btn-sm accept-btn" data-quote-id="${k.id}" data-unit="${k.effective_unit_price}" data-qty="${v.quantity}" data-deliv="${k.delivery_fee}" data-total="${k.effective_total}">Accept (Simulated Order)</button>` : ""}
                              ${C ? `<button type="button" class="btn btn-ghost btn-sm withdraw-btn" data-quote-id="${k.id}">Withdraw Quote</button>` : ""}
                              ${y && !S ? `<button type="button" class="btn btn-ghost btn-sm chat-ra-btn" data-req-id="${v.id}" data-user-id="${k.seller_id}" data-part="${x(v.part_name)}">💬 Message Seller</button>` : ""}
                            </div>
                          </td>
                        </tr>`;
        }).join("")}
                  </tbody>
                </table>
              </div>` : '<p class="small-text muted">No quotations submitted yet.</p>'}
          </article>`;
      }).join(""), p.querySelectorAll(".reopen-btn").forEach((v) => {
        v.addEventListener("click", async () => {
          try {
            await ce(`/api/reverse-auction/requests/${v.dataset.reqId}/reopen`, { method: "POST" }), J("Request reopened for 72 hours!", "success"), m();
          } catch (y) {
            J(y.message, "error");
          }
        });
      }), p.querySelectorAll(".cancel-req-btn").forEach((v) => {
        v.addEventListener("click", async () => {
          try {
            await ce(`/api/reverse-auction/requests/${v.dataset.reqId}/cancel`, { method: "POST" }), J("Part request cancelled.", "info"), m();
          } catch (y) {
            J(y.message, "error");
          }
        });
      }), p.querySelectorAll(".withdraw-btn").forEach((v) => {
        v.addEventListener("click", async () => {
          try {
            await ce(`/api/reverse-auction/quotations/${v.dataset.quoteId}/withdraw`, { method: "POST" }), J("Quotation withdrawn.", "info"), m();
          } catch (y) {
            J(y.message, "error");
          }
        });
      }), p.querySelectorAll(".co-resp-btn").forEach((v) => {
        v.addEventListener("click", async () => {
          try {
            await ce(`/api/reverse-auction/quotations/${v.dataset.quoteId}/counter/respond`, {
              method: "POST",
              body: { action: v.dataset.action }
            }), J(`Counteroffer ${v.dataset.action}!`, v.dataset.action === "accepted" ? "success" : "info"), m();
          } catch (y) {
            J(y.message, "error");
          }
        });
      }), p.querySelectorAll(".chat-ra-btn").forEach((v) => {
        v.addEventListener("click", async () => {
          try {
            const y = await ce("/api/conversations", {
              method: "POST",
              body: {
                context_type: "part_request",
                context_id: Number(v.dataset.reqId),
                recipient_user_id: Number(v.dataset.userId),
                initial_message: `Regarding Reverse Auction Request #${v.dataset.reqId} (${v.dataset.part})`
              }
            });
            window.appNavigate(`/messages?conv=${y.conversation.id}`);
          } catch (y) {
            J(y.message, "error");
          }
        });
      }), p.querySelectorAll(".quote-btn").forEach((v) => {
        v.addEventListener("click", () => {
          wt(`Submit Quotation for Request #${v.dataset.reqId}`, `
            <form id="quote-form" class="form-grid">
              <div class="field"><label>Unit Price (₹)</label><input name="unit_price" type="number" min="1" required/></div>
              <div class="field"><label>Delivery Fee (₹)</label><input name="delivery_fee" type="number" min="0" value="150" required/></div>
              <div class="field"><label>Condition</label><select name="condition"><option value="new_oem">New OEM</option><option value="new_aftermarket">New Aftermarket</option><option value="refurbished">Refurbished</option><option value="used">Used</option></select></div>
              <div class="field"><label>Fitment Confidence</label><select name="fitment_confidence"><option value="confirmed_fit">Confirmed fit</option><option value="possible_match">Possible match</option></select></div>
              <div class="field"><label>Delivery ETA (days)</label><input name="delivery_days" type="number" min="1" max="60" value="3" required/></div>
              <div class="field"><label>Warranty Terms</label><input name="warranty_terms" required value="6 months replacement warranty"/></div>
              <div class="field full"><label>Notes</label><textarea name="notes" placeholder="OEM verification or batch details"></textarea></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Submit Quotation</button></div>
            </form>
          `, (y) => {
            const E = y.querySelector("#quote-form");
            E.addEventListener("submit", (P) => {
              P.preventDefault(), ot(E, async () => {
                const M = new FormData(E);
                try {
                  await ce(`/api/reverse-auction/requests/${v.dataset.reqId}/quotations`, {
                    method: "POST",
                    body: {
                      unit_price: Number(M.get("unit_price")),
                      delivery_fee: Number(M.get("delivery_fee")),
                      condition: M.get("condition"),
                      fitment_confidence: M.get("fitment_confidence"),
                      delivery_days: Number(M.get("delivery_days")),
                      warranty_terms: M.get("warranty_terms"),
                      notes: M.get("notes") || null
                    }
                  }), ft(), J("Quotation submitted!", "success"), m();
                } catch (j) {
                  J(j.message, "error");
                }
              });
            });
          });
        });
      }), p.querySelectorAll(".counter-btn").forEach((v) => {
        v.addEventListener("click", () => {
          wt("Submit Counteroffer", `
            <form id="counter-form" class="form-grid">
              <div class="field full"><label>Proposed Unit Price (₹)</label><input name="proposed_price" type="number" min="1" required value="${x(v.dataset.unit)}"/></div>
              <div class="field full"><label>Message</label><input name="message" placeholder="e.g. Can you match this price with 2-day shipping?"/></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Send Counteroffer</button></div>
            </form>
          `, (y) => {
            const E = y.querySelector("#counter-form");
            E.addEventListener("submit", (P) => {
              P.preventDefault(), ot(E, async () => {
                const M = new FormData(E);
                try {
                  await ce(`/api/reverse-auction/quotations/${v.dataset.quoteId}/counter`, {
                    method: "POST",
                    body: { proposed_price: Number(M.get("proposed_price")), message: M.get("message") || null }
                  }), ft(), J("Counteroffer sent!", "success"), m();
                } catch (j) {
                  J(j.message, "error");
                }
              });
            });
          });
        });
      }), p.querySelectorAll(".accept-btn").forEach((v) => {
        v.addEventListener("click", () => {
          wt("Confirm Simulated Order Acceptance", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED ORDER CONFIRMATION:</strong><br/>
              Unit Price: ${ke(v.dataset.unit)} × ${x(v.dataset.qty)} + Delivery ${ke(v.dataset.deliv)} = <strong>${ke(v.dataset.total)}</strong>.<br/>
              This academic prototype records a simulated order and commission entry — no real payment is processed.
            </div>
            <form id="accept-quote-form" class="form-grid">
              <div class="field full">
                <label>Payment Mode (Simulated)</label>
                <select name="payment_method">
                  <option value="simulated_upi">Simulated UPI</option>
                  <option value="simulated_card">Simulated Card</option>
                  <option value="direct_agreed">Direct Offline Cash/Transfer</option>
                </select>
              </div>
              <div class="field full">
                <label style="display:flex;align-items:center;gap:8px;font-weight:500;">
                  <input type="checkbox" name="confirm_simulated_order" required style="width:auto;"/>
                  I confirm creating this clearly labelled simulated demo order.
                </label>
              </div>
              <div class="field full"><button type="submit" class="btn btn-success">Accept Quote &amp; Create Demo Order</button></div>
            </form>
          `, (y) => {
            const E = y.querySelector("#accept-quote-form");
            E.addEventListener("submit", (P) => {
              P.preventDefault(), ot(E, async () => {
                var j;
                const M = new FormData(E);
                try {
                  const k = await ce(`/api/reverse-auction/quotations/${v.dataset.quoteId}/accept`, {
                    method: "POST",
                    body: { confirm_simulated_order: !0, payment_method: M.get("payment_method") }
                  });
                  ft(), J(`Simulated Order #${k.order.id} created! Ref: ${((j = k.order.simulated_payment) == null ? void 0 : j.simulated_ref) || ""}`, "success"), m();
                } catch (k) {
                  J(k.message, "error");
                }
              });
            });
          });
        });
      });
    } catch (b) {
      p.innerHTML = `<div class="alert alert-danger">${x(b.message)}</div>`;
    }
  };
  e.querySelectorAll(".ra-scope").forEach((p) => {
    p.addEventListener("click", () => {
      o = p.dataset.scope, m();
    });
  }), document.getElementById("btn-new-part-req").addEventListener("click", () => f()), await m(), n.get("new") === "1" && f({
    make: n.get("make") || "",
    model: n.get("model") || "",
    year: n.get("year") || "2024",
    part_name: n.get("part_name") || "",
    oem_number: n.get("oem_number") || "",
    garage_vehicle_id: n.get("garage_vehicle_id") || ""
  });
}
function ih(e = "") {
  const n = String(e || "").match(/(\d+(?:\.\d+)?)\s*cc/i);
  return n ? Number(n[1]) : null;
}
function qb(e) {
  if (!e.length) return "";
  const n = Math.max(...e.map((d) => Number(d.asking_price) || 1), 1), i = Math.max(...e.map((d) => Number(d.vehicle.odometer_km) || 1), 1), a = 54, l = e.length * a + 34, o = e.map((d, f) => {
    const m = d.vehicle, p = f * a + 22, g = Math.max(12, Math.round(Number(d.asking_price) / n * 230)), b = Math.max(12, Math.round(Number(m.odometer_km) / i * 230));
    return `
        <text x="6" y="${p + 12}" font-size="11.5" font-weight="700" fill="#ffffff">${x(m.make)} ${x(m.model)}</text>
        <rect x="175" y="${p}" width="${g}" height="12" rx="2" fill="#ff5a00"/>
        <text x="${182 + g}" y="${p + 10}" font-size="10.5" fill="#ffb185">${x(ke(d.asking_price))}</text>
        <rect x="175" y="${p + 17}" width="${b}" height="10" rx="2" fill="#4be398"/>
        <text x="${182 + b}" y="${p + 26}" font-size="10.5" fill="#adb4c2">${x(zt(m.odometer_km))}</text>
      `;
  }).join("");
  return `
    <div class="card section-block">
      <div class="flex-between" style="margin-bottom:10px;">
        <h2 class="h3">Visual Price vs. Odometer Snapshot</h2>
        <div class="flex-row small-text muted">
          <span><span style="display:inline-block;width:10px;height:10px;background:#ff5a00;border-radius:2px;margin-right:4px;"></span>Asking Price</span>
          <span><span style="display:inline-block;width:10px;height:10px;background:#4be398;border-radius:2px;margin-right:4px;"></span>Odometer (km)</span>
        </div>
      </div>
      <svg viewBox="0 0 540 ${l}" width="100%" role="img" aria-label="Motorcycle price and odometer visual comparison">${o}</svg>
    </div>`;
}
async function zb(e) {
  var f;
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Side-by-Side Specification Matrix</span>
        <h1 class="h1" style="margin-top:10px;">Compare Motorcycles</h1>
        <p class="muted">Compare up to 3 motorcycles across price, mileage, engine displacement, PPI inspection verdict, and seller trust checks.</p>
      </div>
      <div class="flex-row">
        <a href="/bikes" data-link class="btn btn-secondary btn-sm">Browse All Bikes</a>
        <button type="button" id="cmp-clear-btn" class="btn btn-ghost btn-sm">Clear Selection</button>
      </div>
    </div>

    <div id="compare-root">
      <div class="state-box"><div class="spinner"></div><p>Loading motorcycles for comparison...</p></div>
    </div>
  `;
  const n = document.getElementById("compare-root");
  let i = [], a = !1;
  try {
    i = (await ce("/api/listings?category=bike&page_size=60")).items || [];
  } catch (m) {
    n.innerHTML = `<div class="alert alert-danger">${x(m.message)}</div>`;
    return;
  }
  if (!i.length) {
    n.innerHTML = sn(
      "No motorcycles available to compare",
      "Publish or approve a bike listing first.",
      '<a href="/bikes" data-link class="btn btn-primary btn-sm">Go to Motorcycles</a>'
    );
    return;
  }
  const o = (new URLSearchParams(window.location.search).get("ids") || "").split(",").map((m) => Number(m.trim())).filter((m) => i.some((p) => p.id === m));
  if (o.length)
    gs(o);
  else {
    const m = kn().filter((p) => i.some((g) => g.id === p));
    if (m.length >= 2)
      gs(m);
    else if (i.length >= 2) {
      const p = m.length === 1 ? [m[0], i.find((g) => g.id !== m[0]).id] : [i[0].id, i[1].id];
      gs(p);
    } else i.length === 1 && gs([i[0].id]);
  }
  const d = () => {
    var A;
    const m = kn().filter((T) => i.some((z) => z.id === T)), p = [m[0] || "", m[1] || "", m[2] || ""], g = m.map((T) => i.find((z) => z.id === T)).filter(Boolean), b = g.map((T) => Number(T.asking_price)), v = g.map((T) => Number(T.vehicle.odometer_km)), y = g.map((T) => Number(T.vehicle.year)), E = g.length ? Math.min(...b) : null, P = g.length ? Math.min(...v) : null, M = g.length ? Math.max(...y) : null, j = new Set(b).size > 1, k = new Set(v).size > 1, $ = new Set(y).size > 1, S = g.map((T) => ih(T.vehicle.engine_spec)).filter((T) => T !== null), L = S.length ? Math.max(...S) : null, R = g.length ? Math.max(...g.map((T) => {
      var z;
      return Number(((z = T.completeness) == null ? void 0 : z.completeness_score) || 0);
    })) : null, C = (/* @__PURE__ */ new Date()).getFullYear(), N = [
      {
        label: "Asking Price",
        values: g.map((T) => {
          const z = j && Number(T.asking_price) === E;
          return `<strong>${ke(T.asking_price)}</strong>${z ? '<span class="cmp-winner">Lowest Price</span>' : ""}`;
        }),
        raw: g.map((T) => String(T.asking_price))
      },
      {
        label: "Negotiability",
        values: g.map((T) => T.negotiable ? "Negotiable" : "Fixed price"),
        raw: g.map((T) => String(!!T.negotiable))
      },
      {
        label: "Model Year",
        values: g.map((T) => {
          const z = $ && Number(T.vehicle.year) === M;
          return `${x(T.vehicle.year)}${z ? '<span class="cmp-winner">Newest</span>' : ""}`;
        }),
        raw: g.map((T) => String(T.vehicle.year))
      },
      {
        label: "Odometer",
        values: g.map((T) => {
          const z = k && Number(T.vehicle.odometer_km) === P;
          return `${zt(T.vehicle.odometer_km)}${z ? '<span class="cmp-winner">Lowest Km</span>' : ""}`;
        }),
        raw: g.map((T) => String(T.vehicle.odometer_km))
      },
      {
        label: "Avg. Annual Usage",
        values: g.map((T) => {
          const z = Math.max(1, C - Number(T.vehicle.year));
          return `${zt(Math.round(Number(T.vehicle.odometer_km) / z))} / yr`;
        }),
        raw: g.map((T) => String(Math.round(Number(T.vehicle.odometer_km) / Math.max(1, C - Number(T.vehicle.year)))))
      },
      {
        label: "Engine / Displacement",
        values: g.map((T) => {
          const z = ih(T.vehicle.engine_spec), F = g.length > 1 && z !== null && L !== null && z === L && new Set(S).size > 1;
          return `${x(T.vehicle.engine_spec || "Not specified")}${F ? '<span class="cmp-winner">Largest CC</span>' : ""}`;
        }),
        raw: g.map((T) => String(T.vehicle.engine_spec || ""))
      },
      {
        label: "Fuel & Gearbox",
        values: g.map((T) => `${x(T.vehicle.fuel_type)} · ${x(T.vehicle.transmission)}`),
        raw: g.map((T) => `${T.vehicle.fuel_type}|${T.vehicle.transmission}`)
      },
      {
        label: "Color Finish",
        values: g.map((T) => x(T.vehicle.color || "Not specified")),
        raw: g.map((T) => String(T.vehicle.color || ""))
      },
      {
        label: "Location",
        values: g.map((T) => `${x(T.vehicle.city || "India")}${T.vehicle.state ? `, ${x(T.vehicle.state)}` : ""}`),
        raw: g.map((T) => `${T.vehicle.city}|${T.vehicle.state}`)
      },
      {
        label: "Approved PPI Verdict",
        values: g.map(
          (T) => T.approved_inspection ? `${nt(`PPI ${T.approved_inspection.recommendation}`, T.approved_inspection.recommendation === "BUY" ? "success" : "warn", "✓")} <div class="small-text muted" style="margin-top:4px;">${x(T.approved_inspection.report_date)}</div>` : '<span class="muted">No approved PPI yet</span>'
        ),
        raw: g.map((T) => {
          var z;
          return ((z = T.approved_inspection) == null ? void 0 : z.recommendation) || "none";
        })
      },
      {
        label: "Listing Completeness",
        values: g.map((T) => {
          var ie;
          const z = (ie = T.completeness) == null ? void 0 : ie.completeness_score;
          if (z == null) return "—";
          const F = g.length > 1 && Number(z) === R && new Set(g.map((ge) => {
            var te;
            return (te = ge.completeness) == null ? void 0 : te.completeness_score;
          })).size > 1;
          return `${z} / 100${F ? '<span class="cmp-winner">Most Complete</span>' : ""}`;
        }),
        raw: g.map((T) => {
          var z;
          return String(((z = T.completeness) == null ? void 0 : z.completeness_score) ?? "");
        })
      },
      {
        label: "Document Review",
        values: g.map(
          (T) => nt(T.document_review_state.replaceAll("_", " "), T.document_review_state === "reviewed" ? "success" : "warn", "•")
        ),
        raw: g.map((T) => T.document_review_state)
      },
      {
        label: "Seller & Trust Badges",
        values: g.map((T) => {
          var z, F, ie;
          return `
          <div><strong>${x(((z = T.seller) == null ? void 0 : z.display_name) || "Seller")}</strong> <span class="small-text muted">(${x((((F = T.seller) == null ? void 0 : F.seller_type) || "").replaceAll("_", " "))})</span></div>
          <div class="flex-row" style="margin-top:6px;">${Ev(((ie = T.seller) == null ? void 0 : ie.verified_badges) || [])}</div>
        `;
        }),
        raw: g.map((T) => {
          var z, F;
          return `${(z = T.seller) == null ? void 0 : z.display_name}|${(((F = T.seller) == null ? void 0 : F.verified_badges) || []).join(",")}`;
        })
      },
      {
        label: "Lifecycle Actions",
        values: g.map((T) => `
          <div class="flex-row">
            <a href="/listings/${T.id}" data-link class="btn btn-primary btn-sm">Inspect →</a>
            <a href="/parts?vehicle_category=bike&make=${encodeURIComponent(T.vehicle.make)}&model=${encodeURIComponent(T.vehicle.model)}&year=${T.vehicle.year}" data-link class="btn btn-secondary btn-sm">Parts</a>
          </div>
        `),
        raw: g.map((T) => String(T.id)),
        alwaysShow: !0
      }
    ], H = a ? N.filter((T) => T.alwaysShow || new Set(T.raw).size > 1) : N;
    n.innerHTML = `
      <div class="card section-block">
        <div class="flex-between" style="margin-bottom:14px;">
          <div>
            <h2 class="h3">Select Up to 3 Motorcycles</h2>
            <p class="small-text muted" style="margin:0;">Pick any approved bikes below or click <strong>+ Compare</strong> on any listing card.</p>
          </div>
          <label class="flex-row small-text" style="cursor:pointer;">
            <input type="checkbox" id="cmp-diff-toggle" ${a ? "checked" : ""} style="width:auto;" />
            <span>Highlight Differences Only</span>
          </label>
        </div>

        <div class="compare-slot-bar">
          ${[0, 1, 2].map(
      (T) => `
            <div class="field">
              <label for="cmp-slot-${T}">Motorcycle Slot ${T + 1}${T === 2 ? " (Optional)" : ""}</label>
              <select id="cmp-slot-${T}" class="cmp-slot-select" data-slot="${T}">
                <option value="">— None —</option>
                ${i.map(
        (z) => `
                  <option value="${z.id}" ${Number(p[T]) === z.id ? "selected" : ""}>
                    ${x(z.vehicle.year)} ${x(z.vehicle.make)} ${x(z.vehicle.model)} (${ke(z.asking_price)})
                  </option>`
      ).join("")}
              </select>
            </div>`
    ).join("")}
        </div>
      </div>

      ${g.length === 0 ? sn("No motorcycles selected", "Choose 2 or 3 motorcycles from the slots above to compare specs side-by-side.") : `
        <div class="compare-matrix-wrap section-block">
          <table class="compare-table">
            <thead>
              <tr>
                <th class="cmp-metric-col">Specification</th>
                ${g.map((T) => {
      var ie, ge;
      const z = T.vehicle;
      return `
                      <th class="compare-bike-head">
                        <div class="compare-bike-photo">${(ge = (ie = T.gallery) == null ? void 0 : ie[0]) != null && ge.url ? `<img src="${x(T.gallery[0].url)}" alt="${x(z.year + " " + z.make + " " + z.model)}" />` : oi()}</div>
                        <div class="flex-between" style="align-items:flex-start;">
                          <div>
                            <div class="small-text" style="color:var(--accent);font-weight:800;letter-spacing:0.12em;text-transform:uppercase;">${x(z.make)} · ${x(z.year)}</div>
                            <a href="/listings/${T.id}" data-link style="font-size:17px;font-weight:800;color:#ffffff;text-transform:uppercase;">${x(z.model)}</a>
                            <div class="small-text muted">${x(z.variant || "")}</div>
                          </div>
                          <button type="button" class="btn btn-ghost btn-sm cmp-remove-btn" data-id="${T.id}" title="Remove from comparison">✕</button>
                        </div>
                      </th>`;
    }).join("")}
              </tr>
            </thead>
            <tbody>
              ${H.map((T) => `
                    <tr class="${new Set(T.raw).size > 1 ? "cmp-row-diff" : ""}">
                      <td class="cmp-metric-col">${x(T.label)}</td>
                      ${T.values.map((F) => `<td class="tabular">${F}</td>`).join("")}
                    </tr>`).join("")}
            </tbody>
          </table>
        </div>

        ${qb(g)}
      `}
    `, (A = document.getElementById("cmp-diff-toggle")) == null || A.addEventListener("change", (T) => {
      a = T.target.checked, d();
    }), n.querySelectorAll(".cmp-slot-select").forEach((T) => {
      T.addEventListener("change", () => {
        const z = [];
        n.querySelectorAll(".cmp-slot-select").forEach((F) => {
          const ie = Number(F.value);
          ie && !z.includes(ie) && z.push(ie);
        }), gs(z), d();
      });
    }), n.querySelectorAll(".cmp-remove-btn").forEach((T) => {
      T.addEventListener("click", () => {
        const z = Number(T.dataset.id);
        gs(kn().filter((F) => F !== z)), d();
      });
    });
  };
  (f = document.getElementById("cmp-clear-btn")) == null || f.addEventListener("click", () => {
    Db(), d();
  }), d();
}
async function Hb(e) {
  if (!jt("individual_seller", "dealer", "admin")) {
    e.innerHTML = vl("individual_seller, dealer, or admin");
    return;
  }
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Vehicle Listing Operations</span>
        <h1 class="h1" style="margin-top:10px;">Seller / Dealer Workspace</h1>
        <p class="muted">Submit motorcycle listings for admin review, attach private ownership docs safely, and manage active listings.</p>
      </div>
      <button type="button" id="btn-new-listing" class="btn btn-primary">+ Submit Vehicle Listing</button>
    </div>
    <div id="seller-listings-root"><div class="spinner"></div></div>
  `;
  const n = async () => {
    const i = document.getElementById("seller-listings-root");
    try {
      const a = await ce("/api/listings/mine");
      if (!a.items.length) {
        i.innerHTML = '<div class="state-box"><p>No listings submitted yet. Click "+ Submit Vehicle Listing" above.</p></div>';
        return;
      }
      i.innerHTML = `
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID &amp; Vehicle</th><th>Price</th><th>Listing State</th><th>Doc Review</th><th>Actions</th></tr></thead>
            <tbody>
              ${a.items.map(
        (l) => `
                <tr>
                  <td><a href="/listings/${l.id}" data-link><strong>#${l.id} ${x(l.vehicle.year)} ${x(l.vehicle.make)} ${x(l.vehicle.model)}</strong></a></td>
                  <td class="tabular">${ke(l.asking_price)}</td>
                  <td>${bt(l.listing_state)}</td>
                  <td>${bt(l.document_review_state)}</td>
                  <td class="flex-row">
                    ${l.listing_state === "approved" ? `<button type="button" class="btn btn-secondary btn-sm mod-own-btn" data-id="${l.id}" data-state="paused">Pause</button>` : ""}
                    ${l.listing_state === "paused" || l.listing_state === "rejected" ? `<button type="button" class="btn btn-secondary btn-sm mod-own-btn" data-id="${l.id}" data-state="pending_review">Resubmit</button>` : ""}
                    ${l.listing_state !== "sold" && l.listing_state !== "rejected" ? `<button type="button" class="btn btn-ghost btn-sm mod-own-btn" data-id="${l.id}" data-state="sold">Mark Sold</button>` : ""}
                  </td>
                </tr>`
      ).join("")}
            </tbody>
          </table>
        </div>`, i.querySelectorAll(".mod-own-btn").forEach((l) => {
        l.addEventListener("click", async () => {
          try {
            await ce(`/api/listings/${l.dataset.id}/moderate`, {
              method: "PATCH",
              body: { listing_state: l.dataset.state }
            }), J(`Listing updated to ${l.dataset.state}.`, "success"), n();
          } catch (o) {
            J(o.message, "error");
          }
        });
      });
    } catch (a) {
      i.innerHTML = `<div class="alert alert-danger">${x(a.message)}</div>`;
    }
  };
  document.getElementById("btn-new-listing").addEventListener("click", () => {
    wt("Submit Motorcycle Listing (Requires Admin Review)", `
      <form id="create-listing-form" class="form-grid">
        <input type="hidden" name="category" value="bike"/>
        <div class="field"><label>Category</label><input value="Motorcycle (2-Wheeler)" disabled/></div>
        <div class="field"><label>Year</label><input name="year" type="number" min="1980" max="2027" value="2022" required/></div>
        <div class="field"><label>Make</label><input name="make" required placeholder="e.g. KTM"/></div>
        <div class="field"><label>Model</label><input name="model" required placeholder="e.g. 390 Duke"/></div>
        <div class="field"><label>Variant</label><input name="variant" placeholder="e.g. BS6 Quickshifter+"/></div>
        <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" min="0" value="8400" required/></div>
        <div class="field"><label>Fuel</label><input name="fuel_type" value="Petrol" required/></div>
        <div class="field"><label>Transmission</label><input name="transmission" value="Manual" required/></div>
        <div class="field"><label>Asking Price (₹)</label><input name="asking_price" type="number" min="1000" value="245000" required/></div>
        <div class="field"><label>City</label><input name="city" value="${x(xe.user.city || "Pune")}" required/></div>
        <div class="field"><label>State</label><input name="state" value="${x(xe.user.state || "Maharashtra")}" required/></div>
        <div class="field"><label>Masked Reg Prefix</label><input name="reg_prefix_masked" placeholder="e.g. MH-12-XX"/></div>
        <div class="field full"><label>Description</label><textarea name="description" required minlength="10" placeholder="Service history, ownership count, tyre condition..."></textarea></div>
        <div class="field"><label>Public Photo (JPG/PNG/WEBP)</label><input id="lst-photo" type="file" accept="image/jpeg,image/png,image/webp"/></div>
        <div class="field"><label>Private RC/Ownership Doc (Never Public)</label><input id="lst-priv" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Submit Listing</button></div>
      </form>
    `, (i) => {
      i.querySelector("#create-listing-form").addEventListener("submit", async (a) => {
        a.preventDefault(), await ot(a.target, async () => {
          const l = new FormData(a.target);
          try {
            const o = [], d = [], f = i.querySelector("#lst-photo").files[0], m = i.querySelector("#lst-priv").files[0];
            f && o.push((await ys(f, "public_listing", "listing")).file.id), m && d.push((await ys(m, "private_doc", "listing")).file.id);
            const p = await ce("/api/listings", {
              method: "POST",
              body: {
                category: l.get("category"),
                year: Number(l.get("year")),
                make: l.get("make"),
                model: l.get("model"),
                variant: l.get("variant") || null,
                odometer_km: Number(l.get("odometer_km")),
                fuel_type: l.get("fuel_type"),
                transmission: l.get("transmission"),
                asking_price: Number(l.get("asking_price")),
                city: l.get("city"),
                state: l.get("state"),
                reg_prefix_masked: l.get("reg_prefix_masked") || null,
                description: l.get("description"),
                gallery_file_ids: o,
                private_doc_file_ids: d
              }
            });
            ft(), J(`Listing #${p.listing.id} submitted (${p.listing.listing_state})!`, "success"), n();
          } catch (o) {
            J(o.message, "error");
          }
        });
      });
    });
  }), await n();
}
async function Ub(e) {
  if (!jt("parts_seller", "admin")) {
    e.innerHTML = vl("parts_seller or admin");
    return;
  }
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Spare Parts Inventory</span>
        <h1 class="h1" style="margin-top:10px;">Parts Seller Workspace</h1>
        <p class="muted">Publish spare-part inventory with fitment metadata and quote open Reverse Auction buyer requests.</p>
      </div>
      <a href="/reverse-auction" data-link class="btn btn-primary">Open Reverse Auction Quotes</a>
    </div>

    <form id="add-part-listing-form" class="card form-grid section-block">
      <h2 class="h2 full">Create New Spare Part Listing</h2>
      <div class="field"><label>Part Name</label><input name="name" required placeholder="e.g. Ceramic Front Brake Pad Set"/></div>
      <div class="field"><label>Category</label><input name="category" required value="Brakes"/></div>
      <div class="field"><label>System Zone</label><select name="system_zone"><option value="brakes">Brakes</option><option value="engine">Engine</option><option value="filters_fluids">Filters &amp; Fluids</option><option value="suspension">Suspension</option><option value="electrical">Electrical</option><option value="transmission">Transmission</option><option value="body">Body</option></select></div>
      <div class="field"><label>Brand</label><input name="brand" required placeholder="e.g. Bosch, TVS Girling"/></div>
      <div class="field"><label>OEM Part Number</label><input name="oem_number" placeholder="e.g. 55810M75J00"/></div>
      <div class="field"><label>Condition</label><select name="condition"><option value="new_oem">New OEM</option><option value="new_aftermarket">New Aftermarket</option><option value="refurbished">Refurbished</option><option value="used">Used</option></select></div>
      <input type="hidden" name="vehicle_category" value="bike"/>
      <div class="field"><label>Vehicle Category</label><input value="Motorcycle (2-Wheeler)" disabled/></div>
      <div class="field"><label>Compatible Make</label><input name="fitment_make" required placeholder="e.g. KTM, Royal Enfield"/></div>
      <div class="field"><label>Compatible Model</label><input name="fitment_model" required placeholder="e.g. 390 Duke, Classic 350"/></div>
      <div class="field"><label>Fitment Confidence</label><select name="fitment_confidence"><option value="confirmed_fit">Confirmed fit</option><option value="possible_match">Possible match</option></select></div>
      <div class="field"><label>Year From</label><input name="year_from" type="number" value="2018" required/></div>
      <div class="field"><label>Year To</label><input name="year_to" type="number" value="2025" required/></div>
      <div class="field"><label>Price (₹)</label><input name="price" type="number" min="1" required value="1850"/></div>
      <div class="field"><label>Stock Qty</label><input name="stock_qty" type="number" min="0" required value="8"/></div>
      <div class="field"><label>Warranty Terms</label><input name="warranty_terms" required value="6 months manufacturer warranty"/></div>
      <div class="field"><label>Return Terms</label><input name="return_terms" required value="7-day unused box return"/></div>
      <div class="field"><label>Seller Location</label><input name="location" required value="${x(xe.user.city || "Pune")}"/></div>
      <div class="field" style="justify-content:center;"><label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="is_safety_critical" style="width:auto;"/> Safety-Critical Part</label></div>
      <div class="field full"><button type="submit" class="btn btn-primary">Publish Spare Part Listing</button></div>
    </form>
  `, document.getElementById("add-part-listing-form").addEventListener("submit", async (n) => {
    n.preventDefault(), await ot(n.target, async () => {
      const i = new FormData(n.target);
      try {
        await ce("/api/parts/listings", {
          method: "POST",
          body: {
            name: i.get("name"),
            category: i.get("category"),
            system_zone: i.get("system_zone"),
            brand: i.get("brand"),
            oem_number: i.get("oem_number") || null,
            condition: i.get("condition"),
            vehicle_category: i.get("vehicle_category"),
            fitment_make: i.get("fitment_make"),
            fitment_model: i.get("fitment_model"),
            fitment_confidence: i.get("fitment_confidence"),
            year_from: Number(i.get("year_from")),
            year_to: Number(i.get("year_to")),
            price: Number(i.get("price")),
            stock_qty: Number(i.get("stock_qty")),
            warranty_terms: i.get("warranty_terms"),
            return_terms: i.get("return_terms"),
            location: i.get("location"),
            is_safety_critical: i.get("is_safety_critical") === "on"
          }
        }), J("Part listing published!", "success"), n.target.reset();
      } catch (a) {
        J(a.message, "error");
      }
    });
  });
}
async function Wb(e) {
  if (!jt("inspector", "garage_partner", "admin")) {
    e.innerHTML = vl("inspector, garage_partner, or admin");
    return;
  }
  let n;
  try {
    n = await ce("/api/inspections/bookings?scope=assigned");
  } catch (a) {
    e.innerHTML = `<div class="alert alert-danger">${x(a.message)}</div>`;
    return;
  }
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Inspection &amp; Workshop Queue</span>
        <h1 class="h1" style="margin-top:10px;">Inspector &amp; Garage Partner Queue</h1>
        <p class="muted">Accept/reject assigned PPI slots, record 12-section checklist findings &amp; photo evidence, or log provider-verified garage service records.</p>
      </div>
      <a href="/inspections" data-link class="btn btn-primary">Open Inspection Workbench</a>
    </div>
    <div class="table-wrap section-block">
      <table>
        <thead><tr><th>Booking</th><th>Vehicle</th><th>Location</th><th>Acceptance</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          ${n.bookings.map(
    (a) => `
            <tr>
              <td>#${a.id}</td>
              <td>${x(a.year)} ${x(a.make)} ${x(a.model)}</td>
              <td>${x(a.location)}</td>
              <td>${bt(a.acceptance_state || "assigned")}</td>
              <td>${bt(a.status)}</td>
              <td><a href="/inspections?booking=${a.id}" data-link class="btn btn-secondary btn-sm">Open Checklist</a></td>
            </tr>`
  ).join("") || '<tr><td colspan="6" class="muted">No assignments currently queued for your account.</td></tr>'}
        </tbody>
      </table>
    </div>
    ${jt("garage_partner", "admin") ? `
      <form id="pv-service-form" class="card form-grid">
        <h2 class="h2 full">Log Provider-Verified Service Record (For Customer Garage Vehicle)</h2>
        <div class="field"><label>Garage Vehicle ID</label><input name="garage_vehicle_id" type="number" min="1" required/></div>
        <div class="field"><label>Date</label><input name="service_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
        <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="30000"/></div>
        <div class="field"><label>Workshop Name</label><input name="workshop_name" required value="${x(xe.profiles.garage_partner ? xe.profiles.garage_partner.workshop_name : xe.user.full_name)}"/></div>
        <div class="field"><label>Total Cost (₹)</label><input name="total_cost" type="number" min="0" required value="3200"/></div>
        <div class="field full"><label>Verified Work Performed</label><textarea name="work_performed" required></textarea></div>
        <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Record Provider-Verified Service</button></div>
      </form>` : ""}
  `;
  const i = document.getElementById("pv-service-form");
  i && i.addEventListener("submit", async (a) => {
    a.preventDefault(), await ot(i, async () => {
      const l = new FormData(a.target);
      try {
        await ce(`/api/garage/vehicles/${l.get("garage_vehicle_id")}/services/provider-verified`, {
          method: "POST",
          body: {
            service_date: l.get("service_date"),
            odometer_km: Number(l.get("odometer_km")),
            workshop_name: l.get("workshop_name"),
            work_performed: l.get("work_performed"),
            total_cost: Number(l.get("total_cost"))
          }
        }), J("Provider-verified service record saved!", "success"), a.target.reset();
      } catch (o) {
        J(o.message, "error");
      }
    });
  });
}
async function Gb(e) {
  if (!jt("admin")) {
    e.innerHTML = vl("admin");
    return;
  }
  let n = "listings";
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Platform Governance</span>
        <h1 class="h1" style="margin-top:10px;">Admin Operations Dashboard</h1>
        <p class="muted">User/role management, verification approvals, listing moderation, PPI assignment &amp; report review, complaints, configurable commissions, and audit logs.</p>
      </div>
    </div>
    <div id="admin-kpis" class="kpi-grid section-block"><div class="spinner"></div></div>
    <div class="tabs" role="tablist">
      <button type="button" class="tab-btn active" data-tab="listings">Listings</button>
      <button type="button" class="tab-btn" data-tab="inspections">Inspections</button>
      <button type="button" class="tab-btn" data-tab="verifications">Verifications</button>
      <button type="button" class="tab-btn" data-tab="users">Users &amp; Roles</button>
      <button type="button" class="tab-btn" data-tab="complaints">Complaints</button>
      <button type="button" class="tab-btn" data-tab="settings">Fees &amp; Commissions</button>
      <button type="button" class="tab-btn" data-tab="audit">Audit Logs</button>
    </div>
    <div id="admin-tab-body"><div class="spinner"></div></div>
  `;
  const i = async () => {
    try {
      const l = (await ce("/api/admin/overview")).overview;
      document.getElementById("admin-kpis").innerHTML = `
        <div class="kpi-card"><div class="kpi-label">Total Users</div><div class="kpi-value">${l.total_users}</div></div>
        <div class="kpi-card"><div class="kpi-label">Pending Listings</div><div class="kpi-value">${l.listings_by_state.pending_review || 0}</div></div>
        <div class="kpi-card"><div class="kpi-label">Pending Verifications</div><div class="kpi-value">${l.pending_verifications}</div></div>
        <div class="kpi-card"><div class="kpi-label">Simulated Orders</div><div class="kpi-value">${l.simulated_orders_count} (${ke(l.simulated_gross_volume)})</div></div>
        <div class="kpi-card"><div class="kpi-label">Open Complaints</div><div class="kpi-value">${l.open_complaints}</div></div>
      `;
    } catch (l) {
      document.getElementById("admin-kpis").innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${x(l.message)}</div>`;
    }
  }, a = async () => {
    const l = document.getElementById("admin-tab-body");
    l.innerHTML = '<div class="spinner"></div>';
    try {
      if (n === "listings") {
        const o = await ce("/api/admin/listings");
        l.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Listing</th><th>Seller</th><th>Price</th><th>State</th><th>Docs</th><th>Actions</th></tr></thead>
              <tbody>
                ${o.items.map(
          (d) => `
                  <tr>
                    <td><a href="/listings/${d.id}" data-link>#${d.id} ${x(d.vehicle.year)} ${x(d.vehicle.make)} ${x(d.vehicle.model)}</a></td>
                    <td>${x(d.seller.display_name)}</td>
                    <td class="tabular">${ke(d.asking_price)}</td>
                    <td>${bt(d.listing_state)}</td>
                    <td>${bt(d.document_review_state)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-lst-btn" data-id="${d.id}" data-state="approved" data-doc="reviewed">Approve + Docs Reviewed</button>
                      <button type="button" class="btn btn-danger btn-sm adm-lst-btn" data-id="${d.id}" data-state="rejected" data-doc="flagged">Reject</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-lst-btn" data-id="${d.id}" data-state="paused">Pause</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, l.querySelectorAll(".adm-lst-btn").forEach((d) => {
          d.addEventListener("click", async () => {
            try {
              await ce(`/api/listings/${d.dataset.id}/moderate`, {
                method: "PATCH",
                body: {
                  listing_state: d.dataset.state,
                  document_review_state: d.dataset.doc || null,
                  review_notes: `Admin set state=${d.dataset.state}`
                }
              }), J(`Listing #${d.dataset.id} -> ${d.dataset.state}`, "success"), await i(), a();
            } catch (f) {
              J(f.message, "error");
            }
          });
        });
      } else if (n === "inspections") {
        const [o, d] = await Promise.all([
          ce("/api/inspections/bookings?scope=all"),
          ce("/api/inspections/workforce")
        ]), f = [
          ...d.inspectors.map((m) => ({ id: m.id, type: "inspector", label: `[Inspector] ${m.full_name} (${m.city || "Any"})` })),
          ...d.garage_partners.map((m) => ({ id: m.id, type: "garage_partner", label: `[Garage] ${m.workshop_name} (${m.city || "Any"})` }))
        ];
        l.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Booking</th><th>Vehicle &amp; Customer</th><th>Status</th><th>Assign Inspector / Partner</th><th>Report Review</th></tr></thead>
              <tbody>
                ${o.bookings.map(
          (m) => `
                  <tr>
                    <td><a href="/inspections?booking=${m.id}" data-link>#${m.id}</a></td>
                    <td>${x(m.year)} ${x(m.make)} ${x(m.model)}<div class="small-text muted">${x(m.customer_name)} • ${x(m.location)}</div></td>
                    <td>${bt(m.status)}</td>
                    <td>
                      <div class="flex-row">
                        <select class="wf-select" data-bid="${m.id}" aria-label="Select assignee for booking #${m.id}">
                          ${f.map((p) => {
            const g = Number(m.assignee_user_id) === Number(p.id) && m.assignee_type === p.type;
            return `<option value="${p.id}:${p.type}" ${g ? "selected" : ""}>${x(p.label)}</option>`;
          }).join("")}
                        </select>
                        <button type="button" class="btn btn-secondary btn-sm adm-assign-btn" data-bid="${m.id}">Assign</button>
                      </div>
                    </td>
                    <td class="flex-row">
                      ${m.status === "submitted" ? `
                        <button type="button" class="btn btn-success btn-sm adm-rev-btn" data-bid="${m.id}" data-status="approved">Approve Report</button>
                        <button type="button" class="btn btn-danger btn-sm adm-rev-btn" data-bid="${m.id}" data-status="revision_required">Request Revision</button>
                      ` : `<a href="/inspections?booking=${m.id}" data-link class="btn btn-ghost btn-sm">View</a>`}
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, l.querySelectorAll(".adm-assign-btn").forEach((m) => {
          m.addEventListener("click", async () => {
            await ot(m, async () => {
              const p = l.querySelector(`.wf-select[data-bid="${m.dataset.bid}"]`);
              if (!p || !p.value) {
                J("No inspector or garage partner available to assign.", "error");
                return;
              }
              const [g, b] = p.value.split(":");
              try {
                await ce(`/api/inspections/bookings/${m.dataset.bid}/assign`, {
                  method: "POST",
                  body: { assignee_user_id: Number(g), assignee_type: b }
                }), J(`Booking #${m.dataset.bid} assigned!`, "success"), a();
              } catch (v) {
                J(v.message, "error");
              }
            });
          });
        }), l.querySelectorAll(".adm-rev-btn").forEach((m) => {
          m.addEventListener("click", async () => {
            try {
              await ce(`/api/inspections/bookings/${m.dataset.bid}/review`, {
                method: "POST",
                body: { review_status: m.dataset.status, review_notes: `Admin review decision: ${m.dataset.status}` }
              }), J(`Report #${m.dataset.bid} marked ${m.dataset.status}!`, "success"), a();
            } catch (p) {
              J(p.message, "error");
            }
          });
        });
      } else if (n === "verifications") {
        const o = await ce("/api/admin/verifications");
        l.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Badge Type</th><th>Evidence</th><th>Status</th><th>Decision</th></tr></thead>
              <tbody>
                ${o.verifications.map(
          (d) => `
                  <tr>
                    <td><strong>${x(d.user_name)}</strong><div class="small-text muted">${x(d.user_email)}</div></td>
                    <td>${nt(d.badge_type.replaceAll("_", " "), "info", "•")}</td>
                    <td class="small-text">${x(d.evidence_note || "")} ${d.evidence_url ? `<a href="${x(d.evidence_url)}" target="_blank">[File]</a>` : ""}</td>
                    <td>${bt(d.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-ver-btn" data-id="${d.id}" data-status="approved">Approve</button>
                      <button type="button" class="btn btn-danger btn-sm adm-ver-btn" data-id="${d.id}" data-status="rejected">Reject</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, l.querySelectorAll(".adm-ver-btn").forEach((d) => {
          d.addEventListener("click", async () => {
            try {
              await ce(`/api/admin/verifications/${d.dataset.id}`, {
                method: "PATCH",
                body: { status: d.dataset.status, review_notes: `Reviewed by admin (${d.dataset.status})` }
              }), J("Verification decision saved!", "success"), await i(), a();
            } catch (f) {
              J(f.message, "error");
            }
          });
        });
      } else if (n === "users") {
        const o = await ce("/api/admin/users");
        l.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Roles</th><th>Verified Badges</th><th>Manage Roles</th></tr></thead>
              <tbody>
                ${o.users.map(
          (d) => `
                  <tr>
                    <td><strong>${x(d.full_name)}</strong><div class="small-text muted">${x(d.email)}</div></td>
                    <td>${d.roles.map((f) => nt(f, "info", "•")).join(" ")}</td>
                    <td>${d.verified_badges.map((f) => nt(f, "success", "✓")).join(" ") || "—"}</td>
                    <td>
                      <button type="button" class="btn btn-secondary btn-sm adm-role-btn" data-uid="${d.id}" data-roles="${x(d.roles.join(","))}" data-active="${d.is_active}">Edit Roles</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, l.querySelectorAll(".adm-role-btn").forEach((d) => {
          d.addEventListener("click", () => {
            const f = d.dataset.roles.split(","), m = ["customer", "individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin"];
            wt(`Manage Roles for User #${d.dataset.uid}`, `
              <form id="adm-role-form" class="stack">
                ${m.map(
              (p) => `<label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="roles" value="${p}" ${f.includes(p) ? "checked" : ""} style="width:auto;"/> ${p}</label>`
            ).join("")}
                <label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="is_active" ${d.dataset.active === "true" ? "checked" : ""} style="width:auto;"/> Account Active</label>
                <button type="submit" class="btn btn-primary btn-sm">Save Roles</button>
              </form>
            `, (p) => {
              p.querySelector("#adm-role-form").addEventListener("submit", async (g) => {
                g.preventDefault(), await ot(g.target, async () => {
                  const b = Array.from(p.querySelectorAll('input[name="roles"]:checked')).map((y) => y.value), v = p.querySelector('input[name="is_active"]').checked;
                  try {
                    await ce(`/api/admin/users/${d.dataset.uid}/roles`, {
                      method: "PATCH",
                      body: { roles: b, is_active: v }
                    }), ft(), J("User roles updated!", "success"), a();
                  } catch (y) {
                    J(y.message, "error");
                  }
                });
              });
            });
          });
        });
      } else if (n === "complaints") {
        const o = await ce("/api/admin/complaints");
        l.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>ID &amp; Target</th><th>Reporter</th><th>Reason &amp; Details</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${o.complaints.map(
          (d) => `
                  <tr>
                    <td>#${d.id} (${x(d.target_type)} #${d.target_id})</td>
                    <td>${x(d.reporter_name)}</td>
                    <td><strong>${x(d.reason)}</strong><div class="small-text muted">${x(d.details)}</div></td>
                    <td>${bt(d.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-comp-btn" data-id="${d.id}" data-status="resolved">Resolve</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-comp-btn" data-id="${d.id}" data-status="dismissed">Dismiss</button>
                    </td>
                  </tr>`
        ).join("") || '<tr><td colspan="5" class="muted">No complaints filed.</td></tr>'}
              </tbody>
            </table>
          </div>`, l.querySelectorAll(".adm-comp-btn").forEach((d) => {
          d.addEventListener("click", async () => {
            try {
              await ce(`/api/admin/complaints/${d.dataset.id}`, {
                method: "PATCH",
                body: { status: d.dataset.status, resolution_notes: `Admin marked ${d.dataset.status}` }
              }), J("Complaint updated!", "success"), await i(), a();
            } catch (f) {
              J(f.message, "error");
            }
          });
        });
      } else if (n === "settings") {
        const [o, d] = await Promise.all([ce("/api/admin/settings"), ce("/api/orders?scope=all")]), f = Object.fromEntries(o.settings.map((m) => [m.key, m.value]));
        l.innerHTML = `
          <form id="adm-settings-form" class="card form-grid section-block">
            <h2 class="h3 full">Configurable Prototype Pricing &amp; Commission Rates</h2>
            <div class="field"><label>Platform Title</label><input name="platform_title" value="${x(f.platform_title || "")}" /></div>
            <div class="field"><label>Bike PPI Fee (₹)</label><input name="inspection_fee_bike" type="number" value="${x(f.inspection_fee_bike || 699)}" /></div>
            <div class="field"><label>Parts Commission Rate (0-0.5)</label><input name="parts_commission_rate" type="number" step="0.01" value="${x(f.parts_commission_rate || 0.05)}" /></div>
            <div class="field"><label>Inspection Commission Rate (0-0.5)</label><input name="inspection_commission_rate" type="number" step="0.01" value="${x(f.inspection_commission_rate || 0.15)}" /></div>
            <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Save Configuration</button></div>
          </form>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Simulated Order</th><th>Gross</th><th>Commission</th><th>Settlement</th><th>Action</th></tr></thead>
              <tbody>
                ${d.orders.map(
          (m) => `
                  <tr>
                    <td>#${m.id} • ${x(m.item_summary)}</td>
                    <td class="tabular">${ke(m.total_amount)}</td>
                    <td class="tabular">${ke(m.commission_amount)} (${Math.round(m.commission_rate * 100)}%)</td>
                    <td>${m.commission_record ? bt(m.commission_record.settlement_status) : "—"}</td>
                    <td>${m.commission_record && m.commission_record.settlement_status === "simulated_pending" ? `<button type="button" class="btn btn-secondary btn-sm adm-settle-btn" data-cid="${m.commission_record.id}">Mark Simulated Settled</button>` : "—"}</td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, l.querySelector("#adm-settings-form").addEventListener("submit", async (m) => {
          m.preventDefault(), await ot(m.target, async () => {
            const p = new FormData(m.target);
            try {
              await ce("/api/admin/settings", {
                method: "PUT",
                body: {
                  platform_title: p.get("platform_title"),
                  inspection_fee_bike: Number(p.get("inspection_fee_bike")),
                  parts_commission_rate: Number(p.get("parts_commission_rate")),
                  inspection_commission_rate: Number(p.get("inspection_commission_rate"))
                }
              }), await qs(), J("Platform settings updated!", "success");
            } catch (g) {
              J(g.message, "error");
            }
          });
        }), l.querySelectorAll(".adm-settle-btn").forEach((m) => {
          m.addEventListener("click", async () => {
            try {
              await ce(`/api/admin/commissions/${m.dataset.cid}/settle`, { method: "POST" }), J("Simulated settlement recorded!", "success"), a();
            } catch (p) {
              J(p.message, "error");
            }
          });
        });
      } else if (n === "audit") {
        const o = await ce("/api/admin/audit-logs");
        l.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Target</th><th>Metadata</th></tr></thead>
              <tbody>
                ${o.audit_logs.map(
          (d) => `
                  <tr>
                    <td class="small-text">${Tn(d.created_at)}</td>
                    <td>${x(d.actor_name || "System")} (${x(d.actor_role || "")})</td>
                    <td><code>${x(d.action)}</code></td>
                    <td>${x(d.target_type)} ${d.target_id ? `#${d.target_id}` : ""}</td>
                    <td class="small-text muted">${x(JSON.stringify(d.metadata))}</td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`;
      }
    } catch (o) {
      l.innerHTML = `<div class="alert alert-danger">${x(o.message)}</div>`;
    }
  };
  e.querySelectorAll(".tab-btn").forEach((l) => {
    l.addEventListener("click", () => {
      e.querySelectorAll(".tab-btn").forEach((o) => o.classList.remove("active")), l.classList.add("active"), n = l.dataset.tab, a();
    });
  }), await i(), await a();
}
const Kb = Array.from({ length: 22 }, (e, n) => 2026 - n), Yb = [
  { value: 0, label: "Brand New (0 km)" },
  { value: 500, label: "Up to 1,000 km (~500 km)" },
  { value: 1500, label: "1,000 – 2,500 km (~1,500 km)" },
  { value: 2500, label: "2,500 – 4,000 km (~2,500 km)" },
  { value: 4500, label: "4,000 – 6,000 km (~4,500 km)" },
  { value: 7500, label: "6,000 – 10,000 km (~7,500 km)" },
  { value: 1e4, label: "10,000 – 15,000 km (~10,000 km)" },
  { value: 15e3, label: "15,000 – 20,000 km (~15,000 km)" },
  { value: 2e4, label: "20,000 – 30,000 km (~20,000 km)" },
  { value: 3e4, label: "30,000 – 45,000 km (~30,000 km)" },
  { value: 45e3, label: "45,000 – 60,000 km (~45,000 km)" },
  { value: 6e4, label: "60,000+ km (~60,000 km)" }
], Qb = [
  75e3,
  1e5,
  125e3,
  15e4,
  175e3,
  2e5,
  245e3,
  275e3,
  3e5,
  35e4,
  4e5,
  5e5,
  65e4,
  85e4,
  1e6,
  125e4,
  15e5,
  18e5,
  22e5,
  26e5,
  3e6,
  35e5
], Xb = [
  "Ahmedabad",
  "Bengaluru",
  "Chandigarh",
  "Chennai",
  "Delhi NCR",
  "Gurugram",
  "Hyderabad",
  "Jaipur",
  "Kochi",
  "Kolkata",
  "Mumbai",
  "New Delhi",
  "Pune",
  "Surat"
], Zb = [
  { make: "Aprilia", model: "RS 457", variant: "Racing Stripes", engine_spec: "457 cc Parallel-Twin · 6-Speed", fuel_type: "Petrol", transmission: "Manual" },
  { make: "BMW", model: "G 310 RR", variant: "Style Sport", engine_spec: "312 cc Single · 6-Speed", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Ducati", model: "Monster SP", variant: "Ohlins Edition", engine_spec: "937 cc Testastretta 11° · 6-Speed DQS", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Honda", model: "CB350RS", variant: "New Hue Edition", engine_spec: "348 cc Single · 5-Speed", fuel_type: "Petrol", transmission: "Manual" },
  { make: "KTM", model: "390 Duke", variant: "Gen-3 LC4c", engine_spec: "399 cc LC4c · 6-Speed QS", fuel_type: "Petrol", transmission: "Manual" },
  { make: "KTM", model: "250 Duke", variant: "Gen-3 SOHC", engine_spec: "249 cc Single · 6-Speed QS+", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Kawasaki", model: "Ninja ZX-6R", variant: "636 Supersport", engine_spec: "636 cc Inline-4 · 6-Speed KQS", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Royal Enfield", model: "Classic 350", variant: "Signals Marsh Grey", engine_spec: "349 cc J-Series · 5-Speed", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Suzuki", model: "Gixxer SF 250", variant: "MotoGP Edition", engine_spec: "249 cc SOCS · 6-Speed", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Triumph", model: "Speed 400", variant: "TR-Series", engine_spec: "398 cc TR-Series · 6-Speed", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Yamaha", model: "YZF-R15M", variant: "World GP / Carbon", engine_spec: "155 cc VVA · 6-Speed QS", fuel_type: "Petrol", transmission: "Manual" }
];
function Jb() {
  const e = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
  return [
    { value: e(0), label: `Today (${e(0)})` },
    { value: e(30), label: `1 Month Ago (${e(30)})` },
    { value: e(90), label: `3 Months Ago (${e(90)})` },
    { value: e(180), label: `6 Months Ago (${e(180)})` },
    { value: e(365), label: `1 Year Ago (${e(365)})` },
    { value: e(730), label: `2 Years Ago (${e(730)})` },
    { value: e(1095), label: `3 Years Ago (${e(1095)})` },
    { value: e(1460), label: `4 Years Ago (${e(1460)})` },
    { value: e(1825), label: `5 Years Ago (${e(1825)})` }
  ];
}
function xn(e, n, i = n) {
  if (!e) return;
  const a = String(n ?? "");
  if (a && !Array.from(e.options).some((l) => l.value === a)) {
    const l = document.createElement("option");
    l.value = a, l.textContent = i || a, e.appendChild(l);
  }
  e.value = a;
}
async function ex(e) {
  if (!xe.user) {
    e.innerHTML = sn(
      "Sign in to access My Garage",
      "Manage your motorcycles, service records, maintenance reminders, fuel/repair expenses, RC/Insurance/PUC documents, and shareable resale summaries.",
      `<a href="${x(wn())}" data-link class="btn btn-primary">Sign In / Register</a>`
    );
    return;
  }
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Ownership &amp; Maintenance</span>
        <h1 class="h1" style="margin-top:10px;">My Bike Garage</h1>
        <p class="muted">Complete motorcycle ownership dashboard: bike health, service history, parts replacements, reminders, expenses &amp; documents.</p>
      </div>
      <button type="button" id="btn-add-garage-vehicle" class="btn btn-primary">+ Add Motorcycle to Garage</button>
    </div>
    <div id="garage-root"><div class="state-box"><div class="spinner"></div><p>Loading your motorcycles...</p></div></div>
  `;
  let n = null, i = !1;
  const a = async () => {
    var b, v;
    let o = [];
    try {
      o = (await ce("/api/listings?category=bike&page_size=100")).items || [];
    } catch {
      o = [];
    }
    const d = [
      ...o.map((y) => ({
        make: y.vehicle.make,
        model: y.vehicle.model,
        variant: y.vehicle.variant || "",
        engine_spec: y.vehicle.engine_spec || "",
        fuel_type: y.vehicle.fuel_type || "Petrol",
        transmission: y.vehicle.transmission || "Manual",
        city: y.vehicle.city || ""
      })),
      ...Zb
    ], f = [
      .../* @__PURE__ */ new Set([
        ...Xb,
        ...d.map((y) => y.city).filter(Boolean),
        ...(b = xe.user) != null && b.city ? [xe.user.city] : []
      ])
    ].sort((y, E) => y.localeCompare(E)), m = f.includes((v = xe.user) == null ? void 0 : v.city) ? xe.user.city : "Pune", p = [...new Set(d.map((y) => y.engine_spec).filter(Boolean))].sort((y, E) => y.localeCompare(E)), g = Jb();
    wt(
      "Add Motorcycle to My Garage",
      `
      <form id="add-gv-form" class="form-grid">
        <div class="field full">
          <label for="gv-import-listing">Quick Import from Platform Marketplace (Optional)</label>
          <select id="gv-import-listing" name="listing_id">
            <option value="">-- Enter external motorcycle via dropdowns below --</option>
            ${o.map(
        (y) => `<option value="${y.id}" data-make="${x(y.vehicle.make)}" data-model="${x(y.vehicle.model)}" data-variant="${x(y.vehicle.variant || "")}" data-year="${y.vehicle.year}" data-odo="${y.vehicle.odometer_km}" data-fuel="${x(y.vehicle.fuel_type)}" data-trans="${x(y.vehicle.transmission)}" data-engine="${x(y.vehicle.engine_spec || "")}" data-price="${y.asking_price}" data-city="${x(y.vehicle.city || "")}">
                  ${x(y.vehicle.year)} ${x(y.vehicle.make)} ${x(y.vehicle.model)} (${ke(y.asking_price)})
                </option>`
      ).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-cat">Category</label>
          <select id="gv-cat" name="category" required>
            <option value="bike" selected>Motorcycle (2-Wheeler)</option>
          </select>
        </div>
        <div class="field">
          <label for="gv-year">Year</label>
          <select id="gv-year" name="year" required>
            ${Kb.map((y) => `<option value="${y}" ${y === 2023 ? "selected" : ""}>${y}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-make">Make</label>
          <select id="gv-make" name="make" required></select>
        </div>
        <div class="field">
          <label for="gv-model">Model</label>
          <select id="gv-model" name="model" required></select>
        </div>
        <div class="field">
          <label for="gv-variant">Variant</label>
          <select id="gv-variant" name="variant">
            <option value="">-- Any / Standard Variant --</option>
          </select>
        </div>
        <div class="field">
          <label for="gv-engine">Engine / CC</label>
          <select id="gv-engine" name="engine_spec">
            <option value="">-- Select Engine / CC --</option>
            ${p.map((y) => `<option value="${x(y)}">${x(y)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-odo">Current Odometer (km)</label>
          <select id="gv-odo" name="current_odometer" required>
            ${Yb.map((y) => `<option value="${y.value}" ${y.value === 4500 ? "selected" : ""}>${x(y.label)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-fuel">Fuel</label>
          <select id="gv-fuel" name="fuel_type" required>
            <option value="Petrol" selected>Petrol</option>
            <option value="Electric">Electric</option>
            <option value="Flex-Fuel / E20">Flex-Fuel / E20</option>
          </select>
        </div>
        <div class="field">
          <label for="gv-trans">Transmission</label>
          <select id="gv-trans" name="transmission" required>
            <option value="Manual" selected>Manual</option>
            <option value="Automatic">Automatic / DCT</option>
            <option value="CVT">CVT</option>
            <option value="Single-Speed">Single-Speed (Electric)</option>
          </select>
        </div>
        <div class="field">
          <label for="gv-city">City</label>
          <select id="gv-city" name="city">
            ${f.map((y) => `<option value="${x(y)}" ${y === m ? "selected" : ""}>${x(y)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-price">Purchase Price (₹, optional)</label>
          <select id="gv-price" name="purchase_price">
            <option value="">-- Optional: Select Purchase Price --</option>
            ${Qb.map((y, E) => {
        const P = E === 0 ? `Under ₹1,00,000 (~${ke(y)})` : ke(y);
        return `<option value="${y}">${x(P)}</option>`;
      }).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-pdate">Purchase Date (optional)</label>
          <select id="gv-pdate" name="purchase_date">
            <option value="">-- Optional: Select Purchase Date --</option>
            ${g.map((y) => `<option value="${x(y.value)}">${x(y.label)}</option>`).join("")}
          </select>
        </div>
        <div class="field full"><label for="gv-nick">Nickname (optional)</label><input id="gv-nick" name="nickname" placeholder="e.g. Weekend Canyon Bike" /></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Add Motorcycle &amp; Generate Smart Reminders</button></div>
      </form>
      `,
      (y) => {
        const E = y.querySelector("#gv-import-listing"), P = y.querySelector("#gv-make"), M = y.querySelector("#gv-model"), j = y.querySelector("#gv-variant"), k = y.querySelector("#gv-engine"), $ = y.querySelector("#gv-year"), S = y.querySelector("#gv-odo"), L = y.querySelector("#gv-fuel"), R = y.querySelector("#gv-trans"), C = y.querySelector("#gv-city"), N = y.querySelector("#gv-price"), H = () => {
          const F = P.value, ie = M.value, ge = d.filter((X) => X.make === F && X.model === ie), te = [...new Set(ge.map((X) => X.variant).filter(Boolean))].sort((X, re) => X.localeCompare(re));
          j.innerHTML = [
            '<option value="">-- Any / Standard Variant --</option>',
            ...te.map((X) => `<option value="${x(X)}">${x(X)}</option>`)
          ].join(""), te.length && (j.value = te[0]);
          const le = ge[0];
          le != null && le.engine_spec && xn(k, le.engine_spec), le != null && le.fuel_type && xn(L, le.fuel_type), le != null && le.transmission && xn(R, le.transmission);
        }, A = () => {
          const F = P.value, ie = [...new Set(d.filter((ge) => ge.make === F).map((ge) => ge.model))].sort((ge, te) => ge.localeCompare(te));
          M.innerHTML = ie.map((ge) => `<option value="${x(ge)}">${x(ge)}</option>`).join(""), F === "KTM" && ie.includes("390 Duke") ? M.value = "390 Duke" : ie.length && (M.value = ie[0]), H();
        }, T = [...new Set(d.map((F) => F.make))].sort((F, ie) => F.localeCompare(ie));
        P.innerHTML = T.map((F) => `<option value="${x(F)}">${x(F)}</option>`).join(""), P.value = T.includes("KTM") ? "KTM" : T[0] || "", A(), P.addEventListener("change", () => {
          E && (E.value = ""), A();
        }), M.addEventListener("change", () => {
          E && (E.value = ""), H();
        }), [j, k, $, L, R, C].forEach((F) => {
          F.addEventListener("change", () => {
            E && (E.value = "");
          });
        }), E && E.addEventListener("change", () => {
          const F = E.selectedOptions[0];
          !F || !F.value || (xn(P, F.dataset.make || ""), A(), xn(M, F.dataset.model || ""), H(), F.dataset.variant && xn(j, F.dataset.variant), F.dataset.year && xn($, F.dataset.year), F.dataset.odo && xn(S, F.dataset.odo, `${Number(F.dataset.odo).toLocaleString("en-IN")} km (Listing Odometer)`), F.dataset.fuel && xn(L, F.dataset.fuel), F.dataset.trans && xn(R, F.dataset.trans), F.dataset.engine && xn(k, F.dataset.engine), F.dataset.price && xn(N, F.dataset.price, `${ke(F.dataset.price)} (Listing Price)`), F.dataset.city && xn(C, F.dataset.city));
        });
        const z = y.querySelector("#add-gv-form");
        z.addEventListener("submit", (F) => {
          F.preventDefault(), ot(z, async () => {
            const ie = new FormData(z), ge = ie.get("listing_id");
            try {
              n = (await ce("/api/garage/vehicles", {
                method: "POST",
                body: ge ? {
                  listing_id: Number(ge),
                  current_odometer: Number(ie.get("current_odometer")),
                  purchase_price: ie.get("purchase_price") ? Number(ie.get("purchase_price")) : null,
                  purchase_date: ie.get("purchase_date") || null,
                  nickname: ie.get("nickname") || null
                } : {
                  category: ie.get("category"),
                  year: Number(ie.get("year")),
                  make: ie.get("make"),
                  model: ie.get("model"),
                  variant: ie.get("variant") || null,
                  engine_spec: ie.get("engine_spec") || null,
                  current_odometer: Number(ie.get("current_odometer")),
                  fuel_type: ie.get("fuel_type"),
                  transmission: ie.get("transmission"),
                  city: ie.get("city") || null,
                  purchase_price: ie.get("purchase_price") ? Number(ie.get("purchase_price")) : null,
                  purchase_date: ie.get("purchase_date") || null,
                  nickname: ie.get("nickname") || null
                }
              })).garage_vehicle.id, ft(), J("Motorcycle added with smart maintenance reminders!", "success"), l();
            } catch (te) {
              J(te.message, "error");
            }
          });
        });
      }
    );
  }, l = async () => {
    var d, f, m;
    const o = document.getElementById("garage-root");
    try {
      const p = await ce("/api/garage/vehicles");
      if (!p.vehicles.length) {
        o.innerHTML = sn(
          "Your garage is empty",
          "Add a motorcycle you own or import any platform bike to track services, reminders, expenses, and documents.",
          '<button type="button" id="btn-empty-add-gv" class="btn btn-primary btn-sm">+ Add Motorcycle to Garage</button>'
        ), (d = o.querySelector("#btn-empty-add-gv")) == null || d.addEventListener("click", a);
        return;
      }
      (!n || !p.vehicles.some((k) => k.garage_vehicle.id === n)) && (n = p.vehicles[0].garage_vehicle.id);
      const g = p.vehicles.find((k) => k.garage_vehicle.id === n), b = g.garage_vehicle, v = g.vehicle, y = g.ownership_cost, E = g.health_summary, P = b.share_token ? `${window.location.origin}/garage/shared/${b.share_token}` : "", M = i ? g.expenses : g.expenses.slice(0, 5), j = xe.publicSettings.inspection_fee_bike || 699;
      o.innerHTML = `
        <div class="flex-row section-block">
          ${p.vehicles.map((k) => {
        const $ = k.garage_vehicle, S = k.vehicle;
        return `<button type="button" class="btn ${$.id === n ? "btn-primary" : "btn-secondary"} btn-sm garage-tab" data-id="${$.id}">
                ${x($.nickname || `${S.year} ${S.make} ${S.model}`)}
              </button>`;
      }).join("")}
        </div>

        <div class="card section-block">
          <div class="flex-between">
            <div>
              <h2 class="h2">${x(v.year)} ${x(v.make)} ${x(v.model)} ${x(v.variant || "")}</h2>
              <p class="small-text muted tabular">
                Odometer: ${zt(b.current_odometer)} • ${x(v.fuel_type)} • ${x(v.transmission)}
                ${v.engine_spec ? ` • ${x(v.engine_spec)}` : ""}
                • Source: ${x(b.acquired_source)}
              </p>
              ${b.notes ? `<p class="small-text muted" style="margin:4px 0 0;">${x(b.notes)}</p>` : ""}
            </div>
            <div class="flex-row">
              ${bt(E.status)}
              <a href="/parts?garage_vehicle_id=${b.id}" data-link class="btn btn-primary btn-sm">⚙ Compatible Parts</a>
              <button type="button" id="btn-book-gv-ppi" class="btn btn-secondary btn-sm">🔍 Book Checkup</button>
              <button type="button" id="btn-edit-gv" class="btn btn-secondary btn-sm">✎ Edit Bike</button>
              <button type="button" id="btn-del-gv" class="btn btn-ghost btn-sm" title="Remove from garage">🗑 Remove</button>
            </div>
          </div>

          <div class="kpi-grid" style="margin-top:14px;">
            <div class="kpi-card">
              <div class="kpi-label">Total Ownership Cost</div>
              <div class="kpi-value">${ke(y.total_cost_of_ownership)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Services &amp; Parts</div>
              <div class="kpi-value">${ke(y.service_total + y.standalone_replacement_total)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Expenses Logged</div>
              <div class="kpi-value">${ke(y.expense_total)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Reminders &amp; Doc Alerts</div>
              <div class="kpi-value">${E.overdue_reminders + E.due_soon_reminders + E.expiring_or_expired_docs}</div>
            </div>
          </div>

          <div class="alert ${b.share_enabled ? "alert-info" : ""} small-text flex-between" style="margin-top:14px;">
            ${b.share_enabled && b.share_token ? `
              <div>
                <strong>Sanitized Resale Summary Active:</strong>
                <a href="/garage/shared/${x(b.share_token)}" data-link>/garage/shared/${x(b.share_token)}</a>
                <span class="muted"> (Private RC/Insurance files &amp; contact info remain strictly hidden.)</span>
              </div>
              <div class="flex-row">
                <button type="button" id="btn-copy-share" class="btn btn-secondary btn-sm">📋 Copy Link</button>
                <button type="button" id="btn-share-summary" class="btn btn-ghost btn-sm">Disable</button>
              </div>
            ` : `
              <span class="muted">Generate a sanitized resale-preparation link showing verified service &amp; parts history without exposing private RC/insurance docs.</span>
              <button type="button" id="btn-share-summary" class="btn btn-secondary btn-sm">🔗 Enable Resale Summary</button>
            `}
          </div>
        </div>

        <div class="grid grid-2 section-block">
          <div class="card">
            <div class="card-header">
              <h3 class="h3">Chronological Service &amp; Repair History</h3>
              <button type="button" id="btn-add-service" class="btn btn-secondary btn-sm">+ Log Service</button>
            </div>
            <p class="small-text muted">Distinguishes <code>user_entered</code> vs <code>provider_verified</code> records.</p>
            ${g.services.length ? `
              <div class="stack">
                ${g.services.map(
        (k) => `
                  <div style="border-top:1px solid var(--border);padding-top:8px;">
                    <div class="flex-between">
                      <strong>${Tn(k.service_date)} • ${x(k.workshop_name)}</strong>
                      <div class="flex-row">
                        ${nt(k.record_source === "provider_verified" ? "Provider Verified" : "User Entered", k.record_source === "provider_verified" ? "success" : "info", k.record_source === "provider_verified" ? "✓" : "✎")}
                        <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="services" data-id="${k.id}" title="Delete service record">✕</button>
                      </div>
                    </div>
                    <div class="small-text">${x(k.work_performed)}</div>
                    <div class="small-text muted tabular">
                      ${zt(k.odometer_km)} • Cost: ${ke(k.total_cost)}
                      ${k.attachment_url ? ` • <a href="${x(k.attachment_url)}" target="_blank">📎 Bill</a>` : ""}
                    </div>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No service records logged yet.</p>'}
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="h3">Smart Maintenance Reminders</h3>
              <button type="button" id="btn-add-reminder" class="btn btn-secondary btn-sm">+ Add Reminder</button>
            </div>
            ${g.reminders.length ? `
              <div class="stack">
                ${g.reminders.map(
        (k) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                    <div>
                      <strong>${x(k.title)}</strong>
                      <div class="small-text muted">
                        ${k.due_date ? `Due: ${Tn(k.due_date)}` : ""}
                        ${k.due_odometer ? `• ${zt(k.due_odometer)}` : ""}
                        (${x(k.source)})
                      </div>
                    </div>
                    <div class="flex-row">
                      ${bt(k.computed_status)}
                      ${k.computed_status !== "completed" ? `<button type="button" class="btn btn-ghost btn-sm toggle-rem-btn" data-id="${k.id}" data-next="completed">Done</button>` : `<button type="button" class="btn btn-ghost btn-sm toggle-rem-btn" data-id="${k.id}" data-next="upcoming">Reopen</button>`}
                      <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="reminders" data-id="${k.id}" title="Delete reminder">✕</button>
                    </div>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No maintenance reminders yet.</p>'}
          </div>
        </div>

        <div class="grid grid-2 section-block">
          <div class="card">
            <div class="card-header">
              <h3 class="h3">Ownership Cost Breakdown &amp; Expenses</h3>
              <button type="button" id="btn-add-expense" class="btn btn-secondary btn-sm">+ Log Expense</button>
            </div>
            ${Vb(y.expense_by_category)}
            <div class="stack" style="margin-top:10px;">
              ${M.map(
        (k) => `
                <div class="flex-between small-text" style="border-top:1px solid var(--border);padding-top:6px;">
                  <span>
                    ${Tn(k.expense_date)} • <strong>${x(k.category)}</strong>
                    ${k.description ? ` — ${x(k.description)}` : ""}
                    ${k.attachment_url ? ` <a href="${x(k.attachment_url)}" target="_blank">[Receipt]</a>` : ""}
                  </span>
                  <div class="flex-row">
                    <strong class="tabular">${ke(k.amount)}</strong>
                    <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="expenses" data-id="${k.id}" title="Delete expense">✕</button>
                  </div>
                </div>`
      ).join("")}
            </div>
            ${g.expenses.length > 5 ? `
              <button type="button" id="btn-toggle-expenses" class="btn btn-ghost btn-sm" style="margin-top:8px;">
                ${i ? "Show Recent 5" : `Show All ${g.expenses.length} Expenses`}
              </button>` : ""}
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="h3">Documents &amp; Expiry Manager (Access-Controlled)</h3>
              <button type="button" id="btn-add-doc" class="btn btn-secondary btn-sm">+ Add Document</button>
            </div>
            <p class="small-text muted">RC, Insurance, PUC &amp; bills stay strictly private to your account.</p>
            ${g.documents.length ? `
              <div class="stack">
                ${g.documents.map(
        (k) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                    <div>
                      <strong>[${x(k.doc_type.toUpperCase())}] ${x(k.title)}</strong>
                      <div class="small-text muted">Ref: ${x(k.doc_number_masked || "—")} • Expiry: ${Tn(k.expiry_date)}</div>
                    </div>
                    <div class="flex-row">
                      ${bt(k.expiry_status)}
                      ${k.file_url ? `<a href="${x(k.file_url)}" target="_blank" class="btn btn-ghost btn-sm">Open</a>` : ""}
                      <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="documents" data-id="${k.id}" title="Delete document">✕</button>
                    </div>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No documents stored yet.</p>'}

            <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;"/>
            <div class="card-header">
              <h3 class="h3">Parts Replacement Tracker</h3>
              <button type="button" id="btn-add-replacement" class="btn btn-secondary btn-sm">+ Log Part</button>
            </div>
            ${g.replacements.length ? `
              <div class="stack small-text">
                ${g.replacements.map(
        (k) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:6px;">
                    <span>
                      ${Tn(k.replaced_date)} • <strong>${x(k.part_name)}</strong> (${x(k.part_type)})
                      ${k.brand ? ` • ${x(k.brand)}` : ""}
                    </span>
                    <div class="flex-row">
                      <span class="tabular">${ke(k.cost)}</span>
                      <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="replacements" data-id="${k.id}" title="Delete replacement">✕</button>
                    </div>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No part replacements tracked yet.</p>'}
          </div>
        </div>
      `, o.querySelectorAll(".garage-tab").forEach((k) => {
        k.addEventListener("click", () => {
          n = Number(k.dataset.id), i = !1, l();
        });
      }), (f = document.getElementById("btn-toggle-expenses")) == null || f.addEventListener("click", () => {
        i = !i, l();
      }), o.querySelectorAll(".toggle-rem-btn").forEach((k) => {
        k.addEventListener("click", async () => {
          try {
            await ce(`/api/garage/reminders/${k.dataset.id}`, {
              method: "PATCH",
              body: { status: k.dataset.next }
            }), J(`Reminder marked ${k.dataset.next}!`, "success"), l();
          } catch ($) {
            J($.message, "error");
          }
        });
      }), o.querySelectorAll(".del-rec-btn").forEach((k) => {
        k.addEventListener("click", async () => {
          try {
            await ce(`/api/garage/${k.dataset.kind}/${k.dataset.id}`, { method: "DELETE" }), J("Record deleted.", "info"), l();
          } catch ($) {
            J($.message, "error");
          }
        });
      }), (m = document.getElementById("btn-copy-share")) == null || m.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(P), J("Resale summary link copied!", "success");
        } catch {
          J(P, "info");
        }
      }), document.getElementById("btn-share-summary").addEventListener("click", async () => {
        try {
          const k = await ce(`/api/garage/vehicles/${b.id}/share?enabled=${!b.share_enabled}`, { method: "POST" });
          J(k.share_enabled ? "Resale summary sharing enabled." : "Sharing disabled.", "success"), l();
        } catch (k) {
          J(k.message, "error");
        }
      }), document.getElementById("btn-book-gv-ppi").addEventListener("click", () => {
        wt(
          "Book Garage Diagnostic Inspection (PPI / PDI)",
          `
          <div class="alert alert-demo small-text" style="margin-bottom:12px;">
            <strong>Simulated Checkout:</strong> Standard fee ${ke(j)} (Comprehensive ${ke(Math.round(j * 1.4))}).
          </div>
          <form id="gv-ppi-form" class="form-grid">
            <div class="field">
              <label>Package</label>
              <select name="package_type">
                <option value="ppi_standard">PPI Standard (${ke(j)})</option>
                <option value="ppi_comprehensive">PPI Comprehensive (${ke(Math.round(j * 1.4))})</option>
              </select>
            </div>
            <div class="field"><label>Preferred Date</label><input name="preferred_date" type="date" required value="${new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10)}" /></div>
            <div class="field full"><label>Inspection Location</label><input name="location" required value="${x(v.city || xe.user.city || "Pune")}" /></div>
            <div class="field"><label>Payment Method</label><select name="payment_method"><option value="simulated_upi">Simulated UPI</option><option value="simulated_card">Simulated Card</option><option value="simulated_netbanking">Simulated Netbanking</option></select></div>
            <div class="field full"><label>Focus Notes</label><textarea name="notes" placeholder="e.g. Pre-resale full health certification"></textarea></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Confirm Simulated Booking</button></div>
          </form>
          `,
          (k) => {
            const $ = k.querySelector("#gv-ppi-form");
            $.addEventListener("submit", (S) => {
              S.preventDefault(), ot($, async () => {
                const L = new FormData($);
                try {
                  const R = await ce("/api/inspections/bookings", {
                    method: "POST",
                    body: {
                      garage_vehicle_id: b.id,
                      package_type: L.get("package_type"),
                      preferred_date: L.get("preferred_date"),
                      location: L.get("location"),
                      payment_method: L.get("payment_method"),
                      notes: L.get("notes") || null
                    }
                  });
                  ft(), J(`Inspection Booking #${R.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${R.booking.id}`);
                } catch (R) {
                  J(R.message, "error");
                }
              });
            });
          }
        );
      }), document.getElementById("btn-edit-gv").addEventListener("click", () => {
        wt(
          "Edit Garage Motorcycle",
          `
          <form id="g-edit-form" class="form-grid">
            <div class="field"><label>Nickname</label><input name="nickname" value="${x(b.nickname || "")}" /></div>
            <div class="field"><label>Current Odometer (km)</label><input name="current_odometer" type="number" min="0" required value="${b.current_odometer}" /></div>
            <div class="field"><label>Purchase Price (₹)</label><input name="purchase_price" type="number" min="0" value="${b.purchase_price ?? ""}" /></div>
            <div class="field"><label>Purchase Date</label><input name="purchase_date" type="date" value="${x(b.purchase_date || "")}" /></div>
            <div class="field"><label>Color</label><input name="color" value="${x(v.color || "")}" /></div>
            <div class="field"><label>City</label><input name="city" value="${x(v.city || "")}" /></div>
            <div class="field full"><label>Notes</label><textarea name="notes">${x(b.notes || "")}</textarea></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Changes</button></div>
          </form>
          `,
          (k) => {
            const $ = k.querySelector("#g-edit-form");
            $.addEventListener("submit", (S) => {
              S.preventDefault(), ot($, async () => {
                const L = new FormData($);
                try {
                  await ce(`/api/garage/vehicles/${b.id}`, {
                    method: "PATCH",
                    body: {
                      nickname: L.get("nickname") || null,
                      current_odometer: Number(L.get("current_odometer")),
                      purchase_price: L.get("purchase_price") ? Number(L.get("purchase_price")) : null,
                      purchase_date: L.get("purchase_date") || null,
                      color: L.get("color") || null,
                      city: L.get("city") || null,
                      notes: L.get("notes") || null
                    }
                  }), ft(), J("Garage vehicle updated!", "success"), l();
                } catch (R) {
                  J(R.message, "error");
                }
              });
            });
          }
        );
      }), document.getElementById("btn-del-gv").addEventListener("click", () => {
        wt(
          "Remove Motorcycle from Garage",
          `
          <p>Are you sure you want to remove <strong>${x(v.year)} ${x(v.make)} ${x(v.model)}</strong> and all its associated service, reminder, expense, and document entries from My Garage?</p>
          <div class="flex-row" style="margin-top:16px;">
            <button type="button" id="confirm-del-gv" class="btn btn-danger btn-sm">Yes, Remove Vehicle</button>
            <button type="button" id="cancel-del-gv" class="btn btn-ghost btn-sm">Cancel</button>
          </div>
          `,
          (k) => {
            k.querySelector("#cancel-del-gv").addEventListener("click", ft), k.querySelector("#confirm-del-gv").addEventListener("click", async () => {
              try {
                await ce(`/api/garage/vehicles/${b.id}`, { method: "DELETE" }), n = null, ft(), J("Vehicle removed from garage.", "info"), l();
              } catch ($) {
                J($.message, "error");
              }
            });
          }
        );
      }), document.getElementById("btn-add-service").addEventListener("click", () => {
        wt("Log Service Record", `
          <form id="g-svc-form" class="form-grid">
            <div class="field"><label>Date</label><input name="service_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${b.current_odometer}"/></div>
            <div class="field"><label>Workshop Name</label><input name="workshop_name" required placeholder="e.g. Authorized Service / Local Garage"/></div>
            <div class="field"><label>Total Cost (₹)</label><input name="total_cost" type="number" required min="0" value="3500"/></div>
            <div class="field full"><label>Work Performed</label><textarea name="work_performed" required placeholder="Engine oil change, filter replacement, chain tension & brake cleaning"></textarea></div>
            <div class="field"><label>Replaced Part Name (optional)</label><input name="replaced_part_name" placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Part Type</label><select name="replaced_part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field full"><label>Service Bill Attachment (optional, private)</label><input id="svc-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Service Entry</button></div>
          </form>
        `, (k) => {
          const $ = k.querySelector("#g-svc-form");
          $.addEventListener("submit", (S) => {
            S.preventDefault(), ot($, async () => {
              const L = new FormData($), R = k.querySelector("#svc-file-input");
              try {
                let C = null;
                R.files && R.files[0] && (C = (await ys(R.files[0], "garage_doc", "garage_vehicle", b.id)).file.id), await ce(`/api/garage/vehicles/${b.id}/services`, {
                  method: "POST",
                  body: {
                    service_date: L.get("service_date"),
                    odometer_km: Number(L.get("odometer_km")),
                    workshop_name: L.get("workshop_name"),
                    work_performed: L.get("work_performed"),
                    total_cost: Number(L.get("total_cost")),
                    replaced_part_name: L.get("replaced_part_name") || null,
                    replaced_part_type: L.get("replaced_part_type"),
                    attachment_file_id: C
                  }
                }), ft(), J("Service entry saved!", "success"), l();
              } catch (C) {
                J(C.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-expense").addEventListener("click", () => {
        wt("Log Vehicle Expense", `
          <form id="g-exp-form" class="form-grid">
            <div class="field"><label>Date</label><input name="expense_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Category</label><select name="category"><option value="fuel">Fuel</option><option value="repair">Repair</option><option value="maintenance">Maintenance</option><option value="insurance">Insurance</option><option value="accessory">Accessory</option><option value="tax_fee">Tax / Fee</option></select></div>
            <div class="field"><label>Amount (₹)</label><input name="amount" type="number" required min="1" value="1500"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" value="${b.current_odometer}"/></div>
            <div class="field full"><label>Description</label><input name="description" placeholder="e.g. Full tank petrol / Insurance renewal"/></div>
            <div class="field full"><label>Receipt Attachment (optional, private)</label><input id="exp-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Expense</button></div>
          </form>
        `, (k) => {
          const $ = k.querySelector("#g-exp-form");
          $.addEventListener("submit", (S) => {
            S.preventDefault(), ot($, async () => {
              const L = new FormData($), R = k.querySelector("#exp-file-input");
              try {
                let C = null;
                R.files && R.files[0] && (C = (await ys(R.files[0], "garage_doc", "garage_vehicle", b.id)).file.id), await ce(`/api/garage/vehicles/${b.id}/expenses`, {
                  method: "POST",
                  body: {
                    expense_date: L.get("expense_date"),
                    category: L.get("category"),
                    amount: Number(L.get("amount")),
                    odometer_km: L.get("odometer_km") ? Number(L.get("odometer_km")) : null,
                    description: L.get("description") || null,
                    attachment_file_id: C
                  }
                }), ft(), J("Expense logged!", "success"), l();
              } catch (C) {
                J(C.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-reminder").addEventListener("click", () => {
        wt("Add Maintenance Reminder", `
          <form id="g-rem-form" class="form-grid">
            <div class="field full"><label>Title</label><input name="title" required placeholder="e.g. Coolant Flush &amp; Chain Tension Check"/></div>
            <div class="field"><label>Category</label><input name="category" required value="maintenance"/></div>
            <div class="field"><label>Due Date</label><input name="due_date" type="date"/></div>
            <div class="field"><label>Due Odometer (km)</label><input name="due_odometer" type="number" value="${b.current_odometer + 3500}"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Create Reminder</button></div>
          </form>
        `, (k) => {
          const $ = k.querySelector("#g-rem-form");
          $.addEventListener("submit", (S) => {
            S.preventDefault(), ot($, async () => {
              const L = new FormData($);
              try {
                await ce(`/api/garage/vehicles/${b.id}/reminders`, {
                  method: "POST",
                  body: {
                    title: L.get("title"),
                    category: L.get("category"),
                    due_date: L.get("due_date") || null,
                    due_odometer: L.get("due_odometer") ? Number(L.get("due_odometer")) : null
                  }
                }), ft(), J("Reminder added!", "success"), l();
              } catch (R) {
                J(R.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-doc").addEventListener("click", () => {
        wt("Upload Private Vehicle Document", `
          <form id="g-doc-form" class="form-grid">
            <div class="field"><label>Document Type</label><select name="doc_type"><option value="rc">RC</option><option value="insurance">Insurance</option><option value="puc">PUC</option><option value="service_bill">Service Bill</option><option value="warranty">Warranty</option></select></div>
            <div class="field"><label>Title</label><input name="title" required placeholder="e.g. Comprehensive Motor Policy"/></div>
            <div class="field"><label>Masked Ref #</label><input name="doc_number_masked" placeholder="e.g. POL-****-9921"/></div>
            <div class="field"><label>Expiry Date</label><input name="expiry_date" type="date"/></div>
            <div class="field full"><label>Attachment (PDF/JPG/PNG, strictly private)</label><input id="doc-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Document</button></div>
          </form>
        `, (k) => {
          const $ = k.querySelector("#g-doc-form");
          $.addEventListener("submit", (S) => {
            S.preventDefault(), ot($, async () => {
              const L = new FormData($), R = k.querySelector("#doc-file-input");
              try {
                let C = null;
                R.files && R.files[0] && (C = (await ys(R.files[0], "garage_doc", "garage_vehicle", b.id)).file.id), await ce(`/api/garage/vehicles/${b.id}/documents`, {
                  method: "POST",
                  body: {
                    doc_type: L.get("doc_type"),
                    title: L.get("title"),
                    doc_number_masked: L.get("doc_number_masked") || null,
                    expiry_date: L.get("expiry_date") || null,
                    file_id: C
                  }
                }), ft(), J("Private document saved!", "success"), l();
              } catch (C) {
                J(C.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-replacement").addEventListener("click", () => {
        wt("Log Replaced Part", `
          <form id="g-rep-form" class="form-grid">
            <div class="field"><label>Part Name</label><input name="part_name" required placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Brand</label><input name="brand" placeholder="e.g. Brembo, OEM"/></div>
            <div class="field"><label>Part Type</label><select name="part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field"><label>Date</label><input name="replaced_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${b.current_odometer}"/></div>
            <div class="field"><label>Cost (₹)</label><input name="cost" type="number" required min="0" value="1800"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Replacement</button></div>
          </form>
        `, (k) => {
          const $ = k.querySelector("#g-rep-form");
          $.addEventListener("submit", (S) => {
            S.preventDefault(), ot($, async () => {
              const L = new FormData($);
              try {
                await ce(`/api/garage/vehicles/${b.id}/replacements`, {
                  method: "POST",
                  body: {
                    part_name: L.get("part_name"),
                    brand: L.get("brand") || null,
                    part_type: L.get("part_type"),
                    replaced_date: L.get("replaced_date"),
                    odometer_km: Number(L.get("odometer_km")),
                    cost: Number(L.get("cost"))
                  }
                }), ft(), J("Replacement logged!", "success"), l();
              } catch (R) {
                J(R.message, "error");
              }
            });
          });
        });
      });
    } catch (p) {
      o.innerHTML = `<div class="alert alert-danger">${x(p.message)}</div>`;
    }
  };
  document.getElementById("btn-add-garage-vehicle").addEventListener("click", a), await l();
}
async function tx(e, n) {
  e.innerHTML = '<div class="state-box"><div class="spinner"></div><p>Loading shared resale summary...</p></div>';
  try {
    const i = await ce(`/api/garage/shared/${encodeURIComponent(n)}`), a = i.vehicle;
    e.innerHTML = `
      <div class="section-block">
        <h1 class="h1">Resale-Preparation Service Summary</h1>
        <p class="alert alert-info small-text">${x(i.privacy_notice)}</p>
      </div>
      <div class="card section-block">
        <h2 class="h2">${x(a.year)} ${x(a.make)} ${x(a.model)} ${x(a.variant || "")} (${x(a.category.toUpperCase())})</h2>
        <p class="muted">Current Odometer: ${zt(i.current_odometer)} • Fuel: ${x(a.fuel_type)} • Transmission: ${x(a.transmission)}</p>
      </div>
      <div class="grid grid-2">
        <div class="card">
          <h3 class="h3">Recorded Service History (${i.services.length})</h3>
          ${i.services.map(
      (l) => `
            <div style="border-top:1px solid var(--border);padding:8px 0;">
              <div class="flex-between">
                <strong>${Tn(l.service_date)} • ${x(l.workshop_name)}</strong>
                ${nt(l.record_source === "provider_verified" ? "Provider Verified" : "User Entered", l.record_source === "provider_verified" ? "success" : "info", "•")}
              </div>
              <div class="small-text">${x(l.work_performed)} (${zt(l.odometer_km)})</div>
            </div>`
    ).join("") || '<p class="small-text muted">No services logged.</p>'}
        </div>
        <div class="card">
          <h3 class="h3">Parts Replaced (${i.replacements.length})</h3>
          ${i.replacements.map(
      (l) => `
            <div style="border-top:1px solid var(--border);padding:8px 0;" class="small-text">
              <strong>${x(l.part_name)}</strong> (${x(l.part_type)}) — ${Tn(l.replaced_date)} at ${zt(l.odometer_km)}
            </div>`
    ).join("") || '<p class="small-text muted">No part replacements logged.</p>'}
        </div>
      </div>
    `;
  } catch (i) {
    e.innerHTML = `<div class="alert alert-danger">${x(i.message)}</div>`;
  }
}
const Go = /* @__PURE__ */ new Map();
function Ou(e, n) {
  if (!e) return null;
  let i = Go.get(e);
  return i || (i = _v.createRoot(e), Go.set(e, i)), i.render(n), i;
}
function nx(e) {
  if (e)
    for (const [n, i] of Go.entries())
      (!n.isConnected || e.contains(n)) && (i.unmount(), Go.delete(n));
}
const rh = typeof window > "u" ? Z.useEffect : Z.useLayoutEffect, sx = 0.25, ix = 0.8, rx = 6, ah = 4e3, oh = 0.7, lh = 0.45, ch = Math.sqrt(Math.PI) / 2, Lt = (e, n, i) => Math.min(i, Math.max(n, e)), vd = (e) => typeof e == "number" ? `${e}px` : e ?? void 0, dh = (e) => {
  const n = Math.abs(e), i = 1 / (1 + 0.3275911 * n), a = 1 - ((((1.061405429 * i - 1.453152027) * i + 1.421413741) * i - 0.284496736) * i + 0.254829592) * i * Math.exp(-n * n);
  return e < 0 ? -a : a;
}, uh = (e) => e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2, ax = (e) => 1 - Math.pow(1 - e, 3), ph = (e) => e * e * e * (e * (e * 6 - 15) + 10), ox = (e, n) => {
  const i = Lt(e, 0, 0.5) * 100;
  if (i <= 0) return;
  const a = [];
  for (let l = 0; l <= 12; l++)
    a.push(`rgba(0,0,0,${ph(l / 12).toFixed(4)}) ${(i * l / 12).toFixed(3)}%`);
  for (let l = 12; l >= 0; l--)
    a.push(`rgba(0,0,0,${ph(l / 12).toFixed(4)}) ${(100 - i * l / 12).toFixed(3)}%`);
  return `linear-gradient(${n ? "to bottom" : "to right"}, ${a.join(", ")})`;
}, lx = (e, n) => {
  const i = e * Math.PI / 180, a = n * Math.PI / 180, l = Math.cos(i), o = Math.sin(i), d = Math.cos(a), f = Math.sin(a);
  return [d, 0, f, o * f, l, -o * d, -l * f, o, l * d];
}, yd = (e, n, i, a) => {
  const l = e[8] * n - e[2] * i - e[5] * a;
  if (l <= 1e-6) return null;
  const o = e[8] * n / l;
  if (o <= 0) return null;
  const d = o * i, f = o * a, m = n * (1 - o);
  return [e[0] * d + e[3] * f + e[6] * m, e[1] * d + e[4] * f + e[7] * m];
}, fh = (e, n, i, a) => {
  const l = n / (n - (e[6] * i + e[7] * a));
  return [(e[0] * i + e[1] * a) * l, (e[3] * i + e[4] * a) * l];
}, cx = (e, n, i, a) => {
  var se;
  const l = typeof window.matchMedia == "function" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null, o = {
    offset: 0,
    velocity: 0,
    period: 0,
    length: 0,
    box: [0, 0],
    items: [],
    snaps: [],
    pitch: 0,
    crossMax: 0,
    sizeMax: 0,
    tipMax: 0,
    geo: null,
    layout: { copies: 2, primary: 0 },
    hovered: !1,
    focused: !1,
    pointer: null,
    pointerInside: !1,
    mag: 0,
    magU: 0,
    magReady: !1,
    drag: null,
    glide: !1,
    suppressUntil: 0,
    pressedAt: -1e9,
    move: null,
    hold: 0,
    seek: null,
    scrollVel: 0,
    scrollY: window.scrollY,
    scrollT: 0,
    visible: typeof IntersectionObserver > "u",
    introStart: -1,
    introDone: !i.current.intro,
    itemMode: !1,
    active: null,
    raf: 0,
    last: 0,
    reduced: !!(l != null && l.matches),
    destroyed: !1
  }, d = () => {
    const D = [];
    Array.from(n.children).forEach((B, I) => {
      Array.from(B.children).forEach((G, oe) => {
        D.push({
          el: G,
          copy: I,
          index: oe,
          content: G.children[0] || null,
          tip: G.children[1] || null,
          center: 0,
          size: 0,
          cross: 0,
          t: "",
          o: "",
          v: "",
          z: "",
          s: "",
          p: ""
        });
      });
    }), o.items = D, o.active = null;
  }, f = () => {
    for (const D of o.items)
      D.el.style.transform = "", D.el.style.opacity = "", D.el.style.visibility = "", D.el.style.zIndex = "", D.content && (D.content.style.transform = ""), D.tip && (D.tip.style.transform = ""), D.t = D.o = D.v = D.z = D.s = D.p = "";
  }, m = () => {
    const D = i.current, B = o.length, I = o.period, G = o.crossMax, oe = o.sizeMax, ve = Lt(D.bend, -1, 1), ne = {
      mode: D.layout,
      shift: 0,
      uMin: -B / 2 - oe,
      uMax: B / 2 + oe,
      lead: 0,
      focus: Lt(D.focus, 0, 1) * 0.9,
      focusSigma: Math.max(40, B * 0.18),
      magnify: Lt(D.magnify, 0, 1),
      magSigma: Math.max(G * 1.4, o.pitch * 1.1),
      amp: 0,
      k: 0,
      R: 0,
      sign: 1,
      limit: 0,
      C: 0,
      alpha: 0,
      depth: 0,
      pf: 1,
      tilted: !1,
      tiltX: 0,
      tiltY: 0,
      m: [1, 0, 0, 0, 1, 0, 0, 0, 1],
      persp: 0
    };
    let me = D.scaleOnHover ? G * 0.1 : 0;
    const Se = (1 + ne.focus) * (1 + ne.magnify) - 1;
    if (ne.mode === "wave")
      ne.amp = ve * (G * 0.6 + B * 0.035), ne.k = 2 * Math.PI / Math.max(1, B / 1.25), me += Math.abs(ne.amp) + Se * G / 2 + G * 0.08;
    else if (ne.mode === "arc" && Math.abs(ve) > 5e-3) {
      const Ae = Math.abs(ve) * (Math.PI / 4), qe = B / 2 / Math.sin(Ae), We = qe * (1 - Math.cos(Ae));
      ne.R = qe, ne.sign = Math.sign(ve), ne.shift = We / 2, ne.limit = Math.PI * 0.6;
      const Ge = qe * Math.min(Math.PI / 2, Math.asin(Math.min(1, (B / 2 + oe) / qe))) + oe;
      ne.uMin = -Ge, ne.uMax = Ge, me += We / 2 + oe / 2 * Math.sin(Ae) + Se * G / 2;
    } else if (ne.mode === "orbit") {
      const Ae = Math.max(40, B * 0.43 - oe * 0.2), qe = Math.max(1, Math.round(2 * Math.PI * Ae / I)), We = Math.sign(ve) * Math.atan2(Math.abs(ve) * Math.max(G * 2, Ae * 0.36), Ae), Ge = Ae * 5, Be = Ge / (Ge - Ae * Math.cos(We)), Xe = Ge / (Ge + Ae * Math.cos(We)), He = Ae * Math.sin(We) * Be, st = -Ae * Math.sin(We) * Xe, it = (1 + Se) * (D.scaleOnHover ? 1.2 : 1), _t = Math.min(He - G * Be * it / 2, st - G * Xe / 2), Mt = Math.max(He + G * Be * it / 2, st + G * Xe / 2);
      ne.R = Ae, ne.C = qe * I, ne.alpha = We, ne.depth = Ge, ne.pf = Be, ne.shift = (_t + Mt) / 2, ne.uMin = -ne.C / 2, ne.uMax = ne.C / 2, me = Math.max(0, (Mt - _t) / 2 - G / 2);
    } else
      me += Se * G / 2;
    D.labels === "hover" && (me += D.vertical ? o.tipMax : G * 0.2 + Math.max(11, G * 0.26) * 1.3);
    const Ne = Lt(D.tiltX, -60, 60), we = Lt(D.tiltY, -60, 60);
    if (Math.abs(Ne) > 0.01 || Math.abs(we) > 0.01) {
      ne.tilted = !0, ne.tiltX = Ne, ne.tiltY = we, ne.m = lx(Ne, we), ne.persp = Math.max(B, 480) * 1.3;
      const Ae = B / 2 + oe, qe = (He) => {
        const st = D.vertical ? yd(ne.m, ne.persp, 0, He) : yd(ne.m, ne.persp, He, 0);
        return st ? Lt(D.vertical ? st[1] : st[0], -B * 4, B * 4) : Math.sign(He) * B * 4;
      }, We = qe(-Ae), Ge = qe(Ae);
      ne.uMin = Math.min(ne.uMin, We, Ge) - oe, ne.uMax = Math.max(ne.uMax, We, Ge) + oe;
      const Be = G / 2 + me;
      let Xe = Be;
      for (const He of [We, Ge, 0])
        for (const st of [-Be, Be]) {
          const it = D.vertical ? fh(ne.m, ne.persp, st, He) : fh(ne.m, ne.persp, He, st);
          Xe = Math.max(Xe, Math.abs(D.vertical ? it[0] : it[1]));
        }
      me = Xe - G / 2;
    }
    const Ze = D.links ? 2 : 0;
    ne.lead = (Math.max(0, Math.ceil((-ne.uMin - B / 2) / I)) + Ze) * I;
    const Fe = Math.max(2, Math.ceil((ne.uMax + B / 2 + ne.lead) / I) + 2 + (Ze ? 1 : 0)), De = Math.min(Fe - 1, Math.floor((ne.lead + B / 2) / I));
    o.geo = ne, e.style.setProperty("--logoloop-pad", `${Math.ceil(me)}px`), e.style.perspective = ne.tilted ? `${ne.persp}px` : "", n.style.transformOrigin = ne.tilted ? D.vertical ? `50% ${B / 2}px` : `${B / 2}px 50%` : "", (Fe !== o.layout.copies || De !== o.layout.primary) && (o.layout = { copies: Fe, primary: De }, a(o.layout));
  }, p = () => {
    var De;
    const D = i.current, B = n.children;
    if (!B.length || !o.items.length) {
      o.period = 0;
      return;
    }
    if (D.vertical) {
      const Ae = ((De = e.parentElement) == null ? void 0 : De.clientHeight) ?? 0;
      Ae > 0 && e.style.height !== `${Math.ceil(Ae)}px` && (e.style.height = `${Math.ceil(Ae)}px`);
    } else e.style.height && (e.style.height = "");
    n.style.transform = "none", f();
    const I = e.getBoundingClientRect(), G = e.offsetWidth && I.width / e.offsetWidth || 1, oe = n.getBoundingClientRect(), ve = D.vertical ? oe.top : oe.left;
    let ne = 0, me = 0, Se = 0;
    for (const Ae of o.items) {
      const qe = Ae.el.getBoundingClientRect();
      Ae.center = ((D.vertical ? qe.top + qe.height / 2 : qe.left + qe.width / 2) - ve) / G, Ae.size = (D.vertical ? qe.height : qe.width) / G, Ae.cross = (D.vertical ? qe.width : qe.height) / G, ne = Math.max(ne, Ae.cross), me = Math.max(me, Ae.size), Ae.tip && Ae.copy === 0 && (Se = Math.max(Se, Ae.tip.offsetWidth));
    }
    const Ne = B[0].getBoundingClientRect(), we = B[1] ? B[1].getBoundingClientRect() : null;
    o.period = (we ? D.vertical ? we.top - Ne.top : we.left - Ne.left : D.vertical ? Ne.height : Ne.width) / G;
    const Ze = getComputedStyle(e);
    o.box = [e.offsetWidth, e.offsetHeight], o.length = D.vertical ? e.clientHeight - parseFloat(Ze.paddingTop) - parseFloat(Ze.paddingBottom) : e.clientWidth - parseFloat(Ze.paddingLeft) - parseFloat(Ze.paddingRight), o.crossMax = ne, o.sizeMax = me, o.tipMax = Se + ne * 0.25;
    const Fe = o.items.filter((Ae) => Ae.copy === 0);
    o.pitch = Fe.length ? o.period / Fe.length : o.period, o.snaps = Fe.map((Ae) => Ae.center), o.itemMode = !1, !(o.period <= 0) && m();
  }, g = () => {
    const D = o.geo;
    if (!o.pointer || !D) return null;
    const B = i.current;
    let I = o.pointer[0] - o.box[0] / 2, G = o.pointer[1] - o.box[1] / 2;
    if (D.tilted) {
      const ve = yd(D.m, D.persp, I, G);
      if (!ve) return null;
      I = ve[0], G = ve[1];
    }
    const oe = B.vertical ? G : I;
    return D.mode === "arc" && D.R ? D.R * Math.asin(Lt(oe / D.R, -1, 1)) : D.mode === "orbit" ? Math.asin(Lt(oe / (D.R * D.pf), -1, 1)) : oe;
  }, b = (D, B) => {
    var ve;
    const I = o.period, G = o.length / 2 + (((ve = o.geo) == null ? void 0 : ve.lead) ?? 0);
    let oe = null;
    for (const ne of o.snaps) {
      const me = ne - G, Se = B > 0 ? me + I * Math.ceil((D + 0.5 - me) / I) : me + I * Math.floor((D - 0.5 - me) / I);
      (oe === null || (B > 0 ? Se < oe : Se > oe)) && (oe = Se);
    }
    return oe ?? D;
  }, v = (D) => {
    var ve;
    const B = o.period, I = o.length / 2 + (((ve = o.geo) == null ? void 0 : ve.lead) ?? 0);
    let G = D, oe = 1 / 0;
    for (const ne of o.snaps) {
      const me = ne - I, Se = me + B * Math.round((D - me) / B);
      Math.abs(Se - D) < oe && (oe = Math.abs(Se - D), G = Se);
    }
    return G;
  }, y = (D, B) => {
    o.move = { from: o.offset, delta: D - o.offset, t: 0, dur: B };
  }, E = (D) => {
    const B = o.pitch / Math.max(1, Math.abs(D)), I = Lt(B * 0.55, 0.35, 0.9);
    return { move: I, hold: Math.max(0.35, B - I) };
  }, P = (D, B, I, G, oe) => {
    D[B] !== G && (D[B] = G, oe.style[I] = G);
  }, M = (D) => {
    var Ge;
    const B = i.current, I = o.geo, G = o.length, oe = G / 2, ve = -o.offset - I.lead, ne = B.vertical ? `translate3d(0px, ${ve.toFixed(2)}px, 0px)` : `translate3d(${ve.toFixed(2)}px, 0px, 0px)`;
    n.style.transform = I.tilted ? `rotateX(${I.tiltX}deg) rotateY(${I.tiltY}deg) ${ne}` : ne;
    const me = o.introStart >= 0, Se = me ? (D - o.introStart) / 1e3 : 0, Ne = I.mode === "orbit" ? Lt(B.focus, 0, 1) * 0.9 : I.focus, we = I.magnify * o.mag, Ze = we > 0 && o.mag > 0.5 && I.mode !== "orbit", Fe = B.focus > 0 || B.step || Ze, De = I.mode !== "line" || Ne > 0 || we > 5e-4 || me;
    if (!De && o.itemMode && f(), o.itemMode = De, !De && !Fe) {
      o.active && (o.active.el.removeAttribute("data-active"), o.active = null);
      return;
    }
    let Ae = null, qe = 1 / 0;
    for (const Be of o.items) {
      const Xe = ve + Be.center - oe;
      let He = Xe, st = 0, it = 0, _t = 1, Mt = 1, Ut = "", Jt = !1, je = Math.abs(Xe);
      if (I.mode === "orbit")
        if (Xe < -I.C / 2 || Xe >= I.C / 2)
          Jt = !0;
        else {
          const Re = 2 * Math.PI * Xe / I.C, ut = I.R * Math.cos(Re), Ue = I.depth / (I.depth - ut * Math.cos(I.alpha));
          if (He = I.R * Math.sin(Re) * Ue, st = ut * Math.sin(I.alpha) * Ue - I.shift, _t = Ue, Ne > 0 && (_t *= 1 + Ne * Math.exp(-((Re / 0.55) ** 2))), we > 0) {
            const pe = I.magSigma * 2 * Math.PI / I.C;
            _t *= 1 + we * Math.max(0, Math.cos(Re)) * Math.exp(-(((Re - o.magU) / pe) ** 2));
          }
          const lt = (Math.cos(Re) + 1) / 2;
          Mt = 0.25 + 0.75 * lt * lt, Ut = String(Math.round(lt * 1e3)), je = Math.cos(Re) > 0 ? Math.abs(Re) * I.R : 1 / 0;
        }
      else {
        let Re = Xe;
        if (Ne > 0) {
          const Ue = Re / I.focusSigma;
          _t *= 1 + Ne * Math.exp(-Ue * Ue), Mt *= 1 - 0.45 * Ne * (1 - Math.exp(-((Xe / (I.focusSigma * 1.8)) ** 2))), Re += Ne * I.focusSigma * ch * dh(Ue);
        }
        const ut = Math.abs(Re - o.magU);
        if (we > 0) {
          const Ue = (Re - o.magU) / I.magSigma;
          _t *= 1 + we * Math.exp(-Ue * Ue), Re += we * I.magSigma * ch * dh(Ue);
        }
        if (He = Re, I.mode === "wave")
          st = I.amp * Math.sin(I.k * Re), it = Math.atan(I.amp * I.k * Math.cos(I.k * Re)) * 90 / Math.PI;
        else if (I.mode === "arc" && I.R) {
          const Ue = Re / I.R;
          Math.abs(Ue) > I.limit && (Jt = !0), He = I.R * Math.sin(Ue), st = I.sign * (I.R * (1 - Math.cos(Ue)) - I.shift), it = I.sign * Ue * 180 / Math.PI;
        }
        je = Ze ? ut : Math.abs(He);
      }
      if (me && !Jt) {
        const Re = Lt((He + oe) / Math.max(1, G), 0, 1), ut = ax(Lt((Se - Re * lh) / oh, 0, 1));
        Mt *= ut, st += (1 - ut) * 14;
      }
      if (Fe && !Jt && je < qe && (qe = je, Ae = Be), !De) continue;
      const Me = He - Xe, Ke = Jt ? "" : `${B.vertical ? `translate3d(${st.toFixed(2)}px, ${Me.toFixed(2)}px, 0px)` : `translate3d(${Me.toFixed(2)}px, ${st.toFixed(2)}px, 0px)`}${it ? ` rotate(${(B.vertical ? -it : it).toFixed(2)}deg)` : ""}`;
      if (P(Be, "t", "transform", Ke, Be.el), P(Be, "o", "opacity", Jt ? "0" : Mt > 0.999 ? "" : Mt.toFixed(3), Be.el), P(Be, "v", "visibility", Jt ? "hidden" : "", Be.el), P(Be, "z", "zIndex", Ut, Be.el), Be.content && P(Be, "s", "transform", Math.abs(_t - 1) < 5e-4 ? "" : `scale(${_t.toFixed(4)})`, Be.content), Be.tip) {
        const Re = (_t - 1) * Be.cross / 2;
        P(
          Be,
          "p",
          "transform",
          Math.abs(Re) < 0.05 ? "" : B.vertical ? `translateX(${Re.toFixed(2)}px)` : `translateY(${Re.toFixed(2)}px)`,
          Be.tip
        );
      }
    }
    const We = Ae && qe < Math.max(Ae.size, o.pitch) / 2 + 1 ? Ae : null;
    We !== o.active && ((Ge = o.active) == null || Ge.el.removeAttribute("data-active"), We == null || We.el.setAttribute("data-active", ""), o.active = We);
  }, j = (D) => {
    var Ze, Fe;
    if (o.raf = 0, o.destroyed || !o.geo || o.period <= 0) return;
    const B = i.current, I = o.last ? Lt((D - o.last) / 1e3, 0, 0.1) : 0;
    o.last = D;
    const G = o.period;
    let oe = !1;
    o.introStart === -1 && !o.introDone && o.visible && (B.intro && !o.reduced ? o.introStart = D : o.introDone = !0, e.removeAttribute("data-intro")), o.introStart >= 0 && ((D - o.introStart) / 1e3 >= oh + lh ? (o.introStart = -2, o.introDone = !0) : oe = !0);
    const ve = Math.sign(B.speed) || 1, ne = o.focused || o.hovered && B.hoverValue !== void 0, me = o.focused ? 0 : B.hoverValue ?? 0;
    let Se = o.reduced ? 0 : ne ? me * ve * B.dirSign : B.speed * B.dirSign;
    if (B.scrollBoost > 0 && !o.reduced && (o.scrollVel *= Math.exp(-I / 0.18), Math.abs(o.scrollVel) > 1 && (oe = !0), Se += Lt(o.scrollVel * B.scrollBoost, -3e3, 3e3) * ve * B.dirSign), (Ze = o.drag) != null && Ze.active)
      oe = !0;
    else if (o.seek)
      o.seek.t = Math.min(1, o.seek.t + I / o.seek.dur), o.offset = o.seek.from + o.seek.delta * uh(o.seek.t), o.velocity = 0, o.seek.t >= 1 && (o.seek = null), oe = !0;
    else if (o.move)
      o.move.t = Math.min(1, o.move.t + I / o.move.dur), o.offset = o.move.from + o.move.delta * uh(o.move.t), o.velocity = 0, oe = !0, o.move.t >= 1 && (o.move = null, o.hold = E(ne ? me : B.speed).hold);
    else if (B.step && !o.reduced) {
      const De = ne ? me : B.speed;
      if (o.velocity = 0, De && (oe = !0, o.hold -= I, o.hold <= 0)) {
        const Ae = Math.sign(De) * B.dirSign;
        y(b(o.offset, Ae), E(De).move);
      }
    } else {
      const De = o.glide ? ix : sx;
      o.velocity += (Se - o.velocity) * (1 - Math.exp(-I / De)), o.glide && Math.abs(o.velocity - Se) < 2 && (o.glide = !1), Math.abs(o.velocity - Se) < 0.01 && (o.velocity = Se), o.offset += o.velocity * I, (o.velocity !== 0 || Se !== 0) && (oe = !0);
    }
    if (!o.focused && !o.seek && !((Fe = o.drag) != null && Fe.active)) {
      const De = (o.offset % G + G) % G;
      o.move && (o.move.from += De - o.offset), o.offset = De;
    }
    const Ne = B.magnify > 0 && o.pointerInside && !o.reduced ? 1 : 0;
    o.mag !== Ne && (o.mag += (Ne - o.mag) * (1 - Math.exp(-I / (Ne ? 0.12 : 0.25))), Math.abs(Ne - o.mag) < 2e-3 && (o.mag = Ne), oe = !0);
    const we = o.mag > 0 ? g() : null;
    if (we !== null) {
      o.magReady || (o.magU = we, o.magReady = !0);
      const De = o.magU + (we - o.magU) * (1 - Math.exp(-I / 0.06));
      Math.abs(De - we) > 0.05 && (oe = !0), o.magU = Math.abs(De - we) > 0.05 ? De : we;
    } else o.mag === 0 && (o.magReady = !1);
    M(D), oe && o.visible && !o.destroyed && (o.raf = requestAnimationFrame(j));
  }, k = () => {
    o.raf || o.destroyed || !o.visible || (o.last = 0, o.raf = requestAnimationFrame(j));
  }, $ = (D) => {
    const B = e.getBoundingClientRect(), I = e.offsetWidth && B.width / e.offsetWidth || 1;
    return [(D.clientX - B.left) / I, (D.clientY - B.top) / I];
  }, S = () => {
    const D = o.geo;
    if (!D) return 1;
    if (D.mode === "orbit") return D.C / (2 * Math.PI * D.R * D.pf);
    const B = g();
    if (B === null || D.focus <= 0) return 1;
    const I = B / D.focusSigma;
    return 1 / (1 + D.focus * Math.exp(-I * I));
  }, L = (D) => {
    o.hovered = !0, D.pointerType !== "touch" && (o.pointerInside = !0, o.pointer = $(D)), k();
  }, R = () => {
    o.hovered = !1, o.pointerInside = !1, k();
  }, C = (D) => {
    if (o.pressedAt = performance.now(), !i.current.draggable || D.pointerType === "mouse" && D.button !== 0) return;
    const [B, I] = $(D);
    D.pointerType !== "touch" && (o.pointer = [B, I]), o.drag = { id: D.pointerId, x: B, y: I, active: !1, samples: [], scale: S(), anchor: 0, offset: 0 };
  }, N = (D) => {
    const B = i.current;
    D.pointerType !== "touch" && (o.pointer = $(D), o.pointerInside = !0);
    const I = o.drag;
    if (I && D.pointerId === I.id) {
      const [G, oe] = $(D), ve = B.vertical ? oe - I.y : G - I.x, ne = B.vertical ? G - I.x : oe - I.y;
      if (!I.active) {
        if (Math.abs(ve) < rx) return k();
        if (Math.abs(ne) > Math.abs(ve))
          return o.drag = null, k();
        I.active = !0, I.anchor = ve, I.offset = o.offset, o.move = null, o.seek = null, o.glide = !1, o.velocity = 0;
        try {
          e.setPointerCapture(D.pointerId);
        } catch {
        }
        e.setAttribute("data-dragging", "");
      }
      const me = I.offset - (ve - I.anchor) * I.scale, Se = o.period || 1;
      o.offset = (me % Se + Se) % Se, I.offset += o.offset - me;
      const Ne = performance.now();
      for (I.samples.push([Ne, ve]); I.samples.length > 2 && Ne - I.samples[0][0] > 100; ) I.samples.shift();
    }
    k();
  }, H = (D, B) => {
    const I = o.drag;
    if (!I || D.pointerId !== I.id || (o.drag = null, !I.active)) return;
    e.removeAttribute("data-dragging");
    try {
      e.releasePointerCapture(D.pointerId);
    } catch {
    }
    const G = i.current, oe = performance.now();
    o.suppressUntil = oe + 400;
    let ve = 0;
    const ne = I.samples;
    if (!B && ne.length > 1) {
      const [me, Se] = ne[0], [Ne, we] = ne[ne.length - 1];
      Ne > me && oe - Ne < 80 && (ve = Lt(-(we - Se) / (Ne - me) * 1e3 * I.scale, -ah, ah));
    }
    if (G.step && !o.reduced) {
      const me = v(o.offset + ve * 0.35);
      y(me, Lt(0.3 + Math.abs(me - o.offset) / 1800, 0.3, 0.8)), o.velocity = 0;
    } else
      o.velocity = ve, o.glide = Math.abs(ve) > 30;
    k();
  }, A = (D) => H(D, !1), T = (D) => H(D, !0), z = (D) => {
    performance.now() < o.suppressUntil && (D.preventDefault(), D.stopPropagation(), o.suppressUntil = 0);
  }, F = (D) => {
    i.current.draggable && D.preventDefault();
  }, ie = (D) => {
    const B = D.target;
    if (performance.now() - o.pressedAt < 800) return;
    o.focused = !0;
    const I = o.items.find((G) => G.el.contains(B));
    if (I && o.geo) {
      const G = -o.offset - o.geo.lead + I.center - o.length / 2, oe = o.geo.mode === "orbit" ? 1 : Math.max(0, o.length / 2 - I.size);
      Math.abs(G) > oe && (o.move = null, o.seek = { from: o.offset, delta: G, t: 0, dur: Lt(0.35 + Math.abs(G) / 2e3, 0.35, 0.8) });
    }
    k();
  }, ge = (D) => {
    e.contains(D.relatedTarget) || (o.focused = !1, k());
  }, te = () => {
    (e.scrollLeft || e.scrollTop) && (e.scrollLeft = 0, e.scrollTop = 0);
  }, le = () => {
    const D = performance.now(), B = window.scrollY;
    if (o.scrollT && D > o.scrollT) {
      const I = (B - o.scrollY) / (D - o.scrollT) * 1e3;
      o.scrollVel += (Lt(I, -6e3, 6e3) - o.scrollVel) * 0.5;
    }
    o.scrollY = B, o.scrollT = D, i.current.scrollBoost > 0 && k();
  }, X = () => {
    o.reduced = !!(l != null && l.matches), k();
  };
  e.addEventListener("pointerenter", L), e.addEventListener("pointerleave", R), e.addEventListener("pointerdown", C), e.addEventListener("pointermove", N), e.addEventListener("pointerup", A), e.addEventListener("pointercancel", T), e.addEventListener("lostpointercapture", T), e.addEventListener("click", z, !0), e.addEventListener("dragstart", F), e.addEventListener("focusin", ie), e.addEventListener("focusout", ge), e.addEventListener("scroll", te), window.addEventListener("scroll", le, { passive: !0 }), (se = l == null ? void 0 : l.addEventListener) == null || se.call(l, "change", X);
  let re = null;
  const ee = /* @__PURE__ */ new Set(), V = () => {
    if (d(), p(), re) {
      const D = n.children[0];
      for (const B of [e, D])
        B && !ee.has(B) && (re.observe(B), ee.add(B));
    }
    o.last = 0, o.raf && cancelAnimationFrame(o.raf), o.raf = 0, o.geo && o.period > 0 && j(performance.now());
  };
  typeof ResizeObserver < "u" ? re = new ResizeObserver(() => {
    p(), o.geo && o.period > 0 && M(performance.now()), k();
  }) : window.addEventListener("resize", V);
  let U = null;
  typeof IntersectionObserver < "u" && (U = new IntersectionObserver(
    (D) => {
      const B = D[D.length - 1];
      o.visible = B.isIntersecting, o.visible && k();
    },
    { threshold: 0.1 }
  ), U.observe(e));
  const be = () => {
    document.hidden || k();
  };
  return document.addEventListener("visibilitychange", be), { refresh: V, wake: k, destroy: () => {
    var D;
    o.destroyed = !0, o.raf && cancelAnimationFrame(o.raf), e.removeEventListener("pointerenter", L), e.removeEventListener("pointerleave", R), e.removeEventListener("pointerdown", C), e.removeEventListener("pointermove", N), e.removeEventListener("pointerup", A), e.removeEventListener("pointercancel", T), e.removeEventListener("lostpointercapture", T), e.removeEventListener("click", z, !0), e.removeEventListener("dragstart", F), e.removeEventListener("focusin", ie), e.removeEventListener("focusout", ge), e.removeEventListener("scroll", te), window.removeEventListener("scroll", le), window.removeEventListener("resize", V), document.removeEventListener("visibilitychange", be), (D = l == null ? void 0 : l.removeEventListener) == null || D.call(l, "change", X), re == null || re.disconnect(), U == null || U.disconnect();
  }, state: o };
}, Mv = Z.memo(
  ({
    logos: e,
    speed: n = 120,
    direction: i = "left",
    width: a = "100%",
    logoHeight: l = 28,
    gap: o = 32,
    pauseOnHover: d,
    hoverSpeed: f,
    fadeOut: m = !0,
    fadeOutWidth: p = 0.12,
    scaleOnHover: g = !1,
    layout: b = "line",
    bend: v = 0.5,
    focus: y = 0,
    magnify: E = 0,
    tiltX: P = 0,
    tiltY: M = 0,
    step: j = !1,
    muted: k = 0,
    labels: $ = "none",
    draggable: S = !0,
    scrollBoost: L = 0,
    intro: R = !0,
    renderItem: C,
    ariaLabel: N = "Partner logos",
    className: H,
    style: A
  }) => {
    const T = Z.useRef(null), z = Z.useRef(null), F = Z.useRef(null), [{ copies: ie, primary: ge }, te] = Z.useState({ copies: 3, primary: 1 }), [le] = Z.useState(R), X = i === "up" || i === "down", re = Z.useRef(null);
    re.current = {
      speed: n,
      dirSign: (X ? i === "up" : i !== "right") ? 1 : -1,
      hoverValue: f !== void 0 ? f : d === !1 ? void 0 : 0,
      vertical: X,
      layout: b,
      bend: v,
      focus: y,
      magnify: E,
      tiltX: P,
      tiltY: M,
      step: j,
      draggable: S,
      scrollBoost: L,
      intro: R,
      scaleOnHover: g,
      labels: $,
      links: e.some((se) => se.href)
    }, rh(() => {
      const se = cx(T.current, z.current, re, te);
      return F.current = se, () => {
        se.destroy(), F.current = null;
      };
    }, []), rh(() => {
      var se;
      (se = F.current) == null || se.refresh();
    }, [
      ie,
      ge,
      e,
      X,
      l,
      o,
      $,
      b,
      v,
      y,
      E,
      P,
      M,
      g
    ]), Z.useEffect(() => {
      var se;
      (se = F.current) == null || se.wake();
    });
    const ee = Z.useMemo(
      () => Array.from({ length: ie }, (se, D) => {
        const B = D === ge;
        return /* @__PURE__ */ w.jsx("ul", { className: "logoloop__list", role: "list", "aria-hidden": B ? void 0 : !0, children: e.map((I, G) => {
          const oe = `${D}-${G}`, ve = "node" in I, ne = C ? C(I, oe) : ve ? /* @__PURE__ */ w.jsx("span", { className: "logoloop__node", "aria-hidden": !!I.href && !I.ariaLabel, children: I.node }) : /* @__PURE__ */ w.jsx(
            "img",
            {
              src: I.src,
              srcSet: I.srcSet,
              sizes: I.sizes,
              width: I.width,
              height: I.height,
              alt: I.alt ?? "",
              title: I.title,
              loading: "eager",
              decoding: "async",
              draggable: !1,
              onLoad: () => {
                var we;
                return (we = F.current) == null ? void 0 : we.refresh();
              }
            }
          ), me = ($ === "inline" || $ === "below") && I.title ? I.title : null, Se = /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
            ne,
            me && /* @__PURE__ */ w.jsx("span", { className: "logoloop__label", "aria-hidden": !ve && !!I.alt, children: me })
          ] }), Ne = ve ? I.ariaLabel ?? I.title : I.alt ?? I.title;
          return /* @__PURE__ */ w.jsxs(
            "li",
            {
              className: "logoloop__item",
              role: "listitem",
              "data-color": I.hoverColor ? "" : void 0,
              style: I.hoverColor ? { "--logoloop-item-color": I.hoverColor } : void 0,
              children: [
                I.href ? /* @__PURE__ */ w.jsx(
                  "a",
                  {
                    className: "logoloop__content",
                    href: I.href,
                    "data-link": I.spa ? "" : void 0,
                    "aria-label": Ne || "logo link",
                    target: I.spa ? void 0 : "_blank",
                    rel: I.spa ? void 0 : "noreferrer noopener",
                    draggable: !1,
                    tabIndex: B ? void 0 : -1,
                    children: Se
                  }
                ) : /* @__PURE__ */ w.jsx("div", { className: "logoloop__content", children: Se }),
                $ === "hover" && I.title && /* @__PURE__ */ w.jsx("span", { className: "logoloop__tip", "aria-hidden": "true", children: I.title })
              ]
            },
            oe
          );
        }) }, D);
      }),
      [ie, ge, e, C, $]
    ), V = m ? ox(p, X) : void 0, U = Lt(k, 0, 1), be = {
      width: X ? vd(a) === "100%" ? void 0 : vd(a) : vd(a) ?? "100%",
      "--logoloop-gap": `${o}px`,
      "--logoloop-logoHeight": `${l}px`,
      ...U > 0 && {
        "--logoloop-gray": Math.min(1, U * 2).toFixed(3),
        "--logoloop-dim": (1 - U * 0.6).toFixed(3)
      },
      ...V && { WebkitMaskImage: V, maskImage: V },
      ...A
    }, ae = [
      "logoloop",
      X ? "logoloop--vertical" : "logoloop--horizontal",
      g && "logoloop--scale-hover",
      H
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ w.jsx(
      "div",
      {
        ref: T,
        className: ae,
        style: be,
        role: "region",
        "aria-label": N,
        "data-intro": le ? "" : void 0,
        "data-draggable": S ? "" : void 0,
        "data-muted": U > 0 ? "" : void 0,
        "data-labels": $ !== "none" ? $ : void 0,
        children: /* @__PURE__ */ w.jsx("div", { className: "logoloop__track", ref: z, children: ee })
      }
    );
  }
);
Mv.displayName = "LogoLoop";
const dx = [
  {
    src: "/static/brand-logos/ktm.svg",
    alt: "KTM",
    title: "KTM",
    href: "/bikes?make=KTM",
    spa: !0,
    hoverColor: "#ff6600"
  },
  {
    src: "/static/brand-logos/triumph.svg",
    alt: "Triumph",
    title: "Triumph",
    href: "/bikes?make=Triumph",
    spa: !0,
    hoverColor: "#e2e8f0"
  },
  {
    src: "/static/brand-logos/royal-enfield.svg",
    alt: "Royal Enfield",
    title: "Royal Enfield",
    href: "/bikes?make=Royal%20Enfield",
    spa: !0,
    hoverColor: "#f59e0b"
  },
  {
    src: "/static/brand-logos/yamaha.svg",
    alt: "Yamaha",
    title: "Yamaha",
    href: "/bikes?make=Yamaha",
    spa: !0,
    hoverColor: "#3b82f6"
  },
  {
    src: "/static/brand-logos/ducati.svg",
    alt: "Ducati",
    title: "Ducati",
    href: "/bikes?make=Ducati",
    spa: !0,
    hoverColor: "#ef4444"
  },
  {
    src: "/static/brand-logos/kawasaki.svg",
    alt: "Kawasaki",
    title: "Kawasaki",
    href: "/bikes?make=Kawasaki",
    spa: !0,
    hoverColor: "#22c55e"
  },
  {
    src: "/static/brand-logos/bmw.svg",
    alt: "BMW Motorrad",
    title: "BMW Motorrad",
    href: "/bikes?make=BMW",
    spa: !0,
    hoverColor: "#38bdf8"
  },
  {
    src: "/static/brand-logos/honda.svg",
    alt: "Honda",
    title: "Honda",
    href: "/bikes?make=Honda",
    spa: !0,
    hoverColor: "#f87171"
  },
  {
    src: "/static/brand-logos/suzuki.svg",
    alt: "Suzuki",
    title: "Suzuki",
    href: "/bikes?make=Suzuki",
    spa: !0,
    hoverColor: "#60a5fa"
  },
  {
    src: "/static/brand-logos/aprilia.svg",
    alt: "Aprilia",
    title: "Aprilia",
    href: "/bikes?make=Aprilia",
    spa: !0,
    hoverColor: "#fb7185"
  }
];
function ux() {
  return /* @__PURE__ */ w.jsxs("div", { className: "brand-loop-strip", "aria-label": "Featured motorcycle marques", children: [
    /* @__PURE__ */ w.jsxs("div", { className: "brand-loop-header", children: [
      /* @__PURE__ */ w.jsxs("span", { className: "eyebrow-label", children: [
        /* @__PURE__ */ w.jsx("span", { className: "status-dot" }),
        "Marques & Engineering Partners"
      ] }),
      /* @__PURE__ */ w.jsx("span", { className: "small-text muted", children: "Select any brand to filter verified motorcycles" })
    ] }),
    /* @__PURE__ */ w.jsx(
      Mv,
      {
        logos: dx,
        speed: 75,
        direction: "left",
        logoHeight: 38,
        gap: 56,
        hoverSpeed: 0,
        scaleOnHover: !0,
        fadeOut: !0,
        fadeOutWidth: 0.12,
        muted: 0.22,
        labels: "hover",
        ariaLabel: "Motorcycle brand loop"
      }
    )
  ] });
}
function px(e) {
  const n = String(e.make || "").toUpperCase(), i = String(e.model || "").toUpperCase();
  return n.includes("KTM") || i.includes("DUKE") ? "DUKE" : i.includes("TRIPLE") ? "TRIPLE" : i.includes("CLASSIC") ? "CLASSIC" : i.includes("R15") ? "RACING" : i.split(/\s+/)[0] || "MOTO";
}
function fx(e) {
  if (!e.length) return [];
  const n = e.find((a) => String(a.vehicle.make).toLowerCase().includes("ktm")), i = e.filter((a) => !n || a.id !== n.id);
  return (n ? [n, ...i] : i).slice(0, 4);
}
async function mx(e) {
  var ie, ge;
  const n = xe.publicSettings.platform_title || "AutoSphere Moto";
  e.innerHTML = `
    <section class="moto-hero" aria-label="Featured Motorcycle Studio Stage">
      <div class="moto-hero-left-rail">
        <div class="hero-left-actions">
          <button type="button" id="hero-rail-compare" class="hero-rail-icon" title="Add spotlight bike to comparison" aria-pressed="false">+</button>
          <button type="button" id="hero-rail-fav" class="hero-rail-icon" title="Save spotlight bike" aria-pressed="false">★</button>
          <a href="/compare" data-link class="hero-rail-icon" title="Open Bike Comparison">⇄</a>
        </div>
        <div class="rail-vert-line" aria-hidden="true"></div>
        <div class="moto-hero-arrows">
          <button type="button" id="hero-prev-btn" class="hero-arrow-btn" aria-label="Previous motorcycle">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>
          </button>
          <button type="button" id="hero-next-btn" class="hero-arrow-btn" aria-label="Next motorcycle">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
          </button>
        </div>
      </div>

      <div class="moto-hero-stage">
        <span class="moto-hero-kicker" id="hero-kicker">THE</span>
        <div class="moto-hero-bgword" id="hero-bgword" aria-hidden="true">MOTO</div>
        <div class="moto-hero-bike" id="hero-bike-stage">
          <div class="state-box" style="background:transparent;border:none;">
            <div class="spinner"></div>
          </div>
        </div>
        <div class="moto-hero-caption" id="hero-caption">
          <h1 class="moto-hero-model-line">AUTOSPHERE MOTORCYCLES</h1>
        </div>
      </div>

      <div class="moto-hero-right-rail">
        <span class="hero-vertical-label">READY TO RIDE</span>
        <div class="hero-step-list" id="hero-step-list" role="tablist" aria-label="Spotlight motorcycle selector"></div>
        <a href="/bikes" data-link id="hero-fab-link" class="moto-hero-fab" title="Inspect active motorcycle" aria-label="Inspect active motorcycle">↘</a>
      </div>
    </section>

    <div id="home-brand-loop-host" class="container"></div>

    <section id="our-lineup" class="arch-section" aria-labelledby="lineup-title">
      <div class="arch-section-head">
        <div class="arch-num-block">
          <span class="arch-num">02</span>
          <span class="arch-num-tag">Motorcycles</span>
        </div>
        <div class="arch-title-block">
          <h2 id="lineup-title">Motor <span>&amp;</span> Lineup</h2>
          <p>Top 5 flagship motorcycles across naked streetfighters, supersports, and classic cruisers. Select up to 3 bikes to compare side-by-side.</p>
        </div>
        <a href="/bikes" data-link class="btn btn-secondary btn-sm">All Bikes →</a>
      </div>

      <div class="lineup-controls">
        <div class="flex-row">
          <label class="lineup-search-box" aria-label="Search motorcycles">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input type="search" id="hs-q" placeholder="Search KTM, Triumph, Classic 350, R15…" autocomplete="off" />
          </label>

          <div class="lineup-chips" aria-label="Motorcycle quick filters">
            <button type="button" class="hs-chip" data-chip="all" aria-pressed="true">All Bikes</button>
            <button type="button" class="hs-chip" data-chip="ppi" aria-pressed="false">PPI Verified</button>
            <button type="button" class="hs-chip" data-chip="under_250k" aria-pressed="false">Under ₹2.5L</button>
            <button type="button" class="hs-chip" id="hs-clear-btn" hidden>Reset</button>
          </div>
        </div>

        <div class="flex-row">
          <span class="small-text muted" id="lineup-count"></span>
          <a href="/compare" data-link id="home-cmp-btn" class="btn btn-outline-orange btn-sm">Compare Bikes (0) →</a>
        </div>
      </div>

      <div id="home-bikes-grid" class="other-grid">
        <div class="state-box" style="grid-column:1/-1;"><div class="spinner"></div><p>Loading motorcycles...</p></div>
      </div>
      <div id="home-lineup-more" class="flex-between" style="margin-top:22px;" hidden></div>
    </section>

    <section id="home-compare-section" class="arch-section" aria-labelledby="compare-sec-title">
      <div class="arch-section-head">
        <div class="arch-num-block">
          <span class="arch-num">03</span>
          <span class="arch-num-tag">Head to Head</span>
        </div>
        <div class="arch-title-block">
          <h2 id="compare-sec-title">Bike <span>&amp;</span> Compare</h2>
          <p>Put any two platform motorcycles head-to-head on price, mileage, engine cc, and verified inspection status.</p>
        </div>
        <a href="/compare" data-link class="btn btn-primary btn-sm">Full 3-Bike Matrix →</a>
      </div>

      <div id="home-quick-compare" class="card">
        <div class="state-box"><div class="spinner"></div><p>Loading quick comparison...</p></div>
      </div>
    </section>

    <section class="arch-section" aria-labelledby="lifecycle-sec-title">
      <div class="arch-section-head">
        <div class="arch-num-block">
          <span class="arch-num">04</span>
          <span class="arch-num-tag">Lifecycle</span>
        </div>
        <div class="arch-title-block">
          <h2 id="lifecycle-sec-title">Own <span>&amp;</span> Maintain</h2>
          <p>${x(n)} connects external bike evaluation, 12-section PPI inspections, My Bike Garage, and Reverse Auction spare parts.</p>
        </div>
        <a href="/account" data-link class="btn btn-secondary btn-sm">Account / Demo Sign In</a>
      </div>

      <div class="spec-cards">
        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">01</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>Pre-Purchase Inspection &amp; External Evaluation.</strong> 12-section bike checklists, photo evidence, and indicative valuation ranges before buying.</p>
          </div>
          <dl class="spec-dl">
            <div><dt>Checklist integrity</dt><dd>Untested ≠ passed</dd></div>
            <div><dt>Verdicts</dt><dd>BUY / NEGOTIATE / AVOID</dd></div>
            <div><dt>PDF Export</dt><dd>ReportLab v1+</dd></div>
          </dl>
          <div class="flex-row">
            <a href="/inspections" data-link class="btn btn-secondary btn-sm">Open Inspections</a>
            <a href="/vehicle-want" data-link class="btn btn-ghost btn-sm">Evaluate Bike</a>
          </div>
        </div>

        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">02</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17l6-6 4 4 6-8"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>My Bike Garage Ownership.</strong> Service logs, RC/Insurance/PUC expiry alerts, expense charts, and shareable resale summaries.</p>
          </div>
          <dl class="spec-dl">
            <div><dt>Records</dt><dd>User vs provider-verified</dd></div>
            <div><dt>Documents</dt><dd>RC · Insurance · PUC</dd></div>
          </dl>
          <a href="/garage" data-link class="btn btn-secondary btn-sm" style="align-self:flex-start;">Open My Garage</a>
        </div>

        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">03</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M4.9 4.9l2.1 2.1m10 10l2.1 2.1M2 12h3m14 0h3"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>Motorcycle Parts &amp; Reverse Auction.</strong> Fitment-matched spares and competing seller quotes.</p>
          </div>
          <dl class="spec-dl">
            <div><dt>Fitment</dt><dd>Confirmed vs Possible</dd></div>
            <div><dt>Orders</dt><dd>Simulated Demo Checkout</dd></div>
          </dl>
          <div class="flex-row">
            <a href="/parts" data-link class="btn btn-secondary btn-sm">Parts Finder</a>
            <a href="/reverse-auction" data-link class="btn btn-ghost btn-sm">Reverse Auction</a>
          </div>
        </div>
      </div>
    </section>
  `;
  let i = [], a = [], l = 0, o = "all", d = "";
  const f = document.getElementById("hero-kicker"), m = document.getElementById("hero-bgword"), p = document.getElementById("hero-bike-stage"), g = document.getElementById("hero-caption"), b = document.getElementById("hero-step-list"), v = document.getElementById("hero-fab-link"), y = document.getElementById("hero-rail-compare"), E = document.getElementById("hero-rail-fav"), P = document.getElementById("home-bikes-grid"), M = document.getElementById("home-lineup-more"), j = document.getElementById("lineup-count"), k = document.getElementById("hs-q"), $ = document.getElementById("hs-clear-btn"), S = document.getElementById("home-cmp-btn"), L = document.getElementById("home-quick-compare"), R = () => {
    const te = kn().length;
    if (S && (S.textContent = `Compare Bikes (${te}) →`), a[l]) {
      const le = a[l].id, X = kn().includes(le);
      y && (y.classList.toggle("active", X), y.setAttribute("aria-pressed", String(X)), y.textContent = X ? "✓" : "+");
      const re = document.getElementById("hero-inline-compare");
      re && (re.textContent = X ? "✓ In Comparison" : "+ Compare");
    }
  }, C = () => {
    if (!e.isConnected) {
      window.removeEventListener("autosphere:compare-change", C);
      return;
    }
    R();
  };
  window.addEventListener("autosphere:compare-change", C);
  const N = (te) => {
    var ae, se, D;
    if (!a.length) return;
    l = (te + a.length) % a.length;
    const le = a[l], X = le.vehicle, ee = String(X.make || "").toLowerCase().includes("ktm") && String(X.model || "").toLowerCase().includes("390 duke") ? "/static/images/hero/ktm-duke-390-hero.png" : (se = (ae = le.gallery) == null ? void 0 : ae[0]) == null ? void 0 : se.url;
    f.textContent = X.make.toUpperCase(), m.textContent = px(X), p.innerHTML = ee ? `<img src="${x(ee)}" alt="${x(X.year + " " + X.make + " " + X.model)}" style="object-fit:contain;width:100%;height:100%;background:transparent;" />` : oi(), p.classList.add("is-3d"), p.style.setProperty("--hero-rotate-y", "0deg"), p.style.setProperty("--hero-rotate-x", "0deg"), p.onpointermove = (B) => {
      if (B.pointerType === "touch") return;
      const I = p.getBoundingClientRect(), G = ((B.clientX - I.left) / I.width - 0.5) * 2, oe = ((B.clientY - I.top) / I.height - 0.5) * 2;
      p.style.setProperty("--hero-rotate-y", `${G * 8}deg`), p.style.setProperty("--hero-rotate-x", `${oe * -5}deg`);
    }, p.onpointerleave = () => {
      p.style.setProperty("--hero-rotate-y", "0deg"), p.style.setProperty("--hero-rotate-x", "0deg");
    }, p.ondblclick = () => {
      p.style.setProperty("--hero-rotate-y", "0deg"), p.style.setProperty("--hero-rotate-x", "0deg");
    };
    const V = () => {
      window.appNavigate && window.appNavigate(`/listings/${le.id}`);
    };
    p.onclick = V, p.setAttribute("role", "button"), p.setAttribute("tabindex", "0"), p.setAttribute("aria-label", `Inspect ${X.year} ${X.make} ${X.model}`), p.onkeydown = (B) => {
      (B.key === "Enter" || B.key === " ") && (B.preventDefault(), V());
    };
    const U = kn().includes(le.id), be = Nu().includes(le.id);
    g.innerHTML = `
      <h1 class="moto-hero-model-line">${x(`${X.make} ${X.model}`.toUpperCase())}</h1>
      <div class="moto-hero-sub-meta">
        <span class="moto-hero-price">${ke(le.asking_price)} · ${x(X.year)} · ${zt(X.odometer_km)}</span>
        ${le.approved_inspection ? nt(`PPI ${le.approved_inspection.recommendation}`, "success", "✓") : ""}
        <a href="/listings/${le.id}" data-link class="btn btn-primary btn-sm">Inspect Bike →</a>
        <button type="button" id="hero-inline-compare" class="btn btn-secondary btn-sm">${U ? "✓ In Comparison" : "+ Compare"}</button>
      </div>
    `, (D = document.getElementById("hero-inline-compare")) == null || D.addEventListener("click", () => {
      const B = Uo(le.id);
      if (B.limitHit) {
        J(`Compare up to ${Xi} motorcycles at once.`, "error");
        return;
      }
      Wo(document), R(), document.getElementById("hero-inline-compare").textContent = B.selected ? "✓ In Comparison" : "+ Compare";
    }), v && v.setAttribute("href", `/listings/${le.id}`), y && (y.classList.toggle("active", U), y.setAttribute("aria-pressed", String(U)), y.textContent = U ? "✓" : "+"), E && (E.classList.toggle("active", be), E.setAttribute("aria-pressed", String(be))), b.querySelectorAll(".hero-step-num").forEach((B, I) => {
      const G = I === l;
      B.classList.toggle("active", G), B.setAttribute("aria-selected", String(G));
    });
  };
  y == null || y.addEventListener("click", () => {
    const te = a[l];
    if (!te) return;
    if (Uo(te.id).limitHit) {
      J(`Compare up to ${Xi} motorcycles at once.`, "error");
      return;
    }
    Wo(document), R();
  }), E == null || E.addEventListener("click", () => {
    const te = a[l];
    if (!te) return;
    const le = Cv(te.id);
    E.classList.toggle("active", le), E.setAttribute("aria-pressed", String(le)), J(le ? "Saved motorcycle to favorites." : "Removed from favorites.", "info");
  }), (ie = document.getElementById("hero-prev-btn")) == null || ie.addEventListener("click", () => N(l - 1)), (ge = document.getElementById("hero-next-btn")) == null || ge.addEventListener("click", () => N(l + 1));
  const H = 5, A = () => {
    const te = !!(d.trim() || o !== "all");
    $.hidden = !te;
    const le = d.trim().toLowerCase(), X = i.filter((ee) => {
      var U;
      const V = ee.vehicle;
      return !(o === "ppi" && !ee.approved_inspection || o === "under_250k" && Number(ee.asking_price) > 25e4 || le && !`${V.year} ${V.make} ${V.model} ${V.variant || ""} ${V.city || ""} ${V.engine_spec || ""} ${((U = ee.seller) == null ? void 0 : U.display_name) || ""}`.toLowerCase().includes(le));
    }), re = X.slice(0, H);
    if (j && (j.textContent = X.length > H ? `Top ${re.length} of ${X.length} motorcycles` : `${re.length} motorcycle${re.length === 1 ? "" : "s"}`), !re.length) {
      P.innerHTML = `<div style="grid-column:1/-1;">${sn(
        "No matching motorcycles",
        "Try resetting filters or evaluate an external motorcycle directly.",
        '<a href="/vehicle-want" data-link class="btn btn-primary btn-sm">Evaluate External Bike →</a>'
      )}</div>`, M && (M.hidden = !0);
      return;
    }
    if (P.innerHTML = re.map((ee) => ju(ee, { highlightQuery: d.trim() })).join(""), Du(P), Iu(P), M)
      if (X.length > H) {
        const ee = d.trim() ? `/bikes?q=${encodeURIComponent(d.trim())}` : "/bikes";
        M.hidden = !1, M.innerHTML = `
          <span class="small-text muted">Showing the top ${re.length} flagship matches out of ${X.length} approved motorcycles.</span>
          <a href="${ee}" data-link class="btn btn-secondary btn-sm">Explore All ${X.length} Motorcycles →</a>
        `;
      } else
        M.hidden = !0, M.innerHTML = "";
  };
  let T = null;
  k.addEventListener("input", (te) => {
    d = te.target.value, clearTimeout(T), T = setTimeout(A, 60);
  }), e.querySelectorAll("[data-chip]").forEach((te) => {
    te.addEventListener("click", () => {
      o = te.dataset.chip, e.querySelectorAll("[data-chip]").forEach((le) => {
        le.setAttribute("aria-pressed", le.dataset.chip === o ? "true" : "false");
      }), A();
    });
  }), $.addEventListener("click", () => {
    d = "", o = "all", k.value = "", e.querySelectorAll("[data-chip]").forEach((te) => {
      te.setAttribute("aria-pressed", te.dataset.chip === "all" ? "true" : "false");
    }), A();
  });
  const z = () => {
    if (i.length < 2) {
      L.innerHTML = sn(
        "Need at least 2 motorcycles for comparison",
        "Seed demo listings or add a second motorcycle listing to compare specs side-by-side."
      );
      return;
    }
    let te = i[0].id, le = i[1].id;
    const X = i.find((V) => String(V.vehicle.make).toLowerCase().includes("ktm")), re = i.find((V) => String(V.vehicle.make).toLowerCase().includes("triumph"));
    X && re && (te = X.id, le = re.id);
    const ee = () => {
      var B, I, G, oe, ve, ne;
      const V = i.find((me) => me.id === Number(te)) || i[0], U = i.find((me) => me.id === Number(le)) || i[1] || i[0], be = Math.min(Number(V.asking_price), Number(U.asking_price)), ae = Math.min(Number(V.vehicle.odometer_km), Number(U.vehicle.odometer_km)), se = (/* @__PURE__ */ new Set([Number(V.asking_price), Number(U.asking_price)])).size > 1, D = (/* @__PURE__ */ new Set([Number(V.vehicle.odometer_km), Number(U.vehicle.odometer_km)])).size > 1;
      L.innerHTML = `
        <div class="grid grid-2" style="margin-bottom:18px;">
          <div class="field">
            <label for="qc-bike-a">Motorcycle A</label>
            <select id="qc-bike-a">
              ${i.map((me) => `<option value="${me.id}" ${me.id === V.id ? "selected" : ""}>${x(me.vehicle.year)} ${x(me.vehicle.make)} ${x(me.vehicle.model)} (${ke(me.asking_price)})</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="qc-bike-b">Motorcycle B</label>
            <select id="qc-bike-b">
              ${i.map((me) => `<option value="${me.id}" ${me.id === U.id ? "selected" : ""}>${x(me.vehicle.year)} ${x(me.vehicle.make)} ${x(me.vehicle.model)} (${ke(me.asking_price)})</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="compare-matrix-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th class="cmp-metric-col">Metric</th>
                <th class="compare-bike-head">
                  <div class="compare-bike-photo">${(I = (B = V.gallery) == null ? void 0 : B[0]) != null && I.url ? `<img src="${x(V.gallery[0].url)}" alt="${x(V.vehicle.model)}" />` : oi()}</div>
                  <strong>${x(V.vehicle.make)} ${x(V.vehicle.model)}</strong>
                </th>
                <th class="compare-bike-head">
                  <div class="compare-bike-photo">${(oe = (G = U.gallery) == null ? void 0 : G[0]) != null && oe.url ? `<img src="${x(U.gallery[0].url)}" alt="${x(U.vehicle.model)}" />` : oi()}</div>
                  <strong>${x(U.vehicle.make)} ${x(U.vehicle.model)}</strong>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Asking Price</td>
                <td class="tabular"><strong>${ke(V.asking_price)}</strong>${se && Number(V.asking_price) === be ? '<span class="cmp-winner">Lower</span>' : ""}</td>
                <td class="tabular"><strong>${ke(U.asking_price)}</strong>${se && Number(U.asking_price) === be ? '<span class="cmp-winner">Lower</span>' : ""}</td>
              </tr>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Year &amp; Odometer</td>
                <td class="tabular">${x(V.vehicle.year)} · ${zt(V.vehicle.odometer_km)}${D && Number(V.vehicle.odometer_km) === ae ? '<span class="cmp-winner">Less Km</span>' : ""}</td>
                <td class="tabular">${x(U.vehicle.year)} · ${zt(U.vehicle.odometer_km)}${D && Number(U.vehicle.odometer_km) === ae ? '<span class="cmp-winner">Less Km</span>' : ""}</td>
              </tr>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Engine / Spec</td>
                <td>${x(V.vehicle.engine_spec || V.vehicle.fuel_type)}</td>
                <td>${x(U.vehicle.engine_spec || U.vehicle.fuel_type)}</td>
              </tr>
              <tr>
                <td class="cmp-metric-col">PPI Status</td>
                <td>${V.approved_inspection ? nt(`PPI ${V.approved_inspection.recommendation}`, "success", "✓") : '<span class="muted">Not inspected</span>'}</td>
                <td>${U.approved_inspection ? nt(`PPI ${U.approved_inspection.recommendation}`, "success", "✓") : '<span class="muted">Not inspected</span>'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="flex-between" style="margin-top:16px;">
          <span class="small-text muted">Need 3 motorcycles, completeness scores, and difference highlighting?</span>
          <a href="/compare?ids=${V.id},${U.id}" data-link class="btn btn-primary btn-sm">Open Full Comparison Matrix →</a>
        </div>
      `, (ve = document.getElementById("qc-bike-a")) == null || ve.addEventListener("change", (me) => {
        te = Number(me.target.value), ee();
      }), (ne = document.getElementById("qc-bike-b")) == null || ne.addEventListener("change", (me) => {
        le = Number(me.target.value), ee();
      });
    };
    ee();
  }, F = document.getElementById("home-brand-loop-host");
  F && Ou(F, Ru.createElement(ux));
  try {
    if (i = (await ce("/api/listings?category=bike&page_size=50")).items || [], !i.length) {
      f.textContent = "AUTOSPHERE", m.textContent = "MOTO", p.innerHTML = oi(), P.innerHTML = `<div style="grid-column:1/-1;">${sn(
        "No approved motorcycles yet",
        "Sign in as a seller or admin to publish verified motorcycle listings.",
        '<a href="/account" data-link class="btn btn-primary btn-sm">Account &amp; Sign In →</a>'
      )}</div>`, L.innerHTML = sn("No motorcycles loaded", "Add verified listings to compare motorcycles.");
      return;
    }
    a = fx(i), b.innerHTML = a.map(
      (le, X) => `
        <button
          type="button"
          class="hero-step-num${X === 0 ? " active" : ""}"
          data-hero-idx="${X}"
          role="tab"
          aria-selected="${X === 0 ? "true" : "false"}"
          title="${x(le.vehicle.make + " " + le.vehicle.model)}"
        >0${X + 1}</button>`
    ).join(""), b.querySelectorAll("[data-hero-idx]").forEach((le) => {
      le.addEventListener("click", () => N(Number(le.dataset.heroIdx)));
    }), N(0), A(), z(), R();
  } catch (te) {
    P.innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${x(te.message)}</div>`;
  }
}
async function hx(e) {
  if (!xe.user) {
    e.innerHTML = sn(
      "Sign in to manage Pre-Purchase Inspections (PPI/PDI)",
      "Customers, inspectors, garage partners, and admins can track inspection bookings, 12-section checklists, evidence, and PDF reports.",
      `<a href="${x(wn())}" data-link class="btn btn-primary">Sign In</a>`
    );
    return;
  }
  const n = new URLSearchParams(window.location.search);
  let i = n.get("booking") ? Number(n.get("booking")) : null, a = 0;
  const l = jt("inspector", "garage_partner", "admin");
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Verified Diagnostics &amp; Evidence</span>
        <h1 class="h1" style="margin-top:10px;">Pre-Purchase Inspections (PPI / PDI)</h1>
        <p class="muted">12-section component checklist, photo evidence, repair estimates, and admin-reviewed BUY / NEGOTIATE / AVOID reports.</p>
      </div>
      <div class="flex-row">
        <button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="mine">My Bookings</button>
        ${l ? '<button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="assigned">Assigned to Me</button>' : ""}
        ${jt("admin") ? '<button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="all">All Bookings (Admin)</button>' : ""}
      </div>
    </div>

    <div class="alert alert-warn section-block small-text">
      <strong>Inspection Integrity Policy:</strong> Items marked <code>not_tested</code> or <code>not_checked</code> NEVER count as passed.
      A visual inspection is not a full mechanical diagnosis and cannot guarantee hidden defects do not exist.
    </div>

    <div class="inspections-layout">
      <div class="card">
        <h2 class="h3">Inspection Bookings</h2>
        <div id="insp-list" class="stack"><div class="spinner"></div></div>
      </div>
      <div id="insp-detail" class="card">
        <p class="muted">Select an inspection booking on the left to view checklist findings, evidence, and report.</p>
      </div>
    </div>
  `;
  let o = jt("inspector", "garage_partner") && !jt("admin") ? "assigned" : "mine";
  const d = () => {
    e.querySelectorAll(".scope-tab").forEach((p) => {
      const g = p.dataset.scope === o;
      p.classList.toggle("btn-primary", g), p.classList.toggle("btn-secondary", !g), p.setAttribute("aria-pressed", String(g));
    }), e.querySelectorAll(".insp-item-btn").forEach((p) => {
      const g = Number(p.dataset.id) === Number(i);
      p.classList.toggle("active", g), p.setAttribute("aria-pressed", String(g)), g ? p.setAttribute("aria-current", "true") : p.removeAttribute("aria-current");
    });
  }, f = async (p = !1) => {
    const g = document.getElementById("insp-list"), b = document.getElementById("insp-detail");
    d();
    try {
      const v = await ce(`/api/inspections/bookings?scope=${o}`);
      if (!v.bookings.length) {
        i = null, g.innerHTML = `<p class="small-text muted">No bookings in '${x(o)}' view. Book a PPI from any motorcycle listing or Evaluate a Bike.</p>`, !p && b && (delete b.dataset.loaded, b.classList.remove("is-loading"), b.innerHTML = '<p class="muted">No inspection bookings found in this view.</p>');
        return;
      }
      (!i || !v.bookings.some((y) => Number(y.id) === Number(i))) && (p || (i = Number(v.bookings[0].id))), g.innerHTML = v.bookings.map(
        (y) => `
          <button type="button" class="insp-item-btn${Number(y.id) === Number(i) ? " active" : ""}" data-id="${y.id}" aria-pressed="${Number(y.id) === Number(i) ? "true" : "false"}">
            <div class="flex-between">
              <strong>#${y.id} • ${x(y.year)} ${x(y.make)} ${x(y.model)}</strong>
              ${bt(y.status)}
            </div>
            <div class="small-text muted">${x(y.location)} • Preferred: ${Tn(y.preferred_date)}</div>
            <div class="small-text muted">Fee: ${ke(y.fee_amount)} (${x(y.payment_status)})</div>
          </button>`
      ).join(""), g.querySelectorAll(".insp-item-btn").forEach((y) => {
        y.addEventListener("click", () => m(y.dataset.id));
      }), d(), !p && i && await m(i);
    } catch (v) {
      g.innerHTML = `<div class="alert alert-danger">${x(v.message)}</div>`;
    }
  }, m = async (p) => {
    const g = document.getElementById("insp-detail");
    i = Number(p), d();
    const b = ++a;
    g.dataset.loaded === "1" ? g.classList.add("is-loading") : g.innerHTML = '<div class="spinner"></div>';
    try {
      const v = await ce(`/api/inspections/bookings/${p}`);
      if (b !== a) return;
      g.classList.remove("is-loading"), g.dataset.loaded = "1";
      const y = v.booking, E = v.vehicle, P = v.assignments[0] || null, M = jt("admin") || P && P.assignee_user_id === xe.user.id && (P.assignee_type !== "garage_partner" || P.acceptance_state === "accepted"), j = P && P.assignee_user_id === xe.user.id && P.acceptance_state === "pending", k = v.report ? `
          <div class="alert ${v.report.recommendation === "BUY" ? "alert-success" : v.report.recommendation === "AVOID" ? "alert-danger" : "alert-warn"}">
            <div class="flex-between">
              <div>
                <strong>Recommendation: ${x(v.report.recommendation)}</strong> (Report v${v.report.version} • ${x(v.report.report_date)})
              </div>
              ${bt(v.report.review_status)}
            </div>
            <p style="margin-top:6px;">${x(v.report.recommendation_reasons)}</p>
            <p class="small-text">
              <strong>Estimated Repair Band:</strong> ${ke(v.report.repair_total_low)} – ${ke(v.report.repair_total_high)}<br/>
              <strong>Assumptions:</strong> ${x(v.report.repair_assumptions)}
            </p>
            ${v.report.market_val_low !== null ? `
              <p class="small-text">
                <strong>Market Range:</strong> ${ke(v.report.market_val_low)} – ${ke(v.report.market_val_high)}
                | <strong>Negotiation Band:</strong> ${ke(v.report.negotiation_low)} – ${ke(v.report.negotiation_high)}<br/>
                <em>Basis: ${x(v.report.valuation_basis)}</em>
              </p>` : `<p class="small-text"><em>${x(v.report.valuation_basis || "Market valuation omitted due to sparse comparables.")}</em></p>`}
            <p class="small-text"><strong>Limitations:</strong> ${x(v.report.limitations)}</p>
            <a href="/api/inspections/bookings/${y.id}/report.pdf" target="_blank" class="btn btn-secondary btn-sm">⬇ Download PDF Report</a>
          </div>` : `<div class="alert alert-info small-text">
             ${v.pending_report_count > 0 ? "An inspection report was submitted and is awaiting admin review/approval." : "No formal report submitted yet."}
           </div>`;
      g.innerHTML = `
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <h2 class="h2">Booking #${y.id} — ${x(E.year)} ${x(E.make)} ${x(E.model)}</h2>
            <p class="small-text muted">${zt(E.odometer_km)} • ${x(y.location)} • Customer: ${x(v.customer.full_name)}</p>
          </div>
          ${bt(y.status)}
        </div>

        ${P ? `
          <div class="alert alert-info small-text" style="margin-bottom:10px;">
            <strong>Assigned To:</strong> ${x(P.assignee_name)} (${x(P.assignee_type)}) —
            Acceptance: ${bt(P.acceptance_state)}
            ${j ? `
              <div class="flex-row" style="margin-top:8px;">
                <button type="button" class="btn btn-success btn-sm" id="btn-accept-assign">Accept Assignment</button>
                <button type="button" class="btn btn-danger btn-sm" id="btn-reject-assign">Reject Assignment</button>
              </div>` : ""}
          </div>` : '<div class="alert alert-warn small-text" style="margin-bottom:10px;">Awaiting admin assignment to an inspector or garage partner.</div>'}

        ${k}

        <div class="flex-between" style="margin:14px 0 8px;">
          <h3 class="h3">12-Section Checklist (${v.checklist_summary.checked}/${v.checklist_summary.total} checked, ${v.checklist_summary.not_tested_or_unchecked} not tested)</h3>
        </div>

        <form id="checklist-form" class="stack">
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Component</th>
                  <th>State</th>
                  <th>Condition</th>
                  <th>Severity</th>
                  <th>Repair Est (₹)</th>
                  <th>Defect / Remarks</th>
                </tr>
              </thead>
              <tbody>
                ${v.checklist.map(
        ($) => `
                  <tr data-key="${x($.item_key)}">
                    <td><strong>${x($.item_label)}</strong><div class="small-text muted">${x($.section.replaceAll("_", " "))}</div></td>
                    <td>
                      <select class="ck-state" ${M ? "" : "disabled"}>
                        <option value="not_tested" ${$.state === "not_tested" ? "selected" : ""}>not_tested</option>
                        <option value="not_checked" ${$.state === "not_checked" ? "selected" : ""}>not_checked</option>
                        <option value="not_applicable" ${$.state === "not_applicable" ? "selected" : ""}>not_applicable</option>
                        <option value="checked" ${$.state === "checked" ? "selected" : ""}>checked</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-cond" ${M ? "" : "disabled"}>
                        <option value="na" ${$.condition_rating === "na" ? "selected" : ""}>na</option>
                        <option value="good" ${$.condition_rating === "good" ? "selected" : ""}>good</option>
                        <option value="fair" ${$.condition_rating === "fair" ? "selected" : ""}>fair</option>
                        <option value="attention" ${$.condition_rating === "attention" ? "selected" : ""}>attention</option>
                        <option value="critical" ${$.condition_rating === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-sev" ${M ? "" : "disabled"}>
                        <option value="none" ${$.severity === "none" ? "selected" : ""}>none</option>
                        <option value="minor" ${$.severity === "minor" ? "selected" : ""}>minor</option>
                        <option value="moderate" ${$.severity === "moderate" ? "selected" : ""}>moderate</option>
                        <option value="major" ${$.severity === "major" ? "selected" : ""}>major</option>
                        <option value="critical" ${$.severity === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td style="min-width:130px;">
                      <input type="number" class="ck-low" value="${$.repair_est_low}" min="0" placeholder="Min" style="width:60px;" ${M ? "" : "disabled"} />
                      <input type="number" class="ck-high" value="${$.repair_est_high}" min="0" placeholder="Max" style="width:60px;" ${M ? "" : "disabled"} />
                    </td>
                    <td style="min-width:160px;">
                      <input type="text" class="ck-defect" value="${x($.defect_description || $.remarks || "")}" placeholder="Findings / remarks" ${M ? "" : "disabled"} />
                    </td>
                  </tr>`
      ).join("")}
              </tbody>
            </table>
          </div>
          ${M ? '<button type="submit" class="btn btn-primary btn-sm" style="align-self:flex-start;">Save Checklist Progress</button>' : ""}
        </form>

        <div class="section-block" style="margin-top:16px;">
          <h3 class="h3">Photo Evidence (${v.evidence.length})</h3>
          <div class="grid grid-3" style="margin-bottom:10px;">
            ${v.evidence.map(
        ($) => `
              <div class="card" style="padding:8px;">
                <img src="${x($.url)}" alt="${x($.caption)}" style="width:100%;height:110px;object-fit:cover;border-radius:6px;" />
                <div class="small-text" style="margin-top:4px;">${x($.caption)}</div>
              </div>`
      ).join("") || '<p class="small-text muted">No evidence uploaded yet.</p>'}
          </div>
          ${M ? `
            <form id="evidence-form" class="flex-row">
              <input type="file" id="ev-file" accept="image/jpeg,image/png,image/webp" required />
              <input type="text" id="ev-caption" placeholder="Caption linked to finding" required style="padding:6px 10px;border:1px solid var(--border-strong);border-radius:6px;" />
              <button type="submit" class="btn btn-secondary btn-sm">Upload Evidence</button>
            </form>` : ""}
        </div>

        ${M ? `
          <form id="submit-report-form" class="card" style="background:var(--surface-alt);margin-top:14px;">
            <h3 class="h3">Submit / Update PPI Report for Admin Approval</h3>
            <div class="form-grid">
              <div class="field">
                <label for="rep-rec">Recommendation</label>
                <select id="rep-rec" name="recommendation">
                  <option value="BUY">BUY</option>
                  <option value="NEGOTIATE" selected>NEGOTIATE</option>
                  <option value="AVOID">AVOID</option>
                </select>
              </div>
              <div class="field full">
                <label for="rep-reasons">Reasons &amp; Key Findings</label>
                <textarea id="rep-reasons" name="recommendation_reasons" required placeholder="Summarize verified strengths, defects, and items not tested"></textarea>
              </div>
              <div class="field full">
                <label for="rep-assump">Repair Estimate Assumptions</label>
                <input id="rep-assump" name="repair_assumptions" required value="Estimates based on aftermarket/OEM workshop parts & local labour bands." />
              </div>
              <div class="field full">
                <button type="submit" class="btn btn-primary btn-sm">Submit Report Version</button>
              </div>
            </div>
          </form>` : ""}
      `, j && (g.querySelector("#btn-accept-assign").addEventListener("click", async () => {
        try {
          await ce(`/api/inspections/bookings/${y.id}/respond`, {
            method: "POST",
            body: { acceptance_state: "accepted", response_note: "Accepted by partner" }
          }), J("Assignment accepted!", "success"), await m(y.id), f(!0);
        } catch ($) {
          J($.message, "error");
        }
      }), g.querySelector("#btn-reject-assign").addEventListener("click", async () => {
        try {
          await ce(`/api/inspections/bookings/${y.id}/respond`, {
            method: "POST",
            body: { acceptance_state: "rejected", response_note: "Unavailable for slot" }
          }), J("Assignment rejected.", "info"), await m(y.id), f(!0);
        } catch ($) {
          J($.message, "error");
        }
      })), M && (g.querySelector("#checklist-form").addEventListener("submit", async ($) => {
        $.preventDefault(), await ot($.target, async () => {
          const S = [];
          g.querySelectorAll("tbody tr[data-key]").forEach((L) => {
            S.push({
              item_key: L.dataset.key,
              state: L.querySelector(".ck-state").value,
              condition_rating: L.querySelector(".ck-cond").value,
              severity: L.querySelector(".ck-sev").value,
              repair_est_low: Number(L.querySelector(".ck-low").value || 0),
              repair_est_high: Number(L.querySelector(".ck-high").value || 0),
              defect_description: L.querySelector(".ck-defect").value || null
            });
          });
          try {
            await ce(`/api/inspections/bookings/${y.id}/checklist`, { method: "PUT", body: { items: S } }), J("Checklist saved! (Untested items remain strictly marked not passed.)", "success"), await m(y.id), f(!0);
          } catch (L) {
            J(L.message, "error");
          }
        });
      }), g.querySelector("#evidence-form").addEventListener("submit", async ($) => {
        $.preventDefault(), await ot($.target, async () => {
          const S = g.querySelector("#ev-file").files[0], L = g.querySelector("#ev-caption").value;
          try {
            const R = await ys(S, "inspection_evidence", "inspection_booking", y.id);
            await ce(`/api/inspections/bookings/${y.id}/evidence`, {
              method: "POST",
              body: { file_id: R.file.id, caption: L }
            }), J("Evidence photo uploaded!", "success"), await m(y.id);
          } catch (R) {
            J(R.message, "error");
          }
        });
      }), g.querySelector("#submit-report-form").addEventListener("submit", async ($) => {
        $.preventDefault(), await ot($.target, async () => {
          const S = new FormData($.target);
          try {
            await ce(`/api/inspections/bookings/${y.id}/report`, {
              method: "POST",
              body: {
                recommendation: S.get("recommendation"),
                recommendation_reasons: S.get("recommendation_reasons"),
                repair_assumptions: S.get("repair_assumptions")
              }
            }), J("Report submitted for admin approval!", "success"), await m(y.id), f(!0);
          } catch (L) {
            J(L.message, "error");
          }
        });
      }));
    } catch (v) {
      if (b !== a) return;
      g.classList.remove("is-loading"), delete g.dataset.loaded, g.innerHTML = `<div class="alert alert-danger">${x(v.message)}</div>`;
    }
  };
  e.querySelectorAll(".scope-tab").forEach((p) => {
    p.addEventListener("click", () => {
      o = p.dataset.scope, i = null, f();
    });
  }), await f();
}
const gx = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none"
}, Nt = Z.forwardRef(({ color: e = "currentColor", size: n = 24, strokeWidth: i, absoluteStrokeWidth: a = !1, className: l = "", altIcon: o, showAlt: d = !1, icon: f, primaryColor: m, secondaryColor: p, disableSecondaryOpacity: g = !1, ...b }, v) => {
  const y = i !== void 0 ? a ? Number(i) * 24 / Number(n) : i : void 0, E = y !== void 0 ? {
    strokeWidth: y,
    stroke: "currentColor"
  } : {}, P = {
    ref: v,
    ...gx,
    width: n,
    height: n,
    color: m || e,
    className: l,
    ...E,
    ...b
  }, j = [...d && o ? o : f].sort(([, k], [, $]) => {
    const S = k.opacity !== void 0;
    return $.opacity !== void 0 ? 1 : S ? -1 : 0;
  }).map(([k, $]) => {
    const S = $.opacity !== void 0, L = S && !g ? $.opacity : void 0, R = p ? {
      ...$.stroke !== void 0 ? {
        stroke: S ? p : m || e
      } : {
        fill: S ? p : m || e
      }
    } : {};
    return Z.createElement(k, {
      ...$,
      ...E,
      ...R,
      opacity: L,
      key: $.key
    });
  });
  return Z.createElement("svg", P, j);
});
Nt.displayName = "HugeiconsIcon";
const vx = [
  ["path", { d: "M11 6H15.5C17.9853 6 20 8.01472 20 10.5C20 12.9853 17.9853 15 15.5 15H4", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M6.99998 12C6.99998 12 4.00001 14.2095 4 15C3.99999 15.7906 7 18 7 18", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], yx = [
  ["path", { d: "M9.5 8V14.5C9.5 15.8807 10.6193 17 12 17C13.3807 17 14.5 15.8807 14.5 14.5V6.5C14.5 4.01472 12.4853 2 10 2C7.51472 2 5.5 4.01472 5.5 6.5V15.5C5.5 19.0899 8.41015 22 12 22C15.5899 22 18.5 19.0899 18.5 15.5V6", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], mh = [
  ["path", { d: "M18.9991 19L5 5.00098", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M19 5L5.00092 18.999", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], bx = [
  ["path", { d: "M18.9905 19H19M18.9905 19C18.3678 19.6175 17.2393 19.4637 16.4479 19.4637C15.4765 19.4637 15.0087 19.6537 14.3154 20.347C13.7251 20.9374 12.9337 22 12 22C11.0663 22 10.2749 20.9374 9.68457 20.347C8.99128 19.6537 8.52349 19.4637 7.55206 19.4637C6.76068 19.4637 5.63218 19.6175 5.00949 19C4.38181 18.3776 4.53628 17.2444 4.53628 16.4479C4.53628 15.4414 4.31616 14.9786 3.59938 14.2618C2.53314 13.1956 2.00002 12.6624 2 12C2.00001 11.3375 2.53312 10.8044 3.59935 9.73817C4.2392 9.09832 4.53628 8.46428 4.53628 7.55206C4.53628 6.76065 4.38249 5.63214 5 5.00944C5.62243 4.38178 6.7556 4.53626 7.55208 4.53626C8.46427 4.53626 9.09832 4.2392 9.73815 3.59937C10.8044 2.53312 11.3375 2 12 2C12.6625 2 13.1956 2.53312 14.2618 3.59937C14.9015 4.23907 15.5355 4.53626 16.4479 4.53626C17.2393 4.53626 18.3679 4.38247 18.9906 5C19.6182 5.62243 19.4637 6.75559 19.4637 7.55206C19.4637 8.55858 19.6839 9.02137 20.4006 9.73817C21.4669 10.8044 22 11.3375 22 12C22 12.6624 21.4669 13.1956 20.4006 14.2618C19.6838 14.9786 19.4637 15.4414 19.4637 16.4479C19.4637 17.2444 19.6182 18.3776 18.9905 19Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M9 12.8929C9 12.8929 10.2 13.5447 10.8 14.5C10.8 14.5 12.6 10.75 15 9.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], xx = [
  ["path", { d: "M13.5 13L17 9M14 15C14 16.1046 13.1046 17 12 17C10.8954 17 10 16.1046 10 15C10 13.8954 10.8954 13 12 13C13.1046 13 14 13.8954 14 15Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M6 12C6 8.68629 8.68629 6 12 6C13.0929 6 14.1175 6.29218 15 6.80269", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M2.50006 12.0001C2.50006 7.52172 2.50006 5.28255 3.8913 3.8913C5.28255 2.50006 7.52172 2.50006 12.0001 2.50006C16.4784 2.50006 18.7176 2.50006 20.1088 3.8913C21.5001 5.28255 21.5001 7.52172 21.5001 12.0001C21.5001 16.4784 21.5001 18.7176 20.1088 20.1088C18.7176 21.5001 16.4784 21.5001 12.0001 21.5001C7.52172 21.5001 5.28255 21.5001 3.8913 20.1088C2.50006 18.7176 2.50006 16.4784 2.50006 12.0001Z", stroke: "currentColor", strokeWidth: "1.5", key: "2" }]
], kx = [
  ["circle", { cx: "15", cy: "12", r: "3", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M9 21C10.6569 21 12 19.6569 12 18V15H9C7.34315 15 6 16.3431 6 18C6 19.6569 7.34315 21 9 21Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 9V15H9C7.34315 15 6 13.6569 6 12C6 10.3431 7.34315 9 9 9H12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M12 3V9H9C7.34315 9 6 7.65685 6 6C6 4.34315 7.34315 3 9 3H12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M12 3V9H15C16.6569 9 18 7.65685 18 6C18 4.34315 16.6569 3 15 3H12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }]
], wx = [
  ["path", { d: "M9.72727 2C6.46607 2 4.83546 2 3.70307 2.79784C3.37862 3.02643 3.09058 3.29752 2.8477 3.60289C2 4.66867 2 6.20336 2 9.27273V11.8182C2 14.7814 2 16.2629 2.46894 17.4462C3.22281 19.3486 4.81714 20.8491 6.83836 21.5586C8.09563 22 9.66981 22 12.8182 22C14.6173 22 15.5168 22 16.2352 21.7478C17.3902 21.3424 18.3012 20.4849 18.732 19.3979C19 18.7217 19 17.8751 19 16.1818V15.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M15 7.5C15 7.5 15.5 7.5 16 8.5C16 8.5 17.5882 6 19 5.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M22 7C22 9.76142 19.7614 12 17 12C14.2386 12 12 9.76142 12 7C12 4.23858 14.2386 2 17 2C19.7614 2 22 4.23858 22 7Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M2 12C2 13.8409 3.49238 15.3333 5.33333 15.3333C5.99912 15.3333 6.78404 15.2167 7.43137 15.3901C8.00652 15.5442 8.45576 15.9935 8.60988 16.5686C8.78333 17.216 8.66667 18.0009 8.66667 18.6667C8.66667 20.5076 10.1591 22 12 22", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], _x = [
  ["path", { d: "M7.42857 3.36201C11.3996 0.664089 17.136 2.12432 19.2301 6.41803M10.8571 21.9236C15.5839 22.5822 20 18.8952 20 14.2103V10.3333M7.42857 20.6058C5.35602 19.1977 4 16.8583 4 14.2103V9.75757C4 8.57285 4.27144 7.44988 4.75704 6.44444", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M16 13.8C16 16.1196 14.2091 18 12 18C9.79086 18 8 16.1196 8 13.8V10.2C8 9.55584 8.13811 8.94555 8.38493 8.4M12 6C14.2091 6 16 7.8804 16 10.2", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 10.5L12 13.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], Sx = [
  ["path", { d: "M7 19H13C15.8284 19 17.2426 19 18.1213 18.1213C19 17.2426 19 15.8284 19 13V10M19 10C19.7002 10 21.0085 11.9943 21.5 12.5M19 10C18.2998 10 16.9915 11.9943 16.5 12.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M5 7L5 17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["circle", { cx: "5", cy: "5", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "2" }],
  ["circle", { cx: "19", cy: "5", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "3" }],
  ["circle", { cx: "5", cy: "19", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "4" }]
], $x = [
  ["path", { d: "M10 20.5675C6.57143 21.7248 3.71429 20.5675 2 17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M10 22V18.7579C10 18.1596 10.1839 17.6396 10.4804 17.1699C10.6838 16.8476 10.5445 16.3904 10.1771 16.2894C7.13394 15.4528 5 14.1077 5 9.64606C5 8.48611 5.38005 7.39556 6.04811 6.4464C6.21437 6.21018 6.29749 6.09208 6.31748 5.9851C6.33746 5.87813 6.30272 5.73852 6.23322 5.45932C5.95038 4.32292 5.96871 3.11619 6.39322 2.02823C6.39322 2.02823 7.27042 1.74242 9.26698 2.98969C9.72282 3.27447 9.95075 3.41686 10.1515 3.44871C10.3522 3.48056 10.6206 3.41384 11.1573 3.28041C11.8913 3.09795 12.6476 3 13.5 3C14.3524 3 15.1087 3.09795 15.8427 3.28041C16.3794 3.41384 16.6478 3.48056 16.8485 3.44871C17.0493 3.41686 17.2772 3.27447 17.733 2.98969C19.7296 1.74242 20.6068 2.02823 20.6068 2.02823C21.0313 3.11619 21.0496 4.32292 20.7668 5.45932C20.6973 5.73852 20.6625 5.87813 20.6825 5.9851C20.7025 6.09207 20.7856 6.21019 20.9519 6.4464C21.6199 7.39556 22 8.48611 22 9.64606C22 14.1077 19.8661 15.4528 16.8229 16.2894C16.4555 16.3904 16.3162 16.8476 16.5196 17.1699C16.8161 17.6396 17 18.1596 17 18.7579V22", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Cx = [
  ["path", { d: "M15.5 14.5C18.8137 14.5 21.5 11.8137 21.5 8.5C21.5 5.18629 18.8137 2.5 15.5 2.5C12.1863 2.5 9.5 5.18629 9.5 8.5C9.5 9.38041 9.68962 10.2165 10.0303 10.9697L2.5 18.5V21.5H5.5V19.5H7.5V17.5H9.5L13.0303 13.9697C13.7835 14.3104 14.6196 14.5 15.5 14.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M17.5 6.5L16.5 7.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Ex = [
  ["path", { d: "M2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M8.42857 10L13.5196 16.3964C13.716 16.6432 13.9002 16.8767 14.2159 16.9639C14.3466 17 14.4882 17 14.7714 17C15.0515 17 15.1915 17 15.2984 16.9455C15.5894 16.7973 15.5714 16.4841 15.5714 16.2V13.4286M8.42857 10V7M8.42857 10V17M8.42857 7H9.53035C10.0067 7 10.2448 7 10.4514 7.10018C10.6581 7.20035 10.8056 7.38733 11.1006 7.76128L15.5714 13.4286M8.42857 7H7M8.42857 17H7M8.42857 17H10M15.5714 7V13.4286M15.5714 7H14M15.5714 7H17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Mx = [
  ["path", { d: "M21.0477 3.05293C18.8697 0.707363 2.48648 6.4532 2.50001 8.551C2.51535 10.9299 8.89809 11.6617 10.6672 12.1581C11.7311 12.4565 12.016 12.7625 12.2613 13.8781C13.3723 18.9305 13.9301 21.4435 15.2014 21.4996C17.2278 21.5892 23.1733 5.342 21.0477 3.05293Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M11.4999 12.5L14.9999 9", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Px = [
  ["path", { d: "M15.5 12C15.5 13.933 13.933 15.5 12 15.5C10.067 15.5 8.5 13.933 8.5 12C8.5 10.067 10.067 8.5 12 8.5C13.933 8.5 15.5 10.067 15.5 12Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M21.011 14.0965C21.5329 13.9558 21.7939 13.8854 21.8969 13.7508C22 13.6163 22 13.3998 22 12.9669V11.0332C22 10.6003 22 10.3838 21.8969 10.2493C21.7938 10.1147 21.5329 10.0443 21.011 9.90358C19.0606 9.37759 17.8399 7.33851 18.3433 5.40087C18.4817 4.86799 18.5509 4.60156 18.4848 4.44529C18.4187 4.28902 18.2291 4.18134 17.8497 3.96596L16.125 2.98673C15.7528 2.77539 15.5667 2.66972 15.3997 2.69222C15.2326 2.71472 15.0442 2.90273 14.6672 3.27873C13.208 4.73448 10.7936 4.73442 9.33434 3.27864C8.95743 2.90263 8.76898 2.71463 8.60193 2.69212C8.43489 2.66962 8.24877 2.77529 7.87653 2.98663L6.15184 3.96587C5.77253 4.18123 5.58287 4.28891 5.51678 4.44515C5.45068 4.6014 5.51987 4.86787 5.65825 5.4008C6.16137 7.3385 4.93972 9.37763 2.98902 9.9036C2.46712 10.0443 2.20617 10.1147 2.10308 10.2492C2 10.3838 2 10.6003 2 11.0332V12.9669C2 13.3998 2 13.6163 2.10308 13.7508C2.20615 13.8854 2.46711 13.9558 2.98902 14.0965C4.9394 14.6225 6.16008 16.6616 5.65672 18.5992C5.51829 19.1321 5.44907 19.3985 5.51516 19.5548C5.58126 19.7111 5.77092 19.8188 6.15025 20.0341L7.87495 21.0134C8.24721 21.2247 8.43334 21.3304 8.6004 21.3079C8.76746 21.2854 8.95588 21.0973 9.33271 20.7213C10.7927 19.2644 13.2088 19.2643 14.6689 20.7212C15.0457 21.0973 15.2341 21.2853 15.4012 21.3078C15.5682 21.3303 15.7544 21.2246 16.1266 21.0133L17.8513 20.034C18.2307 19.8187 18.4204 19.711 18.4864 19.5547C18.5525 19.3984 18.4833 19.132 18.3448 18.5991C17.8412 16.6616 19.0609 14.6226 21.011 14.0965Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }]
], Lx = [
  ["path", { d: "M18.7088 3.49534C16.8165 2.55382 14.5009 2 12 2C9.4991 2 7.1835 2.55382 5.29116 3.49534C4.36318 3.95706 3.89919 4.18792 3.4496 4.91378C3 5.63965 3 6.34248 3 7.74814V11.2371C3 16.9205 7.54236 20.0804 10.173 21.4338C10.9067 21.8113 11.2735 22 12 22C12.7265 22 13.0933 21.8113 13.8269 21.4338C16.4576 20.0804 21 16.9205 21 11.2371L21 7.74814C21 6.34249 21 5.63966 20.5504 4.91378C20.1008 4.18791 19.6368 3.95706 18.7088 3.49534Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], Tx = [
  ["path", { d: "M13 9.25V3.75C13 2.7835 13.7835 2 14.75 2C15.7165 2 16.5 2.7835 16.5 3.75V9.25C16.5 10.2165 15.7165 11 14.75 11C13.7835 11 13 10.2165 13 9.25Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7.5 20.25V14.75C7.5 13.7835 8.2835 13 9.25 13C10.2165 13 11 13.7835 11 14.75V20.25C11 21.2165 10.2165 22 9.25 22C8.2835 22 7.5 21.2165 7.5 20.25Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M14.75 13L20.25 13C21.2165 13 22 13.7835 22 14.75C22 15.7165 21.2165 16.5 20.25 16.5L14.75 16.5C13.7835 16.5 13 15.7165 13 14.75C13 13.7835 13.7835 13 14.75 13Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M3.75 7.5L9.25 7.5C10.2165 7.5 11 8.2835 11 9.25C11 10.2165 10.2165 11 9.25 11L3.75 11C2.7835 11 2 10.2165 2 9.25C2 8.2835 2.7835 7.5 3.75 7.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M7 3.75C7 4.7165 7.7835 5.5 8.75 5.5H10.5V3.75C10.5 2.7835 9.7165 2 8.75 2C7.7835 2 7 2.7835 7 3.75Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M17 20.25C17 19.2835 16.2165 18.5 15.25 18.5H13.5V20.25C13.5 21.2165 14.2835 22 15.25 22C16.2165 22 17 21.2165 17 20.25Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }],
  ["path", { d: "M20.25 7C19.2835 7 18.5 7.7835 18.5 8.75L18.5 10.5H20.25C21.2165 10.5 22 9.7165 22 8.75C22 7.7835 21.2165 7 20.25 7Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "6" }],
  ["path", { d: "M3.75 17C4.7165 17 5.5 16.2165 5.5 15.25V13.5L3.75 13.5C2.7835 13.5 2 14.2835 2 15.25C2 16.2165 2.7835 17 3.75 17Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "7" }]
], Pv = [
  ["path", { d: "M15 2L15.5387 4.39157C15.9957 6.42015 17.5798 8.00431 19.6084 8.46127L22 9L19.6084 9.53873C17.5798 9.99569 15.9957 11.5798 15.5387 13.6084L15 16L14.4613 13.6084C14.0043 11.5798 12.4202 9.99569 10.3916 9.53873L8 9L10.3916 8.46127C12.4201 8.00431 14.0043 6.42015 14.4613 4.39158L15 2Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7 12L7.38481 13.7083C7.71121 15.1572 8.84275 16.2888 10.2917 16.6152L12 17L10.2917 17.3848C8.84275 17.7112 7.71121 18.8427 7.38481 20.2917L7 22L6.61519 20.2917C6.28879 18.8427 5.15725 17.7112 3.70827 17.3848L2 17L3.70827 16.6152C5.15725 16.2888 6.28879 15.1573 6.61519 13.7083L7 12Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Lv = [
  ["path", { d: "M5 14L8.5 17.5L19 6.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], Ax = [
  ["path", { d: "M3.74416 16.1113L8.66248 12.5982C9.18807 12.2228 9.5 11.6167 9.5 10.9708V7.5C9.5 4.73858 11.7386 2.5 14.5 2.5H18L14.9811 6.81268C14.7029 7.2102 14.7501 7.75013 15.0932 8.09325L15.9068 8.90675C16.2499 9.24987 16.7898 9.29714 17.1873 9.01888L21.5 6V9.5C21.5 12.2614 19.2614 14.5 16.5 14.5H13.0292C12.3833 14.5 11.7772 14.8119 11.4018 15.3375L7.88869 20.2558C7.33099 21.0366 6.43055 21.5 5.47105 21.5C3.83018 21.5 2.5 20.1698 2.5 18.529C2.5 17.5695 2.96338 16.669 3.74416 16.1113Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], Gd = typeof window > "u" ? Z.useEffect : Z.useLayoutEffect, Rx = {
  dark: {
    "--mb-surface": "linear-gradient(180deg, #1f2228 0%, #15171c 100%)",
    "--mb-edge": "rgba(255, 255, 255, 0.09)",
    "--mb-highlight": "rgba(255, 255, 255, 0.06)",
    "--mb-shadow": "0 24px 48px -28px rgba(0, 0, 0, 0.85), 0 8px 18px -12px rgba(0, 0, 0, 0.6)",
    "--mb-tile": "linear-gradient(180deg, #323640 0%, #242730 100%)",
    "--mb-tile-edge": "rgba(255, 255, 255, 0.08)",
    "--mb-tile-highlight": "rgba(255, 255, 255, 0.12)",
    "--mb-tile-shadow": "0 4px 10px -4px rgba(0, 0, 0, 0.7)",
    "--mb-well": "rgba(255, 255, 255, 0.03)",
    "--mb-well-edge": "rgba(255, 255, 255, 0.07)",
    "--mb-ink": "#f4f4f5",
    "--mb-muted": "rgba(235, 237, 242, 0.66)",
    "--mb-faint": "rgba(235, 237, 242, 0.34)",
    "--mb-line": "rgba(235, 237, 242, 0.1)",
    "--mb-secondary": "#a1a1aa",
    "--mb-secondary-ink": "#121016",
    "--mb-cursor-stroke": "rgba(18, 16, 22, 0.9)",
    "--mb-ring": "rgba(18, 16, 22, 0.85)",
    "--mb-focus": "rgba(255, 90, 0, 0.6)",
    "--mb-glow-alpha": 0.85,
    "--mb-spot-alpha": 0.09
  },
  light: {
    "--mb-surface": "linear-gradient(180deg, #ffffff 0%, #f7f7f9 100%)",
    "--mb-edge": "rgba(24, 24, 27, 0.08)",
    "--mb-highlight": "rgba(255, 255, 255, 1)",
    "--mb-shadow": "0 24px 48px -30px rgba(24, 24, 27, 0.28), 0 8px 18px -14px rgba(24, 24, 27, 0.16)",
    "--mb-tile": "linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)",
    "--mb-tile-edge": "rgba(24, 24, 27, 0.08)",
    "--mb-tile-highlight": "rgba(255, 255, 255, 1)",
    "--mb-tile-shadow": "0 4px 10px -5px rgba(24, 24, 27, 0.22)",
    "--mb-well": "rgba(24, 24, 27, 0.025)",
    "--mb-well-edge": "rgba(24, 24, 27, 0.06)",
    "--mb-ink": "#18181b",
    "--mb-muted": "rgba(24, 24, 27, 0.6)",
    "--mb-faint": "rgba(24, 24, 27, 0.3)",
    "--mb-line": "rgba(24, 24, 27, 0.08)",
    "--mb-secondary": "#71717a",
    "--mb-secondary-ink": "#ffffff",
    "--mb-cursor-stroke": "#ffffff",
    "--mb-ring": "#ffffff",
    "--mb-focus": "rgba(24, 24, 27, 0.4)",
    "--mb-glow-alpha": 0.5,
    "--mb-spot-alpha": 0.035
  }
}, hh = { dark: [255, 90, 0], light: [24, 24, 27] }, Nx = 150, jx = 200, gh = 80, vh = 5, yh = 5, Ix = [
  { title: "Analytics", description: "Track user behavior", visual: "analytics" },
  { title: "Dashboard", description: "Centralized data view", visual: "dashboard" },
  {
    title: "Collaboration",
    description: "Work together seamlessly",
    visual: "collaboration",
    colSpan: 2,
    rowSpan: 2
  },
  { title: "Automation", description: "Streamline workflows", visual: "automation", colSpan: 2, rowSpan: 2 },
  { title: "Integration", description: "Connect favorite tools", visual: "integration" },
  { title: "Security", description: "Enterprise-grade protection", visual: "security" }
], Hs = (e, n, i) => Math.min(i, Math.max(n, e)), Vt = (e) => e, bh = (e) => {
  if (!e) return null;
  const n = String(e).trim(), i = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(n);
  if (i) {
    const l = i[1].length === 3 ? i[1].replace(/./g, (o) => o + o) : i[1];
    return [0, 2, 4].map((o) => parseInt(l.slice(o, o + 2), 16));
  }
  const a = n.match(/[\d.]+/g);
  return a && a.length >= 3 && /^(rgba?\(|[\d.\s,]+$)/i.test(n) ? a.slice(0, 3).map((l) => Hs(Math.round(parseFloat(l)), 0, 255)) : null;
}, Dx = (e) => {
  const [n, i, a] = e.map((l) => l / 255);
  return 0.2126 * n + 0.7152 * i + 0.0722 * a > 0.55 ? "#121016" : "#ffffff";
}, ts = [3.1, 3.8, 3.5, 4.9, 4.4, 5.8, 5.3, 6.9, 6.5, 8.2, 9.4, 12.4], Ox = (e, n, i) => {
  const o = Math.min(...e) * 0.7, d = Math.max(...e), f = e.map((E, P) => [
    P / (e.length - 1) * n,
    6 + (1 - (E - o) / (d - o)) * (i - 6 - 2)
  ]), m = f.length, p = [];
  for (let E = 0; E < m - 1; E++)
    p.push((f[E + 1][1] - f[E][1]) / (f[E + 1][0] - f[E][0]));
  const g = f.map((E, P) => P === 0 ? p[0] : P === m - 1 ? p[m - 2] : p[P - 1] * p[P] > 0 ? (p[P - 1] + p[P]) / 2 : 0);
  for (let E = 0; E < m - 1; E++) {
    if (p[E] === 0) {
      g[E] = 0, g[E + 1] = 0;
      continue;
    }
    const P = g[E] / p[E], M = g[E + 1] / p[E], j = P * P + M * M;
    if (j > 9) {
      const k = 3 / Math.sqrt(j);
      g[E] = k * P * p[E], g[E + 1] = k * M * p[E];
    }
  }
  let b = `M${f[0][0].toFixed(2)},${f[0][1].toFixed(2)}`;
  const v = [];
  for (let E = 0; E < m - 1; E++) {
    const [P, M] = f[E], [j, k] = f[E + 1], $ = (j - P) / 3, S = [P + $, M + g[E] * $], L = [j - $, k - g[E + 1] * $];
    b += ` C${S[0].toFixed(2)},${S[1].toFixed(2)} ${L[0].toFixed(2)},${L[1].toFixed(2)} ${j.toFixed(2)},${k.toFixed(2)}`;
    for (let R = 0; R < 12; R++) {
      const C = R / 12, N = 1 - C;
      v.push([
        N * N * N * P + 3 * N * N * C * S[0] + 3 * N * C * C * L[0] + C * C * C * j,
        N * N * N * M + 3 * N * N * C * S[1] + 3 * N * C * C * L[1] + C * C * C * k
      ]);
    }
  }
  v.push(f[m - 1]);
  const y = `${b} L${n.toFixed(2)},${i.toFixed(2)} L0,${i.toFixed(2)} Z`;
  return { line: b, area: y, samples: v };
}, Vx = (e, n) => {
  let i = 1;
  for (; i < e.length - 1 && e[i][0] < n; ) i++;
  const [a, l] = e[i - 1], [o, d] = e[i], f = o === a ? 0 : Hs((n - a) / (o - a), 0, 1);
  return l + (d - l) * f;
}, Bx = () => {
  const e = Z.useRef(null), n = Z.useRef(null), i = Z.useRef(null), a = Z.useRef(null), l = Z.useRef(null), o = Z.useRef(null), [d, f] = Z.useState(null);
  Gd(() => {
    const b = n.current;
    if (!b) return;
    const v = () => {
      const E = { width: b.clientWidth, height: b.clientHeight };
      f(
        (P) => P && P.width === E.width && P.height === E.height ? P : E
      );
    };
    v();
    const y = new ResizeObserver(v);
    return y.observe(b), () => y.disconnect();
  }, []);
  const m = Z.useMemo(
    () => d && d.width > 4 && d.height > 4 ? Ox(ts, d.width, d.height) : null,
    [d]
  ), p = (b) => {
    const v = n.current, y = e.current, E = i.current, P = a.current, M = l.current, j = o.current;
    if (!m || !v || !y || !E || !P || !M || !j) return;
    const k = v.getBoundingClientRect(), $ = Hs(b.clientX - k.left, 0, k.width), S = Vx(m.samples, $), L = $ / Math.max(1, k.width) * (ts.length - 1), R = Math.floor(L), C = Math.min(ts.length - 1, R + 1), N = ts[R] + (ts[C] - ts[R]) * (L - R);
    y.dataset.scrub = "", E.style.transform = `translateX(${$.toFixed(1)}px)`, P.style.transform = `translateY(${S.toFixed(1)}px)`, M.textContent = `${N.toFixed(1)}k`, j.textContent = `Mo ${Math.round(L) + 1}`;
  }, g = () => {
    e.current && delete e.current.dataset.scrub, l.current && (l.current.textContent = `${ts[ts.length - 1].toFixed(1)}k`), o.current && (o.current.textContent = "Verified");
  };
  return /* @__PURE__ */ w.jsxs(
    "div",
    {
      ref: e,
      className: "magic-bento__chart",
      onPointerMove: p,
      onPointerDown: p,
      onPointerLeave: g,
      children: [
        /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__figure", children: [
          /* @__PURE__ */ w.jsxs("span", { ref: l, className: "magic-bento__figure-value", children: [
            ts[ts.length - 1].toFixed(1),
            "k"
          ] }),
          /* @__PURE__ */ w.jsx("span", { ref: o, className: "magic-bento__figure-note", children: "Verified" })
        ] }),
        /* @__PURE__ */ w.jsxs("div", { ref: n, className: "magic-bento__plot", children: [
          m && d && /* @__PURE__ */ w.jsxs("svg", { viewBox: `0 0 ${d.width} ${d.height}`, "aria-hidden": "true", children: [
            /* @__PURE__ */ w.jsx("path", { className: "magic-bento__chart-area", d: m.area }),
            /* @__PURE__ */ w.jsx("path", { className: "magic-bento__chart-line", d: m.line, pathLength: "1" })
          ] }),
          /* @__PURE__ */ w.jsx("span", { ref: i, className: "magic-bento__scrub", children: /* @__PURE__ */ w.jsx("span", { ref: a, className: "magic-bento__scrub-dot" }) })
        ] })
      ]
    }
  );
}, xh = [42, 58, 49, 71, 63, 88, 76], Fx = () => /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__bars", children: [
  /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__figure", children: [
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__figure-value", children: "12-Point" }),
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__figure-note", children: "PPI Matrix" })
  ] }),
  /* @__PURE__ */ w.jsx("div", { className: "magic-bento__bars-plot", children: xh.map((e, n) => /* @__PURE__ */ w.jsx(
    "span",
    {
      className: "magic-bento__bar",
      "data-peak": e === Math.max(...xh) ? "" : void 0,
      style: Vt({ "--h": e / 100, "--i": n })
    },
    n
  )) })
] }), kh = /* @__PURE__ */ w.jsx("svg", { width: "16", height: "18", viewBox: "0 0 16 18", "aria-hidden": "true", children: /* @__PURE__ */ w.jsx(
  "path",
  {
    d: "M2.2 1.6 13.4 9.9c.5.4.3 1.2-.4 1.3l-4.6.6-2.2 4.2c-.3.6-1.2.5-1.4-.1L1.2 2.4c-.2-.6.5-1.1 1-.8Z",
    strokeWidth: "1.2",
    strokeLinejoin: "round"
  }
) }), qx = () => /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__collab magic-bento__well", children: [
  /* @__PURE__ */ w.jsx("span", { className: "magic-bento__doc-title", children: "Inspection Dossier" }),
  /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__lines", children: [
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__line", style: Vt({ "--w": "92%" }) }),
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__line", style: Vt({ "--w": "78%" }) }),
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__line", style: Vt({ "--w": "86%" }) }),
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__line", style: Vt({ "--w": "44%" }) }),
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__line magic-bento__line--gap", style: Vt({ "--w": "88%" }) }),
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__line", style: Vt({ "--w": "70%" }), children: /* @__PURE__ */ w.jsx("span", { className: "magic-bento__selection", style: Vt({ "--from": "18%", "--span": "58%" }), children: /* @__PURE__ */ w.jsx("span", { className: "magic-bento__caret" }) }) }),
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__line", style: Vt({ "--w": "82%" }) })
  ] }),
  /* @__PURE__ */ w.jsxs(
    "span",
    {
      className: "magic-bento__cursor magic-bento__cursor--primary",
      style: Vt({ "--x": "58%", "--y": "52%", "--i": 0, "--path": "magic-bento-path-a" }),
      children: [
        kh,
        /* @__PURE__ */ w.jsx("span", { className: "magic-bento__cursor-name", children: "Inspector" })
      ]
    }
  ),
  /* @__PURE__ */ w.jsxs(
    "span",
    {
      className: "magic-bento__cursor magic-bento__cursor--secondary",
      style: Vt({ "--x": "30%", "--y": "24%", "--i": 1, "--path": "magic-bento-path-b" }),
      children: [
        kh,
        /* @__PURE__ */ w.jsx("span", { className: "magic-bento__cursor-name", children: "Admin" })
      ]
    }
  )
] }), wh = [
  { label: "Engine & Idle", time: "OK" },
  { label: "Brakes & Forks", time: "OK" },
  { label: "Docs & Chassis", time: "OK" },
  { label: "Report Signoff", time: "LIVE" }
], zx = () => /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__flow", style: Vt({ "--n": wh.length }), children: [
  /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__flow-trigger magic-bento__tile", children: [
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__flow-glyph", children: /* @__PURE__ */ w.jsx(Nt, { icon: Sx, size: 15, strokeWidth: 1.8 }) }),
    /* @__PURE__ */ w.jsxs("span", { className: "magic-bento__flow-copy", children: [
      /* @__PURE__ */ w.jsx("span", { className: "magic-bento__flow-name", children: "PPI Verification Pipeline" }),
      /* @__PURE__ */ w.jsx("span", { className: "magic-bento__flow-meta magic-bento__flow-hash", children: "12-section audit" })
    ] })
  ] }),
  /* @__PURE__ */ w.jsxs("ol", { className: "magic-bento__steps magic-bento__well", children: [
    /* @__PURE__ */ w.jsx("span", { className: "magic-bento__rail", "aria-hidden": "true", children: /* @__PURE__ */ w.jsx("span", { className: "magic-bento__rail-fill" }) }),
    wh.map((e, n) => /* @__PURE__ */ w.jsxs("li", { className: "magic-bento__step", style: Vt({ "--i": n }), children: [
      /* @__PURE__ */ w.jsxs("span", { className: "magic-bento__status", children: [
        /* @__PURE__ */ w.jsx("span", { className: "magic-bento__pending" }),
        /* @__PURE__ */ w.jsx("span", { className: "magic-bento__spinner" }),
        /* @__PURE__ */ w.jsx("span", { className: "magic-bento__done", children: /* @__PURE__ */ w.jsx(Nt, { icon: Lv, size: 11, strokeWidth: 2.6 }) })
      ] }),
      e.label,
      /* @__PURE__ */ w.jsx("span", { className: "magic-bento__step-time", children: e.time })
    ] }, e.label))
  ] })
] }), bd = [
  { icon: Tx, x: "17%", y: "24%" },
  { icon: $x, x: "83%", y: "24%" },
  { icon: kx, x: "17%", y: "78%" },
  { icon: Ex, x: "83%", y: "78%" }
], Hx = () => /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__hub", children: [
  /* @__PURE__ */ w.jsx("svg", { className: "magic-bento__hub-links", viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", children: bd.map((e) => /* @__PURE__ */ w.jsx("line", { x1: parseFloat(e.x), y1: parseFloat(e.y), x2: "50", y2: "51", pathLength: "1" }, e.x + e.y)) }),
  bd.map((e, n) => /* @__PURE__ */ w.jsx(
    "span",
    {
      className: "magic-bento__packet",
      style: Vt({ "--x": e.x, "--y": e.y, "--i": n })
    },
    `packet-${n}`
  )),
  bd.map((e, n) => /* @__PURE__ */ w.jsx(
    "span",
    {
      className: "magic-bento__hub-node magic-bento__tile",
      style: Vt({ "--x": e.x, "--y": e.y, "--s": "26px", "--i": n + 1 }),
      children: /* @__PURE__ */ w.jsx(Nt, { icon: e.icon, size: 14, strokeWidth: 1.8 })
    },
    e.x + e.y
  )),
  /* @__PURE__ */ w.jsx(
    "span",
    {
      className: "magic-bento__hub-node magic-bento__tile",
      style: Vt({ "--x": "50%", "--y": "51%", "--s": "34px", "--i": 0 }),
      children: /* @__PURE__ */ w.jsx(Nt, { icon: Pv, size: 17, strokeWidth: 1.8 })
    }
  )
] }), Ux = [
  { icon: Cx, label: "ID Check" },
  { icon: _x, label: "RC Docs" }
], Wx = () => /* @__PURE__ */ w.jsx("div", { className: "magic-bento__shield", children: Ux.map((e, n) => /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__setting magic-bento__tile", children: [
  /* @__PURE__ */ w.jsx(Nt, { icon: e.icon, size: 14, strokeWidth: 1.8 }),
  /* @__PURE__ */ w.jsx("span", { className: "magic-bento__setting-label", children: e.label }),
  /* @__PURE__ */ w.jsx("span", { className: "magic-bento__switch", style: Vt({ "--i": n }) })
] }, e.label)) }), Gx = {
  analytics: Bx,
  dashboard: Fx,
  collaboration: qx,
  automation: zx,
  integration: Hx,
  security: Wx
}, _h = /* @__PURE__ */ new Set([
  "magic-bento-draw",
  "magic-bento-fade",
  "magic-bento-grow",
  "magic-bento-pop",
  "magic-bento-select",
  "magic-bento-wait",
  "magic-bento-run",
  "magic-bento-check",
  "magic-bento-rail",
  "magic-bento-switch-track",
  "magic-bento-switch-knob"
]), Kx = /* @__PURE__ */ new Set([
  "magic-bento-wait",
  "magic-bento-run",
  "magic-bento-check",
  "magic-bento-rail",
  "magic-bento-fade"
]), Sh = (e) => {
  var i, a;
  const n = (a = (i = e.effect) == null ? void 0 : i.getTiming) == null ? void 0 : a.call(i);
  return n ? n.iterations !== 1 / 0 : !1;
}, $h = (e) => e.animationName || "", Yx = ({
  items: e = Ix,
  columns: n = 4,
  rowHeight: i = 200,
  gap: a = 12,
  radius: l = 20,
  theme: o = "dark",
  glowColor: d = "255, 90, 0",
  textAutoHide: f = !0,
  enableBorderGlow: m = !0,
  enableSpotlight: p = !0,
  spotlightRadius: g = 300,
  enableStars: b = !1,
  particleCount: v = 24,
  enableTilt: y = !1,
  enableMagnetism: E = !1,
  clickEffect: P = !0,
  intro: M = !0,
  disableAnimations: j = !1,
  onItemClick: k,
  className: $ = "",
  style: S
}) => {
  const L = Z.useRef(null), R = Z.useRef([]), C = Z.useRef([]), N = Z.useRef([]), H = Z.useRef(null), [A, T] = Z.useState(Math.max(1, Math.round(n))), z = o === "light" ? "light" : "dark", F = bh(d) ?? hh[z], ie = {
    items: e,
    columns: Math.max(1, Math.round(n)),
    gap: Math.max(0, a),
    enableBorderGlow: m,
    enableSpotlight: p,
    spotlightRadius: Math.max(40, g),
    enableStars: b,
    particleCount: Hs(Math.round(v), 0, 120),
    enableTilt: y,
    enableMagnetism: E,
    clickEffect: P,
    intro: M,
    disableAnimations: j,
    onItemClick: k,
    glow: F
  }, ge = Z.useRef(ie);
  ge.current = ie, Gd(() => {
    const ee = L.current;
    if (!ee) return;
    const V = window.matchMedia("(prefers-reduced-motion: reduce)").matches, U = !ge.current.disableAnimations && !V, be = U && ge.current.intro;
    U ? ee.dataset.motion = "" : delete ee.dataset.motion, be ? ee.dataset.intro = "" : delete ee.dataset.intro;
    const ae = { x: -1e5, y: -1e5, inside: !1, down: -1 }, se = { x: -1e5, y: -1e5, near: 0, ready: !1 }, D = [], B = { x: 0, y: 0, t: -1, duration: 1.1, reach: 800 };
    let I = [], G = null, oe = !0, ve = 0, ne = 0, me = !0, Se = !be, Ne = 0, we = 0;
    const Ze = [], Fe = (pe) => (D[pe] || (D[pe] = {
      hot: 0,
      rx: 0,
      ry: 0,
      tx: 0,
      ty: 0,
      vrx: 0,
      vry: 0,
      vtx: 0,
      vty: 0,
      press: 1,
      vpress: 0,
      stars: 0,
      particles: null,
      active: !1,
      written: {}
    }), D[pe]), De = (pe, ye, Ie, Ye) => {
      ye.written[Ie] !== Ye && (ye.written[Ie] = Ye, pe.style.setProperty(Ie, Ye));
    }, Ae = () => {
      oe = !1, G = ee.getBoundingClientRect(), I = R.current.map((ye) => ye ? ye.getBoundingClientRect() : null);
      const pe = Math.min(window.devicePixelRatio || 1, 2);
      N.current.forEach((ye, Ie) => {
        const Ye = I[Ie];
        if (!ye || !Ye) return;
        const St = Math.max(1, Math.round(Ye.width * pe)), hn = Math.max(1, Math.round(Ye.height * pe));
        (ye.width !== St || ye.height !== hn) && (ye.width = St, ye.height = hn);
      });
    }, qe = (pe, ye) => {
      const Ie = ge.current.particleCount, Ye = Fe(pe);
      return Ye.particles && Ye.particles.length === Ie || (Ye.particles = Array.from({ length: Ie }, () => ({
        x: Math.random() * ye.width,
        y: Math.random() * ye.height,
        vx: (Math.random() - 0.5) * 6,
        vy: -4 - Math.random() * 10,
        size: 0.6 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        rate: 1.2 + Math.random() * 2.4
      }))), Ye.particles;
    }, We = (pe, ye, Ie, Ye, St, hn, Gn) => {
      const Rn = N.current[pe];
      if (!Rn) return;
      const an = Rn.getContext("2d");
      if (!an) return;
      const ws = Rn.width / Math.max(1, ye.width);
      if (an.setTransform(1, 0, 0, 1, 0, 0), an.clearRect(0, 0, Rn.width, Rn.height), Ie.stars < 4e-3) return;
      const _n = ge.current, at = qe(pe, ye), Wt = _n.spotlightRadius * 0.75, [Bt, Pe, Kn] = _n.glow;
      an.setTransform(ws, 0, 0, ws, 0, 0);
      for (const ct of at) {
        ct.x += ct.vx * hn, ct.y += ct.vy * hn, ct.y < -4 && (ct.y = ye.height + 4, ct.x = Math.random() * ye.width), ct.x < -4 && (ct.x = ye.width + 4), ct.x > ye.width + 4 && (ct.x = -4);
        const Sn = Math.hypot(ct.x - Ye, ct.y - St) / Wt;
        if (Sn >= 1) continue;
        const Ws = 1 - Sn * Sn * (3 - 2 * Sn), Nn = 0.55 + 0.45 * Math.sin(Gn * 1e-3 * ct.rate + ct.phase), rs = Ie.stars * Ws * Nn;
        rs < 0.01 || (an.fillStyle = `rgba(${Bt}, ${Pe}, ${Kn}, ${rs.toFixed(3)})`, an.beginPath(), an.arc(ct.x, ct.y, ct.size, 0, Math.PI * 2), an.fill());
      }
    }, Ge = (pe, ye) => {
      if (!(!U || !pe.getAnimations))
        for (const Ie of pe.getAnimations({ subtree: !0 })) {
          if (!ye.has($h(Ie)) || !Sh(Ie)) continue;
          const Ye = Ie.effect instanceof KeyframeEffect ? Ie.effect.target : null;
          Ye instanceof Element && Ye.classList.contains("magic-bento__cursor") || (Ie.currentTime = 0, Ie.play());
        }
    }, Be = (pe, ye, Ie) => {
      !U || !G || (B.x = pe, B.y = ye, B.t = 0, B.duration = Ie, B.reach = Math.max(
        Math.hypot(pe - G.left, ye - G.top),
        Math.hypot(pe - G.right, ye - G.top),
        Math.hypot(pe - G.left, ye - G.bottom),
        Math.hypot(pe - G.right, ye - G.bottom)
      ) + 140);
    }, Xe = (pe) => {
      ve = 0;
      const ye = Math.min(0.05, (pe - ne) / 1e3 || 0);
      ne = pe, oe && Ae();
      const Ie = ge.current, Ye = C.current;
      let St = !1;
      const hn = Ie.spotlightRadius * 0.5, Gn = ae.inside && G && ae.x > G.left - hn && ae.x < G.right + hn && ae.y > G.top - hn && ae.y < G.bottom + hn ? 1 : 0;
      !se.ready && Gn && (se.x = ae.x, se.y = ae.y, se.ready = !0);
      const Rn = 1 - Math.exp(-ye / 0.05);
      se.x += (ae.x - se.x) * Rn, se.y += (ae.y - se.y) * Rn;
      const an = 1 - Math.exp(-ye / (Gn > se.near ? 0.12 : 0.4));
      se.near += (Gn - se.near) * an, Math.abs(Gn - se.near) < 2e-3 ? se.near = Gn : St = !0, Math.abs(ae.x - se.x) + Math.abs(ae.y - se.y) > 0.3 && (St = !0);
      let ws = 0, _n = 0;
      if (B.t >= 0) {
        B.t += ye;
        const at = Math.min(1, B.t / B.duration);
        ws = B.reach * (1 - Math.pow(1 - at, 2.2)), _n = Math.pow(1 - at, 1.3), at >= 1 ? (B.t = -1, _n = 0) : St = !0;
      }
      Ye.forEach((at, Wt) => {
        const Bt = I[Wt];
        if (!at || !Bt) return;
        const Pe = Fe(Wt), Kn = se.x - Bt.left, ct = se.y - Bt.top, Sn = ae.x - Bt.left, Ws = ae.y - Bt.top, Nn = ae.inside && Se && Sn >= 0 && Ws >= 0 && Sn <= Bt.width && Ws <= Bt.height;
        Nn !== Pe.active && (Pe.active = Nn, Nn ? (at.dataset.active = "", pe - (Ze[Wt] || -1e9) > 3200 && at.querySelector(".magic-bento__steps") && (Ze[Wt] = pe, Ge(at, Kx))) : delete at.dataset.active);
        const rs = Nn && Ie.enableSpotlight ? 1 : 0;
        Pe.hot += (rs - Pe.hot) * (1 - Math.exp(-ye / (rs > Pe.hot ? 0.14 : 0.32))), Math.abs(rs - Pe.hot) < 2e-3 ? Pe.hot = rs : St = !0;
        const Yn = Hs(Sn / Math.max(1, Bt.width), 0, 1) - 0.5, rr = Hs(Ws / Math.max(1, Bt.height), 0, 1) - 0.5, ar = Nn && Ie.enableTilt && U, ga = Nn && Ie.enableMagnetism && U, gi = [
          ar ? -rr * 2 * vh : 0,
          ar ? Yn * 2 * vh : 0,
          ga ? Yn * 2 * yh : 0,
          ga ? rr * 2 * yh : 0
        ], va = [
          ["rx", "vrx"],
          ["ry", "vry"],
          ["tx", "vtx"],
          ["ty", "vty"]
        ], vi = Math.max(1, Math.ceil(ye / (1 / 240))), Gs = ye / vi;
        va.forEach(([on, dt], lr) => {
          for (let yi = 0; yi < vi; yi++)
            Pe[dt] += (170 * (gi[lr] - Pe[on]) - 20 * Pe[dt]) * Gs, Pe[on] += Pe[dt] * Gs;
          Math.abs(gi[lr] - Pe[on]) < 2e-3 && Math.abs(Pe[dt]) < 0.01 ? (Pe[on] = gi[lr], Pe[dt] = 0) : St = !0;
        });
        const or = ae.down === Wt && Ie.clickEffect && U ? 0.985 : 1;
        for (let on = 0; on < vi; on++)
          Pe.vpress += (420 * (or - Pe.press) - 28 * Pe.vpress) * Gs, Pe.press += Pe.vpress * Gs;
        if (Math.abs(or - Pe.press) < 2e-4 && Math.abs(Pe.vpress) < 1e-3 ? (Pe.press = or, Pe.vpress = 0) : St = !0, De(at, Pe, "--mb-x", `${Kn.toFixed(1)}px`), De(at, Pe, "--mb-y", `${ct.toFixed(1)}px`), De(at, Pe, "--mb-near", (Ie.enableBorderGlow ? se.near : 0).toFixed(3)), De(at, Pe, "--mb-hot", Pe.hot.toFixed(3)), De(at, Pe, "--mb-rx", `${Pe.rx.toFixed(3)}deg`), De(at, Pe, "--mb-ry", `${Pe.ry.toFixed(3)}deg`), De(at, Pe, "--mb-tx", `${Pe.tx.toFixed(2)}px`), De(at, Pe, "--mb-ty", `${Pe.ty.toFixed(2)}px`), De(at, Pe, "--mb-press", Pe.press.toFixed(4)), De(at, Pe, "--mb-wx", `${(B.x - Bt.left).toFixed(1)}px`), De(at, Pe, "--mb-wy", `${(B.y - Bt.top).toFixed(1)}px`), De(at, Pe, "--mb-wr", `${ws.toFixed(1)}px`), De(at, Pe, "--mb-wa", _n.toFixed(3)), Ie.enableStars && N.current[Wt]) {
          const on = Nn && U ? 1 : 0;
          Pe.stars += (on - Pe.stars) * (1 - Math.exp(-ye / (on ? 0.3 : 0.5))), Pe.stars < 4e-3 && !on && (Pe.stars = 0), Pe.stars > 0 || on ? (We(Wt, Bt, Pe, Kn, ct, ye, pe), Pe.drawn = !0, St = !0) : Pe.drawn && (We(Wt, Bt, Pe, Kn, ct, ye, pe), Pe.drawn = !1);
        }
      }), St && me && (ve = requestAnimationFrame(Xe));
    }, He = () => {
      ve || !me || (ne = performance.now(), ve = requestAnimationFrame(Xe));
    }, st = (pe) => {
      if (!(pe instanceof Element)) return -1;
      const ye = pe.closest(".magic-bento__card");
      return ye instanceof HTMLElement ? C.current.indexOf(ye) : -1;
    }, it = (pe) => {
      ae.x = pe.clientX, ae.y = pe.clientY, ae.inside = !0, He();
    }, _t = (pe) => {
      pe.relatedTarget || (ae.inside = !1, ae.down = -1, He());
    }, Mt = (pe) => {
      ae.x = pe.clientX, ae.y = pe.clientY, ae.inside = !0, ae.down = st(pe.target), He();
    }, Ut = () => {
      ae.down < 0 || (ae.down = -1, He());
    }, Jt = (pe, ye, Ie) => {
      const Ye = ge.current, St = C.current[pe];
      St && (Ye.clickEffect && (oe && Ae(), Be(ye, Ie, 1.1), Ge(St, _h), Ze[pe] = performance.now()), He());
    }, je = (pe) => {
      const ye = st(pe.target), Ie = C.current[ye];
      if (Ie)
        if (pe.detail === 0) {
          const Ye = Ie.getBoundingClientRect();
          Jt(ye, Ye.left + Ye.width / 2, Ye.top + Ye.height / 2);
        } else Jt(ye, pe.clientX, pe.clientY);
    }, Me = (pe) => {
      if (pe.key !== "Enter" && pe.key !== " ") return;
      const ye = C.current[st(pe.target)];
      !ye || pe.target !== ye || ye.tagName === "A" || (pe.preventDefault(), ye.click());
    }, Ke = () => {
      oe = !0, He();
    }, Re = new ResizeObserver(() => {
      const pe = ge.current, ye = ee.clientWidth, Ie = (St) => (ye - pe.gap * (St - 1)) / St, Ye = Ie(pe.columns) >= Nx ? pe.columns : pe.columns >= 2 && Ie(2) >= jx ? 2 : 1;
      T(Ye), oe = !0, He();
    });
    Re.observe(ee);
    const ut = () => {
      Se = !0;
      let pe = 0;
      R.current.forEach((ye) => {
        ye && (ye.style.setProperty("--mb-delay", `${pe++ * gh}ms`), ye.dataset.state = "in");
      }), oe && Ae(), we = window.setTimeout(() => {
        G && Be(G.left, G.top, 1.7), He();
      }, 260), Ne = window.setTimeout(
        () => {
          R.current.forEach((ye) => ye == null ? void 0 : ye.style.setProperty("--mb-delay", "0ms"));
        },
        pe * gh + 2600
      ), He();
    };
    let Ue = null;
    if (be && typeof IntersectionObserver < "u")
      Ue = new IntersectionObserver(
        (pe, ye) => {
          pe.some((Ie) => Ie.isIntersecting) && (ye.disconnect(), ut());
        },
        { threshold: 0.15 }
      ), Ue.observe(ee);
    else if (R.current.forEach((pe) => {
      pe && (pe.style.setProperty("--mb-delay", "0ms"), pe.dataset.state = "in");
    }), U)
      for (const pe of ee.getAnimations ? ee.getAnimations({ subtree: !0 }) : [])
        _h.has($h(pe)) && Sh(pe) && pe.finish();
    const lt = new IntersectionObserver((pe) => {
      me = pe.some((ye) => ye.isIntersecting), me && (oe = !0, He());
    });
    return lt.observe(ee), window.addEventListener("pointermove", it, { passive: !0 }), window.addEventListener("pointerdown", Mt, { passive: !0 }), window.addEventListener("pointerup", Ut, { passive: !0 }), window.addEventListener("pointercancel", Ut, { passive: !0 }), window.addEventListener("scroll", Ke, { passive: !0, capture: !0 }), window.addEventListener("resize", Ke, { passive: !0 }), document.addEventListener("pointerout", _t), ee.addEventListener("click", je), ee.addEventListener("keydown", Me), H.current = {
      sync: () => {
        R.current.forEach((pe) => {
          !pe || !Se && be || pe.dataset.state !== "in" && (pe.style.setProperty("--mb-delay", "0ms"), pe.dataset.state = "in");
        }), oe = !0, He();
      }
    }, () => {
      cancelAnimationFrame(ve), window.clearTimeout(Ne), window.clearTimeout(we), Ue == null || Ue.disconnect(), lt.disconnect(), Re.disconnect(), window.removeEventListener("pointermove", it), window.removeEventListener("pointerdown", Mt), window.removeEventListener("pointerup", Ut), window.removeEventListener("pointercancel", Ut), window.removeEventListener("scroll", Ke, { capture: !0 }), window.removeEventListener("resize", Ke), document.removeEventListener("pointerout", _t), ee.removeEventListener("click", je), ee.removeEventListener("keydown", Me), H.current = null;
    };
  }, []), Gd(() => {
    var ee;
    (ee = H.current) == null || ee.sync();
  }, [e, A, i, a, l, b, p, m]);
  const te = hh[z], le = bh(d) ?? te, X = Math.max(0, l), re = Math.max(1, A);
  return R.current.length = e.length, C.current.length = e.length, N.current.length = e.length, /* @__PURE__ */ w.jsx(
    "div",
    {
      ref: L,
      className: `magic-bento ${$}`.trim(),
      "data-autohide": f ? "" : void 0,
      "data-motion": j ? void 0 : "",
      "data-intro": M && !j ? "" : void 0,
      style: {
        ...Vt({
          ...Rx[z],
          "--mb-glow-rgb": F.join(", "),
          "--mb-accent-rgb": le.join(", "),
          "--mb-accent-ink": Dx(le),
          "--mb-radius": `${X}px`,
          "--mb-inner-radius": `${Math.round(Hs(X * 0.5, 6, 12))}px`,
          "--mb-pad": `${Math.round(Hs(X * 0.85, 14, 20))}px`,
          "--mb-spot-size": `${Math.max(40, g)}px`,
          "--mb-border-size": `${Math.round(Math.max(40, g) * 0.75)}px`
        }),
        gridTemplateColumns: `repeat(${re}, minmax(0, 1fr))`,
        gridAutoRows: `minmax(${i}px, auto)`,
        gap: `${Math.max(0, a)}px`,
        ...S
      },
      children: e.map((ee, V) => {
        const U = ee ?? {}, be = typeof U.visual == "string" ? Gx[U.visual] : null, ae = be ? /* @__PURE__ */ w.jsx(be, {}) : typeof U.visual == "string" ? null : U.visual, se = !!(U.href || U.onClick || k), D = (G) => {
          var oe;
          (oe = U.onClick) == null || oe.call(U, G), k == null || k(U, V);
        }, B = {
          ref: (G) => {
            C.current[V] = G;
          },
          className: "magic-bento__card",
          "data-clickable": se ? "" : void 0,
          "data-image": U.image ? "" : void 0,
          onClick: se ? D : void 0
        }, I = /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
          U.image && /* @__PURE__ */ w.jsx("img", { className: "magic-bento__image", src: U.image, alt: "", draggable: !1 }),
          U.image && /* @__PURE__ */ w.jsx("span", { className: "magic-bento__scrim" }),
          p && /* @__PURE__ */ w.jsx("span", { className: "magic-bento__light" }),
          b && /* @__PURE__ */ w.jsx(
            "canvas",
            {
              ref: (G) => {
                N.current[V] = G;
              },
              className: "magic-bento__stars",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ w.jsx("div", { className: "magic-bento__content", children: U.content ?? /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
            (U.icon || U.label) && /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__header", children: [
              U.icon && /* @__PURE__ */ w.jsx("span", { className: "magic-bento__icon", children: U.icon }),
              U.label && /* @__PURE__ */ w.jsx("span", { className: "magic-bento__label", children: U.label })
            ] }),
            ae && /* @__PURE__ */ w.jsx("div", { className: "magic-bento__visual", "aria-hidden": "true", children: ae }),
            (U.title || U.description) && /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__text", children: [
              U.title && /* @__PURE__ */ w.jsx("h3", { className: "magic-bento__title", children: U.title }),
              U.description && /* @__PURE__ */ w.jsx("p", { className: "magic-bento__description", children: U.description })
            ] })
          ] }) }),
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__rim" }),
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__border" })
        ] });
        return /* @__PURE__ */ w.jsx(
          "div",
          {
            ref: (G) => {
              R.current[V] = G;
            },
            className: "magic-bento__cell",
            style: {
              gridColumn: `span ${Math.min(re, Math.max(1, Math.round(U.colSpan ?? 1)))}`,
              gridRow: `span ${Math.max(1, Math.round(U.rowSpan ?? 1))}`
            },
            children: U.href ? /* @__PURE__ */ w.jsx("a", { ...B, href: U.href, "data-link": U.spa ? "" : void 0, target: U.target, rel: U.rel, children: I }) : /* @__PURE__ */ w.jsx(
              "div",
              {
                ...B,
                role: se ? "button" : void 0,
                tabIndex: se ? 0 : void 0,
                "aria-label": se ? U.title : void 0,
                children: I
              }
            )
          },
          U.id ?? V
        );
      })
    }
  );
};
function Ch(e) {
  return e == null || Number.isNaN(Number(e)) ? "—" : "₹" + Number(e).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}
function Qx(e) {
  return e == null ? "—" : Number(e).toLocaleString("en-IN") + " km";
}
function Xx(e) {
  return e ? String(e).slice(0, 10) : "—";
}
function Zx({
  item: e,
  fee: n,
  isInCompare: i,
  onBookPpi: a,
  onToggleCompare: l,
  onChatSeller: o,
  onAddToGarage: d,
  onReportListing: f,
  onNavigate: m
}) {
  var M, j;
  const p = e.vehicle || {}, g = e.gallery || [], b = e.seller || {}, v = e.completeness || { completeness_score: 0, factors: [], disclaimer: "" }, y = b.verified_badges || [], E = e.approved_inspection, P = [
    {
      id: "specs-overview",
      colSpan: 2,
      rowSpan: 2,
      content: /* @__PURE__ */ w.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ w.jsx(Nt, { icon: Px, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__label", children: "01 · Specifications & History" })
        ] }),
        /* @__PURE__ */ w.jsx("p", { className: "mb-bike-lead", children: e.description }),
        /* @__PURE__ */ w.jsxs("dl", { className: "mb-bike-dl", children: [
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("dt", { children: "Make & Model" }),
            /* @__PURE__ */ w.jsxs("dd", { children: [
              p.make,
              " ",
              p.model,
              " ",
              p.variant || ""
            ] })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("dt", { children: "Engine / Displacement" }),
            /* @__PURE__ */ w.jsx("dd", { children: p.engine_spec || "Not specified" })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("dt", { children: "Fuel & Gearbox" }),
            /* @__PURE__ */ w.jsxs("dd", { children: [
              p.fuel_type,
              " · ",
              p.transmission
            ] })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("dt", { children: "Model Year & Odometer" }),
            /* @__PURE__ */ w.jsxs("dd", { children: [
              p.year,
              " · ",
              Qx(p.odometer_km)
            ] })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("dt", { children: "Exterior Finish" }),
            /* @__PURE__ */ w.jsx("dd", { children: p.color || "Studio Edition" })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("dt", { children: "Masked Reg Prefix" }),
            /* @__PURE__ */ w.jsx("dd", { children: p.reg_prefix_masked || "Hidden / Private" })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("dt", { children: "Location" }),
            /* @__PURE__ */ w.jsxs("dd", { children: [
              p.city || "India",
              p.state ? `, ${p.state}` : ""
            ] })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("dt", { children: "Listed Date" }),
            /* @__PURE__ */ w.jsx("dd", { children: Xx(e.created_at) })
          ] })
        ] }),
        g.length > 1 && /* @__PURE__ */ w.jsx("div", { className: "mb-bike-thumbs", children: g.slice(1, 4).map((k) => /* @__PURE__ */ w.jsx("img", { src: k.url, alt: k.original_name || "Vehicle gallery", loading: "lazy" }, k.id)) })
      ] })
    },
    {
      id: "pricing-action",
      colSpan: 2,
      rowSpan: 1,
      content: /* @__PURE__ */ w.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ w.jsx(Nt, { icon: xx, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__label", children: "02 · Pricing & Quick Actions" })
        ] }),
        /* @__PURE__ */ w.jsxs("div", { className: "mb-bike-price-row", children: [
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("div", { className: "mb-bike-price", children: Ch(e.asking_price) }),
            /* @__PURE__ */ w.jsxs("div", { className: "small-text muted", children: [
              e.negotiable ? "Negotiable asking price" : "Fixed asking price",
              " · ",
              e.listing_state.toUpperCase()
            ] })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { className: "flex-row", children: [
            /* @__PURE__ */ w.jsxs("button", { type: "button", className: "btn btn-primary btn-sm", onClick: a, children: [
              "Book PPI (",
              Ch(n),
              ")"
            ] }),
            /* @__PURE__ */ w.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: l, children: i ? "✓ In Comparison" : "+ Compare Bike" }),
            /* @__PURE__ */ w.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: o, children: "Message Seller" })
          ] })
        ] })
      ] })
    },
    {
      id: "ppi-report",
      colSpan: 1,
      rowSpan: 1,
      icon: /* @__PURE__ */ w.jsx(Nt, { icon: bx, size: 16, strokeWidth: 1.8 }),
      label: "03 · PPI Status",
      title: E ? `Approved PPI: ${E.recommendation}` : "PPI Pending / On Demand",
      description: E ? `Report v${E.version} (${E.report_date}). Untested items never count as passed.` : "Book a 12-section visual & mechanical PPI before committing.",
      visual: E ? void 0 : "automation",
      href: E ? `/inspections?booking=${E.booking_id}` : void 0,
      spa: !!E,
      onClick: E ? void 0 : a
    },
    {
      id: "completeness",
      colSpan: 1,
      rowSpan: 1,
      icon: /* @__PURE__ */ w.jsx(Nt, { icon: wx, size: 16, strokeWidth: 1.8 }),
      label: "04 · Transparency",
      title: `Completeness: ${v.completeness_score} / 100`,
      description: v.disclaimer || "Reflects listing disclosure completeness, not mechanical condition.",
      visual: "dashboard"
    },
    {
      id: "seller-trust",
      colSpan: 2,
      rowSpan: 1,
      content: /* @__PURE__ */ w.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ w.jsx(Nt, { icon: Lx, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__label", children: "05 · Seller Trust & Verified Records" })
        ] }),
        /* @__PURE__ */ w.jsxs("div", { className: "flex-between", style: { gap: 12, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ w.jsxs("div", { children: [
            /* @__PURE__ */ w.jsx("strong", { style: { fontSize: 16, color: "#fff" }, children: b.display_name || "Seller" }),
            /* @__PURE__ */ w.jsxs("div", { className: "small-text muted", children: [
              (b.seller_type || "").replaceAll("_", " "),
              " · ",
              b.city || "India",
              " ·",
              " ",
              (M = b.reputation) != null && M.rating_avg ? `${b.reputation.rating_avg} / 5 (${b.reputation.review_count} reviews)` : "No ratings yet"
            ] })
          ] }),
          /* @__PURE__ */ w.jsx("div", { className: "flex-row", children: y.length > 0 ? y.map((k) => /* @__PURE__ */ w.jsxs("span", { className: "badge badge-accent", children: [
            "✓ ",
            k.replaceAll("_", " ")
          ] }, k)) : /* @__PURE__ */ w.jsx("span", { className: "badge badge-warn", children: "○ No verified badges yet" }) })
        ] }),
        ((j = v.factors) == null ? void 0 : j.length) > 0 && /* @__PURE__ */ w.jsx("div", { className: "mb-bike-factors", children: v.factors.slice(0, 4).map((k) => /* @__PURE__ */ w.jsxs("span", { className: "badge badge-info", children: [
          "• ",
          k
        ] }, k)) })
      ] })
    },
    {
      id: "lifecycle-tools",
      colSpan: 2,
      rowSpan: 1,
      content: /* @__PURE__ */ w.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ w.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ w.jsx(Nt, { icon: Ax, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ w.jsx("span", { className: "magic-bento__label", children: "06 · Lifecycle & Ownership Tools" })
        ] }),
        /* @__PURE__ */ w.jsx("p", { className: "small-text muted", style: { margin: "2px 0 8px" }, children: "Carry this motorcycle into My Garage for service & document alerts, browse fitment-matched spare parts, or flag listing discrepancies." }),
        /* @__PURE__ */ w.jsxs("div", { className: "flex-row", children: [
          /* @__PURE__ */ w.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: d, children: "+ Add to My Garage" }),
          /* @__PURE__ */ w.jsx(
            "a",
            {
              href: `/parts?vehicle_category=bike&make=${encodeURIComponent(p.make || "")}&model=${encodeURIComponent(p.model || "")}&year=${p.year || ""}`,
              "data-link": !0,
              className: "btn btn-secondary btn-sm",
              onClick: (k) => {
                m && (k.preventDefault(), m(`/parts?vehicle_category=bike&make=${encodeURIComponent(p.make || "")}&model=${encodeURIComponent(p.model || "")}&year=${p.year || ""}`));
              },
              children: "Compatible Parts"
            }
          ),
          /* @__PURE__ */ w.jsx(
            "a",
            {
              href: `/compare?ids=${e.id}`,
              "data-link": !0,
              className: "btn btn-secondary btn-sm",
              onClick: (k) => {
                m && (k.preventDefault(), m(`/compare?ids=${e.id}`));
              },
              children: "Compare Matrix"
            }
          ),
          /* @__PURE__ */ w.jsx("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: f, children: "Report Listing" })
        ] })
      ] })
    }
  ];
  return /* @__PURE__ */ w.jsx(
    Yx,
    {
      items: P,
      columns: 4,
      rowHeight: 184,
      gap: 14,
      radius: 14,
      theme: "dark",
      glowColor: "255, 90, 0",
      enableBorderGlow: !0,
      enableSpotlight: !0,
      spotlightRadius: 320,
      enableStars: !0,
      particleCount: 16,
      clickEffect: !0,
      textAutoHide: !1,
      intro: !0
    }
  );
}
async function Jx(e) {
  var P;
  const n = "bike", i = "Motorcycles & Touring", a = new URLSearchParams(window.location.search);
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Verified Marketplace · 2-Wheelers</span>
        <h1 class="h1" style="margin-top:10px;">${x(i)}</h1>
        <p class="muted">Filter motorcycles by make, model, budget, year, kilometres, fuel, transmission, and city. Add up to 3 bikes to compare side-by-side.</p>
      </div>
      <div class="flex-row">
        <a href="/compare" data-link class="btn btn-primary">Compare Bikes (${kn().length}) →</a>
        <a href="/vehicle-want" data-link class="btn btn-secondary">Found a bike elsewhere? Evaluate it</a>
      </div>
    </div>

    <form id="market-filter-form" class="card section-block">
      <div class="form-grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));">
        <div class="field">
          <label for="f-q">Keyword</label>
          <input id="f-q" name="q" value="${x(a.get("q") || "")}" placeholder="e.g. KTM, Triumph, Classic 350" />
        </div>
        <div class="field">
          <label for="f-make">Make</label>
          <select id="f-make" name="make" aria-label="Filter by Make">
            <option value="">All Makes</option>
          </select>
        </div>
        <div class="field">
          <label for="f-min-price">Min Price (₹)</label>
          <input id="f-min-price" name="min_price" type="number" min="0" value="${x(a.get("min_price") || "")}" />
        </div>
        <div class="field">
          <label for="f-max-price">Max Price (₹)</label>
          <input id="f-max-price" name="max_price" type="number" min="0" value="${x(a.get("max_price") || "")}" />
        </div>
        <div class="field">
          <label for="f-min-year">Min Year</label>
          <input id="f-min-year" name="min_year" type="number" min="1980" max="2027" value="${x(a.get("min_year") || "")}" />
        </div>
        <div class="field">
          <label for="f-max-km">Max Km</label>
          <input id="f-max-km" name="max_km" type="number" min="0" value="${x(a.get("max_km") || "")}" />
        </div>
        <div class="field">
          <label for="f-fuel">Fuel</label>
          <select id="f-fuel" name="fuel_type">
            <option value="">Any Fuel</option>
            ${["Petrol", "Diesel", "CNG", "Electric", "Hybrid"].map((M) => `<option value="${M}" ${a.get("fuel_type") === M ? "selected" : ""}>${M}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="f-trans">Transmission</label>
          <select id="f-trans" name="transmission">
            <option value="">Any</option>
            ${["Manual", "Automatic", "CVT", "AMT"].map((M) => `<option value="${M}" ${a.get("transmission") === M ? "selected" : ""}>${M}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="f-location">City / State</label>
          <select id="f-location" name="location" aria-label="Filter by City or State">
            <option value="">All Locations</option>
          </select>
        </div>
        <div class="field">
          <label for="f-sort">Sort</label>
          <select id="f-sort" name="sort">
            <option value="newest">Featured / Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="year_desc">Newest Model Year</option>
            <option value="km_asc">Lowest Odometer</option>
          </select>
        </div>
      </div>
      <div class="flex-between" style="margin-top:16px;">
        <div class="flex-row">
          <button type="submit" class="btn btn-primary btn-sm">Apply Filters</button>
          <button type="button" id="reset-filters-btn" class="btn btn-ghost btn-sm">Reset Filters</button>
        </div>
        <span id="market-count" class="small-text muted"></span>
      </div>
    </form>

    <div id="market-results" class="other-grid">
      <div class="state-box"><div class="spinner"></div><p>Loading ${x(n)}s...</p></div>
    </div>
    <div id="market-pagination" class="flex-between" style="margin-top:24px;" hidden></div>
  `;
  const l = document.getElementById("market-filter-form"), o = l.querySelector("#f-make"), d = l.querySelector("#f-location"), f = (a.get("make") || "").trim(), m = (a.get("location") || "").trim();
  (a.get("fuel_type") || "").trim(), (a.get("transmission") || "").trim();
  const p = (a.get("sort") || "newest").trim();
  p && l.querySelector("#f-sort") && (l.querySelector("#f-sort").value = p);
  const g = async () => {
    o && (o.innerHTML = '<option value="">Loading makes...</option>', o.disabled = !0), d && (d.innerHTML = '<option value="">Loading locations...</option>', d.disabled = !0);
    try {
      const M = await ce("/api/bikes/filters"), j = Array.isArray(M.makes) ? M.makes : [], k = Array.isArray(M.states) ? M.states : [], $ = Array.isArray(M.cities) ? M.cities : [];
      if (o) {
        const S = ['<option value="">All Makes</option>'];
        j.length ? j.forEach((R) => {
          S.push(`<option value="${x(R)}">${x(R)}</option>`);
        }) : S.push('<option value="" disabled>No makes available</option>'), f && !j.some((R) => R.toLowerCase() === f.toLowerCase()) && S.push(`<option value="${x(f)}">${x(f)}</option>`), o.innerHTML = S.join("");
        const L = j.find((R) => R.toLowerCase() === f.toLowerCase());
        o.value = L || f || "", o.disabled = !1;
      }
      if (d) {
        const S = ['<option value="">All Locations</option>'];
        !k.length && !$.length ? S.push('<option value="" disabled>No locations available</option>') : (k.length && S.push(`<optgroup label="States">${k.map((C) => `<option value="${x(C)}">${x(C)}</option>`).join("")}</optgroup>`), $.length && S.push(`<optgroup label="Cities">${$.map((C) => `<option value="${x(C)}">${x(C)}</option>`).join("")}</optgroup>`));
        const L = [...k, ...$];
        m && !L.some((C) => C.toLowerCase() === m.toLowerCase()) && S.push(`<option value="${x(m)}">${x(m)}</option>`), d.innerHTML = S.join("");
        const R = L.find((C) => C.toLowerCase() === m.toLowerCase());
        d.value = R || m || "", d.disabled = !1;
      }
    } catch {
      o && (o.innerHTML = `<option value="">All Makes (failed to load)</option>${f ? `<option value="${x(f)}" selected>${x(f)}</option>` : ""}`, o.disabled = !1), d && (d.innerHTML = `<option value="">All Locations (failed to load)</option>${m ? `<option value="${x(m)}" selected>${x(m)}</option>` : ""}`, d.disabled = !1);
    }
  };
  let b = Math.max(1, Number(a.get("page") || 1));
  const v = 24, y = async (M = b) => {
    var N, H;
    b = M;
    const j = document.getElementById("market-results"), k = document.getElementById("market-count"), $ = document.getElementById("market-pagination"), S = new FormData(l), L = new URLSearchParams({ category: n, page: String(b), page_size: String(v) }), R = new URLSearchParams();
    for (const [A, T] of S.entries()) {
      const z = String(T).trim();
      z && (L.set(A, z), (A !== "sort" || z !== "newest") && R.set(A, z));
    }
    b > 1 && R.set("page", String(b));
    const C = R.toString() ? `${window.location.pathname}?${R.toString()}` : window.location.pathname;
    window.history.replaceState({}, "", C);
    try {
      const A = await ce(`/api/listings?${L.toString()}`), T = Number(A.total || 0), z = Math.max(1, Math.ceil(T / v));
      if (k && (k.textContent = `${T} motorcycle${T === 1 ? "" : "s"} found`), !A.items.length) {
        j.innerHTML = `<div style="grid-column:1/-1;">${sn("No matching vehicles found", "Try broadening your price, year, or location filters.")}</div>`, $ && ($.hidden = !0);
        return;
      }
      const F = String(S.get("q") || "").trim();
      j.innerHTML = A.items.map((ie) => ju(ie, { highlightQuery: F })).join(""), Du(j), Iu(j), $ && (z > 1 ? ($.hidden = !1, $.innerHTML = `
            <span class="small-text muted">Page ${b} of ${z} (${T} total)</span>
            <div class="flex-row">
              <button type="button" id="mkt-prev-btn" class="btn btn-secondary btn-sm" ${b <= 1 ? "disabled" : ""}>← Previous</button>
              <button type="button" id="mkt-next-btn" class="btn btn-secondary btn-sm" ${b >= z ? "disabled" : ""}>Next →</button>
            </div>
          `, (N = $.querySelector("#mkt-prev-btn")) == null || N.addEventListener("click", () => {
        y(b - 1), window.scrollTo({ top: 0, behavior: "smooth" });
      }), (H = $.querySelector("#mkt-next-btn")) == null || H.addEventListener("click", () => {
        y(b + 1), window.scrollTo({ top: 0, behavior: "smooth" });
      })) : ($.hidden = !0, $.innerHTML = ""));
    } catch (A) {
      j.innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${x(A.message)}</div>`;
    }
  };
  let E = null;
  (P = l.querySelector("#f-q")) == null || P.addEventListener("input", () => {
    clearTimeout(E), E = setTimeout(() => y(1), 180);
  }), l.querySelectorAll("select").forEach((M) => {
    M.addEventListener("change", () => y(1));
  }), l.addEventListener("submit", (M) => {
    M.preventDefault(), y(1);
  }), document.getElementById("reset-filters-btn").addEventListener("click", () => {
    l.reset(), y(1);
  }), await g(), await y(b);
}
async function ek(e, n) {
  var a;
  e.innerHTML = '<div class="state-box"><div class="spinner"></div><p>Loading vehicle showcase...</p></div>';
  try {
    let k = function($) {
      j && Ou(
        j,
        Ru.createElement(Zx, {
          item: o,
          fee: f,
          isInCompare: $,
          onBookPpi: y,
          onToggleCompare: v,
          onChatSeller: E,
          onAddToGarage: P,
          onReportListing: M,
          onNavigate: (S) => {
            var L;
            return (L = window.appNavigate) == null ? void 0 : L.call(window, S);
          }
        })
      );
    };
    var i = k;
    const o = (await ce(`/api/listings/${n}`)).listing, d = o.vehicle, f = xe.publicSettings.inspection_fee_bike, m = o.gallery && o.gallery.length ? `<img src="${x(o.gallery[0].url)}" alt="${x(d.year + " " + d.make + " " + d.model)}" loading="eager" decoding="async" onerror="this.onerror=null;this.outerHTML='<div class=&quot;img-fallback&quot; style=&quot;display:flex;align-items:center;justify-content:center;width:100%;height:260px;color:var(--muted);&quot;>Image unavailable</div>';" />` : oi(), p = kn().includes(Number(o.id)), g = o.gallery && o.gallery.length > 1 ? `<div class="grid grid-2" style="margin-top:16px;">${o.gallery.slice(1).map(($) => `<img src="${x($.url)}" alt="Additional vehicle view" style="width:100%;max-height:200px;object-fit:contain;border-radius:10px;background:var(--bg-deep);padding:8px;border:1px solid var(--border);" />`).join("")}</div>` : "", b = (((a = o.seller) == null ? void 0 : a.display_name) || "AS").split(" ").filter(Boolean).slice(0, 2).map(($) => $[0].toUpperCase()).join("") || "AS";
    e.innerHTML = `
      <section class="top-surface" aria-label="Vehicle Showroom Stage">
        <div class="showcase-inner">
          <div class="flex-between">
            <nav class="breadcrumb-line" aria-label="Breadcrumb">
              <a href="/" data-link>Home</a>
              <span>/</span>
              <a href="/bikes" data-link>Motorcycles</a>
              <span>/</span>
              <span>${x(d.year)} ${x(d.make)} ${x(d.model)}</span>
            </nav>
            <div class="flex-row">
              ${o.is_demo ? nt("DEMO DATA", "demo", "◈") : ""}
              ${nt(o.listing_state, "info", "•")}
              ${nt(`Docs: ${o.document_review_state.replaceAll("_", " ")}`, o.document_review_state === "reviewed" ? "success" : "warn", "✓")}
            </div>
          </div>

          <div class="poster-heading">
            <span class="eyebrow-label" style="justify-content:center;margin-bottom:10px;">
              <span class="status-dot"></span> ${x(d.city || "India")}${d.state ? `, ${x(d.state)}` : ""} · ${x(d.color || "Studio Edition")}
            </span>
            <small>${x(d.make)} · ${x(d.year)}</small>
            <h1>${x(d.model)} ${x(d.variant || "")}</h1>
          </div>

          <div class="photo-stage-box" id="detail-model-stage">
            ${m}
          </div>
        </div>

        <div class="spec-strip">
          <div class="spec-strip-cell spec-strip-price">
            <span class="label">${o.negotiable ? "Asking Price (Negotiable)" : "Fixed Asking Price"}</span>
            <span class="spec-value">${ke(o.asking_price)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Year</span>
            <span class="spec-value">${x(d.year)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Odometer</span>
            <span class="spec-value">${zt(d.odometer_km)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Fuel</span>
            <span class="spec-value">${x(d.fuel_type)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Transmission</span>
            <span class="spec-value">${x(d.transmission)}</span>
          </div>
          <div class="spec-strip-actions">
            <button type="button" id="btn-book-ppi" class="btn btn-accent btn-sm">Book PPI (${ke(f)})</button>
            <button type="button" id="btn-toggle-compare" class="btn btn-secondary btn-sm">${p ? "✓ In Comparison" : "+ Compare Bike"}</button>
            <button type="button" id="btn-chat-seller" class="btn btn-secondary btn-sm">Message Seller</button>
          </div>
        </div>
      </section>

      <section id="detail-magic-bento" class="section-block" aria-label="Technical Details, Inspection, and Seller Trust"></section>
    `;
    const v = () => {
      const $ = Uo(o.id);
      if ($.limitHit)
        return J("Compare up to 3 motorcycles at once. Remove one from the comparison bar first.", "error"), $;
      const S = document.getElementById("btn-toggle-compare");
      return S && (S.textContent = $.selected ? "✓ In Comparison" : "+ Compare Bike"), k($.selected), $;
    }, y = () => {
      if (!xe.user) {
        J("Please sign in first to book an inspection.", "error"), window.appNavigate(wn());
        return;
      }
      wt("Book Pre-Purchase Inspection (PPI/PDI)", `
        <div class="alert alert-demo" style="margin-bottom:14px;">
          <strong>Simulated Academic Checkout:</strong> Standard fee ${ke(f)} (Comprehensive 1.4x). No real money is charged.
        </div>
        <form id="ppi-book-form" class="form-grid">
          <div class="field">
            <label for="ppi-pkg">Inspection Package</label>
            <select id="ppi-pkg" name="package_type">
              <option value="ppi_standard">PPI Standard (${ke(f)})</option>
              <option value="ppi_comprehensive">PPI Comprehensive (${ke(Math.round(f * 1.4))})</option>
            </select>
          </div>
          <div class="field">
            <label for="ppi-date">Preferred Date</label>
            <input id="ppi-date" name="preferred_date" type="date" required value="${new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10)}" />
          </div>
          <div class="field full">
            <label for="ppi-loc">Inspection Location</label>
            <input id="ppi-loc" name="location" required value="${x((d.city || "") + (d.state ? ", " + d.state : ""))}" />
          </div>
          <div class="field">
            <label for="ppi-pay">Simulated Payment Method</label>
            <select id="ppi-pay" name="payment_method">
              <option value="simulated_upi">Simulated UPI</option>
              <option value="simulated_card">Simulated Card</option>
              <option value="simulated_netbanking">Simulated Netbanking</option>
            </select>
          </div>
          <div class="field full">
            <label for="ppi-notes">Focus Notes (optional)</label>
            <textarea id="ppi-notes" name="notes" placeholder="Any specific checks requested (e.g. cold start, suspension noise)"></textarea>
          </div>
          <div class="field full">
            <button type="submit" class="btn btn-primary">Confirm Simulated PPI Booking</button>
          </div>
        </form>
      `, ($) => {
        $.querySelector("#ppi-book-form").addEventListener("submit", async (S) => {
          S.preventDefault();
          const L = new FormData(S.target);
          try {
            const R = await ce("/api/inspections/bookings", {
              method: "POST",
              body: {
                listing_id: o.id,
                package_type: L.get("package_type"),
                preferred_date: L.get("preferred_date"),
                location: L.get("location"),
                payment_method: L.get("payment_method"),
                notes: L.get("notes") || null
              }
            });
            ft(), J(`Simulated PPI Booking #${R.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${R.booking.id}`);
          } catch (R) {
            J(R.message, "error");
          }
        });
      });
    }, E = async () => {
      if (!xe.user) {
        J("Please sign in to message the seller.", "error"), window.appNavigate(wn());
        return;
      }
      if (xe.user.id === o.seller_id) {
        J("This is your own listing.", "info");
        return;
      }
      try {
        const $ = await ce("/api/conversations", {
          method: "POST",
          body: {
            context_type: "listing",
            context_id: o.id,
            recipient_user_id: o.seller_id,
            initial_message: `Hi, I am interested in your ${d.year} ${d.make} ${d.model} (Listing #${o.id}).`
          }
        });
        window.appNavigate(`/messages?conv=${$.conversation.id}`);
      } catch ($) {
        J($.message, "error");
      }
    }, P = async () => {
      if (!xe.user) {
        J("Sign in to add vehicles to My Garage.", "error"), window.appNavigate(wn());
        return;
      }
      try {
        await ce("/api/garage/vehicles", {
          method: "POST",
          body: { listing_id: o.id, current_odometer: d.odometer_km, purchase_price: o.asking_price }
        }), J("Added to My Garage with smart maintenance reminders!", "success"), window.appNavigate("/garage");
      } catch ($) {
        J($.message, "error");
      }
    }, M = () => {
      if (!xe.user) {
        J("Sign in to report a listing.", "error");
        return;
      }
      wt("Report Listing", `
        <form id="report-listing-form" class="form-grid">
          <div class="field full">
            <label for="rep-reason">Reason</label>
            <input id="rep-reason" name="reason" required placeholder="e.g. Misleading odometer or suspicious details" />
          </div>
          <div class="field full">
            <label for="rep-details">Details</label>
            <textarea id="rep-details" name="details" required></textarea>
          </div>
          <div class="field full"><button type="submit" class="btn btn-danger">Submit Report</button></div>
        </form>
      `, ($) => {
        $.querySelector("#report-listing-form").addEventListener("submit", async (S) => {
          S.preventDefault();
          const L = new FormData(S.target);
          try {
            await ce("/api/complaints", {
              method: "POST",
              body: { target_type: "listing", target_id: o.id, reason: L.get("reason"), details: L.get("details") }
            }), ft(), J("Complaint submitted for admin moderation.", "success");
          } catch (R) {
            J(R.message, "error");
          }
        });
      });
    }, j = document.getElementById("detail-magic-bento");
    k(p), document.getElementById("btn-toggle-compare").addEventListener("click", v), document.getElementById("btn-book-ppi").addEventListener("click", y), document.getElementById("btn-chat-seller").addEventListener("click", E);
  } catch (l) {
    e.innerHTML = `<div class="alert alert-danger">${x(l.message)}</div>`;
  }
}
const Vu = /* @__PURE__ */ Z.createContext({});
function ua(e) {
  const n = Z.useRef(null);
  return n.current === null && (n.current = e()), n.current;
}
const tk = typeof window < "u", Zi = tk ? Z.useLayoutEffect : Z.useEffect, yl = /* @__PURE__ */ Z.createContext(null);
function Tv(e, n) {
  e.indexOf(n) === -1 && e.push(n);
}
function Kd(e, n) {
  const i = e.indexOf(n);
  i > -1 && e.splice(i, 1);
}
const ks = (e, n, i) => i > n ? n : i < e ? e : i;
function nk(e, n) {
  return e;
}
const Wn = {}, Bu = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(e), Av = (e) => typeof e == "object" && e !== null, Fu = (e) => /^0[^.\s]+$/u.test(e);
// @__NO_SIDE_EFFECTS__
function sk(e) {
  let n;
  return () => (n === void 0 && (n = e()), n);
}
const Xt = /* @__NO_SIDE_EFFECTS__ */ (e) => e, ta = (...e) => e.reduce((n, i) => (a) => i(n(a))), Ko = /* @__NO_SIDE_EFFECTS__ */ (e, n, i) => {
  const a = n - e;
  return a ? (i - e) / a : 1;
};
class Ji {
  constructor() {
    this.subscriptions = [];
  }
  add(n) {
    return Tv(this.subscriptions, n), () => this.remove(n);
  }
  remove(n) {
    Kd(this.subscriptions, n);
  }
  notify(n, i, a) {
    const l = this.subscriptions.length;
    if (l)
      if (l === 1)
        this.subscriptions[0](n, i, a);
      else
        for (let o = 0; o < l; o++) {
          const d = this.subscriptions[o];
          d && d(n, i, a);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const rn = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, na = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, ik = /* @__NO_SIDE_EFFECTS__ */ (e, n) => n ? e * (1e3 / n) : 0, Eh = /* @__PURE__ */ new Set();
function rk(e, n, i) {
  Eh.has(n) || (console.warn(nk(n)), Eh.add(n));
}
const xd = (e, n, i) => e * (3 * (1 - e) * ((1 - e) * n + e * i) + e * e);
// @__NO_SIDE_EFFECTS__
function pa(e, n, i, a) {
  return e === n && i === a ? Xt : (l) => {
    let o = 0, d = 1, f = l;
    for (let m = 0; ; m++) {
      f >= o && f <= d || (f = (o + d) / 2);
      const p = xd(f, e, i) - l;
      if (p * p < 1e-28 || m === 40)
        break;
      p > 0 ? d = f : o = f, f -= p * 1e-7 / (xd(f + 1e-7, e, i) - l - p);
    }
    return xd(f, n, a);
  };
}
const Rv = /* @__NO_SIDE_EFFECTS__ */ (e) => (n) => n <= 0.5 ? e(2 * n) / 2 : (2 - e(2 * (1 - n))) / 2, Nv = /* @__NO_SIDE_EFFECTS__ */ (e) => (n) => 1 - e(1 - n), jv = /* @__PURE__ */ pa(0.33, 1.53, 0.69, 0.99), qu = /* @__PURE__ */ Nv(jv), ak = /* @__PURE__ */ Rv(qu), ok = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? 0.5 * qu(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))), zu = (e) => 1 - Math.sin(Math.acos(e)), Iv = /* @__PURE__ */ Nv(zu), lk = /* @__PURE__ */ Rv(zu), ck = /* @__PURE__ */ pa(0.42, 0, 1, 1), dk = /* @__PURE__ */ pa(0, 0, 0.58, 1), Hu = /* @__PURE__ */ pa(0.42, 0, 0.58, 1), Uu = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] != "number", Wu = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] == "number", uk = {
  linear: Xt,
  easeIn: ck,
  easeInOut: Hu,
  easeOut: dk,
  circIn: zu,
  circInOut: lk,
  circOut: Iv,
  backIn: qu,
  backInOut: ak,
  backOut: jv,
  anticipate: ok
}, pk = (e) => typeof e == "string", sa = (e) => {
  if (/* @__PURE__ */ Wu(e)) {
    const [n, i, a, l] = e;
    return /* @__PURE__ */ pa(n, i, a, l);
  } else if (pk(e))
    return uk[e];
  return e;
}, Et = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
};
let Ro;
function fk() {
  Ro = void 0;
}
const mt = {
  now: () => (Ro === void 0 && mt.set(Et.isProcessing || Wn.useManualTiming ? Et.timestamp : performance.now()), Ro),
  set: (e) => {
    Ro = e, queueMicrotask(fk);
  }
}, bl = (e) => e.startsWith("--");
function Yo(e, n, i) {
  bl(n) ? e.style.setProperty(n, i) : e.style[n] = i;
}
const mk = (e, n, i) => e.animate(n, i), hk = (e, n, i) => new Animation(new KeyframeEffect(e, n, i)), Yd = 10;
function xl(e, { repeat: n, repeatType: i = "loop" }, a, l = 1) {
  let o, d, f = 0;
  for (let g = 0; g < e.length; g++) {
    const b = e[g];
    b !== null && (f++ || (o = b), d = b);
  }
  const p = l < 0 || n && i !== "loop" && n % 2 === 1 ? 0 : f - 1;
  return !p || a === void 0 ? p ? d : o : a;
}
const kl = (e, n, i = 10) => {
  let a = "";
  const l = Math.max(Math.round(n / i), 2);
  for (let o = 0; o < l; o++)
    a += Math.round(e(o / (l - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${a.substring(0, a.length - 2)})`;
}, Gu = 2e4;
function wl(e, n = 50, i = Gu, a) {
  let l = 0, o = e.next(l);
  for (; !o.done && l < i; )
    l += n, o = e.next(l);
  return l >= i ? 1 / 0 : l;
}
function Dv(e, n = 100, i) {
  const { keyframes: a, velocity: l } = e, o = a && a[a.length - 1] - a[0], d = i({
    ...e,
    velocity: l && o ? l * n / o : l,
    keyframes: [0, n]
  }), f = Math.min(wl(d), Gu);
  return {
    type: "keyframes",
    ease: (m) => d.next(f * m).value / n,
    duration: /* @__PURE__ */ na(f)
  };
}
const Mh = 100, Ph = 10, gk = 1, vk = 800, Ov = 0.3, yk = 0.3, bk = 0.01, xk = 2, kk = 5e-3, wk = 0.5, _k = 0.01, Sk = 10, Lh = 0.05, Vv = (e) => e < 0 ? 1 / Math.max(1 + e, Lh) : Math.max(1 - e, Lh);
function Bv(e, n) {
  if (!(e > 1))
    return 1;
  const i = Math.sqrt(e * e - 1), a = e - i, l = e + i, o = 2 * i * Math.exp(-n) * (1 + n);
  return Fv((d) => l * Math.exp(-a * d) - a * Math.exp(-l * d) - o, (d) => Math.exp(-l * d) - Math.exp(-a * d), n) / n;
}
function Qd(e, n) {
  return e * Math.sqrt(1 - n * n);
}
const $k = 12;
function Fv(e, n, i) {
  let a = i;
  for (let l = 1; l < $k; l++)
    a = a - e(a) / n(a);
  return a;
}
const kd = 1e-3;
function Ck({ duration: e = vk, bounce: n = Ov }) {
  let i, a;
  const l = Vv(n);
  e = ks(_k, Sk, /* @__PURE__ */ na(e)), l < 1 ? (i = (p) => {
    const g = p * l, b = g * e, v = Qd(p, l), y = Math.exp(-b);
    return kd - g / v * y;
  }, a = (p) => {
    const b = p * l * e, v = l * l * p * p * e, y = Math.exp(-b), E = Qd(p * p, l);
    return (-i(p) + kd > 0 ? -1 : 1) * -v * y / E;
  }) : (i = (p) => {
    const g = Math.exp(-p * e), b = p * e + 1;
    return -kd + g * b;
  }, a = (p) => {
    const g = Math.exp(-p * e), b = -p * (e * e);
    return g * b;
  });
  const o = 5 / e, d = Fv(i, a, o), f = d * Bv(l, d * e), m = f * f;
  return {
    stiffness: m,
    damping: l * 2 * Math.sqrt(m),
    duration: /* @__PURE__ */ rn(e)
  };
}
const Xd = (e, n) => (n ? e >= 0 : e > 0) && e < 1 / 0;
function wd(e, n) {
  if (Xd(e, n))
    return e;
}
function qv(e) {
  const n = wd(e.stiffness), i = wd(e.damping, !0), a = wd(e.mass), l = {
    ...e,
    stiffness: n ?? Mh,
    damping: i ?? Ph,
    mass: a ?? gk,
    isResolvedFromDuration: !1,
    // stiffness/damping/mass overrides duration/bounce
    isTimeDefined: (n ?? i ?? a) === void 0 && (e.duration !== void 0 || e.bounce !== void 0)
  };
  if (l.isTimeDefined) {
    if (e.visualDuration) {
      const o = Vv(e.bounce || 0), d = 2 * Math.PI / (e.visualDuration * 1.2) * Bv(o, 2 * Math.PI / 1.2);
      l.stiffness = d * d, l.damping = 2 * o * Math.sqrt(l.stiffness);
    } else
      Object.assign(l, Ck(l)), l.isResolvedFromDuration = !0;
    (!Xd(l.stiffness) || !Xd(l.damping, !0)) && (l.stiffness = Mh, l.damping = Ph);
  }
  return l;
}
function Th(e = yk, n = Ov) {
  const i = typeof e != "object" ? {
    visualDuration: e,
    keyframes: [0, 1],
    bounce: n
  } : e, a = i.keyframes[0], l = i.keyframes[i.keyframes.length - 1], o = { done: !1, value: a }, { stiffness: d, damping: f, mass: m, duration: p, isResolvedFromDuration: g, isTimeDefined: b } = qv(i), v = (C) => g ? 0 : -/* @__PURE__ */ na(C), y = f / (2 * Math.sqrt(d * m)), E = /* @__PURE__ */ na(Math.sqrt(d / m)), P = y * E, M = {
    target: l,
    delta: l - a,
    velocity: v(i.velocity) || 0,
    restSpeed: 0,
    restDelta: 0
  }, j = () => {
    const C = Math.abs(M.delta) < 5;
    M.restSpeed = i.restSpeed || (C ? bk : xk), M.restDelta = i.restDelta || (C ? kk : wk);
  };
  j();
  let k, $, S;
  if (y < 1) {
    const C = Qd(E, y), N = { A: 0, sinC: 0, cosC: 0, t: -1, env: 0, sin: 0, cos: 0 };
    S = () => {
      N.A = (M.velocity + P * M.delta) / C, N.sinC = P * N.A + M.delta * C, N.cosC = P * M.delta - N.A * C;
    };
    const H = (A) => {
      A !== N.t && (N.t = A, N.env = Math.exp(-P * A), N.sin = Math.sin(C * A), N.cos = Math.cos(C * A));
    };
    k = (A) => (H(A), M.target - N.env * (N.A * N.sin + M.delta * N.cos)), $ = (A) => (H(A), N.env * (N.sinC * N.sin + N.cosC * N.cos));
  } else if (y === 1) {
    const C = { C: 0 };
    S = () => {
      C.C = M.velocity + E * M.delta;
    }, k = (N) => M.target - Math.exp(-E * N) * (M.delta + C.C * N), $ = (N) => Math.exp(-E * N) * (E * C.C * N - M.velocity);
  } else {
    const C = E * Math.sqrt(y * y - 1), N = P - C, H = P + C, A = C < 1 || b ? 1 / 0 : 300 / C, T = (F, ie) => Math.exp(ie > A ? (P - F) * A - P * ie : -F * ie), z = { S: 0, F: 0 };
    S = () => {
      const F = (M.velocity + P * M.delta) / C;
      z.S = (M.delta + F) / 2, z.F = (M.delta - F) / 2;
    }, k = (F) => M.target - z.S * T(N, F) - z.F * T(H, F), $ = (F) => N * z.S * T(N, F) + H * z.F * T(H, F);
  }
  S();
  const L = g && p || null, R = {
    calculatedDuration: L,
    /**
     * Aim the spring at a new target from its current position and
     * velocity, reusing the resolved physics and closures.
     */
    retarget: (C, N) => {
      M.target = C[C.length - 1], M.delta = M.target - C[0], M.velocity = v(N), i.restSpeed && i.restDelta || j(), R.calculatedDuration = L, o.done = !1, S();
    },
    velocity: (C) => /* @__PURE__ */ rn($(C)),
    next: (C) => {
      const N = k(C);
      if (g)
        o.done = C >= p;
      else {
        const H = /* @__PURE__ */ rn($(C));
        o.done = Math.abs(H) <= M.restSpeed && Math.abs(M.target - N) <= M.restDelta;
      }
      return o.value = o.done ? M.target : N, o;
    },
    toString: () => {
      const C = Math.min(wl(R), Gu), N = kl((H) => R.next(C * H).value, C, 30);
      return C + "ms " + N;
    }
  };
  return R;
}
const er = /* @__PURE__ */ Object.assign(Th, {
  applyToOptions: (e) => {
    const n = Dv(e, 100, Th);
    return e.ease = n.ease, e.duration = /* @__PURE__ */ rn(n.duration), e.type = "keyframes", e;
  }
});
function ia({ keyframes: e, velocity: n = 0, power: i = 0.8, timeConstant: a = 325, bounceDamping: l = 10, bounceStiffness: o = 500, modifyTarget: d, min: f, max: m, restDelta: p = 0.5, restSpeed: g }) {
  const b = e[0], v = {
    done: !1,
    value: b
  }, y = (C) => C < f || C > m, E = (C) => f === void 0 ? m : m === void 0 || Math.abs(f - C) < Math.abs(m - C) ? f : m;
  let P = i * n;
  const M = b + P, j = d ? d(M) : M;
  j !== M && (P = j - b);
  const k = (C) => -P * Math.exp(-C / a), $ = (C) => {
    const N = k(C);
    v.done = Math.abs(N) <= p, v.value = v.done ? j : C ? j + N : b;
  };
  let S, L;
  const R = (C) => {
    y(v.value) && (S = C, L = er({
      keyframes: [v.value, E(v.value)],
      /**
       * The friction curve is target + calcDelta(t), so its exact
       * derivative is -calcDelta(t) / timeConstant in units/ms,
       * converted here to the units/second expected by spring.
       */
      velocity: -k(C) / a * 1e3,
      damping: l,
      stiffness: o,
      restDelta: p,
      restSpeed: g
    }));
  };
  return R(0), {
    calculatedDuration: null,
    next: (C) => {
      let N = !1;
      return !L && S === void 0 && (N = !0, $(C), R(C)), S !== void 0 && C >= S ? L.next(C - S) : (!N && $(C), v);
    }
  };
}
const _d = [
  "setup",
  // Compute
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "preUpdate",
  // Compute
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
];
function Ek(e) {
  let n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = !1, l = !1, o;
  const d = /* @__PURE__ */ new Set();
  let f;
  function m(g) {
    d.has(g) && (i.add(g), e());
    try {
      (o = g)(f);
    } catch (b) {
      queueMicrotask(() => {
        throw b;
      });
    }
  }
  const p = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (g, b = !1, v = !1) => {
      const y = v && a, E = y ? n : i;
      return b && d.add(g), y && g !== o && E.delete(g), E.add(g), g;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (g) => {
      i.delete(g), d.delete(g);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (g) => {
      if (f = g, a) {
        l = !0;
        return;
      }
      a = !0;
      const b = n;
      n = i, i = b, n.forEach(m), n.clear(), o = void 0, a = !1, l && (l = !1, p.process(g));
    }
  };
  return p;
}
const Mk = 40;
function zv(e, n, i = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
}) {
  let a = !1, l = !0;
  const o = () => a = !0, d = {}, f = {};
  for (const $ of _d) {
    const S = d[$] = Ek(o);
    f[$] = (L, R = !1, C = !1) => (a || j(), S.schedule(L, R, C));
  }
  const { setup: m, read: p, resolveKeyframes: g, preUpdate: b, update: v, preRender: y, render: E, postRender: P } = d, M = () => {
    const $ = Wn.useManualTiming, S = $ ? i.timestamp : performance.now();
    a = !1, $ || (i.delta = l ? 1e3 / 60 : Math.max(Math.min(S - i.timestamp, Mk), 1)), i.timestamp = S, i.isProcessing = !0, m.process(i), p.process(i), g.process(i), b.process(i), v.process(i), y.process(i), E.process(i), P.process(i), i.isProcessing = !1, a && n && (l = !1, e(M));
  }, j = () => {
    a = !0, l = !0, i.isProcessing || e(M);
  };
  return { schedule: f, cancel: ($) => {
    for (let S = 0; S < _d.length; S++)
      d[_d[S]].cancel($);
  }, state: i, steps: d };
}
const Ku = /* @__PURE__ */ zv(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Xt, !0, Et), et = Ku.schedule, An = Ku.cancel, Sd = Ku.steps, Pk = (e) => {
  const n = ({ timestamp: i }) => e(i);
  return {
    start: (i = !0) => et.update(n, i),
    stop: () => An(n),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => Et.isProcessing ? Et.timestamp : mt.now()
  };
}, Yi = (e) => Math.round(e * 1e5) / 1e5, Hv = (e) => (n) => typeof n == "string" && n.startsWith(e), Lk = /* @__PURE__ */ Hv("--"), Tk = /* @__PURE__ */ Hv("var(--"), _l = (e) => Tk(e) ? Ak.test(e.split("/*")[0].trim()) : !1, Ak = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function $d(e) {
  return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--");
}
const Yu = (e) => typeof e == "number", Uv = {
  test: Yu,
  parse: parseFloat,
  transform: (e) => e
}, ra = {
  test: Yu,
  parse: parseFloat,
  transform: (e) => ks(0, 1, e)
}, $o = {
  test: Yu,
  parse: parseFloat,
  transform: (e) => e,
  default: 1
}, Wv = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu, Rk = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu, Qu = (e, n) => (i) => !!(typeof i == "string" && Rk.test(i) && i.startsWith(e) || n && i != null && Object.prototype.hasOwnProperty.call(i, n)), Gv = (e, n, i) => (a) => {
  if (typeof a != "string")
    return a;
  const [l, o, d, f] = a.match(Wv);
  return {
    [e]: parseFloat(l),
    [n]: parseFloat(o),
    [i]: parseFloat(d),
    alpha: f !== void 0 ? parseFloat(f) : 1
  };
}, Cd = {
  test: (e) => typeof e == "number",
  parse: parseFloat,
  transform: (e) => Math.round(ks(0, 255, e))
}, Kv = ({ red: e, green: n, blue: i, alpha: a = 1 }) => "rgba(" + Cd.transform(e) + ", " + Cd.transform(n) + ", " + Cd.transform(i) + ", " + Yi(ra.transform(a)) + ")", Hi = {
  test: /* @__PURE__ */ Qu("rgb", "red"),
  parse: /* @__PURE__ */ Gv("red", "green", "blue"),
  transform: Kv
}, Co = (e, n, i) => {
  const a = e.substring(1 + n * i, 1 + (n + 1) * i);
  return i > 1 ? a : a + a;
};
function Nk(e) {
  const n = e.length > 5 ? 2 : 1, i = Co(e, 3, n);
  return {
    red: parseInt(Co(e, 0, n), 16),
    green: parseInt(Co(e, 1, n), 16),
    blue: parseInt(Co(e, 2, n), 16),
    alpha: i ? parseInt(i, 16) / 255 : 1
  };
}
const Zd = {
  test: /* @__PURE__ */ Qu("#"),
  parse: Nk,
  transform: Kv
}, fa = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
  test: (n) => typeof n == "string" && n.endsWith(e) && n.split(" ").length === 1,
  parse: parseFloat,
  transform: (n) => `${n}${e}`
}), hs = /* @__PURE__ */ fa("deg"), ss = /* @__PURE__ */ fa("%"), Ce = /* @__PURE__ */ fa("px"), jk = /* @__PURE__ */ fa("vh"), Ik = /* @__PURE__ */ fa("vw"), Ah = {
  ...ss,
  parse: (e) => ss.parse(e) / 100,
  transform: (e) => ss.transform(e * 100)
}, Ui = {
  test: /* @__PURE__ */ Qu("hsl", "hue"),
  parse: /* @__PURE__ */ Gv("hue", "saturation", "lightness"),
  transform: ({ hue: e, saturation: n, lightness: i, alpha: a = 1 }) => "hsla(" + Math.round(e) + ", " + ss.transform(Yi(n)) + ", " + ss.transform(Yi(i)) + ", " + Yi(ra.transform(a)) + ")"
}, bs = {
  test: (e) => Hi.test(e) || Zd.test(e) || Ui.test(e),
  parse: (e) => Hi.test(e) ? Hi.parse(e) : Ui.test(e) ? Ui.parse(e) : Zd.parse(e),
  transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? Hi.transform(e) : Ui.transform(e),
  getAnimatableNone: (e) => {
    const n = bs.parse(e);
    return n.alpha = 0, bs.transform(n);
  }
}, Dk = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/, Ok = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;
function Vk(e) {
  return isNaN(e) && typeof e == "string" && Xv(e);
}
const Yv = "number", Qv = "color", Bk = "var", Fk = "var(", Rh = "${}", qk = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;
function Xv(e) {
  const n = e.toString();
  return Dk.test(n) || Ok.test(n);
}
function tr(e) {
  const n = e.toString(), i = [], a = {
    color: [],
    number: [],
    var: []
  }, l = [];
  let o = 0;
  const f = n.replace(qk, (m) => (bs.test(m) ? (a.color.push(o), l.push(Qv), i.push(bs.parse(m))) : m.startsWith(Fk) ? (a.var.push(o), l.push(Bk), i.push(m)) : (a.number.push(o), l.push(Yv), i.push(parseFloat(m))), ++o, Rh)).split(Rh);
  return { values: i, split: f, indexes: a, types: l };
}
function zk(e) {
  return tr(e).values;
}
function Sl({ split: e, types: n }) {
  const i = e.length;
  return (a) => {
    let l = "";
    for (let o = 0; o < i; o++)
      if (l += e[o], a[o] !== void 0) {
        const d = n[o];
        d === Yv ? l += Yi(a[o]) : d === Qv ? l += bs.transform(a[o]) : l += a[o];
      }
    return l;
  };
}
function Hk(e) {
  return Sl(tr(e));
}
const Uk = (e, n) => typeof e == "number" ? n != null && n.trim().endsWith("/") ? e : 0 : bs.test(e) ? bs.getAnimatableNone(e) : e;
function Wk(e) {
  const n = tr(e);
  return Sl(n)(n.values.map((a, l) => Uk(a, n.split[l])));
}
const is = {
  test: Vk,
  parse: zk,
  createTransformer: Hk,
  getAnimatableNone: Wk
};
function Ed(e, n, i) {
  return i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6 ? e + (n - e) * 6 * i : i < 1 / 2 ? n : i < 2 / 3 ? e + (n - e) * (2 / 3 - i) * 6 : e;
}
function Gk({ hue: e, saturation: n, lightness: i, alpha: a }) {
  e /= 360, n /= 100, i /= 100;
  let l = 0, o = 0, d = 0;
  if (!n)
    l = o = d = i;
  else {
    const f = i < 0.5 ? i * (1 + n) : i + n - i * n, m = 2 * i - f;
    l = Ed(m, f, e + 1 / 3), o = Ed(m, f, e), d = Ed(m, f, e - 1 / 3);
  }
  return {
    red: Math.round(l * 255),
    green: Math.round(o * 255),
    blue: Math.round(d * 255),
    alpha: a
  };
}
function Qo(e, n) {
  return (i) => i > 0 ? n : e;
}
const vt = (e, n, i) => e + (n - e) * i, Kk = (e, n) => (i) => vt(e, n, i), Md = (e, n, i) => {
  const a = e * e, l = i * (n * n - a) + a;
  return l < 0 ? 0 : Math.sqrt(l);
}, Yk = [Zd, Hi, Ui], Qk = (e) => Yk.find((n) => n.test(e));
function Nh(e) {
  const n = Qk(e);
  if (!n)
    return !1;
  let i = n.parse(e);
  return n === Ui && (i = Gk(i)), i;
}
const jh = (e, n) => {
  const i = Nh(e), a = Nh(n);
  if (!i || !a)
    return Qo(e, n);
  const l = { ...i };
  return (o) => (l.red = Md(i.red, a.red, o), l.green = Md(i.green, a.green, o), l.blue = Md(i.blue, a.blue, o), l.alpha = vt(i.alpha, a.alpha, o), Hi.transform(l));
}, Jd = /* @__PURE__ */ new Set(["none", "hidden"]);
function Xk(e, n) {
  return Jd.has(e) ? (i) => i <= 0 ? e : n : (i) => i >= 1 ? n : e;
}
function Xu(e) {
  return typeof e == "number" ? Kk : typeof e == "string" ? _l(e) ? Qo : bs.test(e) ? jh : ew : Array.isArray(e) ? Zv : typeof e == "object" ? bs.test(e) ? jh : Zk : Qo;
}
function Zv(e, n) {
  const i = [...e], a = i.length, l = e.map((o, d) => Xu(o)(o, n[d]));
  return (o) => {
    for (let d = 0; d < a; d++)
      i[d] = l[d](o);
    return i;
  };
}
function Zk(e, n) {
  const i = { ...e, ...n }, a = {};
  for (const l in i)
    e[l] !== void 0 && n[l] !== void 0 && (a[l] = Xu(e[l])(e[l], n[l]));
  return (l) => {
    for (const o in a)
      i[o] = a[o](l);
    return i;
  };
}
function Jk(e, n) {
  const i = [], a = { color: 0, var: 0, number: 0 };
  for (let l = 0; l < n.values.length; l++) {
    const o = n.types[l], d = e.indexes[o][a[o]], f = e.values[d] ?? 0;
    i[l] = f, a[o]++;
  }
  return i;
}
const ew = (e, n) => {
  const i = tr(e), a = tr(n);
  return i.indexes.var.length === a.indexes.var.length && i.indexes.color.length === a.indexes.color.length && i.indexes.number.length >= a.indexes.number.length ? Jd.has(e) && !a.values.length || Jd.has(n) && !i.values.length ? Xk(e, n) : ta(Zv(Jk(i, a), a.values), Sl(a)) : Qo(e, n);
}, Ih = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function tw(e, n) {
  const i = Ih.exec(e);
  if (!i)
    return;
  const a = Ih.exec(n);
  if (!a || i[2] !== a[2])
    return;
  const l = i[2], o = parseFloat(i[1]), d = parseFloat(a[1]);
  return (f) => Yi(vt(o, d, f)) + l;
}
function Zu(e, n, i) {
  if (typeof e == "number" && typeof n == "number" && typeof i == "number")
    return vt(e, n, i);
  if (typeof e == "string" && typeof n == "string") {
    const l = tw(e, n);
    if (l)
      return l;
  }
  return Xu(e)(e, n);
}
function nw(e, n, i) {
  const a = [], l = Wn.mix || Zu, o = e.length - 1;
  for (let d = 0; d < o; d++) {
    let f = (i == null ? void 0 : i(e[d], e[d + 1])) || l(e[d], e[d + 1]);
    if (n) {
      const m = Array.isArray(n) ? n[d] || Xt : n;
      f = ta(m, f);
    }
    a.push(f);
  }
  return a;
}
function sw(e, n, { clamp: i = !0, ease: a, mixer: l } = {}) {
  const o = e.length;
  if (o === 1)
    return () => n[0];
  if (o === 2 && n[0] === n[1])
    return () => n[1];
  const d = e[0] === e[1];
  e[0] > e[o - 1] && (e = [...e].reverse(), n = [...n].reverse());
  const f = nw(n, a, l), m = f.length, p = (g) => {
    if (d && g < e[0])
      return n[0];
    let b = 0;
    if (m > 1)
      for (; b < e.length - 2 && !(g < e[b + 1]); b++)
        ;
    const v = /* @__PURE__ */ Ko(e[b], e[b + 1], g);
    return f[b](v);
  };
  return i ? (g) => p(ks(e[0], e[o - 1], g)) : p;
}
function Jv(e) {
  const n = [0], i = e.length - 1;
  for (let a = 1; a <= i; a++)
    n.push(a / i);
  return n;
}
function iw(e, n) {
  return e.map((i) => i * n);
}
function rw(e, n) {
  return e.map(() => n || Hu).splice(0, e.length - 1);
}
function vs(e) {
  return aw(e, Zu, sw);
}
function aw({ duration: e = 300, keyframes: n, times: i, ease: a = "easeInOut", mixer: l }, o, d) {
  const f = typeof n[0] == "number" ? void 0 : l, m = /* @__PURE__ */ Uu(a) ? a.map(sa) : sa(a) || Hu, p = {
    done: !1,
    value: n[0]
  };
  let g = d ? -1 : 0;
  if (d && !f) {
    for (let E = 1; E < n.length; E++)
      if (n[E] !== n[E - 1]) {
        if (g >= 0) {
          g = -2;
          break;
        }
        g = E - 1;
      }
  }
  const b = i && i.length === n.length ? i : Jv(n);
  if (g >= 0 || !d) {
    const E = b[g] * e, P = b[g + 1] * e, M = n[g], j = n[g + 1], k = Array.isArray(m) ? m[g] : m, $ = (Wn.mix || o)(M, j), S = n.length - 2;
    return {
      calculatedDuration: e,
      next: (L) => (p.value = g && L < E ? $(0) : g < S && (L >= P || !e) ? typeof j == "number" ? j : $(1) : $(k(L >= P || !e ? 1 : L <= E ? 0 : (L - E) / (P - E))), p.done = L >= e, p)
    };
  }
  const v = iw(b, e), y = d(v, n, {
    ease: Array.isArray(m) ? m : rw(n, m),
    mixer: f
  });
  return {
    calculatedDuration: e,
    next: (E) => (p.value = y(E), p.done = E >= e, p)
  };
}
const ow = {
  decay: ia,
  inertia: ia,
  spring: er
};
function ey(e, n) {
  const { type: i } = e;
  typeof i == "string" && (e.type = i === "tween" || i === "keyframes" ? n : ow[i]);
}
function No(e, n) {
  var b;
  const { options: i } = e;
  ey(i, vs);
  const { type: a, repeat: l = 0, repeatDelay: o = 0, repeatType: d, velocity: f = 0 } = i;
  let { keyframes: m } = i;
  const p = a || vs;
  if (n && p === vs && d !== "mirror") {
    Dh(e, i.duration ?? 300, l, o), e.generator = void 0, e.mixKeyframes = void 0;
    return;
  }
  if (e.mixKeyframes = void 0, p !== vs && typeof m[0] != "number") {
    const v = ((b = i.mixer) == null ? void 0 : b.call(i, m[0], m[1])) || Zu(m[0], m[1]);
    e.mixKeyframes = (y) => v(y / 100), m = [0, 100];
  }
  const g = p(m === i.keyframes ? i : { ...i, keyframes: m });
  d === "mirror" && (e.mirroredGenerator = p({
    ...i,
    keyframes: [...m].reverse(),
    velocity: -f
  })), g.calculatedDuration === null && (g.calculatedDuration = wl(g)), Dh(e, g.calculatedDuration, l, o), e.generator = g;
}
function Dh(e, n, i, a) {
  e.calculatedDuration = n, e.resolvedDuration = n + a, e.totalDuration = e.resolvedDuration * (i + 1) - a;
}
function ty(e, n, i) {
  const { generator: a, totalDuration: l, mixKeyframes: o, mirroredGenerator: d, resolvedDuration: f } = e, { keyframes: m, repeat: p, repeatType: g, repeatDelay: b } = e.options;
  if (i) {
    const P = e.delayState || (e.delayState = {
      done: !1,
      value: void 0
    });
    return P.value = m[0], P;
  }
  let v = n, y = a;
  if (p) {
    const P = Math.min(n, l) / f;
    let M = Math.floor(P), j = P % 1;
    !j && P >= 1 && (j = 1), j === 1 && M--, M = Math.min(M, p + 1), M % 2 && (g === "reverse" ? (j = 1 - j, b && (j -= b / f)) : g === "mirror" && (y = d)), v = ks(0, 1, j) * f;
  }
  const E = y.next(v);
  return o && (E.value = o(E.value)), E;
}
const lw = 40, cw = (e, n) => n - e > lw && !Wn.useManualTiming ? n : e;
function ny(e, n) {
  return {
    kind: e,
    animation: n,
    timestamp: mt.now(),
    frameTimestamp: Et.timestamp,
    frameIsProcessing: Et.isProcessing
  };
}
function dw(e, n, i) {
  const a = globalThis.__MOTION_INSPECT__;
  if (a)
    try {
      a({
        ...ny("animation-start", e),
        options: i ? { ...n, ...i } : n
      });
    } catch {
    }
}
function uw(e, n) {
  const i = globalThis.__MOTION_INSPECT__;
  if (i)
    try {
      i({
        ...ny("layout-animation-start", e),
        node: n
      });
    } catch {
    }
}
class sy {
  constructor() {
    this.isResolved = !1;
  }
  get finished() {
    return this._finished || (this._finished = this.isResolved ? Promise.resolve() : new Promise((n) => {
      this._resolve = n;
    }));
  }
  /** @internal */
  updateFinished() {
    this._finished = this._resolve = void 0, this.isResolved = !1;
  }
  /** @internal */
  notifyFinished() {
    var n;
    this.isResolved = !0, (n = this._resolve) == null || n.call(this);
  }
  /**
   * Allows the animation to be awaited.
   *
   * @deprecated Use `finished` instead.
   */
  then(n, i) {
    return this.finished.then(n, i);
  }
}
const nr = /* @__PURE__ */ new WeakMap(), jo = {}, Kr = /* @__PURE__ */ new Set();
let iy = 0;
const eu = (e, n) => {
  n ? Kr.add(e) : Kr.delete(e), iy = Kr.size;
}, pw = 6;
let ui = /* @__PURE__ */ new Map(), Un = /* @__PURE__ */ new Map();
const Xo = (e) => e.size >= pw, ry = () => Xo(Un) || Xo(ui), fw = (e) => Xo(Un) && Un.has(e) || Xo(ui) && ui.has(e), Zo = /* @__PURE__ */ new Set();
let pi = 1e3 / 60, Yr = pi, Jo = 0, el = 0, li = 0, Qr = 0, Eo = 0, tu = 0, Xr = 0, zr;
const mw = () => Qr = performance.now(), nu = 4, ay = () => {
  const e = performance.now();
  if (!li || e - Qr > 500)
    return Xr = 0;
  tu += Math.max(e - Xr - nu - 1, 0), Xr = e, setTimeout(ay, nu);
}, tl = { computer: 2e3, touch: 100, max: 500 };
let Oh;
const oy = () => typeof matchMedia < "u" && (Oh || (Oh = matchMedia("(pointer:coarse)"))).matches, su = (e) => Math.max(Un.size, ui.size) > e, ly = () => su(oy() ? tl.touch : tl.computer), Vh = (e) => Yr > pi * e && Jo > (su(tl.max) && oy() ? su(tl.max * 2) ? 1 / 0 : pi : Math.max(pi, el) / 4);
let $l = !1, nl = 0, iu = 0, ru = 30;
const hw = (e) => e.schedule(!0), au = (e) => {
  $l = e, nl = 12, iu = 0, e ? (Zo.forEach(hw), Zo.clear()) : Kr.forEach(cy);
}, gw = () => {
  const { timestamp: e } = Et;
  if (li && e - li < 500 && (Yr += (Math.min(e - li, 100) - Yr) * 0.1, Jo += (Math.max(tu - Eo, 0) - Jo) * 0.1, el += (Eo - el) * 0.1, pi = Math.max(4, Math.min(pi, Yr))), li = e, tu = 0, Eo = (Qr = performance.now()) - e, !zr && typeof MessageChannel < "u" && typeof requestAnimationFrame < "u") {
    const n = new MessageChannel();
    zr = n.port2, n.port1.onmessage = () => {
      Eo += performance.now() - Qr, requestAnimationFrame(mw);
    };
  }
  Xr || (Xr = Qr, setTimeout(ay, nu)), zr == null || zr.postMessage(0), !(nl && --nl) && ($l ? Vh(1.1) ? iu = 0 : ++iu >= ru && (ru *= 2, au(!1)) : Vh(1.25) ? au(!0) : Kr.forEach(cy));
}, Ju = (e) => !!(jo.mark = vw) && ry() && !$l && ly() && !!Zo.add(e), cy = (e) => e.isScrolling || Ju(e) && e.demote(!0), sl = (e) => Zo.delete(e), dy = () => {
  ui = Un, Un = /* @__PURE__ */ new Map(), ui.forEach((e, n) => {
    var i;
    return ((i = e == null ? void 0 : e.animation) == null ? void 0 : i.state) === "running" && Un.set(n, e);
  }), ry() && ly() ? gw() : (au(!0), $l = !1, nl = li = Jo = el = 0, Yr = pi = 1e3 / 60, ru = 30), ui.size ? et.postRender(dy) : li = 0;
}, vw = (e, n) => {
  if (Un.has(e)) {
    n && Un.set(e, n);
    return;
  }
  Un.size || et.postRender(dy), Un.set(e, n);
};
class yw extends sy {
  constructor(n, i, a, l, o) {
    super(), this.parent = n, this.options = i, this.value = a, this.plan = l, this.onDone = o, this.name = i.name, this.calculatedDuration = this.resolvedDuration = this.totalDuration = 0, this.stop = () => bw(this);
  }
  /**
   * Set the value, and call the transition's onUpdate.
   */
  update(n) {
    var i, a;
    this.value.set(n), (a = (i = this.plan.transition).onUpdate) == null || a.call(i, n);
  }
  /**
   * Keyframes are resolved: work out the generator and durations.
   */
  init() {
    this.resolver = void 0, !this.isStopped && (this.isReady = !0, this.composition && (this.canAccelerate = this.composition.canAccelerate(this.options)), No(this, this.canAccelerate), this.parent.onTrackReady(this), this.composition && this.parent.state === "running" && uy(this));
  }
  /**
   * Its time in ms, delay included: the shared clock's, or where a
   * native scroll timeline has it.
   */
  at(n) {
    var i;
    return (this.scrollTimeline && ((i = this.group) == null ? void 0 : i.scrollTime(this))) ?? vy(this.parent, this, kw(this.parent, n));
  }
  sampleAt(n, i) {
    return this.sampleTime(this.at(n), i);
  }
  /**
   * Its value at a time in ms, delay included. Past its end that's its
   * final keyframe, unless `sampled`, which reads its generator there
   * too.
   */
  sampleTime(n, i, a) {
    this.generator || No(this);
    const { options: l, totalDuration: o } = this;
    return n -= l.delay || 0, !a && n >= o && l.type !== ia ? xl(l.keyframes, l, i ? void 0 : l.finalKeyframe) : ty(this, Math.max(n, 0), n < 0).value;
  }
  /**
   * Whether its group runs it on the compositor.
   */
  isAccelerated() {
    const { group: n } = this;
    return n && !n.isJS && this.canAccelerate && !this.isDone && n.tracks.has(this);
  }
  /**
   * A `transform` moves from WAAPI to the main thread, while too many
   * elements repaint.
   */
  demote() {
    var i;
    const { parent: n } = this;
    this.native && (by(n, this), this.generator || No(this), n.state === "running" && ((i = n.driver) == null || i.start()));
  }
  /**
   * And back, from where the clock has it. One that follows a timeline
   * from the main thread stays there, as WAAPI would run it on a clock.
   */
  schedule() {
    const { parent: n, pooled: i } = this;
    if (!(this.native || this.isDone || this.isStopped || n.isStopped || n.isCancelled || n.unfollow || !i))
      try {
        const a = my(this, ...i);
        a.playbackRate = n.playbackSpeed, ou(n, a);
      } catch {
      }
  }
  /**
   * Write where the compositor has it, and its velocity, to the value.
   */
  sync() {
    hy(this, (n) => this.sampleAt(n, !0));
  }
  /**
   * What a group of animations holds for this value: the shared animation, while
   * the value plays in it.
   */
  get grouped() {
    return this.parent;
  }
  /**
   * The value now, while WAAPI plays it and doesn't set it.
   */
  liveValue() {
    return this.native && !this.isDone || this.isAccelerated() ? this.sampleAt(mt.now()) : void 0;
  }
  get state() {
    return this.isDone ? "finished" : this.isStopped ? "idle" : this.parent.state;
  }
  get startTime() {
    return this.parent.startTime;
  }
  get speed() {
    return this.parent.playbackSpeed;
  }
  set speed(n) {
    this.parent.speed = n;
  }
  /**
   * Finish this value now, at its end, or played backwards, its start.
   * Inertia has no target to end at, only where it is by now.
   */
  complete() {
    this.isDone || (this.update(this.options.type === ia ? this.sampleAt(mt.now()) : tp(this)), ep(this));
  }
}
function uy(e) {
  np(e.parent, mt.now());
  const n = e.group = e.composition.join(e);
  n.isJS || n.schedule(!1);
}
function ep(e) {
  var a, l;
  const { parent: n, group: i } = e;
  e.isDone || n.numDone++, e.isDone = !0, e.notifyFinished(), e.onDone(), e.pooled && sl(e), (l = (a = e.plan.transition).onComplete) == null || l.call(a), i && !i.isFinishing && i.release(e), (e.native || i) && xy(n);
}
function tp(e) {
  const { options: n } = e;
  return xl(n.keyframes, n, n.finalKeyframe, e.parent.playbackSpeed);
}
function bw(e) {
  var n, i, a;
  e.isStopped || (e.parent.state === "idle" || ((i = (n = e.options).onStop) == null || i.call(n)), e.isStopped = !0, (a = e.resolver) == null || a.cancel(), ky(e), Pw(e.parent, e));
}
class xw extends sy {
  constructor(n) {
    super(), this.state = "idle", this.playbackSpeed = 1, this.tracks = [], this.startTime = this.holdTime = null, this.calculatedDuration = this.totalDuration = this.currentTime = this.numPending = this.numDone = this.numOut = 0, this.options = { driver: n }, this.stop = () => this.stopAnimation();
  }
  updateTime(n) {
    this.currentTime = this.holdTime ?? Math.round(n - this.startTime) * this.playbackSpeed;
  }
  /**
   * Add a value. Its track joins the clock once init() is called with
   * its keyframes resolved.
   */
  add(n, i, a, l) {
    const o = new yw(this, n, i, a, l);
    return this.tracks.push(o), this.numPending++, o;
  }
  onTrackReady(n, i = n) {
    var f;
    dw(i, n.options), this.numPending--, (f = this.js) == null || f.start();
    const { calculatedDuration: a, totalDuration: l, options: o } = n;
    a > this.calculatedDuration && (this.calculatedDuration = a);
    const d = l + (o.delay || 0);
    d > this.totalDuration && (this.totalDuration = d);
  }
  /**
   * Start the clock, once every value is added.
   */
  start() {
    Sw(this), this.options.autoplay === !1 ? $w(this) : Cw(this), _w(this, (n) => ou(this, n));
  }
  /**
   * Play a track on WAAPI, pooled with the animation's other WAAPI values:
   * the shared animation controls each one directly, with timing worked out once
   * for the plan.
   */
  pool(n, i, a) {
    if (n.name === "transform" && !a[0].pseudoElement && (n.pooled = [i, a], Ju(n)))
      return n.init();
    n.resolver = void 0;
    const l = ww(n, a);
    let o;
    l && (nn == null ? void 0 : nn[0]) === this && nn[1] === i && nn[2] === l ? (nn[4][n.name] = n.options.keyframes, o = nn[3], il.set(o, (il.get(o) || 1) + 1), o.effect.setKeyframes(nn[4]), Cl(n.native = o, n)) : (o = my(n, i, a), l && o.effect.setKeyframes && (nn || queueMicrotask(() => nn = void 0), nn = [this, i, l, o, fy]));
    const { duration: d, iterations: f } = a[0];
    n.calculatedDuration = n.resolvedDuration = d, n.totalDuration = d * f, n.isReady = !0, this.onTrackReady(n), ou(this, o);
  }
  /**
   * Run the clock again, for values that move to the main thread.
   */
  get js() {
    return this.isOffloaded ? this.driver : void 0;
  }
  tick(n) {
    var P, M;
    if (this.startTime === null)
      return;
    np(this, n);
    const { playbackSpeed: i, holdTime: a, totalDuration: l, tracks: o } = this;
    i && (this.startTime = Math.min(this.startTime, i > 0 ? n : n - l / i)), this.updateTime(n);
    const d = this.currentTime, f = i >= 0, m = a === null, p = this.state === "finished" && m, g = this.state === "running" && m, b = yy(this);
    let v = this.numPending, y = 0, E = !1;
    for (let j = 0; j < o.length; j++) {
      const k = o[j];
      if (k.isDone || k.isStopped || !k.isReady)
        continue;
      const { options: $ } = k, S = $.delay || 0, L = k.totalDuration, R = vy(this, k, d, b) - (f ? S : -S), C = f ? R < 0 : R > L, N = p ? L : Math.max(R, 0);
      if (E || (E = !0, this.currentTime = N), k.native || !p && !this.isCancelling && k.isAccelerated()) {
        v++, y++;
        continue;
      }
      if (C && !p && ((M = (P = k.value).get) == null ? void 0 : M.call(P)) === $.keyframes[0] && !k.plan.transition.onUpdate && !k.value.passiveEffect) {
        v++;
        continue;
      }
      k.generator || No(k);
      const H = ty(k, N, C);
      let { value: A } = H;
      const T = !C && (f ? k.calculatedDuration < 1 / 0 ? N >= L : H.done : N <= 0), z = p || g && T;
      z && $.type !== ia && (A = tp(k)), k.update(A), z ? ep(k) : v++;
    }
    this.numOut && (this.tracks = o.filter((j) => !j.isStopped), this.numOut = 0), this.isOffloaded = v > 0 && v === y, !v && (g || p) && this.finish();
  }
  finish() {
    rl(this, "finished"), xy(this);
  }
  stopAnimation() {
    for (const n of this.tracks)
      n.isStopped || wy(this, n);
    this.isStopped = !0, Ew(this), this.state !== "idle" && (rl(this), py(this, "onStop")), Mw(this);
  }
}
function kw(e, n) {
  return e.holdTime ?? Math.round((n - e.startTime) * e.playbackSpeed * 1e4) / 1e4;
}
function py(e, n) {
  var i, a;
  for (const l of e.tracks)
    l.isStopped || ((a = (i = l.options)[n]) == null || a.call(i));
}
let nn, fy;
const ww = ({ name: e, plan: n, options: { delay: i, times: a, keyframes: l } }, [o, d]) => e !== "transform" && e !== "opacity" || o.pseudoElement || d || a ? "" : [
  o.duration,
  o.easing,
  o.iterations,
  o.direction,
  i,
  /**
   * Keyframe counts that differ would be spaced by the
   * browser over both, and a scroll timeline flattens the
   * easing of only some values.
   */
  l.length,
  n.base.allowFlatten
] + "", il = /* @__PURE__ */ new WeakMap();
function my(e, n, [i, a]) {
  const { name: l, keyframes: o, times: d, delay: f } = e.options, m = fy = {
    [l]: o
  };
  d && (m.offset = d), a && (m.easing = a);
  const p = mk(n, m, { ...i, delay: f });
  return Cl(e.native = p, e), p;
}
function ou(e, n) {
  if (e.isCancelled)
    return n.cancel();
  e.startTime !== null && (e.state === "paused" ? (n.pause(), n.currentTime = e.holdTime ?? 0) : (n.startTime = np(e, mt.now()), e.holdTime === null || (n.currentTime = e.holdTime)));
}
function np(e, n) {
  return e.startTime === e.pendingStartTime && (e.startTime = cw(e.startTime, n)), e.pendingStartTime = void 0, e.startTime;
}
function _w(e, n, i) {
  for (const a of e.tracks) {
    const { native: l } = a;
    l && !a.isStopped && !a.isScrolling && n(l, a);
  }
}
function hy(e, n) {
  const i = mt.now(), { state: a, playbackSpeed: l } = e.parent, o = n(i);
  return e.value.setWithVelocity(a === "running" && l ? n(i - Yd) : o, o, Yd), o;
}
const gy = (e, n) => e.sampleTime(e.at(n), !1, !0);
function vy(e, { calculatedDuration: n, options: i }, a, l = yy(e)) {
  return l ? a * (n + (i.delay || 0)) / l : a;
}
function yy(e) {
  return e.unfollow && /* @__PURE__ */ rn(e.iterationDuration);
}
function by(e, n) {
  const i = n.native, a = n.options.pseudoElement;
  n.native = void 0, Cl(i, n, !1), (nn == null ? void 0 : nn[3]) === i && (nn = void 0);
  const l = (il.get(i) || 1) - 1, o = l > 0;
  if (o && il.set(i, l), o && i.effect.setKeyframes(i.effect.getKeyframes().map(({ [n.name]: d, ...f }) => f)), !n.isDone && e.startTime !== null) {
    const d = hy(n, (f) => gy(n, f));
    a || _y(n, d);
  }
  a || o || i.cancel();
}
function xy(e) {
  e.numDone < e.tracks.length - e.numOut || (e.startTime !== null && (e.currentTime = e.playbackSpeed < 0 ? 0 : e.totalDuration, rl(e, "finished")), e.isInterrupted || e.notifyFinished());
}
function Sw(e) {
  const { driver: n = Pk, startTime: i } = e.options;
  e.driver || (e.driver = n((l) => {
    var o;
    e.tick(l), e.isOffloaded && ((o = e.driver) == null || o.stop());
  })), py(e, "onPlay");
  const a = e.driver.now();
  e.state === "finished" ? (e.updateFinished(), e.startTime = a + (e.playbackSpeed < 0 ? e.calculatedDuration : 0)) : e.holdTime !== null ? e.startTime = a - e.holdTime / (e.playbackSpeed || 1) : e.startTime || (e.startTime = i ?? (e.pendingStartTime = a)), e.holdTime = null, e.state = "running", e.driver.start();
}
function $w(e) {
  e.state = "paused", e.updateTime(mt.now()), e.holdTime = e.currentTime;
}
function Cw(e, n, i) {
  for (const a of e.tracks) {
    const { group: l } = a;
    !a.composition || !a.isReady || a.isStopped || a.isDone || a.scrollTimeline || uy(a);
  }
}
function ky(e) {
  const { value: n } = e;
  n.animation === e && (n.animation = void 0);
}
function Ew(e) {
  e.tracks.forEach(ky);
}
function Mw(e) {
  var n;
  for (const i of e.tracks)
    (n = i.group) == null || n.release(i);
}
function rl(e, n = "idle") {
  var i;
  e.state = n, (i = e.driver) == null || i.stop(), e.driver = void 0, e.startTime = e.holdTime = null;
}
function wy(e, n) {
  if (n.pooled && sl(n), n.native)
    by(e, n);
  else if (n.isAccelerated())
    n.sync();
  else {
    const i = mt.now();
    n.isReady && !n.isDone && e.startTime !== null && n.value.updatedAt !== i && (n.value.updatedAt = i, n.update(gy(n, i)));
  }
}
function Pw(e, n) {
  var i;
  wy(e, n), (i = n.group) == null || i.release(n), n.isReady || e.numPending--, n.isDone && (n.isDone = !1, e.numDone--), e.isInterrupted = !0, e.numOut++, e.numOut === e.tracks.length && rl(e);
}
function Lw() {
  const e = this.tracks;
  if (Cl(this), !e[0].options.pseudoElement) {
    for (const n of e) {
      const i = tp(n);
      n.update(i), _y(n, i);
    }
    this.cancel();
  }
  e.forEach((n) => n.isStopped || ep(n));
}
const _y = (e, n) => {
  const i = e.value.owner.current;
  i && Yo(i, e.name, n);
};
function Cl(e, n, i = !0) {
  let a = e.tracks || [];
  for (const l of n ? [n] : a)
    l.pooled && eu(l, !!n && i);
  a = n ? a.filter((l) => l !== n).concat(i ? n : []) : [], e.tracks = a.length ? a : void 0, e.onfinish = a.length ? Lw : null;
}
const Tw = {};
function Aw(e, n) {
  const i = /* @__PURE__ */ sk(e);
  return () => Tw[n] ?? i();
}
const ci = (e) => e * 180 / Math.PI, lu = (e) => {
  const n = ci(Math.atan2(e[1], e[0]));
  return cu(n);
}, Rw = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scaleZ: () => 1,
  scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
  rotate: lu,
  rotateZ: lu,
  skewX: (e) => ci(Math.atan(e[1])),
  skewY: (e) => ci(Math.atan(e[2])),
  skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, cu = (e) => (e = e % 360, e < 0 && (e += 360), e), Bh = lu, Fh = (e) => Math.hypot(e[0], e[1]), qh = (e) => Math.hypot(e[4], e[5]), Nw = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: Fh,
  scaleY: qh,
  scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
  scale: (e) => (Fh(e) + qh(e)) / 2,
  rotateX: (e) => cu(ci(Math.atan2(e[6], e[5]))),
  rotateY: (e) => cu(ci(Math.atan2(-e[2], e[0]))),
  rotateZ: Bh,
  rotate: Bh,
  skewX: (e) => ci(Math.atan(e[4])),
  skewY: (e) => ci(Math.atan(e[1])),
  skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function sr(e) {
  return e.includes("scale") ? 1 : 0;
}
function sp(e, n) {
  if (!e || e === "none")
    return sr(n);
  const i = e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
  if (!i)
    return sr(n);
  const a = (i[1] ? Nw : Rw)[n], l = i[2].split(",").map((o) => parseFloat(o));
  return typeof a == "function" ? a(l) : l[a];
}
let du = !1, uu, pu;
function jw(e) {
  du = !0;
  try {
    e();
  } finally {
    du = !1, uu = pu = void 0;
  }
}
const Sy = (e, n) => ((!du || e !== uu) && (uu = e, pu = getComputedStyle(e).transform || "none"), sp(pu, n)), Iw = /* @__PURE__ */ new Set([
  "brightness",
  "contrast",
  "saturate",
  "opacity"
]);
function Dw(e) {
  const [n, i] = e.slice(0, -1).split("(");
  if (n === "drop-shadow")
    return e;
  const [a] = i.match(Wv) || [];
  if (!a)
    return e;
  const l = i.replace(a, "");
  let o = Iw.has(n) ? 1 : 0;
  return a !== i && (o *= 100), n + "(" + o + l + ")";
}
const Ow = /\b([a-z-]*)\(.*?\)/gu, Vw = /* @__PURE__ */ Object.assign({}, is, {
  getAnimatableNone: (e) => {
    const n = e.match(Ow);
    return n ? n.map(Dw).join(" ") : e;
  }
}), Bw = /* @__PURE__ */ Object.assign({}, is, {
  getAnimatableNone: (e) => {
    const n = is.parse(e);
    return is.createTransformer(e)(n.map((a) => typeof a == "number" ? 0 : typeof a == "object" ? { ...a, alpha: 1 } : a));
  }
});
let zh, Hh, Pd;
function ip(e, n) {
  return e === zh && n === Hh || (Pd = (e === "filter" || e === "WebkitFilter" ? Vw : e === "mask" || e === "WebkitMask" ? Bw : is).getAnimatableNone(n), zh = e, Hh = n), Pd;
}
function $y(e) {
  for (let n = 1; n < e.length; n++)
    e[n] ?? (e[n] = e[n - 1]);
}
const xs = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "scaleZ",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], mn = /* @__PURE__ */ new Set([...xs, "pathRotation"]), Uh = (e) => e === Uv || e === Ce, Fw = /* @__PURE__ */ new Set(["x", "y", "z"]), qw = /* @__PURE__ */ xs.filter((e) => !Fw.has(e));
function zw(e) {
  const n = [];
  return qw.forEach((i) => {
    const a = e.getValue(i);
    if (a !== void 0) {
      const l = a.get(), o = sr(i);
      if (l === o)
        return;
      n.push([i, l]), a.set(o);
    }
  }), n;
}
const Hw = /* @__PURE__ */ new Set(["bottom", "right"]);
function Wh(e, n, i, a, l, o) {
  const d = parseFloat(e);
  if (!isNaN(d))
    return d;
  const { min: f, max: m } = n()[i], p = m - f;
  return o === "border-box" ? p : p - parseFloat(a) - parseFloat(l);
}
const Gh = ({ transform: e }) => sp(e, "x"), Kh = ({ transform: e }) => sp(e, "y"), Ld = {
  // Dimensions
  width: ({ width: e, paddingLeft: n = "0", paddingRight: i = "0", boxSizing: a }, l) => Wh(e, l, "x", n, i, a),
  height: ({ height: e, paddingTop: n = "0", paddingBottom: i = "0", boxSizing: a }, l) => Wh(e, l, "y", n, i, a),
  top: ({ top: e }) => parseFloat(e),
  left: ({ left: e }) => parseFloat(e),
  bottom: ({ top: e }, n) => {
    const { y: i } = n();
    return parseFloat(e) + (i.max - i.min);
  },
  right: ({ left: e }, n) => {
    const { x: i } = n();
    return parseFloat(e) + (i.max - i.min);
  },
  // Transform, including translate longform names
  x: Gh,
  y: Kh,
  translateX: Gh,
  translateY: Kh
}, fi = /* @__PURE__ */ new Set();
let fu = !1, mu = !1, Uw = !1;
function Ww() {
  if (mu) {
    const e = [], n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
    fi.forEach((l) => {
      l.needsMeasurement && (e.push(l), n.add(l.element), Hw.has(l.name) && i.add(l.element));
    });
    const a = /* @__PURE__ */ new Map();
    i.forEach((l) => {
      const o = zw(l);
      o.length && (a.set(l, o), l.render());
    }), e.forEach((l) => l.measureInitialState()), n.forEach((l) => {
      l.render();
      const o = a.get(l);
      o && o.forEach(([d, f]) => {
        var m;
        (m = l.getValue(d)) == null || m.set(f);
      });
    }), e.forEach((l) => l.measureEndState()), e.forEach((l) => {
      l.suspendedScrollY !== void 0 && window.scrollTo(0, l.suspendedScrollY);
    });
  }
  mu = !1, fu = !1, fi.forEach((e) => e.complete(Uw)), fi.clear();
}
function Gw() {
  jw(() => fi.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (mu = !0);
  }));
}
function Kw(e, n, i) {
  if (typeof e == "string") {
    if (Bu(e) || Fu(e))
      return parseFloat(e);
    if (!is.test(e) && is.test(i))
      return ip(n, i);
  }
  return e ?? void 0;
}
function Yw(e, n, i, a) {
  e.setCurrent(n), a && (i != null && i.latestValues) && (i.latestValues[a] = n);
}
class Cy {
  constructor(n, i, a, l, o, d = !1) {
    this.state = "pending", this.needsMeasurement = !1, this.unresolvedKeyframes = [...n], this.onComplete = i, this.name = a, this.motionValue = l, this.element = o, this.isAsync = d;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (fi.add(this), fu || (fu = !0, et.read(Gw), et.resolveKeyframes(Ww))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: n, name: i, element: a, motionValue: l } = this;
    if (n[0] === null) {
      const o = l == null ? void 0 : l.get(), d = n[n.length - 1];
      if (o !== void 0)
        n[0] = o;
      else if (a && i) {
        const f = Kw(a.readValue(i, d), i, d);
        f !== void 0 && (n[0] = f);
      }
      if (n[0] === void 0 && (n[0] = d), l && o === void 0) {
        const f = n[0];
        n.some((m) => m !== null && m !== f) ? Yw(l, f, a, i) : l.set(f);
      }
    }
    $y(n);
  }
  measureInitialState() {
  }
  measureEndState() {
  }
  complete(n = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, n), fi.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (fi.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const aa = (e, n) => n && typeof e == "number" ? n.transform(e) : e, Yh = {
  test: (e) => typeof e == "number",
  parse: parseFloat,
  transform: Math.round
}, Ey = {
  rotate: hs,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: hs,
  rotateX: hs,
  rotateY: hs,
  rotateZ: hs,
  scale: $o,
  scaleX: $o,
  scaleY: $o,
  scaleZ: $o,
  skew: hs,
  skewX: hs,
  skewY: hs,
  distance: Ce,
  translateX: Ce,
  translateY: Ce,
  translateZ: Ce,
  x: Ce,
  y: Ce,
  z: Ce,
  perspective: Ce,
  transformPerspective: Ce,
  opacity: ra,
  originX: Ah,
  originY: Ah,
  originZ: Ce
}, Qi = /* @__PURE__ */ Object.assign({
  // Border props
  borderWidth: Ce,
  borderTopWidth: Ce,
  borderRightWidth: Ce,
  borderBottomWidth: Ce,
  borderLeftWidth: Ce,
  borderRadius: Ce,
  borderTopLeftRadius: Ce,
  borderTopRightRadius: Ce,
  borderBottomRightRadius: Ce,
  borderBottomLeftRadius: Ce,
  // Positioning props
  width: Ce,
  maxWidth: Ce,
  height: Ce,
  maxHeight: Ce,
  top: Ce,
  right: Ce,
  bottom: Ce,
  left: Ce,
  inset: Ce,
  insetBlock: Ce,
  insetBlockStart: Ce,
  insetBlockEnd: Ce,
  insetInline: Ce,
  insetInlineStart: Ce,
  insetInlineEnd: Ce,
  // Spacing props
  padding: Ce,
  paddingTop: Ce,
  paddingRight: Ce,
  paddingBottom: Ce,
  paddingLeft: Ce,
  paddingBlock: Ce,
  paddingBlockStart: Ce,
  paddingBlockEnd: Ce,
  paddingInline: Ce,
  paddingInlineStart: Ce,
  paddingInlineEnd: Ce,
  margin: Ce,
  marginTop: Ce,
  marginRight: Ce,
  marginBottom: Ce,
  marginLeft: Ce,
  marginBlock: Ce,
  marginBlockStart: Ce,
  marginBlockEnd: Ce,
  marginInline: Ce,
  marginInlineStart: Ce,
  marginInlineEnd: Ce,
  // Typography
  fontSize: Ce,
  // Misc
  backgroundPositionX: Ce,
  backgroundPositionY: Ce
}, Ey, {
  zIndex: Yh,
  // SVG
  fillOpacity: ra,
  strokeOpacity: ra,
  numOctaves: Yh
}), Qw = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, Qh = {}, hu = (e, n, i = aa(n, Ey[e])) => (Qh[e] || (Qh[e] = (Qw[e] || e) + "(")) + i + ")", My = (e, n) => (typeof n == "number" ? n : parseFloat(n)) === (e.startsWith("scale") ? 1 : 0);
function Py(e, n, i, a = xs) {
  let l = "";
  for (let d = 0; d < a.length; d++) {
    const f = a[d], m = e[f];
    if (m === void 0)
      continue;
    const p = i && (n[f] = aa(m, Qi[f]));
    My(f, m) || (l += (l && " ") + hu(f, m, p || void 0));
  }
  const o = e.pathRotation;
  return o && (l += (l && " ") + hu("rotate", o)), i ? i(n, l) : l || "none";
}
const Wi = ([e, n, i, a]) => `cubic-bezier(${e}, ${n}, ${i}, ${a})`, gu = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ Wi([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ Wi([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ Wi([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ Wi([0.33, 1.53, 0.69, 0.99])
}, El = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
]), Xw = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/, Zw = (e) => e.some((n) => typeof n == "string" && Xw.test(n)), Jw = ({ mixer: e, keyframes: n }) => e && typeof n[0] != "number" && n.some((i, a) => a && e(n[a - 1], i)), e2 = /* @__PURE__ */ new Set([
  "color",
  "backgroundColor",
  "outlineColor",
  "fill",
  "stroke",
  "borderColor",
  "borderTopColor",
  "borderRightColor",
  "borderBottomColor",
  "borderLeftColor"
]), Ly = () => !Wn.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function Ty(e, n) {
  const { onUpdate: i, transformTemplate: a } = e.motionValue.owner.getProps();
  return !i && !e.hasOnUpdate && (!n || !a) && e.type !== "inertia" && !Jw(e);
}
function t2(e) {
  var p;
  const { motionValue: n, name: i, repeatDelay: a, repeatType: l, damping: o, keyframes: d } = e, f = !!(i && El.has(i));
  if (!f && !(i && e2.has(i)))
    return !1;
  const m = (p = n == null ? void 0 : n.owner) == null ? void 0 : p.current;
  return !(m instanceof HTMLElement) && !(m instanceof SVGElement) ? !1 : Ly() && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (f || Zw(d)) && !a && l !== "mirror" && o !== 0 && Ty(e, i === "transform");
}
const rp = /* @__PURE__ */ Aw(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), Td = {}, vu = 50, Ad = /* @__PURE__ */ new Map(), n2 = (e, n, i) => {
  e = Math.ceil(e);
  let a = Ad.get(e);
  if (!a) {
    const l = a = /* @__PURE__ */ new Set();
    Ad.set(e, a), setTimeout(() => {
      Ad.delete(e), l.forEach((o) => o());
    }, e - n);
  }
  return a.add(i), () => a.delete(i);
}, Xh = 16, s2 = 100, Zh = /* @__PURE__ */ new WeakMap(), i2 = (e, n) => {
  let i = Zh.get(e);
  return (i == null ? void 0 : i[0]) !== n && Zh.set(e, i = [n, kl(e, n + 1, 1)]), i[1];
}, r2 = (e, n) => {
  if (/* @__PURE__ */ Wu(e))
    return Wi(e);
  const i = typeof e == "string" && gu[e];
  return i && i[0] !== "c" ? i : i2(sa(e), n);
}, Jh = (e, n) => e - n, Ay = (e) => e.motionValue.owner, Ry = (e) => nr.get(e), Rd = ({ state: e }) => e === "idle" || e === "finished", ms = (e) => !e.scrollTimeline && (e.parent.holdTime !== null || !e.speed), Nd = (e) => e.startTime + ((e.options.delay || 0) + e.totalDuration) / e.speed, ai = (e, n) => {
  var a;
  const i = e.getValue(n);
  return i ? i.get() : (a = e.latestValues) == null ? void 0 : a[n];
}, jd = (e) => {
  let n = "";
  for (const i in e)
    n += hu(i, e[i]) + " ";
  return n || "none";
}, a2 = { canAccelerate: o2, join: u2 }, Ny = (e, n, i) => {
  var a;
  return (e !== "pathRotation" && mn.has(e) || i && e !== "transform" && El.has(e)) && ((a = n.owner) == null ? void 0 : a.current) instanceof HTMLElement && Ly() && rp() ? a2 : void 0;
};
function o2(e) {
  var i;
  const n = Ay(e);
  return (
    /**
     * A literal transform, or pathRotation, replaces or adds to the
     * transform we'd build. styleEffect builds its own as "none".
     */
    (ai(n, "transform") || "none") === "none" && !ai(n, "pathRotation") && /**
     * Layout animations write transform every frame.
     */
    !((i = n.projection) != null && i.isProjecting()) && /**
     * onUpdate, transformTemplate, inertia and custom mixers stay on
     * the main thread. Mixer is asked last, as it's user code.
     */
    Ty(e, !0)
  );
}
function l2(e, n) {
  const { startTime: i, calculatedDuration: a, resolvedDuration: l, totalDuration: o, options: d } = e;
  let { speed: f } = e;
  const { keyframes: m, repeat: p, repeatType: g, repeatDelay: b, type: v, delay: y } = d, E = ks(2, vu, Math.ceil(a / Yd));
  let { ease: P, times: M } = d, j = M || Jv(m), k;
  if (!(l < 1 / 0) || !f || g === "mirror" || n && p || j.length !== m.length || j[0] || j[j.length - 1] !== 1 || j.some((H, A) => A && H <= j[A - 1]))
    return;
  if (v === vs)
    P ?? (P = "easeInOut"), k = j.slice(1).map((H, A) => r2(/* @__PURE__ */ Uu(P) ? P[A] || "linear" : P, E));
  else {
    const H = parseFloat(m[0]), A = parseFloat(m[1]) - H;
    if (!(Math.abs(A) > 0))
      return;
    j = [0, 1], k = [
      kl((T) => (parseFloat(e.sampleTime(y + T * a, !0)) - H) / A, E + 1, 1)
    ];
  }
  let $ = m, S = i + y / f, L = p ? l : o, R = p + 1;
  const C = g === "reverse", N = () => {
    j.unshift(0), $ = [$[0], ...$], k.unshift("linear");
  };
  if (n) {
    if (y) {
      const H = o / (y + o);
      j = j.map((A) => 1 - H + A * H), N();
    }
    S = L = 0, R = f = 1;
  } else if (p && b) {
    const H = a / l, A = C ? (1 - H) / 2 : 0;
    j = [...j.map((T) => A + T * H), 1], $ = [...$, $[$.length - 1]], k.push("linear"), C && (N(), S -= A * l / f), R -= 1 - H - A;
  }
  return [
    S,
    L,
    R,
    /**
     * Over a scroll timeline nothing repeats, as checked above.
     */
    p && C ? "alternate" : "normal",
    f,
    j,
    $,
    k
  ];
}
let Fi;
const c2 = (e, n) => e.length === n.length && e.every((i, a) => i === n[a]);
let Hr;
const Id = 100, d2 = (e) => {
  Hr || queueMicrotask(() => {
    const n = Hr;
    Hr = void 0, n.forEach((i) => i());
  }), (Hr || (Hr = [])).push(e);
};
function u2(e) {
  const n = Ay(e.options), i = Ry(n.current) || p2(n);
  return i.tracks.add(e), i;
}
function p2(e) {
  const n = e.current, i = /* @__PURE__ */ new Set();
  let a = {}, l = [], o = [];
  const d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Map();
  let m;
  const p = () => be(!0), g = (D) => {
    clearTimeout(m), D === void 0 || (m = setTimeout(p, D));
  };
  let b, v, y, E = 0, P = 0, M = !1, j = !1, k, $ = !1, S = !1, L = !1, R = !1, C = !1, N = -1 / 0;
  const H = (D) => {
    for (const B of i)
      if (B.name === D)
        return !0;
  }, A = () => {
    const D = {};
    let B;
    for (const I of xs) {
      const G = ai(e, I);
      G !== void 0 && (B = D[I] = G);
    }
    d.forEach((I) => {
      const G = ai(e, I);
      G !== void 0 && Yo(n, I, G);
    }), B !== void 0 && Yo(n, "transform", Py(D, {}));
  }, T = (D = !0) => {
    D && A(), clearTimeout(m), k == null || k(), b = void 0, v && (v.onfinish = v.oncancel = null, v.cancel(), v = y = void 0, se.isScrolling = !1, eu(se, !1));
  }, z = (D) => {
    const B = {};
    a = {}, o = [];
    for (const I of i) {
      const { name: G } = I;
      B[G] = I, mn.has(G) || (o.push(G), d.add(G), ms(I) && (a[G] = I.sampleAt(D)));
    }
    return l = xs.filter((I) => {
      const G = B[I];
      if (G && !ms(G))
        return !0;
      const oe = a[I] = G ? G.sampleAt(D) : ai(e, I);
      return oe !== void 0 && !My(I, oe);
    }), B;
  }, F = () => {
    const D = l.length ? { transform: [] } : {};
    for (const B of o)
      D[B] = [];
    return D;
  }, ie = (D, B) => {
    const I = hk(n, D, B);
    return I.oncancel = () => v === I && ae(), v || eu(se, !0), v = I;
  }, ge = (D, B) => {
    var Ut, Jt;
    const I = {};
    let G, oe = !1;
    const ve = [], ne = l.concat(o), me = {};
    for (const je of ne) {
      const Me = D[je];
      if (!Me || ms(Me))
        continue;
      const Ke = l2(Me, B);
      if (!Ke)
        return;
      I[je] = Ke;
      const { curve: Re } = Me.options;
      Re && !(((Ut = me[Re]) == null ? void 0 : Ut[1]) >= Ke[1]) && (me[Re] = Ke);
    }
    for (const je in I) {
      const Me = I[je], Ke = me[D[je].options.curve];
      if (Ke && (Me[1] = Ke[1], Me[7] = Ke[7]), G) {
        if (Me[2] !== G[2] || Me[3] !== G[3] || Me[4] !== G[4])
          return;
        oe || (oe = Math.abs(Me[0] - G[0]) > 1 || Math.abs(Me[1] - G[1]) > 1);
      }
      G || (G = Me);
    }
    if (!G)
      return null;
    let { 0: Se, 1: Ne, 2: we, 3: Ze, 4: Fe } = G;
    const De = Object.values(I);
    if (oe) {
      if (we !== 1 || !(Fe > 0))
        return;
      Se = Math.min(...De.map((Me) => Me[0])), Ne = Math.max(...De.map(([Me, Ke]) => (Me - Se) * Fe + Ke));
      let je = Se;
      for (const [Me, Ke] of [...De].sort((Re, ut) => Re[0] - ut[0])) {
        if (Me > je + 1)
          return;
        je = Math.max(je, Me + Ke / Fe);
      }
      for (const Me of De) {
        const Ke = (Me[0] - Se) * Fe;
        Me[5] = Me[5].map((Re) => (Ke + Re * Me[1]) / Ne);
      }
    }
    for (const je of De)
      for (const Me of je[5])
        ve.includes(Me) || ve.push(Me);
    if (ve.sort(Jh), De.every((je) => je[5].length === ve.length)) {
      const je = [], Me = F();
      let Ke = !0;
      for (let Re = 0; Re < ve.length; Re++) {
        const ut = {};
        let Ue;
        for (const lt of ne) {
          const pe = I[lt], ye = pe ? pe[6][Re] : a[lt];
          pe && ye !== pe[6][Re + 1] && (Ue && Ue !== pe[7][Re] && (Ke = !1), Ue = pe[7][Re]), Me[lt] ? Me[lt].push(ye) : ut[lt] = ye;
        }
        (Jt = Me.transform) == null || Jt.push(jd(ut)), Re < ve.length - 1 && je.push(Ue || "linear");
      }
      if (Ke)
        return [
          Se,
          Ne,
          we,
          Ze,
          Fe,
          ve,
          Me,
          je
        ];
    }
    const Ae = we === 1 && !B, qe = (je) => Se + je * Ne / Fe, We = (je, Me) => {
      const Ke = je.length - 1, Re = je.indexOf(Me);
      return Re >= 0 || Me > je[Ke] ? Re >= 0 ? Re : Ke : je.findIndex((ut) => ut > Me) - 1;
    }, Ge = (je, Me) => Me >= 0 && Me < je.length - 1 && je[Me] !== je[Me + 1], Be = ve.slice(1).map((je, Me) => {
      let Ke = "linear", Re, ut = !0;
      for (const Ue in I) {
        const { 5: lt, 6: pe, 7: ye } = I[Ue], Ie = We(lt, ve[Me]);
        if (!Ge(pe, Ie))
          continue;
        const Ye = ye[Ie];
        ((lt[Ie] !== ve[Me] || lt[Ie + 1] !== je) && (B || Ye !== "linear") || Re && Re !== Ye) && (ut = !1), Ke = Re = Ye;
      }
      if (ut)
        return Ke;
    });
    let Xe = 0;
    if (Be.forEach((je, Me) => je === void 0 && (Xe += ve[Me + 1] - ve[Me])), Xe && !Ae)
      return;
    const He = Math.max(2 * Xh * Fe / Ne, 2 * Xe / vu), st = [], it = [], _t = F(), Mt = (je, Me, Ke) => {
      var ut;
      const Re = {};
      for (const Ue of ne) {
        let lt = a[Ue];
        if (I[Ue]) {
          const { 5: pe, 6: ye } = I[Ue], Ie = We(pe, ve[Me]);
          if (lt = ye[Math.max(Ie, 0)], Ge(ye, Ie) && (Ke || pe[Ie] !== je)) {
            const Ye = lt;
            if (lt = D[Ue].sampleAt(qe(je)), typeof lt != typeof Ye)
              return !0;
          }
        }
        _t[Ue] ? _t[Ue].push(lt) : Re[Ue] = lt;
      }
      (ut = _t.transform) == null || ut.push(jd(Re)), st.push(je);
    };
    for (let je = 0; je < ve.length; je++) {
      if (Mt(ve[je], je))
        return;
      if (je < Be.length) {
        const Me = Be[je];
        if (Me === void 0) {
          for (let Ke = ve[je] + He; Ke < ve[je + 1] - He / 2; Ke += He)
            if (it.push("linear"), Mt(Ke, je, !0))
              return;
        }
        it.push(Me || "linear");
      }
    }
    return $ = oe, [
      Se,
      Ne,
      we,
      Ze,
      Fe,
      st,
      _t,
      it
    ];
  }, te = (D, B) => {
    const I = [B, l + "", o + ""];
    for (const ve of l.concat(o)) {
      const ne = D[ve];
      if (ne && !ms(ne)) {
        const { delay: me, velocity: Se, times: Ne, keyframes: we } = ne.options;
        I.push(ne.plan, ne.startTime, ne.speed, me, Se, Ne + "", we.length, ...we);
      } else
        I.push(a[ve]);
    }
    let G;
    if (Fi && c2(Fi[0], I))
      [, G, $] = Fi;
    else {
      if (G = ge(D), !G)
        return G;
      Fi || et.postRender(() => Fi = void 0), Fi = [I, G, $];
    }
    const oe = [...G];
    return oe[6] = { ...G[6] }, oe;
  }, le = (D, B) => {
    var Ne;
    let I = 1 / 0;
    const G = [], oe = [];
    for (const we of i) {
      if (we.speed < 0)
        return;
      ms(we) || (oe.push(we), I = Math.min(I, Nd(we)));
    }
    if (!(I < 1 / 0))
      return;
    const ve = I - B, ne = Math.max(Xh, ve / vu);
    for (let we = B; we < I; we += ne)
      G.push(we);
    G.push(I);
    for (const we of oe) {
      const { startTime: Ze, speed: Fe, resolvedDuration: De, options: Ae } = we, { delay: qe, repeat: We, repeatType: Ge } = Ae;
      if (!We || Ge !== "loop")
        continue;
      const Be = Ze + qe / Fe, Xe = De / Fe;
      for (let He = Be + Xe * Math.ceil((B - Be) / Xe); He < I; He += Xe)
        He > B && G.push(He, He + 0.01);
    }
    G.sort(Jh);
    const me = (we, Ze) => {
      const Fe = D[we];
      return Fe && !ms(Fe) ? Fe.sampleAt(Ze) : a[we];
    }, Se = F();
    for (const we of G) {
      const Ze = {};
      for (const Fe of l)
        Ze[Fe] = me(Fe, we);
      (Ne = Se.transform) == null || Ne.push(jd(Ze));
      for (const Fe of o)
        Se[Fe].push(me(Fe, we));
    }
    return [
      B,
      ve,
      1,
      "normal",
      1,
      G.map((we) => (we - B) / ve),
      Se
    ];
  }, X = (D) => {
    L = !1, f.clear();
    for (const qe of i)
      f.set(qe, [qe.at(D), qe.speed, ms(qe)]);
    const B = z(D);
    $ = !1;
    let I = te(B, D);
    if (I === void 0 && (I = le(B, D)), T(!1), I === null)
      return A(), !0;
    if (!I)
      return;
    let [G, oe, ve, ne, me, Se, Ne, we] = I, Ze = 0;
    if (ve === 1 && me > 0) {
      const qe = Object.values(Ne), We = (Xe) => qe.map((He) => He[Xe]) + "";
      let Ge = 0, Be = Se.length - 1;
      for (; Ge < Be && We(Ge + 1) === We(Ge); )
        Ge++;
      for (; Be > Ge && We(Be - 1) === We(Be); )
        Be--;
      if (Ge < Be) {
        const Xe = Se[Ge], He = Se[Be] - Xe;
        G += Xe * oe / me, Ze = (1 - Se[Be]) * oe, oe *= He, Se = Se.slice(Ge, Be + 1).map((it) => (it - Xe) / He);
        for (const it in Ne)
          Ne[it] = Ne[it].slice(Ge, Be + 1);
        we && (we = we.slice(Ge, Be));
        const st = Math.floor((G - Id) / Id) * Id - D;
        if (st > 0)
          return i.forEach((it) => it.sync()), g(b = st), !0;
      }
    }
    let Fe = null, De = !1;
    for (const qe in Ne) {
      const We = Ne[qe];
      We.some((Ge) => Ge !== We[0]) ? (Fe || (Fe = {}))[qe] = We : De = !0;
    }
    De && A(), Fe && Se.length > 2 && (Fe.offset = Se, we != null && we.some((qe) => qe !== "linear") && (Fe.easing = we)), E = G - D, P = oe * ve + Ze;
    const Ae = ie(Fe, {
      duration: oe,
      iterations: ve,
      direction: ne,
      endDelay: Ze,
      easing: Se.length > 2 ? "linear" : (we == null ? void 0 : we[0]) || "linear",
      fill: "both"
    });
    return me !== 1 && (Ae.playbackRate = me), Ae.startTime = mt.now() + E, ve < 1 / 0 && (Ae.onfinish = p), !0;
  }, re = (D) => {
    f.clear();
    const B = ge(z(mt.now()), !0);
    if (T(!1), !B)
      return B === null ? A() : ae(!0);
    const I = B[6];
    I.offset = B[5], I.easing = B[7];
    const G = ie(I, { duration: 1e3, fill: "both" });
    G.timeline = D.timeline, D.onAttach ? D.onAttach(G) : G.play(), y = G, se.isScrolling = !0, sl(se);
  }, ee = () => i.size ? !1 : (R = !0, sl(se), Ry(n) === se && nr.delete(n), se.isJS || T(), !0), V = () => {
    var ve;
    const D = mt.now();
    if (se.isJS || (se.isFinishing = !0, i.forEach((ne) => {
      if (ne.state !== "running" || ne.scrollTimeline)
        return;
      const { speed: me } = ne;
      (me > 0 ? Nd(ne) <= D + 1 : me < 0 && ne.at(D) <= 1) && (ne.complete(), a[ne.name] = ai(e, ne.name), f.has(ne) || (M = !0));
    }), se.isFinishing = !1), j = !1, R || (i.forEach((ne) => Rd(ne) && i.delete(ne)), ee()))
      return;
    let B = !1;
    for (const ne of i) {
      const { scrollTimeline: me } = ne;
      if (!ne.canAccelerate || B !== !1 && me !== B)
        return ae(!0);
      B = me;
    }
    if (!B && Ju(se))
      return ae(!0);
    se.isJS && (se.isJS = !1, M = !0);
    const I = M, G = C, oe = S && v;
    if (M = C = S = !1, B)
      return re(B);
    if (L || (L = !!oe), !oe && (I || L || !((ve = Td.retime) != null && ve.call(Td, i, f, v, b, E, P, g, D, G)))) {
      if (G) {
        if (D - N < s2)
          return ae();
        N = D;
      }
      if (!X(D))
        return ae(!0);
    } else if (b !== void 0 && !G)
      return;
    U(D), i.forEach((ne) => ms(ne) && ne.sync());
  }, U = (D) => {
    if (k == null || k(), !v || !$)
      return;
    let B = 1 / 0, I = 0;
    for (const G of i) {
      if (ms(G) || G.speed <= 0)
        continue;
      const oe = Nd(G);
      oe > D + 1 && (B = Math.min(B, oe)), I = Math.max(I, oe);
    }
    B < I - 1 && (k = n2(B, D, () => {
      const G = j;
      be(!1), S = !G;
    }));
  }, be = (D, B) => {
    R || (S = !1, M || (M = D), C || (C = !!B), j || (j = !0, Et.isProcessing ? et.render(V, !1, !0) : d2(V)));
  }, ae = (D) => {
    if (!(se.isJS || R))
      return i.forEach((B) => {
        B.isAccelerated() && B.sync(), D || (B.canAccelerate = !1);
      }), se.isJS = !0, f.clear(), T(), i.forEach((B) => {
        var I;
        return Rd(B) || ((I = B.parent.js) == null ? void 0 : I.start());
      }), i.forEach((B) => B.scrollTimeline && B.observe()), !0;
  }, se = {
    tracks: i,
    isJS: !1,
    isFinishing: !1,
    schedule: be,
    demote: ae,
    scrollTime(D) {
      var I;
      const B = !se.isJS && ((I = y == null ? void 0 : y.effect) == null ? void 0 : I.getComputedTiming().progress);
      return typeof B == "number" ? B * D.iterationDuration * 1e3 : void 0;
    },
    /**
     * End the group now, rather than when it next builds, so the
     * element's transform is the caller's again as soon as its last
     * animation is stopped.
     */
    release(D) {
      Rd(D) && i.delete(D), ee() || be(!0);
    },
    /**
     * An outside write. Rebuild once, but if it keeps happening, move
     * to the main thread.
     */
    check() {
      if (!se.isJS) {
        for (const D in a)
          if (ai(e, D) !== a[D] && !H(D))
            return be(!0, !0);
      }
    }
  };
  return nr.set(n, se), se;
}
function jy(e, n) {
  if (e)
    return typeof e == "function" ? rp() ? kl(e, n) : "ease-out" : /* @__PURE__ */ Wu(e) ? Wi(e) : Array.isArray(e) ? e.map((i) => jy(i, n) || gu.easeOut) : gu[e];
}
function Iy(e) {
  return typeof e == "function" && "applyToOptions" in e;
}
const Dy = (e) => Array.from(e).sort((n, i) => n.sortNodePosition(i));
function Oy(e, n, i, a = 0, l = 1, o) {
  const d = typeof i == "function";
  if (!d && !a)
    return 0;
  const f = (o || Dy(e)).indexOf(n), m = e.size;
  return d ? i(f, m) : l === 1 ? f * a : (m - 1 - f) * a;
}
const eg = 30, tg = (e) => !isNaN(parseFloat(e));
class f2 {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(n, i = {}) {
    this.canTrackVelocity = null, this.hasAnimated = !1, this.setCurrent(n), this.owner = i.owner;
  }
  setCurrent(n) {
    this.current = n, this.updatedAt = mt.now(), this.canTrackVelocity === null && n !== void 0 && (this.canTrackVelocity = tg(this.current));
  }
  setPrevFrameValue(n = this.current) {
    this.prevFrameValue = n, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(n) {
    return this.on("change", n);
  }
  on(n, i) {
    var a;
    return n === "change" ? (this.addChangeSubscriber(i), () => this.removeChangeSubscriber(i)) : ((a = this.events || (this.events = {}))[n] || (a[n] = new Ji())).add(i);
  }
  /**
   * on("change"), without making a function to unsubscribe, for
   * subscribers that unsubscribe with removeChangeSubscriber().
   */
  addChangeSubscriber(n) {
    var i;
    const a = this.events;
    if (!(a != null && a.change) && !this.changeSubscriber)
      this.changeSubscriber = n;
    else {
      const l = (i = this.events || (this.events = {})).change || (i.change = new Ji());
      this.changeSubscriber && (l.add(this.changeSubscriber), this.changeSubscriber = void 0), l.add(n);
    }
  }
  removeChangeSubscriber(n) {
    var i, a;
    this.changeSubscriber === n ? this.changeSubscriber = void 0 : (a = (i = this.events) == null ? void 0 : i.change) == null || a.remove(n), this.stopIfUnobserved();
  }
  /**
   * If we have no more change listeners by the start
   * of the next frame, stop active animations.
   */
  stopIfUnobserved() {
    et.read(() => {
      var n, i;
      !this.changeSubscriber && !((i = (n = this.events) == null ? void 0 : n.change) != null && i.getSize()) && this.stop();
    });
  }
  clearListeners() {
    this.changeSubscriber = void 0;
    for (const n in this.events)
      this.events[n].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(n, i) {
    this.passiveEffect = n, this.stopPassiveEffect = i;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(n) {
    this.passiveEffect ? this.passiveEffect(n, this.boundUpdateAndNotify || (this.boundUpdateAndNotify = (i) => this.updateAndNotify(i))) : this.updateAndNotify(n);
  }
  setWithVelocity(n, i, a) {
    this.set(i), this.prev = void 0, this.prevFrameValue = n, this.prevUpdatedAt = this.updatedAt - a;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(n, i = !0) {
    var a;
    i && (this.updatedAt = mt.now(), this.stop()), this.updateAndNotify(n), this.prev = n, this.prevUpdatedAt = this.prevFrameValue = void 0, (a = this.stopPassiveEffect) == null || a.call(this);
  }
  dirty() {
    var a, l;
    const { current: n, changeSubscriber: i } = this;
    i ? i(n) : (l = (a = this.events) == null ? void 0 : a.change) == null || l.notify(n);
  }
  addDependent(n) {
    (this.dependents || (this.dependents = /* @__PURE__ */ new Set())).add(n);
  }
  removeDependent(n) {
    var i;
    (i = this.dependents) == null || i.delete(n);
  }
  updateAndNotify(n) {
    const i = mt.now(), a = this.prev = this.current;
    if (this.updatedAt !== i && (this.prevFrameValue = a, this.prevUpdatedAt = this.updatedAt), this.current = n, this.updatedAt = i, this.canTrackVelocity === null && n !== void 0 && (this.canTrackVelocity = tg(n)), n !== a && (this.dirty(), this.dependents))
      for (const l of this.dependents)
        l.dirty();
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    var i, a;
    const n = (a = (i = this.animation) == null ? void 0 : i.liveValue) == null ? void 0 : a.call(i);
    return n === void 0 ? this.current : n;
  }
  /**
   * The value as last set. Unlike get(), this doesn't read an animation
   * running on the compositor, which renders the value itself.
   */
  getCurrent() {
    return this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const n = mt.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || n - this.updatedAt > eg)
      return 0;
    const i = Math.min(this.updatedAt - this.prevUpdatedAt, eg), { current: a, prevFrameValue: l } = this;
    return /* @__PURE__ */ ik(typeof a == "number" && typeof l == "number" ? a - l : parseFloat(a) - parseFloat(l), i);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   */
  start(n) {
    return new Promise((i) => this.run(n, i));
  }
  /**
   * As start(), without making a promise, for animations started
   * internally, which complete through their own controls.
   */
  run(n, i) {
    var o, d;
    this.stop(), this.hasAnimated = !0;
    let a = !1, l;
    l = n(() => {
      var f, m;
      a = !0, (m = (f = this.events) == null ? void 0 : f.animationComplete) == null || m.notify(), this.animation === l && (this.animation = void 0), i == null || i();
    }), a || (this.animation = l), (d = (o = this.events) == null ? void 0 : o.animationStart) == null || d.notify();
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    var n, i;
    this.animation && (this.animation.stop(), (i = (n = this.events) == null ? void 0 : n.animationCancel) == null || i.notify()), this.animation = void 0;
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    var n, i, a, l;
    (n = this.dependents) == null || n.clear(), (a = (i = this.events) == null ? void 0 : i.destroy) == null || a.notify(), this.clearListeners(), this.stop(), (l = this.stopPassiveEffect) == null || l.call(this);
  }
}
function oa(e, n) {
  return new f2(e, n);
}
const ng = (e, n) => n === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && // It's animatable if we have a string
(is.test(e) || e === "0") && // And it contains numbers and/or colors
!e.startsWith("url("));
function m2(e) {
  const n = e[0];
  if (e.length === 1)
    return !0;
  for (let i = 0; i < e.length; i++)
    if (e[i] !== n)
      return !0;
}
function h2(e, n, i, a) {
  const l = e[0];
  if (l === null)
    return !1;
  if (n === "display" || n === "visibility")
    return !0;
  const o = e[e.length - 1], d = ng(l, n), f = ng(o, n);
  return !d || !f ? !1 : m2(e) || (i === "spring" || Iy(i)) && a;
}
const g2 = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, v2 = (e) => ({
  type: "spring",
  stiffness: 550,
  damping: e === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), y2 = {
  type: "keyframes",
  duration: 0.8
}, b2 = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, x2 = (e, { keyframes: n }) => n.length > 2 ? y2 : mn.has(e) ? e.startsWith("scale") ? v2(n[1]) : g2 : b2;
function Vy(e, n) {
  if (e != null && e.inherit && n) {
    const { inherit: i, ...a } = e;
    return { ...n, ...a };
  }
  return e;
}
function ap(e, n) {
  const i = (e == null ? void 0 : e[n]) ?? (e == null ? void 0 : e.default) ?? e;
  return i !== e ? Vy(i, e) : i;
}
const k2 = /* @__PURE__ */ new Set([
  "when",
  "delay",
  "delayChildren",
  "staggerChildren",
  "staggerDirection",
  "repeat",
  "repeatType",
  "repeatDelay",
  "from",
  "elapsed",
  "out",
  "mixer"
]);
function w2(e) {
  for (const n in e)
    if (!k2.has(n))
      return !0;
  return !1;
}
function By(e) {
  e.duration = 0, e.type = "keyframes";
}
function _2(e) {
  e.autoplay ?? (e.autoplay = !0), e.delay ?? (e.delay = 0), e.type ?? (e.type = "keyframes"), e.repeat ?? (e.repeat = 0), e.repeatDelay ?? (e.repeatDelay = 0), e.repeatType ?? (e.repeatType = "loop");
}
function S2(e, n) {
  if (e === n)
    return !0;
  let i = 0;
  for (const a in e) {
    if (a !== "delay" && a !== "times" && !$2(e[a], n[a]))
      return !1;
    i++;
  }
  for (const a in n)
    i--;
  return i === 0;
}
const $2 = (e, n) => e === n || Array.isArray(e) && Array.isArray(n) && e.length === n.length && e.every((i, a) => i === n[a]);
function C2(e, n, i, a) {
  const l = {
    ease: "easeOut",
    ...n,
    name: e,
    element: a,
    hasOnUpdate: !!n.onUpdate
  };
  l.onUpdate = l.onComplete = l.velocity = void 0, w2(n) || Object.assign(l, x2(e, { keyframes: i })), l.duration && (l.duration = /* @__PURE__ */ rn(l.duration)), l.repeatDelay && (l.repeatDelay = /* @__PURE__ */ rn(l.repeatDelay));
  const o = l.type === !1 || l.duration === 0 && !l.repeatDelay, d = !!(Wn.instantAnimations || Wn.skipAnimations || a != null && a.shouldSkipAnimations || n.skipAnimations);
  return (o || d) && By(l), l.allowFlatten = !n.type && !n.ease, _2(l), {
    transition: n,
    base: l,
    isInstant: o,
    isSkipped: d,
    isLong: i.length > 2,
    target: i[1]
  };
}
function E2(e) {
  if (!("ease" in e)) {
    const { ease: n } = e.base;
    e.ease = /* @__PURE__ */ Uu(n) ? n : sa(n);
  }
  return e.ease;
}
function M2(e, n, i, a, l) {
  var f;
  const o = e.plans || (e.plans = {});
  let d = o[n];
  return (!d || !S2(d.transition, i) || d.isLong !== a.length > 2 || d.target !== a[1] && (d.target === 0 || a[1] === 0) || ((f = d.base.element) == null ? void 0 : f.shouldSkipAnimations) !== (l == null ? void 0 : l.shouldSkipAnimations)) && (d = o[n] = C2(n, i, a, l)), d;
}
function sg(e, n) {
  const { type: i, repeat: a = 0, repeatType: l, pseudoElement: o } = e;
  let { duration: d = 300 } = e;
  if (Iy(i))
    rp() && ({ duration: d, ease: n } = i.applyToOptions({ ...e }));
  else if (i !== vs)
    return !1;
  const f = jy(n === "anticipate" || n === "backInOut" || n === "circInOut" ? sa(n) : n, d), m = Array.isArray(f);
  return [
    {
      duration: d,
      easing: m ? "linear" : f,
      fill: "both",
      iterations: a + 1,
      direction: l === "reverse" ? "alternate" : "normal",
      pseudoElement: o
    },
    m ? f : void 0
  ];
}
function P2(e, n) {
  const i = [...e];
  if (i[0] === null) {
    const a = n.get();
    i[0] = a ?? i[i.length - 1], a === void 0 && n.set(i[0]);
  }
  return $y(i), i;
}
function L2(e, n) {
  const { keyframes: i } = e, a = Math.abs(parseFloat(i[1]) - parseFloat(i[0])) || 100, l = [
    e.stiffness,
    e.damping,
    e.mass,
    e.duration,
    e.bounce,
    e.visualDuration,
    e.restDelta,
    e.restSpeed
  ] + "", o = l + a;
  if (!n[o]) {
    const d = Dv(e, a, er);
    n[o] = {
      ease: d.ease,
      duration: /* @__PURE__ */ rn(d.duration),
      type: vs,
      curve: l
    };
  }
  Object.assign(e, n[o]);
}
function T2(e, n, i, a, l) {
  const { options: o } = e, d = (m, p) => {
    const { name: g, type: b, velocity: v, delay: y } = o, E = h2(m, g, b, v);
    if (E || ((Wn.instantAnimations || !y) && e.update(xl(m, o, p)), m[0] = m[m.length - 1], By(o), o.repeat = 0), o.finalKeyframe = p, o.keyframes = m, l && E && L2(o, l), E && !e.composition && t2(o)) {
      ey(o, vs);
      const { plan: P } = e, M = o.type === vs ? P.waapi ?? (P.waapi = sg(o, P.base.ease)) : sg(o, P.base.ease);
      if (e.isStopped || n.isStopped)
        return;
      if (M)
        try {
          return n.pool(e, i.owner.current, M);
        } catch {
        }
    }
    e.init();
  }, f = a && (a.KeyframeResolver || Cy);
  if (f) {
    const m = new f(o.keyframes, d, o.name, i, a);
    e.resolver = m, m.scheduleResolve();
  } else
    d(P2(o.keyframes, i));
}
const op = (e, n, i, a, l = {}, o, d, f, m) => (p) => {
  const g = e || {}, b = ap(l, n) || {}, v = Array.isArray(a) ? a : [null, a], y = M2(g, n, b, v, d), { base: E } = y, P = y.isSkipped ? 0 : -((l.elapsed || 0) - /* @__PURE__ */ rn(b.delay || l.delay || 0));
  if (E.from !== void 0 && (v[0] = E.from), (y.isSkipped || y.isInstant && !P) && !m && i.get() !== void 0) {
    const H = xl(v, b);
    if (H !== void 0) {
      et.update(() => {
        var A, T;
        i.set(H), (A = b.onUpdate) == null || A.call(b, H), p(), (T = b.onComplete) == null || T.call(b);
      });
      return;
    }
  }
  const M = "velocity" in b ? b.velocity : i.getVelocity(), j = o == null ? void 0 : o(n, i, f), k = g.animation || (g.animation = new xw(E.driver)), $ = k.options;
  E.autoplay === !1 && ($.autoplay = !1), $.startTime ?? ($.startTime = E.startTime);
  const S = m || E.isSync ? void 0 : d, L = {
    ...E,
    element: S,
    ease: j ? E.ease : E2(y),
    keyframes: v,
    times: b.times,
    delay: P,
    velocity: M,
    motionValue: i
  }, { type: R } = L, C = j && (R === "spring" || R === er) && !M && (g.springs || (g.springs = {})), N = k.add(L, i, y, p);
  return N.composition = j, T2(N, k, i, S, C), e || k.start(), N;
}, A2 = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function R2(e) {
  const n = A2.exec(e);
  if (!n)
    return [,];
  const [, i, a, l] = n;
  return [`--${i ?? a}`, l];
}
function lp(e, n, i = 1) {
  const [a, l] = R2(e);
  if (!a)
    return;
  const o = window.getComputedStyle(n).getPropertyValue(a);
  if (o) {
    const d = o.trim();
    return Bu(d) ? parseFloat(d) : d;
  }
  return _l(l) ? lp(l, n, i + 1) : l;
}
const N2 = (e, n, i, a, l, o) => op(void 0, e, n, i, a, Ny, l, !1, o), Fy = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...xs
]);
function j2(e) {
  const n = [{}, {}];
  return e == null || e.values.forEach((i, a) => {
    n[0][a] = i.get(), n[1][a] = i.getVelocity();
  }), n;
}
function qy(e, n, i, a) {
  const l = (o) => typeof o == "function" ? o(i !== void 0 ? i : e.custom, ...j2(a)) : o;
  return n = l(n), typeof n == "string" && (n = e.variants && e.variants[n]), l(n);
}
function mi(e, n, i) {
  return qy(e.getProps(), n, i, e);
}
const zy = (e, n) => {
  var i;
  return n === "exit" ? (i = e.presenceContext) == null ? void 0 : i.custom : void 0;
}, I2 = (e) => Array.isArray(e);
function D2(e, n, i) {
  e.hasValue(n) ? e.getValue(n).set(i) : e.addValue(n, oa(i));
}
function O2(e) {
  return I2(e) ? e[e.length - 1] || 0 : e;
}
function Hy(e, n) {
  const i = mi(e, n);
  let { transitionEnd: a = {}, transition: l = {}, ...o } = i || {};
  o = { ...o, ...a };
  for (const d in o) {
    const f = O2(o[d]);
    D2(e, d, f);
  }
}
const Ht = (e) => !!(e && e.getVelocity);
function V2(e) {
  return !!(Ht(e) && e.add);
}
function yu(e, n) {
  const i = e.getValue("willChange");
  if (V2(i))
    return i.add(n);
  if (!i && Wn.WillChange) {
    const a = new Wn.WillChange("auto");
    e.addValue("willChange", a), a.add(n);
  }
}
const Uy = "data-framer-appear-id";
function Wy(e) {
  return e.props[Uy];
}
const B2 = typeof window < "u";
function F2({ protectedKeys: e, needsAnimating: n }, i) {
  const a = i in e && !n[i];
  return n[i] = !1, a;
}
function Gy(e, n, { delay: i = 0, transitionOverride: a, type: l } = {}) {
  var M, j, k, $;
  let { transition: o, transitionEnd: d, ...f } = n;
  const m = e.getDefaultTransition();
  o = o ? Vy(o, m) : m;
  const p = o == null ? void 0 : o.reduceMotion, g = o == null ? void 0 : o.skipAnimations;
  a && (o = a);
  const b = [], v = {}, y = {}, E = l && ((M = e.animationState) == null ? void 0 : M.getState()[l]), P = o == null ? void 0 : o.path;
  P && (P.animateValues ? P.animateValues((S) => e.getValue(S, e.latestValues[S] ?? 0), f, o, i, b) : (j = P.animateVisualElement) == null || j.call(P, e, f, o, i, b));
  for (const S in f) {
    const L = e.getValue(S, e.latestValues[S] ?? null), R = f[S];
    if (R === void 0 || E && F2(E, S))
      continue;
    const C = {
      delay: i,
      ...ap((E == null ? void 0 : E.out[S]) || o, S)
    };
    g && (C.skipAnimations = !0);
    const N = L.get();
    if (N !== void 0 && !L.isAnimating() && !Array.isArray(R) && R === N && !C.velocity) {
      et.update(() => L.set(R));
      continue;
    }
    let H = !1;
    if (B2 && window.MotionHandoffAnimation) {
      const z = Wy(e);
      if (z) {
        const F = window.MotionHandoffAnimation(z, S, et);
        F !== null && (C.startTime = F, H = !0);
      }
    }
    yu(e, S);
    const A = p ?? e.shouldReduceMotion;
    L.run(op(H ? y : v, S, L, R, A && Fy.has(S) ? { type: !1 } : C, Ny, e, !1, H));
    const T = L.animation;
    T && b.push(T);
  }
  if ((k = v.animation) == null || k.start(), ($ = y.animation) == null || $.start(), d) {
    const S = () => et.update(() => Hy(e, d));
    b.length ? Promise.all(b).then(S) : S();
  }
  return b;
}
function bu(e, n, i = {}) {
  const a = mi(e, n, zy(e, i.type)), l = i.transitionOverride || ((a == null ? void 0 : a.transition) ?? (e.getDefaultTransition() || {})), o = () => Promise.all(a ? Gy(e, a, i) : []), d = (m = 0) => {
    const { variantChildren: p } = e, { delayChildren: g = 0, staggerChildren: b, staggerDirection: v } = l, y = [], E = p && (typeof g == "function" || b) && Dy(p);
    return p == null || p.forEach((P) => {
      P.notify("AnimationStart", n), y.push(bu(P, n, {
        ...i,
        delay: m + (typeof g == "function" ? 0 : g) + Oy(p, P, g, b, v, E || void 0)
      }).then(() => P.notify("AnimationComplete", n)));
    }), Promise.all(y);
  }, { when: f } = l;
  return f ? f === "beforeChildren" ? o().then(() => d()) : d().then(o) : Promise.all([o(), d(i.delay)]);
}
function ig(e, n, i = {}) {
  return e.notify("AnimationStart", n), (Array.isArray(n) ? Promise.all(n.map((l) => bu(e, l, i))) : typeof n == "string" ? bu(e, n, i) : Promise.all(Gy(e, mi(e, n, i.custom), i))).then(() => {
    e.notify("AnimationComplete", n);
  });
}
const q2 = {
  test: (e) => e === "auto",
  parse: (e) => e
}, z2 = (e) => (n) => n.test(e), H2 = [Uv, Ce, ss, hs, Ik, jk, q2], rg = (e) => H2.find(z2(e));
function U2(e) {
  return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || Fu(e) : !0;
}
const W2 = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function G2(e, n, i) {
  let a = 0, l;
  for (; a < e.length && !l; ) {
    const o = e[a];
    typeof o == "string" && !W2.has(o) && Xv(o) && (l = e[a]), a++;
  }
  if (l && i)
    for (const o of n)
      e[o] !== l && (e[o] = ip(i, l));
}
class K2 extends Cy {
  /**
   * Passes isAsync to the base constructor rather than setting it as a
   * class field, which would compile to a constructor that spreads
   * `arguments` into super(). That spread is slow in the interpreter,
   * and animate() constructs one resolver per value.
   */
  constructor(n, i, a, l, o) {
    super(n, i, a, l, o, !0);
  }
  /**
   * Keyframes that don't need reading from the DOM, or measuring,
   * resolve straight away rather than in the frame loop's batched read.
   */
  scheduleResolve() {
    if (this.canReadNow() && (this.readKeyframes(), !this.needsMeasurement))
      return this.complete();
    super.scheduleResolve();
  }
  canReadNow() {
    const { unresolvedKeyframes: n, element: i, motionValue: a } = this, l = n[0] ?? (a == null ? void 0 : a.get());
    if (!(i != null && i.current) || l === void 0)
      return !1;
    for (let o = 0; o < n.length; o++)
      if ($d(o ? n[o] : l))
        return !1;
    return !0;
  }
  readKeyframes() {
    const { unresolvedKeyframes: n, element: i, name: a } = this;
    if (!(i != null && i.current))
      return;
    super.readKeyframes();
    for (let g = 0; g < n.length; g++) {
      let b = n[g];
      if (typeof b == "string" && (b = b.trim(), _l(b))) {
        const v = lp(b, i.current);
        v !== void 0 && (n[g] = v), g === n.length - 1 && (this.finalKeyframe = b);
      }
    }
    if (this.resolveNoneKeyframes(), !Fy.has(a) || n.length !== 2)
      return;
    const [l, o] = n;
    if (typeof l == "number" && typeof o == "number")
      return;
    const d = rg(l), f = rg(o), m = $d(l), p = $d(o);
    if (m !== p && Ld[a]) {
      this.needsMeasurement = !0;
      return;
    }
    if (d !== f)
      if (Uh(d) && Uh(f))
        for (let g = 0; g < n.length; g++) {
          const b = n[g];
          typeof b == "string" && (n[g] = parseFloat(b));
        }
      else Ld[a] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: n, name: i } = this, a = [];
    for (let l = 0; l < n.length; l++)
      (n[l] === null || U2(n[l])) && a.push(l);
    a.length && G2(n, a, i);
  }
  measure() {
    const { element: n, name: i } = this;
    return Ld[i](window.getComputedStyle(n.current), () => n.measureViewportBox());
  }
  measureInitialState() {
    var o;
    const { element: n, unresolvedKeyframes: i, name: a } = this;
    if (!(n != null && n.current))
      return;
    a === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = this.measure(), i[0] = this.measuredOrigin;
    const l = i[i.length - 1];
    l !== void 0 && ((o = this.motionValue) == null || o.jump(l, !1));
  }
  measureEndState() {
    var o;
    const { element: n, unresolvedKeyframes: i } = this;
    if (!(n != null && n.current))
      return;
    (o = this.motionValue) == null || o.jump(this.measuredOrigin, !1);
    const a = i.length - 1, l = i[a];
    i[a] = this.measure(), l !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = l), this.resolveNoneKeyframes();
  }
}
const Y2 = /* @__PURE__ */ new WeakMap();
function Io(e) {
  return Av(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
function Ky(e) {
  return Av(e) && "ownerSVGElement" in e;
}
const al = {};
function cp(e) {
  var n;
  return (n = al.current) == null || n.add(e), e;
}
const dp = (e) => al.current ? al.current.bind(e) : e;
function Q2(e, n, i) {
  var a;
  if (e == null)
    return [];
  if (e instanceof EventTarget)
    return [e];
  if (typeof e == "string") {
    const l = n ? n.current : ((a = al.current) == null ? void 0 : a.root) || document, o = (i == null ? void 0 : i[e]) ?? l.querySelectorAll(e);
    return o ? Array.from(o) : [];
  }
  return Array.from(e).filter((l) => l != null);
}
const ag = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), Gi = () => ({
  x: ag(),
  y: ag()
}), og = () => ({ min: 0, max: 0 }), Tt = () => ({
  x: og(),
  y: og()
}), X2 = {}, lg = /* @__PURE__ */ new Map();
function Z2(e) {
  let n = lg.get(e);
  if (!n) {
    const i = {
      nodes: [],
      flush: () => {
        const { nodes: a } = i;
        i.nodes = [];
        for (let l = 0; l < a.length; l++)
          a[l].flush();
        i.nodes.length && e(i.flush);
      }
    };
    lg.set(e, n = i);
  }
  return n;
}
class J2 {
  /**
   * @param step - The frameloop step writes are scheduled in. Defaults
   * to `frame.render`. Nodes that feed a render loop running in
   * `frame.render` (GPU scenes) should write in `frame.preRender`.
   * @param isSync - During a frame, write each change as it's made
   * rather than in `step`, for subjects a write can't make the browser
   * lay out, like plain objects and 3D scenes. Outside a frame, changes
   * still wait for `step`.
   */
  constructor(n = et.render, i) {
    this.step = n, this.isSync = i, this.current = null, this.latestValues = {}, this.values = /* @__PURE__ */ new Map(), this.bindings = {}, this.pending = [], this.numPending = 0, this.batch = Z2(n);
  }
  /**
   * Bind `value` to `name`, writing it with `render` whenever it changes.
   *
   * @param render - Writes to the subject. Reads `latestValues`, or the
   * motion value itself. Keys that write the same thing pass the same
   * function, marked `shared`.
   */
  set(n, i, a) {
    this.unbind(n);
    const { latestValues: l, isSync: o, onChange: d } = this, f = {
      render: a,
      value: i,
      onChange: void 0
    };
    if (this.bindings[n] = f, i) {
      this.values.set(n, i);
      const m = i.get();
      m !== void 0 && (l[n] = m, a && !this.isSilent && this.schedule(a)), i.addChangeSubscriber(f.onChange = (p) => {
        o && Et.isProcessing ? a == null || a(p) : (l[n] = p, d == null || d.call(this, n), a && this.schedule(a));
      });
    } else a && this.schedule(a);
    return () => {
      this.bindings[n] === f && (this.unbind(n), this.values.delete(n));
    };
  }
  unbind(n) {
    const i = this.bindings[n];
    if (!i)
      return;
    const { render: a } = i;
    if (this.stop(i), a)
      if (a.shared)
        this.schedule(a);
      else {
        const { pending: l } = this;
        for (let o = 0; o < this.numPending; o++)
          l[o] === a && (l[o] = l[--this.numPending]);
      }
    this.bindings[n] = void 0;
  }
  /**
   * Stop a binding listening to its value.
   */
  stop({ value: n, onChange: i, stop: a }) {
    i && n.removeChangeSubscriber(i), a == null || a();
  }
  /**
   * Bind a key to the subject, with the motion value it has, if any.
   */
  bindValue(n, i) {
    this.bind ? this.bind(this.current, this, n, i) : this.set(n, i);
  }
  /**
   * Add a motion value and bind it to the subject, if there is one.
   * A value that starts undefined (it's read from the subject when it
   * animates) leaves the key's latest value in place.
   */
  addValue(n, i) {
    if (i === this.values.get(n))
      return;
    if (this.current)
      return this.bindValue(n, i);
    this.unbind(n), this.values.set(n, i);
    const a = i.get();
    a !== void 0 && (this.latestValues[n] = a);
  }
  /**
   * Remove a motion value and what binds it to the subject.
   */
  removeValue(n) {
    this.unbind(n), this.values.delete(n), delete this.latestValues[n];
  }
  getValue(n, i) {
    var l;
    let a = this.values.get(n);
    return !a && i !== void 0 && (a = oa(i ?? ((l = this.getDefaultValue) == null ? void 0 : l.call(this, n)), {
      owner: this
    }), this.addValue(n, a)), a;
  }
  /**
   * The current value of a key, read from the subject if the node has
   * never been given one.
   */
  readValue(n, i) {
    var a;
    return this.latestValues[n] ?? (this.current && ((a = this.read) == null ? void 0 : a.call(this, this.current, n, i)));
  }
  queue(n) {
    const { pending: i, numPending: a } = this;
    for (let l = 0; l < a; l++)
      if (i[l] === n)
        return;
    i[this.numPending++] = n;
  }
  /**
   * Have the node flushed in its step. `immediate`, so a flush asked
   * for by something else in the same step runs in this frame.
   */
  requestFlush() {
    if (this.isScheduled)
      return;
    this.isScheduled = !0;
    const { batch: n } = this;
    n.nodes.length || this.step(n.flush, !1, !0), n.nodes.push(this);
  }
  schedule(n) {
    this.requestFlush(), this.queue(n);
  }
  /**
   * Run the pending writes. Resetting the count first means a write
   * scheduled while flushing lands in the next frame, as with the
   * frameloop itself.
   */
  flush() {
    this.isScheduled = !1, this.isAllPending && (this.isAllPending = !1, this.queueAll());
    const { pending: n, numPending: i } = this;
    this.numPending = 0;
    for (let a = 0; a < i; a++)
      n[a]();
  }
  /**
   * Queue every key that has a value, or with `test`, those it passes.
   * One that hasn't been read from the subject yet has nothing to
   * write, and writing first could change what is read.
   */
  queueAll(n) {
    var l;
    const { bindings: i, latestValues: a } = this;
    for (const o in i) {
      const d = (l = i[o]) == null ? void 0 : l.render;
      d && a[o] !== void 0 && (!n || n(o)) && this.queue(d);
    }
  }
  /**
   * Write every key now, e.g. so the subject can be measured.
   */
  render() {
    this.current && (this.isAllPending = !0, this.flush());
  }
  measureViewportBox() {
    return Tt();
  }
  getProps() {
    return X2;
  }
}
const up = (e, n, i) => {
  const a = e.shared || (e.shared = {});
  return a[n] || (a[n] = Object.assign(i(), { shared: !0 }));
}, e_ = /^(c[xy]|r[xy]?)$/, Do = (e, n) => aa(e.latestValues[n], Qi[n] || (e_.test(n) ? Ce : void 0)), t_ = {}, pp = (e, n, i) => {
  const a = up(n, "transform", () => {
    const d = [], f = (v) => {
      var y, E;
      return (E = (y = n.values) == null ? void 0 : y.get(v)) == null ? void 0 : E.isAnimating();
    }, m = n.scheduleRender ? void 0 : d, { style: p } = e, g = e.ownerSVGElement !== void 0 && e.tagName !== "svg", b = () => {
      var M, j, k;
      (M = nr.get(e)) == null || M.check();
      const { latestValues: v } = n;
      if (v.transform)
        return;
      const { transformTemplate: y } = n.getProps(), E = Py(v, y ? {} : t_, y, m), P = E === "none" && p.transform && p.transform !== "none" && d.some(f);
      p.transform = P ? "translateX(0px)" : E, P && ((j = n.schedule) == null || j.call(n, b)), g && (p.transformOrigin || (p.transformOrigin = "50% 50%"), p.transformBox || (p.transformBox = v.transformBox || ((k = n.getProps().style) == null ? void 0 : k.transformBox) || "fill-box"));
    };
    return Object.assign(b, { keys: d });
  }), { keys: l } = a, o = i ? xs.indexOf(i) : -1;
  if (o >= 0 && !l.includes(i)) {
    let d = l.length;
    for (; d && xs.indexOf(l[d - 1]) > o; )
      d--;
    l.splice(d, 0, i);
  }
  return a;
}, Ml = (e, n, i) => mn.has(i) ? pp(e, n, i) : i.startsWith("origin") ? up(n, "origin", () => () => {
  e.style.transformOrigin = `${Do(n, "originX") ?? "50%"} ${Do(n, "originY") ?? "50%"} ${Do(n, "originZ") ?? 0}`;
}) : n_(e, n, i), n_ = (e, n, i) => {
  const a = El.has(i);
  return () => {
    var l, o;
    if (!a) {
      const d = (l = n.values) == null ? void 0 : l.get(i);
      d != null && d.isAnimating() && ((o = jo.mark) == null || o.call(jo, e, d));
    }
    Yo(e, i, Do(n, i));
  };
}, s_ = (e, n, i, a) => n.set(i, a, Ml(e, n, i)), i_ = (e, n) => {
  if (mn.has(n))
    return Sy(e, n);
  const i = getComputedStyle(e), a = bl(n) ? i.getPropertyValue(n) : i[n];
  return typeof a == "string" && a.trim() || 0;
};
function xu(e) {
  return e.replace(/([A-Z])/g, (n) => `-${n.toLowerCase()}`);
}
const Yy = [
  "transform",
  "opacity",
  "clipPath",
  "filter",
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function r_(e, n) {
  if (!(n in e))
    return !1;
  const i = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), n) || Object.getOwnPropertyDescriptor(e, n);
  return i && typeof i.set == "function";
}
const cg = (e, { latestValues: n }, i, a = i) => {
  const l = r_(e, a);
  !l && (a.startsWith("data") || a.startsWith("aria")) && (a = xu(a));
  const o = Qi[i] || Qi[a];
  return l ? () => {
    e[a] = aa(n[i], Qi[i]);
  } : () => {
    const d = aa(n[i], o);
    d == null ? e.removeAttribute(a) : e.setAttribute(a, String(d));
  };
}, a_ = (e) => mn.has(e) || e.startsWith("origin") || bl(e), Qy = (e, n, i) => {
  const { latestValues: a } = n;
  return i.startsWith("path") && !mn.has(i) ? i === "pathOffset" ? () => {
    e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dashoffset", `${-a.pathOffset}`);
  } : up(n, "dash", () => () => {
    const { pathLength: l = 1, pathSpacing: o } = a;
    e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dasharray", `${l} ${o ?? 1 - Number(l)}`);
  }) : i.startsWith("attr") ? cg(e, n, i, Xy(i)) : i === "d" ? () => {
    var o;
    const l = (o = a.d) == null ? void 0 : o.replace(/path\(|["')]/g, "");
    l === void 0 ? e.removeAttribute(i) : e.setAttribute(i, l);
  } : (a_(i) || i in e.style && !(i === "offset" && e.tagName === "stop") ? Ml : cg)(e, n, i);
}, o_ = (e, n, i, a) => n.set(i, a, Qy(e, n, i)), l_ = (e, n) => {
  var i;
  return mn.has(n) ? ((i = Qi[n]) == null ? void 0 : i.default) || 0 : bl(n) || Yy.includes(n) ? i_(e, n) || e.getAttribute(xu(n)) || 0 : (n = Xy(n), e.getAttribute(xu(n)) ?? e.getAttribute(n) ?? void 0);
};
function Xy(e) {
  return e.replace(/^attr([A-Z])/, (n, i) => i.toLowerCase());
}
function Zy({ top: e, left: n, right: i, bottom: a }) {
  return {
    x: { min: n, max: i },
    y: { min: e, max: a }
  };
}
function c_({ x: e, y: n }) {
  return { top: n.min, right: e.max, bottom: n.max, left: e.min };
}
function d_(e, n) {
  if (!n)
    return e;
  const i = n({ x: e.left, y: e.top }), a = n({ x: e.right, y: e.bottom });
  return {
    top: i.y,
    left: i.x,
    bottom: a.y,
    right: a.x
  };
}
function Jy(e, n) {
  return Zy(d_(e.getBoundingClientRect(), n));
}
const u_ = /* @__PURE__ */ zv(queueMicrotask, !1), la = u_.schedule;
function p_() {
  const e = mt.now();
  Et.delta = ks(0, 1e3 / 60, e - Et.timestamp), Et.timestamp = e, Et.isProcessing = !0, Sd.update.process(Et), Sd.preRender.process(Et), Sd.render.process(Et), Et.isProcessing = !1;
}
const di = {};
function f_(e, n) {
  const i = mt.now();
  e = dp(e);
  const a = ({ timestamp: l }) => {
    const o = l - i;
    o >= n && (An(a), e(o - n));
  };
  return et.setup(a, !0), cp(() => An(a));
}
function m_(e) {
  return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
function h_(e) {
  return Ky(e) && e.tagName === "svg";
}
function Oo(e) {
  return Ht(e) ? e.get() : e;
}
const ku = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
], dg = (e) => typeof e == "number" ? e : parseFloat(e);
function Dd(e) {
  return e === void 0 || e === 1;
}
function Vo({ scale: e, scaleX: n, scaleY: i }) {
  return !Dd(e) || !Dd(n) || !Dd(i);
}
const ca = [
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skewX",
  "skewY"
];
function zs(e) {
  return Vo(e) || wu(e) || e0(e);
}
function e0(e) {
  return e.z || e.rotate || e.rotateX || e.rotateY || e.rotateZ || e.skewX || e.skewY;
}
function wu(e) {
  return ug(e.x) || ug(e.y);
}
function ug(e) {
  return e && e !== "0%";
}
const pg = (e) => typeof e == "number" || Ce.test(e);
function g_(e, n, i, a, l, o) {
  l ? (e.opacity = vt(0, i.opacity ?? 1, v_(a)), e.opacityExit = vt(n.opacity ?? 1, 0, y_(a))) : o && (e.opacity = vt(n.opacity ?? 1, i.opacity ?? 1, a));
  for (let d = 0; d < ku.length; d++) {
    const f = ku[d];
    let m = fg(n, f), p = fg(i, f);
    if (m === void 0 && p === void 0)
      continue;
    m || (m = 0), p || (p = 0), m === 0 || p === 0 || pg(m) === pg(p) ? (e[f] = Math.max(vt(dg(m), dg(p), a), 0), (ss.test(p) || ss.test(m)) && (e[f] += "%")) : e[f] = p;
  }
  for (let d = 0; d < ca.length; d++) {
    const f = ca[d];
    (n[f] || i[f]) && (e[f] = vt(n[f] || 0, i[f] || 0, a));
  }
}
function fg(e, n) {
  return e[n] !== void 0 ? e[n] : e.borderRadius;
}
const v_ = /* @__PURE__ */ t0(0, 0.5, Iv), y_ = /* @__PURE__ */ t0(0.5, 0.95, Xt);
function t0(e, n, i) {
  return (a) => a < e ? 0 : a > n ? 1 : i(/* @__PURE__ */ Ko(e, n, a));
}
const b_ = (e, n, { x: i, y: a }) => {
  const l = e * e + n * n;
  return l < 1 ? 0 : -1e3 * (i * e + a * n) / l;
}, x_ = (e, n = 300) => {
  const i = ks(0.25, 2, n / 300), { stiffness: a, damping: l } = qv({
    ...e,
    duration: e.duration && /* @__PURE__ */ rn(e.duration)
  });
  return { ...e, stiffness: a, damping: l * Math.sqrt(i), mass: i };
};
function _u(e, n) {
  e.min = n.min, e.max = n.max;
}
function qn(e, n) {
  _u(e.x, n.x), _u(e.y, n.y);
}
function mg(e, n) {
  e.translate = n.translate, e.scale = n.scale, e.originPoint = n.originPoint, e.origin = n.origin;
}
function ol(e, n, i) {
  const a = e - i, l = n * a;
  return i + l;
}
function hg(e, n, i, a, l) {
  return l !== void 0 && (e = ol(e, l, a)), ol(e, i, a) + n;
}
function Su(e, n = 0, i = 1, a, l) {
  e.min = hg(e.min, n, i, a, l), e.max = hg(e.max, n, i, a, l);
}
function n0(e, { x: n, y: i }) {
  Su(e.x, n.translate, n.scale, n.originPoint), Su(e.y, i.translate, i.scale, i.originPoint);
}
const gg = 0.999999999999, vg = 1.0000000000001;
function k_(e, n, i, a = !1) {
  var f, m, p, g;
  const l = i.length;
  if (!l)
    return;
  n.x = n.y = 1;
  let o, d;
  for (let b = 0; b < l; b++)
    o = i[b], d = o.projectionDelta, ((m = (f = o.options.visualElement) == null ? void 0 : f.props.style) == null ? void 0 : m.display) !== "contents" && (a === !0 && o.options.layoutScroll && o.scroll && o !== o.root && (Hn(e.x, -o.scroll.offset.x), Hn(e.y, -o.scroll.offset.y)), d && (n.x *= d.x.scale, n.y *= d.y.scale, n0(e, d)), a && (((p = a.path) == null ? void 0 : p[b]) || a) !== o && zs(o.latestValues) && Bo(e, o.latestValues, (g = o.layout) == null ? void 0 : g.layoutBox));
  n.x < vg && n.x > gg && (n.x = 1), n.y < vg && n.y > gg && (n.y = 1);
}
function Hn(e, n) {
  e.min += n, e.max += n;
}
function yg(e, n, i, a, l = 0.5) {
  const o = vt(e.min, e.max, l);
  Su(e, n, i, o, a);
}
function bg(e, n) {
  return typeof e == "string" ? parseFloat(e) / 100 * (n.max - n.min) : e;
}
function Bo(e, n, i) {
  const a = i ?? e;
  yg(e.x, bg(n.x, a.x), n.scaleX, n.scale, n.originX), yg(e.y, bg(n.y, a.y), n.scaleY, n.scale, n.originY);
}
const s0 = 1e-4, w_ = 1 - s0, __ = 1 + s0, i0 = 0.01, S_ = 0 - i0, $_ = 0 + i0;
function Zt(e) {
  return e.max - e.min;
}
function C_(e, n, i) {
  return Math.abs(e - n) <= i;
}
function xg(e, n, i, a = 0.5) {
  e.origin = a, e.originPoint = vt(n.min, n.max, e.origin), e.scale = Zt(i) / Zt(n), e.translate = vt(i.min, i.max, e.origin) - e.originPoint, (e.scale >= w_ && e.scale <= __ || isNaN(e.scale)) && (e.scale = 1), (e.translate >= S_ && e.translate <= $_ || isNaN(e.translate)) && (e.translate = 0);
}
function ll(e, n, i, a) {
  xg(e.x, n.x, i.x, a == null ? void 0 : a.originX), xg(e.y, n.y, i.y, a == null ? void 0 : a.originY);
}
function kg(e, n, i, a = 0) {
  const l = a ? vt(i.min, i.max, a) : i.min;
  e.min = l + n.min, e.max = e.min + Zt(n);
}
function E_(e, n, i, a) {
  kg(e.x, n.x, i.x, a == null ? void 0 : a.x), kg(e.y, n.y, i.y, a == null ? void 0 : a.y);
}
function wg(e, n, i, a = 0) {
  const l = a ? vt(i.min, i.max, a) : i.min;
  e.min = n.min - l, e.max = e.min + Zt(n);
}
function cl(e, n, i, a) {
  wg(e.x, n.x, i.x, a == null ? void 0 : a.x), wg(e.y, n.y, i.y, a == null ? void 0 : a.y);
}
function _g(e, n, i, a, l) {
  return e -= n, e = ol(e, 1 / i, a), l !== void 0 && (e = ol(e, 1 / l, a)), e;
}
function M_(e, n = 0, i = 1, a = 0.5, l, o = e, d = e) {
  if (ss.test(n) && (n = parseFloat(n), n = vt(d.min, d.max, n / 100) - d.min), typeof n != "number")
    return;
  let f = vt(o.min, o.max, a);
  e === o && (f -= n), e.min = _g(e.min, n, i, f, l), e.max = _g(e.max, n, i, f, l);
}
function Sg(e, n, [i, a, l], o, d) {
  M_(e, n[i], n[a], n[l], n.scale, o, d);
}
const P_ = ["x", "scaleX", "originX"], L_ = ["y", "scaleY", "originY"];
function $g(e, n, i, a) {
  Sg(e.x, n, P_, i == null ? void 0 : i.x, a == null ? void 0 : a.x), Sg(e.y, n, L_, i == null ? void 0 : i.y, a == null ? void 0 : a.y);
}
const Cg = (e) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e);
let Mo;
function Eg(e, n) {
  e.min = n(e.min), e.max = n(e.max);
}
function r0(e) {
  Mo ?? (Mo = Cg("applewebkit/") && !Cg("chrome/") ? Math.round : Xt), Eg(e.x, Mo), Eg(e.y, Mo);
}
function Mg(e) {
  return e.translate === 0 && e.scale === 1;
}
function fp(e) {
  return Mg(e.x) && Mg(e.y);
}
function Pg(e, n) {
  return e.min === n.min && e.max === n.max;
}
function T_(e, n) {
  return Pg(e.x, n.x) && Pg(e.y, n.y);
}
function Lg(e, n) {
  return Math.round(e.min) === Math.round(n.min) && Math.round(e.max) === Math.round(n.max);
}
function a0(e, n) {
  return Lg(e.x, n.x) && Lg(e.y, n.y);
}
function Tg(e) {
  return Zt(e.x) / Zt(e.y);
}
function Ag(e, n) {
  return e.translate === n.translate && e.scale === n.scale && e.originPoint === n.originPoint;
}
class A_ {
  constructor() {
    this.members = [];
  }
  add(n) {
    Tv(this.members, n);
    for (let i = this.members.length - 1; i >= 0; i--) {
      const a = this.members[i];
      if (a === n || a === this.lead || a === this.prevLead)
        continue;
      const l = a.instance;
      (!l || l.isConnected === !1) && !a.snapshot && (Kd(this.members, a), a.unmount());
    }
    n.scheduleRender();
  }
  remove(n) {
    if (Kd(this.members, n), n === this.prevLead && (this.prevLead = void 0), n === this.lead) {
      const i = this.members[this.members.length - 1];
      i && this.promote(i);
    }
  }
  relegate(n) {
    var i;
    for (let a = this.members.indexOf(n) - 1; a >= 0; a--) {
      const l = this.members[a];
      if (l.isPresent !== !1 && ((i = l.instance) == null ? void 0 : i.isConnected) !== !1)
        return this.promote(l), !0;
    }
    return !1;
  }
  promote(n, i) {
    var l;
    const a = this.lead;
    if (n !== a && (this.prevLead = a, this.lead = n, n.show(), a)) {
      a.updateSnapshot(), n.scheduleRender();
      const { layoutDependency: o } = a.options, { layoutDependency: d } = n.options;
      (o === void 0 || o !== d) && (n.resumeFrom = a, i && (a.preserveOpacity = !0), a.snapshot && (n.snapshot = a.snapshot, n.snapshot.latestValues = a.animationValues || a.latestValues), (l = n.root) != null && l.isUpdating && (n.isLayoutDirty = !0)), n.options.crossfade === !1 && a.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((n) => {
      var i, a, l, o, d;
      (a = (i = n.options).onExitComplete) == null || a.call(i), (d = (l = n.resumingFrom) == null ? void 0 : (o = l.options).onExitComplete) == null || d.call(o);
    });
  }
  scheduleRender() {
    this.members.forEach((n) => n.instance && n.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    var n;
    (n = this.lead) != null && n.snapshot && (this.lead.snapshot = void 0);
  }
}
function Rg(e, n) {
  return n.max === n.min ? 0 : e / (n.max - n.min) * 100;
}
const Ur = {
  correct: (e, n) => {
    if (!n.target)
      return e;
    if (typeof e == "string")
      if (Ce.test(e))
        e = parseFloat(e);
      else
        return e;
    const i = Rg(e, n.target.x), a = Rg(e, n.target.y);
    return `${i}% ${a}%`;
  }
};
let Ng, Od, jg;
const R_ = {
  correct: (e, { treeScale: n, projectionDelta: i }) => {
    if (e !== Ng) {
      const p = tr(e);
      Ng = e, Od = p.values, jg = Sl(p);
    }
    if (Od.length > 5)
      return e;
    const a = Od.slice(), l = jg, o = typeof a[0] != "number" ? 1 : 0, d = i.x.scale * n.x, f = i.y.scale * n.y;
    a[0 + o] /= d, a[1 + o] /= f;
    const m = vt(d, f, 0.5);
    return typeof a[2 + o] == "number" && (a[2 + o] /= m), typeof a[3 + o] == "number" && (a[3 + o] /= m), l(a);
  }
}, N_ = {
  borderRadius: /* @__PURE__ */ Object.assign({}, Ur, {
    applyTo: /* @__PURE__ */ ku.slice()
  }),
  borderTopLeftRadius: Ur,
  borderTopRightRadius: Ur,
  borderBottomLeftRadius: Ur,
  borderBottomRightRadius: Ur,
  boxShadow: R_
};
function j_(e, n, i) {
  let a = "";
  const l = e.x.translate / n.x, o = e.y.translate / n.y, d = (i == null ? void 0 : i.z) || 0;
  d ? a = `translate3d(${l}px, ${o}px, ${d}px) ` : (l || o) && (a = `translate(${l}px, ${o}px) `);
  let f = "";
  if (i) {
    const { transformPerspective: m } = i;
    m && (a = `perspective(${m}px) ${a}`);
    for (let p = 0; p < ca.length; p++) {
      const g = ca[p], b = i[g];
      b && (f += `${g}(${b}deg) `), !p && i.pathRotation && (f += `rotate(${i.pathRotation}deg) `);
    }
  }
  if (f) {
    (n.x !== 1 || n.y !== 1) && (a += `scale(${1 / n.x}, ${1 / n.y}) `), a += f;
    const m = e.x.scale * n.x, p = e.y.scale * n.y;
    (m !== 1 || p !== 1) && (a += `scale(${m}, ${p})`);
  } else e.x.scale !== 1 || e.y.scale !== 1 ? a += `scale(${e.x.scale}, ${e.y.scale})` : !a && (n.x !== 1 || n.y !== 1) && (a = "scale(1, 1)");
  return a || "none";
}
function ns(e) {
  return [e("x"), e("y")];
}
const I_ = (e, n) => e.depth - n.depth;
class D_ {
  constructor() {
    this.children = /* @__PURE__ */ new Set();
  }
  add(n) {
    this.children.add(n), this.sorted = void 0;
  }
  remove(n) {
    this.children.delete(n) && (this.sorted = void 0);
  }
  forEach(n) {
    const { children: i } = this, a = this.sorted || (this.sorted = [...i].sort(I_));
    for (let l = 0; l < a.length; l++) {
      const o = a[l];
      (a === this.sorted || i.has(o)) && n(o);
    }
  }
}
const Fo = {
  /**
   * Global flag as to whether the tree has animated since the last time
   * we resized the window
   */
  hasAnimatedSinceResize: !0,
  /**
   * We set this to true once, on the first update. Any nodes added to the tree beyond that
   * update will be given a `data-projection-id` attribute.
   */
  hasEverUpdated: !1
}, O_ = 1e3, V_ = () => {
  var e;
  return (e = window.matchMedia) != null && e.call(window, "(pointer: coarse)").matches ? 100 : 300;
};
let $u = 0;
const qo = [], B_ = (e) => {
  const { projectionDelta: n, treeScale: i } = e;
  if (n.x.scale * i.x !== 1 || n.y.scale * i.y !== 1) {
    const a = e.animationValues || e.latestValues;
    for (const l in di)
      if (a[l] !== void 0)
        return !0;
  }
}, Ig = (e) => B_(e) || fw(e.instance), F_ = (e) => {
  const { projectionDelta: n, treeScale: i } = e;
  (e.relativeTarget || e.targetDelta) && e.layout && n ? e.hasLayer ? Ig(e) ? e.hasLayer = !1 : $u++ : e.hasLayer === void 0 && (!fp(n) || i.x !== 1 || i.y !== 1) && (Ig(e) ? e.hasLayer = !1 : qo.push(e)) : e.hasLayer = void 0;
}, Dg = (e) => {
  var n;
  return !!((n = e.scroll) != null && n.wasRoot || e.options.layoutScroll || zs(e.latestValues));
}, Og = (e, n, i, a) => Math.max(e.max, n.max) > i - a && Math.min(e.min, n.min) < i + a * 2, q_ = (e, n, i, a, l) => !e.target || Dg(e) || e.path.some((o, d) => !!d && Dg(o)) || Og(e.target.x, e.layout.layoutBox.x, n, a) && Og(e.target.y, e.layout.layoutBox.y, i, l);
let z_ = 0;
const dl = (e) => {
  var n;
  return e.instance && ((n = nr.get(e.instance)) == null ? void 0 : n.demote()) && e.resetSkewAndRotation();
};
function o0(e) {
  if (e.hasCheckedOptimisedAppear = !0, e.root === e)
    return;
  const { visualElement: n } = e.options;
  if (!n)
    return;
  const i = Wy(n);
  if (window.MotionHasOptimisedAnimation(i, "transform")) {
    const { layout: l, layoutId: o } = e.options;
    window.MotionCancelOptimisedAnimation(i, "transform", et, !(l || o));
  }
  const { parent: a } = e;
  a && !a.hasCheckedOptimisedAppear && o0(a);
}
function l0(e) {
  var n;
  if (e)
    return e.options.allowProjection !== !1 && !((n = e.projection) != null && n.isMeasureOnly) ? e.projection : l0(e.parent);
}
function c0({ attachResizeListener: e, defaultParent: n, measureScroll: i, checkIsScrollRoot: a, resetTransform: l }) {
  return Object.assign(di, {
    ...N_,
    ...di
  }), class {
    /**
     * Create the projection node of a `motion` component's VisualElement,
     * from its props. This runs while the component renders, before its
     * children. It's here rather than in the component so React
     * bundles only include it with the features that supply a
     * ProjectionNode. Vanilla bundles that use the projection node
     * (drag(), animateLayout()) include it too, as a class static
     * can't be tree-shaken.
     */
    static create(d, f, m) {
      var S, L;
      const p = d.projection;
      if (p && !p.isMeasureOnly)
        return;
      const { layoutId: g, layout: b, drag: v, dragConstraints: y, layoutScroll: E, layoutRoot: P, layoutAnchor: M, layoutCrossfade: j } = f, k = d.projection = new this(d.latestValues, f["data-framer-portal-id"] ? void 0 : l0(d.parent));
      k.setOptions({
        layoutId: g,
        layout: b,
        alwaysMeasureLayout: !!v || y && m_(y),
        visualElement: d,
        /**
         * TODO: Update options in an effect. This could be tricky as it'll be too late
         * to update by the time layout animations run.
         * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
         * ensuring it gets called if there's no potential layout animations.
         *
         */
        animationType: typeof b == "string" ? b : "both",
        initialPromotionConfig: m,
        crossfade: j,
        layoutScroll: E,
        layoutRoot: P,
        layoutAnchor: M
      }), p != null && p.isMeasureOnly && ((S = p.upgrade) == null || S.call(p, [k])), d.current && !k.instance && k.mount(d.current);
      const $ = (L = k.getStack()) == null ? void 0 : L.lead;
      $ && !k.root.isUpdateBlocked() && ($.willUpdate(), $.scheduleCheckAfterUnmount());
    }
    constructor(d = {}, f = n == null ? void 0 : n()) {
      this.id = z_++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        var m;
        if (this.projectionUpdateScheduled = !1, this.nodes.forEach(W_), this.nodes.forEach(tS), this.nodes.forEach(nS), this.nodes.forEach(G_), $u = iy, this.nodes.forEach(F_), qo.length) {
          const { x: p, y: g } = ((m = this.scroll) == null ? void 0 : m.offset) || { x: 0, y: 0 }, { innerWidth: b, innerHeight: v } = window, y = qo.filter((E) => E.hasLayer = q_(E, p, g, b, v));
          $u + y.length > V_() && y.forEach((E) => E.hasLayer = !1), qo.length = 0;
        }
      }, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.written = {}, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.stacksChanged = 0, this.latestValues = d, this.root = f ? f.root || f : this, this.path = f ? [...f.path, f] : [], this.parent = f, this.depth = f ? f.depth + 1 : 0;
      for (let m = 0; m < this.path.length; m++)
        this.path[m].shouldResetTransform = !0;
      this.root === this && (this.nodes = new D_());
    }
    addEventListener(d, f) {
      return this.eventHandlers.has(d) || this.eventHandlers.set(d, new Ji()), this.eventHandlers.get(d).add(f);
    }
    notifyListeners(d, ...f) {
      var m;
      (m = this.eventHandlers.get(d)) == null || m.notify(...f);
    }
    hasListeners(d) {
      return this.eventHandlers.has(d);
    }
    /**
     * Lifecycles
     */
    mount(d) {
      var g;
      if (this.instance)
        return;
      this.isSVG = Ky(d) && !h_(d), this.instance = d, this.written = {};
      const { layoutId: f, layout: m, visualElement: p } = this.options;
      if (p && !p.current && p.mount(d), this.inTree ? this.root.nodes.add(this) : zo(this), (g = this.parent) == null || g.children.add(this), this.root.hasTreeAnimated && (m || f) && (this.isLayoutDirty = !0), e) {
        let b, v = 0;
        const y = () => this.root.updateBlockedByResize = !1;
        et.read(() => {
          v = window.innerWidth;
        }), e(d, () => {
          const E = window.innerWidth;
          E !== v && (v = E, this.root.updateBlockedByResize = !0, b == null || b(), b = f_(y, 250), Fo.hasAnimatedSinceResize && (Fo.hasAnimatedSinceResize = !1, this.nodes.forEach(Fg)));
        });
      }
      f && this.root.registerSharedNode(f, this), this.addLayoutListener();
    }
    /**
     * Only register the layout animation handler if this node requires
     * layout animation. This is called on mount, and again whenever options
     * change, as `layout` or `layoutId` may be enabled after mount.
     */
    addLayoutListener() {
      const { layoutId: d, layout: f, visualElement: m, animate: p } = this.options;
      !this.instance || this.hasLayoutListener || p === !1 || !m || !(d || f) || (this.hasLayoutListener = !0, this.addEventListener("didUpdate", ({ delta: g, hasLayoutChanged: b, hasRelativeLayoutChanged: v, layout: y }) => {
        var $, S;
        if (this.isAnimationBlocked) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const E = this.options.transition || m.getDefaultTransition() || uS, { onLayoutAnimationStart: P, onLayoutAnimationComplete: M } = m.getProps(), j = !this.targetLayout || !a0(this.targetLayout, y), k = !b && v;
        if (this.options.layoutRoot || this.resumeFrom || k || b && (j || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const L = {
            ...ap(E, "layout"),
            onPlay: P,
            onComplete: M
          };
          (m.shouldReduceMotion || this.options.layoutRoot) && (L.delay = 0, L.type = !1), this.startAnimation(L), this.setAnimationOrigin(g, k, L.path);
        } else
          b || Fg(this), this.isLead() && ((S = ($ = this.options).onExitComplete) == null || S.call($));
        this.targetLayout = y;
      }));
    }
    unmount() {
      var d, f;
      this.options.layoutId && this.willUpdate(!0, !0), this.root.nodes.remove(this), (d = this.getStack()) == null || d.remove(this), (f = this.parent) == null || f.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), this.hasLayoutListener = !1, An(this.updateProjection);
    }
    // only on the root
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    // Note: currently only running on root node
    startUpdate(d) {
      var f, m;
      this.isUpdateBlocked() || (this.isUpdating = !0, this.pageBoxes = /* @__PURE__ */ new Map(), (f = this.nodes) == null || f.forEach(sS), this.animationId++, d || ((m = this.nodes) == null || m.forEach(X_)));
    }
    getTransformTemplate() {
      const { visualElement: d } = this.options;
      return d == null ? void 0 : d.getProps().transformTemplate;
    }
    willUpdate(d = !0, f) {
      var b, v;
      if (this.root.hasTreeAnimated = !0, zo(this, !0), this.root.isUpdateBlocked()) {
        (v = (b = this.options).onExitComplete) == null || v.call(b);
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && o0(this), !this.root.isUpdating && this.root.startUpdate(f), f && (this.root.pageBoxes = void 0), this.isLayoutDirty)
        return;
      dl(this), this.isLayoutDirty = !0;
      for (let y = 0; y < this.path.length; y++) {
        const E = this.path[y];
        d0(E), E.options.layoutRoot && E.willUpdate(!1), E.isAnimationBlocked && (E.dragSnapshot || (E.dragSnapshot = E.measure()), this.dragAncestor = E);
      }
      const { layoutId: m, layout: p } = this.options;
      if (m === void 0 && !p)
        return;
      const g = this.getTransformTemplate();
      this.prevTransformTemplateValue = g ? g(this.latestValues, "") : void 0, this.updateSnapshot(), d && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.pageBoxes = void 0, this.isUpdateBlocked()) {
        const f = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), f && this.nodes.forEach(Y_), this.nodes.forEach(Vg);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Bg);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(Z_), this.nodes.forEach(J_), this.nodes.forEach(eS), this.pageBoxes = /* @__PURE__ */ new Map(), this.nodes.forEach(H_), this.pageBoxes = void 0, this.nodes.forEach(U_)) : this.nodes.forEach(Bg), this.clearAllSnapshots(), p_();
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, la.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.pageBoxes = void 0, this.nodes.forEach(K_), this.sharedNodes.forEach((d, f) => d.members.length ? d.removeLeadSnapshot() : this.sharedNodes.delete(f) && this.stacksChanged++);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, et.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      et.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      var p, g;
      if (this.snapshot || !this.instance)
        return;
      const d = this.measure(), { x: f, y: m } = d.measuredBox;
      if (this.snapshot = Zt(f) || Zt(m) ? d : void 0, this.snapshot) {
        const { visualElement: b } = this.options, v = ((p = this.currentAnimation) == null ? void 0 : p.state) === "running", y = v && this.animationEdges;
        v && this.relativeTarget && (this.snapshot.relativeVelocity = ((g = this.relativeVelocity) == null ? void 0 : g.slice()) || []);
        const E = this.motionValue, P = y && (E.current - E.prevFrameValue) / (E.updatedAt - E.prevUpdatedAt) || 0, M = [0, 1, 2, 3, 4, 5].map((j) => {
          var k;
          return (j < 4 ? y && (this.edgeValues ? this.edgeVelocity(j) : -y[j] * P) : (k = b == null ? void 0 : b.getValue(j < 5 ? "x" : "y")) == null ? void 0 : k.getVelocity()) || 0;
        });
        M.some(Boolean) && (this.snapshot.velocity = M);
      }
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let m = 0; m < this.path.length; m++)
          this.path[m].updateScroll();
      const d = this.layout;
      this.layout = this.measure(!1), this.layoutCorrected || (this.layoutCorrected = Tt()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: f } = this.options;
      f == null || f.notify("LayoutMeasure", this.layout.layoutBox, d == null ? void 0 : d.layoutBox);
    }
    updateScroll(d = "measure") {
      const { scroll: f, instance: m } = this, { animationId: p } = this.root;
      if (this.options.layoutScroll && m && !(f && f.animationId === p && f.phase === d)) {
        const g = a(m);
        this.scroll = {
          animationId: p,
          phase: d,
          isRoot: g,
          offset: i(m),
          wasRoot: f ? f.isRoot : g
        };
      }
    }
    resetTransform() {
      if (!l)
        return;
      const d = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout;
      d && dl(this);
      const f = this.projectionDelta && !fp(this.projectionDelta), m = this.getTransformTemplate(), p = m ? m(this.latestValues, "") : void 0, g = p !== this.prevTransformTemplateValue;
      d && this.instance && (f || zs(this.latestValues) || g) && (l(this.instance, p), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(d = !0) {
      const f = this.measurePageBox();
      let m = this.removeElementScroll(f);
      return d && (m = this.removeTransform(m)), r0(m), {
        animationId: this.root.animationId,
        measuredBox: f,
        layoutBox: m,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      var p;
      const { visualElement: d } = this.options;
      if (!d)
        return Tt();
      const f = d.measureViewportBox();
      if (!(((p = this.scroll) == null ? void 0 : p.wasRoot) || this.path.some(pS))) {
        const { scroll: g } = this.root;
        g && (Hn(f.x, g.offset.x), Hn(f.y, g.offset.y));
      }
      return f;
    }
    removeElementScroll(d) {
      var m;
      const f = Tt();
      if (qn(f, d), (m = this.scroll) != null && m.wasRoot)
        return f;
      for (let p = 0; p < this.path.length; p++) {
        const g = this.path[p], { scroll: b, options: v } = g;
        g !== this.root && b && v.layoutScroll && (b.wasRoot && qn(f, d), Hn(f.x, b.offset.x), Hn(f.y, b.offset.y));
      }
      return f;
    }
    applyTransform(d, f = !1, m, p, g = 0) {
      var v, y;
      const b = m || Tt();
      qn(b, d);
      for (let E = g; E < this.path.length; E++) {
        const P = this.path[E];
        !f && P.options.layoutScroll && P.scroll && P !== P.root && (Hn(b.x, -P.scroll.offset.x), Hn(b.y, -P.scroll.offset.y)), zs(P.latestValues) && Bo(b, P.latestValues, (v = P.layout) == null ? void 0 : v.layoutBox);
      }
      return !p && zs(this.latestValues) && Bo(b, this.latestValues, (y = this.layout) == null ? void 0 : y.layoutBox), b;
    }
    removeTransform(d) {
      var m;
      const f = Tt();
      qn(f, d);
      for (let p = 0; p < this.path.length; p++) {
        const g = this.path[p];
        if (!zs(g.latestValues))
          continue;
        let b;
        if (g.instance) {
          Vo(g.latestValues) && g.updateSnapshot();
          const { pageBoxes: v } = this.root;
          b = v == null ? void 0 : v.get(g), b || (b = Tt(), qn(b, g.measurePageBox()), v == null || v.set(g, b));
        }
        $g(f, g.latestValues, (m = g.snapshot) == null ? void 0 : m.layoutBox, b);
      }
      return zs(this.latestValues) && $g(f, this.latestValues), f;
    }
    setTargetDelta(d) {
      this.targetDelta = d, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(d) {
      this.options = { ...this.options, ...d }, this.addLayoutListener(), zo(this);
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      const { relativeParent: d } = this;
      d && d.resolvedRelativeTargetAt !== Et.timestamp && d.resolveTargetDelta(!0);
    }
    resolveTargetDelta(d = !1) {
      var y, E;
      const f = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = f.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = f.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = f.isSharedProjectionDirty);
      const m = !!this.resumingFrom || this !== f;
      if (!(d || m && this.isSharedProjectionDirty || this.isProjectionDirty || (y = this.parent) != null && y.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: g, layoutId: b } = this.options;
      if (!this.layout || !(g || b))
        return;
      this.resolvedRelativeTargetAt = Et.timestamp;
      const v = this.getClosestProjectingParent();
      !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && (v != null && v.layout) ? this.createRelativeTarget(v, this.layout.layoutBox, v.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Tt(), this.targetWithTransforms = Tt()), this.relativeTarget && this.relativeTargetOrigin && ((E = this.relativeParent) != null && E.target) ? (this.forceRelativeParentToResolveTarget(), E_(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target, !0) : qn(this.target, this.layout.layoutBox), n0(this.target, this.targetDelta)) : qn(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && v && (!v.resumingFrom == !this.resumingFrom || /**
       * Shared layout animations within a layoutRoot
       * animate relative to it.
       */
      v.options.layoutRoot && !v.resumingFrom) && !v.options.layoutScroll && v.target && this.animationProgress !== 1 ? this.createRelativeTarget(v, this.target, v.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Vo(this.parent.latestValues) || wu(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(d, f, m) {
      this.relativeParent = d, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Tt(), this.relativeTargetOrigin = Tt(), cl(this.relativeTargetOrigin, f, m, this.options.layoutAnchor || void 0), qn(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    /**
     * Before its element's node flushes: queue the keys the projection
     * can write over, if only the projection asked for the flush. If
     * anything else will be written to the element, forget what was
     * last written, so it's all written again.
     */
    prepareFlush(d) {
      d.isProjectionPending && (d.isProjectionPending = !1, d.isAllPending || d.queueAll(oS)), (d.numPending || d.isAllPending) && (this.written = {});
    }
    calcProjection() {
      var y, E;
      const d = this.getLead(), f = !!this.resumingFrom || this !== d;
      if (!(this.isProjectionDirty || (y = this.parent) != null && y.isProjectionDirty || f && (this.isSharedProjectionDirty || this.isTransformDirty) || this.resolvedRelativeTargetAt === Et.timestamp))
        return;
      const { layout: m, layoutId: p } = this.options;
      if (this.isTreeAnimating = !!((E = this.parent) != null && E.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(m || p))
        return;
      qn(this.layoutCorrected, this.layout.layoutBox);
      const g = this.treeScale.x, b = this.treeScale.y;
      k_(this.layoutCorrected, this.treeScale, this.path, f && (d.relativeTarget && !d.relativeParent.resumingFrom ? d.relativeParent : !0)), d.layout && !d.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (d.target = d.layout.layoutBox, d.targetWithTransforms = Tt());
      const { target: v } = d;
      if (!v) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (mg(this.prevProjectionDelta.x, this.projectionDelta.x), mg(this.prevProjectionDelta.y, this.projectionDelta.y)), ll(this.projectionDelta, this.layoutCorrected, v, this.latestValues), (this.treeScale.x !== g || this.treeScale.y !== b || !Ag(this.projectionDelta.x, this.prevProjectionDelta.x) || !Ag(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", v));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(d = !0) {
      var m;
      const f = this.options.visualElement;
      f != null && f.current && (f.isProjectionPending = !0, f.requestFlush()), d && ((m = this.getStack()) == null || m.scheduleRender()), this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = Gi(), this.projectionDelta = Gi(), this.projectionDeltaWithTransform = Gi();
    }
    setAnimationOrigin(d, f = !1, m) {
      var N, H, A;
      const p = this.snapshot, g = p ? p.latestValues : {}, b = { ...this.latestValues }, v = Gi();
      (N = this.relativeParent) != null && N.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !f;
      const y = Tt(), E = (p == null ? void 0 : p.source) !== ((H = this.layout) == null ? void 0 : H.source), P = this.getStack(), M = !P || P.members.length <= 1, j = E && !M && this.options.crossfade !== !1 && !this.path.some(dS);
      this.animationProgress = 0;
      let k;
      const $ = m == null ? void 0 : m.interpolateProjection(d), S = (A = this.layout) == null ? void 0 : A.layoutBox;
      let L = S && [S.x.min, S.x.max, S.y.min, S.y.max].map((T, z) => {
        const { translate: F, scale: ie, originPoint: ge } = d[z < 2 ? "x" : "y"];
        return (T - ge) * (ie - 1) + F;
      });
      L != null && L.every(isFinite) || (L = void 0), this.animationEdges = L, this.edgeValues = this.startVelocity = this.impulse = this.relativeVelocity = this.relativeStart = void 0;
      const R = p == null ? void 0 : p.velocity, C = (p == null ? void 0 : p.relativeVelocity) || R;
      if (C != null && C.slice(0, 4).some(Boolean) && this.getClosestProjectingParent() && (this.relativeStart = C), R && L) {
        const T = R.slice(0, 4).map((z, F) => z + (E ? R[4 + (F >> 1)] : 0));
        T.some(Boolean) && (this.startVelocity = $ ? b_(d.x.translate, d.y.translate, { x: (T[0] + T[1]) / 2, y: (T[2] + T[3]) / 2 }) : T);
      }
      this.mixTargetDelta = (T) => {
        var ge;
        const z = T / 1e3, F = $ == null ? void 0 : $(z), ie = this.edgeValues;
        for (let te = 0; te < 2; te++) {
          const le = te ? "y" : "x";
          ie ? iS(v[le], d[le], this.layout.layoutBox[le], ie[te * 2], ie[te * 2 + 1]) : rS(v[le], d[le], z);
        }
        if (F && (v.x.translate = F.x, v.y.translate = F.y), this.setTargetDelta(v), this.relativeTarget && this.relativeTargetOrigin && this.layout && ((ge = this.relativeParent) != null && ge.layout)) {
          cl(y, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0);
          const te = this.relativeTargetOrigin, le = y;
          if (aS(this.relativeTarget, te, le, z), this.isSpringLayout) {
            const X = this.relativeTarget, re = this.impulse || 0, ee = this.relativeStart, V = mt.now(), U = (V - this.relativeTime) / 1e3;
            this.relativeTime = V;
            const be = this.relativeVelocity || (this.relativeVelocity = [0, 0, 0, 0]);
            for (let ae = 0; ae < 4; ae++) {
              const se = ae < 2 ? "x" : "y", D = ae & 1 ? "max" : "min";
              ee && (X[se][D] += ee[ae] * re), k && U > 0 && (be[ae] = (X[se][D] - k[se][D]) / U);
            }
          }
          k && T_(this.relativeTarget, k) && (this.isProjectionDirty = !1), k || (k = Tt()), qn(k, this.relativeTarget);
        }
        E && (this.animationValues = b, g_(b, g, this.latestValues, z, j, M)), (F == null ? void 0 : F.rotate) !== void 0 && (this.animationValues || (this.animationValues = b), this.animationValues.pathRotation = F.rotate), this.animationValues && this.scheduleRender(), this.animationProgress = z;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(d) {
      var p, g, b;
      this.notifyListeners("animationStart");
      const f = this.isSpringLayout = d.type === "spring", { transition: m } = this.options;
      (p = this.currentAnimation) == null || p.stop(), (b = (g = this.resumingFrom) == null ? void 0 : g.currentAnimation) == null || b.stop(), this.resumingFrom && (this.resumingFrom.edgeValues = void 0), this.pendingAnimation && An(this.pendingAnimation), this.pendingAnimation = et.update(() => {
        var P;
        Fo.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = oa(0)), this.motionValue.jump(0, !1);
        const v = this.startVelocity;
        this.startVelocity = void 0;
        let y = d, E = 0;
        if (f) {
          if (d.mass === "auto") {
            const j = (P = this.layout) == null ? void 0 : P.layoutBox;
            y = x_(d, j && Math.sqrt(Zt(j.x) * Zt(j.y)));
          }
          const M = this.relativeStart;
          if ((v || M) && !d.repeat)
            if (typeof v == "number")
              E = v;
            else {
              const j = v && this.animationEdges;
              y = {
                ...y,
                type: (k) => {
                  const $ = [
                    k.velocity,
                    ...v || []
                  ].map((N, H) => er({
                    ...k,
                    keyframes: H ? [j[H - 1], 0] : k.keyframes,
                    velocity: N
                  })), S = $.length;
                  M && $.push(er({
                    ...k,
                    keyframes: [0, 0],
                    velocity: 1e3,
                    restDelta: 0.5,
                    restSpeed: 5
                  }));
                  let L = 0;
                  const R = [], C = {
                    calculatedDuration: null,
                    next: (N) => {
                      L = N;
                      const H = $[0].next(N);
                      let A = H.done;
                      for (let T = 1; T < $.length; T++) {
                        const { value: z, done: F } = $[T].next(N);
                        T < S ? R[T - 1] = z : this.impulse = z / 1e3, A = A && F;
                      }
                      return j && (this.edgeValues = R), H.done = A, H;
                    }
                  };
                  return C.calculatedDuration = wl(C), C.next(0), this.edgeVelocity = (N) => $[N + 1].velocity(L), C;
                }
              };
            }
        }
        this.motionValue.run(op(lS(m), "", this.motionValue, [0, 1e3], {
          ...y,
          velocity: E,
          isSync: !0,
          onUpdate: (M) => {
            this.mixTargetDelta(M), d.onUpdate && d.onUpdate(M);
          },
          onComplete: () => {
            d.onComplete && d.onComplete(), this.completeAnimation();
          }
        })), this.currentAnimation = this.motionValue.animation, uw(this.currentAnimation, this), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      var d;
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0), (d = this.getStack()) == null || d.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = this.edgeValues = this.edgeVelocity = this.impulse = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      var d;
      this.currentAnimation && (this.edgeValues = this.impulse = void 0, (d = this.mixTargetDelta) == null || d.call(this, O_), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const d = this.getLead(), { targetWithTransforms: f, layout: m, latestValues: p } = d;
      let { target: g } = d;
      if (!(!f || !g || !m)) {
        if (this !== d && this.layout && u0(this.options.animationType, this.layout.layoutBox, m.layoutBox)) {
          const { layoutBox: b } = this.layout, v = g;
          g = this.target || Tt(), zg(g.x, v.x, b.x), zg(g.y, v.y, b.y);
        }
        qn(f, g), Bo(f, p), ll(this.projectionDeltaWithTransform, this.layoutCorrected, f, p);
      }
    }
    registerSharedNode(d, f) {
      this.sharedNodes.has(d) || (this.sharedNodes.set(d, new A_()), this.stacksChanged++), this.sharedNodes.get(d).add(f);
      const p = f.options.initialPromotionConfig;
      f.promote({
        transition: p == null ? void 0 : p.transition,
        preserveFollowOpacity: p != null && p.shouldPreserveFollowOpacity ? p.shouldPreserveFollowOpacity(f) : void 0
      });
    }
    isLead() {
      const d = this.getStack();
      return d ? d.lead === this : !0;
    }
    getLead() {
      var d;
      return ((d = this.getStack()) == null ? void 0 : d.lead) || this;
    }
    getPrevLead() {
      var d;
      return (d = this.getStack()) == null ? void 0 : d.prevLead;
    }
    getStack() {
      const { layoutId: d } = this.options;
      if (!d)
        return;
      const { root: f } = this, m = f.stacksChanged + ":" + d;
      return this.stackFor !== m && (this.stack = f.sharedNodes.get(d), this.stackFor = m), this.stack;
    }
    promote({ needsReset: d, transition: f, preserveFollowOpacity: m } = {}) {
      var p;
      (p = this.getStack()) == null || p.promote(this, m), d && (this.projectionDelta = void 0, this.needsReset = !0), f && this.setOptions({ transition: f });
    }
    relegate() {
      var d;
      return ((d = this.getStack()) == null ? void 0 : d.relegate(this)) || !1;
    }
    resetSkewAndRotation() {
      const { visualElement: d } = this.options;
      if (!d)
        return;
      const { latestValues: f } = d;
      if (!e0(f))
        return;
      const m = {};
      ["z", "skew", "skewZ", ...ca].forEach((p) => {
        f[p] && (m[p] = f[p], d.setStaticValue(p, 0), this.animationValues && (this.animationValues[p] = 0));
      }), d.render();
      for (const p in m)
        d.setStaticValue(p, m[p]), this.animationValues && (this.animationValues[p] = m[p]);
      d.scheduleRender();
    }
    applyProjectionStyles(d, f) {
      if (!this.instance || this.isSVG)
        return;
      const { written: m } = this, p = (k, $) => {
        m[k] !== $ && (d[k] = m[k] = $);
      }, g = this.getLead(), b = (k) => {
        (k || this.wroteLayer) && !(f != null && f.willChange) && !this.latestValues.willChange && (this.wroteLayer = k, p("willChange", k ? "transform" : ""));
      };
      if (!this.isVisible && g !== this) {
        p("visibility", "hidden"), b();
        return;
      }
      const v = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, p("visibility", ""), p("opacity", ""), p("pointerEvents", Oo(f == null ? void 0 : f.pointerEvents) || ""), d.transform = v ? v(this.latestValues, "") : "none", b();
        return;
      }
      if (!this.projectionDelta || !this.layout || !g.target) {
        (this.options.layoutId || this.needsShow) && (this.needsShow = !1, p("visibility", ""), p("opacity", this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1), p("pointerEvents", Oo(f == null ? void 0 : f.pointerEvents) || "")), this.hasProjected && !zs(this.latestValues) && (d.transform = v ? v({}, "") : "none", this.hasProjected = !1), b();
        return;
      }
      p("visibility", "");
      const y = g.animationValues || g.latestValues, E = g !== this || Vo(this.latestValues) || wu(this.latestValues) ? (this.applyTransformsToTarget(), this.projectionDeltaWithTransform) : this.projectionDelta;
      let P = j_(E, this.treeScale, y);
      b(P !== "none" && this.hasLayer), v && (P = v(y, P)), d.transform = P;
      const { x: M, y: j } = this.projectionDelta;
      p("transformOrigin", `${M.origin * 100}% ${j.origin * 100}% 0`), p("opacity", g.animationValues ? (
        /**
         * If the lead component is animating, assign this either
         * the entering/leaving opacity.
         */
        g === this ? y.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : y.opacityExit
      ) : (
        /**
        * Or we're not animating at all, set the lead component to
        * its layout opacity and other components to hidden.
        */
        g === this ? y.opacity !== void 0 ? y.opacity : "" : y.opacityExit !== void 0 ? y.opacityExit : 0
      ));
      for (const k in di) {
        if (y[k] === void 0)
          continue;
        const { correct: $, applyTo: S, isCSSVariable: L } = di[k], R = P === "none" ? y[k] : $(y[k], g);
        if (S) {
          const C = S.length;
          for (let N = 0; N < C; N++)
            d[S[N]] = R;
        } else
          L ? d.setProperty(k, R) : d[k] = R;
      }
      this.options.layoutId && p("pointerEvents", g === this ? Oo(f == null ? void 0 : f.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = this.dragSnapshot = this.dragAncestor = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((d) => {
        var f;
        return (f = d.currentAnimation) == null ? void 0 : f.stop();
      }), this.root.nodes.forEach(Vg), this.root.sharedNodes.clear(), this.root.stacksChanged++;
    }
  };
}
function zo(e, n) {
  var a;
  const { options: i } = e;
  !e.inTree && (n || i.layout || i.layoutId || i.alwaysMeasureLayout || !e.parent || (a = i.visualElement) != null && a.getProps().onBeforeLayoutMeasure) && (e.inTree = !0, e.parent && zo(e.parent, !0), e.instance && (e.root.nodes.add(e), n && e.root.isUpdating && e.resetSkewAndRotation()));
}
function H_(e) {
  e.updateLayout(), Q_(e);
}
function U_(e) {
  var i, a, l, o;
  const n = ((i = e.resumeFrom) == null ? void 0 : i.snapshot) || e.snapshot;
  if (e.isLead() && e.layout && n && e.hasListeners("didUpdate")) {
    const { layoutBox: d, measuredBox: f } = e.layout, { animationType: m } = e.options, p = n.source !== e.layout.source, g = (j, k) => {
      if (m === "size")
        ns(($) => {
          const S = Zt(j[$]);
          j[$].min = k[$].min, j[$].max = j[$].min + S;
        });
      else if (m === "x" || m === "y") {
        const $ = m === "x" ? "y" : "x";
        _u(j[$], k[$]);
      } else u0(m, n.layoutBox, d) && ns(($) => {
        const S = Zt(k[$]);
        j[$].max = j[$].min + S, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[$].max = e.relativeTarget[$].min + S);
      });
    }, b = p ? n.measuredBox : n.layoutBox;
    g(b, d);
    const v = Gi();
    ll(v, d, n.layoutBox);
    const y = Gi();
    ll(y, p ? e.applyTransform(f, !0) : d, b);
    const E = !fp(v);
    let P = !1;
    const M = e.getClosestProjectingParent();
    if ((!p || M != null && M.options.layoutRoot && ((a = e.resumeFrom) != null && a.path.includes(M))) && M && !M.resumeFrom) {
      const { snapshot: j, layout: k } = M;
      if (j && k) {
        const $ = e.options.layoutAnchor || void 0, S = Tt();
        cl(S, p ? e.resumeFrom.applyTransform(n.layoutBox, !0, void 0, !0, M.depth + 1) : n.layoutBox, j.layoutBox, $);
        const L = Tt();
        cl(L, d, k.layoutBox, $), p && g(S, L), a0(S, L) || (P = !0), M.options.layoutRoot && (e.relativeTarget = L, e.relativeTargetOrigin = S, e.relativeParent = M);
      }
    }
    e.notifyListeners("didUpdate", {
      layout: d,
      snapshot: n,
      delta: y,
      layoutDelta: v,
      hasLayoutChanged: E,
      hasRelativeLayoutChanged: P
    });
  } else e.isLead() && ((o = (l = e.options).onExitComplete) == null || o.call(l));
  e.options.transition = void 0;
}
function W_(e) {
  e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)), e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
}
function G_(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function K_(e) {
  e.clearSnapshot();
}
function Vg(e) {
  e.clearMeasurements();
}
function Y_(e) {
  e.isLayoutDirty = !0, e.updateLayout();
}
function Bg(e) {
  e.isLayoutDirty = !1;
}
function Q_(e) {
  const { snapshot: n, dragAncestor: i } = e, a = (i == null ? void 0 : i.isAnimationBlocked) && i.layout;
  if (!n || !a || e.resumeFrom || e.isAnimationBlocked)
    return;
  const l = i.dragSnapshot;
  ns((o) => Hn(n.layoutBox[o], a.layoutBox[o].min - l.layoutBox[o].min));
}
function d0(e) {
  e.shouldResetTransform = !0, dl(e), (typeof e.latestValues.x == "string" || typeof e.latestValues.y == "string") && (e.isLayoutDirty = !0), e.updateScroll("snapshot");
}
function X_(e) {
  e.isAnimationBlocked && e.layout && (e.path.forEach(d0), dl(e), e.dragSnapshot = e.measure());
}
function Z_(e) {
  e.isAnimationBlocked && e.layout && !e.isLayoutDirty && (e.snapshot = e.dragSnapshot || e.layout, e.isLayoutDirty = !0);
}
function J_(e) {
  var n;
  e.relativeTarget && ((n = e.relativeParent) != null && n.isLayoutDirty) && (e.currentAnimation ? e.isLayoutDirty = !0 : (e.targetDelta = void 0, e.removeRelativeTarget()));
}
function eS(e) {
  const { visualElement: n } = e.options;
  n != null && n.getProps().onBeforeLayoutMeasure && n.notify("BeforeLayoutMeasure"), e.resetTransform();
}
function Fg(e) {
  e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0;
}
function tS(e) {
  e.resolveTargetDelta();
}
function nS(e) {
  e.calcProjection();
}
function sS(e) {
  e.resetSkewAndRotation();
}
function iS(e, n, i, a, l) {
  const o = i.max - i.min, d = o ? Math.max(0, (o + l - a) / o) : 1, f = e.originPoint = n.originPoint;
  e.origin = n.origin, e.scale = d, e.translate = i.min + a - (f + (i.min - f) * d);
}
function rS(e, n, i) {
  e.translate = vt(n.translate, 0, i), e.scale = vt(n.scale, 1, i), e.origin = n.origin, e.originPoint = n.originPoint;
}
function qg(e, n, i, a) {
  e.min = vt(n.min, i.min, a), e.max = vt(n.max, i.max, a);
}
function aS(e, n, i, a) {
  qg(e.x, n.x, i.x, a), qg(e.y, n.y, i.y, a);
}
const oS = (e) => mn.has(e) || !!di[e] || /^(transform|origin|opacity|visibility|pointerEvents)/.test(e);
let Ki;
function lS(e) {
  Ki || (Ki = /* @__PURE__ */ new Map(), et.update(cS, !1, !0));
  let n = Ki.get(e);
  return n || Ki.set(e, n = {}), n;
}
function cS() {
  const e = Ki;
  Ki = void 0, e.forEach((n) => {
    var i;
    return (i = n.animation) == null ? void 0 : i.start();
  });
}
function dS(e) {
  var n;
  return ((n = e.animationValues) == null ? void 0 : n.opacityExit) !== void 0;
}
const uS = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
};
function zg(e, n, i) {
  e.max = Zt(i) + (e.min = n.min);
}
function u0(e, n, i) {
  return e === "position" || e === "preserve-aspect" && !C_(Tg(n), Tg(i), 0.2);
}
function pS(e) {
  var n;
  return e !== e.root && ((n = e.scroll) == null ? void 0 : n.wasRoot);
}
function hi(e, n, i, a = { passive: !0 }) {
  return e.addEventListener(n, i, a), () => e.removeEventListener(n, i, a);
}
function p0(e, n, i) {
  const a = Jy(e, i), { scroll: l } = n;
  return l && (Hn(a.x, l.offset.x), Hn(a.y, l.offset.y)), a;
}
const f0 = () => {
  var e, n;
  return {
    x: document.documentElement.scrollLeft || ((e = document.body) == null ? void 0 : e.scrollLeft) || 0,
    y: document.documentElement.scrollTop || ((n = document.body) == null ? void 0 : n.scrollTop) || 0
  };
}, fS = /* @__PURE__ */ c0({
  attachResizeListener: (e, n) => hi(e, "resize", n),
  measureScroll: () => {
    const e = f0(), { body: n } = document, i = n && getComputedStyle(n);
    if ((i == null ? void 0 : i.position) === "fixed") {
      const { left: a, top: l } = n.getBoundingClientRect();
      e.x || (e.x = Math.max(0, parseFloat(i.marginLeft) - a)), e.y || (e.y = Math.max(0, parseFloat(i.marginTop) - l));
    }
    return e;
  },
  checkIsScrollRoot: () => !0
}), Ho = {
  current: void 0
}, mS = /* @__PURE__ */ c0({
  measureScroll: (e) => ({
    x: e.scrollLeft,
    y: e.scrollTop
  }),
  defaultParent: () => {
    if (!Ho.current) {
      const e = new fS({});
      e.mount(window), e.setOptions({ layoutScroll: !0 }), Ho.current = e;
    }
    return Ho.current;
  },
  resetTransform: (e, n) => {
    e.style.transform = n !== void 0 ? n : "none";
  },
  checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed"
}), Cu = { current: null }, m0 = { current: !1 }, hS = typeof window < "u";
function gS() {
  if (m0.current = !0, !!hS)
    if (window.matchMedia) {
      const e = window.matchMedia("(prefers-reduced-motion)"), n = () => Cu.current = e.matches;
      e.addEventListener("change", n), n();
    } else
      Cu.current = !1;
}
const Zr = {
  updateScroll: () => {
    Zr.scroll || (Zr.scroll = { offset: f0() });
  }
};
function vS(e, n, i) {
  const a = {
    measure: new Ji(),
    didUpdate: new Ji()
  };
  let l, o = [];
  const d = {
    instance: n,
    root: Zr,
    path: [Zr],
    options: {},
    isMeasureOnly: !0,
    setOptions: (m) => {
      d.options = { ...d.options, ...m }, l == null || l.setOptions(m);
    },
    /**
     * Truthy like the full node's method, which HTMLVisualElement reads
     * (rather than calls) to default transform values.
     */
    isProjecting: Xt,
    applyProjectionStyles: Xt,
    prepareFlush: Xt,
    removeElementScroll: (m) => m,
    mount: (m) => {
      d.instance = m;
    },
    updateLayout: () => {
      const { instance: m } = d;
      if (!m)
        return;
      const { style: p } = m, { transform: g } = p, { transformTemplate: b } = e.getProps();
      p.transform = b ? b({}, "") : "none";
      const v = p0(m, Zr, e.getTransformPagePoint());
      p.transform = g, r0(v), d.layout = { layoutBox: v }, a.measure.notify();
    },
    addEventListener: (m, p) => {
      var g;
      return l ? l.addEventListener(m, p) : ((g = a[m]) == null ? void 0 : g.add(p)) || Xt;
    },
    /**
     * Hand over to a full node, and forward its events to listeners
     * added to this one. `release` is for a node drag() then owns, and
     * runs when this node is released.
     */
    upgrade: ([m, p]) => {
      l = m, m.setOptions(d.options), d.isAnimationBlocked && (m.isAnimationBlocked = !0), o = ["measure", "didUpdate"].map((g) => m.addEventListener(g, (...b) => a[g].notify(...b))), p && o.push(p);
    },
    /**
     * Keep the VisualElement's reference, so a remount (e.g. in
     * StrictMode) mounts this node again.
     */
    unmount: () => {
      d.instance = void 0;
    }
  }, f = () => {
    o.forEach((m) => m()), d.unmount(), e.projection === d && (e.projection = void 0);
  };
  return e.projection = d, [d, f];
}
const ir = (e) => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1;
function mp(e) {
  return {
    point: {
      x: e.pageX,
      y: e.pageY
    }
  };
}
const yS = (e) => (n) => ir(n) && e(n, mp(n));
function Jr(e, n, i, a) {
  return hi(e, n, yS(i), a);
}
const Hg = /* @__PURE__ */ new Set(["auto", "scroll"]);
class h0 {
  constructor(n, i, { transformPagePoint: a, contextWindow: l, dragSnapToOrigin: o = !1, distanceThreshold: d = 3, element: f, immediate: m } = {}) {
    if (this.handlers = {}, this.scrollPositions = /* @__PURE__ */ new Map(), this.isOtherPointer = ({ pointerId: M }) => this.pointerId != null && M != null && M !== this.pointerId, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.hasPendingMove = !1, this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Po(this.lastRawMoveEventInfo, this.transformPagePoint));
      const M = Bd(this.lastMoveEventInfo, this.history), j = !!this.startEvent, { point: k, offset: $ } = M;
      if (!j && !(Math.sqrt($.x ** 2 + $.y ** 2) >= this.distanceThreshold))
        return;
      this.history.push({ ...k, timestamp: mt.now() });
      const { onStart: S, onMove: L } = this.handlers;
      j || (S == null || S(this.lastMoveEvent, M), this.startEvent = this.lastMoveEvent), L == null || L(this.lastMoveEvent, M);
    }, this.handlePointerMove = (M, j, k) => {
      this.isOtherPointer(M) || (k && M.preventDefault(), this.handleScroll(window), this.lastMoveEvent = M, this.lastRawMoveEventInfo = j, this.lastMoveEventInfo = Po(j, this.transformPagePoint), this.hasPendingMove = !0, et.update(this.updatePoint, !0));
    }, this.handlePointerUp = (M, j) => {
      if (this.isOtherPointer(M))
        return;
      this.hasPendingMove && this.updatePoint(), this.end();
      const { onEnd: k, onSessionEnd: $, resumeAnimation: S } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && (S == null || S()), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const L = Bd(M.type === "pointercancel" ? this.lastMoveEventInfo : Po(j, this.transformPagePoint), this.history);
      this.startEvent && (k == null || k(M, L)), $ == null || $(M, L);
    }, !ir(n))
      return;
    this.pointerId = n.pointerId, this.dragSnapToOrigin = o, this.handlers = i, this.transformPagePoint = a, this.distanceThreshold = m ? 0 : d;
    const p = l || window, g = mp(n), b = Po(g, this.transformPagePoint), { point: v } = b;
    this.history = [{ ...v, timestamp: mt.now() }];
    const { onSessionStart: y } = i;
    if (y && y(n, Bd(b, this.history)), f) {
      let M = f.parentElement;
      for (; M; ) {
        const j = getComputedStyle(M);
        (Hg.has(j.overflowX) || Hg.has(j.overflowY)) && this.scrollPositions.set(M, Vd(M)), M = M.parentElement;
      }
      this.scrollPositions.set(window, Vd(window)), this.removeScrollListeners = ta(
        // Capture listener catches element scroll events as they bubble
        hi(window, "scroll", (j) => this.handleScroll(j.target), {
          capture: !0
        }),
        // Direct window scroll listener (window scroll doesn't bubble)
        hi(window, "scroll", () => this.handleScroll(window), {})
      );
    }
    const E = n.pointerType === "mouse" && this.scrollPositions.size > 1, P = { passive: !E, capture: !0 };
    this.removeListeners = ta(Jr(p, "pointermove", (M, j) => this.handlePointerMove(M, j, E), P), Jr(p, "pointerup", this.handlePointerUp, P), Jr(p, "pointercancel", this.handlePointerUp, P)), m && (this.handlePointerMove(n, g), this.updatePoint());
  }
  /**
   * Handle scroll compensation during drag.
   *
   * For element scroll: adjusts history origin since pageX/pageY doesn't change.
   * For window scroll: adjusts lastMoveEventInfo since pageX/pageY would change.
   */
  handleScroll(n) {
    const i = this.scrollPositions.get(n);
    if (!i)
      return;
    const a = n === window, l = Vd(n), o = { x: l.x - i.x, y: l.y - i.y };
    o.x === 0 && o.y === 0 || (a ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += o.x, this.lastMoveEventInfo.point.y += o.y) : (this.history[0].x -= o.x, this.history[0].y -= o.y), this.scrollPositions.set(n, l), et.update(this.updatePoint, !0));
  }
  updateHandlers(n) {
    this.handlers = n;
  }
  end() {
    var n, i;
    (n = this.removeListeners) == null || n.call(this), (i = this.removeScrollListeners) == null || i.call(this), this.scrollPositions.clear(), An(this.updatePoint);
  }
}
const Vd = (e) => e === window ? { x: window.scrollX, y: window.scrollY } : {
  x: e.scrollLeft,
  y: e.scrollTop
};
function Po(e, n) {
  return n ? { point: n(e.point) } : e;
}
function Ug(e, n) {
  return { x: e.x - n.x, y: e.y - n.y };
}
function Bd({ point: e }, n) {
  return {
    point: e,
    delta: Ug(e, g0(n)),
    offset: Ug(e, bS(n)),
    velocity: xS(n, 0.1)
  };
}
function bS(e) {
  return e[0];
}
function g0(e) {
  return e[e.length - 1];
}
function xS(e, n) {
  if (e.length < 2)
    return { x: 0, y: 0 };
  let i = e.length - 1, a;
  const l = g0(e);
  for (; i >= 0 && (a = e[i], !(l.timestamp - a.timestamp > /* @__PURE__ */ rn(n))); )
    i--;
  a === e[0] && e.length > 2 && l.timestamp - a.timestamp > /* @__PURE__ */ rn(n) * 2 && (a = e[1]);
  const o = /* @__PURE__ */ na(l.timestamp - a.timestamp);
  if (o === 0)
    return { x: 0, y: 0 };
  const d = {
    x: (l.x - a.x) / o,
    y: (l.y - a.y) / o
  };
  return d.x === 1 / 0 && (d.x = 0), d.y === 1 / 0 && (d.y = 0), d;
}
const kS = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function wS(e) {
  return kS.has(e.tagName) || e.isContentEditable === !0;
}
const _S = /* @__PURE__ */ new WeakMap(), zn = {
  x: !1,
  y: !1
};
function ul() {
  return zn.x || zn.y;
}
function SS(e) {
  return e === "x" || e === "y" ? zn[e] ? null : (zn[e] = !0, () => {
    zn[e] = !1;
  }) : zn.x || zn.y ? null : (zn.x = zn.y = !0, () => {
    zn.x = zn.y = !1;
  });
}
function $S(e, { min: n, max: i }, a) {
  return n !== void 0 && e < n ? e = a ? vt(n, e, a.min) : Math.max(e, n) : i !== void 0 && e > i && (e = a ? vt(i, e, a.max) : Math.min(e, i)), e;
}
function Wg(e, n) {
  const i = {};
  return e !== void 0 && (i.min = e), n !== void 0 && (i.max = n), i;
}
function Gg(e, n) {
  let i = n.min - e.min, a = n.max - e.max;
  return n.max - n.min < e.max - e.min && ([i, a] = [a, i]), { min: i, max: a };
}
function CS(e, n) {
  return {
    x: Gg(e.x, n.x),
    y: Gg(e.y, n.y)
  };
}
function ES(e, n) {
  let i = 0.5;
  const a = Zt(e), l = Zt(n);
  return l > a ? i = /* @__PURE__ */ Ko(n.min, n.max - a, e.min) : a > l && (i = /* @__PURE__ */ Ko(e.min, e.max - l, n.min)), ks(0, 1, i);
}
const Eu = 0.35;
function MS(e = Eu) {
  return e === !1 ? e = 0 : e === !0 && (e = Eu), {
    x: Kg(e, "left", "right"),
    y: Kg(e, "top", "bottom")
  };
}
function Kg(e, n, i) {
  return {
    min: Yg(e, n),
    max: Yg(e, i)
  };
}
function Yg(e, n) {
  return typeof e == "number" ? e : e[n] || 0;
}
function Fd(e) {
  let n = "";
  for (const i of e.path) {
    i.scroll = void 0, i.updateScroll();
    const { scroll: a } = i;
    i !== e.root && a && (n += a.offset.x + "," + a.offset.y + ",");
  }
  return n;
}
class PS {
  constructor(n, i, a = () => n.getProps()) {
    this.releaseAxis = i, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.elastic = Tt(), this.press = (l) => {
      const o = this.visualElement.current, { drag: d, dragListener: f = !0 } = this.getProps(), m = l.target, p = m !== o && wS(m);
      d && f && !p && this.start(l);
    }, this.visualElement = n, this.readProps = a;
  }
  start(n, i = {}) {
    var p, g;
    if (((p = this.visualElement.presenceContext) == null ? void 0 : p.isPresent) === !1)
      return;
    const a = (b) => {
      i.snapToCursor && this.snapToCursor(b), this.stopAnimation();
    }, l = (b, v) => {
      var k, $;
      const { drag: y, dragConstraints: E, dragPropagation: P, onDragStart: M } = this.getProps();
      if (y && !P && ((k = this.openDragLock) == null || k.call(this), this.openDragLock = SS(y), !this.openDragLock))
        return;
      this.latestPointerEvent = b, this.latestPanInfo = v, this.isDragging = !0, this.currentDirection = null;
      const { projection: j } = this.visualElement;
      j != null && j.isMeasureOnly && (Fd(j), j.updateLayout()), this.resolveConstraints(), j && (j.isAnimationBlocked = !0, j.target = void 0), ns((S) => {
        var R;
        let L = this.getAxisMotionValue(S).get() || 0;
        if (_l(L) && (L = lp(L, this.visualElement.current) || 0), Ce.test(L))
          L = parseFloat(L);
        else if (ss.test(L)) {
          const C = (R = j == null ? void 0 : j.layout) == null ? void 0 : R.layoutBox[S];
          C && (L = Zt(C) * (parseFloat(L) / 100));
        }
        this.originPoint[S] = L;
      }), this.point = typeof E == "function" && E(this), M && et.update(() => M(b, v), !1, !0), yu(this.visualElement, "transform"), ($ = this.visualElement.animationState) == null || $.setActive("whileDrag", !0);
    }, o = (b, v) => {
      this.latestPointerEvent = b, this.latestPanInfo = v;
      const { dragPropagation: y, dragDirectionLock: E, onDirectionLock: P, onDrag: M } = this.getProps();
      if (!y && !this.openDragLock)
        return;
      const { offset: j } = v;
      if (E && this.currentDirection === null) {
        if (this.currentDirection = TS(j), this.currentDirection === null)
          return;
        P && P(this.currentDirection);
      }
      this.updateAxis("x", j), this.updateAxis("y", j), this.point && this.point.move(), this.visualElement.render(), M && et.update(() => M(b, v), !1, !0);
    }, d = (b, v) => {
      this.stop(b, v), this.latestPointerEvent = this.latestPanInfo = null;
    }, f = () => {
      const { dragSnapToOrigin: b } = this.getProps();
      (b || this.constraints || this.point) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: m } = this.getProps();
    this.panSession && this.stop(), this.panSession = new h0(n, {
      onSessionStart: a,
      onStart: l,
      onMove: o,
      onSessionEnd: d,
      resumeAnimation: f
    }, {
      ...i,
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: m,
      contextWindow: (g = this.visualElement.current) == null ? void 0 : g.ownerDocument.defaultView,
      element: this.visualElement.current
    });
  }
  /**
   * @param dragAxes - The axes to animate on release, if not the `drag`
   * prop's, e.g. when drag was disabled mid-gesture.
   */
  stop(n, i, a) {
    const l = n || this.latestPointerEvent, o = i || this.latestPanInfo, d = this.isDragging;
    if (this.cancel(), !d || !o || !l)
      return;
    const { velocity: f } = o;
    this.startAnimation(f, a);
    const { onDragEnd: m } = this.getProps();
    m && et.postRender(() => m(l, o));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: n, animationState: i } = this.visualElement;
    n && (n.isAnimationBlocked = !1), this.endPanSession(), !this.getProps().dragPropagation && this.openDragLock && (this.openDragLock(), this.openDragLock = null), i == null || i.setActive("whileDrag", !1);
  }
  /**
   * Clean up the pan session without modifying other drag state.
   * This is used during unmount to ensure event listeners are removed
   * without affecting projection animations or drag locks.
   */
  endPanSession() {
    var n;
    (n = this.panSession) == null || n.end(), this.panSession = void 0;
  }
  updateAxis(n, i) {
    const { drag: a } = this.readProps();
    if (!i || !qi(n, a, this.currentDirection))
      return;
    const l = this.getAxisMotionValue(n);
    let o = this.originPoint[n] + i[n];
    const d = this.constraints && this.constraints[n];
    d && (o = $S(o, d, this.elastic[n])), this.point ? this.point[n] = o : l.set(o);
  }
  resolveConstraints() {
    const { dragConstraints: n, dragElastic: i } = this.getProps();
    if (Lo(n))
      (!this.constraints || this.scroll !== Fd(this.visualElement.projection)) && (this.constraints = this.resolveRefConstraints());
    else if (n && typeof n == "object") {
      const { top: a, left: l, bottom: o, right: d } = n;
      this.constraints = {
        x: Wg(l, d),
        y: Wg(a, o)
      };
    } else
      this.constraints = !1;
    this.elastic = MS(i);
  }
  resolveRefConstraints() {
    const { dragConstraints: n, onMeasureDragConstraints: i } = this.getProps();
    if (!Lo(n))
      return !1;
    const a = Qg(n), { projection: l } = this.visualElement;
    if (!l || !l.layout)
      return !1;
    this.scroll = Fd(l);
    const o = p0(a, l.root, this.visualElement.getTransformPagePoint());
    let d = CS(l.layout.layoutBox, l.removeElementScroll(o));
    if (i) {
      const f = i(c_(d));
      f && (d = Zy(f));
    }
    return d;
  }
  startAnimation(n, i) {
    const { drag: a, dragMomentum: l, dragElastic: o, dragTransition: d, dragSnapToOrigin: f, onDragTransitionEnd: m } = this.getProps(), p = {
      bounceStiffness: o ? 200 : 1e6,
      bounceDamping: o ? 40 : 1e7,
      timeConstant: 750,
      restDelta: 1,
      restSpeed: 10,
      ...d
    }, g = (y) => l && !(this.point && f) && qi(y, i || a, this.currentDirection) ? n[y] : 0;
    if (this.point && !f)
      return this.point.release({ x: g("x"), y: g("y") }, p).then(m);
    const b = this.constraints || {}, v = ns((y) => {
      if (!qi(y, i || a, this.currentDirection))
        return;
      let E = b[y] || {};
      (f === !0 || f === y) && (E = { min: 0, max: 0 });
      const P = {
        type: "inertia",
        velocity: g(y),
        ...p,
        ...E
      }, M = this.getAxisMotionValue(y);
      return yu(this.visualElement, y), this.releaseAxis(y, M, P, this.visualElement);
    });
    return Promise.all(v).then(m);
  }
  stopAnimation() {
    ns((n) => this.getAxisMotionValue(n).stop());
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(n) {
    const i = `_drag${n.toUpperCase()}`, l = this.readProps()[i];
    return l || this.visualElement.getValue(n, this.visualElement.latestValues[n] ?? 0);
  }
  /**
   * Measure the live box - projection.layout may or may not include the
   * drag transform, depending on when it was measured.
   */
  snapToCursor({ clientX: n, clientY: i }) {
    var f;
    const { drag: a } = this.getProps(), l = { x: n, y: i }, o = ((f = this.visualElement.getTransformPagePoint()) == null ? void 0 : f(l)) || l, d = this.visualElement.measureViewportBox();
    ns((m) => {
      if (!qi(m, a, this.currentDirection))
        return;
      const p = this.getAxisMotionValue(m), { min: g, max: b } = d[m];
      p.set((p.get() || 0) + o[m] - vt(g, b, 0.5));
    });
  }
  /**
   * When the viewport resizes we want to check if the measured constraints
   * have changed and, if so, reposition the element within those new constraints
   * relative to where it was before the resize.
   */
  scalePositionWithinConstraints() {
    var f;
    if (!this.visualElement.current)
      return;
    const { drag: n, dragConstraints: i } = this.getProps(), { projection: a } = this.visualElement;
    if (!Lo(i) || !a || !this.constraints)
      return;
    this.stopAnimation();
    const l = this.constraints, o = { x: 0, y: 0 };
    ns((m) => {
      const p = this.getAxisMotionValue(m).get();
      o[m] = ES({ min: p, max: p }, l[m]);
    });
    const { transformTemplate: d } = this.visualElement.getProps();
    this.visualElement.current.style.transform = d ? d({}, "") : "none", (f = a.root) == null || f.updateScroll(), a.updateLayout(), this.constraints = !1, this.resolveConstraints(), ns((m) => {
      const p = this.getAxisMotionValue(m);
      if (!qi(m, n, null) || !p.get())
        return;
      const { min: g, max: b } = this.constraints[m];
      p.set(vt(g, b, o[m]));
    }), this.visualElement.render();
  }
  addListeners() {
    var p;
    if (!this.visualElement.current)
      return;
    _S.set(this.visualElement, this);
    const n = this.visualElement.current, i = Jr(n, "pointerdown", this.press);
    let a;
    const l = () => {
      const { dragConstraints: g } = this.getProps(), b = Lo(g) && Qg(g);
      b && (this.constraints = this.resolveRefConstraints(), a || (a = LS(n, b, () => this.scalePositionWithinConstraints())));
    }, { projection: o } = this.visualElement, d = o.addEventListener("measure", l);
    o.layout || ((p = o.root) == null || p.updateScroll(), o.updateLayout()), et.read(l);
    const f = hi(window, "resize", () => this.scalePositionWithinConstraints()), m = o.addEventListener("didUpdate", (({ delta: g, hasLayoutChanged: b }) => {
      this.isDragging && b && (ns((v) => {
        if (!qi(v, this.getProps().drag, this.currentDirection))
          return;
        const y = this.getAxisMotionValue(v);
        this.originPoint[v] += g[v].translate, y.set(y.get() + g[v].translate);
      }), this.visualElement.render());
    }));
    return () => {
      f(), i(), d(), m(), a == null || a();
    };
  }
  getProps() {
    const n = this.readProps(), { dragElastic: i = Eu, dragMomentum: a = !0 } = n;
    return { ...n, dragElastic: i, dragMomentum: a };
  }
}
function Lo(e) {
  return !!e && typeof e == "object" && ("current" in e || "nodeType" in e);
}
const Qg = (e) => "current" in e ? e.current : e;
function LS(e, n, i) {
  if (typeof ResizeObserver > "u")
    return Xt;
  const a = /* @__PURE__ */ new Set([e, n]), l = new ResizeObserver((o) => o.forEach(({ target: d }) => a.delete(d) || i()));
  return a.forEach((o) => l.observe(o)), cp(() => l.disconnect());
}
function qi(e, n, i) {
  return (n === !0 || n === e) && (i === null || i === e);
}
const TS = (e, n = 10) => Math.abs(e.y) > n ? "y" : Math.abs(e.x) > n ? "x" : null, AS = (e, n, i, a) => n.start(N2(e, n, 0, i, a, !1));
class RS extends PS {
  constructor(n, i) {
    super(n, AS, i);
  }
}
function v0(e, n) {
  const i = Q2(e), a = new AbortController(), l = {
    passive: !0,
    ...n,
    signal: a.signal
  }, o = cp(() => a.abort());
  return [i, l, o];
}
function NS(e) {
  return !(e.pointerType === "touch" || ul());
}
function jS(e, n, i = {}) {
  n = dp(n);
  const [a, l, o] = v0(e, i);
  return a.forEach((d) => {
    let f = !1, m = !1, p;
    const g = () => {
      d.removeEventListener("pointerleave", E);
    }, b = (M) => {
      p && (p(M), p = void 0), g();
    }, v = (M) => {
      f = !1, window.removeEventListener("pointerup", v), window.removeEventListener("pointercancel", v), m && (m = !1, b(M));
    }, y = () => {
      f = !0, window.addEventListener("pointerup", v, l), window.addEventListener("pointercancel", v, l);
    }, E = (M) => {
      if (M.pointerType !== "touch") {
        if (f) {
          m = !0;
          return;
        }
        b(M);
      }
    }, P = (M) => {
      if (!NS(M))
        return;
      m = !1;
      const j = n(d, M);
      typeof j == "function" && (p = j, d.addEventListener("pointerleave", E, l));
    };
    d.addEventListener("pointerenter", P, l), d.addEventListener("pointerdown", y, l);
  }), o;
}
const y0 = (e, n) => n ? e === n ? !0 : y0(e, n.parentElement) : !1, IS = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function DS(e) {
  return IS.has(e.tagName) || e.isContentEditable === !0;
}
const Mu = /* @__PURE__ */ new WeakSet();
function Xg(e) {
  return (n) => {
    n.key === "Enter" && e(n);
  };
}
function qd(e, n) {
  e.dispatchEvent(new PointerEvent("pointer" + n, { isPrimary: !0, bubbles: !0 }));
}
const OS = (e, n) => {
  let i = !1;
  const a = Xg(() => {
    i || Mu.has(e) || (i = !0, qd(e, "down"));
  }), l = Xg(() => {
    i && (i = !1, qd(e, "up"));
  });
  e.addEventListener("keydown", a, n), e.addEventListener("keyup", l, n), e.addEventListener("blur", () => {
    e.removeEventListener("keydown", a), e.removeEventListener("keyup", l), i && qd(e, "cancel");
  }, { ...n, once: !0 });
};
function VS(e) {
  return ir(e) && !ul();
}
const Zg = /* @__PURE__ */ new WeakSet(), BS = 100, FS = 8, Jg = (e, n, i) => Math.hypot(e.clientX - n.clientX, e.clientY - n.clientY) > i, ev = (e) => e.preventDefault();
function qS(e, n, i = {}) {
  n = dp(n);
  const [a, l, o] = v0(e, i), d = /* @__PURE__ */ new WeakMap(), f = (m) => {
    var X;
    const p = m.currentTarget;
    if (!VS(m) || Zg.has(m))
      return;
    i.stopPropagation && Zg.add(m);
    const { count: g = 1, countTimeout: b = 0.3, hold: v = 0, repeat: y } = i, E = mt.now(), P = /* @__PURE__ */ rn(v), M = /* @__PURE__ */ rn(b);
    let j = d.get(p);
    j != null && j.expire(Jg(j.event, m, BS)) ? j = void 0 : j && (An(j.expire), d.delete(p));
    const k = j ? j.count + 1 : 1, $ = k >= g, S = $ && (v || y);
    let L = !v, R = 0, C;
    if (Mu.add(p), j)
      C = j.handlers;
    else {
      const re = n(p, m);
      C = typeof re == "function" ? { onComplete: re } : re || {};
    }
    $ && L && ((X = C.onActive) == null || X.call(C));
    const N = /* @__PURE__ */ rn(y);
    let H = P || N, A = E + H, T = !0;
    const z = () => {
      var ee, V, U;
      if (l.signal.aborted)
        return An(z);
      let re = Math.min(1 - (A - mt.now()) / H, 1);
      T && re < 1 && (re = 0), T = !1, (ee = C.onHold) == null || ee.call(C, re), !(re < 1) && (L ? (V = C.onRepeat) == null || V.call(C, ++R) : (L = !0, (U = C.onActive) == null || U.call(C)), y ? (T = !0, A += H = N) : An(z));
    }, F = { ...l, capture: !0 }, ie = (re, ee) => {
      var V;
      if (ir(re))
        if (window.removeEventListener("pointerup", ge, F), window.removeEventListener("pointercancel", te, F), window.removeEventListener("pointermove", le, F), p.removeEventListener("contextmenu", ev), An(z), Mu.delete(p), ul() && (ee = !1), ee && !$) {
          const U = mt.now(), be = (ae) => {
            var D;
            const se = l.signal.aborted;
            if (se || ae === !0 || mt.now() - U > M)
              return An(be), d.delete(p), se || ((D = C.onComplete) == null || D.call(C, re, { success: !1 })), !0;
          };
          d.set(p, {
            count: k,
            event: m,
            handlers: C,
            expire: be
          }), et.update(be, !0);
        } else
          (V = C.onComplete) == null || V.call(C, re, {
            success: ee && L
          });
    }, ge = (re) => {
      ie(re, p === window || p === document || i.useGlobalTarget || y0(p, re.target));
    }, te = (re) => {
      ie(re, !1);
    }, le = (re) => {
      ir(re) && ((y || !L) && Jg(m, re, FS) || g > 1 && ul()) && te(re);
    };
    window.addEventListener("pointerup", ge, F), window.addEventListener("pointercancel", te, F), (S || g > 1) && window.addEventListener("pointermove", le, F), S && (et.update(z, !0), p.addEventListener("contextmenu", ev, {
      ...l,
      passive: !1
    }));
  };
  return a.forEach((m) => {
    (i.useGlobalTarget ? window : m).addEventListener("pointerdown", f, l), Io(m) && (m.addEventListener("focus", () => OS(m, l), l), !DS(m) && !m.hasAttribute("tabindex") && (m.tabIndex = 0));
  }), o;
}
let pl = {};
function zS(e) {
  pl = e;
}
function b0() {
  return pl;
}
function Pl(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
function da(e) {
  return typeof e == "string" || Array.isArray(e);
}
const Ll = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "whilePinch",
  "exit"
], tv = /* @__PURE__ */ ["initial"].concat(Ll);
function Tl(e) {
  if (Pl(e.animate))
    return !0;
  for (let n = 0; n < tv.length; n++)
    if (da(e[tv[n]]))
      return !0;
  return !1;
}
function x0(e) {
  return !!(Tl(e) || e.variants);
}
function HS(e, n, i) {
  for (const a in n) {
    const l = n[a], o = i[a];
    if (Ht(l))
      e.addValue(a, l);
    else if (Ht(o))
      e.addValue(a, oa(l, { owner: e }));
    else if (o !== l)
      if (e.hasValue(a)) {
        const d = e.getValue(a);
        d.liveStyle === !0 ? d.jump(l) : d.hasAnimated || d.set(l);
      } else {
        const d = e.getStaticValue(a);
        e.addValue(a, oa(d !== void 0 ? d : l, { owner: e }));
      }
  }
  for (const a in i)
    n[a] === void 0 && e.removeValue(a);
  return n;
}
const nv = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
class US extends J2 {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(n, i, a) {
    return {};
  }
  constructor({ parent: n, props: i, presenceContext: a, reducedMotionConfig: l, skipAnimations: o, blockInitialAnimation: d, visualState: f }, m = {}) {
    super(), this.children = /* @__PURE__ */ new Set(), this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.features = {}, this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.scheduleRender = () => {
      this.current && (this.requestFlush(), this.isAllPending = !0);
    }, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.renderNow = () => this.render();
    const { latestValues: p, motionValues: g } = f;
    this.latestValues = p, this.baseTarget = { ...p }, this.initialValues = i.initial ? { ...p } : {}, this.parent = n, this.props = i, this.presenceContext = a, this.depth = n ? n.depth + 1 : 0, this.reducedMotionConfig = l, this.skipAnimationsConfig = o, this.options = m, this.blockInitialAnimation = !!d, this.isControllingVariants = Tl(i), this.isVariantNode = x0(i), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(n && n.current);
    const b = this.scrapeMotionValuesFromProps(i, {}, this);
    for (const v in b) {
      const y = b[v];
      v !== "willChange" && p[v] !== void 0 && Ht(y) && (g && y.get() !== g[v] ? p[v] = y.get() : y.set(p[v]));
    }
  }
  mount(n) {
    var l, o, d, f;
    const i = this.presenceContext;
    if (this.hasBeenMounted && (i == null ? void 0 : i.isPresent) !== !1 && !(i != null && i.keepValuesOnRemount))
      for (const m in this.initialValues)
        (l = this.values.get(m)) == null || l.jump(this.initialValues[m]), this.latestValues[m] = this.initialValues[m];
    if (this.current = n, Y2.set(n, this), (o = this.projection) != null && o.instance || ((d = this.projection) == null || d.mount(n)), this.isVariantNode && !this.isControllingVariants) {
      let m = this;
      do
        m = m.props.inherit !== !1 && m.parent;
      while (m && !m.isVariantNode);
      if (m) {
        const { variantChildren: p } = m;
        p.add(this), this.removeFromVariantTree = () => p.delete(this);
      }
    }
    this.values.forEach((m, p) => this.bindValue(p, m)), this.hasBeenMounted && this.scheduleRender();
    const { reducedMotionConfig: a } = this;
    this.shouldReduceMotion = a !== "never" && (a === "always" || (m0.current || gS(), Cu.current)), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, (f = this.parent) == null || f.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    var n, i, a;
    (n = this.projection) == null || n.unmount(), An(this.notifyUpdate);
    for (const l in this.bindings) {
      const o = this.bindings[l];
      o && this.stop(o);
    }
    this.bindings = {}, this.shared = void 0, this.numPending = 0, this.isAllPending = !1, (i = this.removeFromVariantTree) == null || i.call(this), (a = this.parent) == null || a.removeChild(this);
    for (const l in this.events)
      this.events[l].clear();
    for (const l in this.features) {
      const o = this.features[l];
      o && (o.unmount(), o.isMounted = !1);
    }
    this.current = null;
  }
  addChild(n) {
    this.children.add(n), (this.enteringChildren || (this.enteringChildren = /* @__PURE__ */ new Set())).add(n);
  }
  removeChild(n) {
    var i;
    this.children.delete(n), (i = this.enteringChildren) == null || i.delete(n);
  }
  bindValue(n, i) {
    const a = i == null ? void 0 : i.accelerate;
    if (a != null && a.bind && El.has(n) && this.current instanceof HTMLElement) {
      this.unbind(n), this.values.set(n, i);
      const l = i.get();
      l !== void 0 && (this.latestValues[n] = l), this.bindings[n] = {
        stop: a.bind(this.current, n, a)
      };
      return;
    }
    if (this.isSilent = !0, super.bindValue(n, i), this.isSilent = !1, i && typeof window < "u" && window.MotionCheckAppearSync) {
      const l = this.bindings[n];
      if (l) {
        const { stop: o } = l, d = window.MotionCheckAppearSync(this, n, i);
        l.stop = () => {
          o == null || o(), d == null || d();
        };
      }
    }
  }
  hasValue(n) {
    return this.values.has(n);
  }
  getStaticValue(n) {
    return this.latestValues[n];
  }
  /**
   * Set the latest value of a key without a motion value. It's written
   * by the next render.
   */
  setStaticValue(n, i) {
    this.latestValues[n] = i;
  }
  /**
   * Keys that have a latest value but no motion value are bound when
   * they're first rendered.
   */
  queueAll(n) {
    if (!n)
      for (const i in this.latestValues)
        this.bindings[i] || this.bindValue(i);
    super.queueAll(n);
  }
  onChange(n) {
    this.props.onUpdate && et.preRender(this.notifyUpdate), this.projection && mn.has(n) && (this.projection.isTransformDirty = !0);
  }
  sortNodePosition(n) {
    return !this.current || !n.current || !this.sortInstanceNodePosition || this.type !== n.type ? 0 : this.sortInstanceNodePosition(this.current, n.current);
  }
  updateFeatures() {
    let n = "animation";
    for (n in pl) {
      const i = pl[n];
      if (!i)
        continue;
      const { isEnabled: a, Feature: l } = i;
      if (!this.features[n] && l && a(this.props) && (this.features[n] = new l(this)), this.features[n]) {
        const o = this.features[n];
        o.isMounted ? o.update() : (o.mount(), o.isMounted = !0);
      }
    }
  }
  /**
   * Measure the current viewport box with or without transforms.
   * Only measures axis-aligned boxes, rotate and skew must be manually
   * removed with a re-render to work.
   */
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Tt();
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(n, i) {
    var o, d, f, m;
    const { transformTemplate: a, onUpdate: l } = this.props;
    (n.transformTemplate || a) && this.current && (this.requestFlush(), this.queueAll()), (n.transformTemplate && !a || n.onUpdate && !l) && ((o = nr.get(this.current)) == null || o.demote()), this.prevProps = this.props, this.props = n, this.prevPresenceContext = this.presenceContext, this.presenceContext = i;
    for (let p = 0; p < nv.length; p++) {
      const g = nv[p], b = n["on" + g];
      (f = (d = this.propEventSubscriptions)[g]) == null || f.call(d), this.propEventSubscriptions[g] = b ? this.on(g, b) : void 0;
    }
    this.prevMotionValues = HS(this, this.scrapeMotionValuesFromProps(n, this.prevProps || {}, this), this.prevMotionValues), (m = this.handleChildMotionValue) == null || m.call(this);
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(n) {
    var i;
    return (i = this.props.variants) == null ? void 0 : i[n];
  }
  /**
   * Returns the defined default transition on this component.
   */
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getValue(n, i) {
    var a;
    return ((a = this.props.values) == null ? void 0 : a[n]) || super.getValue(n, i);
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(n, i) {
    let a = this.latestValues[n] !== void 0 || !this.current ? this.latestValues[n] : this.getBaseTargetFromProps(this.props, n) ?? this.readValueFromInstance(this.current, n, this.options);
    return a != null && (typeof a == "string" && (Bu(a) || Fu(a)) ? a = parseFloat(a) : (
      /**
       * If the value as read isn't animatable (e.g. "none") but
       * the target is, derive an animatable none from the target.
       * A value is animatable if it's a number or contains a
       * number or color, which is cheaper to check than trying
       * every value type in turn.
       */
      typeof a != "number" && !is.test(a) && is.test(i) && (a = ip(n, i))
    ), this.setBaseTarget(n, Ht(a) ? a.get() : a)), Ht(a) ? a.get() : a;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(n, i) {
    this.baseTarget[n] = i;
  }
  on(n, i) {
    return (this.events[n] || (this.events[n] = new Ji())).add(i);
  }
  notify(n, ...i) {
    var a;
    (a = this.events[n]) == null || a.notify(...i);
  }
  scheduleRenderMicrotask() {
    la.render(this.renderNow);
  }
}
class k0 extends US {
  /**
   * Declared rather than implicit, as the implicit constructor compiles
   * to super(...arguments), which is slow to run per element.
   */
  constructor(n, i) {
    super(n, i), this.KeyframeResolver = K2;
  }
  sortInstanceNodePosition(n, i) {
    return n.compareDocumentPosition(i) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(n, i) {
    const a = n.style;
    return a ? a[i] : void 0;
  }
  /**
   * A transformTemplate is called even when no transform is set.
   */
  queueAll(n) {
    super.queueAll(n), this.props.transformTemplate && this.queue(pp(this.current, this));
  }
  /**
   * Projection styles are written over the values, after any of them
   * is written.
   */
  flush() {
    var n, i;
    (n = this.projection) == null || n.prepareFlush(this), super.flush(), this.current && ((i = this.projection) == null || i.applyProjectionStyles(this.current.style, this.props.style));
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: n } = this.props;
    Ht(n) && (this.childSubscription = n.on("change", (i) => {
      this.current && (this.current.textContent = `${i}`);
    }));
  }
}
class Us {
  constructor(n) {
    this.isMounted = !1, this.node = n;
  }
  update() {
  }
}
function w0(e, { layout: n, layoutId: i }) {
  return mn.has(e) || e.startsWith("origin") || (n || i !== void 0) && (!!di[e] || e === "opacity");
}
function hp(e, n, i) {
  var d;
  const a = e.style, l = n == null ? void 0 : n.style, o = {};
  if (!a)
    return o;
  for (const f in a)
    (Ht(a[f]) || l && Ht(l[f]) || w0(f, e) || ((d = i == null ? void 0 : i.getValue(f)) == null ? void 0 : d.liveStyle) !== void 0) && (o[f] = a[f]);
  return o;
}
function WS(e) {
  return window.getComputedStyle(e);
}
class GS extends k0 {
  /**
   * Declared rather than implicit, as the implicit constructor compiles
   * to super(...arguments), which is slow to run per element.
   */
  constructor(n, i) {
    super(n, i), this.type = "html", this.bind = s_;
  }
  mount(n) {
    super.mount(n);
  }
  readValueFromInstance(n, i) {
    var a;
    if (mn.has(i))
      return (a = this.projection) != null && a.isProjecting ? sr(i) : Sy(n, i);
    {
      const l = WS(n), o = (Lk(i) ? l.getPropertyValue(i) : l[i]) || 0;
      return typeof o == "string" ? o.trim() : o;
    }
  }
  measureInstanceViewportBox(n, { transformPagePoint: i }) {
    return Jy(n, i);
  }
  scrapeMotionValuesFromProps(n, i, a) {
    return hp(n, i, a);
  }
}
function _0(e, n, i) {
  const a = hp(e, n, i);
  for (const l in e)
    if (l !== "children" && (Ht(e[l]) || Ht(n[l]))) {
      const o = xs.indexOf(l) !== -1 ? "attr" + l.charAt(0).toUpperCase() + l.substring(1) : l;
      a[o] = e[l];
    }
  return a;
}
class KS extends k0 {
  /**
   * Declared rather than implicit, as the implicit constructor compiles
   * to super(...arguments), which is slow to run per element.
   */
  constructor(n, i) {
    super(n, i), this.type = "svg", this.measureInstanceViewportBox = Tt, this.bind = o_;
  }
  getBaseTargetFromProps(n, i) {
    return mn.has(i) ? super.getBaseTargetFromProps(n, i) ?? sr(i) : n[i];
  }
  /**
   * An independent transform's origin is never read from the DOM, so it
   * starts from its latest or default value and renders on mount.
   */
  getDefaultValue(n) {
    return mn.has(n) ? this.latestValues[n] ?? sr(n) : void 0;
  }
  readValueFromInstance(n, i) {
    return l_(n, i);
  }
  scrapeMotionValuesFromProps(n, i, a) {
    return _0(n, i, a);
  }
}
function S0(e, n) {
  if (!Array.isArray(n))
    return !1;
  const i = n.length;
  if (i !== e.length)
    return !1;
  for (let a = 0; a < i; a++)
    if (n[a] !== e[a])
      return !1;
  return !0;
}
const YS = [...Ll].reverse(), Pu = {}, sv = (e) => (e == null ? void 0 : e.out) === !0 ? e : e == null ? void 0 : e.out;
function QS(e) {
  let n = (f) => Promise.all(f.map(({ animation: m, options: p }) => ig(e, m, p))), i = iv(), a = !0, l = !1;
  function o(f) {
    var L;
    const { props: m, parent: p, manuallyAnimateOnMount: g } = e, { initial: b } = m, v = a || l, y = [], E = (R = b) => {
      var C;
      return typeof R != "boolean" && mi(e, Array.isArray(R) ? R[0] : R, (C = e.presenceContext) == null ? void 0 : C.custom) || void 0;
    };
    let P, M = {}, j = 1 / 0, k = e;
    do
      k = k.props.inherit !== !1 && k.parent;
    while (k && !k.isControllingVariants);
    const $ = v && sv((L = E(b ?? (k && k.props.initial))) == null ? void 0 : L.transition);
    if (YS.forEach((R, C) => {
      var U, be;
      const N = i[R], H = m[R], A = k && k.props[R], T = H !== void 0 ? H : da(A) || A === !1 ? A : void 0, z = da(T), F = R === f ? N.isActive : null, ie = z && H === void 0 && !(v && g);
      if (N.protectedKeys = M, !N.isActive && F === null || !T && !N.prevProp || Pl(T) || typeof T == "boolean")
        return;
      if (F === !1 && (j = C), R === "exit" && N.isActive && F !== !0) {
        M = {
          ...M,
          ...N.prevResolvedValues
        };
        return;
      }
      const ge = XS(N.prevProp, T);
      let te = ge || z && (F && !ie || C > j), le = !1;
      const X = Array.isArray(T) ? T : [T], re = {};
      let ee;
      if (F !== !1)
        for (const ae of X) {
          const { transition: se, transitionEnd: D, ...B } = mi(e, ae, zy(e, R)) || {};
          Object.assign(re, B, D), ee = sv(se) || ee;
        }
      const { prevResolvedValues: V } = N;
      N.protectedKeys = { ...M };
      for (const ae in { ...V, ...re }) {
        if (ae in M)
          continue;
        const se = re[ae], D = V[ae], B = Array.isArray(se) && Array.isArray(D) ? !S0(se, D) || ge : se !== D;
        let I;
        if (B && se == null)
          P || (P = /* @__PURE__ */ new Map()), P.has(ae) || P.set(ae, N.prevOut);
        else if (B || se !== void 0 && (P != null && P.has(ae))) {
          te = !0, I = (P == null ? void 0 : P.get(ae)) || $, P != null && P.delete(ae) && (le = !0), N.needsAnimating[ae] = !0;
          const G = e.getValue(ae);
          G && (G.liveStyle = !1);
        } else
          N.protectedKeys[ae] = !0;
        N.out[ae] = I;
      }
      if (N.prevProp = T, N.prevResolvedValues = re, N.prevOut = ee, N.isActive && (M = { ...M, ...re }), te && (!(ie && ge) || le))
        for (const ae of X) {
          const se = { type: R };
          if (typeof ae == "string" && v && g && (p != null && p.enteringChildren)) {
            const D = (be = (U = mi(p, ae)) == null ? void 0 : U.transition) == null ? void 0 : be.delayChildren;
            se.delay = Oy(p.enteringChildren, e, D);
          }
          y.push({ animation: ae, options: se });
        }
    }), P != null && P.size) {
      const R = {}, C = E();
      let N = C == null ? void 0 : C.transition;
      P.forEach((H, A) => {
        H && (N = {
          ...N || e.getDefaultTransition(),
          [A]: H
        });
        const T = e.getValue(A);
        T && (T.liveStyle = !0);
        const z = C && !Array.isArray(b) ? C[A] : void 0, F = e.getBaseTargetFromProps(m, A);
        R[A] = (z !== void 0 ? z : F !== void 0 && !Ht(F) ? F : e.initialValues[A] === void 0 ? e.baseTarget[A] : void 0) ?? null;
      }), N && (R.transition = N), y.push({ animation: R });
    }
    const S = v && e.blockInitialAnimation || a && !g && (m.initial === !1 || m.initial === m.animate);
    return a = l = !1, !S && y.length ? n(y) : Promise.resolve();
  }
  function d(f, m) {
    var g;
    if (i[f].isActive === m)
      return Promise.resolve();
    (g = e.variantChildren) == null || g.forEach((b) => {
      var v;
      return (v = b.animationState) == null ? void 0 : v.setActive(f, m);
    }), i[f].isActive = m;
    const p = o(f);
    for (const b in i)
      i[b].protectedKeys = Pu;
    return p;
  }
  return {
    animateVisualElement: ig,
    setTarget: Hy,
    animateChanges: o,
    setActive: d,
    /**
     * Allows tests to inject a mocked animate function.
     * @internal
     */
    setAnimateFunction: (f) => {
      n = f(e);
    },
    getState: () => i,
    reset: () => {
      i = iv(), l = !0;
    }
  };
}
function XS(e, n) {
  return typeof n == "string" ? n !== e : Array.isArray(n) ? !S0(n, e) : !1;
}
function iv() {
  const e = {};
  for (const n of Ll)
    e[n] = {
      isActive: n === "animate",
      protectedKeys: Pu,
      needsAnimating: {},
      prevResolvedValues: Pu,
      out: {}
    };
  return e;
}
const ZS = {
  setProperty(e, n) {
    this[e] = n;
  }
};
function $0(e, n, i, a) {
  const l = {}, o = {
    style: Object.create(ZS),
    attrs: l,
    tagName: a,
    ownerSVGElement: a && null,
    /**
     * A framework takes the dash attributes by their camel case
     * names.
     */
    setAttribute: (f, m) => l[f.replace(/^stroke-d/, "strokeD")] = m,
    removeAttribute: (f) => delete l[f]
  }, d = { latestValues: n, getProps: () => i };
  for (const f in n) {
    const m = e(o, d, f);
    m.shared || m();
  }
  i.transformTemplate && pp(o, d);
  for (const f in d.shared)
    d.shared[f]();
  return o;
}
const JS = (e, n, i) => (e.tagName === "svg" ? i !== "viewBox" : Yy.includes(i)) ? Ml(e, n, i) : Qy(e, n, i);
let rv = !1;
function e5(e) {
  return !!this[e];
}
function ma() {
  if (rv)
    return b0();
  const e = {
    animation: ["variants", ...Ll],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"]
  }, n = {};
  for (const i in e) {
    const a = e[i];
    n[i] = {
      isEnabled: (l) => a.some(e5, l)
    };
  }
  return zS(n), rv = !0, n;
}
function gp(e) {
  const n = ma();
  for (const i in e)
    n[i] = {
      ...n[i],
      ...e[i]
    };
}
let t5 = 0;
class n5 extends Us {
  constructor() {
    super(...arguments), this.id = t5++;
  }
  update() {
    var d, f;
    const { presenceContext: n, animationState: i } = this.node;
    if (!n || !i)
      return;
    this.stop || (this.stop = (d = n.register) == null ? void 0 : d.call(n, this.id, this.node));
    const { isPresent: a, onExitComplete: l } = n;
    if (a === !this.exit)
      return;
    if (a) {
      if (this.exit === !0) {
        const { initial: m } = this.node.getProps();
        if (m && !Array.isArray(m)) {
          const { transition: p, transitionEnd: g, ...b } = mi(this.node, m) || {};
          for (const v in b)
            (f = this.node.getValue(v)) == null || f.jump(b[v]);
        }
        this.node.blockInitialAnimation = !1, i.reset(), i.animateChanges();
      } else
        i.setActive("exit", !1);
      this.exit = void 0;
      return;
    }
    const o = this.exit = i.setActive("exit", !0);
    l && o.then(() => {
      this.exit === o && (this.exit = !0, l(this.id));
    });
  }
  mount() {
    this.update();
  }
  unmount() {
    var n;
    (n = this.stop) == null || n.call(this), this.stop = void 0;
  }
}
let av = !1;
const s5 = () => {
  av || (av = !0, gp({ exit: { Feature: n5 } }));
}, vp = /* @__PURE__ */ Z.createContext({
  transformPagePoint: (e) => e,
  isStatic: !1,
  reducedMotion: "never"
});
function ov(e, n) {
  if (typeof e == "function")
    return e(n);
  e != null && (e.current = n);
}
function i5(...e) {
  return (n) => {
    let i = !1;
    const a = e.map((l) => {
      const o = ov(l, n);
      return !i && typeof o == "function" && (i = !0), o;
    });
    if (i)
      return () => {
        for (let l = 0; l < a.length; l++) {
          const o = a[l];
          typeof o == "function" ? o() : ov(e[l], null);
        }
      };
  };
}
function r5(...e) {
  return Z.useCallback(i5(...e), e);
}
const lv = (e) => {
  const { width: n, height: i } = (e == null ? void 0 : e.getBoundingClientRect()) || {};
  return [
    n / (e == null ? void 0 : e.offsetWidth) || 1,
    i / (e == null ? void 0 : e.offsetHeight) || 1
  ];
}, C0 = (e) => {
  var d;
  let { left: n, top: i } = e.getBoundingClientRect(), a = e;
  for (; a = a.parentElement || ((d = a.parentNode) == null ? void 0 : d.host); ) {
    const { scrollLeft: f, scrollTop: m } = a;
    if (f || m) {
      const [p, g] = lv(a);
      n += f * p, i += m * g;
    }
    if (getComputedStyle(a).position === "fixed")
      break;
  }
  const [l, o] = lv(e.offsetParent);
  return [n / l, i / o];
};
class a5 extends Z.Component {
  getSnapshotBeforeUpdate(n) {
    const i = this.props.getElement();
    if (Io(i) && n.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const a = i.offsetParent, l = Io(a) && a.offsetWidth || 0, o = Io(a) && a.offsetHeight || 0, d = getComputedStyle(i), f = this.props.sizeRef.current;
      f.height = parseFloat(d.height), f.width = parseFloat(d.width), f.top = i.offsetTop, f.left = i.offsetLeft, f.right = l - f.width - f.left, f.bottom = o - f.height - f.top, f.direction = d.direction, f.point = C0(i);
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function o5({ children: e, isPresent: n, anchorX: i, anchorY: a, root: l, pop: o, popNode: d }) {
  var P;
  const f = Z.useId(), m = Z.useRef(null), p = Z.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: "ltr"
  }), { nonce: g } = Z.useContext(vp), b = o !== !1 ? ((P = e.props) == null ? void 0 : P.ref) ?? (e == null ? void 0 : e.ref) : void 0, v = r5(m, b), y = () => {
    var M;
    return m.current || ((M = d == null ? void 0 : d.current) == null ? void 0 : M.current);
  }, E = (M) => {
    const { width: j, height: k, top: $, left: S, right: L, bottom: R, direction: C } = p.current, N = C === "rtl", H = i === "left" ? N ? `right:${L}` : `left:${S}` : N ? `left:${S}` : `right:${L}`, A = a === "bottom" ? `bottom:${R}` : `top:${$}`;
    M == null || M.insertRule(`[data-motion-pop-id="${f}"]{position:absolute!important;width:${j}px!important;height:${k}px!important;${H}px!important;${A}px!important}`);
  };
  return Z.useInsertionEffect(() => {
    const { width: M, height: j } = p.current, k = y();
    if (n || !k)
      return;
    const $ = k.hasAttribute("inert"), S = () => {
      $ || k.removeAttribute("inert");
    };
    if (k.setAttribute("inert", ""), o === !1 || !M || !j)
      return S;
    k.dataset.motionPopId = f;
    const L = k.ownerDocument, R = L.createElement("style");
    g && (R.nonce = g);
    const C = l ?? L.head;
    C.appendChild(R), E(R.sheet);
    let N = 0, H = 0;
    return la.setup(() => {
      const [A, T] = C0(k);
      N = p.current.point[0] - A, H = p.current.point[1] - T;
    }), la.read(() => {
      const { sheet: A } = R;
      if (!A || !N && !H)
        return;
      const T = p.current;
      T.left += N, T.right -= N, T.top += H, T.bottom -= H, A.deleteRule(0), E(A);
    }), () => {
      S(), k.removeAttribute("data-motion-pop-id"), C.contains(R) && C.removeChild(R);
    };
  }, [n]), w.jsx(a5, { isPresent: n, getElement: y, sizeRef: p, pop: o, children: o === !1 ? e : Z.cloneElement(e, { ref: v }) });
}
const l5 = ({ children: e, initial: n, isPresent: i, onExitComplete: a, custom: l, presenceAffectsLayout: o, mode: d, anchorX: f, anchorY: m, root: p }) => {
  s5();
  const g = ua(c5), b = Z.useId(), v = Z.useRef(), y = Z.useRef(i), E = Z.useRef(a);
  Zi(() => {
    y.current = i, E.current = a;
  });
  let P = !0, M = Z.useMemo(() => (P = !1, {
    id: b,
    initial: n,
    isPresent: i,
    custom: l,
    onExitComplete: (j) => {
      g.set(j, !0);
      for (const k of g.values())
        if (!k)
          return;
      a && a();
    },
    register: (j, k) => {
      var $, S;
      return g.set(j, !1), k && ((S = ($ = k.parent) == null ? void 0 : $.presenceContext) == null ? void 0 : S.id) !== b && (v.current = k), () => {
        var L;
        g.delete(j), !y.current && !g.size && ((L = E.current) == null || L.call(E));
      };
    }
  }), [i, g, a]);
  return o && P && (M = { ...M }), Z.useMemo(() => {
    g.forEach((j, k) => g.set(k, !1));
  }, [i]), Z.useEffect(() => {
    !i && !g.size && a && a();
  }, [i]), e = w.jsx(o5, { pop: d === "popLayout", isPresent: i, anchorX: f, anchorY: m, root: p, popNode: v, children: e }), w.jsx(yl.Provider, { value: M, children: e });
};
function c5() {
  return /* @__PURE__ */ new Map();
}
function E0(e = !0) {
  const n = Z.useContext(yl);
  if (n === null)
    return [!0, null];
  const { isPresent: i, onExitComplete: a, register: l } = n, o = Z.useId();
  Z.useEffect(() => {
    if (e)
      return l(o);
  }, [e]);
  const d = Z.useCallback(() => e && a && a(o), [o, a, e]);
  return !i && a ? [!1, d] : [!0];
}
const Wr = (e) => e.key || "";
function cv(e) {
  const n = [];
  return Z.Children.forEach(e, (i) => {
    Z.isValidElement(i) && n.push(i);
  }), n;
}
const d5 = ({ children: e, custom: n, initial: i = !0, onExitComplete: a, presenceAffectsLayout: l = !0, mode: o = "sync", propagate: d = !1, anchorX: f = "left", anchorY: m = "top", root: p }) => {
  const [g, b] = E0(d), v = Z.useMemo(() => cv(e), [e]), y = d && !g ? [] : v.map(Wr), E = Z.useRef(!0), P = ua(() => /* @__PURE__ */ new Map()), M = Z.useRef(/* @__PURE__ */ new Set()), [j, k] = Z.useState(v), [$, S] = Z.useState(v);
  Zi(() => {
    d && !g && !$.length && (b == null || b());
  }, [g, d, $.length, b]);
  const L = Z.useRef();
  Z.useEffect(() => () => {
    const N = L.current;
    L.current = void 0, N == null || N();
  }, [$]), Zi(() => {
    E.current = !1;
    for (let N = 0; N < $.length; N++) {
      const H = Wr($[N]);
      y.includes(H) ? (P.delete(H), M.current.delete(H)) : P.get(H) !== !0 && P.set(H, !1);
    }
  }, [$, y.length, y.join("-")]);
  const R = [];
  if (v !== j) {
    let N = [...v], H = 0;
    for (const A of $) {
      const T = y.indexOf(Wr(A));
      T === -1 ? (N.splice(H++, 0, A), R.push(A)) : H = T + R.length + 1;
    }
    return R.every((A) => P.get(Wr(A))) ? N = v : o === "wait" && (N = R), S(cv(N)), k(v), null;
  }
  const { forceRender: C } = Z.useContext(Vu);
  return w.jsx(w.Fragment, { children: $.map((N) => {
    const H = Wr(N), A = d && !g ? !1 : v === $ || y.includes(H), T = () => {
      if (M.current.has(H))
        return;
      if (P.has(H))
        M.current.add(H), P.set(H, !0);
      else
        return;
      let z = !0;
      P.forEach((F) => {
        F || (z = !1);
      }), z && (C == null || C(), k([]), d && (b == null || b()), L.current = a);
    };
    return w.jsx(l5, { isPresent: A, initial: !E.current || i ? void 0 : !1, custom: n, presenceAffectsLayout: l, mode: o, root: p, onExitComplete: A ? void 0 : T, anchorX: f, anchorY: m, children: N }, H);
  }) });
}, u5 = /* @__PURE__ */ Z.createContext({
  strict: !1
}), ha = /* @__PURE__ */ Z.createContext({});
function p5(e, n) {
  if (Tl(e)) {
    const { initial: i, animate: a } = e;
    return {
      initial: i === !1 || da(i) ? i : void 0,
      animate: da(a) ? a : void 0
    };
  }
  return e.inherit !== !1 ? n : {};
}
function f5(e) {
  const { initial: n, animate: i } = p5(e, Z.useContext(ha));
  return Z.useMemo(() => ({ initial: n, animate: i }), [dv(n), dv(i)]);
}
function dv(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
function M0(e, n, i) {
  for (const a in n)
    !Ht(n[a]) && !w0(a, i) && (e[a] = n[a]);
}
function m5(e, n) {
  return Z.useMemo(() => ({ ...$0(Ml, n, e).style }), [n]);
}
function h5(e, n) {
  const i = e.style || {}, a = {};
  return M0(a, i, e), Object.assign(a, m5(e, n)), a;
}
function g5(e, n) {
  const i = {}, a = h5(e, n);
  return e.drag && e.dragListener !== !1 && (i.draggable = !1, a.userSelect = a.WebkitUserSelect = a.WebkitTouchCallout = "none", a.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (i.tabIndex = 0), i.style = a, i;
}
function v5(e, n, i, a) {
  const l = Z.useMemo(() => {
    const { attrs: o, style: d } = $0(JS, n, e, a);
    return { ...o, style: { ...d } };
  }, [n]);
  if (e.style) {
    const o = {};
    return M0(o, e.style, e), { ...l, style: { ...o, ...l.style } };
  }
  return l;
}
const y5 = /* @__PURE__ */ new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "tap",
  "propagate",
  "ignoreStrict",
  "viewport",
  "pinch"
]);
function fl(e) {
  return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || y5.has(e);
}
function b5(e, n) {
  return e.startsWith("on") ? !fl(e) : (n == null ? void 0 : n(e)) ?? !fl(e);
}
function x5(e, n, i, a) {
  const l = {};
  for (const o in e)
    if (!(o === "values" && typeof e.values == "object") && !Ht(e[o])) {
      if (o === "fx") {
        e.fx && (l.fx = "");
        continue;
      }
      (b5(o, a) || i === !0 && fl(o) || !n && !fl(o) || // If trying to use native HTML drag events, forward drag listeners
      e.draggable && o.startsWith("onDrag")) && (l[o] = e[o]);
    }
  return l;
}
const k5 = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view"
];
function yp(e) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof e != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    e.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(k5.indexOf(e) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(e))
    )
  );
}
function w5(e, n, i, { latestValues: a }, l, o = !1, d, f) {
  const p = (d ?? yp(e) ? v5 : g5)(n, a, l, e), g = x5(n, typeof e == "string", o, f), { children: b } = n, v = Z.useMemo(() => Ht(b) ? b.get() : b, [b]);
  return Z.createElement(e, e !== Z.Fragment ? {
    ...g,
    ...p,
    ref: i,
    children: v
  } : { children: v });
}
function _5({ scrapeMotionValuesFromProps: e }, n, i, a) {
  const l = {};
  return {
    latestValues: S5(n, i, a, e, l),
    motionValues: l
  };
}
function S5(e, n, i, a, l) {
  const o = {}, d = a(e, {});
  for (const y in d)
    o[y] = l[y] = Oo(d[y]);
  let { initial: f, animate: m } = e;
  const p = Tl(e), g = x0(e);
  n && g && !p && e.inherit !== !1 && (f === void 0 && (f = n.initial), m === void 0 && (m = n.animate));
  let b = i ? i.initial === !1 : !1;
  b = b || f === !1;
  const v = b ? m : f;
  if (v && typeof v != "boolean" && !Pl(v)) {
    const y = Array.isArray(v) ? v : [v];
    for (let E = 0; E < y.length; E++) {
      const P = qy(e, y[E]);
      if (P) {
        const { transitionEnd: M, transition: j, ...k } = P;
        for (const $ in k) {
          let S = k[$];
          if (Array.isArray(S)) {
            const L = b ? S.length - 1 : 0;
            S = S[L];
          }
          S !== null && (o[$] = $ === "opacity" && S === 0 && !b && !d.opacity ? 1e-3 : S);
        }
        for (const $ in M)
          o[$] = M[$];
      }
    }
  }
  return o;
}
const P0 = (e) => (n, i) => {
  const a = Z.useContext(ha), l = Z.useContext(yl), o = () => _5(e, n, a, l);
  return i ? o() : ua(o);
}, $5 = /* @__PURE__ */ P0({
  scrapeMotionValuesFromProps: hp
}), C5 = /* @__PURE__ */ P0({
  scrapeMotionValuesFromProps: _0
});
function uv(e, n, i = (a, l) => a === l) {
  if (e === n)
    return !0;
  const a = e == null ? void 0 : e.constructor;
  if (!n || a !== n.constructor || a !== Object && a !== Array)
    return !1;
  let l = 0;
  for (const o in n)
    if (l++, !i(e[o], n[o]))
      return !1;
  for (const o in e)
    l--;
  return !l;
}
const E5 = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
function M5(e, n, i) {
  const a = Z.useRef(i);
  Z.useInsertionEffect(() => {
    a.current = i;
  });
  const l = Z.useRef(null);
  return Z.useCallback((o) => {
    var f;
    o && ((f = e.onMount) == null || f.call(e, o)), n && (o ? n.mount(o) : n.unmount());
    const d = a.current;
    if (typeof d == "function")
      if (o) {
        const m = d(o);
        typeof m == "function" && (l.current = m);
      } else l.current ? (l.current(), l.current = null) : d(o);
    else d && (d.current = o);
  }, [n]);
}
const bp = /* @__PURE__ */ Z.createContext({});
function P5(e, n, i, a, l, o) {
  var $, S;
  const { visualElement: d, project: f } = Z.useContext(ha), m = Z.useContext(u5), p = Z.useContext(yl), g = Z.useContext(vp), b = g.reducedMotion, v = g.skipAnimations, y = Z.useRef(null), E = Z.useRef(!1);
  a = a || m.renderer, !y.current && a && (y.current = a(e, {
    visualState: n,
    parent: d,
    props: i,
    presenceContext: p,
    blockInitialAnimation: p ? p.initial === !1 : !1,
    reducedMotionConfig: b,
    skipAnimations: v,
    isSVG: o
  }), E.current && y.current && (y.current.manuallyAnimateOnMount = !0));
  const P = y.current, M = Z.useContext(bp);
  P && l && (P.type === "html" || P.type === "svg") && (f == null || f(), l.create(P, i, M)), Z.useInsertionEffect(() => {
    P && P.props !== i && P.update(i, p);
  });
  const j = i[Uy], k = Z.useRef(!!j && typeof window < "u" && !(($ = window.MotionHandoffIsComplete) != null && $.call(window, j)) && ((S = window.MotionHasOptimisedAnimation) == null ? void 0 : S.call(window, j)));
  return Zi(() => {
    var L;
    !E.current || !P || ((L = P.animationState) == null || L.animateChanges(), P.enteringChildren = void 0);
  }, []), Zi(() => {
    var L;
    E.current = !0, P && (window.MotionIsMounted = !0, P.updateFeatures(), P.scheduleRenderMicrotask(), k.current && ((L = P.animationState) == null || L.animateChanges()));
  }), Z.useEffect(() => {
    var L;
    P && (k.current || ((L = P.animationState) == null || L.animateChanges()), k.current && (queueMicrotask(() => {
      var R;
      (R = window.MotionHandoffMarkAsComplete) == null || R.call(window, j);
    }), k.current = !1), P.enteringChildren = void 0);
  }), P;
}
function pv(e, { forwardMotionProps: n = !1, type: i } = {}, a, l, o) {
  a && gp(a);
  const d = i ? i === "svg" : yp(e), f = d ? C5 : $5;
  function m(b, v) {
    var S, L;
    let y;
    const E = A5(b);
    ua(() => {
      var R, C;
      return !!((C = (R = Ho.current) == null ? void 0 : R.sharedNodes.get(E)) != null && C.lead) && b.initial;
    }) && (b = { ...b, initial: !1 });
    const P = {
      ...Z.useContext(vp),
      ...b,
      layoutId: E
    }, { isStatic: M, isValidProp: j } = P, k = f5(b), $ = f(b, M);
    if (M && L5(b), !M && typeof window < "u") {
      const R = o == null ? void 0 : o(P, k), C = Z.useRef(void 0), N = R5(P);
      k.visualElement = P5(e, $, P, l, N.ProjectionNode, d), (N.isEnabled || (L = (S = k.visualElement) == null ? void 0 : S.projection) != null && L.options.layoutId) && (y = C.current || (C.current = R || N.MeasureLayout));
    }
    return w.jsxs(ha.Provider, { value: k, children: [y && k.visualElement ? w.jsx(y, { visualElement: k.visualElement, ...P }) : null, w5(e, b, M5($, k.visualElement, v), $, M, n, d, j)] });
  }
  m.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
  const p = Z.forwardRef(m), g = typeof e == "string" ? Z.memo(p, T5) : p;
  return g[E5] = e, g;
}
function L5(e) {
  const [, n] = Z.useReducer((i) => i + 1, 0);
  Z.useEffect(() => {
    const i = [], a = () => queueMicrotask(n), l = (o = {}) => {
      for (const d in o) {
        const f = o[d];
        Ht(f) && i.push(f.on("change", a));
      }
    };
    return l(e), l(e.style), () => i.forEach((o) => o());
  });
}
const T5 = (e, n) => !n.layout && n.layoutId === void 0 && !n.drag && uv(e, n, uv);
function A5({ layoutId: e }) {
  const n = Z.useContext(Vu).id;
  return n && e !== void 0 ? n + "-" + e : e;
}
function R5(e) {
  const { drag: n, layout: i } = ma();
  return {
    ...n,
    ...i,
    isEnabled: (n == null ? void 0 : n.isEnabled(e)) || (i == null ? void 0 : i.isEnabled(e))
  };
}
function N5(e, n, i) {
  if (typeof Proxy > "u")
    return pv;
  const a = /* @__PURE__ */ new Map(), l = (d, f) => pv(d, f, e, n, i), o = l;
  return new Proxy(o, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (d, f) => f === "create" ? l : (a.has(f) || a.set(f, l(f)), a.get(f))
  });
}
const j5 = (e, n) => n.isSVG ?? yp(e) ? new KS(n) : new GS(n, {
  allowProjection: e !== Z.Fragment
});
class I5 extends Us {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(n) {
    super(n), n.animationState || (n.animationState = QS(n));
  }
  updateAnimationControlsSubscription() {
    const { animate: n } = this.node.getProps();
    Pl(n) && (this.unmountControls = n.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    var n;
    this.node.getProps().animate !== ((n = this.node.prevProps) == null ? void 0 : n.animate) && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var n;
    this.node.animationState.reset(), (n = this.unmountControls) == null || n.call(this);
  }
}
let ea;
const D5 = (e) => {
  ea = ir(e) ? e : void 0;
}, ml = () => {
  ea = void 0;
}, fv = {
  pointerdown: D5,
  pointerup: ml,
  pointercancel: ml
}, mv = (e) => {
  for (const n in fv)
    window[e](n, fv[n], !0);
};
function O5() {
  return typeof window > "u" ? ml : (mv("addEventListener"), () => {
    mv("removeEventListener"), ml();
  });
}
class L0 extends Us {
  constructor(n) {
    super(n), this.removeGroupControls = Xt, this.removeListeners = Xt, this.controls = new RS(n);
  }
  mount() {
    const { dragControls: n } = this.node.getProps();
    n && (this.removeGroupControls = n.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Xt;
    const { current: i } = this.node;
    ea && (i != null && i.contains(ea.target)) && this.controls.press(ea);
  }
  update() {
    const { dragControls: n, drag: i } = this.node.getProps(), { dragControls: a, drag: l } = this.node.prevProps || {};
    n !== a && (this.removeGroupControls(), n && (this.removeGroupControls = n.subscribe(this.controls))), l && !i && this.controls.stop(void 0, void 0, l);
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const zd = (e) => (n, i) => {
  e && et.update(() => e(n, i), !1, !0);
};
class V5 extends Us {
  onPointerDown(n) {
    var i;
    this.session = new h0(n, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      // Fixes https://github.com/motiondivision/motion/issues/2270
      contextWindow: (i = this.node.current) == null ? void 0 : i.ownerDocument.defaultView
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: n, onPanStart: i, onPan: a, onPanEnd: l } = this.node.getProps();
    return {
      onSessionStart: zd(n),
      onStart: zd(i),
      onMove: zd(a),
      onEnd: (o, d) => {
        delete this.session, l && et.postRender(() => l(o, d));
      }
    };
  }
  mount() {
    this.removePointerDownListener = Jr(this.node.current, "pointerdown", (n) => this.onPointerDown(n));
  }
  update() {
    var n;
    (n = this.session) == null || n.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    var n;
    this.removePointerDownListener(), (n = this.session) == null || n.end();
  }
}
const B5 = {
  pan: {
    Feature: V5
  },
  drag: {
    Feature: L0
  }
};
function Lu(e, n, i, a, l) {
  const { props: o } = e, d = "while" + i;
  !l && e.animationState && o[d] && e.animationState.setActive(d, a === "Start");
  const f = o["on" + i + a];
  f && et.postRender(() => f(n, mp(n)));
}
class F5 extends Us {
  mount() {
    const { current: n } = this.node;
    n && (this.unmount = jS(n, (i, a) => (Lu(this.node, a, "Hover", "Start"), (l) => Lu(this.node, l, "Hover", "End"))));
  }
  unmount() {
  }
}
class q5 extends Us {
  onFocus() {
    let n = !1;
    try {
      n = this.node.current.matches(":focus-visible");
    } catch {
      n = !0;
    }
    !n || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = ta(hi(this.node.current, "focus", () => this.onFocus()), hi(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function Hd(e, n, i, a) {
  e.current instanceof HTMLButtonElement && e.current.disabled || Lu(e, n, "Tap", i, a);
}
class z5 extends Us {
  constructor() {
    super(...arguments), this.options = {};
  }
  mount() {
    const { current: n } = this.node;
    n && (this.update(), this.unmount = qS(n, (i, a) => (Hd(this.node, a, "Start"), {
      onComplete: (l, { success: o }) => Hd(this.node, l, o ? "" : "Cancel"),
      onRepeat: () => Hd(this.node, a, "", !0)
    }), this.options));
  }
  update() {
    const { options: n, node: i } = this, { globalTapTarget: a, propagate: l, tap: o } = i.props;
    for (const d in n)
      delete n[d];
    Object.assign(n, o, {
      useGlobalTarget: a,
      stopPropagation: (l == null ? void 0 : l.tap) === !1
    });
  }
  unmount() {
  }
}
const hv = /* @__PURE__ */ new WeakMap();
function H5({ root: e, ...n }) {
  const i = e || document;
  let a = hv.get(i);
  a || hv.set(i, a = {});
  const l = JSON.stringify(n);
  if (!a[l]) {
    const o = /* @__PURE__ */ new WeakMap();
    a[l] = {
      handlers: o,
      observer: new IntersectionObserver((d) => {
        for (let f = 0; f < d.length; f++) {
          const m = d[f], p = o.get(m.target);
          typeof p == "function" ? p(m) : p == null || p.forEach((g) => g(m));
        }
      }, { root: e, ...n })
    };
  }
  return a[l];
}
function U5({ observer: e, handlers: n }, i, a) {
  const l = n.get(i);
  l ? (e.unobserve(i), typeof l == "function" ? n.set(i, /* @__PURE__ */ new Set([l, a])) : l.add(a)) : n.set(i, a), e.observe(i);
}
function W5({ observer: e, handlers: n }, i, a) {
  const l = n.get(i);
  if (l) {
    if (typeof l == "function") {
      if (l !== a)
        return;
    } else if (!l.delete(a) || l.size)
      return;
    n.delete(i), e.unobserve(i);
  }
}
function G5(e, n, i) {
  const a = H5(n);
  return U5(a, e, i), () => W5(a, e, i);
}
const K5 = {
  some: 0,
  all: 1
};
class Y5 extends Us {
  startObserver() {
    var m;
    (m = this.stopObserver) == null || m.call(this);
    const { viewport: n = {} } = this.node.getProps(), { root: i, margin: a, amount: l = "some", once: o } = n;
    if (o && this.hasEnteredView)
      return;
    const d = {
      root: i ? i.current : void 0,
      rootMargin: a,
      threshold: typeof l == "number" ? l : K5[l]
    }, f = (p) => {
      var E, P;
      const { isIntersecting: g } = p;
      if (!this.isInView == !g || (this.isInView = g, o && !g && this.hasEnteredView))
        return;
      g && (this.hasEnteredView = !0, o && ((E = this.stopObserver) == null || E.call(this))), (P = this.node.animationState) == null || P.setActive("whileInView", g);
      const { onViewportEnter: b, onViewportLeave: v } = this.node.getProps(), y = g ? b : v;
      y == null || y(p);
    };
    this.stopObserver = G5(this.node.current, d, f);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: n, prevProps: i } = this.node;
    ["amount", "margin", "root"].some(Q5(n, i)) && this.startObserver();
  }
  unmount() {
    var n;
    (n = this.stopObserver) == null || n.call(this), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function Q5({ viewport: e = {} }, { viewport: n = {} } = {}) {
  return (i) => e[i] !== n[i];
}
const X5 = {
  inView: {
    Feature: Y5
  },
  tap: {
    Feature: z5
  },
  focus: {
    Feature: q5
  },
  hover: {
    Feature: F5
  }
};
let Ud = !1;
const gv = ({ layout: e, layoutDependency: n, layoutAnchor: i }) => ({
  layout: e,
  layoutDependency: n,
  layoutAnchor: i,
  animationType: typeof e == "string" ? e : "both"
}), vv = (e, n) => {
  const { snapshot: i } = e, a = e.getStack();
  a == null || a.remove(e);
  const l = a == null ? void 0 : a.lead;
  if ((a == null ? void 0 : a.prevLead) === e && l.resumeFrom === e && (l.resumeFrom = l.currentAnimation = e.resumingFrom = void 0), e.options.layoutId = n, !n) {
    e.needsShow = !0;
    return;
  }
  return e.root.registerSharedNode(n, e), () => {
    const { resumeFrom: o } = e;
    (o == null ? void 0 : o.isPresent) !== !1 && e.getStack().members.includes(o) && (o.hide(), e.resumeFrom = void 0, e.snapshot = i);
  };
}, Z5 = ({ projection: e }) => e != null && e.isMeasureOnly ? void 0 : e;
class J5 extends Z.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    this.attach();
  }
  /**
   * Set a projection node up, when this mounts or when the node is made
   * later.
   */
  attach() {
    var d, f, m;
    const { visualElement: n, layoutGroup: i, switchLayoutGroup: a, layoutId: l } = this.props, o = Z5(n);
    Fo.hasEverUpdated = !0, o && o !== this.node && (this.node = o, (d = i.group) == null || d.add(o), l && ((f = a == null ? void 0 : a.register) == null || f.call(a, o)), Ud && o.root.didUpdate(), o.options.layoutId !== l && ((m = vv(o, l)) == null || m()), o.addEventListener("animationComplete", () => this.safeToRemove()), o.setOptions({
      ...gv(this.props),
      onExitComplete: () => this.safeToRemove()
    }));
  }
  getSnapshotBeforeUpdate(n) {
    const { layoutDependency: i, layoutId: a, drag: l, isPresent: o } = this.props;
    this.attach();
    const d = this.node;
    return d && (d.isPresent = o, this.takeOver = n.layoutId !== a ? (d.willUpdate(), vv(d, a)) : void 0, d.setOptions(gv(this.props)), Ud = !0, l || n.layoutDependency !== i || i === void 0 || n.isPresent !== o ? d.willUpdate() : this.safeToRemove(), n.isPresent !== o && (o ? d.promote() : d.relegate() || et.postRender(() => {
      var f;
      (f = d.getStack()) != null && f.members.length || this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    var i;
    const n = this.node;
    n && ((i = this.takeOver) == null || i.call(this), n.root.didUpdate(), la.postRender(() => {
      !n.currentAnimation && n.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    var l, o;
    const { layoutGroup: n, switchLayoutGroup: i } = this.props, a = this.node;
    Ud = !0, a && (a.scheduleCheckAfterUnmount(), (l = n.group) == null || l.remove(a), (o = i == null ? void 0 : i.deregister) == null || o.call(i, a), this.node = void 0);
  }
  safeToRemove() {
    var n, i;
    (i = (n = this.props).safeToRemove) == null || i.call(n);
  }
  render() {
    return null;
  }
}
const e$ = {
  create(e, n) {
    !e.projection && (n.drag || n.dragControls) && vS(e, e.current || void 0);
  }
}, t$ = /* @__PURE__ */ Object.assign({}, B5, {
  drag: {
    Feature: L0,
    ProjectionNode: e$
  }
}), n$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  dragMeasure: t$
}, Symbol.toStringTag, { value: "Module" })), Tu = /* @__PURE__ */ new WeakMap(), To = () => {
  var e, n;
  return (n = (e = b0().layout) == null ? void 0 : e.Lifecycle) == null ? void 0 : n.prototype;
};
class s$ extends Z.Component {
  componentDidMount() {
    Tu.set(this.props.visualElement, this), this.attach(), this.release();
  }
  attach() {
    var n;
    (n = To()) == null || n.attach.call(this);
  }
  getSnapshotBeforeUpdate(n) {
    var i;
    return ((i = To()) == null ? void 0 : i.getSnapshotBeforeUpdate.call(this, n)) || null;
  }
  componentDidUpdate() {
    var n;
    (n = To()) == null || n.componentDidUpdate.call(this), this.release();
  }
  /**
   * Without a node there's no layout animation to hold an exit for. That's
   * so before the feature arrives, and for a component with only `drag`.
   * AnimatePresence notes which children are exiting after this commit,
   * so tell it once the commit is over.
   */
  release() {
    this.node || this.props.isPresent || queueMicrotask(() => this.safeToRemove());
  }
  /**
   * Forgotten, so a node made later isn't set up from the props of a
   * component that no longer has a layout to measure.
   */
  componentWillUnmount() {
    var n;
    Tu.delete(this.props.visualElement), (n = To()) == null || n.componentWillUnmount.call(this);
  }
  safeToRemove() {
    var n, i;
    (i = (n = this.props).safeToRemove) == null || i.call(n);
  }
  render() {
    return null;
  }
}
function T0(e) {
  const [n, i] = E0(), a = Z.useContext(Vu);
  return w.jsx(s$, { ...e, layoutGroup: a, switchLayoutGroup: Z.useContext(bp), isPresent: n, safeToRemove: i });
}
const A0 = /* @__PURE__ */ new WeakMap(), hl = /* @__PURE__ */ new Set();
function xp(e, n, i) {
  var o;
  const { projection: a } = e || {};
  if (!e || a && !a.isMeasureOnly)
    return;
  xp(e.parent, n, i);
  const { current: l } = e;
  e.current = i ? null : l, n.create(e, e.props, (o = A0.get(e)) == null ? void 0 : o.promotion), e.current = l, e.projection !== a && (i ? i.push(e) : R0(e));
}
const R0 = (e) => {
  var n;
  e.current && e.projection.mount(e.current), (n = Tu.get(e)) == null || n.attach();
}, gl = (e, n) => {
  const { visualElement: i } = e.context, { layout: a, drag: l } = ma(), o = (a == null ? void 0 : a.ProjectionNode) || (l == null ? void 0 : l.ProjectionNode);
  i && A0.set(i, e), o && xp(i, o, n);
}, N0 = (e) => {
  const n = ma(), i = [];
  for (const a of hl)
    gl(a, i);
  i.forEach(R0);
  for (const { context: a } of hl) {
    const l = a.visualElement;
    l.current && e.some((o) => {
      var d;
      return (d = n[o]) == null ? void 0 : d.isEnabled(l.props);
    }) && l.updateFeatures();
  }
}, i$ = () => {
  const e = {
    mount: () => (hl.add(e), gl(e), () => hl.delete(e))
  };
  return e;
}, r$ = 5e3, a$ = (e, n) => {
  var l;
  const i = e[n];
  if (i.promise)
    return i.promise;
  const a = (l = i.whileLoading) == null ? void 0 : l.call(i);
  return i.promise = i.load().then((o) => {
    gp(o), i.isLoaded = !0;
  }, (o) => {
    throw i.promise = void 0, i.failedAt = Date.now(), rk(!1, `${n} failed to load. A page reload may be needed: ${o}`), o;
  }), i.promise.then(() => N0(i.keys), Xt).finally(a), i.promise;
};
function o$(e, n, i) {
  var f, m, p;
  const a = ua(i$), l = Z.useContext(ha);
  a.promotion = Z.useContext(bp), n.visualElement || (n.visualElement = (f = a.context) == null ? void 0 : f.visualElement), a.context = n, n.project || (n.project = () => gl(a)), Zi(a.mount, []);
  const o = ma();
  for (const g in i) {
    const b = i[g], v = o[b.keys[0]];
    if (v.Feature || v.ProjectionNode) {
      b.isLoaded || (b.isLoaded = !0, queueMicrotask(() => N0(b.keys)));
      continue;
    }
    b.promise || b.failedAt > Date.now() - r$ || !b.keys.some((y) => {
      var E;
      return (E = o[y]) == null ? void 0 : E.isEnabled(e);
    }) || a$(i, g).catch(Xt);
  }
  const d = ((m = o.layout) == null ? void 0 : m.ProjectionNode) || ((p = o.drag) == null ? void 0 : p.ProjectionNode);
  return l.project ? l.project() : d && xp(l.visualElement, d), gl(a), T0;
}
const l$ = {
  layout: {
    keys: ["layout"],
    load: () => Promise.resolve().then(() => B$).then((e) => e.layout)
  },
  drag: {
    keys: ["drag", "pan"],
    /**
     * A press made before the code arrives starts a drag once it does.
     */
    whileLoading: O5,
    load: () => Promise.resolve().then(() => n$).then((e) => e.dragMeasure)
  }
}, c$ = /* @__PURE__ */ N5(
  /* @__PURE__ */ Object.assign({ animation: { Feature: I5 }, layout: { MeasureLayout: T0 } }, X5),
  j5,
  (e, n) => o$(e, n, l$)
), d$ = [
  "Hi, is this motorcycle still available for inspection?",
  "Could you share the latest service history and RC document status?",
  "Can we schedule a Pre-Purchase Inspection (PPI) this week?",
  "Thank you for the update! Let me review the details and get back to you.",
  "What is your best price considering the current odometer and condition?",
  "Please confirm the part OEM number and estimated delivery timeline."
];
function u$(e) {
  if (!e || !e.trim()) return "";
  const n = e.toLowerCase(), i = d$.find(
    (a) => a.toLowerCase().startsWith(n) && a.length > e.length
  );
  return i ? i.slice(e.length) : "";
}
function p$({
  recipientName: e = "Participant",
  contextLabel: n = "",
  placeholder: i = "Type a message...",
  disabled: a = !1,
  onSend: l
}) {
  const [o, d] = Z.useState(""), [f, m] = Z.useState(null), [p, g] = Z.useState([]), [b, v] = Z.useState(null), [y, E] = Z.useState(!1), [P, M] = Z.useState(""), j = Z.useRef(null), k = Z.useRef(null), $ = Z.useMemo(() => a || y || f === o ? "" : u$(o), [o, f, a, y]), S = () => {
    var A;
    $ && (g((T) => [...T, o]), d(o + $), m(null), (A = j.current) == null || A.focus());
  }, L = () => {
    var z;
    if (!$) return;
    const A = $.match(/^\s*\S+/), T = A ? A[0] : $;
    g((F) => [...F, o]), d(o + T), m(null), (z = j.current) == null || z.focus();
  }, R = () => {
    $ && m(o);
  }, C = () => {
    var T;
    if (!p.length) return;
    const A = p[p.length - 1];
    g((z) => z.slice(0, -1)), d(A), m(null), (T = j.current) == null || T.focus();
  }, N = async () => {
    const A = o.trim();
    if (!(!A || y || a || !l)) {
      E(!0), M("");
      try {
        await l(A, b), d(""), g([]), m(null), v(null), k.current && (k.current.value = "");
      } catch (T) {
        M((T == null ? void 0 : T.message) || "Failed to send message. Please try again.");
      } finally {
        E(!1);
      }
    }
  }, H = (A) => {
    if ((A.metaKey || A.ctrlKey) && A.key === "Enter") {
      A.preventDefault(), N();
      return;
    }
    if (A.key === "Tab" && $) {
      A.preventDefault(), S();
      return;
    }
    if ((A.metaKey || A.ctrlKey) && A.key === "ArrowRight" && $) {
      A.preventDefault(), L();
      return;
    }
    A.key === "Escape" && $ && (A.preventDefault(), R());
  };
  return /* @__PURE__ */ w.jsxs("div", { className: "ghost-complete", role: "region", "aria-label": "Message composer", children: [
    /* @__PURE__ */ w.jsxs("div", { className: "ghost-complete__bar", children: [
      /* @__PURE__ */ w.jsxs("div", { className: "ghost-complete__recipient", children: [
        /* @__PURE__ */ w.jsx("span", { children: "To:" }),
        /* @__PURE__ */ w.jsx("strong", { children: e })
      ] }),
      n && /* @__PURE__ */ w.jsx("span", { className: "ghost-complete__ctx", children: n })
    ] }),
    /* @__PURE__ */ w.jsxs("div", { className: "ghost-complete__stage", children: [
      /* @__PURE__ */ w.jsxs("div", { className: "ghost-complete__mirror", "aria-hidden": "true", children: [
        /* @__PURE__ */ w.jsx("span", { className: "ghost-complete__typed", children: o }),
        $ && /* @__PURE__ */ w.jsx("span", { className: "ghost-complete__ghost", children: $ })
      ] }),
      /* @__PURE__ */ w.jsx(
        "textarea",
        {
          ref: j,
          className: "ghost-complete__textarea",
          value: o,
          onChange: (A) => {
            d(A.target.value), P && M(""), f !== null && A.target.value !== f && m(null);
          },
          onKeyDown: H,
          placeholder: i,
          disabled: a || y,
          rows: 3,
          "aria-label": "Message text"
        }
      )
    ] }),
    /* @__PURE__ */ w.jsx(d5, { children: ($ || p.length > 0) && /* @__PURE__ */ w.jsxs(
      c$.div,
      {
        className: "ghost-complete__suggestion-bar",
        initial: { opacity: 0, height: 0 },
        animate: { opacity: 1, height: "auto" },
        exit: { opacity: 0, height: 0 },
        transition: { duration: 0.16 },
        children: [
          /* @__PURE__ */ w.jsxs("span", { className: "ghost-complete__hint", children: [
            /* @__PURE__ */ w.jsx(Nt, { icon: Pv, size: 13, strokeWidth: 1.8 }),
            $ ? /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
              /* @__PURE__ */ w.jsx("span", { children: "Suggestion:" }),
              /* @__PURE__ */ w.jsx("kbd", { children: "Tab" }),
              /* @__PURE__ */ w.jsx("span", { children: "to accept" })
            ] }) : /* @__PURE__ */ w.jsx("span", { children: "Completion applied" })
          ] }),
          /* @__PURE__ */ w.jsxs("div", { className: "ghost-complete__chip-actions", children: [
            $ && /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
              /* @__PURE__ */ w.jsxs(
                "button",
                {
                  type: "button",
                  className: "ghost-complete__chip",
                  onClick: S,
                  disabled: y || a,
                  children: [
                    /* @__PURE__ */ w.jsx(Nt, { icon: Lv, size: 12, strokeWidth: 2.2 }),
                    /* @__PURE__ */ w.jsx("span", { children: "Accept" })
                  ]
                }
              ),
              /* @__PURE__ */ w.jsx(
                "button",
                {
                  type: "button",
                  className: "ghost-complete__chip",
                  onClick: L,
                  disabled: y || a,
                  children: /* @__PURE__ */ w.jsx("span", { children: "+1 Word" })
                }
              ),
              /* @__PURE__ */ w.jsxs(
                "button",
                {
                  type: "button",
                  className: "ghost-complete__chip",
                  onClick: R,
                  disabled: y || a,
                  "aria-label": "Dismiss suggestion",
                  children: [
                    /* @__PURE__ */ w.jsx(Nt, { icon: mh, size: 12, strokeWidth: 2 }),
                    /* @__PURE__ */ w.jsx("span", { children: "Dismiss" })
                  ]
                }
              )
            ] }),
            p.length > 0 && /* @__PURE__ */ w.jsxs(
              "button",
              {
                type: "button",
                className: "ghost-complete__chip",
                onClick: C,
                disabled: y || a,
                children: [
                  /* @__PURE__ */ w.jsx(Nt, { icon: vx, size: 12, strokeWidth: 2 }),
                  /* @__PURE__ */ w.jsx("span", { children: "Undo" })
                ]
              }
            )
          ] })
        ]
      }
    ) }),
    P && /* @__PURE__ */ w.jsx("div", { className: "ghost-complete__error", role: "alert", children: P }),
    /* @__PURE__ */ w.jsxs("div", { className: "ghost-complete__footer", children: [
      /* @__PURE__ */ w.jsxs("div", { className: "ghost-complete__attach", children: [
        /* @__PURE__ */ w.jsx(
          "input",
          {
            ref: k,
            id: "ghost-complete-file",
            type: "file",
            accept: ".jpg,.jpeg,.png,.webp,.pdf",
            style: { display: "none" },
            disabled: a || y,
            onChange: (A) => {
              var T;
              return v(((T = A.target.files) == null ? void 0 : T[0]) || null);
            }
          }
        ),
        /* @__PURE__ */ w.jsxs(
          "button",
          {
            type: "button",
            className: "ghost-complete__file-btn",
            disabled: a || y,
            onClick: () => {
              var A;
              return (A = k.current) == null ? void 0 : A.click();
            },
            children: [
              /* @__PURE__ */ w.jsx(Nt, { icon: yx, size: 14, strokeWidth: 1.8 }),
              /* @__PURE__ */ w.jsx("span", { children: b ? "Change file" : "Attach" })
            ]
          }
        ),
        b && /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
          /* @__PURE__ */ w.jsx("span", { className: "ghost-complete__file-name", title: b.name, children: b.name }),
          /* @__PURE__ */ w.jsx(
            "button",
            {
              type: "button",
              className: "ghost-complete__chip",
              onClick: () => {
                v(null), k.current && (k.current.value = "");
              },
              "aria-label": "Remove attachment",
              children: /* @__PURE__ */ w.jsx(Nt, { icon: mh, size: 12, strokeWidth: 2 })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ w.jsxs("div", { className: "ghost-complete__send-group", children: [
        /* @__PURE__ */ w.jsx("span", { className: "ghost-complete__shortcut", children: "Ctrl/⌘ + Enter" }),
        /* @__PURE__ */ w.jsxs(
          "button",
          {
            type: "button",
            className: "btn btn-primary btn-sm",
            disabled: a || y || !o.trim(),
            onClick: N,
            children: [
              /* @__PURE__ */ w.jsx(Nt, { icon: Mx, size: 14, strokeWidth: 2 }),
              /* @__PURE__ */ w.jsx("span", { children: y ? "Sending..." : "Send" })
            ]
          }
        )
      ] })
    ] })
  ] });
}
async function f$(e) {
  if (!xe.user) {
    e.innerHTML = sn(
      "Sign in to access Messages",
      "Chat safely with sellers, inspectors, and parts suppliers, attach files, or launch a simulated masked call without revealing phone numbers.",
      `<a href="${x(wn())}" data-link class="btn btn-primary">Sign In</a>`
    );
    return;
  }
  const n = new URLSearchParams(window.location.search);
  let i = n.get("conv") ? Number(n.get("conv")) : null;
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Context-Linked Communication</span>
        <h1 class="h1" style="margin-top:10px;">Messages &amp; Simulated Masked Calling</h1>
        <p class="muted">Context-linked messaging for listings, inspections, and spare-part requests without exposing personal phone numbers.</p>
      </div>
    </div>
    <div class="chat-shell">
      <div class="card">
        <h2 class="h3">Conversations</h2>
        <div id="conv-list" class="stack"><div class="spinner"></div></div>
      </div>
      <div id="conv-thread" class="card">
        <p class="muted">Select a conversation to view messages.</p>
      </div>
    </div>
  `;
  const a = async () => {
    const o = document.getElementById("conv-list");
    try {
      const d = await ce("/api/conversations");
      if (!d.conversations.length) {
        o.innerHTML = '<p class="small-text muted">No conversations yet. Start one from any vehicle listing.</p>';
        return;
      }
      i || (i = d.conversations[0].id), o.innerHTML = d.conversations.map((f) => {
        const m = f.participant_a_id === xe.user.id ? f.participant_b_name : f.participant_a_name;
        return `
            <button type="button" class="card conv-btn" data-id="${f.id}" style="text-align:left;padding:10px;cursor:pointer;border-color:${f.id === i ? "var(--primary)" : "var(--border)"};">
              <div class="flex-between">
                <strong>${x(m)}</strong>
                ${bt(f.status)}
              </div>
              <div class="small-text muted">${x(f.context_type)} ${f.context_id ? `#${f.context_id}` : ""}</div>
              <div class="small-text muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${x(f.last_message || "")}</div>
            </button>`;
      }).join(""), o.querySelectorAll(".conv-btn").forEach((f) => {
        f.addEventListener("click", () => {
          i = Number(f.dataset.id), l(i);
        });
      }), await l(i);
    } catch (d) {
      o.innerHTML = `<div class="alert alert-danger">${x(d.message)}</div>`;
    }
  }, l = async (o) => {
    const d = document.getElementById("conv-thread");
    d.innerHTML = '<div class="spinner"></div>';
    try {
      const f = await ce(`/api/conversations/${o}`), m = f.conversation, p = m.participant_a_id === xe.user.id ? m.participant_b : m.participant_a, g = m.status === "blocked";
      d.innerHTML = `
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <h2 class="h2">${x(p ? p.full_name : "Participant")}</h2>
            <span class="small-text muted">Context: ${x(m.context_type)} ${m.context_id ? `#${m.context_id}` : ""}</span>
          </div>
          <div class="flex-row">
            <button type="button" id="btn-sim-call" class="btn btn-secondary btn-sm" ${g ? "disabled" : ""}>📞 Simulated Masked Call</button>
            <button type="button" id="btn-block-conv" class="btn btn-ghost btn-sm">${g ? "Unblock" : "Block"}</button>
            <button type="button" id="btn-report-conv" class="btn btn-ghost btn-sm">⚑ Report</button>
          </div>
        </div>

        <div class="chat-messages">
          ${f.messages.map((v) => `
              <div class="msg-bubble ${v.is_simulated_call_event ? "call-event" : v.sender_id === xe.user.id ? "mine" : ""}">
                <div class="small-text muted"><strong>${x(v.sender_name)}</strong> • ${Tn(v.created_at)}</div>
                <div>${x(v.body)}</div>
                ${v.attachment_url ? `<div class="small-text" style="margin-top:4px;"><a href="${x(v.attachment_url)}" target="_blank">📎 ${x(v.attachment_name || "Attachment")}</a></div>` : ""}
              </div>`).join("") || '<p class="small-text muted">No messages yet.</p>'}
        </div>

        ${g ? '<div class="alert alert-danger small-text" style="margin-top:10px;">This conversation is blocked. Messaging is disabled.</div>' : `
          <div id="msg-composer-mount" style="margin-top:12px;"></div>`}
      `;
      const b = d.querySelector("#msg-composer-mount");
      if (b) {
        const v = `${m.context_type}${m.context_id ? ` #${m.context_id}` : ""}`;
        Ou(
          b,
          Ru.createElement(p$, {
            recipientName: p ? p.full_name : "Participant",
            contextLabel: v,
            placeholder: "Type a message... (try 'Hi, is this motorcycle...')",
            disabled: g,
            onSend: async (y, E) => {
              let P = null;
              E && (P = (await ys(E, "chat_attachment", "conversation", o)).file.id), await ce(`/api/conversations/${o}/messages`, {
                method: "POST",
                body: { body: y, attachment_file_id: P }
              }), await l(o);
            }
          })
        );
      }
      d.querySelector("#btn-sim-call").addEventListener("click", async () => {
        try {
          const y = (await ce(`/api/conversations/${o}/simulate-call`, { method: "POST" })).simulated_call;
          wt("Simulated Masked Call (Academic Demo)", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED CALL ONLY:</strong> ${x(y.disclaimer)}
            </div>
            <p><strong>Session Reference:</strong> <code>${x(y.session_ref)}</code></p>
            <p><strong>Simulated Masked Bridge:</strong> <code>${x(y.masked_bridge_number)}</code></p>
            <p><strong>Status:</strong> ${x(y.status)}</p>
          `), l(o);
        } catch (v) {
          J(v.message, "error");
        }
      }), d.querySelector("#btn-block-conv").addEventListener("click", async () => {
        try {
          await ce(`/api/conversations/${o}/block?block=${!g}`, { method: "POST" }), J(g ? "Conversation unblocked." : "Conversation blocked.", "info"), a();
        } catch (v) {
          J(v.message, "error");
        }
      }), d.querySelector("#btn-report-conv").addEventListener("click", () => {
        wt("Report Conversation", `
          <form id="rep-conv-form" class="form-grid">
            <div class="field full"><label>Reason</label><input name="reason" required placeholder="e.g. Spam or abusive message"/></div>
            <div class="field full"><label>Details</label><textarea name="details" required></textarea></div>
            <div class="field full"><button type="submit" class="btn btn-danger">Submit Report</button></div>
          </form>
        `, (v) => {
          v.querySelector("#rep-conv-form").addEventListener("submit", async (y) => {
            y.preventDefault();
            const E = new FormData(y.target);
            try {
              await ce("/api/complaints", {
                method: "POST",
                body: { target_type: "conversation", target_id: o, reason: E.get("reason"), details: E.get("details") }
              }), ft(), J("Report submitted for admin review.", "success");
            } catch (P) {
              J(P.message, "error");
            }
          });
        });
      });
    } catch (f) {
      d.innerHTML = `<div class="alert alert-danger">${x(f.message)}</div>`;
    }
  };
  await a();
}
const m$ = Array.from({ length: 22 }, (e, n) => 2026 - n), h$ = [
  "Brake Pad",
  "Chain",
  "Air Filter",
  "Oil Filter",
  "Clutch",
  "Battery",
  "Sensor",
  "Bearing",
  "Shock",
  "Spark Plug",
  "Headlight",
  "Mirror",
  "Handlebar",
  "Indicator",
  "Exhaust"
];
function zi(e, n, i = n) {
  if (!e) return;
  const a = String(n ?? "");
  if (a && !Array.from(e.options).some((l) => l.value === a)) {
    const l = document.createElement("option");
    l.value = a, l.textContent = i || a, e.appendChild(l);
  }
  e.value = a;
}
async function g$(e) {
  const n = new URLSearchParams(window.location.search);
  let i = n.get("system_zone") || "", a = [];
  if (xe.user)
    try {
      a = (await ce("/api/garage/vehicles")).vehicles || [];
    } catch {
      a = [];
    }
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Motorcycle Compatibility &amp; OEM Fitment</span>
        <h1 class="h1" style="margin-top:10px;">Motorcycle Parts Finder</h1>
        <p class="muted">Auto-filter from My Garage, compare OEM vs Aftermarket vs Used prices, inspect 2-wheeler system zones, or check assistive image cues.</p>
      </div>
      <a id="parts-ra-header-cta" href="/reverse-auction" data-link class="btn btn-primary">Can't find it? Post Reverse Auction Request</a>
    </div>

    <div id="parts-alerts-bar" class="section-block" hidden></div>

    <section id="parts-companies-section" class="section-block">
      <div class="flex-between" style="margin-bottom:12px;">
        <div>
          <span class="eyebrow-label"><span class="status-dot"></span> Verified Parts Suppliers</span>
          <h2 class="h2" style="margin-top:6px;">AutoSphere Parts Companies</h2>
        </div>
        <span id="parts-companies-count" class="small-text muted">Loading suppliers...</span>
      </div>
      <div id="parts-companies-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px;">
        <div class="state-box"><div class="spinner"></div><p>Loading parts companies...</p></div>
      </div>
    </section>

    <div class="parts-finder-layout section-block">
      <form id="parts-filter-form" class="card form-grid">
        <div class="field full">
          <label for="p-gv">Auto-Filter by My Garage Vehicle</label>
          <select id="p-gv" name="garage_vehicle_id">
            <option value="">-- Optional: Select from My Garage --</option>
            ${a.map(
    (S) => `<option value="${S.garage_vehicle.id}" ${String(S.garage_vehicle.id) === n.get("garage_vehicle_id") ? "selected" : ""}>
                  ${x(S.vehicle.year)} ${x(S.vehicle.make)} ${x(S.vehicle.model)}
                </option>`
  ).join("")}
          </select>
        </div>
        <div class="field">
          <label for="p-cat">Category</label>
          <select id="p-cat" name="vehicle_category">
            <option value="" ${n.get("vehicle_category") ? "" : "selected"}>All Vehicles (Bike &amp; Car)</option>
            <option value="bike" ${n.get("vehicle_category") === "bike" ? "selected" : ""}>Motorcycle (2-Wheeler)</option>
            <option value="car" ${n.get("vehicle_category") === "car" ? "selected" : ""}>Car (4-Wheeler)</option>
          </select>
        </div>
        <div class="field">
          <label for="p-make">Make</label>
          <select id="p-make" name="make">
            <option value="">All Makes</option>
          </select>
        </div>
        <div class="field">
          <label for="p-model">Model</label>
          <select id="p-model" name="model">
            <option value="">All Models</option>
          </select>
        </div>
        <div class="field">
          <label for="p-year">Year</label>
          <select id="p-year" name="year">
            <option value="">All Years</option>
            ${m$.map((S) => `<option value="${S}" ${String(S) === (n.get("year") || "") ? "selected" : ""}>${S}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="p-oem">OEM Part Number</label>
          <select id="p-oem" name="oem_number">
            <option value="">All OEM Part Numbers</option>
          </select>
        </div>
        <div class="field">
          <label for="p-cond">Condition</label>
          <select id="p-cond" name="condition">
            <option value="">All Conditions</option>
            <option value="new_oem" ${n.get("condition") === "new_oem" ? "selected" : ""}>New OEM</option>
            <option value="new_aftermarket" ${n.get("condition") === "new_aftermarket" ? "selected" : ""}>New Aftermarket</option>
            <option value="refurbished" ${n.get("condition") === "refurbished" ? "selected" : ""}>Refurbished</option>
            <option value="used" ${n.get("condition") === "used" ? "selected" : ""}>Used</option>
          </select>
        </div>
        <div class="field full">
          <label for="p-q">Part Name / Keyword</label>
          <select id="p-q" name="q">
            <option value="">All Parts / Keywords</option>
          </select>
        </div>
        <div class="field full flex-row">
          <button type="submit" class="btn btn-primary btn-sm">Search Compatible Parts</button>
          <button type="button" id="btn-parts-reset" class="btn btn-ghost btn-sm">Reset Filters</button>
          <button type="button" id="btn-img-identify" class="btn btn-secondary btn-sm">📷 Assistive Part-Image Helper</button>
        </div>
      </form>

      <div id="parts-diagram-host"></div>
    </div>

    <div id="parts-active-banner" class="section-block" hidden></div>

    <div id="parts-results" class="stack">
      <div class="state-box"><div class="spinner"></div><p>Searching spare parts...</p></div>
    </div>
  `;
  const l = document.getElementById("p-make"), o = document.getElementById("p-model"), d = document.getElementById("p-year"), f = document.getElementById("p-oem"), m = document.getElementById("p-q");
  let p = [];
  const g = (S = o.value) => {
    const L = l.value.trim().toLowerCase(), R = [
      ...new Set(
        p.filter((C) => !L || C.make.toLowerCase() === L).map((C) => C.model)
      )
    ].sort((C, N) => C.localeCompare(N));
    o.innerHTML = [
      '<option value="">All Models</option>',
      ...R.map((C) => `<option value="${x(C)}">${x(C)}</option>`)
    ].join(""), zi(o, S || "");
  }, b = (S, L) => {
    const R = [...new Set(p.map((C) => C.make))].sort((C, N) => C.localeCompare(N));
    l.innerHTML = [
      '<option value="">All Makes</option>',
      ...R.map((C) => `<option value="${x(C)}">${x(C)}</option>`)
    ].join(""), zi(l, S || ""), g(L);
  }, v = (S, L) => {
    const R = [...new Set(S.filter(Boolean))].sort((C, N) => C.localeCompare(N));
    f.innerHTML = [
      '<option value="">All OEM Part Numbers</option>',
      ...R.map((C) => `<option value="${x(C)}">${x(C)}</option>`)
    ].join(""), zi(f, L || "");
  }, y = (S, L) => {
    const R = [...new Set(S.filter(Boolean))].sort((N, H) => N.localeCompare(H)), C = [
      '<option value="">All Parts / Keywords</option>',
      '<optgroup label="Common Part Keywords">',
      ...h$.map((N) => `<option value="${x(N)}">${x(N)}</option>`),
      "</optgroup>",
      '<optgroup label="Catalog Parts">',
      ...R.map((N) => `<option value="${x(N)}">${x(N)}</option>`),
      "</optgroup>"
    ];
    m.innerHTML = C.join(""), zi(m, L || "");
  };
  n.get("year") && zi(d, n.get("year")), b(n.get("make") || "", n.get("model") || ""), v([], n.get("oem_number") || ""), y([], n.get("q") || "");
  const E = async () => {
    const S = document.getElementById("parts-companies-grid"), L = document.getElementById("parts-companies-count");
    if (S)
      try {
        const C = (await ce("/api/parts/companies")).companies || [];
        if (L && (L.textContent = `${C.length} active supplier${C.length === 1 ? "" : "s"}`), !C.length) {
          S.innerHTML = sn("No parts companies found", "Active parts suppliers will appear here once added to the database.");
          return;
        }
        S.innerHTML = C.map(
          (N) => `
        <article class="card" style="padding:14px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;gap:12px;">
            ${N.logo_url ? `<img src="${x(N.logo_url)}" alt="${x(N.company_name)} logo" style="width:58px;height:58px;border-radius:12px;object-fit:contain;background:transparent;flex-shrink:0;"/>` : ""}
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.98rem;line-height:1.25;">${x(N.company_name)}</strong>
              <span class="small-text muted">${x(N.city)}, ${x(N.state)}</span>
            </div>
          </div>
          <p class="small-text" style="margin:0;color:var(--text-secondary);">${x(N.specialization)}</p>
          <p class="small-text muted" style="margin:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${x(N.description)}</p>
          <div class="flex-between" style="margin-top:auto;padding-top:6px;">
            <span class="badge badge-info">${N.product_count || 0} products</span>
            <button type="button" class="btn btn-secondary btn-sm view-company-btn" data-company-id="${N.id}">View Catalog →</button>
          </div>
        </article>`
        ).join(""), S.querySelectorAll(".view-company-btn").forEach((N) => {
          N.addEventListener("click", async () => {
            const H = N.dataset.companyId;
            wt("Parts Company Catalog", '<div class="state-box"><div class="spinner"></div><p>Loading company products...</p></div>', async (A) => {
              try {
                const T = await ce(`/api/parts/companies/${H}/products`), z = T.company, F = T.products || [];
                A.innerHTML = `
                <div style="display:flex;gap:14px;align-items:center;margin-bottom:14px;">
                  ${z.logo_url ? `<img src="${x(z.logo_url)}" alt="${x(z.company_name)}" style="width:72px;height:72px;border-radius:14px;object-fit:contain;background:transparent;"/>` : ""}
                  <div>
                    <h3 style="margin:0;">${x(z.company_name)}</h3>
                    <div class="small-text muted">${x(z.specialization)} • ${x(z.city)}, ${x(z.state)}</div>
                    <div class="small-text muted">${x(z.address)}</div>
                    <div class="small-text muted">Contact (Demo): ${x(z.contact_email)} • ${x(z.contact_phone_masked)}</div>
                  </div>
                </div>
                <p class="small-text" style="margin-bottom:14px;">${x(z.description)}</p>
                ${F.length ? `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;">
                        ${F.map(
                  (ie) => `
                          <div class="card" style="padding:10px;display:flex;flex-direction:column;gap:6px;">
                            ${ie.image_url ? `<img src="${x(ie.image_url)}" alt="${x(ie.name)}" style="width:100%;height:126px;object-fit:contain;background:transparent;border-radius:8px;"/>` : ""}
                            <strong class="small-text">${x(ie.name)}</strong>
                            <div class="small-text muted">${x(ie.brand)} • ${x(ie.category)}</div>
                            <div class="flex-between">
                              <strong>${ke(ie.price)}</strong>
                              ${nt(ie.condition.replaceAll("_", " "), ie.condition === "new_oem" ? "success" : "info", "•")}
                            </div>
                            <div class="small-text muted">Stock: ${ie.stock_qty} • Fits ${(ie.fitments || []).length} model(s)</div>
                          </div>`
                ).join("")}
                      </div>` : '<p class="muted">No active products listed for this supplier.</p>'}
              `;
              } catch (T) {
                A.innerHTML = `<div class="alert alert-danger">${x(T.message)}</div>`;
              }
            });
          });
        });
      } catch (R) {
        L && (L.textContent = "Unavailable"), S.innerHTML = `<div class="alert alert-danger">${x(R.message)}</div>`;
      }
  };
  Promise.allSettled([
    ce("/api/bikes/models"),
    ce("/api/parts")
  ]).then(([S, L]) => {
    if (!e.isConnected) return;
    const R = [], C = [], N = [];
    S.status === "fulfilled" && (S.value.models || []).forEach((A) => {
      A.brand && A.model && R.push({ make: A.brand, model: A.model });
    }), L.status === "fulfilled" && (L.value.parts || []).forEach((A) => {
      A.name && N.push(A.name), A.oem_number && C.push(A.oem_number), (A.fitments || []).forEach((T) => {
        T.make && T.model && R.push({ make: T.make, model: T.model });
      });
    });
    const H = /* @__PURE__ */ new Map();
    R.forEach((A) => {
      const T = `${A.make.toLowerCase()}|${A.model.toLowerCase()}`;
      H.has(T) || H.set(T, A);
    }), p = [...H.values()], b(l.value, o.value), v(C, f.value), y(N, m.value);
  });
  const P = () => {
    const S = new FormData(document.getElementById("parts-filter-form")), L = new URLSearchParams({ new: "1" });
    return S.get("make") && L.set("make", String(S.get("make")).trim()), S.get("model") && L.set("model", String(S.get("model")).trim()), S.get("year") && L.set("year", String(S.get("year")).trim()), S.get("q") && L.set("part_name", String(S.get("q")).trim()), S.get("oem_number") && L.set("oem_number", String(S.get("oem_number")).trim()), S.get("garage_vehicle_id") && L.set("garage_vehicle_id", String(S.get("garage_vehicle_id")).trim()), `/reverse-auction?${L.toString()}`;
  }, M = () => {
    const S = document.getElementById("parts-ra-header-cta");
    S && S.setAttribute("href", P());
  }, j = async () => {
    const S = document.getElementById("parts-alerts-bar");
    if (!(!S || !xe.user))
      try {
        const R = (await ce("/api/parts/alerts")).alerts || [];
        if (!R.length) {
          S.hidden = !0, S.innerHTML = "";
          return;
        }
        S.hidden = !1, S.innerHTML = `
        <div class="card" style="padding:14px 18px;">
          <div class="flex-between" style="margin-bottom:8px;">
            <strong class="small-text" style="text-transform:uppercase;letter-spacing:0.1em;">🔔 Your Active Stock Alerts (${R.length})</strong>
            <span class="small-text muted">Click a part to filter or ✕ to mute alert</span>
          </div>
          <div class="flex-row">
            ${R.map(
          (C) => `
              <span class="compare-dock-chip">
                <button type="button" class="btn btn-ghost btn-sm jump-alert-part" data-q="${x(C.part_name)}" style="padding:0 4px;text-transform:none;">
                  ${x(C.part_name)} (${C.active_listings_count} seller${C.active_listings_count === 1 ? "" : "s"})
                </button>
                <button type="button" class="compare-dock-rm remove-alert-chip" data-part-id="${C.part_id}" title="Remove alert">✕</button>
              </span>`
        ).join("")}
          </div>
        </div>
      `, S.querySelectorAll(".jump-alert-part").forEach((C) => {
          C.addEventListener("click", () => {
            zi(m, C.dataset.q), $();
          });
        }), S.querySelectorAll(".remove-alert-chip").forEach((C) => {
          C.addEventListener("click", async () => {
            try {
              await ce(`/api/parts/${C.dataset.partId}/alerts`, { method: "DELETE" }), J("Availability alert removed.", "info"), j(), $();
            } catch (N) {
              J(N.message, "error");
            }
          });
        });
      } catch {
        S.hidden = !0;
      }
  }, k = () => {
    const S = document.getElementById("parts-diagram-host");
    S.innerHTML = Ob("bike", i), S.querySelectorAll("[data-zone]").forEach((L) => {
      const R = () => {
        i = L.dataset.zone, k(), $();
      };
      L.addEventListener("click", R), L.addEventListener("keydown", (C) => {
        (C.key === "Enter" || C.key === " ") && (C.preventDefault(), R());
      });
    });
  }, $ = async () => {
    var N;
    const S = document.getElementById("parts-results"), L = document.getElementById("parts-active-banner"), R = new FormData(document.getElementById("parts-filter-form")), C = new URLSearchParams();
    for (const [H, A] of R.entries())
      String(A).trim() && C.set(H, String(A).trim());
    i && C.set("system_zone", i), M();
    try {
      const H = await ce(`/api/parts?${C.toString()}`);
      if (H.target_vehicle || i) {
        const A = H.target_vehicle;
        L.hidden = !1, L.innerHTML = `
          <div class="alert alert-info flex-between small-text">
            <div>
              ${A ? `<strong>Active Fitment Target:</strong> ${x(A.year)} ${x(A.make)} ${x(A.model)} ${x(A.variant || "")}` : ""}
              ${i ? ` ${A ? "•" : ""} <strong>Zone:</strong> ${x(i.replaceAll("_", " ").toUpperCase())}` : ""}
              <span class="muted"> — Found ${H.parts.length} matching part${H.parts.length === 1 ? "" : "s"}.</span>
            </div>
            ${i ? '<button type="button" id="clear-zone-banner" class="btn btn-ghost btn-sm">Clear Zone</button>' : ""}
          </div>
        `, (N = L.querySelector("#clear-zone-banner")) == null || N.addEventListener("click", () => {
          i = "", k(), $();
        });
      } else
        L.hidden = !0, L.innerHTML = "";
      if (!H.parts.length) {
        S.innerHTML = sn(
          "No matching parts found",
          "Try clearing filters or post a Reverse Auction request so verified parts sellers can quote you directly.",
          `<a href="${x(P())}" data-link class="btn btn-primary btn-sm">Post Reverse Auction Request →</a>`
        );
        return;
      }
      S.innerHTML = H.parts.map((A) => {
        const T = A.fitment_status === "confirmed_fit" ? nt("Confirmed fit", "accent", "✓") : nt("Possible match — verify before purchase", "warn", "?"), z = (A.fitments || []).slice(0, 4).map((F) => `${F.make} ${F.model} (${F.year_from}–${F.year_to})`).join(", ");
        return `
          <article class="card">
            <div class="flex-between" style="gap:16px;align-items:flex-start;">
              <div style="display:flex;gap:14px;align-items:flex-start;min-width:0;">
                ${A.image_url ? `<img src="${x(A.image_url)}" alt="${x(A.name)}" style="width:110px;height:82px;object-fit:contain;background:transparent;border-radius:10px;flex-shrink:0;"/>` : ""}
                <div style="min-width:0;">
                  <h2 class="h2">${x(A.name)} <span class="small-text muted">(${x(A.brand)})</span></h2>
                  <div class="flex-row">
                    ${T}
                    ${nt(A.system_zone.replaceAll("_", " "), "info", "⚙")}
                    ${A.oem_number ? `<span class="mono-tag">OEM: ${x(A.oem_number)}</span>` : ""}
                    ${A.is_safety_critical ? nt("Safety-Critical Component", "danger", "!") : ""}
                  </div>
                </div>
              </div>
              <div style="text-align:right;">
                ${A.min_price !== null ? `<div class="price-tag">${ke(A.min_price)}${A.max_price > A.min_price ? " – " + ke(A.max_price) : ""}</div>` : '<div class="small-text muted">Out of stock</div>'}
                <button
                  type="button"
                  class="btn ${A.user_alert_active ? "btn-secondary" : "btn-ghost"} btn-sm alert-part-btn"
                  data-part-id="${A.id}"
                  data-active="${A.user_alert_active ? "1" : "0"}"
                >
                  ${A.user_alert_active ? "🔔 Alert Active (Mute)" : "🔔 Availability Alert"}
                </button>
              </div>
            </div>

            <p class="small-text muted" style="margin-top:8px;">
              ${x(A.fitment_reason)} ${x(A.description || "")}
              ${z ? `<br/><strong>Fits:</strong> ${x(z)}${A.fitments.length > 4 ? ` +${A.fitments.length - 4} more` : ""}` : ""}
            </p>
            ${A.safety_warning ? `<div class="alert alert-danger small-text" style="margin:8px 0;">${x(A.safety_warning)}</div>` : ""}

            ${A.listings.length ? `
              <div class="table-wrap" style="margin-top:10px;">
                <table>
                  <thead>
                    <tr>
                      <th>Seller &amp; Location</th>
                      <th>Condition</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Warranty &amp; Returns</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${A.listings.map(
          (F) => `
                      <tr>
                        <td>
                          <div style="display:flex;align-items:center;gap:8px;">
                            ${F.company_logo_url ? `<img src="${x(F.company_logo_url)}" alt="${x(F.company_name || F.seller_name)}" style="width:28px;height:28px;border-radius:6px;object-fit:contain;background:transparent;flex-shrink:0;"/>` : ""}
                            <div>
                              <strong>${x(F.company_name || F.seller_name)}</strong>
                              <div class="small-text muted">${x(F.location)}</div>
                            </div>
                          </div>
                        </td>
                        <td>${nt(F.condition.replaceAll("_", " "), F.condition === "new_oem" ? "success" : "info", "•")}</td>
                        <td class="tabular"><strong>${ke(F.price)}</strong></td>
                        <td>${F.stock_qty > 0 ? F.stock_qty : '<span class="muted">0</span>'}</td>
                        <td class="small-text">${x(F.warranty_terms)}<div class="muted">${x(F.return_terms)}</div></td>
                        <td>
                          ${F.stock_qty > 0 ? `
                            <button
                              type="button"
                              class="btn btn-primary btn-sm buy-part-btn"
                              data-listing-id="${F.id}"
                              data-part-name="${x(A.name)}"
                              data-price="${F.price}"
                              data-stock="${F.stock_qty}"
                            >
                              Order (Simulated)
                            </button>` : '<span class="badge badge-warn">Out of Stock</span>'}
                        </td>
                      </tr>`
        ).join("")}
                  </tbody>
                </table>
              </div>` : '<p class="small-text muted">Out of stock across active sellers — set an Availability Alert or post a Reverse Auction request.</p>'}

            ${A.alternatives && A.alternatives.length ? `
              <div class="flex-row small-text muted" style="margin-top:10px;">
                <strong>Alternatives in ${x(A.system_zone.replaceAll("_", " "))}:</strong>
                ${A.alternatives.map(
          (F) => `<button type="button" class="btn btn-ghost btn-sm jump-alt-part" data-q="${x(F.name)}" style="padding:2px 8px;text-transform:none;">${x(F.name)} (${x(F.brand)})</button>`
        ).join("")}
              </div>` : ""}
          </article>`;
      }).join(""), S.querySelectorAll(".jump-alt-part").forEach((A) => {
        A.addEventListener("click", () => {
          document.getElementById("p-q").value = A.dataset.q, document.getElementById("p-oem").value = "", $();
        });
      }), S.querySelectorAll(".alert-part-btn").forEach((A) => {
        A.addEventListener("click", async () => {
          var z;
          if (!xe.user) {
            J("Sign in to enable availability alerts.", "error"), window.appNavigate(wn());
            return;
          }
          const T = A.dataset.active === "1";
          try {
            if (T)
              await ce(`/api/parts/${A.dataset.partId}/alerts`, { method: "DELETE" }), J("Availability alert muted.", "info");
            else {
              const F = (z = document.getElementById("p-gv")) == null ? void 0 : z.value, ie = F ? `?garage_vehicle_id=${encodeURIComponent(F)}` : "";
              await ce(`/api/parts/${A.dataset.partId}/alerts${ie}`, { method: "POST" }), J("Availability alert enabled!", "success");
            }
            j(), $();
          } catch (F) {
            J(F.message, "error");
          }
        });
      }), S.querySelectorAll(".buy-part-btn").forEach((A) => {
        A.addEventListener("click", () => {
          if (!xe.user) {
            J("Please sign in to place a simulated parts order.", "error"), window.appNavigate(wn());
            return;
          }
          const T = Number(A.dataset.price), z = Math.max(1, Number(A.dataset.stock || 1));
          wt("Confirm Simulated Part Order", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>Academic Prototype Notice:</strong> This creates a simulated demo order only. No real charge occurs.
            </div>
            <p>Item: <strong>${x(A.dataset.partName)}</strong> — Unit Price: <strong>${ke(T)}</strong> (Stock: ${z})</p>
            <form id="sim-part-order-form" class="form-grid">
              <div class="field"><label>Quantity</label><input id="spo-qty" name="quantity" type="number" min="1" max="${z}" value="1" required/></div>
              <div class="field"><label>Simulated Method</label><select name="payment_method"><option value="simulated_upi">Simulated UPI</option><option value="simulated_card">Simulated Card</option><option value="direct_agreed">Direct Offline Agreed</option></select></div>
              <div class="field full"><div class="small-text">Estimated Total: <strong id="spo-total" class="tabular">${ke(T)}</strong></div></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Confirm Simulated Order</button></div>
            </form>
          `, (F) => {
            const ie = F.querySelector("#spo-qty"), ge = F.querySelector("#spo-total");
            ie.addEventListener("input", () => {
              const le = Math.max(1, Math.min(z, Number(ie.value || 1)));
              ge.textContent = ke(le * T);
            });
            const te = F.querySelector("#sim-part-order-form");
            te.addEventListener("submit", (le) => {
              le.preventDefault(), ot(te, async () => {
                var re;
                const X = new FormData(te);
                try {
                  const ee = await ce("/api/parts/orders", {
                    method: "POST",
                    body: {
                      part_listing_id: Number(A.dataset.listingId),
                      quantity: Number(X.get("quantity")),
                      payment_method: X.get("payment_method"),
                      confirm_simulated_order: !0
                    }
                  });
                  ft(), J(`Simulated Order #${ee.order.id} created! Ref: ${((re = ee.order.simulated_payment) == null ? void 0 : re.simulated_ref) || ""}`, "success"), $();
                } catch (ee) {
                  J(ee.message, "error");
                }
              });
            });
          });
        });
      });
    } catch (H) {
      S.innerHTML = `<div class="alert alert-danger">${x(H.message)}</div>`;
    }
  };
  document.getElementById("parts-filter-form").addEventListener("submit", (S) => {
    S.preventDefault(), $();
  }), document.getElementById("btn-parts-reset").addEventListener("click", () => {
    document.getElementById("p-gv").value = "", document.getElementById("p-cat").value = "", l.value = "", g(""), d.value = "", f.value = "", document.getElementById("p-cond").value = "", m.value = "", i = "", k(), $();
  }), document.getElementById("p-gv").addEventListener("change", (S) => {
    S.target.value && (l.value = "", g(""), d.value = ""), $();
  }), l.addEventListener("change", () => {
    l.value && (document.getElementById("p-gv").value = ""), g(""), $();
  }), [o, d].forEach((S) => {
    S.addEventListener("change", () => {
      S.value && (document.getElementById("p-gv").value = ""), $();
    });
  }), [f, document.getElementById("p-cond"), m].forEach((S) => {
    S == null || S.addEventListener("change", () => {
      $();
    });
  }), document.getElementById("btn-img-identify").addEventListener("click", () => {
    if (!xe.user) {
      J("Sign in to use the assistive part-image helper.", "error"), window.appNavigate(wn());
      return;
    }
    wt("Assistive Part-Image Identification Helper", `
      <div class="alert alert-warn small-text" style="margin-bottom:10px;">
        <strong>Limitation:</strong> Image-based recognition provides assistive category cues only. An image alone NEVER confirms vehicle fitment.
      </div>
      <form id="part-img-form" class="form-grid">
        <div class="field full"><label>Upload Part Photo (JPEG/PNG/WEBP)</label><input id="pi-file" type="file" accept="image/jpeg,image/png,image/webp" required/></div>
        <div class="field full"><label>Optional Hint (text/label on box)</label><input id="pi-hint" placeholder="e.g. brake pad, oil filter, chain kit"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Analyze Image Cues</button></div>
      </form>
      <div id="pi-out" style="margin-top:12px;"></div>
    `, (S) => {
      const L = S.querySelector("#part-img-form");
      L.addEventListener("submit", (R) => {
        R.preventDefault(), ot(L, async () => {
          var N;
          const C = new FormData();
          C.append("file", S.querySelector("#pi-file").files[0]), C.append("hint_text", S.querySelector("#pi-hint").value || "");
          try {
            const H = await ce("/api/parts/identify-image", { method: "POST", body: C });
            S.querySelector("#pi-out").innerHTML = `
              <div class="alert alert-info small-text">
                <strong>${x(H.fitment_label)}</strong><br/>
                ${H.suggestions.map((A) => `• <strong>${x(A.suggested_category)}</strong>: ${x(A.label)} (${x(A.confidence_note)})`).join("<br/>")}
                ${(N = H.candidate_parts) != null && N.length ? `<div style="margin-top:8px;"><strong>Candidate Catalog Parts:</strong> ${H.candidate_parts.map((A) => `<button type="button" class="btn btn-ghost btn-sm apply-cue-part" data-zone="${x(A.system_zone)}" style="padding:2px 6px;text-transform:none;">${x(A.name)}</button>`).join(" ")}</div>` : ""}
                <hr style="border:none;border-top:1px solid var(--border);margin:8px 0;"/>
                ${x(H.disclaimer)}
              </div>`, S.querySelectorAll(".apply-cue-part").forEach((A) => {
              A.addEventListener("click", () => {
                i = A.dataset.zone, ft(), k(), $();
              });
            });
          } catch (H) {
            J(H.message, "error");
          }
        });
      });
    });
  }), k(), await Promise.all([E(), j(), $()]);
}
const v$ = Array.from({ length: 22 }, (e, n) => 2026 - n), y$ = [
  { value: 500, label: "Up to 1,000 km (~500 km)" },
  { value: 2e3, label: "1,000 – 3,000 km (~2,000 km)" },
  { value: 5e3, label: "3,000 – 7,000 km (~5,000 km)" },
  { value: 8500, label: "7,000 – 10,000 km (~8,500 km)" },
  { value: 12500, label: "10,000 – 15,000 km (~12,500 km)" },
  { value: 18e3, label: "15,000 – 20,000 km (~18,000 km)" },
  { value: 25e3, label: "20,000 – 30,000 km (~25,000 km)" },
  { value: 35e3, label: "30,000 – 45,000 km (~35,000 km)" },
  { value: 5e4, label: "45,000 – 60,000 km (~50,000 km)" },
  { value: 75e3, label: "60,000+ km (~75,000 km)" }
], Wd = [
  75e3,
  1e5,
  125e3,
  15e4,
  175e3,
  2e5,
  245e3,
  275e3,
  3e5,
  35e4,
  4e5,
  5e5,
  65e4,
  85e4,
  1e6,
  125e4,
  15e5,
  18e5,
  22e5,
  26e5,
  3e6,
  35e5,
  5e6
], b$ = [
  "Ahmedabad",
  "Bengaluru",
  "Chandigarh",
  "Chennai",
  "Delhi NCR",
  "Gurugram",
  "Hyderabad",
  "Jaipur",
  "Kochi",
  "Kolkata",
  "Mumbai",
  "New Delhi",
  "Pune",
  "Surat"
], yv = {
  bike: [
    { make: "Aprilia", model: "RS 457", variant: "Racing Stripes", asking_price: 41e4 },
    { make: "BMW", model: "G 310 RR", variant: "Style Sport", asking_price: 295e3 },
    { make: "Bajaj", model: "Pulsar NS200", variant: "ABS", asking_price: 102e3 },
    { make: "Ducati", model: "Monster SP", variant: "Ohlins Edition", asking_price: 159e4 },
    { make: "Honda", model: "CB350", variant: "DLX Pro", asking_price: 179e3 },
    { make: "KTM", model: "390 Duke", variant: "Gen-3 LC4c", asking_price: 288e3 },
    { make: "KTM", model: "250 Duke", variant: "Gen-3 SOHC", asking_price: 226e3 },
    { make: "Kawasaki", model: "Ninja ZX-6R", variant: "636 Supersport", asking_price: 1095e3 },
    { make: "Royal Enfield", model: "Classic 350", variant: "Signals Marsh Grey", asking_price: 196e3 },
    { make: "Royal Enfield", model: "Meteor 350", variant: "Supernova", asking_price: 182e3 },
    { make: "Suzuki", model: "Gixxer SF 250", variant: "MotoGP Edition", asking_price: 186e3 },
    { make: "TVS", model: "Apache RTR 160", variant: "4V Dual Disc", asking_price: 94e3 },
    { make: "Triumph", model: "Speed 400", variant: "TR-Series", asking_price: 254e3 },
    { make: "Yamaha", model: "R15 V4", variant: "MotoGP Edition", asking_price: 156e3 }
  ]
};
function x$(e, n) {
  let i = e[0], a = 1 / 0;
  for (const l of e) {
    const o = Math.abs(l - n);
    o < a && (a = o, i = l);
  }
  return i;
}
function k$(e, n) {
  var d;
  const i = e.valuation, a = e.request, l = !!(e.saved && (a != null && a.id)), o = Array.isArray(i.comparables) ? i.comparables : [];
  return `
    <div class="card">
      <div class="flex-between">
        <div>
          <h2 class="h2">Indicative Valuation Result</h2>
          <p class="small-text muted" style="margin:2px 0 0;">
            ${x(a.year)} ${x(a.make)} ${x(a.model)} ${x(a.variant || "")}
          </p>
        </div>
        <div class="flex-row">
          ${l ? nt(`Saved #${a.id}`, "success", "✓") : nt("Guest Preview", "warn", "◐")}
          ${nt(`Confidence: ${i.confidence}`, i.confidence === "medium" ? "info" : "warn", "◐")}
        </div>
      </div>

      ${a.photo_url ? `
        <div style="margin:12px 0;">
          <img src="${x(a.photo_url)}" alt="Uploaded motorcycle reference" style="max-height:170px;border-radius:8px;border:1px solid var(--border);object-fit:contain;background:var(--bg-deep);padding:4px;" />
        </div>` : ""}

      <div class="price-tag" style="font-size:1.55rem;margin:10px 0 6px;color:var(--accent-text);">
        ${ke(i.estimate_low)} – ${ke(i.estimate_high)}
      </div>
      <p class="small-text muted">
        Estimate Date: ${x(i.estimate_date)} • Asking Price: ${ke(a.asking_price)} • Odometer: ${zt(a.odometer_km)}
      </p>

      ${i.asking_assessment ? `<p class="alert alert-info small-text" style="margin:10px 0;">${x(i.asking_assessment)}</p>` : ""}

      <p class="small-text"><strong>Data Basis (${i.comparables_count ?? o.length} comparables):</strong> ${x(i.data_basis)}</p>

      ${o.length ? `
        <div class="table-wrap" style="margin:10px 0 12px;">
          <table>
            <thead>
              <tr>
                <th>Comparable Bike</th>
                <th>Year</th>
                <th>Odometer</th>
                <th>Price</th>
                <th>Source</th>
              </tr>
            </thead>
            <tbody>
              ${o.map(
    (f) => `
                <tr>
                  <td>${f.listing_id ? `<a href="/listings/${f.listing_id}" data-link><strong>${x(f.make)} ${x(f.model)}</strong></a>` : `${x(f.make)} ${x(f.model)}`}</td>
                  <td class="tabular">${x(f.year)}</td>
                  <td class="tabular">${zt(f.odometer_km)}</td>
                  <td class="tabular"><strong>${ke(f.price)}</strong></td>
                  <td class="small-text muted">${x(String(f.source || "").replaceAll("_", " "))}</td>
                </tr>`
  ).join("")}
            </tbody>
          </table>
        </div>` : ""}

      <p class="small-text"><strong>Missing / Unverified Factors:</strong></p>
      <ul class="small-text muted" style="padding-left:18px;margin-bottom:10px;">
        ${(i.missing_info || []).map((f) => `<li>${x(f)}</li>`).join("")}
      </ul>
      <div class="alert alert-warn small-text">${x(i.limitations)}</div>

      <div style="border-top:1px solid var(--border);margin-top:14px;padding-top:14px;">
        ${l ? `
          <div class="form-grid" style="margin-bottom:10px;">
            <div class="field">
              <label for="vw-ppi-pkg">PPI Package</label>
              <select id="vw-ppi-pkg">
                <option value="ppi_standard">PPI Standard (${ke(n)})</option>
                <option value="ppi_comprehensive">PPI Comprehensive (${ke(Math.round(n * 1.4))})</option>
              </select>
            </div>
            <div class="field">
              <label for="vw-ppi-date">Preferred Date</label>
              <input id="vw-ppi-date" type="date" value="${new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10)}" />
            </div>
          </div>
          <div class="flex-row">
            <button type="button" id="vw-book-ppi-btn" class="btn btn-primary btn-sm">🔍 Book PPI Inspection</button>
            <a href="/bikes?make=${encodeURIComponent(a.make)}" data-link class="btn btn-secondary btn-sm">Browse Similar Bikes</a>
            <a href="/parts?vehicle_category=bike&make=${encodeURIComponent(a.make)}&model=${encodeURIComponent(a.model)}&year=${encodeURIComponent(a.year)}" data-link class="btn btn-ghost btn-sm">Check Parts</a>
          </div>
        ` : `
          <div class="flex-row">
            <a href="${x(wn())}" data-link class="btn btn-primary btn-sm">Sign In to Save &amp; Book PPI →</a>
            <a href="/bikes?make=${encodeURIComponent(a.make)}" data-link class="btn btn-secondary btn-sm">Browse Similar Bikes</a>
          </div>
        `}
      </div>
    </div>

    ${(d = e.similar_listings) != null && d.length ? `
      <div class="card">
        <h3 class="h3">Similar Platform Motorcycles</h3>
        <div id="vw-similar-grid" class="similar-bikes-grid" style="padding-top:12px;">
          ${e.similar_listings.map(ju).join("")}
        </div>
      </div>` : ""}
  `;
}
async function w$(e) {
  e.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> External Motorcycle Evaluation</span>
        <h1 class="h1" style="margin-top:10px;">Evaluate a Bike</h1>
        <p class="muted">
          Found a motorcycle offline or on another portal? Enter its details to get an <strong>indicative estimate range</strong>
          (not a certified valuation), inspect real comparable bikes, or book an independent PPI/PDI inspection.
        </p>
      </div>
      <a href="/bikes" data-link class="btn btn-secondary btn-sm">Browse Platform Bikes</a>
    </div>

    <div class="grid grid-2 section-block" style="align-items:start;">
      <form id="vehicle-want-form" class="card form-grid">
        <h2 class="h2 full">External Motorcycle Details</h2>
        <div class="field">
          <label for="vw-cat">Category</label>
          <select id="vw-cat" name="category" required>
            <option value="bike" selected>Motorcycle (2-Wheeler)</option>
          </select>
        </div>
        <div class="field">
          <label for="vw-year">Year</label>
          <select id="vw-year" name="year" required>
            ${v$.map((R) => `<option value="${R}" ${R === 2022 ? "selected" : ""}>${R}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="vw-make">Make</label>
          <select id="vw-make" name="make" required></select>
        </div>
        <div class="field">
          <label for="vw-model">Model</label>
          <select id="vw-model" name="model" required></select>
        </div>
        <div class="field">
          <label for="vw-variant">Variant (optional)</label>
          <select id="vw-variant" name="variant">
            <option value="">-- Any / Standard Variant --</option>
          </select>
        </div>
        <div class="field">
          <label for="vw-km">Odometer (km)</label>
          <select id="vw-km" name="odometer_km" required>
            ${y$.map((R) => `<option value="${R.value}" ${R.value === 8500 ? "selected" : ""}>${x(R.label)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="vw-price">Seller Asking Price (₹)</label>
          <select id="vw-price" name="asking_price" required>
            ${Wd.map((R, C) => {
    const N = C === 0 ? `Under ₹1,00,000 (~${ke(R)})` : C === Wd.length - 1 ? `${ke(R)}+` : ke(R);
    return `<option value="${R}" ${R === 245e3 ? "selected" : ""}>${x(N)}</option>`;
  }).join("")}
          </select>
        </div>
        <div class="field">
          <label for="vw-loc">City / Location</label>
          <select id="vw-loc" name="location" required></select>
        </div>
        <div class="field full">
          <label for="vw-photo">Optional Reference Photo (JPEG/PNG/WEBP${xe.user ? "" : " — sign in to attach"})</label>
          <input id="vw-photo" type="file" accept="image/jpeg,image/png,image/webp" ${xe.user ? "" : "disabled"} />
        </div>
        <div class="field full">
          <label for="vw-notes">Notes</label>
          <textarea id="vw-notes" name="notes" placeholder="Condition notes, known service history, or seller claims"></textarea>
        </div>
        <div class="field full">
          <label style="display:flex;align-items:center;gap:8px;font-weight:500;">
            <input type="checkbox" id="vw-consent" name="seller_contact_consent" style="width:auto;" />
            I have consent to provide seller appointment/contact note for PPI scheduling
          </label>
        </div>
        <div class="field full hidden" id="vw-contact-wrap">
          <label for="vw-contact">Seller Appointment / Contact Note (stored only with consent)</label>
          <input id="vw-contact" name="seller_contact_note" placeholder="Preferred call window or dealership branch" />
        </div>
        <div class="field full">
          <button type="submit" class="btn btn-primary">
            ${xe.user ? "Generate &amp; Save Indicative Estimate" : "Preview Indicative Estimate"}
          </button>
        </div>
      </form>

      <div class="stack">
        <div id="vw-result-box" class="stack">
          <div class="card">
            <h2 class="h2">How Indicative Valuation Works</h2>
            <p class="small-text muted">
              The estimator matches your target motorcycle against approved platform listings and synthetic academic reference points,
              adjusting transparently for age and odometer mileage. Missing condition/document details are flagged explicitly.
            </p>
            ${xe.user ? "" : `
              <div class="alert alert-info small-text" style="margin-top:8px;">
                Visitors can preview instant estimates immediately. <a href="${x(wn())}" data-link><strong>Sign in</strong></a> to save evaluations and convert any request into a PPI booking.
              </div>`}
          </div>
        </div>

        <div id="vw-history-box" class="card">
          <div class="flex-between" style="margin-bottom:8px;">
            <h3 class="h3" style="margin:0;">Your Saved Evaluations</h3>
            ${xe.user ? "" : `<a href="${x(wn())}" data-link class="btn btn-ghost btn-sm">Sign In</a>`}
          </div>
          <div id="vw-history-list" class="small-text muted">
            ${xe.user ? "Loading saved evaluations..." : "Sign in to save evaluations and revisit them anytime."}
          </div>
        </div>
      </div>
    </div>
  `;
  const n = document.getElementById("vw-cat"), i = document.getElementById("vw-make"), a = document.getElementById("vw-model"), l = document.getElementById("vw-variant"), o = document.getElementById("vw-price"), d = document.getElementById("vw-loc");
  let f = [], m = !1, p = 0;
  o.addEventListener("change", () => {
    m = !0;
  });
  const g = (R = []) => {
    var A;
    const C = d.value || ((A = xe.user) == null ? void 0 : A.city) || "Pune", N = /* @__PURE__ */ new Set([...b$, ...R.filter(Boolean)]);
    N.add(C);
    const H = [...N].sort((T, z) => T.localeCompare(z));
    d.innerHTML = H.map((T) => `<option value="${x(T)}">${x(T)}</option>`).join(""), d.value = N.has(C) ? C : H[0] || "Pune";
  }, b = () => {
    if (m) return;
    const R = i.value, C = a.value, N = f.find(
      (H) => H.make === R && H.model === C && Number(H.asking_price) > 0
    );
    N && (o.value = String(x$(Wd, Number(N.asking_price))));
  }, v = () => {
    const R = l.value, C = i.value, N = a.value, H = [
      ...new Set(
        f.filter((A) => A.make === C && A.model === N && A.variant).map((A) => String(A.variant).trim())
      )
    ].sort((A, T) => A.localeCompare(T));
    l.innerHTML = [
      '<option value="">-- Any / Standard Variant --</option>',
      ...H.map((A) => `<option value="${x(A)}">${x(A)}</option>`)
    ].join(""), l.value = H.includes(R) ? R : "";
  }, y = () => {
    const R = a.value, C = i.value, N = [
      ...new Set(f.filter((H) => H.make === C).map((H) => H.model))
    ].sort((H, A) => H.localeCompare(A));
    a.innerHTML = N.map((H) => `<option value="${x(H)}">${x(H)}</option>`).join(""), N.includes(R) ? a.value = R : C === "KTM" && N.includes("390 Duke") ? a.value = "390 Duke" : N.length && (a.value = N[0]), v(), b();
  }, E = () => {
    const R = i.value, C = [...new Set(f.map((N) => N.make))].sort((N, H) => N.localeCompare(H));
    i.innerHTML = C.map((N) => `<option value="${x(N)}">${x(N)}</option>`).join(""), C.includes(R) ? i.value = R : C.includes("KTM") ? i.value = "KTM" : C.length && (i.value = C[0]), y();
  }, P = async (R) => {
    const C = ++p, N = yv[R] || yv.bike;
    f = [...N], E();
    try {
      const H = await ce(`/api/listings?category=${encodeURIComponent(R)}&page_size=100`);
      if (C !== p || !e.isConnected) return;
      const A = (H.items || []).map((z) => ({
        make: z.vehicle.make,
        model: z.vehicle.model,
        variant: z.vehicle.variant || "",
        asking_price: Number(z.asking_price) || 0,
        city: z.vehicle.city || ""
      })), T = /* @__PURE__ */ new Map();
      [...A, ...N].forEach((z) => {
        const F = `${z.make.toLowerCase()}|${z.model.toLowerCase()}|${String(z.variant || "").toLowerCase()}`;
        T.has(F) || T.set(F, z);
      }), f = [...T.values()], g(A.map((z) => z.city)), E();
    } catch {
    }
  };
  g(), P(n.value), n.addEventListener("change", () => {
    m = !1, P(n.value);
  }), i.addEventListener("change", y), a.addEventListener("change", () => {
    v(), b();
  });
  const M = document.getElementById("vw-consent"), j = document.getElementById("vw-contact-wrap");
  M.addEventListener("change", () => {
    j.classList.toggle("hidden", !M.checked);
  });
  const k = (R) => {
    const C = document.getElementById("vw-similar-grid");
    C && (Du(C), Iu(C));
    const N = document.getElementById("vw-book-ppi-btn");
    N && (R != null && R.id) && N.addEventListener("click", () => {
      ot(N, async () => {
        var H, A;
        try {
          const T = ((H = document.getElementById("vw-ppi-pkg")) == null ? void 0 : H.value) || "ppi_standard", z = ((A = document.getElementById("vw-ppi-date")) == null ? void 0 : A.value) || new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10), F = await ce("/api/inspections/bookings", {
            method: "POST",
            body: {
              vehicle_request_id: R.id,
              package_type: T,
              preferred_date: z,
              location: R.location,
              notes: `External vehicle evaluation #${R.id}: ${R.year} ${R.make} ${R.model}`,
              payment_method: "simulated_upi"
            }
          });
          J(`Simulated PPI Booking #${F.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${F.booking.id}`);
        } catch (T) {
          J(T.message, "error");
        }
      });
    });
  }, $ = (R) => {
    const C = document.getElementById("vw-result-box"), N = xe.publicSettings.inspection_fee_bike;
    C.innerHTML = k$(R, N), k(R.request);
  }, S = async () => {
    if (!xe.user) return;
    const R = document.getElementById("vw-history-list");
    try {
      const C = await ce("/api/vehicle-want");
      if (!C.requests.length) {
        R.textContent = "No saved evaluations yet. Submit the form to generate one.";
        return;
      }
      R.innerHTML = C.requests.map(
        (N) => `
          <div style="border-top:1px solid var(--border);padding:10px 0;" class="flex-between">
            <div>
              <strong>${x(N.year)} ${x(N.make)} ${x(N.model)}</strong> — Asking ${ke(N.asking_price)}
              <div class="small-text muted">
                Indicative: ${ke(N.estimate_low)} – ${ke(N.estimate_high)} (${Tn(N.estimate_date)})
              </div>
              <div style="margin-top:4px;">${nt(N.status.replaceAll("_", " "), N.status === "inspection_requested" ? "success" : "info", "•")}</div>
            </div>
            <div class="flex-row">
              <button type="button" class="btn btn-secondary btn-sm vw-view-btn" data-id="${N.id}">Open</button>
              <button type="button" class="btn btn-ghost btn-sm vw-del-btn" data-id="${N.id}" title="Delete evaluation">✕</button>
            </div>
          </div>`
      ).join(""), R.querySelectorAll(".vw-view-btn").forEach((N) => {
        N.addEventListener("click", async () => {
          try {
            const H = await ce(`/api/vehicle-want/${N.dataset.id}`);
            $(H);
          } catch (H) {
            J(H.message, "error");
          }
        });
      }), R.querySelectorAll(".vw-del-btn").forEach((N) => {
        N.addEventListener("click", async () => {
          try {
            await ce(`/api/vehicle-want/${N.dataset.id}`, { method: "DELETE" }), J("Evaluation removed.", "info"), S();
          } catch (H) {
            J(H.message, "error");
          }
        });
      });
    } catch {
      R.textContent = "Unable to load evaluation history.";
    }
  };
  await S();
  const L = document.getElementById("vehicle-want-form");
  L.addEventListener("submit", (R) => {
    R.preventDefault(), ot(L, async () => {
      const C = new FormData(L), N = {
        category: C.get("category"),
        make: C.get("make"),
        model: C.get("model"),
        variant: C.get("variant") || null,
        year: Number(C.get("year")),
        odometer_km: Number(C.get("odometer_km")),
        asking_price: Number(C.get("asking_price")),
        location: C.get("location"),
        notes: C.get("notes") || null,
        seller_contact_consent: M.checked,
        seller_contact_note: C.get("seller_contact_note") || null,
        photo_file_id: null
      };
      try {
        if (!xe.user) {
          const T = await ce("/api/vehicle-want/preview", { method: "POST", body: N });
          $(T), J("Indicative valuation preview generated!", "success");
          return;
        }
        const H = document.getElementById("vw-photo");
        if (H.files && H.files[0]) {
          const T = await ys(H.files[0], "private_doc", "vehicle_request");
          N.photo_file_id = T.file.id;
        }
        const A = await ce("/api/vehicle-want", { method: "POST", body: N });
        $(A), J("Evaluation saved!", "success"), S();
      } catch (H) {
        J(H.message, "error");
      }
    });
  });
}
function _$(e) {
  const n = e.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  return n ? { h: parseFloat(n[1]), s: parseFloat(n[2]), l: parseFloat(n[3]) } : { h: 40, s: 80, l: 80 };
}
function S$(e, n) {
  const { h: i, s: a, l } = _$(e), o = `${i}deg ${a}% ${l}%`, d = [100, 60, 50, 40, 30, 20, 10], f = ["", "-60", "-50", "-40", "-30", "-20", "-10"], m = {};
  for (let p = 0; p < d.length; p++)
    m[`--glow-color${f[p]}`] = `hsl(${o} / ${Math.min(d[p] * n, 100)}%)`;
  return m;
}
const $$ = ["80% 55%", "69% 34%", "8% 6%", "41% 38%", "86% 85%", "82% 18%", "51% 4%"], C$ = ["--gradient-one", "--gradient-two", "--gradient-three", "--gradient-four", "--gradient-five", "--gradient-six", "--gradient-seven"], E$ = [0, 1, 2, 0, 1, 2, 1];
function M$(e) {
  const n = {};
  for (let i = 0; i < 7; i++) {
    const a = e[Math.min(E$[i], e.length - 1)];
    n[C$[i]] = `radial-gradient(at ${$$[i]}, ${a} 0px, transparent 50%)`;
  }
  return n["--gradient-base"] = `linear-gradient(${e[0]} 0 100%)`, n;
}
function P$(e, n = {}) {
  if (!e || e.dataset.bgWired === "1") return;
  const {
    edgeSensitivity: i = 25,
    glowColor: a = "24 100 58",
    backgroundColor: l = "#181a1f",
    borderRadius: o = 10,
    glowRadius: d = 26,
    glowIntensity: f = 0.85,
    coneSpread: m = 25,
    colors: p = ["#ff5a00", "#ff8c42", "#38bdf8"],
    fillOpacity: g = 0.35
  } = n;
  e.dataset.bgWired = "1", e.classList.add("border-glow-card", "border-glow-surface");
  const b = {
    "--card-bg": l,
    "--edge-sensitivity": i,
    "--border-radius": `${o}px`,
    "--glow-padding": `${d}px`,
    "--cone-spread": m,
    "--fill-opacity": g,
    ...S$(a, f),
    ...M$(p)
  };
  for (const [v, y] of Object.entries(b))
    e.style.getPropertyValue(v) || e.style.setProperty(v, String(y));
  if (!e.querySelector(":scope > .edge-light")) {
    const v = document.createElement("span");
    v.className = "edge-light", v.setAttribute("aria-hidden", "true"), e.prepend(v);
  }
  e.addEventListener("pointermove", (v) => {
    const y = e.getBoundingClientRect();
    if (!y.width || !y.height) return;
    const E = v.clientX - y.left, P = v.clientY - y.top, M = y.width / 2, j = y.height / 2, k = E - M, $ = P - j, S = k !== 0 ? M / Math.abs(k) : 1 / 0, L = $ !== 0 ? j / Math.abs($) : 1 / 0, R = Math.min(Math.max(1 / Math.min(S, L), 0), 1);
    let C = 0;
    (k !== 0 || $ !== 0) && (C = Math.atan2($, k) * (180 / Math.PI) + 90, C < 0 && (C += 360)), e.style.setProperty("--edge-proximity", `${(R * 100).toFixed(3)}`), e.style.setProperty("--cursor-angle", `${C.toFixed(3)}deg`);
  });
}
function j0(e, n, i, a) {
  const l = a === "horizontal" ? 0 : 30;
  return Array.from({ length: 6 }, (o, d) => {
    const f = (l + d * 60) * Math.PI / 180;
    return [e + i * Math.cos(f), n + i * Math.sin(f)];
  });
}
function bv(e, n, i, a) {
  return j0(e, n, i, a).map(([l, o]) => `${l},${o}`).join(" ");
}
function I0(e, n) {
  const [i, a] = e[0] < n[0] || e[0] === n[0] && e[1] <= n[1] ? [e, n] : [n, e];
  return `${i[0].toFixed(6)},${i[1].toFixed(6)}|${a[0].toFixed(6)},${a[1].toFixed(6)}`;
}
function L$(e, n, i) {
  const a = /* @__PURE__ */ new Set(), l = [];
  for (const [o, d] of e) {
    const f = j0(o, d, n, i);
    for (let m = 0; m < 6; m++) {
      const p = f[m], g = f[(m + 1) % 6], b = I0(p, g);
      a.has(b) || (a.add(b), l.push([p, g]));
    }
  }
  return l;
}
function T$(e) {
  const n = String(e ?? "").trim();
  return n === "" || n === "none" || n === "0";
}
function D0(e, n, i) {
  const a = Math.sqrt(3);
  if (n === "horizontal") {
    const d = 3 * e / 2 + a * i / 2, f = a * e + i;
    return {
      colStep: d,
      rowStep: f,
      tileW: d * 2,
      tileH: f
    };
  }
  const l = a * e + i, o = 3 * e / 2 + a * i / 2;
  return {
    colStep: l,
    rowStep: o,
    tileW: l,
    tileH: o * 2
  };
}
function A$(e, n, i) {
  const { colStep: a, rowStep: l, tileW: o, tileH: d } = D0(e, n, i), f = n === "horizontal" ? [
    [a / 2, l / 2],
    [a * 3 / 2, l]
  ] : [
    [a / 2, l / 2],
    [a, l * 3 / 2]
  ], m = [];
  for (const [p, g] of f)
    m.push([p, g]), g - e < 0 && m.push([p, g + d]), g + e > d && m.push([p, g - d]), p - e < 0 && m.push([p + o, g]), p + e > o && m.push([p - o, g]), g - e < 0 && p - e < 0 && m.push([p + o, g + d]), g - e < 0 && p + e > o && m.push([p - o, g + d]), g + e > d && p - e < 0 && m.push([p + o, g - d]), g + e > d && p + e > o && m.push([p - o, g - d]);
  return { tileW: o, tileH: d, centers: m };
}
function R$(e, n, i, a, l) {
  const { colStep: o, rowStep: d } = D0(i, a, l);
  if (a === "horizontal") {
    const p = e * o + o / 2, g = n * d + d / 2 + (e % 2 !== 0 ? d / 2 : 0);
    return [p, g];
  }
  const f = e * o + o / 2 + (n % 2 !== 0 ? o / 2 : 0), m = n * d + d / 2;
  return [f, m];
}
function O0({
  radius: e = 40,
  gap: n = 0,
  x: i = -1,
  y: a = -1,
  strokeDasharray: l = "0",
  direction: o = "horizontal",
  hexagons: d,
  className: f = "",
  ...m
}) {
  const g = `hex-pattern-${Z.useId().replace(/:/g, "")}`, { tileW: b, tileH: v, centers: y } = A$(e, o, n), E = T$(l), P = E ? null : L$(y, e, o);
  return /* @__PURE__ */ w.jsxs(
    "svg",
    {
      "aria-hidden": "true",
      className: `hexagon-pattern ${f}`.trim(),
      ...m,
      children: [
        /* @__PURE__ */ w.jsx("defs", { children: /* @__PURE__ */ w.jsx(
          "pattern",
          {
            id: g,
            width: b,
            height: v,
            patternUnits: "userSpaceOnUse",
            x: i,
            y: a,
            children: E ? y.map(([M, j], k) => /* @__PURE__ */ w.jsx(
              "polygon",
              {
                className: "hexagon-pattern-cell",
                fill: "none",
                points: bv(M, j, e, o),
                strokeDasharray: l
              },
              `${k}-${M}-${j}`
            )) : P == null ? void 0 : P.map(([M, j]) => /* @__PURE__ */ w.jsx(
              "line",
              {
                className: "hexagon-pattern-cell",
                fill: "none",
                x1: M[0],
                x2: j[0],
                y1: M[1],
                y2: j[1],
                strokeDasharray: l
              },
              I0(M, j)
            ))
          }
        ) }),
        /* @__PURE__ */ w.jsx("rect", { width: "100%", height: "100%", fill: `url(#${g})`, stroke: "none" }),
        d && d.length > 0 && /* @__PURE__ */ w.jsx("svg", { "aria-hidden": "true", className: "hexagon-pattern-highlights", x: i, y: a, children: d.map(([M, j]) => {
          const [k, $] = R$(M, j, e, o, n);
          return /* @__PURE__ */ w.jsx(
            "polygon",
            {
              points: bv(k, $, e - 1, o),
              strokeWidth: "0"
            },
            `${M}-${j}`
          );
        }) })
      ]
    }
  );
}
Z.memo(O0);
const xv = [
  { href: "/", label: "Home" },
  { href: "/bikes", label: "Bikes" },
  { href: "/compare", label: "Compare" },
  { href: "/vehicle-want", label: "Evaluate" },
  { href: "/inspections", label: "Inspect" },
  { href: "/garage", label: "Garage" },
  { href: "/parts", label: "Parts" },
  { href: "/reverse-auction", label: "Auction" },
  { href: "/messages", label: "Messages" }
];
function N$(e, n, i) {
  return n === "/" || n === "" ? mx(e) : n === "/bikes" ? Jx(e) : n === "/compare" ? zb(e) : /^\/listings\/\d+$/.test(n) ? ek(e, n.split("/")[2]) : n === "/vehicle-want" ? w$(e) : n === "/inspections" ? hx(e) : n === "/garage" ? ex(e) : n.startsWith("/garage/shared/") ? tx(e, n.replace("/garage/shared/", "")) : n === "/parts" ? g$(e) : n === "/reverse-auction" ? Fb(e) : n === "/messages" ? f$(e) : n === "/account" ? Ao(e, i) : n === "/dashboard/seller" ? Hb(e) : n === "/dashboard/parts-seller" ? Ub(e) : n === "/dashboard/inspector" ? Wb(e) : n === "/dashboard/admin" ? Gb(e) : (e.innerHTML = `
    <div class="state-box">
      <h1 class="h2">Page Not Found</h1>
      <p class="muted">The requested route <code></code> does not exist.</p>
      <a href="/" data-link class="btn btn-primary btn-sm">Return Home</a>
    </div>`, e.querySelector("code").textContent = n, Promise.resolve());
}
function j$({ className: e = "brand-emblem" }) {
  return /* @__PURE__ */ w.jsxs("svg", { className: e, viewBox: "0 0 48 44", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ w.jsx(
      "path",
      {
        d: "M24 3 41 11.5v11.5c0 9.6-7 15.8-17 18C14 38.8 7 32.6 7 23V11.5L24 3Z",
        stroke: "currentColor",
        strokeWidth: "2.5",
        strokeLinejoin: "round"
      }
    ),
    /* @__PURE__ */ w.jsx("path", { d: "M15 26.5 24 12l9 14.5h-4.6L24 19l-4.4 7.5H15Z", fill: "currentColor" }),
    /* @__PURE__ */ w.jsx("path", { d: "M18.5 30.5h11", stroke: "currentColor", strokeWidth: "2.6", strokeLinecap: "round" })
  ] });
}
function kv() {
  return /* @__PURE__ */ w.jsxs("span", { className: "brand-lockup", children: [
    /* @__PURE__ */ w.jsx(j$, {}),
    /* @__PURE__ */ w.jsxs("span", { className: "brand", children: [
      "AUTO",
      /* @__PURE__ */ w.jsx("span", { children: "MOTO" })
    ] })
  ] });
}
function I$() {
  const [e, n] = Z.useState(!1), [i, a] = Z.useState(""), [l, o] = Z.useState([]), [d, f] = Z.useState(!1), m = Z.useRef(null), p = Z.useRef(null);
  return Z.useEffect(() => {
    const g = (v) => {
      m.current && !m.current.contains(v.target) && n(!1);
    }, b = (v) => {
      var y;
      v.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes((y = document.activeElement) == null ? void 0 : y.tagName) ? (v.preventDefault(), n(!0), setTimeout(() => {
        var E;
        return (E = p.current) == null ? void 0 : E.focus();
      }, 20)) : v.key === "Escape" && n(!1);
    };
    return document.addEventListener("click", g), document.addEventListener("keydown", b), () => {
      document.removeEventListener("click", g), document.removeEventListener("keydown", b);
    };
  }, []), Z.useEffect(() => {
    if (!e) return;
    let g = !1;
    f(!0);
    const b = setTimeout(() => {
      const v = i.trim() ? `?category=bike&q=${encodeURIComponent(i.trim())}&page_size=6` : "?category=bike&page_size=6";
      ce(`/api/listings${v}`).then((y) => {
        g || o(y.items || []);
      }).catch(() => {
        g || o([]);
      }).finally(() => {
        g || f(!1);
      });
    }, i.trim() ? 160 : 0);
    return () => {
      g = !0, clearTimeout(b);
    };
  }, [e, i]), /* @__PURE__ */ w.jsxs("div", { className: `nav-rech${e ? " open" : ""}`, ref: m, role: "search", children: [
    /* @__PURE__ */ w.jsx(
      "button",
      {
        type: "button",
        className: "header-icon-btn",
        "aria-expanded": e,
        "aria-label": "Quick search motorcycles",
        title: "Search motorcycles (/)",
        onClick: () => {
          n((g) => !g), setTimeout(() => {
            var g;
            return (g = p.current) == null ? void 0 : g.focus();
          }, 20);
        },
        children: /* @__PURE__ */ w.jsxs("svg", { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: [
          /* @__PURE__ */ w.jsx("circle", { cx: "11", cy: "11", r: "7" }),
          /* @__PURE__ */ w.jsx("path", { d: "m20 20-3.5-3.5" })
        ] })
      }
    ),
    e && /* @__PURE__ */ w.jsxs("div", { className: "nr-panel", role: "region", "aria-label": "Quick search results", children: [
      /* @__PURE__ */ w.jsxs("label", { className: "nr-q", children: [
        /* @__PURE__ */ w.jsxs("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: [
          /* @__PURE__ */ w.jsx("circle", { cx: "11", cy: "11", r: "7" }),
          /* @__PURE__ */ w.jsx("path", { d: "m20 20-3.5-3.5" })
        ] }),
        /* @__PURE__ */ w.jsx(
          "input",
          {
            ref: p,
            type: "search",
            value: i,
            onChange: (g) => a(g.target.value),
            placeholder: "Search KTM, Triumph, Classic 350, R15, Pune…",
            autoComplete: "off"
          }
        ),
        /* @__PURE__ */ w.jsx("kbd", { className: "nr-kbd", children: "ESC" })
      ] }),
      /* @__PURE__ */ w.jsx("div", { className: "nr-results", children: d ? /* @__PURE__ */ w.jsx("div", { className: "small-text muted", style: { padding: "12px 8px" }, children: "Searching motorcycles…" }) : l.length === 0 ? /* @__PURE__ */ w.jsxs("div", { className: "small-text muted", style: { padding: "12px 8px" }, children: [
        "No approved motorcycles match “",
        i,
        "”. Try ",
        /* @__PURE__ */ w.jsx("a", { href: "/vehicle-want", "data-link": !0, onClick: () => n(!1), children: "Evaluate Bike" }),
        "."
      ] }) : l.map((g) => {
        var y, E;
        const b = g.vehicle, v = (E = (y = g.gallery) == null ? void 0 : y[0]) == null ? void 0 : E.url;
        return /* @__PURE__ */ w.jsxs(
          "a",
          {
            href: `/listings/${g.id}`,
            "data-link": !0,
            className: "nr-res",
            onClick: () => n(!1),
            children: [
              v ? /* @__PURE__ */ w.jsx("img", { src: v, alt: `${b.year} ${b.make} ${b.model}` }) : /* @__PURE__ */ w.jsx("span", { className: "garage-round", style: { width: 48, height: 32, borderRadius: 4, fontSize: 10 }, children: "BIKE" }),
              /* @__PURE__ */ w.jsxs("div", { className: "nr-res-txt", children: [
                /* @__PURE__ */ w.jsxs("strong", { children: [
                  b.year,
                  " ",
                  b.make,
                  " ",
                  b.model,
                  " ",
                  b.variant || ""
                ] }),
                /* @__PURE__ */ w.jsxs("small", { children: [
                  ke(g.asking_price),
                  " · ",
                  b.city,
                  " · ",
                  b.engine_spec || b.fuel_type
                ] })
              ] })
            ]
          },
          g.id
        );
      }) }),
      /* @__PURE__ */ w.jsxs("div", { className: "nr-foot", children: [
        /* @__PURE__ */ w.jsxs("span", { children: [
          l.length,
          " motorcycle",
          l.length === 1 ? "" : "s"
        ] }),
        /* @__PURE__ */ w.jsxs("div", { className: "flex-row", children: [
          /* @__PURE__ */ w.jsx("a", { href: "/bikes", "data-link": !0, onClick: () => n(!1), children: "All Bikes" }),
          /* @__PURE__ */ w.jsx("a", { href: "/compare", "data-link": !0, onClick: () => n(!1), children: "Compare Bikes" }),
          /* @__PURE__ */ w.jsx("a", { href: "/parts", "data-link": !0, onClick: () => n(!1), children: "Parts Finder" })
        ] })
      ] })
    ] })
  ] });
}
function wv(e, n, i) {
  return e === "/" ? i : e === "/bikes" ? n === "/bikes" || n.startsWith("/listings/") : n.startsWith(e);
}
function V0() {
  const e = [];
  return jt("individual_seller", "dealer", "admin") && e.push(["/dashboard/seller", "Seller Workspace"]), jt("parts_seller", "admin") && e.push(["/dashboard/parts-seller", "Parts Seller Workspace"]), jt("inspector", "garage_partner", "admin") && e.push(["/dashboard/inspector", "Inspector / Partner"]), jt("admin") && e.push(["/dashboard/admin", "Admin Dashboard"]), e;
}
function D$() {
  const e = V0();
  return e.length ? /* @__PURE__ */ w.jsx("div", { className: "role-bar", children: /* @__PURE__ */ w.jsxs("div", { className: "role-bar-inner", children: [
    /* @__PURE__ */ w.jsx("strong", { children: "Workspaces" }),
    e.map(([n, i]) => /* @__PURE__ */ w.jsx("a", { href: n, "data-link": !0, className: "btn btn-ghost btn-sm", children: i }, n))
  ] }) }) : null;
}
function O$() {
  const e = Z.useRef(null), n = Z.useRef(null), [i, a] = Z.useState(
    () => window.location.pathname + window.location.search
  ), [l, o] = Z.useState(0), [d, f] = Z.useState(!1), [m, p] = Z.useState(!1), [g, b] = Z.useState(() => kn()), [, v] = Z.useState(0), y = i.split("?")[0], E = y === "/" || y === "", P = xe.publicSettings.platform_title || "AutoSphere Moto", M = Z.useCallback(() => {
    v((S) => S + 1);
  }, []);
  Z.useEffect(() => {
    document.documentElement.dataset.theme = "obsidian", document.body.classList.add("theme-obsidian"), document.body.classList.remove("theme-workspace", "theme-showroom");
  }, []), Z.useEffect(() => {
    const S = (L) => {
      var R;
      b(((R = L.detail) == null ? void 0 : R.ids) || kn());
    };
    return window.addEventListener("autosphere:compare-change", S), window.addEventListener("storage", S), () => {
      window.removeEventListener("autosphere:compare-change", S), window.removeEventListener("storage", S);
    };
  }, []);
  const j = Z.useCallback((S) => {
    window.history.pushState({}, "", S), a(window.location.pathname + window.location.search), o((L) => L + 1), f(!1), window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  Z.useEffect(() => {
    window.appNavigate = j;
    const S = () => {
      a(window.location.pathname + window.location.search), o((C) => C + 1);
    }, L = (C) => {
      if (C.defaultPrevented || C.button !== 0 || C.metaKey || C.ctrlKey || C.shiftKey || C.altKey) return;
      const N = C.target.closest("a[data-link]");
      !N || N.target === "_blank" || (C.preventDefault(), j(N.getAttribute("href")));
    }, R = (C) => {
      C.key === "Escape" && (ft(), f(!1));
    };
    return window.addEventListener("popstate", S), document.addEventListener("click", L), document.addEventListener("keydown", R), qs().then(() => p(!0)), () => {
      window.removeEventListener("popstate", S), document.removeEventListener("click", L), document.removeEventListener("keydown", R), delete window.appNavigate;
    };
  }, [j]), Z.useEffect(() => {
    const S = n.current;
    if (!S) return;
    const L = () => {
      const C = Math.ceil(S.getBoundingClientRect().height);
      C > 0 && document.documentElement.style.setProperty("--header-height", `${C}px`);
    };
    if (L(), typeof ResizeObserver > "u") return;
    const R = new ResizeObserver(L);
    return R.observe(S), () => R.disconnect();
  }, [m, i]), Z.useEffect(() => {
    const S = e.current;
    if (!S) return;
    const L = [
      ".card:not([data-bg-wired='1'])",
      ".other-card:not([data-bg-wired='1'])",
      ".spec-card:not([data-bg-wired='1'])",
      ".kpi-card:not([data-bg-wired='1'])",
      ".diagram-box:not([data-bg-wired='1'])",
      ".top-surface:not([data-bg-wired='1'])",
      ".brand-loop-strip:not([data-bg-wired='1'])"
    ].join(", ");
    let R = 0;
    const C = () => {
      R = 0;
      const A = S.querySelectorAll(L);
      A.length && A.forEach((T) => {
        if (T.closest("#hero-bike-stage") || T.classList.contains("magic-bento__card")) return;
        const z = T.classList.contains("kpi-card") || T.classList.contains("other-card");
        P$(T, {
          borderRadius: T.classList.contains("top-surface") || T.classList.contains("brand-loop-strip") ? 12 : 10,
          glowRadius: z ? 22 : 28,
          glowIntensity: 0.85,
          edgeSensitivity: 24
        });
      });
    }, N = (A) => {
      R || A && !A.some((T) => Array.from(T.addedNodes).some((z) => {
        var F;
        return z.nodeType === 1 && !((F = z.classList) != null && F.contains("edge-light"));
      })) || (R = requestAnimationFrame(C));
    };
    C();
    const H = new MutationObserver(N);
    return H.observe(S, { childList: !0, subtree: !0 }), () => {
      R && cancelAnimationFrame(R), H.disconnect();
    };
  }, [m]), Z.useEffect(() => {
    if (!m || !e.current) return;
    const S = e.current;
    nx(S), S.innerHTML = '<div class="state-box" style="margin:32px auto;max-width:520px;"><div class="spinner" aria-hidden="true"></div><p>Loading platform workspace...</p></div>';
    let L = !0;
    return Promise.resolve().then(() => N$(S, y, M)).catch((R) => {
      if (!L) return;
      const C = document.createElement("div");
      C.className = "alert alert-danger", C.textContent = R.message || "Unable to load this page.", S.replaceChildren(C);
    }), () => {
      L = !1;
    };
  }, [i, y, l, m, M]);
  const k = xe.user ? xe.user.full_name.split(" ")[0] : "Sign in", $ = jt("individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin");
  return /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
    /* @__PURE__ */ w.jsx("div", { className: "site-hexagon-bg", "aria-hidden": "true", children: /* @__PURE__ */ w.jsx(
      O0,
      {
        radius: 40,
        gap: 4,
        direction: "horizontal",
        className: "hexagon-pattern--dark",
        hexagons: [
          [1, 1],
          [3, 4],
          [5, 2],
          [7, 5],
          [9, 1],
          [11, 3],
          [13, 6],
          [15, 2],
          [17, 4],
          [20, 1],
          [22, 5],
          [25, 3]
        ]
      }
    ) }),
    /* @__PURE__ */ w.jsx("a", { href: "#main-content", className: "skip-link", children: "Skip to main content" }),
    /* @__PURE__ */ w.jsxs("header", { ref: n, className: "site-header", children: [
      /* @__PURE__ */ w.jsxs("div", { className: "site-header-bar", children: [
        /* @__PURE__ */ w.jsxs("div", { className: "header-left", children: [
          /* @__PURE__ */ w.jsx("a", { href: "/", "data-link": !0, "aria-label": "AutoSphere Moto Home", children: /* @__PURE__ */ w.jsx(kv, {}) }),
          /* @__PURE__ */ w.jsx("span", { className: "header-moto-tag", children: "Motorcycles" })
        ] }),
        /* @__PURE__ */ w.jsx("nav", { className: "primary-nav", "aria-label": "Primary navigation", children: xv.map(({ href: S, label: L }) => {
          const R = wv(S, y, E);
          return /* @__PURE__ */ w.jsxs(
            "a",
            {
              href: S,
              "data-link": !0,
              className: `nav-link${R ? " active" : ""}`,
              "aria-current": R ? "page" : void 0,
              children: [
                /* @__PURE__ */ w.jsx("span", { children: L }),
                S === "/compare" && g.length > 0 && /* @__PURE__ */ w.jsx("span", { className: "nav-compare-pill", children: g.length })
              ]
            },
            S
          );
        }) }),
        /* @__PURE__ */ w.jsxs("div", { className: "header-right", children: [
          /* @__PURE__ */ w.jsxs("div", { className: "header-icon-group", children: [
            /* @__PURE__ */ w.jsx(I$, {}),
            /* @__PURE__ */ w.jsx("span", { className: "header-vsep", "aria-hidden": "true" }),
            /* @__PURE__ */ w.jsxs(
              "a",
              {
                href: "/account",
                "data-link": !0,
                className: "header-icon-btn",
                "aria-label": xe.user ? `Account: ${xe.user.full_name}` : "Sign in or Register",
                title: xe.user ? xe.user.full_name : "Sign in",
                children: [
                  /* @__PURE__ */ w.jsxs("svg", { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                    /* @__PURE__ */ w.jsx("path", { d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" }),
                    /* @__PURE__ */ w.jsx("circle", { cx: "12", cy: "7", r: "4" })
                  ] }),
                  /* @__PURE__ */ w.jsx("span", { className: "header-user-tag", children: k }),
                  xe.unreadNotifications > 0 && /* @__PURE__ */ w.jsx("span", { className: "header-notif-badge", children: xe.unreadNotifications })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ w.jsxs(
            "button",
            {
              type: "button",
              className: "mobile-nav-toggle",
              "aria-expanded": d,
              "aria-controls": "mobile-nav",
              onClick: () => f((S) => !S),
              children: [
                /* @__PURE__ */ w.jsx("span", { children: d ? "Close" : "Menu" }),
                /* @__PURE__ */ w.jsx("svg", { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: d ? /* @__PURE__ */ w.jsx("path", { d: "M18 6 6 18M6 6l12 12" }) : /* @__PURE__ */ w.jsxs(w.Fragment, { children: [
                  /* @__PURE__ */ w.jsx("path", { d: "M4 7h16" }),
                  /* @__PURE__ */ w.jsx("path", { d: "M4 12h16" }),
                  /* @__PURE__ */ w.jsx("path", { d: "M4 17h16" })
                ] }) })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ w.jsx(D$, {})
    ] }),
    d && /* @__PURE__ */ w.jsxs("nav", { id: "mobile-nav", className: "mobile-nav", "aria-label": "Mobile navigation", children: [
      xv.map(({ href: S, label: L }) => {
        const R = wv(S, y, E);
        return /* @__PURE__ */ w.jsxs(
          "a",
          {
            href: S,
            "data-link": !0,
            className: R ? "active" : "",
            "aria-current": R ? "page" : void 0,
            children: [
              L,
              S === "/compare" && g.length > 0 ? ` (${g.length})` : ""
            ]
          },
          S
        );
      }),
      V0().map(([S, L]) => /* @__PURE__ */ w.jsx(
        "a",
        {
          href: S,
          "data-link": !0,
          className: `mobile-nav-role${y === S ? " active" : ""}`,
          "aria-current": y === S ? "page" : void 0,
          children: L
        },
        S
      )),
      /* @__PURE__ */ w.jsxs(
        "a",
        {
          href: "/account",
          "data-link": !0,
          className: y === "/account" ? "active" : "",
          "aria-current": y === "/account" ? "page" : void 0,
          children: [
            "Account (",
            k,
            ")"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ w.jsx(
      "main",
      {
        id: "main-content",
        ref: e,
        className: `${E ? "is-home " : ""}container main-shell${$ ? " has-role-bar" : ""}`,
        tabIndex: "-1",
        children: !m && /* @__PURE__ */ w.jsxs("div", { className: "state-box", style: { margin: "40px auto", maxWidth: 520 }, children: [
          /* @__PURE__ */ w.jsx("div", { className: "spinner", "aria-hidden": "true" }),
          /* @__PURE__ */ w.jsx("p", { children: "Loading platform workspace..." })
        ] })
      }
    ),
    /* @__PURE__ */ w.jsxs("footer", { className: "alpine-footer", children: [
      /* @__PURE__ */ w.jsx("div", { className: "footer-horizon", "aria-hidden": "true", children: /* @__PURE__ */ w.jsxs("svg", { viewBox: "0 0 1440 320", preserveAspectRatio: "none", children: [
        /* @__PURE__ */ w.jsx("defs", { children: /* @__PURE__ */ w.jsxs("radialGradient", { id: "footer-glow", cx: "50%", cy: "100%", r: "75%", children: [
          /* @__PURE__ */ w.jsx("stop", { offset: "0%", stopColor: "rgba(255, 90, 0, 0.14)" }),
          /* @__PURE__ */ w.jsx("stop", { offset: "60%", stopColor: "rgba(255, 90, 0, 0.04)" }),
          /* @__PURE__ */ w.jsx("stop", { offset: "100%", stopColor: "transparent" })
        ] }) }),
        /* @__PURE__ */ w.jsx("rect", { width: "1440", height: "320", fill: "url(#footer-glow)" })
      ] }) }),
      /* @__PURE__ */ w.jsxs("div", { className: "footer-80k", children: [
        /* @__PURE__ */ w.jsxs("div", { className: "f-brand", children: [
          /* @__PURE__ */ w.jsx("a", { href: "/", "data-link": !0, "aria-label": "AutoSphere Moto Home", children: /* @__PURE__ */ w.jsx(kv, {}) }),
          /* @__PURE__ */ w.jsx("p", { children: "Unified motorcycle marketplace, side-by-side comparison & ownership lifecycle platform. Discover → Compare → Inspect → Own → Maintain → Resell." })
        ] }),
        /* @__PURE__ */ w.jsxs("div", { className: "f-cols", children: [
          /* @__PURE__ */ w.jsxs("nav", { className: "f-col", "aria-label": "Motorcycles", children: [
            /* @__PURE__ */ w.jsx("span", { className: "f-title", children: "Motorcycles" }),
            /* @__PURE__ */ w.jsxs("ul", { children: [
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/", "data-link": !0, children: "Showroom Hero" }) }),
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/bikes", "data-link": !0, children: "All Motorcycles" }) }),
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/compare", "data-link": !0, children: "Compare Motorcycles" }) }),
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/vehicle-want", "data-link": !0, children: "Evaluate External Bike" }) })
            ] })
          ] }),
          /* @__PURE__ */ w.jsxs("nav", { className: "f-col", "aria-label": "Lifecycle Tools", children: [
            /* @__PURE__ */ w.jsx("span", { className: "f-title", children: "Lifecycle & Parts" }),
            /* @__PURE__ */ w.jsxs("ul", { children: [
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/inspections", "data-link": !0, children: "PPI / PDI Reports" }) }),
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/garage", "data-link": !0, children: "My Bike Garage" }) }),
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/parts", "data-link": !0, children: "Motorcycle Parts Finder" }) }),
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/reverse-auction", "data-link": !0, children: "Reverse Auction" }) })
            ] })
          ] }),
          /* @__PURE__ */ w.jsxs("nav", { className: "f-col", "aria-label": "Platform", children: [
            /* @__PURE__ */ w.jsx("span", { className: "f-title", children: "Account & Trust" }),
            /* @__PURE__ */ w.jsxs("ul", { children: [
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/messages", "data-link": !0, children: "Messages & Masked Call" }) }),
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/account", "data-link": !0, children: "Account & Demo Sign-In" }) }),
              /* @__PURE__ */ w.jsx("li", { children: /* @__PURE__ */ w.jsx("a", { href: "/docs", target: "_blank", rel: "noreferrer", children: "OpenAPI Docs" }) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ w.jsxs("div", { className: "f-bottom", children: [
          /* @__PURE__ */ w.jsxs("span", { children: [
            P,
            " · ₹0 Academic Prototype — Simulated payments, masked calls & demo motorcycle inventory only."
          ] }),
          /* @__PURE__ */ w.jsxs("span", { className: "f-legal", children: [
            /* @__PURE__ */ w.jsx("span", { children: "Indicative valuations are not certified appraisals" }),
            /* @__PURE__ */ w.jsx("span", { children: "Untested PPI items never imply passed" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ w.jsx("div", { id: "toast-region", className: "toast-region", "aria-live": "polite", "aria-atomic": "true" }),
    /* @__PURE__ */ w.jsx(
      "div",
      {
        id: "modal-root",
        className: "modal-backdrop hidden",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "modal-title",
        onClick: (S) => {
          S.target === S.currentTarget && ft();
        },
        children: /* @__PURE__ */ w.jsxs("div", { className: "modal-panel", children: [
          /* @__PURE__ */ w.jsxs("div", { className: "modal-header", children: [
            /* @__PURE__ */ w.jsx("h2", { id: "modal-title", className: "h3", children: "Dialog" }),
            /* @__PURE__ */ w.jsx("button", { id: "modal-close-btn", type: "button", className: "btn btn-ghost btn-sm", "aria-label": "Close dialog", onClick: ft, children: "Close" })
          ] }),
          /* @__PURE__ */ w.jsx("div", { id: "modal-body", className: "modal-body" })
        ] })
      }
    )
  ] });
}
_v.createRoot(document.getElementById("root")).render(/* @__PURE__ */ w.jsx(O$, {}));
const V$ = {
  layout: {
    ProjectionNode: mS,
    Lifecycle: J5
  }
}, B$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  layout: V$
}, Symbol.toStringTag, { value: "Module" }));
