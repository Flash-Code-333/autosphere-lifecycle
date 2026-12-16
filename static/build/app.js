function om(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var Al = { exports: {} }, za = {}, Dl = { exports: {} }, Ie = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Sd;
function cm() {
  if (Sd) return Ie;
  Sd = 1;
  var i = Symbol.for("react.element"), u = Symbol.for("react.portal"), l = Symbol.for("react.fragment"), f = Symbol.for("react.strict_mode"), m = Symbol.for("react.profiler"), o = Symbol.for("react.provider"), h = Symbol.for("react.context"), $ = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), b = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), I = Symbol.iterator;
  function w(C) {
    return C === null || typeof C != "object" ? null : (C = I && C[I] || C["@@iterator"], typeof C == "function" ? C : null);
  }
  var y = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, A = Object.assign, q = {};
  function K(C, T, $e) {
    this.props = C, this.context = T, this.refs = q, this.updater = $e || y;
  }
  K.prototype.isReactComponent = {}, K.prototype.setState = function(C, T) {
    if (typeof C != "object" && typeof C != "function" && C != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, C, T, "setState");
  }, K.prototype.forceUpdate = function(C) {
    this.updater.enqueueForceUpdate(this, C, "forceUpdate");
  };
  function ne() {
  }
  ne.prototype = K.prototype;
  function x(C, T, $e) {
    this.props = C, this.context = T, this.refs = q, this.updater = $e || y;
  }
  var k = x.prototype = new ne();
  k.constructor = x, A(k, K.prototype), k.isPureReactComponent = !0;
  var j = Array.isArray, R = Object.prototype.hasOwnProperty, S = { current: null }, D = { key: !0, ref: !0, __self: !0, __source: !0 };
  function U(C, T, $e) {
    var ue, de = {}, M = null, z = null;
    if (T != null) for (ue in T.ref !== void 0 && (z = T.ref), T.key !== void 0 && (M = "" + T.key), T) R.call(T, ue) && !D.hasOwnProperty(ue) && (de[ue] = T[ue]);
    var L = arguments.length - 2;
    if (L === 1) de.children = $e;
    else if (1 < L) {
      for (var Q = Array(L), le = 0; le < L; le++) Q[le] = arguments[le + 2];
      de.children = Q;
    }
    if (C && C.defaultProps) for (ue in L = C.defaultProps, L) de[ue] === void 0 && (de[ue] = L[ue]);
    return { $$typeof: i, type: C, key: M, ref: z, props: de, _owner: S.current };
  }
  function F(C, T) {
    return { $$typeof: i, type: C.type, key: T, ref: C.ref, props: C.props, _owner: C._owner };
  }
  function oe(C) {
    return typeof C == "object" && C !== null && C.$$typeof === i;
  }
  function N(C) {
    var T = { "=": "=0", ":": "=2" };
    return "$" + C.replace(/[=:]/g, function($e) {
      return T[$e];
    });
  }
  var V = /\/+/g;
  function ee(C, T) {
    return typeof C == "object" && C !== null && C.key != null ? N("" + C.key) : T.toString(36);
  }
  function ge(C, T, $e, ue, de) {
    var M = typeof C;
    (M === "undefined" || M === "boolean") && (C = null);
    var z = !1;
    if (C === null) z = !0;
    else switch (M) {
      case "string":
      case "number":
        z = !0;
        break;
      case "object":
        switch (C.$$typeof) {
          case i:
          case u:
            z = !0;
        }
    }
    if (z) return z = C, de = de(z), C = ue === "" ? "." + ee(z, 0) : ue, j(de) ? ($e = "", C != null && ($e = C.replace(V, "$&/") + "/"), ge(de, T, $e, "", function(le) {
      return le;
    })) : de != null && (oe(de) && (de = F(de, $e + (!de.key || z && z.key === de.key ? "" : ("" + de.key).replace(V, "$&/") + "/") + C)), T.push(de)), 1;
    if (z = 0, ue = ue === "" ? "." : ue + ":", j(C)) for (var L = 0; L < C.length; L++) {
      M = C[L];
      var Q = ue + ee(M, L);
      z += ge(M, T, $e, Q, de);
    }
    else if (Q = w(C), typeof Q == "function") for (C = Q.call(C), L = 0; !(M = C.next()).done; ) M = M.value, Q = ue + ee(M, L++), z += ge(M, T, $e, Q, de);
    else if (M === "object") throw T = String(C), Error("Objects are not valid as a React child (found: " + (T === "[object Object]" ? "object with keys {" + Object.keys(C).join(", ") + "}" : T) + "). If you meant to render a collection of children, use an array instead.");
    return z;
  }
  function Ee(C, T, $e) {
    if (C == null) return C;
    var ue = [], de = 0;
    return ge(C, ue, "", "", function(M) {
      return T.call($e, M, de++);
    }), ue;
  }
  function be(C) {
    if (C._status === -1) {
      var T = C._result;
      T = T(), T.then(function($e) {
        (C._status === 0 || C._status === -1) && (C._status = 1, C._result = $e);
      }, function($e) {
        (C._status === 0 || C._status === -1) && (C._status = 2, C._result = $e);
      }), C._status === -1 && (C._status = 0, C._result = T);
    }
    if (C._status === 1) return C._result.default;
    throw C._result;
  }
  var ce = { current: null }, W = { transition: null }, ie = { ReactCurrentDispatcher: ce, ReactCurrentBatchConfig: W, ReactCurrentOwner: S };
  function Y() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ie.Children = { map: Ee, forEach: function(C, T, $e) {
    Ee(C, function() {
      T.apply(this, arguments);
    }, $e);
  }, count: function(C) {
    var T = 0;
    return Ee(C, function() {
      T++;
    }), T;
  }, toArray: function(C) {
    return Ee(C, function(T) {
      return T;
    }) || [];
  }, only: function(C) {
    if (!oe(C)) throw Error("React.Children.only expected to receive a single React element child.");
    return C;
  } }, Ie.Component = K, Ie.Fragment = l, Ie.Profiler = m, Ie.PureComponent = x, Ie.StrictMode = f, Ie.Suspense = g, Ie.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ie, Ie.act = Y, Ie.cloneElement = function(C, T, $e) {
    if (C == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + C + ".");
    var ue = A({}, C.props), de = C.key, M = C.ref, z = C._owner;
    if (T != null) {
      if (T.ref !== void 0 && (M = T.ref, z = S.current), T.key !== void 0 && (de = "" + T.key), C.type && C.type.defaultProps) var L = C.type.defaultProps;
      for (Q in T) R.call(T, Q) && !D.hasOwnProperty(Q) && (ue[Q] = T[Q] === void 0 && L !== void 0 ? L[Q] : T[Q]);
    }
    var Q = arguments.length - 2;
    if (Q === 1) ue.children = $e;
    else if (1 < Q) {
      L = Array(Q);
      for (var le = 0; le < Q; le++) L[le] = arguments[le + 2];
      ue.children = L;
    }
    return { $$typeof: i, type: C.type, key: de, ref: M, props: ue, _owner: z };
  }, Ie.createContext = function(C) {
    return C = { $$typeof: h, _currentValue: C, _currentValue2: C, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, C.Provider = { $$typeof: o, _context: C }, C.Consumer = C;
  }, Ie.createElement = U, Ie.createFactory = function(C) {
    var T = U.bind(null, C);
    return T.type = C, T;
  }, Ie.createRef = function() {
    return { current: null };
  }, Ie.forwardRef = function(C) {
    return { $$typeof: $, render: C };
  }, Ie.isValidElement = oe, Ie.lazy = function(C) {
    return { $$typeof: v, _payload: { _status: -1, _result: C }, _init: be };
  }, Ie.memo = function(C, T) {
    return { $$typeof: b, type: C, compare: T === void 0 ? null : T };
  }, Ie.startTransition = function(C) {
    var T = W.transition;
    W.transition = {};
    try {
      C();
    } finally {
      W.transition = T;
    }
  }, Ie.unstable_act = Y, Ie.useCallback = function(C, T) {
    return ce.current.useCallback(C, T);
  }, Ie.useContext = function(C) {
    return ce.current.useContext(C);
  }, Ie.useDebugValue = function() {
  }, Ie.useDeferredValue = function(C) {
    return ce.current.useDeferredValue(C);
  }, Ie.useEffect = function(C, T) {
    return ce.current.useEffect(C, T);
  }, Ie.useId = function() {
    return ce.current.useId();
  }, Ie.useImperativeHandle = function(C, T, $e) {
    return ce.current.useImperativeHandle(C, T, $e);
  }, Ie.useInsertionEffect = function(C, T) {
    return ce.current.useInsertionEffect(C, T);
  }, Ie.useLayoutEffect = function(C, T) {
    return ce.current.useLayoutEffect(C, T);
  }, Ie.useMemo = function(C, T) {
    return ce.current.useMemo(C, T);
  }, Ie.useReducer = function(C, T, $e) {
    return ce.current.useReducer(C, T, $e);
  }, Ie.useRef = function(C) {
    return ce.current.useRef(C);
  }, Ie.useState = function(C) {
    return ce.current.useState(C);
  }, Ie.useSyncExternalStore = function(C, T, $e) {
    return ce.current.useSyncExternalStore(C, T, $e);
  }, Ie.useTransition = function() {
    return ce.current.useTransition();
  }, Ie.version = "18.3.1", Ie;
}
var Cd;
function Kl() {
  return Cd || (Cd = 1, Dl.exports = cm()), Dl.exports;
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
var Ed;
function dm() {
  if (Ed) return za;
  Ed = 1;
  var i = Kl(), u = Symbol.for("react.element"), l = Symbol.for("react.fragment"), f = Object.prototype.hasOwnProperty, m = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, o = { key: !0, ref: !0, __self: !0, __source: !0 };
  function h($, g, b) {
    var v, I = {}, w = null, y = null;
    b !== void 0 && (w = "" + b), g.key !== void 0 && (w = "" + g.key), g.ref !== void 0 && (y = g.ref);
    for (v in g) f.call(g, v) && !o.hasOwnProperty(v) && (I[v] = g[v]);
    if ($ && $.defaultProps) for (v in g = $.defaultProps, g) I[v] === void 0 && (I[v] = g[v]);
    return { $$typeof: u, type: $, key: w, ref: y, props: I, _owner: m.current };
  }
  return za.Fragment = l, za.jsx = h, za.jsxs = h, za;
}
var Md;
function um() {
  return Md || (Md = 1, Al.exports = dm()), Al.exports;
}
var p = um(), Se = Kl();
const du = /* @__PURE__ */ om(Se);
var Zi = {}, Bl = { exports: {} }, Wt = {}, Ol = { exports: {} }, Fl = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ld;
function pm() {
  return Ld || (Ld = 1, (function(i) {
    function u(W, ie) {
      var Y = W.length;
      W.push(ie);
      e: for (; 0 < Y; ) {
        var C = Y - 1 >>> 1, T = W[C];
        if (0 < m(T, ie)) W[C] = ie, W[Y] = T, Y = C;
        else break e;
      }
    }
    function l(W) {
      return W.length === 0 ? null : W[0];
    }
    function f(W) {
      if (W.length === 0) return null;
      var ie = W[0], Y = W.pop();
      if (Y !== ie) {
        W[0] = Y;
        e: for (var C = 0, T = W.length, $e = T >>> 1; C < $e; ) {
          var ue = 2 * (C + 1) - 1, de = W[ue], M = ue + 1, z = W[M];
          if (0 > m(de, Y)) M < T && 0 > m(z, de) ? (W[C] = z, W[M] = Y, C = M) : (W[C] = de, W[ue] = Y, C = ue);
          else if (M < T && 0 > m(z, Y)) W[C] = z, W[M] = Y, C = M;
          else break e;
        }
      }
      return ie;
    }
    function m(W, ie) {
      var Y = W.sortIndex - ie.sortIndex;
      return Y !== 0 ? Y : W.id - ie.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var o = performance;
      i.unstable_now = function() {
        return o.now();
      };
    } else {
      var h = Date, $ = h.now();
      i.unstable_now = function() {
        return h.now() - $;
      };
    }
    var g = [], b = [], v = 1, I = null, w = 3, y = !1, A = !1, q = !1, K = typeof setTimeout == "function" ? setTimeout : null, ne = typeof clearTimeout == "function" ? clearTimeout : null, x = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function k(W) {
      for (var ie = l(b); ie !== null; ) {
        if (ie.callback === null) f(b);
        else if (ie.startTime <= W) f(b), ie.sortIndex = ie.expirationTime, u(g, ie);
        else break;
        ie = l(b);
      }
    }
    function j(W) {
      if (q = !1, k(W), !A) if (l(g) !== null) A = !0, be(R);
      else {
        var ie = l(b);
        ie !== null && ce(j, ie.startTime - W);
      }
    }
    function R(W, ie) {
      A = !1, q && (q = !1, ne(U), U = -1), y = !0;
      var Y = w;
      try {
        for (k(ie), I = l(g); I !== null && (!(I.expirationTime > ie) || W && !N()); ) {
          var C = I.callback;
          if (typeof C == "function") {
            I.callback = null, w = I.priorityLevel;
            var T = C(I.expirationTime <= ie);
            ie = i.unstable_now(), typeof T == "function" ? I.callback = T : I === l(g) && f(g), k(ie);
          } else f(g);
          I = l(g);
        }
        if (I !== null) var $e = !0;
        else {
          var ue = l(b);
          ue !== null && ce(j, ue.startTime - ie), $e = !1;
        }
        return $e;
      } finally {
        I = null, w = Y, y = !1;
      }
    }
    var S = !1, D = null, U = -1, F = 5, oe = -1;
    function N() {
      return !(i.unstable_now() - oe < F);
    }
    function V() {
      if (D !== null) {
        var W = i.unstable_now();
        oe = W;
        var ie = !0;
        try {
          ie = D(!0, W);
        } finally {
          ie ? ee() : (S = !1, D = null);
        }
      } else S = !1;
    }
    var ee;
    if (typeof x == "function") ee = function() {
      x(V);
    };
    else if (typeof MessageChannel < "u") {
      var ge = new MessageChannel(), Ee = ge.port2;
      ge.port1.onmessage = V, ee = function() {
        Ee.postMessage(null);
      };
    } else ee = function() {
      K(V, 0);
    };
    function be(W) {
      D = W, S || (S = !0, ee());
    }
    function ce(W, ie) {
      U = K(function() {
        W(i.unstable_now());
      }, ie);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(W) {
      W.callback = null;
    }, i.unstable_continueExecution = function() {
      A || y || (A = !0, be(R));
    }, i.unstable_forceFrameRate = function(W) {
      0 > W || 125 < W ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : F = 0 < W ? Math.floor(1e3 / W) : 5;
    }, i.unstable_getCurrentPriorityLevel = function() {
      return w;
    }, i.unstable_getFirstCallbackNode = function() {
      return l(g);
    }, i.unstable_next = function(W) {
      switch (w) {
        case 1:
        case 2:
        case 3:
          var ie = 3;
          break;
        default:
          ie = w;
      }
      var Y = w;
      w = ie;
      try {
        return W();
      } finally {
        w = Y;
      }
    }, i.unstable_pauseExecution = function() {
    }, i.unstable_requestPaint = function() {
    }, i.unstable_runWithPriority = function(W, ie) {
      switch (W) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          W = 3;
      }
      var Y = w;
      w = W;
      try {
        return ie();
      } finally {
        w = Y;
      }
    }, i.unstable_scheduleCallback = function(W, ie, Y) {
      var C = i.unstable_now();
      switch (typeof Y == "object" && Y !== null ? (Y = Y.delay, Y = typeof Y == "number" && 0 < Y ? C + Y : C) : Y = C, W) {
        case 1:
          var T = -1;
          break;
        case 2:
          T = 250;
          break;
        case 5:
          T = 1073741823;
          break;
        case 4:
          T = 1e4;
          break;
        default:
          T = 5e3;
      }
      return T = Y + T, W = { id: v++, callback: ie, priorityLevel: W, startTime: Y, expirationTime: T, sortIndex: -1 }, Y > C ? (W.sortIndex = Y, u(b, W), l(g) === null && W === l(b) && (q ? (ne(U), U = -1) : q = !0, ce(j, Y - C))) : (W.sortIndex = T, u(g, W), A || y || (A = !0, be(R))), W;
    }, i.unstable_shouldYield = N, i.unstable_wrapCallback = function(W) {
      var ie = w;
      return function() {
        var Y = w;
        w = ie;
        try {
          return W.apply(this, arguments);
        } finally {
          w = Y;
        }
      };
    };
  })(Fl)), Fl;
}
var Pd;
function mm() {
  return Pd || (Pd = 1, Ol.exports = pm()), Ol.exports;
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
var Nd;
function fm() {
  if (Nd) return Wt;
  Nd = 1;
  var i = Kl(), u = mm();
  function l(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var f = /* @__PURE__ */ new Set(), m = {};
  function o(e, t) {
    h(e, t), h(e + "Capture", t);
  }
  function h(e, t) {
    for (m[e] = t, e = 0; e < t.length; e++) f.add(t[e]);
  }
  var $ = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), g = Object.prototype.hasOwnProperty, b = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, I = {};
  function w(e) {
    return g.call(I, e) ? !0 : g.call(v, e) ? !1 : b.test(e) ? I[e] = !0 : (v[e] = !0, !1);
  }
  function y(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function A(e, t, n, r) {
    if (t === null || typeof t > "u" || y(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null) switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return !1;
  }
  function q(e, t, n, r, a, s, d) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = a, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = s, this.removeEmptyString = d;
  }
  var K = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    K[e] = new q(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    K[t] = new q(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    K[e] = new q(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    K[e] = new q(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    K[e] = new q(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    K[e] = new q(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    K[e] = new q(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    K[e] = new q(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    K[e] = new q(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var ne = /[\-:]([a-z])/g;
  function x(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      ne,
      x
    );
    K[t] = new q(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(ne, x);
    K[t] = new q(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(ne, x);
    K[t] = new q(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    K[e] = new q(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), K.xlinkHref = new q("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    K[e] = new q(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function k(e, t, n, r) {
    var a = K.hasOwnProperty(t) ? K[t] : null;
    (a !== null ? a.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (A(t, n, a, r) && (n = null), r || a === null ? w(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : a.mustUseProperty ? e[a.propertyName] = n === null ? a.type === 3 ? !1 : "" : n : (t = a.attributeName, r = a.attributeNamespace, n === null ? e.removeAttribute(t) : (a = a.type, n = a === 3 || a === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var j = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, R = Symbol.for("react.element"), S = Symbol.for("react.portal"), D = Symbol.for("react.fragment"), U = Symbol.for("react.strict_mode"), F = Symbol.for("react.profiler"), oe = Symbol.for("react.provider"), N = Symbol.for("react.context"), V = Symbol.for("react.forward_ref"), ee = Symbol.for("react.suspense"), ge = Symbol.for("react.suspense_list"), Ee = Symbol.for("react.memo"), be = Symbol.for("react.lazy"), ce = Symbol.for("react.offscreen"), W = Symbol.iterator;
  function ie(e) {
    return e === null || typeof e != "object" ? null : (e = W && e[W] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Y = Object.assign, C;
  function T(e) {
    if (C === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      C = t && t[1] || "";
    }
    return `
` + C + e;
  }
  var $e = !1;
  function ue(e, t) {
    if (!e || $e) return "";
    $e = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (H) {
          var r = H;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (H) {
          r = H;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (H) {
          r = H;
        }
        e();
      }
    } catch (H) {
      if (H && r && typeof H.stack == "string") {
        for (var a = H.stack.split(`
`), s = r.stack.split(`
`), d = a.length - 1, _ = s.length - 1; 1 <= d && 0 <= _ && a[d] !== s[_]; ) _--;
        for (; 1 <= d && 0 <= _; d--, _--) if (a[d] !== s[_]) {
          if (d !== 1 || _ !== 1)
            do
              if (d--, _--, 0 > _ || a[d] !== s[_]) {
                var E = `
` + a[d].replace(" at new ", " at ");
                return e.displayName && E.includes("<anonymous>") && (E = E.replace("<anonymous>", e.displayName)), E;
              }
            while (1 <= d && 0 <= _);
          break;
        }
      }
    } finally {
      $e = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? T(e) : "";
  }
  function de(e) {
    switch (e.tag) {
      case 5:
        return T(e.type);
      case 16:
        return T("Lazy");
      case 13:
        return T("Suspense");
      case 19:
        return T("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = ue(e.type, !1), e;
      case 11:
        return e = ue(e.type.render, !1), e;
      case 1:
        return e = ue(e.type, !0), e;
      default:
        return "";
    }
  }
  function M(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case D:
        return "Fragment";
      case S:
        return "Portal";
      case F:
        return "Profiler";
      case U:
        return "StrictMode";
      case ee:
        return "Suspense";
      case ge:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case N:
        return (e.displayName || "Context") + ".Consumer";
      case oe:
        return (e._context.displayName || "Context") + ".Provider";
      case V:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Ee:
        return t = e.displayName || null, t !== null ? t : M(e.type) || "Memo";
      case be:
        t = e._payload, e = e._init;
        try {
          return M(e(t));
        } catch {
        }
    }
    return null;
  }
  function z(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return M(t);
      case 8:
        return t === U ? "StrictMode" : "Mode";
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
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function L(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Q(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function le(e) {
    var t = Q(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var a = n.get, s = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return a.call(this);
      }, set: function(d) {
        r = "" + d, s.call(this, d);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(d) {
        r = "" + d;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function Ce(e) {
    e._valueTracker || (e._valueTracker = le(e));
  }
  function se(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = Q(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function fe(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Te(e, t) {
    var n = t.checked;
    return Y({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Ae(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = L(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function De(e, t) {
    t = t.checked, t != null && k(e, "checked", t, !1);
  }
  function ut(e, t) {
    De(e, t);
    var n = L(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Re(e, t.type, n) : t.hasOwnProperty("defaultValue") && Re(e, t.type, L(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function gt(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Re(e, t, n) {
    (t !== "number" || fe(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Pe = Array.isArray;
  function ze(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var a = 0; a < n.length; a++) t["$" + n[a]] = !0;
      for (n = 0; n < e.length; n++) a = t.hasOwnProperty("$" + e[n].value), e[n].selected !== a && (e[n].selected = a), a && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + L(n), t = null, a = 0; a < e.length; a++) {
        if (e[a].value === n) {
          e[a].selected = !0, r && (e[a].defaultSelected = !0);
          return;
        }
        t !== null || e[a].disabled || (t = e[a]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Je(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(l(91));
    return Y({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function pt(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(l(92));
        if (Pe(n)) {
          if (1 < n.length) throw Error(l(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: L(n) };
  }
  function Oe(e, t) {
    var n = L(t.value), r = L(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function lt(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function He(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function nt(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? He(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var yt, Ct = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, a) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, a);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (yt = yt || document.createElement("div"), yt.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = yt.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Et(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Kt = {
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
  }, an = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Kt).forEach(function(e) {
    an.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Kt[t] = Kt[e];
    });
  });
  function Sn(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Kt.hasOwnProperty(e) && Kt[e] ? ("" + t).trim() : t + "px";
  }
  function Gn(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, a = Sn(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, a) : e[n] = a;
    }
  }
  var Kn = Y({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Ue(e, t) {
    if (t) {
      if (Kn[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(l(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(l(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(l(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(l(62));
    }
  }
  function Qt(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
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
  var Ze = null;
  function Cn(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ae = null, pe = null, je = null;
  function Fe(e) {
    if (e = Ea(e)) {
      if (typeof ae != "function") throw Error(l(280));
      var t = e.stateNode;
      t && (t = pi(t), ae(e.stateNode, e.type, t));
    }
  }
  function ot(e) {
    pe ? je ? je.push(e) : je = [e] : pe = e;
  }
  function Yt() {
    if (pe) {
      var e = pe, t = je;
      if (je = pe = null, Fe(e), t) for (e = 0; e < t.length; e++) Fe(t[e]);
    }
  }
  function En(e, t) {
    return e(t);
  }
  function hn() {
  }
  var Ot = !1;
  function Qn(e, t, n) {
    if (Ot) return e(t, n);
    Ot = !0;
    try {
      return En(e, t, n);
    } finally {
      Ot = !1, (pe !== null || je !== null) && (hn(), Yt());
    }
  }
  function sn(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = pi(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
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
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(l(231, t, typeof n));
    return n;
  }
  var Ge = !1;
  if ($) try {
    var jt = {};
    Object.defineProperty(jt, "passive", { get: function() {
      Ge = !0;
    } }), window.addEventListener("test", jt, jt), window.removeEventListener("test", jt, jt);
  } catch {
    Ge = !1;
  }
  function Mt(e, t, n, r, a, s, d, _, E) {
    var H = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, H);
    } catch (X) {
      this.onError(X);
    }
  }
  var _e = !1, Mn = null, Qe = !1, ln = null, gr = { onError: function(e) {
    _e = !0, Mn = e;
  } };
  function gn(e, t, n, r, a, s, d, _, E) {
    _e = !1, Mn = null, Mt.apply(gr, arguments);
  }
  function An(e, t, n, r, a, s, d, _, E) {
    if (gn.apply(this, arguments), _e) {
      if (_e) {
        var H = Mn;
        _e = !1, Mn = null;
      } else throw Error(l(198));
      Qe || (Qe = !0, ln = H);
    }
  }
  function Ln(e) {
    var t = e, n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function ia(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function sa(e) {
    if (Ln(e) !== e) throw Error(l(188));
  }
  function Ua(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Ln(e), t === null) throw Error(l(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var a = n.return;
      if (a === null) break;
      var s = a.alternate;
      if (s === null) {
        if (r = a.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (a.child === s.child) {
        for (s = a.child; s; ) {
          if (s === n) return sa(a), e;
          if (s === r) return sa(a), t;
          s = s.sibling;
        }
        throw Error(l(188));
      }
      if (n.return !== r.return) n = a, r = s;
      else {
        for (var d = !1, _ = a.child; _; ) {
          if (_ === n) {
            d = !0, n = a, r = s;
            break;
          }
          if (_ === r) {
            d = !0, r = a, n = s;
            break;
          }
          _ = _.sibling;
        }
        if (!d) {
          for (_ = s.child; _; ) {
            if (_ === n) {
              d = !0, n = s, r = a;
              break;
            }
            if (_ === r) {
              d = !0, r = s, n = a;
              break;
            }
            _ = _.sibling;
          }
          if (!d) throw Error(l(189));
        }
      }
      if (n.alternate !== r) throw Error(l(190));
    }
    if (n.tag !== 3) throw Error(l(188));
    return n.stateNode.current === n ? e : t;
  }
  function jr(e) {
    return e = Ua(e), e !== null ? Va(e) : null;
  }
  function Va(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Va(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Tr = u.unstable_scheduleCallback, yr = u.unstable_cancelCallback, la = u.unstable_shouldYield, Ft = u.unstable_requestPaint, Ye = u.unstable_now, oa = u.unstable_getCurrentPriorityLevel, Rr = u.unstable_ImmediatePriority, Jl = u.unstable_UserBlockingPriority, Wa = u.unstable_NormalPriority, wu = u.unstable_LowPriority, eo = u.unstable_IdlePriority, Ga = null, Pn = null;
  function xu(e) {
    if (Pn && typeof Pn.onCommitFiberRoot == "function") try {
      Pn.onCommitFiberRoot(Ga, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var yn = Math.clz32 ? Math.clz32 : Cu, $u = Math.log, Su = Math.LN2;
  function Cu(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - ($u(e) / Su | 0) | 0;
  }
  var Ka = 64, Qa = 4194304;
  function ca(e) {
    switch (e & -e) {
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
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function Ya(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, a = e.suspendedLanes, s = e.pingedLanes, d = n & 268435455;
    if (d !== 0) {
      var _ = d & ~a;
      _ !== 0 ? r = ca(_) : (s &= d, s !== 0 && (r = ca(s)));
    } else d = n & ~a, d !== 0 ? r = ca(d) : s !== 0 && (r = ca(s));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & a) === 0 && (a = r & -r, s = t & -t, a >= s || a === 16 && (s & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - yn(t), a = 1 << n, r |= e[n], t &= ~a;
    return r;
  }
  function Eu(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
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
        return t + 5e3;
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
  function Mu(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, a = e.expirationTimes, s = e.pendingLanes; 0 < s; ) {
      var d = 31 - yn(s), _ = 1 << d, E = a[d];
      E === -1 ? ((_ & n) === 0 || (_ & r) !== 0) && (a[d] = Eu(_, t)) : E <= t && (e.expiredLanes |= _), s &= ~_;
    }
  }
  function rs(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function to() {
    var e = Ka;
    return Ka <<= 1, (Ka & 4194240) === 0 && (Ka = 64), e;
  }
  function as(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function da(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - yn(t), e[t] = n;
  }
  function Lu(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var a = 31 - yn(n), s = 1 << a;
      t[a] = 0, r[a] = -1, e[a] = -1, n &= ~s;
    }
  }
  function is(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - yn(n), a = 1 << r;
      a & t | e[r] & t && (e[r] |= t), n &= ~a;
    }
  }
  var We = 0;
  function no(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var ro, ss, ao, io, so, ls = !1, Za = [], Yn = null, Zn = null, Xn = null, ua = /* @__PURE__ */ new Map(), pa = /* @__PURE__ */ new Map(), Jn = [], Pu = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function lo(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Yn = null;
        break;
      case "dragenter":
      case "dragleave":
        Zn = null;
        break;
      case "mouseover":
      case "mouseout":
        Xn = null;
        break;
      case "pointerover":
      case "pointerout":
        ua.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        pa.delete(t.pointerId);
    }
  }
  function ma(e, t, n, r, a, s) {
    return e === null || e.nativeEvent !== s ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: s, targetContainers: [a] }, t !== null && (t = Ea(t), t !== null && ss(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, a !== null && t.indexOf(a) === -1 && t.push(a), e);
  }
  function Nu(e, t, n, r, a) {
    switch (t) {
      case "focusin":
        return Yn = ma(Yn, e, t, n, r, a), !0;
      case "dragenter":
        return Zn = ma(Zn, e, t, n, r, a), !0;
      case "mouseover":
        return Xn = ma(Xn, e, t, n, r, a), !0;
      case "pointerover":
        var s = a.pointerId;
        return ua.set(s, ma(ua.get(s) || null, e, t, n, r, a)), !0;
      case "gotpointercapture":
        return s = a.pointerId, pa.set(s, ma(pa.get(s) || null, e, t, n, r, a)), !0;
    }
    return !1;
  }
  function oo(e) {
    var t = br(e.target);
    if (t !== null) {
      var n = Ln(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = ia(n), t !== null) {
            e.blockedOn = t, so(e.priority, function() {
              ao(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Xa(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = cs(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        Ze = r, n.target.dispatchEvent(r), Ze = null;
      } else return t = Ea(n), t !== null && ss(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function co(e, t, n) {
    Xa(e) && n.delete(t);
  }
  function ju() {
    ls = !1, Yn !== null && Xa(Yn) && (Yn = null), Zn !== null && Xa(Zn) && (Zn = null), Xn !== null && Xa(Xn) && (Xn = null), ua.forEach(co), pa.forEach(co);
  }
  function fa(e, t) {
    e.blockedOn === t && (e.blockedOn = null, ls || (ls = !0, u.unstable_scheduleCallback(u.unstable_NormalPriority, ju)));
  }
  function va(e) {
    function t(a) {
      return fa(a, e);
    }
    if (0 < Za.length) {
      fa(Za[0], e);
      for (var n = 1; n < Za.length; n++) {
        var r = Za[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Yn !== null && fa(Yn, e), Zn !== null && fa(Zn, e), Xn !== null && fa(Xn, e), ua.forEach(t), pa.forEach(t), n = 0; n < Jn.length; n++) r = Jn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Jn.length && (n = Jn[0], n.blockedOn === null); ) oo(n), n.blockedOn === null && Jn.shift();
  }
  var Ir = j.ReactCurrentBatchConfig, Ja = !0;
  function Tu(e, t, n, r) {
    var a = We, s = Ir.transition;
    Ir.transition = null;
    try {
      We = 1, os(e, t, n, r);
    } finally {
      We = a, Ir.transition = s;
    }
  }
  function Ru(e, t, n, r) {
    var a = We, s = Ir.transition;
    Ir.transition = null;
    try {
      We = 4, os(e, t, n, r);
    } finally {
      We = a, Ir.transition = s;
    }
  }
  function os(e, t, n, r) {
    if (Ja) {
      var a = cs(e, t, n, r);
      if (a === null) Cs(e, t, r, ei, n), lo(e, r);
      else if (Nu(a, e, t, n, r)) r.stopPropagation();
      else if (lo(e, r), t & 4 && -1 < Pu.indexOf(e)) {
        for (; a !== null; ) {
          var s = Ea(a);
          if (s !== null && ro(s), s = cs(e, t, n, r), s === null && Cs(e, t, r, ei, n), s === a) break;
          a = s;
        }
        a !== null && r.stopPropagation();
      } else Cs(e, t, r, null, n);
    }
  }
  var ei = null;
  function cs(e, t, n, r) {
    if (ei = null, e = Cn(r), e = br(e), e !== null) if (t = Ln(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = ia(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return ei = e, null;
  }
  function uo(e) {
    switch (e) {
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
        switch (oa()) {
          case Rr:
            return 1;
          case Jl:
            return 4;
          case Wa:
          case wu:
            return 16;
          case eo:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var er = null, ds = null, ti = null;
  function po() {
    if (ti) return ti;
    var e, t = ds, n = t.length, r, a = "value" in er ? er.value : er.textContent, s = a.length;
    for (e = 0; e < n && t[e] === a[e]; e++) ;
    var d = n - e;
    for (r = 1; r <= d && t[n - r] === a[s - r]; r++) ;
    return ti = a.slice(e, 1 < r ? 1 - r : void 0);
  }
  function ni(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ri() {
    return !0;
  }
  function mo() {
    return !1;
  }
  function Zt(e) {
    function t(n, r, a, s, d) {
      this._reactName = n, this._targetInst = a, this.type = r, this.nativeEvent = s, this.target = d, this.currentTarget = null;
      for (var _ in e) e.hasOwnProperty(_) && (n = e[_], this[_] = n ? n(s) : s[_]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? ri : mo, this.isPropagationStopped = mo, this;
    }
    return Y(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ri);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ri);
    }, persist: function() {
    }, isPersistent: ri }), t;
  }
  var Ar = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, us = Zt(Ar), ha = Y({}, Ar, { view: 0, detail: 0 }), Iu = Zt(ha), ps, ms, ga, ai = Y({}, ha, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: vs, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== ga && (ga && e.type === "mousemove" ? (ps = e.screenX - ga.screenX, ms = e.screenY - ga.screenY) : ms = ps = 0, ga = e), ps);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : ms;
  } }), fo = Zt(ai), Au = Y({}, ai, { dataTransfer: 0 }), Du = Zt(Au), Bu = Y({}, ha, { relatedTarget: 0 }), fs = Zt(Bu), Ou = Y({}, Ar, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Fu = Zt(Ou), qu = Y({}, Ar, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), zu = Zt(qu), Hu = Y({}, Ar, { data: 0 }), vo = Zt(Hu), Uu = {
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
  }, Vu = {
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
  }, Wu = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Gu(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Wu[e]) ? !!t[e] : !1;
  }
  function vs() {
    return Gu;
  }
  var Ku = Y({}, ha, { key: function(e) {
    if (e.key) {
      var t = Uu[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = ni(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Vu[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: vs, charCode: function(e) {
    return e.type === "keypress" ? ni(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? ni(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Qu = Zt(Ku), Yu = Y({}, ai, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), ho = Zt(Yu), Zu = Y({}, ha, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: vs }), Xu = Zt(Zu), Ju = Y({}, Ar, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), ep = Zt(Ju), tp = Y({}, ai, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), np = Zt(tp), rp = [9, 13, 27, 32], hs = $ && "CompositionEvent" in window, ya = null;
  $ && "documentMode" in document && (ya = document.documentMode);
  var ap = $ && "TextEvent" in window && !ya, go = $ && (!hs || ya && 8 < ya && 11 >= ya), yo = " ", bo = !1;
  function ko(e, t) {
    switch (e) {
      case "keyup":
        return rp.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function _o(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Dr = !1;
  function ip(e, t) {
    switch (e) {
      case "compositionend":
        return _o(t);
      case "keypress":
        return t.which !== 32 ? null : (bo = !0, yo);
      case "textInput":
        return e = t.data, e === yo && bo ? null : e;
      default:
        return null;
    }
  }
  function sp(e, t) {
    if (Dr) return e === "compositionend" || !hs && ko(e, t) ? (e = po(), ti = ds = er = null, Dr = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return go && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var lp = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function wo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!lp[e.type] : t === "textarea";
  }
  function xo(e, t, n, r) {
    ot(r), t = ci(t, "onChange"), 0 < t.length && (n = new us("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var ba = null, ka = null;
  function op(e) {
    qo(e, 0);
  }
  function ii(e) {
    var t = zr(e);
    if (se(t)) return e;
  }
  function cp(e, t) {
    if (e === "change") return t;
  }
  var $o = !1;
  if ($) {
    var gs;
    if ($) {
      var ys = "oninput" in document;
      if (!ys) {
        var So = document.createElement("div");
        So.setAttribute("oninput", "return;"), ys = typeof So.oninput == "function";
      }
      gs = ys;
    } else gs = !1;
    $o = gs && (!document.documentMode || 9 < document.documentMode);
  }
  function Co() {
    ba && (ba.detachEvent("onpropertychange", Eo), ka = ba = null);
  }
  function Eo(e) {
    if (e.propertyName === "value" && ii(ka)) {
      var t = [];
      xo(t, ka, e, Cn(e)), Qn(op, t);
    }
  }
  function dp(e, t, n) {
    e === "focusin" ? (Co(), ba = t, ka = n, ba.attachEvent("onpropertychange", Eo)) : e === "focusout" && Co();
  }
  function up(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return ii(ka);
  }
  function pp(e, t) {
    if (e === "click") return ii(t);
  }
  function mp(e, t) {
    if (e === "input" || e === "change") return ii(t);
  }
  function fp(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var bn = typeof Object.is == "function" ? Object.is : fp;
  function _a(e, t) {
    if (bn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var a = n[r];
      if (!g.call(t, a) || !bn(e[a], t[a])) return !1;
    }
    return !0;
  }
  function Mo(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Lo(e, t) {
    var n = Mo(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Mo(n);
    }
  }
  function Po(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Po(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function No() {
    for (var e = window, t = fe(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = fe(e.document);
    }
    return t;
  }
  function bs(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function vp(e) {
    var t = No(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Po(n.ownerDocument.documentElement, n)) {
      if (r !== null && bs(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var a = n.textContent.length, s = Math.min(r.start, a);
          r = r.end === void 0 ? s : Math.min(r.end, a), !e.extend && s > r && (a = r, r = s, s = a), a = Lo(n, s);
          var d = Lo(
            n,
            r
          );
          a && d && (e.rangeCount !== 1 || e.anchorNode !== a.node || e.anchorOffset !== a.offset || e.focusNode !== d.node || e.focusOffset !== d.offset) && (t = t.createRange(), t.setStart(a.node, a.offset), e.removeAllRanges(), s > r ? (e.addRange(t), e.extend(d.node, d.offset)) : (t.setEnd(d.node, d.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var hp = $ && "documentMode" in document && 11 >= document.documentMode, Br = null, ks = null, wa = null, _s = !1;
  function jo(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    _s || Br == null || Br !== fe(r) || (r = Br, "selectionStart" in r && bs(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), wa && _a(wa, r) || (wa = r, r = ci(ks, "onSelect"), 0 < r.length && (t = new us("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Br)));
  }
  function si(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Or = { animationend: si("Animation", "AnimationEnd"), animationiteration: si("Animation", "AnimationIteration"), animationstart: si("Animation", "AnimationStart"), transitionend: si("Transition", "TransitionEnd") }, ws = {}, To = {};
  $ && (To = document.createElement("div").style, "AnimationEvent" in window || (delete Or.animationend.animation, delete Or.animationiteration.animation, delete Or.animationstart.animation), "TransitionEvent" in window || delete Or.transitionend.transition);
  function li(e) {
    if (ws[e]) return ws[e];
    if (!Or[e]) return e;
    var t = Or[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in To) return ws[e] = t[n];
    return e;
  }
  var Ro = li("animationend"), Io = li("animationiteration"), Ao = li("animationstart"), Do = li("transitionend"), Bo = /* @__PURE__ */ new Map(), Oo = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function tr(e, t) {
    Bo.set(e, t), o(t, [e]);
  }
  for (var xs = 0; xs < Oo.length; xs++) {
    var $s = Oo[xs], gp = $s.toLowerCase(), yp = $s[0].toUpperCase() + $s.slice(1);
    tr(gp, "on" + yp);
  }
  tr(Ro, "onAnimationEnd"), tr(Io, "onAnimationIteration"), tr(Ao, "onAnimationStart"), tr("dblclick", "onDoubleClick"), tr("focusin", "onFocus"), tr("focusout", "onBlur"), tr(Do, "onTransitionEnd"), h("onMouseEnter", ["mouseout", "mouseover"]), h("onMouseLeave", ["mouseout", "mouseover"]), h("onPointerEnter", ["pointerout", "pointerover"]), h("onPointerLeave", ["pointerout", "pointerover"]), o("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), o("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), o("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), o("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), o("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), o("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var xa = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), bp = new Set("cancel close invalid load scroll toggle".split(" ").concat(xa));
  function Fo(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, An(r, t, void 0, e), e.currentTarget = null;
  }
  function qo(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], a = r.event;
      r = r.listeners;
      e: {
        var s = void 0;
        if (t) for (var d = r.length - 1; 0 <= d; d--) {
          var _ = r[d], E = _.instance, H = _.currentTarget;
          if (_ = _.listener, E !== s && a.isPropagationStopped()) break e;
          Fo(a, _, H), s = E;
        }
        else for (d = 0; d < r.length; d++) {
          if (_ = r[d], E = _.instance, H = _.currentTarget, _ = _.listener, E !== s && a.isPropagationStopped()) break e;
          Fo(a, _, H), s = E;
        }
      }
    }
    if (Qe) throw e = ln, Qe = !1, ln = null, e;
  }
  function et(e, t) {
    var n = t[js];
    n === void 0 && (n = t[js] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (zo(t, e, 2, !1), n.add(r));
  }
  function Ss(e, t, n) {
    var r = 0;
    t && (r |= 4), zo(n, e, r, t);
  }
  var oi = "_reactListening" + Math.random().toString(36).slice(2);
  function $a(e) {
    if (!e[oi]) {
      e[oi] = !0, f.forEach(function(n) {
        n !== "selectionchange" && (bp.has(n) || Ss(n, !1, e), Ss(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[oi] || (t[oi] = !0, Ss("selectionchange", !1, t));
    }
  }
  function zo(e, t, n, r) {
    switch (uo(t)) {
      case 1:
        var a = Tu;
        break;
      case 4:
        a = Ru;
        break;
      default:
        a = os;
    }
    n = a.bind(null, t, n, e), a = void 0, !Ge || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (a = !0), r ? a !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: a }) : e.addEventListener(t, n, !0) : a !== void 0 ? e.addEventListener(t, n, { passive: a }) : e.addEventListener(t, n, !1);
  }
  function Cs(e, t, n, r, a) {
    var s = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var d = r.tag;
      if (d === 3 || d === 4) {
        var _ = r.stateNode.containerInfo;
        if (_ === a || _.nodeType === 8 && _.parentNode === a) break;
        if (d === 4) for (d = r.return; d !== null; ) {
          var E = d.tag;
          if ((E === 3 || E === 4) && (E = d.stateNode.containerInfo, E === a || E.nodeType === 8 && E.parentNode === a)) return;
          d = d.return;
        }
        for (; _ !== null; ) {
          if (d = br(_), d === null) return;
          if (E = d.tag, E === 5 || E === 6) {
            r = s = d;
            continue e;
          }
          _ = _.parentNode;
        }
      }
      r = r.return;
    }
    Qn(function() {
      var H = s, X = Cn(n), te = [];
      e: {
        var Z = Bo.get(e);
        if (Z !== void 0) {
          var ve = us, ke = e;
          switch (e) {
            case "keypress":
              if (ni(n) === 0) break e;
            case "keydown":
            case "keyup":
              ve = Qu;
              break;
            case "focusin":
              ke = "focus", ve = fs;
              break;
            case "focusout":
              ke = "blur", ve = fs;
              break;
            case "beforeblur":
            case "afterblur":
              ve = fs;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              ve = fo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ve = Du;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ve = Xu;
              break;
            case Ro:
            case Io:
            case Ao:
              ve = Fu;
              break;
            case Do:
              ve = ep;
              break;
            case "scroll":
              ve = Iu;
              break;
            case "wheel":
              ve = np;
              break;
            case "copy":
            case "cut":
            case "paste":
              ve = zu;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ve = ho;
          }
          var we = (t & 4) !== 0, mt = !we && e === "scroll", B = we ? Z !== null ? Z + "Capture" : null : Z;
          we = [];
          for (var P = H, O; P !== null; ) {
            O = P;
            var re = O.stateNode;
            if (O.tag === 5 && re !== null && (O = re, B !== null && (re = sn(P, B), re != null && we.push(Sa(P, re, O)))), mt) break;
            P = P.return;
          }
          0 < we.length && (Z = new ve(Z, ke, null, n, X), te.push({ event: Z, listeners: we }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (Z = e === "mouseover" || e === "pointerover", ve = e === "mouseout" || e === "pointerout", Z && n !== Ze && (ke = n.relatedTarget || n.fromElement) && (br(ke) || ke[Dn])) break e;
          if ((ve || Z) && (Z = X.window === X ? X : (Z = X.ownerDocument) ? Z.defaultView || Z.parentWindow : window, ve ? (ke = n.relatedTarget || n.toElement, ve = H, ke = ke ? br(ke) : null, ke !== null && (mt = Ln(ke), ke !== mt || ke.tag !== 5 && ke.tag !== 6) && (ke = null)) : (ve = null, ke = H), ve !== ke)) {
            if (we = fo, re = "onMouseLeave", B = "onMouseEnter", P = "mouse", (e === "pointerout" || e === "pointerover") && (we = ho, re = "onPointerLeave", B = "onPointerEnter", P = "pointer"), mt = ve == null ? Z : zr(ve), O = ke == null ? Z : zr(ke), Z = new we(re, P + "leave", ve, n, X), Z.target = mt, Z.relatedTarget = O, re = null, br(X) === H && (we = new we(B, P + "enter", ke, n, X), we.target = O, we.relatedTarget = mt, re = we), mt = re, ve && ke) t: {
              for (we = ve, B = ke, P = 0, O = we; O; O = Fr(O)) P++;
              for (O = 0, re = B; re; re = Fr(re)) O++;
              for (; 0 < P - O; ) we = Fr(we), P--;
              for (; 0 < O - P; ) B = Fr(B), O--;
              for (; P--; ) {
                if (we === B || B !== null && we === B.alternate) break t;
                we = Fr(we), B = Fr(B);
              }
              we = null;
            }
            else we = null;
            ve !== null && Ho(te, Z, ve, we, !1), ke !== null && mt !== null && Ho(te, mt, ke, we, !0);
          }
        }
        e: {
          if (Z = H ? zr(H) : window, ve = Z.nodeName && Z.nodeName.toLowerCase(), ve === "select" || ve === "input" && Z.type === "file") var xe = cp;
          else if (wo(Z)) if ($o) xe = mp;
          else {
            xe = up;
            var Me = dp;
          }
          else (ve = Z.nodeName) && ve.toLowerCase() === "input" && (Z.type === "checkbox" || Z.type === "radio") && (xe = pp);
          if (xe && (xe = xe(e, H))) {
            xo(te, xe, n, X);
            break e;
          }
          Me && Me(e, Z, H), e === "focusout" && (Me = Z._wrapperState) && Me.controlled && Z.type === "number" && Re(Z, "number", Z.value);
        }
        switch (Me = H ? zr(H) : window, e) {
          case "focusin":
            (wo(Me) || Me.contentEditable === "true") && (Br = Me, ks = H, wa = null);
            break;
          case "focusout":
            wa = ks = Br = null;
            break;
          case "mousedown":
            _s = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            _s = !1, jo(te, n, X);
            break;
          case "selectionchange":
            if (hp) break;
          case "keydown":
          case "keyup":
            jo(te, n, X);
        }
        var Le;
        if (hs) e: {
          switch (e) {
            case "compositionstart":
              var Ne = "onCompositionStart";
              break e;
            case "compositionend":
              Ne = "onCompositionEnd";
              break e;
            case "compositionupdate":
              Ne = "onCompositionUpdate";
              break e;
          }
          Ne = void 0;
        }
        else Dr ? ko(e, n) && (Ne = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ne = "onCompositionStart");
        Ne && (go && n.locale !== "ko" && (Dr || Ne !== "onCompositionStart" ? Ne === "onCompositionEnd" && Dr && (Le = po()) : (er = X, ds = "value" in er ? er.value : er.textContent, Dr = !0)), Me = ci(H, Ne), 0 < Me.length && (Ne = new vo(Ne, e, null, n, X), te.push({ event: Ne, listeners: Me }), Le ? Ne.data = Le : (Le = _o(n), Le !== null && (Ne.data = Le)))), (Le = ap ? ip(e, n) : sp(e, n)) && (H = ci(H, "onBeforeInput"), 0 < H.length && (X = new vo("onBeforeInput", "beforeinput", null, n, X), te.push({ event: X, listeners: H }), X.data = Le));
      }
      qo(te, t);
    });
  }
  function Sa(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function ci(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var a = e, s = a.stateNode;
      a.tag === 5 && s !== null && (a = s, s = sn(e, n), s != null && r.unshift(Sa(e, s, a)), s = sn(e, t), s != null && r.push(Sa(e, s, a))), e = e.return;
    }
    return r;
  }
  function Fr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Ho(e, t, n, r, a) {
    for (var s = t._reactName, d = []; n !== null && n !== r; ) {
      var _ = n, E = _.alternate, H = _.stateNode;
      if (E !== null && E === r) break;
      _.tag === 5 && H !== null && (_ = H, a ? (E = sn(n, s), E != null && d.unshift(Sa(n, E, _))) : a || (E = sn(n, s), E != null && d.push(Sa(n, E, _)))), n = n.return;
    }
    d.length !== 0 && e.push({ event: t, listeners: d });
  }
  var kp = /\r\n?/g, _p = /\u0000|\uFFFD/g;
  function Uo(e) {
    return (typeof e == "string" ? e : "" + e).replace(kp, `
`).replace(_p, "");
  }
  function di(e, t, n) {
    if (t = Uo(t), Uo(e) !== t && n) throw Error(l(425));
  }
  function ui() {
  }
  var Es = null, Ms = null;
  function Ls(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Ps = typeof setTimeout == "function" ? setTimeout : void 0, wp = typeof clearTimeout == "function" ? clearTimeout : void 0, Vo = typeof Promise == "function" ? Promise : void 0, xp = typeof queueMicrotask == "function" ? queueMicrotask : typeof Vo < "u" ? function(e) {
    return Vo.resolve(null).then(e).catch($p);
  } : Ps;
  function $p(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Ns(e, t) {
    var n = t, r = 0;
    do {
      var a = n.nextSibling;
      if (e.removeChild(n), a && a.nodeType === 8) if (n = a.data, n === "/$") {
        if (r === 0) {
          e.removeChild(a), va(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = a;
    } while (n);
    va(t);
  }
  function nr(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function Wo(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var qr = Math.random().toString(36).slice(2), Nn = "__reactFiber$" + qr, Ca = "__reactProps$" + qr, Dn = "__reactContainer$" + qr, js = "__reactEvents$" + qr, Sp = "__reactListeners$" + qr, Cp = "__reactHandles$" + qr;
  function br(e) {
    var t = e[Nn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Dn] || n[Nn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Wo(e); e !== null; ) {
          if (n = e[Nn]) return n;
          e = Wo(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Ea(e) {
    return e = e[Nn] || e[Dn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function zr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(l(33));
  }
  function pi(e) {
    return e[Ca] || null;
  }
  var Ts = [], Hr = -1;
  function rr(e) {
    return { current: e };
  }
  function tt(e) {
    0 > Hr || (e.current = Ts[Hr], Ts[Hr] = null, Hr--);
  }
  function Xe(e, t) {
    Hr++, Ts[Hr] = e.current, e.current = t;
  }
  var ar = {}, Tt = rr(ar), qt = rr(!1), kr = ar;
  function Ur(e, t) {
    var n = e.type.contextTypes;
    if (!n) return ar;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var a = {}, s;
    for (s in n) a[s] = t[s];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = a), a;
  }
  function zt(e) {
    return e = e.childContextTypes, e != null;
  }
  function mi() {
    tt(qt), tt(Tt);
  }
  function Go(e, t, n) {
    if (Tt.current !== ar) throw Error(l(168));
    Xe(Tt, t), Xe(qt, n);
  }
  function Ko(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var a in r) if (!(a in t)) throw Error(l(108, z(e) || "Unknown", a));
    return Y({}, n, r);
  }
  function fi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || ar, kr = Tt.current, Xe(Tt, e), Xe(qt, qt.current), !0;
  }
  function Qo(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(l(169));
    n ? (e = Ko(e, t, kr), r.__reactInternalMemoizedMergedChildContext = e, tt(qt), tt(Tt), Xe(Tt, e)) : tt(qt), Xe(qt, n);
  }
  var Bn = null, vi = !1, Rs = !1;
  function Yo(e) {
    Bn === null ? Bn = [e] : Bn.push(e);
  }
  function Ep(e) {
    vi = !0, Yo(e);
  }
  function ir() {
    if (!Rs && Bn !== null) {
      Rs = !0;
      var e = 0, t = We;
      try {
        var n = Bn;
        for (We = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        Bn = null, vi = !1;
      } catch (a) {
        throw Bn !== null && (Bn = Bn.slice(e + 1)), Tr(Rr, ir), a;
      } finally {
        We = t, Rs = !1;
      }
    }
    return null;
  }
  var Vr = [], Wr = 0, hi = null, gi = 0, on = [], cn = 0, _r = null, On = 1, Fn = "";
  function wr(e, t) {
    Vr[Wr++] = gi, Vr[Wr++] = hi, hi = e, gi = t;
  }
  function Zo(e, t, n) {
    on[cn++] = On, on[cn++] = Fn, on[cn++] = _r, _r = e;
    var r = On;
    e = Fn;
    var a = 32 - yn(r) - 1;
    r &= ~(1 << a), n += 1;
    var s = 32 - yn(t) + a;
    if (30 < s) {
      var d = a - a % 5;
      s = (r & (1 << d) - 1).toString(32), r >>= d, a -= d, On = 1 << 32 - yn(t) + a | n << a | r, Fn = s + e;
    } else On = 1 << s | n << a | r, Fn = e;
  }
  function Is(e) {
    e.return !== null && (wr(e, 1), Zo(e, 1, 0));
  }
  function As(e) {
    for (; e === hi; ) hi = Vr[--Wr], Vr[Wr] = null, gi = Vr[--Wr], Vr[Wr] = null;
    for (; e === _r; ) _r = on[--cn], on[cn] = null, Fn = on[--cn], on[cn] = null, On = on[--cn], on[cn] = null;
  }
  var Xt = null, Jt = null, rt = !1, kn = null;
  function Xo(e, t) {
    var n = mn(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Jo(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Xt = e, Jt = nr(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Xt = e, Jt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = _r !== null ? { id: On, overflow: Fn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = mn(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Xt = e, Jt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Ds(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Bs(e) {
    if (rt) {
      var t = Jt;
      if (t) {
        var n = t;
        if (!Jo(e, t)) {
          if (Ds(e)) throw Error(l(418));
          t = nr(n.nextSibling);
          var r = Xt;
          t && Jo(e, t) ? Xo(r, n) : (e.flags = e.flags & -4097 | 2, rt = !1, Xt = e);
        }
      } else {
        if (Ds(e)) throw Error(l(418));
        e.flags = e.flags & -4097 | 2, rt = !1, Xt = e;
      }
    }
  }
  function ec(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Xt = e;
  }
  function yi(e) {
    if (e !== Xt) return !1;
    if (!rt) return ec(e), rt = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ls(e.type, e.memoizedProps)), t && (t = Jt)) {
      if (Ds(e)) throw tc(), Error(l(418));
      for (; t; ) Xo(e, t), t = nr(t.nextSibling);
    }
    if (ec(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Jt = nr(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Jt = null;
      }
    } else Jt = Xt ? nr(e.stateNode.nextSibling) : null;
    return !0;
  }
  function tc() {
    for (var e = Jt; e; ) e = nr(e.nextSibling);
  }
  function Gr() {
    Jt = Xt = null, rt = !1;
  }
  function Os(e) {
    kn === null ? kn = [e] : kn.push(e);
  }
  var Mp = j.ReactCurrentBatchConfig;
  function Ma(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(l(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(l(147, e));
        var a = r, s = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === s ? t.ref : (t = function(d) {
          var _ = a.refs;
          d === null ? delete _[s] : _[s] = d;
        }, t._stringRef = s, t);
      }
      if (typeof e != "string") throw Error(l(284));
      if (!n._owner) throw Error(l(290, e));
    }
    return e;
  }
  function bi(e, t) {
    throw e = Object.prototype.toString.call(t), Error(l(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function nc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function rc(e) {
    function t(B, P) {
      if (e) {
        var O = B.deletions;
        O === null ? (B.deletions = [P], B.flags |= 16) : O.push(P);
      }
    }
    function n(B, P) {
      if (!e) return null;
      for (; P !== null; ) t(B, P), P = P.sibling;
      return null;
    }
    function r(B, P) {
      for (B = /* @__PURE__ */ new Map(); P !== null; ) P.key !== null ? B.set(P.key, P) : B.set(P.index, P), P = P.sibling;
      return B;
    }
    function a(B, P) {
      return B = mr(B, P), B.index = 0, B.sibling = null, B;
    }
    function s(B, P, O) {
      return B.index = O, e ? (O = B.alternate, O !== null ? (O = O.index, O < P ? (B.flags |= 2, P) : O) : (B.flags |= 2, P)) : (B.flags |= 1048576, P);
    }
    function d(B) {
      return e && B.alternate === null && (B.flags |= 2), B;
    }
    function _(B, P, O, re) {
      return P === null || P.tag !== 6 ? (P = Pl(O, B.mode, re), P.return = B, P) : (P = a(P, O), P.return = B, P);
    }
    function E(B, P, O, re) {
      var xe = O.type;
      return xe === D ? X(B, P, O.props.children, re, O.key) : P !== null && (P.elementType === xe || typeof xe == "object" && xe !== null && xe.$$typeof === be && nc(xe) === P.type) ? (re = a(P, O.props), re.ref = Ma(B, P, O), re.return = B, re) : (re = Hi(O.type, O.key, O.props, null, B.mode, re), re.ref = Ma(B, P, O), re.return = B, re);
    }
    function H(B, P, O, re) {
      return P === null || P.tag !== 4 || P.stateNode.containerInfo !== O.containerInfo || P.stateNode.implementation !== O.implementation ? (P = Nl(O, B.mode, re), P.return = B, P) : (P = a(P, O.children || []), P.return = B, P);
    }
    function X(B, P, O, re, xe) {
      return P === null || P.tag !== 7 ? (P = Pr(O, B.mode, re, xe), P.return = B, P) : (P = a(P, O), P.return = B, P);
    }
    function te(B, P, O) {
      if (typeof P == "string" && P !== "" || typeof P == "number") return P = Pl("" + P, B.mode, O), P.return = B, P;
      if (typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case R:
            return O = Hi(P.type, P.key, P.props, null, B.mode, O), O.ref = Ma(B, null, P), O.return = B, O;
          case S:
            return P = Nl(P, B.mode, O), P.return = B, P;
          case be:
            var re = P._init;
            return te(B, re(P._payload), O);
        }
        if (Pe(P) || ie(P)) return P = Pr(P, B.mode, O, null), P.return = B, P;
        bi(B, P);
      }
      return null;
    }
    function Z(B, P, O, re) {
      var xe = P !== null ? P.key : null;
      if (typeof O == "string" && O !== "" || typeof O == "number") return xe !== null ? null : _(B, P, "" + O, re);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case R:
            return O.key === xe ? E(B, P, O, re) : null;
          case S:
            return O.key === xe ? H(B, P, O, re) : null;
          case be:
            return xe = O._init, Z(
              B,
              P,
              xe(O._payload),
              re
            );
        }
        if (Pe(O) || ie(O)) return xe !== null ? null : X(B, P, O, re, null);
        bi(B, O);
      }
      return null;
    }
    function ve(B, P, O, re, xe) {
      if (typeof re == "string" && re !== "" || typeof re == "number") return B = B.get(O) || null, _(P, B, "" + re, xe);
      if (typeof re == "object" && re !== null) {
        switch (re.$$typeof) {
          case R:
            return B = B.get(re.key === null ? O : re.key) || null, E(P, B, re, xe);
          case S:
            return B = B.get(re.key === null ? O : re.key) || null, H(P, B, re, xe);
          case be:
            var Me = re._init;
            return ve(B, P, O, Me(re._payload), xe);
        }
        if (Pe(re) || ie(re)) return B = B.get(O) || null, X(P, B, re, xe, null);
        bi(P, re);
      }
      return null;
    }
    function ke(B, P, O, re) {
      for (var xe = null, Me = null, Le = P, Ne = P = 0, xt = null; Le !== null && Ne < O.length; Ne++) {
        Le.index > Ne ? (xt = Le, Le = null) : xt = Le.sibling;
        var qe = Z(B, Le, O[Ne], re);
        if (qe === null) {
          Le === null && (Le = xt);
          break;
        }
        e && Le && qe.alternate === null && t(B, Le), P = s(qe, P, Ne), Me === null ? xe = qe : Me.sibling = qe, Me = qe, Le = xt;
      }
      if (Ne === O.length) return n(B, Le), rt && wr(B, Ne), xe;
      if (Le === null) {
        for (; Ne < O.length; Ne++) Le = te(B, O[Ne], re), Le !== null && (P = s(Le, P, Ne), Me === null ? xe = Le : Me.sibling = Le, Me = Le);
        return rt && wr(B, Ne), xe;
      }
      for (Le = r(B, Le); Ne < O.length; Ne++) xt = ve(Le, B, Ne, O[Ne], re), xt !== null && (e && xt.alternate !== null && Le.delete(xt.key === null ? Ne : xt.key), P = s(xt, P, Ne), Me === null ? xe = xt : Me.sibling = xt, Me = xt);
      return e && Le.forEach(function(fr) {
        return t(B, fr);
      }), rt && wr(B, Ne), xe;
    }
    function we(B, P, O, re) {
      var xe = ie(O);
      if (typeof xe != "function") throw Error(l(150));
      if (O = xe.call(O), O == null) throw Error(l(151));
      for (var Me = xe = null, Le = P, Ne = P = 0, xt = null, qe = O.next(); Le !== null && !qe.done; Ne++, qe = O.next()) {
        Le.index > Ne ? (xt = Le, Le = null) : xt = Le.sibling;
        var fr = Z(B, Le, qe.value, re);
        if (fr === null) {
          Le === null && (Le = xt);
          break;
        }
        e && Le && fr.alternate === null && t(B, Le), P = s(fr, P, Ne), Me === null ? xe = fr : Me.sibling = fr, Me = fr, Le = xt;
      }
      if (qe.done) return n(
        B,
        Le
      ), rt && wr(B, Ne), xe;
      if (Le === null) {
        for (; !qe.done; Ne++, qe = O.next()) qe = te(B, qe.value, re), qe !== null && (P = s(qe, P, Ne), Me === null ? xe = qe : Me.sibling = qe, Me = qe);
        return rt && wr(B, Ne), xe;
      }
      for (Le = r(B, Le); !qe.done; Ne++, qe = O.next()) qe = ve(Le, B, Ne, qe.value, re), qe !== null && (e && qe.alternate !== null && Le.delete(qe.key === null ? Ne : qe.key), P = s(qe, P, Ne), Me === null ? xe = qe : Me.sibling = qe, Me = qe);
      return e && Le.forEach(function(lm) {
        return t(B, lm);
      }), rt && wr(B, Ne), xe;
    }
    function mt(B, P, O, re) {
      if (typeof O == "object" && O !== null && O.type === D && O.key === null && (O = O.props.children), typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case R:
            e: {
              for (var xe = O.key, Me = P; Me !== null; ) {
                if (Me.key === xe) {
                  if (xe = O.type, xe === D) {
                    if (Me.tag === 7) {
                      n(B, Me.sibling), P = a(Me, O.props.children), P.return = B, B = P;
                      break e;
                    }
                  } else if (Me.elementType === xe || typeof xe == "object" && xe !== null && xe.$$typeof === be && nc(xe) === Me.type) {
                    n(B, Me.sibling), P = a(Me, O.props), P.ref = Ma(B, Me, O), P.return = B, B = P;
                    break e;
                  }
                  n(B, Me);
                  break;
                } else t(B, Me);
                Me = Me.sibling;
              }
              O.type === D ? (P = Pr(O.props.children, B.mode, re, O.key), P.return = B, B = P) : (re = Hi(O.type, O.key, O.props, null, B.mode, re), re.ref = Ma(B, P, O), re.return = B, B = re);
            }
            return d(B);
          case S:
            e: {
              for (Me = O.key; P !== null; ) {
                if (P.key === Me) if (P.tag === 4 && P.stateNode.containerInfo === O.containerInfo && P.stateNode.implementation === O.implementation) {
                  n(B, P.sibling), P = a(P, O.children || []), P.return = B, B = P;
                  break e;
                } else {
                  n(B, P);
                  break;
                }
                else t(B, P);
                P = P.sibling;
              }
              P = Nl(O, B.mode, re), P.return = B, B = P;
            }
            return d(B);
          case be:
            return Me = O._init, mt(B, P, Me(O._payload), re);
        }
        if (Pe(O)) return ke(B, P, O, re);
        if (ie(O)) return we(B, P, O, re);
        bi(B, O);
      }
      return typeof O == "string" && O !== "" || typeof O == "number" ? (O = "" + O, P !== null && P.tag === 6 ? (n(B, P.sibling), P = a(P, O), P.return = B, B = P) : (n(B, P), P = Pl(O, B.mode, re), P.return = B, B = P), d(B)) : n(B, P);
    }
    return mt;
  }
  var Kr = rc(!0), ac = rc(!1), ki = rr(null), _i = null, Qr = null, Fs = null;
  function qs() {
    Fs = Qr = _i = null;
  }
  function zs(e) {
    var t = ki.current;
    tt(ki), e._currentValue = t;
  }
  function Hs(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Yr(e, t) {
    _i = e, Fs = Qr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Ht = !0), e.firstContext = null);
  }
  function dn(e) {
    var t = e._currentValue;
    if (Fs !== e) if (e = { context: e, memoizedValue: t, next: null }, Qr === null) {
      if (_i === null) throw Error(l(308));
      Qr = e, _i.dependencies = { lanes: 0, firstContext: e };
    } else Qr = Qr.next = e;
    return t;
  }
  var xr = null;
  function Us(e) {
    xr === null ? xr = [e] : xr.push(e);
  }
  function ic(e, t, n, r) {
    var a = t.interleaved;
    return a === null ? (n.next = n, Us(t)) : (n.next = a.next, a.next = n), t.interleaved = n, qn(e, r);
  }
  function qn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var sr = !1;
  function Vs(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function sc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function zn(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function lr(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (Be & 2) !== 0) {
      var a = r.pending;
      return a === null ? t.next = t : (t.next = a.next, a.next = t), r.pending = t, qn(e, n);
    }
    return a = r.interleaved, a === null ? (t.next = t, Us(r)) : (t.next = a.next, a.next = t), r.interleaved = t, qn(e, n);
  }
  function wi(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, is(e, n);
    }
  }
  function lc(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var a = null, s = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var d = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          s === null ? a = s = d : s = s.next = d, n = n.next;
        } while (n !== null);
        s === null ? a = s = t : s = s.next = t;
      } else a = s = t;
      n = { baseState: r.baseState, firstBaseUpdate: a, lastBaseUpdate: s, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function xi(e, t, n, r) {
    var a = e.updateQueue;
    sr = !1;
    var s = a.firstBaseUpdate, d = a.lastBaseUpdate, _ = a.shared.pending;
    if (_ !== null) {
      a.shared.pending = null;
      var E = _, H = E.next;
      E.next = null, d === null ? s = H : d.next = H, d = E;
      var X = e.alternate;
      X !== null && (X = X.updateQueue, _ = X.lastBaseUpdate, _ !== d && (_ === null ? X.firstBaseUpdate = H : _.next = H, X.lastBaseUpdate = E));
    }
    if (s !== null) {
      var te = a.baseState;
      d = 0, X = H = E = null, _ = s;
      do {
        var Z = _.lane, ve = _.eventTime;
        if ((r & Z) === Z) {
          X !== null && (X = X.next = {
            eventTime: ve,
            lane: 0,
            tag: _.tag,
            payload: _.payload,
            callback: _.callback,
            next: null
          });
          e: {
            var ke = e, we = _;
            switch (Z = t, ve = n, we.tag) {
              case 1:
                if (ke = we.payload, typeof ke == "function") {
                  te = ke.call(ve, te, Z);
                  break e;
                }
                te = ke;
                break e;
              case 3:
                ke.flags = ke.flags & -65537 | 128;
              case 0:
                if (ke = we.payload, Z = typeof ke == "function" ? ke.call(ve, te, Z) : ke, Z == null) break e;
                te = Y({}, te, Z);
                break e;
              case 2:
                sr = !0;
            }
          }
          _.callback !== null && _.lane !== 0 && (e.flags |= 64, Z = a.effects, Z === null ? a.effects = [_] : Z.push(_));
        } else ve = { eventTime: ve, lane: Z, tag: _.tag, payload: _.payload, callback: _.callback, next: null }, X === null ? (H = X = ve, E = te) : X = X.next = ve, d |= Z;
        if (_ = _.next, _ === null) {
          if (_ = a.shared.pending, _ === null) break;
          Z = _, _ = Z.next, Z.next = null, a.lastBaseUpdate = Z, a.shared.pending = null;
        }
      } while (!0);
      if (X === null && (E = te), a.baseState = E, a.firstBaseUpdate = H, a.lastBaseUpdate = X, t = a.shared.interleaved, t !== null) {
        a = t;
        do
          d |= a.lane, a = a.next;
        while (a !== t);
      } else s === null && (a.shared.lanes = 0);
      Cr |= d, e.lanes = d, e.memoizedState = te;
    }
  }
  function oc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], a = r.callback;
      if (a !== null) {
        if (r.callback = null, r = n, typeof a != "function") throw Error(l(191, a));
        a.call(r);
      }
    }
  }
  var La = {}, jn = rr(La), Pa = rr(La), Na = rr(La);
  function $r(e) {
    if (e === La) throw Error(l(174));
    return e;
  }
  function Ws(e, t) {
    switch (Xe(Na, t), Xe(Pa, e), Xe(jn, La), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : nt(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = nt(t, e);
    }
    tt(jn), Xe(jn, t);
  }
  function Zr() {
    tt(jn), tt(Pa), tt(Na);
  }
  function cc(e) {
    $r(Na.current);
    var t = $r(jn.current), n = nt(t, e.type);
    t !== n && (Xe(Pa, e), Xe(jn, n));
  }
  function Gs(e) {
    Pa.current === e && (tt(jn), tt(Pa));
  }
  var it = rr(0);
  function $i(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Ks = [];
  function Qs() {
    for (var e = 0; e < Ks.length; e++) Ks[e]._workInProgressVersionPrimary = null;
    Ks.length = 0;
  }
  var Si = j.ReactCurrentDispatcher, Ys = j.ReactCurrentBatchConfig, Sr = 0, st = null, bt = null, _t = null, Ci = !1, ja = !1, Ta = 0, Lp = 0;
  function Rt() {
    throw Error(l(321));
  }
  function Zs(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!bn(e[n], t[n])) return !1;
    return !0;
  }
  function Xs(e, t, n, r, a, s) {
    if (Sr = s, st = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Si.current = e === null || e.memoizedState === null ? Tp : Rp, e = n(r, a), ja) {
      s = 0;
      do {
        if (ja = !1, Ta = 0, 25 <= s) throw Error(l(301));
        s += 1, _t = bt = null, t.updateQueue = null, Si.current = Ip, e = n(r, a);
      } while (ja);
    }
    if (Si.current = Li, t = bt !== null && bt.next !== null, Sr = 0, _t = bt = st = null, Ci = !1, t) throw Error(l(300));
    return e;
  }
  function Js() {
    var e = Ta !== 0;
    return Ta = 0, e;
  }
  function Tn() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return _t === null ? st.memoizedState = _t = e : _t = _t.next = e, _t;
  }
  function un() {
    if (bt === null) {
      var e = st.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = bt.next;
    var t = _t === null ? st.memoizedState : _t.next;
    if (t !== null) _t = t, bt = e;
    else {
      if (e === null) throw Error(l(310));
      bt = e, e = { memoizedState: bt.memoizedState, baseState: bt.baseState, baseQueue: bt.baseQueue, queue: bt.queue, next: null }, _t === null ? st.memoizedState = _t = e : _t = _t.next = e;
    }
    return _t;
  }
  function Ra(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function el(e) {
    var t = un(), n = t.queue;
    if (n === null) throw Error(l(311));
    n.lastRenderedReducer = e;
    var r = bt, a = r.baseQueue, s = n.pending;
    if (s !== null) {
      if (a !== null) {
        var d = a.next;
        a.next = s.next, s.next = d;
      }
      r.baseQueue = a = s, n.pending = null;
    }
    if (a !== null) {
      s = a.next, r = r.baseState;
      var _ = d = null, E = null, H = s;
      do {
        var X = H.lane;
        if ((Sr & X) === X) E !== null && (E = E.next = { lane: 0, action: H.action, hasEagerState: H.hasEagerState, eagerState: H.eagerState, next: null }), r = H.hasEagerState ? H.eagerState : e(r, H.action);
        else {
          var te = {
            lane: X,
            action: H.action,
            hasEagerState: H.hasEagerState,
            eagerState: H.eagerState,
            next: null
          };
          E === null ? (_ = E = te, d = r) : E = E.next = te, st.lanes |= X, Cr |= X;
        }
        H = H.next;
      } while (H !== null && H !== s);
      E === null ? d = r : E.next = _, bn(r, t.memoizedState) || (Ht = !0), t.memoizedState = r, t.baseState = d, t.baseQueue = E, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      a = e;
      do
        s = a.lane, st.lanes |= s, Cr |= s, a = a.next;
      while (a !== e);
    } else a === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function tl(e) {
    var t = un(), n = t.queue;
    if (n === null) throw Error(l(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, a = n.pending, s = t.memoizedState;
    if (a !== null) {
      n.pending = null;
      var d = a = a.next;
      do
        s = e(s, d.action), d = d.next;
      while (d !== a);
      bn(s, t.memoizedState) || (Ht = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), n.lastRenderedState = s;
    }
    return [s, r];
  }
  function dc() {
  }
  function uc(e, t) {
    var n = st, r = un(), a = t(), s = !bn(r.memoizedState, a);
    if (s && (r.memoizedState = a, Ht = !0), r = r.queue, nl(fc.bind(null, n, r, e), [e]), r.getSnapshot !== t || s || _t !== null && _t.memoizedState.tag & 1) {
      if (n.flags |= 2048, Ia(9, mc.bind(null, n, r, a, t), void 0, null), wt === null) throw Error(l(349));
      (Sr & 30) !== 0 || pc(n, t, a);
    }
    return a;
  }
  function pc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = st.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, st.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function mc(e, t, n, r) {
    t.value = n, t.getSnapshot = r, vc(t) && hc(e);
  }
  function fc(e, t, n) {
    return n(function() {
      vc(t) && hc(e);
    });
  }
  function vc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !bn(e, n);
    } catch {
      return !0;
    }
  }
  function hc(e) {
    var t = qn(e, 1);
    t !== null && $n(t, e, 1, -1);
  }
  function gc(e) {
    var t = Tn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ra, lastRenderedState: e }, t.queue = e, e = e.dispatch = jp.bind(null, st, e), [t.memoizedState, e];
  }
  function Ia(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = st.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, st.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function yc() {
    return un().memoizedState;
  }
  function Ei(e, t, n, r) {
    var a = Tn();
    st.flags |= e, a.memoizedState = Ia(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function Mi(e, t, n, r) {
    var a = un();
    r = r === void 0 ? null : r;
    var s = void 0;
    if (bt !== null) {
      var d = bt.memoizedState;
      if (s = d.destroy, r !== null && Zs(r, d.deps)) {
        a.memoizedState = Ia(t, n, s, r);
        return;
      }
    }
    st.flags |= e, a.memoizedState = Ia(1 | t, n, s, r);
  }
  function bc(e, t) {
    return Ei(8390656, 8, e, t);
  }
  function nl(e, t) {
    return Mi(2048, 8, e, t);
  }
  function kc(e, t) {
    return Mi(4, 2, e, t);
  }
  function _c(e, t) {
    return Mi(4, 4, e, t);
  }
  function wc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function xc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Mi(4, 4, wc.bind(null, t, e), n);
  }
  function rl() {
  }
  function $c(e, t) {
    var n = un();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Zs(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Sc(e, t) {
    var n = un();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Zs(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Cc(e, t, n) {
    return (Sr & 21) === 0 ? (e.baseState && (e.baseState = !1, Ht = !0), e.memoizedState = n) : (bn(n, t) || (n = to(), st.lanes |= n, Cr |= n, e.baseState = !0), t);
  }
  function Pp(e, t) {
    var n = We;
    We = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Ys.transition;
    Ys.transition = {};
    try {
      e(!1), t();
    } finally {
      We = n, Ys.transition = r;
    }
  }
  function Ec() {
    return un().memoizedState;
  }
  function Np(e, t, n) {
    var r = ur(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Mc(e)) Lc(t, n);
    else if (n = ic(e, t, n, r), n !== null) {
      var a = Bt();
      $n(n, e, r, a), Pc(n, t, r);
    }
  }
  function jp(e, t, n) {
    var r = ur(e), a = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Mc(e)) Lc(t, a);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null)) try {
        var d = t.lastRenderedState, _ = s(d, n);
        if (a.hasEagerState = !0, a.eagerState = _, bn(_, d)) {
          var E = t.interleaved;
          E === null ? (a.next = a, Us(t)) : (a.next = E.next, E.next = a), t.interleaved = a;
          return;
        }
      } catch {
      } finally {
      }
      n = ic(e, t, a, r), n !== null && (a = Bt(), $n(n, e, r, a), Pc(n, t, r));
    }
  }
  function Mc(e) {
    var t = e.alternate;
    return e === st || t !== null && t === st;
  }
  function Lc(e, t) {
    ja = Ci = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Pc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, is(e, n);
    }
  }
  var Li = { readContext: dn, useCallback: Rt, useContext: Rt, useEffect: Rt, useImperativeHandle: Rt, useInsertionEffect: Rt, useLayoutEffect: Rt, useMemo: Rt, useReducer: Rt, useRef: Rt, useState: Rt, useDebugValue: Rt, useDeferredValue: Rt, useTransition: Rt, useMutableSource: Rt, useSyncExternalStore: Rt, useId: Rt, unstable_isNewReconciler: !1 }, Tp = { readContext: dn, useCallback: function(e, t) {
    return Tn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: dn, useEffect: bc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ei(
      4194308,
      4,
      wc.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Ei(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Ei(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Tn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Tn();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Np.bind(null, st, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Tn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: gc, useDebugValue: rl, useDeferredValue: function(e) {
    return Tn().memoizedState = e;
  }, useTransition: function() {
    var e = gc(!1), t = e[0];
    return e = Pp.bind(null, e[1]), Tn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = st, a = Tn();
    if (rt) {
      if (n === void 0) throw Error(l(407));
      n = n();
    } else {
      if (n = t(), wt === null) throw Error(l(349));
      (Sr & 30) !== 0 || pc(r, t, n);
    }
    a.memoizedState = n;
    var s = { value: n, getSnapshot: t };
    return a.queue = s, bc(fc.bind(
      null,
      r,
      s,
      e
    ), [e]), r.flags |= 2048, Ia(9, mc.bind(null, r, s, n, t), void 0, null), n;
  }, useId: function() {
    var e = Tn(), t = wt.identifierPrefix;
    if (rt) {
      var n = Fn, r = On;
      n = (r & ~(1 << 32 - yn(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Ta++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Lp++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Rp = {
    readContext: dn,
    useCallback: $c,
    useContext: dn,
    useEffect: nl,
    useImperativeHandle: xc,
    useInsertionEffect: kc,
    useLayoutEffect: _c,
    useMemo: Sc,
    useReducer: el,
    useRef: yc,
    useState: function() {
      return el(Ra);
    },
    useDebugValue: rl,
    useDeferredValue: function(e) {
      var t = un();
      return Cc(t, bt.memoizedState, e);
    },
    useTransition: function() {
      var e = el(Ra)[0], t = un().memoizedState;
      return [e, t];
    },
    useMutableSource: dc,
    useSyncExternalStore: uc,
    useId: Ec,
    unstable_isNewReconciler: !1
  }, Ip = { readContext: dn, useCallback: $c, useContext: dn, useEffect: nl, useImperativeHandle: xc, useInsertionEffect: kc, useLayoutEffect: _c, useMemo: Sc, useReducer: tl, useRef: yc, useState: function() {
    return tl(Ra);
  }, useDebugValue: rl, useDeferredValue: function(e) {
    var t = un();
    return bt === null ? t.memoizedState = e : Cc(t, bt.memoizedState, e);
  }, useTransition: function() {
    var e = tl(Ra)[0], t = un().memoizedState;
    return [e, t];
  }, useMutableSource: dc, useSyncExternalStore: uc, useId: Ec, unstable_isNewReconciler: !1 };
  function _n(e, t) {
    if (e && e.defaultProps) {
      t = Y({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function al(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : Y({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Pi = { isMounted: function(e) {
    return (e = e._reactInternals) ? Ln(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = Bt(), a = ur(e), s = zn(r, a);
    s.payload = t, n != null && (s.callback = n), t = lr(e, s, a), t !== null && ($n(t, e, a, r), wi(t, e, a));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Bt(), a = ur(e), s = zn(r, a);
    s.tag = 1, s.payload = t, n != null && (s.callback = n), t = lr(e, s, a), t !== null && ($n(t, e, a, r), wi(t, e, a));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Bt(), r = ur(e), a = zn(n, r);
    a.tag = 2, t != null && (a.callback = t), t = lr(e, a, r), t !== null && ($n(t, e, r, n), wi(t, e, r));
  } };
  function Nc(e, t, n, r, a, s, d) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, s, d) : t.prototype && t.prototype.isPureReactComponent ? !_a(n, r) || !_a(a, s) : !0;
  }
  function jc(e, t, n) {
    var r = !1, a = ar, s = t.contextType;
    return typeof s == "object" && s !== null ? s = dn(s) : (a = zt(t) ? kr : Tt.current, r = t.contextTypes, s = (r = r != null) ? Ur(e, a) : ar), t = new t(n, s), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Pi, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = a, e.__reactInternalMemoizedMaskedChildContext = s), t;
  }
  function Tc(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Pi.enqueueReplaceState(t, t.state, null);
  }
  function il(e, t, n, r) {
    var a = e.stateNode;
    a.props = n, a.state = e.memoizedState, a.refs = {}, Vs(e);
    var s = t.contextType;
    typeof s == "object" && s !== null ? a.context = dn(s) : (s = zt(t) ? kr : Tt.current, a.context = Ur(e, s)), a.state = e.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (al(e, t, s, n), a.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (t = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), t !== a.state && Pi.enqueueReplaceState(a, a.state, null), xi(e, n, a, r), a.state = e.memoizedState), typeof a.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Xr(e, t) {
    try {
      var n = "", r = t;
      do
        n += de(r), r = r.return;
      while (r);
      var a = n;
    } catch (s) {
      a = `
Error generating stack: ` + s.message + `
` + s.stack;
    }
    return { value: e, source: t, stack: a, digest: null };
  }
  function sl(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function ll(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Ap = typeof WeakMap == "function" ? WeakMap : Map;
  function Rc(e, t, n) {
    n = zn(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Di || (Di = !0, wl = r), ll(e, t);
    }, n;
  }
  function Ic(e, t, n) {
    n = zn(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var a = t.value;
      n.payload = function() {
        return r(a);
      }, n.callback = function() {
        ll(e, t);
      };
    }
    var s = e.stateNode;
    return s !== null && typeof s.componentDidCatch == "function" && (n.callback = function() {
      ll(e, t), typeof r != "function" && (cr === null ? cr = /* @__PURE__ */ new Set([this]) : cr.add(this));
      var d = t.stack;
      this.componentDidCatch(t.value, { componentStack: d !== null ? d : "" });
    }), n;
  }
  function Ac(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Ap();
      var a = /* @__PURE__ */ new Set();
      r.set(t, a);
    } else a = r.get(t), a === void 0 && (a = /* @__PURE__ */ new Set(), r.set(t, a));
    a.has(n) || (a.add(n), e = Yp.bind(null, e, t, n), t.then(e, e));
  }
  function Dc(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Bc(e, t, n, r, a) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = zn(-1, 1), t.tag = 2, lr(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = a, e);
  }
  var Dp = j.ReactCurrentOwner, Ht = !1;
  function Dt(e, t, n, r) {
    t.child = e === null ? ac(t, null, n, r) : Kr(t, e.child, n, r);
  }
  function Oc(e, t, n, r, a) {
    n = n.render;
    var s = t.ref;
    return Yr(t, a), r = Xs(e, t, n, r, s, a), n = Js(), e !== null && !Ht ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, Hn(e, t, a)) : (rt && n && Is(t), t.flags |= 1, Dt(e, t, r, a), t.child);
  }
  function Fc(e, t, n, r, a) {
    if (e === null) {
      var s = n.type;
      return typeof s == "function" && !Ll(s) && s.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = s, qc(e, t, s, r, a)) : (e = Hi(n.type, null, r, t, t.mode, a), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, (e.lanes & a) === 0) {
      var d = s.memoizedProps;
      if (n = n.compare, n = n !== null ? n : _a, n(d, r) && e.ref === t.ref) return Hn(e, t, a);
    }
    return t.flags |= 1, e = mr(s, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function qc(e, t, n, r, a) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (_a(s, r) && e.ref === t.ref) if (Ht = !1, t.pendingProps = r = s, (e.lanes & a) !== 0) (e.flags & 131072) !== 0 && (Ht = !0);
      else return t.lanes = e.lanes, Hn(e, t, a);
    }
    return ol(e, t, n, r, a);
  }
  function zc(e, t, n) {
    var r = t.pendingProps, a = r.children, s = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Xe(ea, en), en |= n;
    else {
      if ((n & 1073741824) === 0) return e = s !== null ? s.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Xe(ea, en), en |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = s !== null ? s.baseLanes : n, Xe(ea, en), en |= r;
    }
    else s !== null ? (r = s.baseLanes | n, t.memoizedState = null) : r = n, Xe(ea, en), en |= r;
    return Dt(e, t, a, n), t.child;
  }
  function Hc(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function ol(e, t, n, r, a) {
    var s = zt(n) ? kr : Tt.current;
    return s = Ur(t, s), Yr(t, a), n = Xs(e, t, n, r, s, a), r = Js(), e !== null && !Ht ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, Hn(e, t, a)) : (rt && r && Is(t), t.flags |= 1, Dt(e, t, n, a), t.child);
  }
  function Uc(e, t, n, r, a) {
    if (zt(n)) {
      var s = !0;
      fi(t);
    } else s = !1;
    if (Yr(t, a), t.stateNode === null) ji(e, t), jc(t, n, r), il(t, n, r, a), r = !0;
    else if (e === null) {
      var d = t.stateNode, _ = t.memoizedProps;
      d.props = _;
      var E = d.context, H = n.contextType;
      typeof H == "object" && H !== null ? H = dn(H) : (H = zt(n) ? kr : Tt.current, H = Ur(t, H));
      var X = n.getDerivedStateFromProps, te = typeof X == "function" || typeof d.getSnapshotBeforeUpdate == "function";
      te || typeof d.UNSAFE_componentWillReceiveProps != "function" && typeof d.componentWillReceiveProps != "function" || (_ !== r || E !== H) && Tc(t, d, r, H), sr = !1;
      var Z = t.memoizedState;
      d.state = Z, xi(t, r, d, a), E = t.memoizedState, _ !== r || Z !== E || qt.current || sr ? (typeof X == "function" && (al(t, n, X, r), E = t.memoizedState), (_ = sr || Nc(t, n, _, r, Z, E, H)) ? (te || typeof d.UNSAFE_componentWillMount != "function" && typeof d.componentWillMount != "function" || (typeof d.componentWillMount == "function" && d.componentWillMount(), typeof d.UNSAFE_componentWillMount == "function" && d.UNSAFE_componentWillMount()), typeof d.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof d.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = E), d.props = r, d.state = E, d.context = H, r = _) : (typeof d.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      d = t.stateNode, sc(e, t), _ = t.memoizedProps, H = t.type === t.elementType ? _ : _n(t.type, _), d.props = H, te = t.pendingProps, Z = d.context, E = n.contextType, typeof E == "object" && E !== null ? E = dn(E) : (E = zt(n) ? kr : Tt.current, E = Ur(t, E));
      var ve = n.getDerivedStateFromProps;
      (X = typeof ve == "function" || typeof d.getSnapshotBeforeUpdate == "function") || typeof d.UNSAFE_componentWillReceiveProps != "function" && typeof d.componentWillReceiveProps != "function" || (_ !== te || Z !== E) && Tc(t, d, r, E), sr = !1, Z = t.memoizedState, d.state = Z, xi(t, r, d, a);
      var ke = t.memoizedState;
      _ !== te || Z !== ke || qt.current || sr ? (typeof ve == "function" && (al(t, n, ve, r), ke = t.memoizedState), (H = sr || Nc(t, n, H, r, Z, ke, E) || !1) ? (X || typeof d.UNSAFE_componentWillUpdate != "function" && typeof d.componentWillUpdate != "function" || (typeof d.componentWillUpdate == "function" && d.componentWillUpdate(r, ke, E), typeof d.UNSAFE_componentWillUpdate == "function" && d.UNSAFE_componentWillUpdate(r, ke, E)), typeof d.componentDidUpdate == "function" && (t.flags |= 4), typeof d.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof d.componentDidUpdate != "function" || _ === e.memoizedProps && Z === e.memoizedState || (t.flags |= 4), typeof d.getSnapshotBeforeUpdate != "function" || _ === e.memoizedProps && Z === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = ke), d.props = r, d.state = ke, d.context = E, r = H) : (typeof d.componentDidUpdate != "function" || _ === e.memoizedProps && Z === e.memoizedState || (t.flags |= 4), typeof d.getSnapshotBeforeUpdate != "function" || _ === e.memoizedProps && Z === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return cl(e, t, n, r, s, a);
  }
  function cl(e, t, n, r, a, s) {
    Hc(e, t);
    var d = (t.flags & 128) !== 0;
    if (!r && !d) return a && Qo(t, n, !1), Hn(e, t, s);
    r = t.stateNode, Dp.current = t;
    var _ = d && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && d ? (t.child = Kr(t, e.child, null, s), t.child = Kr(t, null, _, s)) : Dt(e, t, _, s), t.memoizedState = r.state, a && Qo(t, n, !0), t.child;
  }
  function Vc(e) {
    var t = e.stateNode;
    t.pendingContext ? Go(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Go(e, t.context, !1), Ws(e, t.containerInfo);
  }
  function Wc(e, t, n, r, a) {
    return Gr(), Os(a), t.flags |= 256, Dt(e, t, n, r), t.child;
  }
  var dl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function ul(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Gc(e, t, n) {
    var r = t.pendingProps, a = it.current, s = !1, d = (t.flags & 128) !== 0, _;
    if ((_ = d) || (_ = e !== null && e.memoizedState === null ? !1 : (a & 2) !== 0), _ ? (s = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (a |= 1), Xe(it, a & 1), e === null)
      return Bs(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (d = r.children, e = r.fallback, s ? (r = t.mode, s = t.child, d = { mode: "hidden", children: d }, (r & 1) === 0 && s !== null ? (s.childLanes = 0, s.pendingProps = d) : s = Ui(d, r, 0, null), e = Pr(e, r, n, null), s.return = t, e.return = t, s.sibling = e, t.child = s, t.child.memoizedState = ul(n), t.memoizedState = dl, e) : pl(t, d));
    if (a = e.memoizedState, a !== null && (_ = a.dehydrated, _ !== null)) return Bp(e, t, d, r, _, a, n);
    if (s) {
      s = r.fallback, d = t.mode, a = e.child, _ = a.sibling;
      var E = { mode: "hidden", children: r.children };
      return (d & 1) === 0 && t.child !== a ? (r = t.child, r.childLanes = 0, r.pendingProps = E, t.deletions = null) : (r = mr(a, E), r.subtreeFlags = a.subtreeFlags & 14680064), _ !== null ? s = mr(_, s) : (s = Pr(s, d, n, null), s.flags |= 2), s.return = t, r.return = t, r.sibling = s, t.child = r, r = s, s = t.child, d = e.child.memoizedState, d = d === null ? ul(n) : { baseLanes: d.baseLanes | n, cachePool: null, transitions: d.transitions }, s.memoizedState = d, s.childLanes = e.childLanes & ~n, t.memoizedState = dl, r;
    }
    return s = e.child, e = s.sibling, r = mr(s, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function pl(e, t) {
    return t = Ui({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Ni(e, t, n, r) {
    return r !== null && Os(r), Kr(t, e.child, null, n), e = pl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Bp(e, t, n, r, a, s, d) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = sl(Error(l(422))), Ni(e, t, d, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (s = r.fallback, a = t.mode, r = Ui({ mode: "visible", children: r.children }, a, 0, null), s = Pr(s, a, d, null), s.flags |= 2, r.return = t, s.return = t, r.sibling = s, t.child = r, (t.mode & 1) !== 0 && Kr(t, e.child, null, d), t.child.memoizedState = ul(d), t.memoizedState = dl, s);
    if ((t.mode & 1) === 0) return Ni(e, t, d, null);
    if (a.data === "$!") {
      if (r = a.nextSibling && a.nextSibling.dataset, r) var _ = r.dgst;
      return r = _, s = Error(l(419)), r = sl(s, r, void 0), Ni(e, t, d, r);
    }
    if (_ = (d & e.childLanes) !== 0, Ht || _) {
      if (r = wt, r !== null) {
        switch (d & -d) {
          case 4:
            a = 2;
            break;
          case 16:
            a = 8;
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
            a = 32;
            break;
          case 536870912:
            a = 268435456;
            break;
          default:
            a = 0;
        }
        a = (a & (r.suspendedLanes | d)) !== 0 ? 0 : a, a !== 0 && a !== s.retryLane && (s.retryLane = a, qn(e, a), $n(r, e, a, -1));
      }
      return Ml(), r = sl(Error(l(421))), Ni(e, t, d, r);
    }
    return a.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Zp.bind(null, e), a._reactRetry = t, null) : (e = s.treeContext, Jt = nr(a.nextSibling), Xt = t, rt = !0, kn = null, e !== null && (on[cn++] = On, on[cn++] = Fn, on[cn++] = _r, On = e.id, Fn = e.overflow, _r = t), t = pl(t, r.children), t.flags |= 4096, t);
  }
  function Kc(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Hs(e.return, t, n);
  }
  function ml(e, t, n, r, a) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: a } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = r, s.tail = n, s.tailMode = a);
  }
  function Qc(e, t, n) {
    var r = t.pendingProps, a = r.revealOrder, s = r.tail;
    if (Dt(e, t, r.children, n), r = it.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Kc(e, n, t);
        else if (e.tag === 19) Kc(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      r &= 1;
    }
    if (Xe(it, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (a) {
      case "forwards":
        for (n = t.child, a = null; n !== null; ) e = n.alternate, e !== null && $i(e) === null && (a = n), n = n.sibling;
        n = a, n === null ? (a = t.child, t.child = null) : (a = n.sibling, n.sibling = null), ml(t, !1, a, n, s);
        break;
      case "backwards":
        for (n = null, a = t.child, t.child = null; a !== null; ) {
          if (e = a.alternate, e !== null && $i(e) === null) {
            t.child = a;
            break;
          }
          e = a.sibling, a.sibling = n, n = a, a = e;
        }
        ml(t, !0, n, null, s);
        break;
      case "together":
        ml(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function ji(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Hn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Cr |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(l(153));
    if (t.child !== null) {
      for (e = t.child, n = mr(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = mr(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Op(e, t, n) {
    switch (t.tag) {
      case 3:
        Vc(t), Gr();
        break;
      case 5:
        cc(t);
        break;
      case 1:
        zt(t.type) && fi(t);
        break;
      case 4:
        Ws(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, a = t.memoizedProps.value;
        Xe(ki, r._currentValue), r._currentValue = a;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (Xe(it, it.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Gc(e, t, n) : (Xe(it, it.current & 1), e = Hn(e, t, n), e !== null ? e.sibling : null);
        Xe(it, it.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Qc(e, t, n);
          t.flags |= 128;
        }
        if (a = t.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), Xe(it, it.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, zc(e, t, n);
    }
    return Hn(e, t, n);
  }
  var Yc, fl, Zc, Xc;
  Yc = function(e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
  }, fl = function() {
  }, Zc = function(e, t, n, r) {
    var a = e.memoizedProps;
    if (a !== r) {
      e = t.stateNode, $r(jn.current);
      var s = null;
      switch (n) {
        case "input":
          a = Te(e, a), r = Te(e, r), s = [];
          break;
        case "select":
          a = Y({}, a, { value: void 0 }), r = Y({}, r, { value: void 0 }), s = [];
          break;
        case "textarea":
          a = Je(e, a), r = Je(e, r), s = [];
          break;
        default:
          typeof a.onClick != "function" && typeof r.onClick == "function" && (e.onclick = ui);
      }
      Ue(n, r);
      var d;
      n = null;
      for (H in a) if (!r.hasOwnProperty(H) && a.hasOwnProperty(H) && a[H] != null) if (H === "style") {
        var _ = a[H];
        for (d in _) _.hasOwnProperty(d) && (n || (n = {}), n[d] = "");
      } else H !== "dangerouslySetInnerHTML" && H !== "children" && H !== "suppressContentEditableWarning" && H !== "suppressHydrationWarning" && H !== "autoFocus" && (m.hasOwnProperty(H) ? s || (s = []) : (s = s || []).push(H, null));
      for (H in r) {
        var E = r[H];
        if (_ = a != null ? a[H] : void 0, r.hasOwnProperty(H) && E !== _ && (E != null || _ != null)) if (H === "style") if (_) {
          for (d in _) !_.hasOwnProperty(d) || E && E.hasOwnProperty(d) || (n || (n = {}), n[d] = "");
          for (d in E) E.hasOwnProperty(d) && _[d] !== E[d] && (n || (n = {}), n[d] = E[d]);
        } else n || (s || (s = []), s.push(
          H,
          n
        )), n = E;
        else H === "dangerouslySetInnerHTML" ? (E = E ? E.__html : void 0, _ = _ ? _.__html : void 0, E != null && _ !== E && (s = s || []).push(H, E)) : H === "children" ? typeof E != "string" && typeof E != "number" || (s = s || []).push(H, "" + E) : H !== "suppressContentEditableWarning" && H !== "suppressHydrationWarning" && (m.hasOwnProperty(H) ? (E != null && H === "onScroll" && et("scroll", e), s || _ === E || (s = [])) : (s = s || []).push(H, E));
      }
      n && (s = s || []).push("style", n);
      var H = s;
      (t.updateQueue = H) && (t.flags |= 4);
    }
  }, Xc = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Aa(e, t) {
    if (!rt) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
  }
  function It(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var a = e.child; a !== null; ) n |= a.lanes | a.childLanes, r |= a.subtreeFlags & 14680064, r |= a.flags & 14680064, a.return = e, a = a.sibling;
    else for (a = e.child; a !== null; ) n |= a.lanes | a.childLanes, r |= a.subtreeFlags, r |= a.flags, a.return = e, a = a.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function Fp(e, t, n) {
    var r = t.pendingProps;
    switch (As(t), t.tag) {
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
        return It(t), null;
      case 1:
        return zt(t.type) && mi(), It(t), null;
      case 3:
        return r = t.stateNode, Zr(), tt(qt), tt(Tt), Qs(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (yi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, kn !== null && (Sl(kn), kn = null))), fl(e, t), It(t), null;
      case 5:
        Gs(t);
        var a = $r(Na.current);
        if (n = t.type, e !== null && t.stateNode != null) Zc(e, t, n, r, a), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(l(166));
            return It(t), null;
          }
          if (e = $r(jn.current), yi(t)) {
            r = t.stateNode, n = t.type;
            var s = t.memoizedProps;
            switch (r[Nn] = t, r[Ca] = s, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                et("cancel", r), et("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                et("load", r);
                break;
              case "video":
              case "audio":
                for (a = 0; a < xa.length; a++) et(xa[a], r);
                break;
              case "source":
                et("error", r);
                break;
              case "img":
              case "image":
              case "link":
                et(
                  "error",
                  r
                ), et("load", r);
                break;
              case "details":
                et("toggle", r);
                break;
              case "input":
                Ae(r, s), et("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!s.multiple }, et("invalid", r);
                break;
              case "textarea":
                pt(r, s), et("invalid", r);
            }
            Ue(n, s), a = null;
            for (var d in s) if (s.hasOwnProperty(d)) {
              var _ = s[d];
              d === "children" ? typeof _ == "string" ? r.textContent !== _ && (s.suppressHydrationWarning !== !0 && di(r.textContent, _, e), a = ["children", _]) : typeof _ == "number" && r.textContent !== "" + _ && (s.suppressHydrationWarning !== !0 && di(
                r.textContent,
                _,
                e
              ), a = ["children", "" + _]) : m.hasOwnProperty(d) && _ != null && d === "onScroll" && et("scroll", r);
            }
            switch (n) {
              case "input":
                Ce(r), gt(r, s, !0);
                break;
              case "textarea":
                Ce(r), lt(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof s.onClick == "function" && (r.onclick = ui);
            }
            r = a, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            d = a.nodeType === 9 ? a : a.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = He(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = d.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = d.createElement(n, { is: r.is }) : (e = d.createElement(n), n === "select" && (d = e, r.multiple ? d.multiple = !0 : r.size && (d.size = r.size))) : e = d.createElementNS(e, n), e[Nn] = t, e[Ca] = r, Yc(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (d = Qt(n, r), n) {
                case "dialog":
                  et("cancel", e), et("close", e), a = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  et("load", e), a = r;
                  break;
                case "video":
                case "audio":
                  for (a = 0; a < xa.length; a++) et(xa[a], e);
                  a = r;
                  break;
                case "source":
                  et("error", e), a = r;
                  break;
                case "img":
                case "image":
                case "link":
                  et(
                    "error",
                    e
                  ), et("load", e), a = r;
                  break;
                case "details":
                  et("toggle", e), a = r;
                  break;
                case "input":
                  Ae(e, r), a = Te(e, r), et("invalid", e);
                  break;
                case "option":
                  a = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, a = Y({}, r, { value: void 0 }), et("invalid", e);
                  break;
                case "textarea":
                  pt(e, r), a = Je(e, r), et("invalid", e);
                  break;
                default:
                  a = r;
              }
              Ue(n, a), _ = a;
              for (s in _) if (_.hasOwnProperty(s)) {
                var E = _[s];
                s === "style" ? Gn(e, E) : s === "dangerouslySetInnerHTML" ? (E = E ? E.__html : void 0, E != null && Ct(e, E)) : s === "children" ? typeof E == "string" ? (n !== "textarea" || E !== "") && Et(e, E) : typeof E == "number" && Et(e, "" + E) : s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && s !== "autoFocus" && (m.hasOwnProperty(s) ? E != null && s === "onScroll" && et("scroll", e) : E != null && k(e, s, E, d));
              }
              switch (n) {
                case "input":
                  Ce(e), gt(e, r, !1);
                  break;
                case "textarea":
                  Ce(e), lt(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + L(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, s = r.value, s != null ? ze(e, !!r.multiple, s, !1) : r.defaultValue != null && ze(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof a.onClick == "function" && (e.onclick = ui);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return It(t), null;
      case 6:
        if (e && t.stateNode != null) Xc(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(l(166));
          if (n = $r(Na.current), $r(jn.current), yi(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Nn] = t, (s = r.nodeValue !== n) && (e = Xt, e !== null)) switch (e.tag) {
              case 3:
                di(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && di(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            s && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Nn] = t, t.stateNode = r;
        }
        return It(t), null;
      case 13:
        if (tt(it), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (rt && Jt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) tc(), Gr(), t.flags |= 98560, s = !1;
          else if (s = yi(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(l(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(l(317));
              s[Nn] = t;
            } else Gr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            It(t), s = !1;
          } else kn !== null && (Sl(kn), kn = null), s = !0;
          if (!s) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (it.current & 1) !== 0 ? kt === 0 && (kt = 3) : Ml())), t.updateQueue !== null && (t.flags |= 4), It(t), null);
      case 4:
        return Zr(), fl(e, t), e === null && $a(t.stateNode.containerInfo), It(t), null;
      case 10:
        return zs(t.type._context), It(t), null;
      case 17:
        return zt(t.type) && mi(), It(t), null;
      case 19:
        if (tt(it), s = t.memoizedState, s === null) return It(t), null;
        if (r = (t.flags & 128) !== 0, d = s.rendering, d === null) if (r) Aa(s, !1);
        else {
          if (kt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (d = $i(e), d !== null) {
              for (t.flags |= 128, Aa(s, !1), r = d.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) s = n, e = r, s.flags &= 14680066, d = s.alternate, d === null ? (s.childLanes = 0, s.lanes = e, s.child = null, s.subtreeFlags = 0, s.memoizedProps = null, s.memoizedState = null, s.updateQueue = null, s.dependencies = null, s.stateNode = null) : (s.childLanes = d.childLanes, s.lanes = d.lanes, s.child = d.child, s.subtreeFlags = 0, s.deletions = null, s.memoizedProps = d.memoizedProps, s.memoizedState = d.memoizedState, s.updateQueue = d.updateQueue, s.type = d.type, e = d.dependencies, s.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Xe(it, it.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          s.tail !== null && Ye() > ta && (t.flags |= 128, r = !0, Aa(s, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = $i(d), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Aa(s, !0), s.tail === null && s.tailMode === "hidden" && !d.alternate && !rt) return It(t), null;
          } else 2 * Ye() - s.renderingStartTime > ta && n !== 1073741824 && (t.flags |= 128, r = !0, Aa(s, !1), t.lanes = 4194304);
          s.isBackwards ? (d.sibling = t.child, t.child = d) : (n = s.last, n !== null ? n.sibling = d : t.child = d, s.last = d);
        }
        return s.tail !== null ? (t = s.tail, s.rendering = t, s.tail = t.sibling, s.renderingStartTime = Ye(), t.sibling = null, n = it.current, Xe(it, r ? n & 1 | 2 : n & 1), t) : (It(t), null);
      case 22:
      case 23:
        return El(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (en & 1073741824) !== 0 && (It(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : It(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(l(156, t.tag));
  }
  function qp(e, t) {
    switch (As(t), t.tag) {
      case 1:
        return zt(t.type) && mi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Zr(), tt(qt), tt(Tt), Qs(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Gs(t), null;
      case 13:
        if (tt(it), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(l(340));
          Gr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return tt(it), null;
      case 4:
        return Zr(), null;
      case 10:
        return zs(t.type._context), null;
      case 22:
      case 23:
        return El(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Ti = !1, At = !1, zp = typeof WeakSet == "function" ? WeakSet : Set, ye = null;
  function Jr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      ct(e, t, r);
    }
    else n.current = null;
  }
  function vl(e, t, n) {
    try {
      n();
    } catch (r) {
      ct(e, t, r);
    }
  }
  var Jc = !1;
  function Hp(e, t) {
    if (Es = Ja, e = No(), bs(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var a = r.anchorOffset, s = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, s.nodeType;
          } catch {
            n = null;
            break e;
          }
          var d = 0, _ = -1, E = -1, H = 0, X = 0, te = e, Z = null;
          t: for (; ; ) {
            for (var ve; te !== n || a !== 0 && te.nodeType !== 3 || (_ = d + a), te !== s || r !== 0 && te.nodeType !== 3 || (E = d + r), te.nodeType === 3 && (d += te.nodeValue.length), (ve = te.firstChild) !== null; )
              Z = te, te = ve;
            for (; ; ) {
              if (te === e) break t;
              if (Z === n && ++H === a && (_ = d), Z === s && ++X === r && (E = d), (ve = te.nextSibling) !== null) break;
              te = Z, Z = te.parentNode;
            }
            te = ve;
          }
          n = _ === -1 || E === -1 ? null : { start: _, end: E };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Ms = { focusedElem: e, selectionRange: n }, Ja = !1, ye = t; ye !== null; ) if (t = ye, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, ye = e;
    else for (; ye !== null; ) {
      t = ye;
      try {
        var ke = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (ke !== null) {
              var we = ke.memoizedProps, mt = ke.memoizedState, B = t.stateNode, P = B.getSnapshotBeforeUpdate(t.elementType === t.type ? we : _n(t.type, we), mt);
              B.__reactInternalSnapshotBeforeUpdate = P;
            }
            break;
          case 3:
            var O = t.stateNode.containerInfo;
            O.nodeType === 1 ? O.textContent = "" : O.nodeType === 9 && O.documentElement && O.removeChild(O.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(l(163));
        }
      } catch (re) {
        ct(t, t.return, re);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, ye = e;
        break;
      }
      ye = t.return;
    }
    return ke = Jc, Jc = !1, ke;
  }
  function Da(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var a = r = r.next;
      do {
        if ((a.tag & e) === e) {
          var s = a.destroy;
          a.destroy = void 0, s !== void 0 && vl(t, n, s);
        }
        a = a.next;
      } while (a !== r);
    }
  }
  function Ri(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function hl(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function ed(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, ed(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Nn], delete t[Ca], delete t[js], delete t[Sp], delete t[Cp])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function td(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function nd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || td(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function gl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = ui));
    else if (r !== 4 && (e = e.child, e !== null)) for (gl(e, t, n), e = e.sibling; e !== null; ) gl(e, t, n), e = e.sibling;
  }
  function yl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (yl(e, t, n), e = e.sibling; e !== null; ) yl(e, t, n), e = e.sibling;
  }
  var Lt = null, wn = !1;
  function or(e, t, n) {
    for (n = n.child; n !== null; ) rd(e, t, n), n = n.sibling;
  }
  function rd(e, t, n) {
    if (Pn && typeof Pn.onCommitFiberUnmount == "function") try {
      Pn.onCommitFiberUnmount(Ga, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        At || Jr(n, t);
      case 6:
        var r = Lt, a = wn;
        Lt = null, or(e, t, n), Lt = r, wn = a, Lt !== null && (wn ? (e = Lt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Lt.removeChild(n.stateNode));
        break;
      case 18:
        Lt !== null && (wn ? (e = Lt, n = n.stateNode, e.nodeType === 8 ? Ns(e.parentNode, n) : e.nodeType === 1 && Ns(e, n), va(e)) : Ns(Lt, n.stateNode));
        break;
      case 4:
        r = Lt, a = wn, Lt = n.stateNode.containerInfo, wn = !0, or(e, t, n), Lt = r, wn = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!At && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          a = r = r.next;
          do {
            var s = a, d = s.destroy;
            s = s.tag, d !== void 0 && ((s & 2) !== 0 || (s & 4) !== 0) && vl(n, t, d), a = a.next;
          } while (a !== r);
        }
        or(e, t, n);
        break;
      case 1:
        if (!At && (Jr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (_) {
          ct(n, t, _);
        }
        or(e, t, n);
        break;
      case 21:
        or(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (At = (r = At) || n.memoizedState !== null, or(e, t, n), At = r) : or(e, t, n);
        break;
      default:
        or(e, t, n);
    }
  }
  function ad(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new zp()), t.forEach(function(r) {
        var a = Xp.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(a, a));
      });
    }
  }
  function xn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var a = n[r];
      try {
        var s = e, d = t, _ = d;
        e: for (; _ !== null; ) {
          switch (_.tag) {
            case 5:
              Lt = _.stateNode, wn = !1;
              break e;
            case 3:
              Lt = _.stateNode.containerInfo, wn = !0;
              break e;
            case 4:
              Lt = _.stateNode.containerInfo, wn = !0;
              break e;
          }
          _ = _.return;
        }
        if (Lt === null) throw Error(l(160));
        rd(s, d, a), Lt = null, wn = !1;
        var E = a.alternate;
        E !== null && (E.return = null), a.return = null;
      } catch (H) {
        ct(a, t, H);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) id(t, e), t = t.sibling;
  }
  function id(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (xn(t, e), Rn(e), r & 4) {
          try {
            Da(3, e, e.return), Ri(3, e);
          } catch (we) {
            ct(e, e.return, we);
          }
          try {
            Da(5, e, e.return);
          } catch (we) {
            ct(e, e.return, we);
          }
        }
        break;
      case 1:
        xn(t, e), Rn(e), r & 512 && n !== null && Jr(n, n.return);
        break;
      case 5:
        if (xn(t, e), Rn(e), r & 512 && n !== null && Jr(n, n.return), e.flags & 32) {
          var a = e.stateNode;
          try {
            Et(a, "");
          } catch (we) {
            ct(e, e.return, we);
          }
        }
        if (r & 4 && (a = e.stateNode, a != null)) {
          var s = e.memoizedProps, d = n !== null ? n.memoizedProps : s, _ = e.type, E = e.updateQueue;
          if (e.updateQueue = null, E !== null) try {
            _ === "input" && s.type === "radio" && s.name != null && De(a, s), Qt(_, d);
            var H = Qt(_, s);
            for (d = 0; d < E.length; d += 2) {
              var X = E[d], te = E[d + 1];
              X === "style" ? Gn(a, te) : X === "dangerouslySetInnerHTML" ? Ct(a, te) : X === "children" ? Et(a, te) : k(a, X, te, H);
            }
            switch (_) {
              case "input":
                ut(a, s);
                break;
              case "textarea":
                Oe(a, s);
                break;
              case "select":
                var Z = a._wrapperState.wasMultiple;
                a._wrapperState.wasMultiple = !!s.multiple;
                var ve = s.value;
                ve != null ? ze(a, !!s.multiple, ve, !1) : Z !== !!s.multiple && (s.defaultValue != null ? ze(
                  a,
                  !!s.multiple,
                  s.defaultValue,
                  !0
                ) : ze(a, !!s.multiple, s.multiple ? [] : "", !1));
            }
            a[Ca] = s;
          } catch (we) {
            ct(e, e.return, we);
          }
        }
        break;
      case 6:
        if (xn(t, e), Rn(e), r & 4) {
          if (e.stateNode === null) throw Error(l(162));
          a = e.stateNode, s = e.memoizedProps;
          try {
            a.nodeValue = s;
          } catch (we) {
            ct(e, e.return, we);
          }
        }
        break;
      case 3:
        if (xn(t, e), Rn(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          va(t.containerInfo);
        } catch (we) {
          ct(e, e.return, we);
        }
        break;
      case 4:
        xn(t, e), Rn(e);
        break;
      case 13:
        xn(t, e), Rn(e), a = e.child, a.flags & 8192 && (s = a.memoizedState !== null, a.stateNode.isHidden = s, !s || a.alternate !== null && a.alternate.memoizedState !== null || (_l = Ye())), r & 4 && ad(e);
        break;
      case 22:
        if (X = n !== null && n.memoizedState !== null, e.mode & 1 ? (At = (H = At) || X, xn(t, e), At = H) : xn(t, e), Rn(e), r & 8192) {
          if (H = e.memoizedState !== null, (e.stateNode.isHidden = H) && !X && (e.mode & 1) !== 0) for (ye = e, X = e.child; X !== null; ) {
            for (te = ye = X; ye !== null; ) {
              switch (Z = ye, ve = Z.child, Z.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Da(4, Z, Z.return);
                  break;
                case 1:
                  Jr(Z, Z.return);
                  var ke = Z.stateNode;
                  if (typeof ke.componentWillUnmount == "function") {
                    r = Z, n = Z.return;
                    try {
                      t = r, ke.props = t.memoizedProps, ke.state = t.memoizedState, ke.componentWillUnmount();
                    } catch (we) {
                      ct(r, n, we);
                    }
                  }
                  break;
                case 5:
                  Jr(Z, Z.return);
                  break;
                case 22:
                  if (Z.memoizedState !== null) {
                    od(te);
                    continue;
                  }
              }
              ve !== null ? (ve.return = Z, ye = ve) : od(te);
            }
            X = X.sibling;
          }
          e: for (X = null, te = e; ; ) {
            if (te.tag === 5) {
              if (X === null) {
                X = te;
                try {
                  a = te.stateNode, H ? (s = a.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none") : (_ = te.stateNode, E = te.memoizedProps.style, d = E != null && E.hasOwnProperty("display") ? E.display : null, _.style.display = Sn("display", d));
                } catch (we) {
                  ct(e, e.return, we);
                }
              }
            } else if (te.tag === 6) {
              if (X === null) try {
                te.stateNode.nodeValue = H ? "" : te.memoizedProps;
              } catch (we) {
                ct(e, e.return, we);
              }
            } else if ((te.tag !== 22 && te.tag !== 23 || te.memoizedState === null || te === e) && te.child !== null) {
              te.child.return = te, te = te.child;
              continue;
            }
            if (te === e) break e;
            for (; te.sibling === null; ) {
              if (te.return === null || te.return === e) break e;
              X === te && (X = null), te = te.return;
            }
            X === te && (X = null), te.sibling.return = te.return, te = te.sibling;
          }
        }
        break;
      case 19:
        xn(t, e), Rn(e), r & 4 && ad(e);
        break;
      case 21:
        break;
      default:
        xn(
          t,
          e
        ), Rn(e);
    }
  }
  function Rn(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (td(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(l(160));
        }
        switch (r.tag) {
          case 5:
            var a = r.stateNode;
            r.flags & 32 && (Et(a, ""), r.flags &= -33);
            var s = nd(e);
            yl(e, s, a);
            break;
          case 3:
          case 4:
            var d = r.stateNode.containerInfo, _ = nd(e);
            gl(e, _, d);
            break;
          default:
            throw Error(l(161));
        }
      } catch (E) {
        ct(e, e.return, E);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Up(e, t, n) {
    ye = e, sd(e);
  }
  function sd(e, t, n) {
    for (var r = (e.mode & 1) !== 0; ye !== null; ) {
      var a = ye, s = a.child;
      if (a.tag === 22 && r) {
        var d = a.memoizedState !== null || Ti;
        if (!d) {
          var _ = a.alternate, E = _ !== null && _.memoizedState !== null || At;
          _ = Ti;
          var H = At;
          if (Ti = d, (At = E) && !H) for (ye = a; ye !== null; ) d = ye, E = d.child, d.tag === 22 && d.memoizedState !== null ? cd(a) : E !== null ? (E.return = d, ye = E) : cd(a);
          for (; s !== null; ) ye = s, sd(s), s = s.sibling;
          ye = a, Ti = _, At = H;
        }
        ld(e);
      } else (a.subtreeFlags & 8772) !== 0 && s !== null ? (s.return = a, ye = s) : ld(e);
    }
  }
  function ld(e) {
    for (; ye !== null; ) {
      var t = ye;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              At || Ri(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !At) if (n === null) r.componentDidMount();
              else {
                var a = t.elementType === t.type ? n.memoizedProps : _n(t.type, n.memoizedProps);
                r.componentDidUpdate(a, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var s = t.updateQueue;
              s !== null && oc(t, s, r);
              break;
            case 3:
              var d = t.updateQueue;
              if (d !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                oc(t, d, n);
              }
              break;
            case 5:
              var _ = t.stateNode;
              if (n === null && t.flags & 4) {
                n = _;
                var E = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    E.autoFocus && n.focus();
                    break;
                  case "img":
                    E.src && (n.src = E.src);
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
              if (t.memoizedState === null) {
                var H = t.alternate;
                if (H !== null) {
                  var X = H.memoizedState;
                  if (X !== null) {
                    var te = X.dehydrated;
                    te !== null && va(te);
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
              throw Error(l(163));
          }
          At || t.flags & 512 && hl(t);
        } catch (Z) {
          ct(t, t.return, Z);
        }
      }
      if (t === e) {
        ye = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, ye = n;
        break;
      }
      ye = t.return;
    }
  }
  function od(e) {
    for (; ye !== null; ) {
      var t = ye;
      if (t === e) {
        ye = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, ye = n;
        break;
      }
      ye = t.return;
    }
  }
  function cd(e) {
    for (; ye !== null; ) {
      var t = ye;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Ri(4, t);
            } catch (E) {
              ct(t, n, E);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var a = t.return;
              try {
                r.componentDidMount();
              } catch (E) {
                ct(t, a, E);
              }
            }
            var s = t.return;
            try {
              hl(t);
            } catch (E) {
              ct(t, s, E);
            }
            break;
          case 5:
            var d = t.return;
            try {
              hl(t);
            } catch (E) {
              ct(t, d, E);
            }
        }
      } catch (E) {
        ct(t, t.return, E);
      }
      if (t === e) {
        ye = null;
        break;
      }
      var _ = t.sibling;
      if (_ !== null) {
        _.return = t.return, ye = _;
        break;
      }
      ye = t.return;
    }
  }
  var Vp = Math.ceil, Ii = j.ReactCurrentDispatcher, bl = j.ReactCurrentOwner, pn = j.ReactCurrentBatchConfig, Be = 0, wt = null, vt = null, Pt = 0, en = 0, ea = rr(0), kt = 0, Ba = null, Cr = 0, Ai = 0, kl = 0, Oa = null, Ut = null, _l = 0, ta = 1 / 0, Un = null, Di = !1, wl = null, cr = null, Bi = !1, dr = null, Oi = 0, Fa = 0, xl = null, Fi = -1, qi = 0;
  function Bt() {
    return (Be & 6) !== 0 ? Ye() : Fi !== -1 ? Fi : Fi = Ye();
  }
  function ur(e) {
    return (e.mode & 1) === 0 ? 1 : (Be & 2) !== 0 && Pt !== 0 ? Pt & -Pt : Mp.transition !== null ? (qi === 0 && (qi = to()), qi) : (e = We, e !== 0 || (e = window.event, e = e === void 0 ? 16 : uo(e.type)), e);
  }
  function $n(e, t, n, r) {
    if (50 < Fa) throw Fa = 0, xl = null, Error(l(185));
    da(e, n, r), ((Be & 2) === 0 || e !== wt) && (e === wt && ((Be & 2) === 0 && (Ai |= n), kt === 4 && pr(e, Pt)), Vt(e, r), n === 1 && Be === 0 && (t.mode & 1) === 0 && (ta = Ye() + 500, vi && ir()));
  }
  function Vt(e, t) {
    var n = e.callbackNode;
    Mu(e, t);
    var r = Ya(e, e === wt ? Pt : 0);
    if (r === 0) n !== null && yr(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && yr(n), t === 1) e.tag === 0 ? Ep(ud.bind(null, e)) : Yo(ud.bind(null, e)), xp(function() {
        (Be & 6) === 0 && ir();
      }), n = null;
      else {
        switch (no(r)) {
          case 1:
            n = Rr;
            break;
          case 4:
            n = Jl;
            break;
          case 16:
            n = Wa;
            break;
          case 536870912:
            n = eo;
            break;
          default:
            n = Wa;
        }
        n = bd(n, dd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function dd(e, t) {
    if (Fi = -1, qi = 0, (Be & 6) !== 0) throw Error(l(327));
    var n = e.callbackNode;
    if (na() && e.callbackNode !== n) return null;
    var r = Ya(e, e === wt ? Pt : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = zi(e, r);
    else {
      t = r;
      var a = Be;
      Be |= 2;
      var s = md();
      (wt !== e || Pt !== t) && (Un = null, ta = Ye() + 500, Mr(e, t));
      do
        try {
          Kp();
          break;
        } catch (_) {
          pd(e, _);
        }
      while (!0);
      qs(), Ii.current = s, Be = a, vt !== null ? t = 0 : (wt = null, Pt = 0, t = kt);
    }
    if (t !== 0) {
      if (t === 2 && (a = rs(e), a !== 0 && (r = a, t = $l(e, a))), t === 1) throw n = Ba, Mr(e, 0), pr(e, r), Vt(e, Ye()), n;
      if (t === 6) pr(e, r);
      else {
        if (a = e.current.alternate, (r & 30) === 0 && !Wp(a) && (t = zi(e, r), t === 2 && (s = rs(e), s !== 0 && (r = s, t = $l(e, s))), t === 1)) throw n = Ba, Mr(e, 0), pr(e, r), Vt(e, Ye()), n;
        switch (e.finishedWork = a, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(l(345));
          case 2:
            Lr(e, Ut, Un);
            break;
          case 3:
            if (pr(e, r), (r & 130023424) === r && (t = _l + 500 - Ye(), 10 < t)) {
              if (Ya(e, 0) !== 0) break;
              if (a = e.suspendedLanes, (a & r) !== r) {
                Bt(), e.pingedLanes |= e.suspendedLanes & a;
                break;
              }
              e.timeoutHandle = Ps(Lr.bind(null, e, Ut, Un), t);
              break;
            }
            Lr(e, Ut, Un);
            break;
          case 4:
            if (pr(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, a = -1; 0 < r; ) {
              var d = 31 - yn(r);
              s = 1 << d, d = t[d], d > a && (a = d), r &= ~s;
            }
            if (r = a, r = Ye() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Vp(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Ps(Lr.bind(null, e, Ut, Un), r);
              break;
            }
            Lr(e, Ut, Un);
            break;
          case 5:
            Lr(e, Ut, Un);
            break;
          default:
            throw Error(l(329));
        }
      }
    }
    return Vt(e, Ye()), e.callbackNode === n ? dd.bind(null, e) : null;
  }
  function $l(e, t) {
    var n = Oa;
    return e.current.memoizedState.isDehydrated && (Mr(e, t).flags |= 256), e = zi(e, t), e !== 2 && (t = Ut, Ut = n, t !== null && Sl(t)), e;
  }
  function Sl(e) {
    Ut === null ? Ut = e : Ut.push.apply(Ut, e);
  }
  function Wp(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var a = n[r], s = a.getSnapshot;
          a = a.value;
          try {
            if (!bn(s(), a)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function pr(e, t) {
    for (t &= ~kl, t &= ~Ai, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - yn(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function ud(e) {
    if ((Be & 6) !== 0) throw Error(l(327));
    na();
    var t = Ya(e, 0);
    if ((t & 1) === 0) return Vt(e, Ye()), null;
    var n = zi(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = rs(e);
      r !== 0 && (t = r, n = $l(e, r));
    }
    if (n === 1) throw n = Ba, Mr(e, 0), pr(e, t), Vt(e, Ye()), n;
    if (n === 6) throw Error(l(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Lr(e, Ut, Un), Vt(e, Ye()), null;
  }
  function Cl(e, t) {
    var n = Be;
    Be |= 1;
    try {
      return e(t);
    } finally {
      Be = n, Be === 0 && (ta = Ye() + 500, vi && ir());
    }
  }
  function Er(e) {
    dr !== null && dr.tag === 0 && (Be & 6) === 0 && na();
    var t = Be;
    Be |= 1;
    var n = pn.transition, r = We;
    try {
      if (pn.transition = null, We = 1, e) return e();
    } finally {
      We = r, pn.transition = n, Be = t, (Be & 6) === 0 && ir();
    }
  }
  function El() {
    en = ea.current, tt(ea);
  }
  function Mr(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, wp(n)), vt !== null) for (n = vt.return; n !== null; ) {
      var r = n;
      switch (As(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && mi();
          break;
        case 3:
          Zr(), tt(qt), tt(Tt), Qs();
          break;
        case 5:
          Gs(r);
          break;
        case 4:
          Zr();
          break;
        case 13:
          tt(it);
          break;
        case 19:
          tt(it);
          break;
        case 10:
          zs(r.type._context);
          break;
        case 22:
        case 23:
          El();
      }
      n = n.return;
    }
    if (wt = e, vt = e = mr(e.current, null), Pt = en = t, kt = 0, Ba = null, kl = Ai = Cr = 0, Ut = Oa = null, xr !== null) {
      for (t = 0; t < xr.length; t++) if (n = xr[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var a = r.next, s = n.pending;
        if (s !== null) {
          var d = s.next;
          s.next = a, r.next = d;
        }
        n.pending = r;
      }
      xr = null;
    }
    return e;
  }
  function pd(e, t) {
    do {
      var n = vt;
      try {
        if (qs(), Si.current = Li, Ci) {
          for (var r = st.memoizedState; r !== null; ) {
            var a = r.queue;
            a !== null && (a.pending = null), r = r.next;
          }
          Ci = !1;
        }
        if (Sr = 0, _t = bt = st = null, ja = !1, Ta = 0, bl.current = null, n === null || n.return === null) {
          kt = 1, Ba = t, vt = null;
          break;
        }
        e: {
          var s = e, d = n.return, _ = n, E = t;
          if (t = Pt, _.flags |= 32768, E !== null && typeof E == "object" && typeof E.then == "function") {
            var H = E, X = _, te = X.tag;
            if ((X.mode & 1) === 0 && (te === 0 || te === 11 || te === 15)) {
              var Z = X.alternate;
              Z ? (X.updateQueue = Z.updateQueue, X.memoizedState = Z.memoizedState, X.lanes = Z.lanes) : (X.updateQueue = null, X.memoizedState = null);
            }
            var ve = Dc(d);
            if (ve !== null) {
              ve.flags &= -257, Bc(ve, d, _, s, t), ve.mode & 1 && Ac(s, H, t), t = ve, E = H;
              var ke = t.updateQueue;
              if (ke === null) {
                var we = /* @__PURE__ */ new Set();
                we.add(E), t.updateQueue = we;
              } else ke.add(E);
              break e;
            } else {
              if ((t & 1) === 0) {
                Ac(s, H, t), Ml();
                break e;
              }
              E = Error(l(426));
            }
          } else if (rt && _.mode & 1) {
            var mt = Dc(d);
            if (mt !== null) {
              (mt.flags & 65536) === 0 && (mt.flags |= 256), Bc(mt, d, _, s, t), Os(Xr(E, _));
              break e;
            }
          }
          s = E = Xr(E, _), kt !== 4 && (kt = 2), Oa === null ? Oa = [s] : Oa.push(s), s = d;
          do {
            switch (s.tag) {
              case 3:
                s.flags |= 65536, t &= -t, s.lanes |= t;
                var B = Rc(s, E, t);
                lc(s, B);
                break e;
              case 1:
                _ = E;
                var P = s.type, O = s.stateNode;
                if ((s.flags & 128) === 0 && (typeof P.getDerivedStateFromError == "function" || O !== null && typeof O.componentDidCatch == "function" && (cr === null || !cr.has(O)))) {
                  s.flags |= 65536, t &= -t, s.lanes |= t;
                  var re = Ic(s, _, t);
                  lc(s, re);
                  break e;
                }
            }
            s = s.return;
          } while (s !== null);
        }
        vd(n);
      } catch (xe) {
        t = xe, vt === n && n !== null && (vt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function md() {
    var e = Ii.current;
    return Ii.current = Li, e === null ? Li : e;
  }
  function Ml() {
    (kt === 0 || kt === 3 || kt === 2) && (kt = 4), wt === null || (Cr & 268435455) === 0 && (Ai & 268435455) === 0 || pr(wt, Pt);
  }
  function zi(e, t) {
    var n = Be;
    Be |= 2;
    var r = md();
    (wt !== e || Pt !== t) && (Un = null, Mr(e, t));
    do
      try {
        Gp();
        break;
      } catch (a) {
        pd(e, a);
      }
    while (!0);
    if (qs(), Be = n, Ii.current = r, vt !== null) throw Error(l(261));
    return wt = null, Pt = 0, kt;
  }
  function Gp() {
    for (; vt !== null; ) fd(vt);
  }
  function Kp() {
    for (; vt !== null && !la(); ) fd(vt);
  }
  function fd(e) {
    var t = yd(e.alternate, e, en);
    e.memoizedProps = e.pendingProps, t === null ? vd(e) : vt = t, bl.current = null;
  }
  function vd(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Fp(n, t, en), n !== null) {
          vt = n;
          return;
        }
      } else {
        if (n = qp(n, t), n !== null) {
          n.flags &= 32767, vt = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          kt = 6, vt = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        vt = t;
        return;
      }
      vt = t = e;
    } while (t !== null);
    kt === 0 && (kt = 5);
  }
  function Lr(e, t, n) {
    var r = We, a = pn.transition;
    try {
      pn.transition = null, We = 1, Qp(e, t, n, r);
    } finally {
      pn.transition = a, We = r;
    }
    return null;
  }
  function Qp(e, t, n, r) {
    do
      na();
    while (dr !== null);
    if ((Be & 6) !== 0) throw Error(l(327));
    n = e.finishedWork;
    var a = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(l(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var s = n.lanes | n.childLanes;
    if (Lu(e, s), e === wt && (vt = wt = null, Pt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Bi || (Bi = !0, bd(Wa, function() {
      return na(), null;
    })), s = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || s) {
      s = pn.transition, pn.transition = null;
      var d = We;
      We = 1;
      var _ = Be;
      Be |= 4, bl.current = null, Hp(e, n), id(n, e), vp(Ms), Ja = !!Es, Ms = Es = null, e.current = n, Up(n), Ft(), Be = _, We = d, pn.transition = s;
    } else e.current = n;
    if (Bi && (Bi = !1, dr = e, Oi = a), s = e.pendingLanes, s === 0 && (cr = null), xu(n.stateNode), Vt(e, Ye()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) a = t[n], r(a.value, { componentStack: a.stack, digest: a.digest });
    if (Di) throw Di = !1, e = wl, wl = null, e;
    return (Oi & 1) !== 0 && e.tag !== 0 && na(), s = e.pendingLanes, (s & 1) !== 0 ? e === xl ? Fa++ : (Fa = 0, xl = e) : Fa = 0, ir(), null;
  }
  function na() {
    if (dr !== null) {
      var e = no(Oi), t = pn.transition, n = We;
      try {
        if (pn.transition = null, We = 16 > e ? 16 : e, dr === null) var r = !1;
        else {
          if (e = dr, dr = null, Oi = 0, (Be & 6) !== 0) throw Error(l(331));
          var a = Be;
          for (Be |= 4, ye = e.current; ye !== null; ) {
            var s = ye, d = s.child;
            if ((ye.flags & 16) !== 0) {
              var _ = s.deletions;
              if (_ !== null) {
                for (var E = 0; E < _.length; E++) {
                  var H = _[E];
                  for (ye = H; ye !== null; ) {
                    var X = ye;
                    switch (X.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Da(8, X, s);
                    }
                    var te = X.child;
                    if (te !== null) te.return = X, ye = te;
                    else for (; ye !== null; ) {
                      X = ye;
                      var Z = X.sibling, ve = X.return;
                      if (ed(X), X === H) {
                        ye = null;
                        break;
                      }
                      if (Z !== null) {
                        Z.return = ve, ye = Z;
                        break;
                      }
                      ye = ve;
                    }
                  }
                }
                var ke = s.alternate;
                if (ke !== null) {
                  var we = ke.child;
                  if (we !== null) {
                    ke.child = null;
                    do {
                      var mt = we.sibling;
                      we.sibling = null, we = mt;
                    } while (we !== null);
                  }
                }
                ye = s;
              }
            }
            if ((s.subtreeFlags & 2064) !== 0 && d !== null) d.return = s, ye = d;
            else e: for (; ye !== null; ) {
              if (s = ye, (s.flags & 2048) !== 0) switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  Da(9, s, s.return);
              }
              var B = s.sibling;
              if (B !== null) {
                B.return = s.return, ye = B;
                break e;
              }
              ye = s.return;
            }
          }
          var P = e.current;
          for (ye = P; ye !== null; ) {
            d = ye;
            var O = d.child;
            if ((d.subtreeFlags & 2064) !== 0 && O !== null) O.return = d, ye = O;
            else e: for (d = P; ye !== null; ) {
              if (_ = ye, (_.flags & 2048) !== 0) try {
                switch (_.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Ri(9, _);
                }
              } catch (xe) {
                ct(_, _.return, xe);
              }
              if (_ === d) {
                ye = null;
                break e;
              }
              var re = _.sibling;
              if (re !== null) {
                re.return = _.return, ye = re;
                break e;
              }
              ye = _.return;
            }
          }
          if (Be = a, ir(), Pn && typeof Pn.onPostCommitFiberRoot == "function") try {
            Pn.onPostCommitFiberRoot(Ga, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        We = n, pn.transition = t;
      }
    }
    return !1;
  }
  function hd(e, t, n) {
    t = Xr(n, t), t = Rc(e, t, 1), e = lr(e, t, 1), t = Bt(), e !== null && (da(e, 1, t), Vt(e, t));
  }
  function ct(e, t, n) {
    if (e.tag === 3) hd(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        hd(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (cr === null || !cr.has(r))) {
          e = Xr(n, e), e = Ic(t, e, 1), t = lr(t, e, 1), e = Bt(), t !== null && (da(t, 1, e), Vt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Yp(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Bt(), e.pingedLanes |= e.suspendedLanes & n, wt === e && (Pt & n) === n && (kt === 4 || kt === 3 && (Pt & 130023424) === Pt && 500 > Ye() - _l ? Mr(e, 0) : kl |= n), Vt(e, t);
  }
  function gd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Qa, Qa <<= 1, (Qa & 130023424) === 0 && (Qa = 4194304)));
    var n = Bt();
    e = qn(e, t), e !== null && (da(e, t, n), Vt(e, n));
  }
  function Zp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), gd(e, n);
  }
  function Xp(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, a = e.memoizedState;
        a !== null && (n = a.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(l(314));
    }
    r !== null && r.delete(t), gd(e, n);
  }
  var yd;
  yd = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || qt.current) Ht = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Ht = !1, Op(e, t, n);
      Ht = (e.flags & 131072) !== 0;
    }
    else Ht = !1, rt && (t.flags & 1048576) !== 0 && Zo(t, gi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        ji(e, t), e = t.pendingProps;
        var a = Ur(t, Tt.current);
        Yr(t, n), a = Xs(null, t, r, e, a, n);
        var s = Js();
        return t.flags |= 1, typeof a == "object" && a !== null && typeof a.render == "function" && a.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, zt(r) ? (s = !0, fi(t)) : s = !1, t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, Vs(t), a.updater = Pi, t.stateNode = a, a._reactInternals = t, il(t, r, e, n), t = cl(null, t, r, !0, s, n)) : (t.tag = 0, rt && s && Is(t), Dt(null, t, a, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (ji(e, t), e = t.pendingProps, a = r._init, r = a(r._payload), t.type = r, a = t.tag = em(r), e = _n(r, e), a) {
            case 0:
              t = ol(null, t, r, e, n);
              break e;
            case 1:
              t = Uc(null, t, r, e, n);
              break e;
            case 11:
              t = Oc(null, t, r, e, n);
              break e;
            case 14:
              t = Fc(null, t, r, _n(r.type, e), n);
              break e;
          }
          throw Error(l(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : _n(r, a), ol(e, t, r, a, n);
      case 1:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : _n(r, a), Uc(e, t, r, a, n);
      case 3:
        e: {
          if (Vc(t), e === null) throw Error(l(387));
          r = t.pendingProps, s = t.memoizedState, a = s.element, sc(e, t), xi(t, r, null, n);
          var d = t.memoizedState;
          if (r = d.element, s.isDehydrated) if (s = { element: r, isDehydrated: !1, cache: d.cache, pendingSuspenseBoundaries: d.pendingSuspenseBoundaries, transitions: d.transitions }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
            a = Xr(Error(l(423)), t), t = Wc(e, t, r, n, a);
            break e;
          } else if (r !== a) {
            a = Xr(Error(l(424)), t), t = Wc(e, t, r, n, a);
            break e;
          } else for (Jt = nr(t.stateNode.containerInfo.firstChild), Xt = t, rt = !0, kn = null, n = ac(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Gr(), r === a) {
              t = Hn(e, t, n);
              break e;
            }
            Dt(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return cc(t), e === null && Bs(t), r = t.type, a = t.pendingProps, s = e !== null ? e.memoizedProps : null, d = a.children, Ls(r, a) ? d = null : s !== null && Ls(r, s) && (t.flags |= 32), Hc(e, t), Dt(e, t, d, n), t.child;
      case 6:
        return e === null && Bs(t), null;
      case 13:
        return Gc(e, t, n);
      case 4:
        return Ws(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Kr(t, null, r, n) : Dt(e, t, r, n), t.child;
      case 11:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : _n(r, a), Oc(e, t, r, a, n);
      case 7:
        return Dt(e, t, t.pendingProps, n), t.child;
      case 8:
        return Dt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Dt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, a = t.pendingProps, s = t.memoizedProps, d = a.value, Xe(ki, r._currentValue), r._currentValue = d, s !== null) if (bn(s.value, d)) {
            if (s.children === a.children && !qt.current) {
              t = Hn(e, t, n);
              break e;
            }
          } else for (s = t.child, s !== null && (s.return = t); s !== null; ) {
            var _ = s.dependencies;
            if (_ !== null) {
              d = s.child;
              for (var E = _.firstContext; E !== null; ) {
                if (E.context === r) {
                  if (s.tag === 1) {
                    E = zn(-1, n & -n), E.tag = 2;
                    var H = s.updateQueue;
                    if (H !== null) {
                      H = H.shared;
                      var X = H.pending;
                      X === null ? E.next = E : (E.next = X.next, X.next = E), H.pending = E;
                    }
                  }
                  s.lanes |= n, E = s.alternate, E !== null && (E.lanes |= n), Hs(
                    s.return,
                    n,
                    t
                  ), _.lanes |= n;
                  break;
                }
                E = E.next;
              }
            } else if (s.tag === 10) d = s.type === t.type ? null : s.child;
            else if (s.tag === 18) {
              if (d = s.return, d === null) throw Error(l(341));
              d.lanes |= n, _ = d.alternate, _ !== null && (_.lanes |= n), Hs(d, n, t), d = s.sibling;
            } else d = s.child;
            if (d !== null) d.return = s;
            else for (d = s; d !== null; ) {
              if (d === t) {
                d = null;
                break;
              }
              if (s = d.sibling, s !== null) {
                s.return = d.return, d = s;
                break;
              }
              d = d.return;
            }
            s = d;
          }
          Dt(e, t, a.children, n), t = t.child;
        }
        return t;
      case 9:
        return a = t.type, r = t.pendingProps.children, Yr(t, n), a = dn(a), r = r(a), t.flags |= 1, Dt(e, t, r, n), t.child;
      case 14:
        return r = t.type, a = _n(r, t.pendingProps), a = _n(r.type, a), Fc(e, t, r, a, n);
      case 15:
        return qc(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : _n(r, a), ji(e, t), t.tag = 1, zt(r) ? (e = !0, fi(t)) : e = !1, Yr(t, n), jc(t, r, a), il(t, r, a, n), cl(null, t, r, !0, e, n);
      case 19:
        return Qc(e, t, n);
      case 22:
        return zc(e, t, n);
    }
    throw Error(l(156, t.tag));
  };
  function bd(e, t) {
    return Tr(e, t);
  }
  function Jp(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function mn(e, t, n, r) {
    return new Jp(e, t, n, r);
  }
  function Ll(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function em(e) {
    if (typeof e == "function") return Ll(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === V) return 11;
      if (e === Ee) return 14;
    }
    return 2;
  }
  function mr(e, t) {
    var n = e.alternate;
    return n === null ? (n = mn(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Hi(e, t, n, r, a, s) {
    var d = 2;
    if (r = e, typeof e == "function") Ll(e) && (d = 1);
    else if (typeof e == "string") d = 5;
    else e: switch (e) {
      case D:
        return Pr(n.children, a, s, t);
      case U:
        d = 8, a |= 8;
        break;
      case F:
        return e = mn(12, n, t, a | 2), e.elementType = F, e.lanes = s, e;
      case ee:
        return e = mn(13, n, t, a), e.elementType = ee, e.lanes = s, e;
      case ge:
        return e = mn(19, n, t, a), e.elementType = ge, e.lanes = s, e;
      case ce:
        return Ui(n, a, s, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case oe:
            d = 10;
            break e;
          case N:
            d = 9;
            break e;
          case V:
            d = 11;
            break e;
          case Ee:
            d = 14;
            break e;
          case be:
            d = 16, r = null;
            break e;
        }
        throw Error(l(130, e == null ? e : typeof e, ""));
    }
    return t = mn(d, n, t, a), t.elementType = e, t.type = r, t.lanes = s, t;
  }
  function Pr(e, t, n, r) {
    return e = mn(7, e, r, t), e.lanes = n, e;
  }
  function Ui(e, t, n, r) {
    return e = mn(22, e, r, t), e.elementType = ce, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Pl(e, t, n) {
    return e = mn(6, e, null, t), e.lanes = n, e;
  }
  function Nl(e, t, n) {
    return t = mn(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function tm(e, t, n, r, a) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = as(0), this.expirationTimes = as(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = as(0), this.identifierPrefix = r, this.onRecoverableError = a, this.mutableSourceEagerHydrationData = null;
  }
  function jl(e, t, n, r, a, s, d, _, E) {
    return e = new tm(e, t, n, _, E), t === 1 ? (t = 1, s === !0 && (t |= 8)) : t = 0, s = mn(3, null, null, t), e.current = s, s.stateNode = e, s.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Vs(s), e;
  }
  function nm(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: S, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function kd(e) {
    if (!e) return ar;
    e = e._reactInternals;
    e: {
      if (Ln(e) !== e || e.tag !== 1) throw Error(l(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (zt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(l(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (zt(n)) return Ko(e, n, t);
    }
    return t;
  }
  function _d(e, t, n, r, a, s, d, _, E) {
    return e = jl(n, r, !0, e, a, s, d, _, E), e.context = kd(null), n = e.current, r = Bt(), a = ur(n), s = zn(r, a), s.callback = t ?? null, lr(n, s, a), e.current.lanes = a, da(e, a, r), Vt(e, r), e;
  }
  function Vi(e, t, n, r) {
    var a = t.current, s = Bt(), d = ur(a);
    return n = kd(n), t.context === null ? t.context = n : t.pendingContext = n, t = zn(s, d), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = lr(a, t, d), e !== null && ($n(e, a, d, s), wi(e, a, d)), d;
  }
  function Wi(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function wd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Tl(e, t) {
    wd(e, t), (e = e.alternate) && wd(e, t);
  }
  function rm() {
    return null;
  }
  var xd = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Rl(e) {
    this._internalRoot = e;
  }
  Gi.prototype.render = Rl.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(l(409));
    Vi(e, t, null, null);
  }, Gi.prototype.unmount = Rl.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Er(function() {
        Vi(null, e, null, null);
      }), t[Dn] = null;
    }
  };
  function Gi(e) {
    this._internalRoot = e;
  }
  Gi.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = io();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Jn.length && t !== 0 && t < Jn[n].priority; n++) ;
      Jn.splice(n, 0, e), n === 0 && oo(e);
    }
  };
  function Il(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Ki(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function $d() {
  }
  function am(e, t, n, r, a) {
    if (a) {
      if (typeof r == "function") {
        var s = r;
        r = function() {
          var H = Wi(d);
          s.call(H);
        };
      }
      var d = _d(t, r, e, 0, null, !1, !1, "", $d);
      return e._reactRootContainer = d, e[Dn] = d.current, $a(e.nodeType === 8 ? e.parentNode : e), Er(), d;
    }
    for (; a = e.lastChild; ) e.removeChild(a);
    if (typeof r == "function") {
      var _ = r;
      r = function() {
        var H = Wi(E);
        _.call(H);
      };
    }
    var E = jl(e, 0, !1, null, null, !1, !1, "", $d);
    return e._reactRootContainer = E, e[Dn] = E.current, $a(e.nodeType === 8 ? e.parentNode : e), Er(function() {
      Vi(t, E, n, r);
    }), E;
  }
  function Qi(e, t, n, r, a) {
    var s = n._reactRootContainer;
    if (s) {
      var d = s;
      if (typeof a == "function") {
        var _ = a;
        a = function() {
          var E = Wi(d);
          _.call(E);
        };
      }
      Vi(t, d, e, a);
    } else d = am(n, t, e, a, r);
    return Wi(d);
  }
  ro = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = ca(t.pendingLanes);
          n !== 0 && (is(t, n | 1), Vt(t, Ye()), (Be & 6) === 0 && (ta = Ye() + 500, ir()));
        }
        break;
      case 13:
        Er(function() {
          var r = qn(e, 1);
          if (r !== null) {
            var a = Bt();
            $n(r, e, 1, a);
          }
        }), Tl(e, 1);
    }
  }, ss = function(e) {
    if (e.tag === 13) {
      var t = qn(e, 134217728);
      if (t !== null) {
        var n = Bt();
        $n(t, e, 134217728, n);
      }
      Tl(e, 134217728);
    }
  }, ao = function(e) {
    if (e.tag === 13) {
      var t = ur(e), n = qn(e, t);
      if (n !== null) {
        var r = Bt();
        $n(n, e, t, r);
      }
      Tl(e, t);
    }
  }, io = function() {
    return We;
  }, so = function(e, t) {
    var n = We;
    try {
      return We = e, t();
    } finally {
      We = n;
    }
  }, ae = function(e, t, n) {
    switch (t) {
      case "input":
        if (ut(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var a = pi(r);
              if (!a) throw Error(l(90));
              se(r), ut(r, a);
            }
          }
        }
        break;
      case "textarea":
        Oe(e, n);
        break;
      case "select":
        t = n.value, t != null && ze(e, !!n.multiple, t, !1);
    }
  }, En = Cl, hn = Er;
  var im = { usingClientEntryPoint: !1, Events: [Ea, zr, pi, ot, Yt, Cl] }, qa = { findFiberByHostInstance: br, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, sm = { bundleType: qa.bundleType, version: qa.version, rendererPackageName: qa.rendererPackageName, rendererConfig: qa.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: j.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = jr(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: qa.findFiberByHostInstance || rm, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Yi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Yi.isDisabled && Yi.supportsFiber) try {
      Ga = Yi.inject(sm), Pn = Yi;
    } catch {
    }
  }
  return Wt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = im, Wt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Il(t)) throw Error(l(200));
    return nm(e, t, null, n);
  }, Wt.createRoot = function(e, t) {
    if (!Il(e)) throw Error(l(299));
    var n = !1, r = "", a = xd;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (a = t.onRecoverableError)), t = jl(e, 1, !1, null, null, n, !1, r, a), e[Dn] = t.current, $a(e.nodeType === 8 ? e.parentNode : e), new Rl(t);
  }, Wt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(l(188)) : (e = Object.keys(e).join(","), Error(l(268, e)));
    return e = jr(t), e = e === null ? null : e.stateNode, e;
  }, Wt.flushSync = function(e) {
    return Er(e);
  }, Wt.hydrate = function(e, t, n) {
    if (!Ki(t)) throw Error(l(200));
    return Qi(null, e, t, !0, n);
  }, Wt.hydrateRoot = function(e, t, n) {
    if (!Il(e)) throw Error(l(405));
    var r = n != null && n.hydratedSources || null, a = !1, s = "", d = xd;
    if (n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onRecoverableError !== void 0 && (d = n.onRecoverableError)), t = _d(t, null, e, 1, n ?? null, a, !1, s, d), e[Dn] = t.current, $a(e), r) for (e = 0; e < r.length; e++) n = r[e], a = n._getVersion, a = a(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, a] : t.mutableSourceEagerHydrationData.push(
      n,
      a
    );
    return new Gi(t);
  }, Wt.render = function(e, t, n) {
    if (!Ki(t)) throw Error(l(200));
    return Qi(null, e, t, !1, n);
  }, Wt.unmountComponentAtNode = function(e) {
    if (!Ki(e)) throw Error(l(40));
    return e._reactRootContainer ? (Er(function() {
      Qi(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Dn] = null;
      });
    }), !0) : !1;
  }, Wt.unstable_batchedUpdates = Cl, Wt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Ki(n)) throw Error(l(200));
    if (e == null || e._reactInternals === void 0) throw Error(l(38));
    return Qi(e, t, n, !1, r);
  }, Wt.version = "18.3.1-next-f1338f8080-20240426", Wt;
}
var jd;
function vm() {
  if (jd) return Bl.exports;
  jd = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (u) {
        console.error(u);
      }
  }
  return i(), Bl.exports = fm(), Bl.exports;
}
var Td;
function hm() {
  if (Td) return Zi;
  Td = 1;
  var i = vm();
  return Zi.createRoot = i.createRoot, Zi.hydrateRoot = i.hydrateRoot, Zi;
}
var uu = hm();
const me = {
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
async function J(i, u = {}) {
  const l = {
    credentials: "same-origin",
    headers: {},
    ...u
  };
  l.body && !(l.body instanceof FormData) && (l.headers["Content-Type"] = "application/json", typeof l.body != "string" && (l.body = JSON.stringify(l.body)));
  const f = await fetch(i, l), m = f.headers.get("content-type") || "";
  let o = null;
  if (m.includes("application/json") ? o = await f.json() : f.ok || (o = { detail: await f.text() }), !f.ok) {
    const h = gm(o, f.status), $ = new Error(h);
    throw $.status = f.status, $.data = o, $;
  }
  return o;
}
function gm(i, u) {
  return i ? typeof i.detail == "string" ? i.detail : Array.isArray(i.detail) ? i.detail.map((l) => {
    const f = Array.isArray(l.loc) ? l.loc.slice(1).join(".") : "";
    return f ? `${f}: ${l.msg}` : l.msg;
  }).join(" | ") : `Request failed (HTTP ${u})` : `Request failed (HTTP ${u})`;
}
async function Wn(i, u, l = null, f = null) {
  const m = new FormData();
  return m.append("file", i), m.append("visibility", u), l && m.append("access_scope_type", l), f && m.append("access_scope_id", String(f)), J("/api/files/upload", { method: "POST", body: m });
}
async function vr() {
  try {
    const i = await J("/api/orders/settings/public");
    me.publicSettings = i;
  } catch {
  }
  try {
    const i = await J("/api/auth/me");
    me.user = i.user, me.profiles = i.profiles || {}, me.verifications = i.verifications || [], me.unreadNotifications = i.unread_notifications || 0;
  } catch {
    me.user = null, me.profiles = {}, me.verifications = [], me.unreadNotifications = 0;
  }
}
function St(...i) {
  return !me.user || !Array.isArray(me.user.roles) ? !1 : i.some((u) => me.user.roles.includes(u));
}
const ym = {
  identity_verified: "Identity verified",
  vehicle_documents_reviewed: "Vehicle documents reviewed",
  ownership_evidence_reviewed: "Ownership evidence reviewed",
  business_verified: "Business verified",
  address_reviewed: "Address reviewed",
  authorized_dealer: "Authorized dealer"
}, pu = "autosphere_favorites_v1", mu = "autosphere_bike_compare_v1", aa = 3;
function Ql() {
  try {
    const i = localStorage.getItem(pu), u = i ? JSON.parse(i) : [];
    return Array.isArray(u) ? u.map(Number) : [];
  } catch {
    return [];
  }
}
function fu(i) {
  const u = Number(i), l = new Set(Ql());
  let f = !1;
  l.has(u) ? l.delete(u) : (l.add(u), f = !0);
  try {
    localStorage.setItem(pu, JSON.stringify([...l]));
  } catch {
  }
  return f;
}
function nn() {
  try {
    const i = localStorage.getItem(mu), u = i ? JSON.parse(i) : [];
    return Array.isArray(u) ? [...new Set(u.map(Number).filter((l) => Number.isFinite(l) && l > 0))].slice(0, aa) : [];
  } catch {
    return [];
  }
}
function Vn(i) {
  const u = [...new Set(i.map(Number).filter((l) => Number.isFinite(l) && l > 0))].slice(0, aa);
  try {
    localStorage.setItem(mu, JSON.stringify(u));
  } catch {
  }
  return window.dispatchEvent(new CustomEvent("autosphere:compare-change", { detail: { ids: u } })), u;
}
function Ji(i) {
  const u = Number(i), l = nn();
  return l.includes(u) ? { selected: !1, limitHit: !1, ids: Vn(l.filter((o) => o !== u)) } : l.length >= aa ? { selected: !1, limitHit: !0, ids: l } : { selected: !0, limitHit: !1, ids: Vn([...l, u]) };
}
function bm() {
  return Vn([]);
}
function c(i) {
  return i == null ? "" : String(i).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function ql(i, u = "") {
  const l = String(i ?? ""), f = String(u || "").trim();
  if (!f) return c(l);
  const m = l.toLowerCase().indexOf(f.toLowerCase());
  if (m === -1) return c(l);
  const o = l.slice(0, m), h = l.slice(m, m + f.length), $ = l.slice(m + f.length);
  return `${c(o)}<mark class="hs-mark">${c(h)}</mark>${c($)}`;
}
function he(i) {
  return i == null || Number.isNaN(Number(i)) ? "—" : "₹" + Number(i).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}
function Nt(i) {
  return i == null ? "—" : Number(i).toLocaleString("en-IN") + " km";
}
function vn(i) {
  return i ? String(i).slice(0, 10) : "—";
}
function Ve(i, u = "info", l = "•") {
  return `<span class="badge badge-${c(u)}"><span aria-hidden="true">${c(l)}</span> ${c(i)}</span>`;
}
function dt(i) {
  const u = String(i || "").toLowerCase();
  return u === "confirmed_fit" ? Ve(u.replaceAll("_", " "), "accent", "✓") : ["approved", "completed", "confirmed_simulated", "simulated_paid", "simulated_settled", "buy", "good", "valid", "accepted", "resolved"].includes(u) ? Ve(u.replaceAll("_", " "), "success", "✓") : ["pending_review", "pending", "due_soon", "negotiate", "fair", "attention", "possible_match", "quoted", "countered", "in_progress", "assigned", "partner_accepted", "scheduled", "submitted", "reopened"].includes(u) ? Ve(u.replaceAll("_", " "), "warn", "◐") : ["rejected", "avoid", "overdue", "expired", "expiring_soon", "critical", "cancelled", "partner_rejected", "blocked", "revoked", "attention_required", "revision_required"].includes(u) ? Ve(u.replaceAll("_", " "), "danger", "!") : Ve(u.replaceAll("_", " "), "info", "•");
}
function vu(i = []) {
  return !i || i.length === 0 ? Ve("No verified badges yet", "warn", "○") : i.map((u) => Ve(ym[u] || u.replaceAll("_", " "), "accent", "✓")).join(" ");
}
function Nr() {
  return `
    <svg width="160" height="86" viewBox="0 0 120 72" fill="none" aria-hidden="true">
      <circle cx="28" cy="50" r="14" stroke="var(--muted)" stroke-width="3.2"/>
      <circle cx="92" cy="50" r="14" stroke="var(--muted)" stroke-width="3.2"/>
      <path d="M28 50L48 28H72L92 50M54 28L46 18H36M72 28L78 18H88" stroke="var(--accent)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
}
function Yl(i, u = {}) {
  var y, A, q;
  const { highlightQuery: l = "", extraClass: f = "" } = u, m = i.vehicle, o = i.gallery && i.gallery.length ? `<img src="${c(i.gallery[0].url)}" alt="${c(m.year + " " + m.make + " " + m.model)}" loading="lazy" decoding="async" />` : Nr(), $ = Ql().includes(Number(i.id)), g = nn().includes(Number(i.id)), b = ((y = i.seller) == null ? void 0 : y.verified_badges) || [], v = b.length ? `${b.length} verified check${b.length > 1 ? "s" : ""}` : ((A = i.seller) == null ? void 0 : A.seller_type) === "dealer" ? "Dealer listing" : "Private owner", I = i.approved_inspection ? `<span class="badge-360 is-ppi" title="Approved PPI Report">✓ PPI ${c(i.approved_inspection.recommendation)}</span>` : "", w = i.is_demo ? '<span class="badge-360 is-demo">DEMO</span>' : "";
  return `
    <article class="other-card ${c(f)}" data-listing-id="${i.id}">
      <div class="other-photo">${o}</div>
      <div class="other-body essai-carte">
        <div class="essai-tete">
          <div class="essai-titre">
            <h3>
              <a class="card-link" href="/listings/${i.id}" data-link>
                ${ql(`${m.make} ${m.model}`, l)}
              </a>
            </h3>
            <p class="essai-lieu">
              <span>${ql(m.city || "India", l)}${m.variant ? ` · ${ql(m.variant, l)}` : ""}</span>
              ${I}
              ${w}
            </p>
          </div>
          <div class="card-actions">
            <button
              type="button"
              class="card-act card-compare-btn"
              data-compare-id="${i.id}"
              aria-pressed="${g ? "true" : "false"}"
              title="${g ? "Remove from comparison" : "Add motorcycle to comparison"}"
            >
              ${g ? "✓ Compare" : "+ Compare"}
            </button>
            <button
              type="button"
              class="card-act card-signet"
              data-fav-id="${i.id}"
              aria-label="Save to favorites"
              aria-pressed="${$ ? "true" : "false"}"
              title="${$ ? "Saved" : "Save motorcycle"}"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3.2l2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6-4.4-4.3 6.1-.9z"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="other-infos">
          <dl>
            <div><dd>${c(m.year)}</dd><dt>Year</dt></div>
            <div><dd>${Nt(m.odometer_km)}</dd><dt>Odometer</dt></div>
            <div><dd>${c(m.engine_spec || m.fuel_type)} · ${c(m.transmission)}</dd><dt>Engine</dt></div>
            <div><dd>${c(v)}</dd><dt>Verification</dt></div>
          </dl>

          <div class="essai-pied">
            <div>
              <p class="other-price">${he(i.asking_price)}</p>
              <span class="small-text muted">${i.negotiable ? "Negotiable" : "Fixed price"} · ${c(((q = i.seller) == null ? void 0 : q.display_name) || "Seller")}</span>
            </div>
            <a class="card-contact" href="/listings/${i.id}" data-link>Inspect →</a>
          </div>
        </div>
      </div>
    </article>`;
}
function es(i = document) {
  const u = nn();
  i.querySelectorAll("[data-compare-id]").forEach((l) => {
    const f = u.includes(Number(l.dataset.compareId));
    l.setAttribute("aria-pressed", f ? "true" : "false"), l.textContent = f ? "✓ Compare" : "+ Compare", l.title = f ? "Remove from comparison" : "Add motorcycle to comparison";
  });
}
function Zl(i) {
  i && (es(i), i.querySelectorAll("[data-compare-id]").forEach((u) => {
    u.addEventListener("click", (l) => {
      if (l.preventDefault(), l.stopPropagation(), Ji(u.dataset.compareId).limitHit) {
        G(`Compare up to ${aa} motorcycles at once. Remove one first.`, "error");
        return;
      }
      es(document);
    });
  }));
}
function Xl(i) {
  i && i.querySelectorAll("[data-fav-id]").forEach((u) => {
    u.addEventListener("click", (l) => {
      l.preventDefault(), l.stopPropagation();
      const f = fu(u.dataset.favId);
      u.setAttribute("aria-pressed", f ? "true" : "false"), u.title = f ? "Saved" : "Save motorcycle", G(f ? "Added to saved motorcycles." : "Removed from saved motorcycles.", "info");
    });
  });
}
function km(i = "bike", u = "") {
  const l = [
    { id: "engine", label: "Engine", x: 65, y: 55, w: 72, h: 42 },
    { id: "filters_fluids", label: "Filters & Fluids", x: 148, y: 55, w: 86, h: 42 },
    { id: "transmission", label: "Chain & Gearbox", x: 245, y: 55, w: 94, h: 42 },
    { id: "brakes", label: "Brakes", x: 65, y: 112, w: 78, h: 42 },
    { id: "suspension", label: "Suspension", x: 155, y: 112, w: 86, h: 42 },
    { id: "electrical", label: "Electrical", x: 252, y: 112, w: 78, h: 42 },
    { id: "body", label: "Fairing & Body", x: 344, y: 82, w: 92, h: 46 }
  ], f = "Interactive Motorcycle System Explorer", m = l.map((o) => {
    const h = u === o.id;
    return `
        <g class="diagram-zone ${h ? "active" : ""}" data-zone="${o.id}" tabindex="0" role="button" aria-label="Filter ${o.label} parts">
          <rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" rx="5"
                fill="${h ? "var(--accent)" : "var(--surface)"}"
                stroke="${h ? "var(--accent)" : "var(--border-strong)"}" stroke-width="${h ? "2" : "1.2"}"/>
          <text x="${o.x + o.w / 2}" y="${o.y + o.h / 2 + 4}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${h ? "#ffffff" : "var(--ink)"}">${o.label}</text>
        </g>`;
  }).join("");
  return `
    <div class="diagram-box">
      <div class="flex-between" style="margin-bottom:10px;">
        <strong style="color:var(--heading-ink);">${c(f)}</strong>
        <button type="button" class="btn btn-ghost btn-sm" data-zone="">Clear zone filter</button>
      </div>
      <svg viewBox="0 0 460 180" width="100%" style="max-height:205px;display:block;background:var(--bg);border-radius:6px;border:1px solid var(--border);" role="img" aria-label="${c(f)}">
        <rect x="20" y="25" width="420" height="140" rx="16" fill="var(--surface-alt)" stroke="var(--border-strong)" stroke-dasharray="5 4"/>
        <text x="230" y="42" text-anchor="middle" font-size="10.5" letter-spacing="1.2" fill="var(--muted)">2-WHEELER SYSTEM ZONES (CLICK TO FILTER)</text>
        ${m}
      </svg>
    </div>`;
}
function _m(i = {}) {
  const u = Object.entries(i);
  if (!u.length)
    return '<p class="small-text muted">No expense records logged yet to chart.</p>';
  const l = Math.max(...u.map(([, o]) => Number(o)), 1), f = u.map(([o, h], $) => {
    const g = $ * 32 + 12, b = Math.max(10, Math.round(Number(h) / l * 210));
    return `
        <text x="4" y="${g + 14}" font-size="11" fill="var(--muted)" font-weight="500">${c(o.toUpperCase())}</text>
        <rect x="108" y="${g}" width="${b}" height="18" rx="3" fill="var(--accent)"/>
        <text x="${116 + b}" y="${g + 13}" font-size="11" fill="var(--ink)" font-weight="500">${c(he(h))}</text>`;
  }).join("");
  return `<svg viewBox="0 0 420 ${u.length * 32 + 18}" width="100%" role="img" aria-label="Ownership expense breakdown chart">${f}</svg>`;
}
function G(i, u = "info") {
  const l = document.getElementById("toast-region");
  if (!l) return;
  const f = document.createElement("div");
  f.className = `toast ${u}`, f.textContent = i, l.appendChild(f), setTimeout(() => {
    f.remove();
  }, 4200);
}
let Ha = null;
function ft(i, u, l = null) {
  const f = document.getElementById("modal-root"), m = document.getElementById("modal-title"), o = document.getElementById("modal-body");
  !f || !m || !o || (f.classList.contains("hidden") && document.activeElement instanceof HTMLElement && (Ha = document.activeElement), m.textContent = i, o.innerHTML = u, f.classList.remove("hidden"), l && l(o), requestAnimationFrame(() => {
    const h = o.querySelector("input:not([type='hidden']):not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), a[href]") || document.getElementById("modal-close-btn");
    h == null || h.focus({ preventScroll: !0 });
  }));
}
function at() {
  const i = document.getElementById("modal-root");
  i && i.classList.add("hidden"), Ha && Ha.isConnected && Ha.focus({ preventScroll: !0 }), Ha = null;
}
function Gt(i, u, l = "") {
  return `
    <div class="state-box">
      <h3 class="h3">${c(i)}</h3>
      <p class="muted">${c(u)}</p>
      ${l}
    </div>`;
}
function ns(i) {
  return `
    <div class="alert alert-danger">
      <h2 class="h3">Permission Denied</h2>
      <p>Your account does not currently have access to this workspace (requires: <strong>${c(i)}</strong>).</p>
      <a href="/account" data-link class="btn btn-secondary btn-sm">Go to Account</a>
    </div>`;
}
function rn() {
  const i = `${window.location.pathname}${window.location.search}`;
  return i && i !== "/account" ? `/account?next=${encodeURIComponent(i)}` : "/account";
}
async function Ke(i, u) {
  const l = (i == null ? void 0 : i.tagName) === "FORM" ? i.querySelector('button[type="submit"], input[type="submit"]') : i;
  if (l != null && l.disabled) return;
  const f = l ? l.textContent : "";
  l && (l.disabled = !0, l.dataset.origLabel = f, l.textContent && (l.textContent = "Working…"));
  try {
    return await u();
  } finally {
    l && (l.disabled = !1, l.textContent = l.dataset.origLabel ?? f);
  }
}
function Rd() {
  const i = new URLSearchParams(window.location.search).get("next") || "";
  return i.startsWith("/") && !i.startsWith("//") && i !== "/account" ? i : "/account";
}
function Id(i) {
  try {
    const u = JSON.parse(i || "[]");
    return Array.isArray(u) ? u : [];
  } catch {
    return [];
  }
}
async function Xi(i, u) {
  if (!me.user) {
    i.innerHTML = `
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
          ${me.publicSettings.enable_demo_role_hint ? `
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
    `, i.querySelectorAll(".fill-user-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const v = document.getElementById("login-email"), I = document.getElementById("login-pass");
        v && (v.value = b.dataset.u), I == null || I.focus();
      });
    });
    const $ = document.getElementById("login-form");
    $.addEventListener("submit", (b) => {
      b.preventDefault(), Ke($, async () => {
        const v = new FormData($);
        try {
          await J("/api/auth/login", {
            method: "POST",
            body: { email: v.get("email"), password: v.get("password") }
          }), await vr(), u(), G("Signed in successfully!", "success"), window.appNavigate(Rd());
        } catch (I) {
          G(I.message, "error");
        }
      });
    });
    const g = document.getElementById("register-form");
    g.addEventListener("submit", (b) => {
      b.preventDefault(), Ke(g, async () => {
        const v = new FormData(g);
        try {
          await J("/api/auth/register", {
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
          }), await vr(), u(), G("Account created and signed in!", "success"), window.appNavigate(Rd());
        } catch (I) {
          G(I.message, "error");
        }
      });
    });
    return;
  }
  const l = me.user, f = me.profiles.garage_partner, m = me.profiles.dealer;
  let o = [], h = [];
  try {
    const [$, g] = await Promise.all([
      J("/api/orders"),
      J("/api/auth/notifications")
    ]);
    o = $.orders || [], h = g.notifications || [];
  } catch {
  }
  i.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Member Profile &amp; Trust</span>
        <h1 class="h1" style="margin-top:10px;">${c(l.full_name)}</h1>
        <p class="muted">${c(l.email)} • Roles: ${l.roles.map(($) => Ve($, "info", "•")).join(" ")}</p>
        <div class="flex-row" style="margin-top:10px;">${vu(l.verified_badges)}</div>
      </div>
      <button type="button" id="btn-logout" class="btn btn-secondary">Sign Out</button>
    </div>

    <div class="grid grid-2 section-block">
      <form id="profile-form" class="card form-grid">
        <h2 class="h2 full">Profile &amp; Partner Capabilities</h2>
        <div class="field"><label>Full Name</label><input name="full_name" value="${c(l.full_name)}" required /></div>
        <div class="field"><label>City</label><input name="city" value="${c(l.city || "")}" /></div>
        <div class="field"><label>State</label><input name="state" value="${c(l.state || "")}" /></div>
        <div class="field"><label>Update Phone (masked)</label><input name="phone" placeholder="Leave blank to keep ${c(l.phone_masked || "unset")}" /></div>
        ${m ? `
          <div class="field"><label>Business Name</label><input name="business_name" value="${c(m.business_name)}" /></div>
          <div class="field"><label>GSTIN Reference</label><input name="gstin_ref" value="${c(m.gstin_ref || "")}" /></div>
        ` : ""}
        ${f ? `
          <div class="field"><label>Workshop Name</label><input name="workshop_name" value="${c(f.workshop_name)}" /></div>
          <div class="field">
            <label>Availability</label>
            <select name="availability_status">
              <option value="available" ${f.availability_status === "available" ? "selected" : ""}>Available</option>
              <option value="busy" ${f.availability_status === "busy" ? "selected" : ""}>Busy</option>
              <option value="unavailable" ${f.availability_status === "unavailable" ? "selected" : ""}>Unavailable</option>
            </select>
          </div>
          <div class="field"><label>Capabilities (comma-separated)</label><input name="capabilities" value="${c(Id(f.capabilities_json).join(", "))}" /></div>
          <div class="field"><label>Service Areas (comma-separated)</label><input name="service_areas" value="${c(Id(f.service_areas_json).join(", "))}" /></div>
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
          ${me.verifications.map(($) => `<div class="small-text">${c($.badge_type)} — ${dt($.status)} ${$.review_notes ? `(${c($.review_notes)})` : ""}</div>`).join("") || '<p class="small-text muted">None submitted yet.</p>'}
        </div>
      </form>
    </div>

    <div class="grid grid-2">
      <div class="card">
        <h2 class="h3">Simulated Orders &amp; Hybrid Payment Records</h2>
        <p class="small-text muted">All orders and payment entries below are academic prototype simulations.</p>
        ${o.length ? `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Order</th><th>Type</th><th>Total</th><th>Status</th><th>Simulated Ref</th></tr></thead>
              <tbody>
                ${o.map(
    ($) => `
                  <tr>
                    <td>#${$.id} • ${c($.item_summary)}</td>
                    <td>${c($.order_type)}</td>
                    <td class="tabular">${he($.total_amount)}</td>
                    <td>${dt($.order_status)}</td>
                    <td class="mono-tag">${c($.payment_record ? $.payment_record.simulated_ref : "—")}</td>
                  </tr>`
  ).join("")}
              </tbody>
            </table>
          </div>` : '<p class="small-text muted">No orders recorded yet.</p>'}
      </div>

      <div class="card">
        <h2 class="h3">Notifications (${me.unreadNotifications} unread)</h2>
        ${h.length ? `
          <div class="stack">
            ${h.slice(0, 10).map(
    ($) => `
              <div class="flex-between" style="border-top:1px solid var(--border);padding-top:6px;">
                <div>
                  <strong>${c($.title)}</strong>
                  <div class="small-text muted">${c($.body)} • ${vn($.created_at)}</div>
                </div>
                ${$.is_read ? '<span class="small-text muted">Read</span>' : `<button type="button" class="btn btn-ghost btn-sm mark-read-btn" data-id="${$.id}">Mark Read</button>`}
              </div>`
  ).join("")}
          </div>` : '<p class="small-text muted">No notifications.</p>'}
      </div>
    </div>
  `, document.getElementById("btn-logout").addEventListener("click", async () => {
    try {
      await J("/api/auth/logout", { method: "POST" }), await vr(), u(), G("Signed out.", "info"), window.appNavigate("/");
    } catch ($) {
      G($.message, "error");
    }
  }), document.getElementById("profile-form").addEventListener("submit", async ($) => {
    $.preventDefault();
    const g = new FormData($.target), b = {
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
      await J("/api/auth/profile", { method: "PUT", body: b }), await vr(), u(), G("Profile updated!", "success"), Xi(i, u);
    } catch (v) {
      G(v.message, "error");
    }
  }), document.getElementById("verif-form").addEventListener("submit", async ($) => {
    $.preventDefault();
    const g = new FormData($.target), b = document.getElementById("verif-file");
    try {
      let v = null;
      b.files && b.files[0] && (v = (await Wn(b.files[0], "private_doc", "verification")).file.id), await J("/api/auth/verifications", {
        method: "POST",
        body: { badge_type: g.get("badge_type"), evidence_note: g.get("evidence_note"), evidence_file_id: v }
      }), await vr(), G("Verification submitted for admin review!", "success"), Xi(i, u);
    } catch (v) {
      G(v.message, "error");
    }
  }), i.querySelectorAll(".mark-read-btn").forEach(($) => {
    $.addEventListener("click", async () => {
      try {
        await J(`/api/auth/notifications/${$.dataset.id}/read`, { method: "POST" }), await vr(), u(), Xi(i, u);
      } catch (g) {
        G(g.message, "error");
      }
    });
  });
}
function wm(i) {
  if (i.status === "accepted") return "Order Confirmed";
  if (i.status === "cancelled") return "Cancelled";
  if (i.status === "expired") return "Expired";
  const u = new Date(i.expires_at).getTime() - Date.now();
  if (u <= 0) return "Expired";
  const l = Math.floor(u / 36e5), f = Math.floor(u % 36e5 / 6e4);
  return `${l}h ${f}m remaining`;
}
async function xm(i) {
  if (!me.user) {
    i.innerHTML = Gt(
      "Sign in to use Reverse Auction (Buyer Request / Seller Quotation)",
      "Post a spare-part requirement for your motorcycle, receive competing quotations from parts sellers, counteroffer, and create a clearly labelled simulated order.",
      `<a href="${c(rn())}" data-link class="btn btn-primary">Sign In</a>`
    );
    return;
  }
  const u = new URLSearchParams(window.location.search), l = St("parts_seller", "admin"), f = St("admin");
  let m = [];
  try {
    m = (await J("/api/garage/vehicles")).vehicles || [];
  } catch {
    m = [];
  }
  i.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Buyer Requests &amp; Competing Quotes</span>
        <h1 class="h1" style="margin-top:10px;">Reverse Auction</h1>
        <p class="muted">Buyers submit part requirements; verified parts sellers compete with quotations, warranty, and delivery terms.</p>
      </div>
      <div class="flex-row">
        <button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="mine">My Part Requests</button>
        ${l ? '<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="matching">Matching Open Requests</button>' : ""}
        ${l ? '<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="my_quotes">My Seller Quotes</button>' : ""}
        ${f ? '<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="all">All Requests (Admin)</button>' : ""}
        <button type="button" id="btn-new-part-req" class="btn btn-primary">+ Post Part Request</button>
      </div>
    </div>

    <div class="alert alert-demo small-text section-block">
      <strong>Simulated Order Policy:</strong> Accepting a quotation requires explicit confirmation and creates a clearly labelled
      <strong>SIMULATED ORDER</strong> for academic prototype demonstration. No real funds are transferred.
    </div>

    <div id="ra-list" class="stack"><div class="spinner"></div></div>
  `;
  let o = l && !St("customer") ? "matching" : "mine";
  const h = () => {
    i.querySelectorAll(".ra-scope").forEach((b) => {
      const v = b.dataset.scope === o;
      b.classList.toggle("btn-primary", v), b.classList.toggle("btn-secondary", !v), b.setAttribute("aria-pressed", String(v));
    });
  }, $ = (b = {}) => {
    ft(
      "Post Reverse Auction Part Request",
      `
      <form id="new-req-form" class="form-grid">
        <div class="field full">
          <label>Auto-fill from My Garage (optional)</label>
          <select id="ra-gv-pick" name="garage_vehicle_id">
            <option value="">-- Enter manually --</option>
            ${m.filter((v) => v.vehicle.category === "bike").map(
        (v) => `<option value="${v.garage_vehicle.id}" ${String(v.garage_vehicle.id) === String(b.garage_vehicle_id || "") ? "selected" : ""} data-cat="bike" data-make="${c(v.vehicle.make)}" data-model="${c(v.vehicle.model)}" data-year="${v.vehicle.year}">${c(v.vehicle.year)} ${c(v.vehicle.make)} ${c(v.vehicle.model)}</option>`
      ).join("")}
          </select>
        </div>
        <input type="hidden" id="ra-cat" name="vehicle_category" value="bike"/>
        <div class="field"><label>Category</label><input value="Motorcycle (2-Wheeler)" disabled/></div>
        <div class="field"><label>Year</label><input id="ra-year" name="year" type="number" min="1980" max="2027" value="${c(b.year || "2024")}" required/></div>
        <div class="field"><label>Make</label><input id="ra-make" name="make" value="${c(b.make || "")}" required placeholder="e.g. KTM, Royal Enfield"/></div>
        <div class="field"><label>Model</label><input id="ra-model" name="model" value="${c(b.model || "")}" required placeholder="e.g. 390 Duke, Classic 350"/></div>
        <div class="field"><label>Part Name</label><input name="part_name" value="${c(b.part_name || "")}" required placeholder="e.g. Front Brake Pad Set"/></div>
        <div class="field"><label>Part Category</label><input name="part_category" required value="Brakes"/></div>
        <div class="field"><label>OEM Number (optional)</label><input name="oem_number" value="${c(b.oem_number || "")}"/></div>
        <div class="field"><label>Condition Preference</label><select name="condition_pref"><option value="any">Any</option><option value="new_oem">New OEM</option><option value="new_aftermarket">New Aftermarket</option><option value="refurbished">Refurbished</option><option value="used">Used</option></select></div>
        <div class="field"><label>Quantity</label><input name="quantity" type="number" min="1" value="1" required/></div>
        <div class="field"><label>Max Budget (₹, optional)</label><input name="budget_max" type="number" min="100"/></div>
        <div class="field"><label>Location</label><input name="location" required value="${c(me.user.city || "Pune")}"/></div>
        <div class="field"><label>Expiry (hours)</label><input name="expires_in_hours" type="number" min="1" max="720" value="72"/></div>
        <div class="field full"><label>Notes</label><textarea name="notes" placeholder="Specify brand preference, OEM code, or urgent delivery needs"></textarea></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Post Part Request</button></div>
      </form>
      `,
      (v) => {
        const I = v.querySelector("#ra-gv-pick"), w = () => {
          const A = I.selectedOptions[0];
          A && A.value && (v.querySelector("#ra-cat").value = A.dataset.cat, v.querySelector("#ra-make").value = A.dataset.make, v.querySelector("#ra-model").value = A.dataset.model, v.querySelector("#ra-year").value = A.dataset.year);
        };
        I.addEventListener("change", w), I.value && w();
        const y = v.querySelector("#new-req-form");
        y.addEventListener("submit", (A) => {
          A.preventDefault(), Ke(y, async () => {
            const q = new FormData(y);
            try {
              await J("/api/reverse-auction/requests", {
                method: "POST",
                body: {
                  garage_vehicle_id: q.get("garage_vehicle_id") ? Number(q.get("garage_vehicle_id")) : null,
                  vehicle_category: q.get("vehicle_category"),
                  make: q.get("make"),
                  model: q.get("model"),
                  year: Number(q.get("year")),
                  part_name: q.get("part_name"),
                  part_category: q.get("part_category"),
                  oem_number: q.get("oem_number") || null,
                  condition_pref: q.get("condition_pref"),
                  quantity: Number(q.get("quantity")),
                  budget_max: q.get("budget_max") ? Number(q.get("budget_max")) : null,
                  location: q.get("location"),
                  expires_in_hours: Number(q.get("expires_in_hours")),
                  notes: q.get("notes") || null
                }
              }), at(), o = "mine", G("Reverse auction request posted!", "success"), g();
            } catch (K) {
              G(K.message, "error");
            }
          });
        });
      }
    );
  }, g = async () => {
    var v;
    h();
    const b = document.getElementById("ra-list");
    try {
      const I = await J(`/api/reverse-auction/requests?scope=${o}`);
      if (!I.requests.length) {
        b.innerHTML = Gt(
          "No part requests in this view",
          o === "mine" ? "Post a spare-part request or check Matching Open Requests if you sell parts." : "No matching open requests right now.",
          '<button type="button" id="ra-empty-post" class="btn btn-primary btn-sm">+ Post Part Request</button>'
        ), (v = b.querySelector("#ra-empty-post")) == null || v.addEventListener("click", () => $());
        return;
      }
      b.innerHTML = I.requests.map((w) => {
        const y = w.buyer_id === me.user.id, A = ["open", "quoted", "reopened"].includes(w.status), q = l && !y && A, K = (y || f) && ["open", "quoted", "expired"].includes(w.status), ne = (y || f) && A;
        return `
          <article class="card">
            <div class="flex-between">
              <div>
                <h2 class="h2">#${w.id} • ${c(w.part_name)} (Qty: ${w.quantity})</h2>
                <p class="small-text muted">
                  Vehicle: ${c(w.year)} ${c(w.make)} ${c(w.model)} ${c(w.variant || "")} (${c(w.vehicle_category)})
                  ${w.oem_number ? `• OEM: <code>${c(w.oem_number)}</code>` : ""}
                  • Condition Pref: ${c(w.condition_pref)} • Location: ${c(w.location)}
                  • Buyer: ${c(w.buyer_name)}
                </p>
              </div>
              <div style="text-align:right;">
                ${dt(w.status)}
                <div class="small-text muted" style="margin-top:4px;">⏱ ${c(wm(w))}</div>
                ${w.budget_max ? `<div class="small-text">Target Budget: ${he(w.budget_max)}</div>` : ""}
              </div>
            </div>
            ${w.notes ? `<p class="small-text">${c(w.notes)}</p>` : ""}

            <div class="flex-row" style="margin:8px 0;">
              ${q ? `<button type="button" class="btn btn-primary btn-sm quote-btn" data-req-id="${w.id}">Submit Seller Quotation</button>` : ""}
              ${K ? `<button type="button" class="btn btn-secondary btn-sm reopen-btn" data-req-id="${w.id}">↻ Reopen Request (+72h)</button>` : ""}
              ${ne ? `<button type="button" class="btn btn-ghost btn-sm cancel-req-btn" data-req-id="${w.id}">✕ Cancel Request</button>` : ""}
              ${y ? "" : `<button type="button" class="btn btn-ghost btn-sm chat-ra-btn" data-req-id="${w.id}" data-user-id="${w.buyer_id}" data-part="${c(w.part_name)}">💬 Message Buyer</button>`}
            </div>

            ${w.quotations.length ? `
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
                    ${w.quotations.map((x) => {
          var oe;
          const k = A && !["accepted", "rejected", "withdrawn"].includes(x.status), j = x.seller_id === me.user.id, R = k && (y || j || f), S = k && (y || f), D = k && (j || f), U = (oe = x.counter_offers) != null && oe.length ? x.counter_offers[x.counter_offers.length - 1] : null, F = k && U && U.status === "pending" && (U.sender_role === "buyer" && (j || f) || U.sender_role === "seller" && (y || f));
          return `
                        <tr>
                          <td>
                            <strong>${c(x.seller_name)}</strong>
                            <div class="small-text muted">${c(x.seller_city || "")} • ★ ${Number(x.seller_rating || 0).toFixed(1)} (${x.seller_completed_orders} orders)</div>
                          </td>
                          <td>
                            ${Ve(x.fitment_label, x.fitment_confidence === "confirmed_fit" ? "accent" : "warn", "•")}
                            <div class="small-text muted">${c(x.condition.replaceAll("_", " "))}</div>
                          </td>
                          <td class="tabular">
                            Unit: ${he(x.effective_unit_price)} × ${w.quantity}<br/>
                            Delivery: ${he(x.delivery_fee)}<br/>
                            <strong>Total: ${he(x.effective_total)}</strong>
                          </td>
                          <td class="small-text">${c(x.warranty_terms)}<div class="muted">${x.delivery_days} day(s)</div></td>
                          <td>
                            ${dt(x.status)}
                            ${x.counter_offers.map((N) => `<div class="small-text muted">${c(N.sender_role)}: ${he(N.proposed_price)} (${c(N.status)})${N.message ? ` — “${c(N.message)}”` : ""}</div>`).join("")}
                          </td>
                          <td>
                            <div class="stack" style="gap:6px;">
                              ${F ? `
                                <button type="button" class="btn btn-success btn-sm co-resp-btn" data-quote-id="${x.id}" data-action="accepted">✓ Accept Counter (${he(U.proposed_price)})</button>
                                <button type="button" class="btn btn-danger btn-sm co-resp-btn" data-quote-id="${x.id}" data-action="rejected">✕ Decline Counter</button>
                              ` : ""}
                              ${R ? `<button type="button" class="btn btn-secondary btn-sm counter-btn" data-quote-id="${x.id}" data-unit="${x.effective_unit_price}">Counteroffer</button>` : ""}
                              ${S ? `<button type="button" class="btn btn-primary btn-sm accept-btn" data-quote-id="${x.id}" data-unit="${x.effective_unit_price}" data-qty="${w.quantity}" data-deliv="${x.delivery_fee}" data-total="${x.effective_total}">Accept (Simulated Order)</button>` : ""}
                              ${D ? `<button type="button" class="btn btn-ghost btn-sm withdraw-btn" data-quote-id="${x.id}">Withdraw Quote</button>` : ""}
                              ${y && !j ? `<button type="button" class="btn btn-ghost btn-sm chat-ra-btn" data-req-id="${w.id}" data-user-id="${x.seller_id}" data-part="${c(w.part_name)}">💬 Message Seller</button>` : ""}
                            </div>
                          </td>
                        </tr>`;
        }).join("")}
                  </tbody>
                </table>
              </div>` : '<p class="small-text muted">No quotations submitted yet.</p>'}
          </article>`;
      }).join(""), b.querySelectorAll(".reopen-btn").forEach((w) => {
        w.addEventListener("click", async () => {
          try {
            await J(`/api/reverse-auction/requests/${w.dataset.reqId}/reopen`, { method: "POST" }), G("Request reopened for 72 hours!", "success"), g();
          } catch (y) {
            G(y.message, "error");
          }
        });
      }), b.querySelectorAll(".cancel-req-btn").forEach((w) => {
        w.addEventListener("click", async () => {
          try {
            await J(`/api/reverse-auction/requests/${w.dataset.reqId}/cancel`, { method: "POST" }), G("Part request cancelled.", "info"), g();
          } catch (y) {
            G(y.message, "error");
          }
        });
      }), b.querySelectorAll(".withdraw-btn").forEach((w) => {
        w.addEventListener("click", async () => {
          try {
            await J(`/api/reverse-auction/quotations/${w.dataset.quoteId}/withdraw`, { method: "POST" }), G("Quotation withdrawn.", "info"), g();
          } catch (y) {
            G(y.message, "error");
          }
        });
      }), b.querySelectorAll(".co-resp-btn").forEach((w) => {
        w.addEventListener("click", async () => {
          try {
            await J(`/api/reverse-auction/quotations/${w.dataset.quoteId}/counter/respond`, {
              method: "POST",
              body: { action: w.dataset.action }
            }), G(`Counteroffer ${w.dataset.action}!`, w.dataset.action === "accepted" ? "success" : "info"), g();
          } catch (y) {
            G(y.message, "error");
          }
        });
      }), b.querySelectorAll(".chat-ra-btn").forEach((w) => {
        w.addEventListener("click", async () => {
          try {
            const y = await J("/api/conversations", {
              method: "POST",
              body: {
                context_type: "part_request",
                context_id: Number(w.dataset.reqId),
                recipient_user_id: Number(w.dataset.userId),
                initial_message: `Regarding Reverse Auction Request #${w.dataset.reqId} (${w.dataset.part})`
              }
            });
            window.appNavigate(`/messages?conv=${y.conversation.id}`);
          } catch (y) {
            G(y.message, "error");
          }
        });
      }), b.querySelectorAll(".quote-btn").forEach((w) => {
        w.addEventListener("click", () => {
          ft(`Submit Quotation for Request #${w.dataset.reqId}`, `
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
            const A = y.querySelector("#quote-form");
            A.addEventListener("submit", (q) => {
              q.preventDefault(), Ke(A, async () => {
                const K = new FormData(A);
                try {
                  await J(`/api/reverse-auction/requests/${w.dataset.reqId}/quotations`, {
                    method: "POST",
                    body: {
                      unit_price: Number(K.get("unit_price")),
                      delivery_fee: Number(K.get("delivery_fee")),
                      condition: K.get("condition"),
                      fitment_confidence: K.get("fitment_confidence"),
                      delivery_days: Number(K.get("delivery_days")),
                      warranty_terms: K.get("warranty_terms"),
                      notes: K.get("notes") || null
                    }
                  }), at(), G("Quotation submitted!", "success"), g();
                } catch (ne) {
                  G(ne.message, "error");
                }
              });
            });
          });
        });
      }), b.querySelectorAll(".counter-btn").forEach((w) => {
        w.addEventListener("click", () => {
          ft("Submit Counteroffer", `
            <form id="counter-form" class="form-grid">
              <div class="field full"><label>Proposed Unit Price (₹)</label><input name="proposed_price" type="number" min="1" required value="${c(w.dataset.unit)}"/></div>
              <div class="field full"><label>Message</label><input name="message" placeholder="e.g. Can you match this price with 2-day shipping?"/></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Send Counteroffer</button></div>
            </form>
          `, (y) => {
            const A = y.querySelector("#counter-form");
            A.addEventListener("submit", (q) => {
              q.preventDefault(), Ke(A, async () => {
                const K = new FormData(A);
                try {
                  await J(`/api/reverse-auction/quotations/${w.dataset.quoteId}/counter`, {
                    method: "POST",
                    body: { proposed_price: Number(K.get("proposed_price")), message: K.get("message") || null }
                  }), at(), G("Counteroffer sent!", "success"), g();
                } catch (ne) {
                  G(ne.message, "error");
                }
              });
            });
          });
        });
      }), b.querySelectorAll(".accept-btn").forEach((w) => {
        w.addEventListener("click", () => {
          ft("Confirm Simulated Order Acceptance", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED ORDER CONFIRMATION:</strong><br/>
              Unit Price: ${he(w.dataset.unit)} × ${c(w.dataset.qty)} + Delivery ${he(w.dataset.deliv)} = <strong>${he(w.dataset.total)}</strong>.<br/>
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
            const A = y.querySelector("#accept-quote-form");
            A.addEventListener("submit", (q) => {
              q.preventDefault(), Ke(A, async () => {
                var ne;
                const K = new FormData(A);
                try {
                  const x = await J(`/api/reverse-auction/quotations/${w.dataset.quoteId}/accept`, {
                    method: "POST",
                    body: { confirm_simulated_order: !0, payment_method: K.get("payment_method") }
                  });
                  at(), G(`Simulated Order #${x.order.id} created! Ref: ${((ne = x.order.simulated_payment) == null ? void 0 : ne.simulated_ref) || ""}`, "success"), g();
                } catch (x) {
                  G(x.message, "error");
                }
              });
            });
          });
        });
      });
    } catch (I) {
      b.innerHTML = `<div class="alert alert-danger">${c(I.message)}</div>`;
    }
  };
  i.querySelectorAll(".ra-scope").forEach((b) => {
    b.addEventListener("click", () => {
      o = b.dataset.scope, g();
    });
  }), document.getElementById("btn-new-part-req").addEventListener("click", () => $()), await g(), u.get("new") === "1" && $({
    make: u.get("make") || "",
    model: u.get("model") || "",
    year: u.get("year") || "2024",
    part_name: u.get("part_name") || "",
    oem_number: u.get("oem_number") || "",
    garage_vehicle_id: u.get("garage_vehicle_id") || ""
  });
}
function Ad(i = "") {
  const u = String(i || "").match(/(\d+(?:\.\d+)?)\s*cc/i);
  return u ? Number(u[1]) : null;
}
function $m(i) {
  if (!i.length) return "";
  const u = Math.max(...i.map((h) => Number(h.asking_price) || 1), 1), l = Math.max(...i.map((h) => Number(h.vehicle.odometer_km) || 1), 1), f = 54, m = i.length * f + 34, o = i.map((h, $) => {
    const g = h.vehicle, b = $ * f + 22, v = Math.max(12, Math.round(Number(h.asking_price) / u * 230)), I = Math.max(12, Math.round(Number(g.odometer_km) / l * 230));
    return `
        <text x="6" y="${b + 12}" font-size="11.5" font-weight="700" fill="#ffffff">${c(g.make)} ${c(g.model)}</text>
        <rect x="175" y="${b}" width="${v}" height="12" rx="2" fill="#ff5a00"/>
        <text x="${182 + v}" y="${b + 10}" font-size="10.5" fill="#ffb185">${c(he(h.asking_price))}</text>
        <rect x="175" y="${b + 17}" width="${I}" height="10" rx="2" fill="#4be398"/>
        <text x="${182 + I}" y="${b + 26}" font-size="10.5" fill="#adb4c2">${c(Nt(g.odometer_km))}</text>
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
      <svg viewBox="0 0 540 ${m}" width="100%" role="img" aria-label="Motorcycle price and odometer visual comparison">${o}</svg>
    </div>`;
}
async function Sm(i) {
  var $;
  i.innerHTML = `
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
  const u = document.getElementById("compare-root");
  let l = [], f = !1;
  try {
    l = (await J("/api/listings?category=bike&page_size=60")).items || [];
  } catch (g) {
    u.innerHTML = `<div class="alert alert-danger">${c(g.message)}</div>`;
    return;
  }
  if (!l.length) {
    u.innerHTML = Gt(
      "No motorcycles available to compare",
      "Publish or approve a bike listing first.",
      '<a href="/bikes" data-link class="btn btn-primary btn-sm">Go to Motorcycles</a>'
    );
    return;
  }
  const o = (new URLSearchParams(window.location.search).get("ids") || "").split(",").map((g) => Number(g.trim())).filter((g) => l.some((b) => b.id === g));
  if (o.length)
    Vn(o);
  else {
    const g = nn().filter((b) => l.some((v) => v.id === b));
    if (g.length >= 2)
      Vn(g);
    else if (l.length >= 2) {
      const b = g.length === 1 ? [g[0], l.find((v) => v.id !== g[0]).id] : [l[0].id, l[1].id];
      Vn(b);
    } else l.length === 1 && Vn([l[0].id]);
  }
  const h = () => {
    var oe;
    const g = nn().filter((N) => l.some((V) => V.id === N)), b = [g[0] || "", g[1] || "", g[2] || ""], v = g.map((N) => l.find((V) => V.id === N)).filter(Boolean), I = v.map((N) => Number(N.asking_price)), w = v.map((N) => Number(N.vehicle.odometer_km)), y = v.map((N) => Number(N.vehicle.year)), A = v.length ? Math.min(...I) : null, q = v.length ? Math.min(...w) : null, K = v.length ? Math.max(...y) : null, ne = new Set(I).size > 1, x = new Set(w).size > 1, k = new Set(y).size > 1, j = v.map((N) => Ad(N.vehicle.engine_spec)).filter((N) => N !== null), R = j.length ? Math.max(...j) : null, S = v.length ? Math.max(...v.map((N) => {
      var V;
      return Number(((V = N.completeness) == null ? void 0 : V.completeness_score) || 0);
    })) : null, D = (/* @__PURE__ */ new Date()).getFullYear(), U = [
      {
        label: "Asking Price",
        values: v.map((N) => {
          const V = ne && Number(N.asking_price) === A;
          return `<strong>${he(N.asking_price)}</strong>${V ? '<span class="cmp-winner">Lowest Price</span>' : ""}`;
        }),
        raw: v.map((N) => String(N.asking_price))
      },
      {
        label: "Negotiability",
        values: v.map((N) => N.negotiable ? "Negotiable" : "Fixed price"),
        raw: v.map((N) => String(!!N.negotiable))
      },
      {
        label: "Model Year",
        values: v.map((N) => {
          const V = k && Number(N.vehicle.year) === K;
          return `${c(N.vehicle.year)}${V ? '<span class="cmp-winner">Newest</span>' : ""}`;
        }),
        raw: v.map((N) => String(N.vehicle.year))
      },
      {
        label: "Odometer",
        values: v.map((N) => {
          const V = x && Number(N.vehicle.odometer_km) === q;
          return `${Nt(N.vehicle.odometer_km)}${V ? '<span class="cmp-winner">Lowest Km</span>' : ""}`;
        }),
        raw: v.map((N) => String(N.vehicle.odometer_km))
      },
      {
        label: "Avg. Annual Usage",
        values: v.map((N) => {
          const V = Math.max(1, D - Number(N.vehicle.year));
          return `${Nt(Math.round(Number(N.vehicle.odometer_km) / V))} / yr`;
        }),
        raw: v.map((N) => String(Math.round(Number(N.vehicle.odometer_km) / Math.max(1, D - Number(N.vehicle.year)))))
      },
      {
        label: "Engine / Displacement",
        values: v.map((N) => {
          const V = Ad(N.vehicle.engine_spec), ee = v.length > 1 && V !== null && R !== null && V === R && new Set(j).size > 1;
          return `${c(N.vehicle.engine_spec || "Not specified")}${ee ? '<span class="cmp-winner">Largest CC</span>' : ""}`;
        }),
        raw: v.map((N) => String(N.vehicle.engine_spec || ""))
      },
      {
        label: "Fuel & Gearbox",
        values: v.map((N) => `${c(N.vehicle.fuel_type)} · ${c(N.vehicle.transmission)}`),
        raw: v.map((N) => `${N.vehicle.fuel_type}|${N.vehicle.transmission}`)
      },
      {
        label: "Color Finish",
        values: v.map((N) => c(N.vehicle.color || "Not specified")),
        raw: v.map((N) => String(N.vehicle.color || ""))
      },
      {
        label: "Location",
        values: v.map((N) => `${c(N.vehicle.city || "India")}${N.vehicle.state ? `, ${c(N.vehicle.state)}` : ""}`),
        raw: v.map((N) => `${N.vehicle.city}|${N.vehicle.state}`)
      },
      {
        label: "Approved PPI Verdict",
        values: v.map(
          (N) => N.approved_inspection ? `${Ve(`PPI ${N.approved_inspection.recommendation}`, N.approved_inspection.recommendation === "BUY" ? "success" : "warn", "✓")} <div class="small-text muted" style="margin-top:4px;">${c(N.approved_inspection.report_date)}</div>` : '<span class="muted">No approved PPI yet</span>'
        ),
        raw: v.map((N) => {
          var V;
          return ((V = N.approved_inspection) == null ? void 0 : V.recommendation) || "none";
        })
      },
      {
        label: "Listing Completeness",
        values: v.map((N) => {
          var ge;
          const V = (ge = N.completeness) == null ? void 0 : ge.completeness_score;
          if (V == null) return "—";
          const ee = v.length > 1 && Number(V) === S && new Set(v.map((Ee) => {
            var be;
            return (be = Ee.completeness) == null ? void 0 : be.completeness_score;
          })).size > 1;
          return `${V} / 100${ee ? '<span class="cmp-winner">Most Complete</span>' : ""}`;
        }),
        raw: v.map((N) => {
          var V;
          return String(((V = N.completeness) == null ? void 0 : V.completeness_score) ?? "");
        })
      },
      {
        label: "Document Review",
        values: v.map(
          (N) => Ve(N.document_review_state.replaceAll("_", " "), N.document_review_state === "reviewed" ? "success" : "warn", "•")
        ),
        raw: v.map((N) => N.document_review_state)
      },
      {
        label: "Seller & Trust Badges",
        values: v.map((N) => {
          var V, ee, ge;
          return `
          <div><strong>${c(((V = N.seller) == null ? void 0 : V.display_name) || "Seller")}</strong> <span class="small-text muted">(${c((((ee = N.seller) == null ? void 0 : ee.seller_type) || "").replaceAll("_", " "))})</span></div>
          <div class="flex-row" style="margin-top:6px;">${vu(((ge = N.seller) == null ? void 0 : ge.verified_badges) || [])}</div>
        `;
        }),
        raw: v.map((N) => {
          var V, ee;
          return `${(V = N.seller) == null ? void 0 : V.display_name}|${(((ee = N.seller) == null ? void 0 : ee.verified_badges) || []).join(",")}`;
        })
      },
      {
        label: "Lifecycle Actions",
        values: v.map((N) => `
          <div class="flex-row">
            <a href="/listings/${N.id}" data-link class="btn btn-primary btn-sm">Inspect →</a>
            <a href="/parts?vehicle_category=bike&make=${encodeURIComponent(N.vehicle.make)}&model=${encodeURIComponent(N.vehicle.model)}&year=${N.vehicle.year}" data-link class="btn btn-secondary btn-sm">Parts</a>
          </div>
        `),
        raw: v.map((N) => String(N.id)),
        alwaysShow: !0
      }
    ], F = f ? U.filter((N) => N.alwaysShow || new Set(N.raw).size > 1) : U;
    u.innerHTML = `
      <div class="card section-block">
        <div class="flex-between" style="margin-bottom:14px;">
          <div>
            <h2 class="h3">Select Up to 3 Motorcycles</h2>
            <p class="small-text muted" style="margin:0;">Pick any approved bikes below or click <strong>+ Compare</strong> on any listing card.</p>
          </div>
          <label class="flex-row small-text" style="cursor:pointer;">
            <input type="checkbox" id="cmp-diff-toggle" ${f ? "checked" : ""} style="width:auto;" />
            <span>Highlight Differences Only</span>
          </label>
        </div>

        <div class="compare-slot-bar">
          ${[0, 1, 2].map(
      (N) => `
            <div class="field">
              <label for="cmp-slot-${N}">Motorcycle Slot ${N + 1}${N === 2 ? " (Optional)" : ""}</label>
              <select id="cmp-slot-${N}" class="cmp-slot-select" data-slot="${N}">
                <option value="">— None —</option>
                ${l.map(
        (V) => `
                  <option value="${V.id}" ${Number(b[N]) === V.id ? "selected" : ""}>
                    ${c(V.vehicle.year)} ${c(V.vehicle.make)} ${c(V.vehicle.model)} (${he(V.asking_price)})
                  </option>`
      ).join("")}
              </select>
            </div>`
    ).join("")}
        </div>
      </div>

      ${v.length === 0 ? Gt("No motorcycles selected", "Choose 2 or 3 motorcycles from the slots above to compare specs side-by-side.") : `
        <div class="compare-matrix-wrap section-block">
          <table class="compare-table">
            <thead>
              <tr>
                <th class="cmp-metric-col">Specification</th>
                ${v.map((N) => {
      var ge, Ee;
      const V = N.vehicle;
      return `
                      <th class="compare-bike-head">
                        <div class="compare-bike-photo">${(Ee = (ge = N.gallery) == null ? void 0 : ge[0]) != null && Ee.url ? `<img src="${c(N.gallery[0].url)}" alt="${c(V.year + " " + V.make + " " + V.model)}" />` : Nr()}</div>
                        <div class="flex-between" style="align-items:flex-start;">
                          <div>
                            <div class="small-text" style="color:var(--accent);font-weight:800;letter-spacing:0.12em;text-transform:uppercase;">${c(V.make)} · ${c(V.year)}</div>
                            <a href="/listings/${N.id}" data-link style="font-size:17px;font-weight:800;color:#ffffff;text-transform:uppercase;">${c(V.model)}</a>
                            <div class="small-text muted">${c(V.variant || "")}</div>
                          </div>
                          <button type="button" class="btn btn-ghost btn-sm cmp-remove-btn" data-id="${N.id}" title="Remove from comparison">✕</button>
                        </div>
                      </th>`;
    }).join("")}
              </tr>
            </thead>
            <tbody>
              ${F.map((N) => `
                    <tr class="${new Set(N.raw).size > 1 ? "cmp-row-diff" : ""}">
                      <td class="cmp-metric-col">${c(N.label)}</td>
                      ${N.values.map((ee) => `<td class="tabular">${ee}</td>`).join("")}
                    </tr>`).join("")}
            </tbody>
          </table>
        </div>

        ${$m(v)}
      `}
    `, (oe = document.getElementById("cmp-diff-toggle")) == null || oe.addEventListener("change", (N) => {
      f = N.target.checked, h();
    }), u.querySelectorAll(".cmp-slot-select").forEach((N) => {
      N.addEventListener("change", () => {
        const V = [];
        u.querySelectorAll(".cmp-slot-select").forEach((ee) => {
          const ge = Number(ee.value);
          ge && !V.includes(ge) && V.push(ge);
        }), Vn(V), h();
      });
    }), u.querySelectorAll(".cmp-remove-btn").forEach((N) => {
      N.addEventListener("click", () => {
        const V = Number(N.dataset.id);
        Vn(nn().filter((ee) => ee !== V)), h();
      });
    });
  };
  ($ = document.getElementById("cmp-clear-btn")) == null || $.addEventListener("click", () => {
    bm(), h();
  }), h();
}
async function Cm(i) {
  if (!St("individual_seller", "dealer", "admin")) {
    i.innerHTML = ns("individual_seller, dealer, or admin");
    return;
  }
  i.innerHTML = `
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
  const u = async () => {
    const l = document.getElementById("seller-listings-root");
    try {
      const f = await J("/api/listings/mine");
      if (!f.items.length) {
        l.innerHTML = '<div class="state-box"><p>No listings submitted yet. Click "+ Submit Vehicle Listing" above.</p></div>';
        return;
      }
      l.innerHTML = `
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID &amp; Vehicle</th><th>Price</th><th>Listing State</th><th>Doc Review</th><th>Actions</th></tr></thead>
            <tbody>
              ${f.items.map(
        (m) => `
                <tr>
                  <td><a href="/listings/${m.id}" data-link><strong>#${m.id} ${c(m.vehicle.year)} ${c(m.vehicle.make)} ${c(m.vehicle.model)}</strong></a></td>
                  <td class="tabular">${he(m.asking_price)}</td>
                  <td>${dt(m.listing_state)}</td>
                  <td>${dt(m.document_review_state)}</td>
                  <td class="flex-row">
                    ${m.listing_state === "approved" ? `<button type="button" class="btn btn-secondary btn-sm mod-own-btn" data-id="${m.id}" data-state="paused">Pause</button>` : ""}
                    ${m.listing_state === "paused" || m.listing_state === "rejected" ? `<button type="button" class="btn btn-secondary btn-sm mod-own-btn" data-id="${m.id}" data-state="pending_review">Resubmit</button>` : ""}
                    ${m.listing_state !== "sold" && m.listing_state !== "rejected" ? `<button type="button" class="btn btn-ghost btn-sm mod-own-btn" data-id="${m.id}" data-state="sold">Mark Sold</button>` : ""}
                  </td>
                </tr>`
      ).join("")}
            </tbody>
          </table>
        </div>`, l.querySelectorAll(".mod-own-btn").forEach((m) => {
        m.addEventListener("click", async () => {
          try {
            await J(`/api/listings/${m.dataset.id}/moderate`, {
              method: "PATCH",
              body: { listing_state: m.dataset.state }
            }), G(`Listing updated to ${m.dataset.state}.`, "success"), u();
          } catch (o) {
            G(o.message, "error");
          }
        });
      });
    } catch (f) {
      l.innerHTML = `<div class="alert alert-danger">${c(f.message)}</div>`;
    }
  };
  document.getElementById("btn-new-listing").addEventListener("click", () => {
    ft("Submit Motorcycle Listing (Requires Admin Review)", `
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
        <div class="field"><label>City</label><input name="city" value="${c(me.user.city || "Pune")}" required/></div>
        <div class="field"><label>State</label><input name="state" value="${c(me.user.state || "Maharashtra")}" required/></div>
        <div class="field"><label>Masked Reg Prefix</label><input name="reg_prefix_masked" placeholder="e.g. MH-12-XX"/></div>
        <div class="field full"><label>Description</label><textarea name="description" required minlength="10" placeholder="Service history, ownership count, tyre condition..."></textarea></div>
        <div class="field"><label>Public Photo (JPG/PNG/WEBP)</label><input id="lst-photo" type="file" accept="image/jpeg,image/png,image/webp"/></div>
        <div class="field"><label>Private RC/Ownership Doc (Never Public)</label><input id="lst-priv" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Submit Listing</button></div>
      </form>
    `, (l) => {
      l.querySelector("#create-listing-form").addEventListener("submit", async (f) => {
        f.preventDefault(), await Ke(f.target, async () => {
          const m = new FormData(f.target);
          try {
            const o = [], h = [], $ = l.querySelector("#lst-photo").files[0], g = l.querySelector("#lst-priv").files[0];
            $ && o.push((await Wn($, "public_listing", "listing")).file.id), g && h.push((await Wn(g, "private_doc", "listing")).file.id);
            const b = await J("/api/listings", {
              method: "POST",
              body: {
                category: m.get("category"),
                year: Number(m.get("year")),
                make: m.get("make"),
                model: m.get("model"),
                variant: m.get("variant") || null,
                odometer_km: Number(m.get("odometer_km")),
                fuel_type: m.get("fuel_type"),
                transmission: m.get("transmission"),
                asking_price: Number(m.get("asking_price")),
                city: m.get("city"),
                state: m.get("state"),
                reg_prefix_masked: m.get("reg_prefix_masked") || null,
                description: m.get("description"),
                gallery_file_ids: o,
                private_doc_file_ids: h
              }
            });
            at(), G(`Listing #${b.listing.id} submitted (${b.listing.listing_state})!`, "success"), u();
          } catch (o) {
            G(o.message, "error");
          }
        });
      });
    });
  }), await u();
}
async function Em(i) {
  if (!St("parts_seller", "admin")) {
    i.innerHTML = ns("parts_seller or admin");
    return;
  }
  i.innerHTML = `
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
      <div class="field"><label>Seller Location</label><input name="location" required value="${c(me.user.city || "Pune")}"/></div>
      <div class="field" style="justify-content:center;"><label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="is_safety_critical" style="width:auto;"/> Safety-Critical Part</label></div>
      <div class="field full"><button type="submit" class="btn btn-primary">Publish Spare Part Listing</button></div>
    </form>
  `, document.getElementById("add-part-listing-form").addEventListener("submit", async (u) => {
    u.preventDefault(), await Ke(u.target, async () => {
      const l = new FormData(u.target);
      try {
        await J("/api/parts/listings", {
          method: "POST",
          body: {
            name: l.get("name"),
            category: l.get("category"),
            system_zone: l.get("system_zone"),
            brand: l.get("brand"),
            oem_number: l.get("oem_number") || null,
            condition: l.get("condition"),
            vehicle_category: l.get("vehicle_category"),
            fitment_make: l.get("fitment_make"),
            fitment_model: l.get("fitment_model"),
            fitment_confidence: l.get("fitment_confidence"),
            year_from: Number(l.get("year_from")),
            year_to: Number(l.get("year_to")),
            price: Number(l.get("price")),
            stock_qty: Number(l.get("stock_qty")),
            warranty_terms: l.get("warranty_terms"),
            return_terms: l.get("return_terms"),
            location: l.get("location"),
            is_safety_critical: l.get("is_safety_critical") === "on"
          }
        }), G("Part listing published!", "success"), u.target.reset();
      } catch (f) {
        G(f.message, "error");
      }
    });
  });
}
async function Mm(i) {
  if (!St("inspector", "garage_partner", "admin")) {
    i.innerHTML = ns("inspector, garage_partner, or admin");
    return;
  }
  let u;
  try {
    u = await J("/api/inspections/bookings?scope=assigned");
  } catch (f) {
    i.innerHTML = `<div class="alert alert-danger">${c(f.message)}</div>`;
    return;
  }
  i.innerHTML = `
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
          ${u.bookings.map(
    (f) => `
            <tr>
              <td>#${f.id}</td>
              <td>${c(f.year)} ${c(f.make)} ${c(f.model)}</td>
              <td>${c(f.location)}</td>
              <td>${dt(f.acceptance_state || "assigned")}</td>
              <td>${dt(f.status)}</td>
              <td><a href="/inspections?booking=${f.id}" data-link class="btn btn-secondary btn-sm">Open Checklist</a></td>
            </tr>`
  ).join("") || '<tr><td colspan="6" class="muted">No assignments currently queued for your account.</td></tr>'}
        </tbody>
      </table>
    </div>
    ${St("garage_partner", "admin") ? `
      <form id="pv-service-form" class="card form-grid">
        <h2 class="h2 full">Log Provider-Verified Service Record (For Customer Garage Vehicle)</h2>
        <div class="field"><label>Garage Vehicle ID</label><input name="garage_vehicle_id" type="number" min="1" required/></div>
        <div class="field"><label>Date</label><input name="service_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
        <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="30000"/></div>
        <div class="field"><label>Workshop Name</label><input name="workshop_name" required value="${c(me.profiles.garage_partner ? me.profiles.garage_partner.workshop_name : me.user.full_name)}"/></div>
        <div class="field"><label>Total Cost (₹)</label><input name="total_cost" type="number" min="0" required value="3200"/></div>
        <div class="field full"><label>Verified Work Performed</label><textarea name="work_performed" required></textarea></div>
        <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Record Provider-Verified Service</button></div>
      </form>` : ""}
  `;
  const l = document.getElementById("pv-service-form");
  l && l.addEventListener("submit", async (f) => {
    f.preventDefault(), await Ke(l, async () => {
      const m = new FormData(f.target);
      try {
        await J(`/api/garage/vehicles/${m.get("garage_vehicle_id")}/services/provider-verified`, {
          method: "POST",
          body: {
            service_date: m.get("service_date"),
            odometer_km: Number(m.get("odometer_km")),
            workshop_name: m.get("workshop_name"),
            work_performed: m.get("work_performed"),
            total_cost: Number(m.get("total_cost"))
          }
        }), G("Provider-verified service record saved!", "success"), f.target.reset();
      } catch (o) {
        G(o.message, "error");
      }
    });
  });
}
async function Lm(i) {
  if (!St("admin")) {
    i.innerHTML = ns("admin");
    return;
  }
  let u = "listings";
  i.innerHTML = `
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
  const l = async () => {
    try {
      const m = (await J("/api/admin/overview")).overview;
      document.getElementById("admin-kpis").innerHTML = `
        <div class="kpi-card"><div class="kpi-label">Total Users</div><div class="kpi-value">${m.total_users}</div></div>
        <div class="kpi-card"><div class="kpi-label">Pending Listings</div><div class="kpi-value">${m.listings_by_state.pending_review || 0}</div></div>
        <div class="kpi-card"><div class="kpi-label">Pending Verifications</div><div class="kpi-value">${m.pending_verifications}</div></div>
        <div class="kpi-card"><div class="kpi-label">Simulated Orders</div><div class="kpi-value">${m.simulated_orders_count} (${he(m.simulated_gross_volume)})</div></div>
        <div class="kpi-card"><div class="kpi-label">Open Complaints</div><div class="kpi-value">${m.open_complaints}</div></div>
      `;
    } catch (m) {
      document.getElementById("admin-kpis").innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${c(m.message)}</div>`;
    }
  }, f = async () => {
    const m = document.getElementById("admin-tab-body");
    m.innerHTML = '<div class="spinner"></div>';
    try {
      if (u === "listings") {
        const o = await J("/api/admin/listings");
        m.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Listing</th><th>Seller</th><th>Price</th><th>State</th><th>Docs</th><th>Actions</th></tr></thead>
              <tbody>
                ${o.items.map(
          (h) => `
                  <tr>
                    <td><a href="/listings/${h.id}" data-link>#${h.id} ${c(h.vehicle.year)} ${c(h.vehicle.make)} ${c(h.vehicle.model)}</a></td>
                    <td>${c(h.seller.display_name)}</td>
                    <td class="tabular">${he(h.asking_price)}</td>
                    <td>${dt(h.listing_state)}</td>
                    <td>${dt(h.document_review_state)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-lst-btn" data-id="${h.id}" data-state="approved" data-doc="reviewed">Approve + Docs Reviewed</button>
                      <button type="button" class="btn btn-danger btn-sm adm-lst-btn" data-id="${h.id}" data-state="rejected" data-doc="flagged">Reject</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-lst-btn" data-id="${h.id}" data-state="paused">Pause</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, m.querySelectorAll(".adm-lst-btn").forEach((h) => {
          h.addEventListener("click", async () => {
            try {
              await J(`/api/listings/${h.dataset.id}/moderate`, {
                method: "PATCH",
                body: {
                  listing_state: h.dataset.state,
                  document_review_state: h.dataset.doc || null,
                  review_notes: `Admin set state=${h.dataset.state}`
                }
              }), G(`Listing #${h.dataset.id} -> ${h.dataset.state}`, "success"), await l(), f();
            } catch ($) {
              G($.message, "error");
            }
          });
        });
      } else if (u === "inspections") {
        const [o, h] = await Promise.all([
          J("/api/inspections/bookings?scope=all"),
          J("/api/inspections/workforce")
        ]), $ = [
          ...h.inspectors.map((g) => ({ id: g.id, type: "inspector", label: `[Inspector] ${g.full_name} (${g.city || "Any"})` })),
          ...h.garage_partners.map((g) => ({ id: g.id, type: "garage_partner", label: `[Garage] ${g.workshop_name} (${g.city || "Any"})` }))
        ];
        m.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Booking</th><th>Vehicle &amp; Customer</th><th>Status</th><th>Assign Inspector / Partner</th><th>Report Review</th></tr></thead>
              <tbody>
                ${o.bookings.map(
          (g) => `
                  <tr>
                    <td><a href="/inspections?booking=${g.id}" data-link>#${g.id}</a></td>
                    <td>${c(g.year)} ${c(g.make)} ${c(g.model)}<div class="small-text muted">${c(g.customer_name)} • ${c(g.location)}</div></td>
                    <td>${dt(g.status)}</td>
                    <td>
                      <div class="flex-row">
                        <select class="wf-select" data-bid="${g.id}" aria-label="Select assignee for booking #${g.id}">
                          ${$.map((b) => {
            const v = Number(g.assignee_user_id) === Number(b.id) && g.assignee_type === b.type;
            return `<option value="${b.id}:${b.type}" ${v ? "selected" : ""}>${c(b.label)}</option>`;
          }).join("")}
                        </select>
                        <button type="button" class="btn btn-secondary btn-sm adm-assign-btn" data-bid="${g.id}">Assign</button>
                      </div>
                    </td>
                    <td class="flex-row">
                      ${g.status === "submitted" ? `
                        <button type="button" class="btn btn-success btn-sm adm-rev-btn" data-bid="${g.id}" data-status="approved">Approve Report</button>
                        <button type="button" class="btn btn-danger btn-sm adm-rev-btn" data-bid="${g.id}" data-status="revision_required">Request Revision</button>
                      ` : `<a href="/inspections?booking=${g.id}" data-link class="btn btn-ghost btn-sm">View</a>`}
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, m.querySelectorAll(".adm-assign-btn").forEach((g) => {
          g.addEventListener("click", async () => {
            await Ke(g, async () => {
              const b = m.querySelector(`.wf-select[data-bid="${g.dataset.bid}"]`);
              if (!b || !b.value) {
                G("No inspector or garage partner available to assign.", "error");
                return;
              }
              const [v, I] = b.value.split(":");
              try {
                await J(`/api/inspections/bookings/${g.dataset.bid}/assign`, {
                  method: "POST",
                  body: { assignee_user_id: Number(v), assignee_type: I }
                }), G(`Booking #${g.dataset.bid} assigned!`, "success"), f();
              } catch (w) {
                G(w.message, "error");
              }
            });
          });
        }), m.querySelectorAll(".adm-rev-btn").forEach((g) => {
          g.addEventListener("click", async () => {
            try {
              await J(`/api/inspections/bookings/${g.dataset.bid}/review`, {
                method: "POST",
                body: { review_status: g.dataset.status, review_notes: `Admin review decision: ${g.dataset.status}` }
              }), G(`Report #${g.dataset.bid} marked ${g.dataset.status}!`, "success"), f();
            } catch (b) {
              G(b.message, "error");
            }
          });
        });
      } else if (u === "verifications") {
        const o = await J("/api/admin/verifications");
        m.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Badge Type</th><th>Evidence</th><th>Status</th><th>Decision</th></tr></thead>
              <tbody>
                ${o.verifications.map(
          (h) => `
                  <tr>
                    <td><strong>${c(h.user_name)}</strong><div class="small-text muted">${c(h.user_email)}</div></td>
                    <td>${Ve(h.badge_type.replaceAll("_", " "), "info", "•")}</td>
                    <td class="small-text">${c(h.evidence_note || "")} ${h.evidence_url ? `<a href="${c(h.evidence_url)}" target="_blank">[File]</a>` : ""}</td>
                    <td>${dt(h.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-ver-btn" data-id="${h.id}" data-status="approved">Approve</button>
                      <button type="button" class="btn btn-danger btn-sm adm-ver-btn" data-id="${h.id}" data-status="rejected">Reject</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, m.querySelectorAll(".adm-ver-btn").forEach((h) => {
          h.addEventListener("click", async () => {
            try {
              await J(`/api/admin/verifications/${h.dataset.id}`, {
                method: "PATCH",
                body: { status: h.dataset.status, review_notes: `Reviewed by admin (${h.dataset.status})` }
              }), G("Verification decision saved!", "success"), await l(), f();
            } catch ($) {
              G($.message, "error");
            }
          });
        });
      } else if (u === "users") {
        const o = await J("/api/admin/users");
        m.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Roles</th><th>Verified Badges</th><th>Manage Roles</th></tr></thead>
              <tbody>
                ${o.users.map(
          (h) => `
                  <tr>
                    <td><strong>${c(h.full_name)}</strong><div class="small-text muted">${c(h.email)}</div></td>
                    <td>${h.roles.map(($) => Ve($, "info", "•")).join(" ")}</td>
                    <td>${h.verified_badges.map(($) => Ve($, "success", "✓")).join(" ") || "—"}</td>
                    <td>
                      <button type="button" class="btn btn-secondary btn-sm adm-role-btn" data-uid="${h.id}" data-roles="${c(h.roles.join(","))}" data-active="${h.is_active}">Edit Roles</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, m.querySelectorAll(".adm-role-btn").forEach((h) => {
          h.addEventListener("click", () => {
            const $ = h.dataset.roles.split(","), g = ["customer", "individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin"];
            ft(`Manage Roles for User #${h.dataset.uid}`, `
              <form id="adm-role-form" class="stack">
                ${g.map(
              (b) => `<label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="roles" value="${b}" ${$.includes(b) ? "checked" : ""} style="width:auto;"/> ${b}</label>`
            ).join("")}
                <label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="is_active" ${h.dataset.active === "true" ? "checked" : ""} style="width:auto;"/> Account Active</label>
                <button type="submit" class="btn btn-primary btn-sm">Save Roles</button>
              </form>
            `, (b) => {
              b.querySelector("#adm-role-form").addEventListener("submit", async (v) => {
                v.preventDefault(), await Ke(v.target, async () => {
                  const I = Array.from(b.querySelectorAll('input[name="roles"]:checked')).map((y) => y.value), w = b.querySelector('input[name="is_active"]').checked;
                  try {
                    await J(`/api/admin/users/${h.dataset.uid}/roles`, {
                      method: "PATCH",
                      body: { roles: I, is_active: w }
                    }), at(), G("User roles updated!", "success"), f();
                  } catch (y) {
                    G(y.message, "error");
                  }
                });
              });
            });
          });
        });
      } else if (u === "complaints") {
        const o = await J("/api/admin/complaints");
        m.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>ID &amp; Target</th><th>Reporter</th><th>Reason &amp; Details</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${o.complaints.map(
          (h) => `
                  <tr>
                    <td>#${h.id} (${c(h.target_type)} #${h.target_id})</td>
                    <td>${c(h.reporter_name)}</td>
                    <td><strong>${c(h.reason)}</strong><div class="small-text muted">${c(h.details)}</div></td>
                    <td>${dt(h.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-comp-btn" data-id="${h.id}" data-status="resolved">Resolve</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-comp-btn" data-id="${h.id}" data-status="dismissed">Dismiss</button>
                    </td>
                  </tr>`
        ).join("") || '<tr><td colspan="5" class="muted">No complaints filed.</td></tr>'}
              </tbody>
            </table>
          </div>`, m.querySelectorAll(".adm-comp-btn").forEach((h) => {
          h.addEventListener("click", async () => {
            try {
              await J(`/api/admin/complaints/${h.dataset.id}`, {
                method: "PATCH",
                body: { status: h.dataset.status, resolution_notes: `Admin marked ${h.dataset.status}` }
              }), G("Complaint updated!", "success"), await l(), f();
            } catch ($) {
              G($.message, "error");
            }
          });
        });
      } else if (u === "settings") {
        const [o, h] = await Promise.all([J("/api/admin/settings"), J("/api/orders?scope=all")]), $ = Object.fromEntries(o.settings.map((g) => [g.key, g.value]));
        m.innerHTML = `
          <form id="adm-settings-form" class="card form-grid section-block">
            <h2 class="h3 full">Configurable Prototype Pricing &amp; Commission Rates</h2>
            <div class="field"><label>Platform Title</label><input name="platform_title" value="${c($.platform_title || "")}" /></div>
            <div class="field"><label>Bike PPI Fee (₹)</label><input name="inspection_fee_bike" type="number" value="${c($.inspection_fee_bike || 699)}" /></div>
            <div class="field"><label>Parts Commission Rate (0-0.5)</label><input name="parts_commission_rate" type="number" step="0.01" value="${c($.parts_commission_rate || 0.05)}" /></div>
            <div class="field"><label>Inspection Commission Rate (0-0.5)</label><input name="inspection_commission_rate" type="number" step="0.01" value="${c($.inspection_commission_rate || 0.15)}" /></div>
            <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Save Configuration</button></div>
          </form>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Simulated Order</th><th>Gross</th><th>Commission</th><th>Settlement</th><th>Action</th></tr></thead>
              <tbody>
                ${h.orders.map(
          (g) => `
                  <tr>
                    <td>#${g.id} • ${c(g.item_summary)}</td>
                    <td class="tabular">${he(g.total_amount)}</td>
                    <td class="tabular">${he(g.commission_amount)} (${Math.round(g.commission_rate * 100)}%)</td>
                    <td>${g.commission_record ? dt(g.commission_record.settlement_status) : "—"}</td>
                    <td>${g.commission_record && g.commission_record.settlement_status === "simulated_pending" ? `<button type="button" class="btn btn-secondary btn-sm adm-settle-btn" data-cid="${g.commission_record.id}">Mark Simulated Settled</button>` : "—"}</td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, m.querySelector("#adm-settings-form").addEventListener("submit", async (g) => {
          g.preventDefault(), await Ke(g.target, async () => {
            const b = new FormData(g.target);
            try {
              await J("/api/admin/settings", {
                method: "PUT",
                body: {
                  platform_title: b.get("platform_title"),
                  inspection_fee_bike: Number(b.get("inspection_fee_bike")),
                  parts_commission_rate: Number(b.get("parts_commission_rate")),
                  inspection_commission_rate: Number(b.get("inspection_commission_rate"))
                }
              }), await vr(), G("Platform settings updated!", "success");
            } catch (v) {
              G(v.message, "error");
            }
          });
        }), m.querySelectorAll(".adm-settle-btn").forEach((g) => {
          g.addEventListener("click", async () => {
            try {
              await J(`/api/admin/commissions/${g.dataset.cid}/settle`, { method: "POST" }), G("Simulated settlement recorded!", "success"), f();
            } catch (b) {
              G(b.message, "error");
            }
          });
        });
      } else if (u === "audit") {
        const o = await J("/api/admin/audit-logs");
        m.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Target</th><th>Metadata</th></tr></thead>
              <tbody>
                ${o.audit_logs.map(
          (h) => `
                  <tr>
                    <td class="small-text">${vn(h.created_at)}</td>
                    <td>${c(h.actor_name || "System")} (${c(h.actor_role || "")})</td>
                    <td><code>${c(h.action)}</code></td>
                    <td>${c(h.target_type)} ${h.target_id ? `#${h.target_id}` : ""}</td>
                    <td class="small-text muted">${c(JSON.stringify(h.metadata))}</td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`;
      }
    } catch (o) {
      m.innerHTML = `<div class="alert alert-danger">${c(o.message)}</div>`;
    }
  };
  i.querySelectorAll(".tab-btn").forEach((m) => {
    m.addEventListener("click", () => {
      i.querySelectorAll(".tab-btn").forEach((o) => o.classList.remove("active")), m.classList.add("active"), u = m.dataset.tab, f();
    });
  }), await l(), await f();
}
const Pm = Array.from({ length: 22 }, (i, u) => 2026 - u), Nm = [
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
], jm = [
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
], Tm = [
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
], Rm = [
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
function Im() {
  const i = (u) => new Date(Date.now() - u * 864e5).toISOString().slice(0, 10);
  return [
    { value: i(0), label: `Today (${i(0)})` },
    { value: i(30), label: `1 Month Ago (${i(30)})` },
    { value: i(90), label: `3 Months Ago (${i(90)})` },
    { value: i(180), label: `6 Months Ago (${i(180)})` },
    { value: i(365), label: `1 Year Ago (${i(365)})` },
    { value: i(730), label: `2 Years Ago (${i(730)})` },
    { value: i(1095), label: `3 Years Ago (${i(1095)})` },
    { value: i(1460), label: `4 Years Ago (${i(1460)})` },
    { value: i(1825), label: `5 Years Ago (${i(1825)})` }
  ];
}
function tn(i, u, l = u) {
  if (!i) return;
  const f = String(u ?? "");
  if (f && !Array.from(i.options).some((m) => m.value === f)) {
    const m = document.createElement("option");
    m.value = f, m.textContent = l || f, i.appendChild(m);
  }
  i.value = f;
}
async function Am(i) {
  if (!me.user) {
    i.innerHTML = Gt(
      "Sign in to access My Garage",
      "Manage your motorcycles, service records, maintenance reminders, fuel/repair expenses, RC/Insurance/PUC documents, and shareable resale summaries.",
      `<a href="${c(rn())}" data-link class="btn btn-primary">Sign In / Register</a>`
    );
    return;
  }
  i.innerHTML = `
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
  let u = null, l = !1;
  const f = async () => {
    var I, w;
    let o = [];
    try {
      o = (await J("/api/listings?category=bike&page_size=100")).items || [];
    } catch {
      o = [];
    }
    const h = [
      ...o.map((y) => ({
        make: y.vehicle.make,
        model: y.vehicle.model,
        variant: y.vehicle.variant || "",
        engine_spec: y.vehicle.engine_spec || "",
        fuel_type: y.vehicle.fuel_type || "Petrol",
        transmission: y.vehicle.transmission || "Manual",
        city: y.vehicle.city || ""
      })),
      ...Rm
    ], $ = [
      .../* @__PURE__ */ new Set([
        ...Tm,
        ...h.map((y) => y.city).filter(Boolean),
        ...(I = me.user) != null && I.city ? [me.user.city] : []
      ])
    ].sort((y, A) => y.localeCompare(A)), g = $.includes((w = me.user) == null ? void 0 : w.city) ? me.user.city : "Pune", b = [...new Set(h.map((y) => y.engine_spec).filter(Boolean))].sort((y, A) => y.localeCompare(A)), v = Im();
    ft(
      "Add Motorcycle to My Garage",
      `
      <form id="add-gv-form" class="form-grid">
        <div class="field full">
          <label for="gv-import-listing">Quick Import from Platform Marketplace (Optional)</label>
          <select id="gv-import-listing" name="listing_id">
            <option value="">-- Enter external motorcycle via dropdowns below --</option>
            ${o.map(
        (y) => `<option value="${y.id}" data-make="${c(y.vehicle.make)}" data-model="${c(y.vehicle.model)}" data-variant="${c(y.vehicle.variant || "")}" data-year="${y.vehicle.year}" data-odo="${y.vehicle.odometer_km}" data-fuel="${c(y.vehicle.fuel_type)}" data-trans="${c(y.vehicle.transmission)}" data-engine="${c(y.vehicle.engine_spec || "")}" data-price="${y.asking_price}" data-city="${c(y.vehicle.city || "")}">
                  ${c(y.vehicle.year)} ${c(y.vehicle.make)} ${c(y.vehicle.model)} (${he(y.asking_price)})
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
            ${Pm.map((y) => `<option value="${y}" ${y === 2023 ? "selected" : ""}>${y}</option>`).join("")}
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
            ${b.map((y) => `<option value="${c(y)}">${c(y)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-odo">Current Odometer (km)</label>
          <select id="gv-odo" name="current_odometer" required>
            ${Nm.map((y) => `<option value="${y.value}" ${y.value === 4500 ? "selected" : ""}>${c(y.label)}</option>`).join("")}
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
            ${$.map((y) => `<option value="${c(y)}" ${y === g ? "selected" : ""}>${c(y)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-price">Purchase Price (₹, optional)</label>
          <select id="gv-price" name="purchase_price">
            <option value="">-- Optional: Select Purchase Price --</option>
            ${jm.map((y, A) => {
        const q = A === 0 ? `Under ₹1,00,000 (~${he(y)})` : he(y);
        return `<option value="${y}">${c(q)}</option>`;
      }).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-pdate">Purchase Date (optional)</label>
          <select id="gv-pdate" name="purchase_date">
            <option value="">-- Optional: Select Purchase Date --</option>
            ${v.map((y) => `<option value="${c(y.value)}">${c(y.label)}</option>`).join("")}
          </select>
        </div>
        <div class="field full"><label for="gv-nick">Nickname (optional)</label><input id="gv-nick" name="nickname" placeholder="e.g. Weekend Canyon Bike" /></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Add Motorcycle &amp; Generate Smart Reminders</button></div>
      </form>
      `,
      (y) => {
        const A = y.querySelector("#gv-import-listing"), q = y.querySelector("#gv-make"), K = y.querySelector("#gv-model"), ne = y.querySelector("#gv-variant"), x = y.querySelector("#gv-engine"), k = y.querySelector("#gv-year"), j = y.querySelector("#gv-odo"), R = y.querySelector("#gv-fuel"), S = y.querySelector("#gv-trans"), D = y.querySelector("#gv-city"), U = y.querySelector("#gv-price"), F = () => {
          const ee = q.value, ge = K.value, Ee = h.filter((W) => W.make === ee && W.model === ge), be = [...new Set(Ee.map((W) => W.variant).filter(Boolean))].sort((W, ie) => W.localeCompare(ie));
          ne.innerHTML = [
            '<option value="">-- Any / Standard Variant --</option>',
            ...be.map((W) => `<option value="${c(W)}">${c(W)}</option>`)
          ].join(""), be.length && (ne.value = be[0]);
          const ce = Ee[0];
          ce != null && ce.engine_spec && tn(x, ce.engine_spec), ce != null && ce.fuel_type && tn(R, ce.fuel_type), ce != null && ce.transmission && tn(S, ce.transmission);
        }, oe = () => {
          const ee = q.value, ge = [...new Set(h.filter((Ee) => Ee.make === ee).map((Ee) => Ee.model))].sort((Ee, be) => Ee.localeCompare(be));
          K.innerHTML = ge.map((Ee) => `<option value="${c(Ee)}">${c(Ee)}</option>`).join(""), ee === "KTM" && ge.includes("390 Duke") ? K.value = "390 Duke" : ge.length && (K.value = ge[0]), F();
        }, N = [...new Set(h.map((ee) => ee.make))].sort((ee, ge) => ee.localeCompare(ge));
        q.innerHTML = N.map((ee) => `<option value="${c(ee)}">${c(ee)}</option>`).join(""), q.value = N.includes("KTM") ? "KTM" : N[0] || "", oe(), q.addEventListener("change", () => {
          A && (A.value = ""), oe();
        }), K.addEventListener("change", () => {
          A && (A.value = ""), F();
        }), [ne, x, k, R, S, D].forEach((ee) => {
          ee.addEventListener("change", () => {
            A && (A.value = "");
          });
        }), A && A.addEventListener("change", () => {
          const ee = A.selectedOptions[0];
          !ee || !ee.value || (tn(q, ee.dataset.make || ""), oe(), tn(K, ee.dataset.model || ""), F(), ee.dataset.variant && tn(ne, ee.dataset.variant), ee.dataset.year && tn(k, ee.dataset.year), ee.dataset.odo && tn(j, ee.dataset.odo, `${Number(ee.dataset.odo).toLocaleString("en-IN")} km (Listing Odometer)`), ee.dataset.fuel && tn(R, ee.dataset.fuel), ee.dataset.trans && tn(S, ee.dataset.trans), ee.dataset.engine && tn(x, ee.dataset.engine), ee.dataset.price && tn(U, ee.dataset.price, `${he(ee.dataset.price)} (Listing Price)`), ee.dataset.city && tn(D, ee.dataset.city));
        });
        const V = y.querySelector("#add-gv-form");
        V.addEventListener("submit", (ee) => {
          ee.preventDefault(), Ke(V, async () => {
            const ge = new FormData(V), Ee = ge.get("listing_id");
            try {
              u = (await J("/api/garage/vehicles", {
                method: "POST",
                body: Ee ? {
                  listing_id: Number(Ee),
                  current_odometer: Number(ge.get("current_odometer")),
                  purchase_price: ge.get("purchase_price") ? Number(ge.get("purchase_price")) : null,
                  purchase_date: ge.get("purchase_date") || null,
                  nickname: ge.get("nickname") || null
                } : {
                  category: ge.get("category"),
                  year: Number(ge.get("year")),
                  make: ge.get("make"),
                  model: ge.get("model"),
                  variant: ge.get("variant") || null,
                  engine_spec: ge.get("engine_spec") || null,
                  current_odometer: Number(ge.get("current_odometer")),
                  fuel_type: ge.get("fuel_type"),
                  transmission: ge.get("transmission"),
                  city: ge.get("city") || null,
                  purchase_price: ge.get("purchase_price") ? Number(ge.get("purchase_price")) : null,
                  purchase_date: ge.get("purchase_date") || null,
                  nickname: ge.get("nickname") || null
                }
              })).garage_vehicle.id, at(), G("Motorcycle added with smart maintenance reminders!", "success"), m();
            } catch (be) {
              G(be.message, "error");
            }
          });
        });
      }
    );
  }, m = async () => {
    var h, $, g;
    const o = document.getElementById("garage-root");
    try {
      const b = await J("/api/garage/vehicles");
      if (!b.vehicles.length) {
        o.innerHTML = Gt(
          "Your garage is empty",
          "Add a motorcycle you own or import any platform bike to track services, reminders, expenses, and documents.",
          '<button type="button" id="btn-empty-add-gv" class="btn btn-primary btn-sm">+ Add Motorcycle to Garage</button>'
        ), (h = o.querySelector("#btn-empty-add-gv")) == null || h.addEventListener("click", f);
        return;
      }
      (!u || !b.vehicles.some((x) => x.garage_vehicle.id === u)) && (u = b.vehicles[0].garage_vehicle.id);
      const v = b.vehicles.find((x) => x.garage_vehicle.id === u), I = v.garage_vehicle, w = v.vehicle, y = v.ownership_cost, A = v.health_summary, q = I.share_token ? `${window.location.origin}/garage/shared/${I.share_token}` : "", K = l ? v.expenses : v.expenses.slice(0, 5), ne = me.publicSettings.inspection_fee_bike || 699;
      o.innerHTML = `
        <div class="flex-row section-block">
          ${b.vehicles.map((x) => {
        const k = x.garage_vehicle, j = x.vehicle;
        return `<button type="button" class="btn ${k.id === u ? "btn-primary" : "btn-secondary"} btn-sm garage-tab" data-id="${k.id}">
                ${c(k.nickname || `${j.year} ${j.make} ${j.model}`)}
              </button>`;
      }).join("")}
        </div>

        <div class="card section-block">
          <div class="flex-between">
            <div>
              <h2 class="h2">${c(w.year)} ${c(w.make)} ${c(w.model)} ${c(w.variant || "")}</h2>
              <p class="small-text muted tabular">
                Odometer: ${Nt(I.current_odometer)} • ${c(w.fuel_type)} • ${c(w.transmission)}
                ${w.engine_spec ? ` • ${c(w.engine_spec)}` : ""}
                • Source: ${c(I.acquired_source)}
              </p>
              ${I.notes ? `<p class="small-text muted" style="margin:4px 0 0;">${c(I.notes)}</p>` : ""}
            </div>
            <div class="flex-row">
              ${dt(A.status)}
              <a href="/parts?garage_vehicle_id=${I.id}" data-link class="btn btn-primary btn-sm">⚙ Compatible Parts</a>
              <button type="button" id="btn-book-gv-ppi" class="btn btn-secondary btn-sm">🔍 Book Checkup</button>
              <button type="button" id="btn-edit-gv" class="btn btn-secondary btn-sm">✎ Edit Bike</button>
              <button type="button" id="btn-del-gv" class="btn btn-ghost btn-sm" title="Remove from garage">🗑 Remove</button>
            </div>
          </div>

          <div class="kpi-grid" style="margin-top:14px;">
            <div class="kpi-card">
              <div class="kpi-label">Total Ownership Cost</div>
              <div class="kpi-value">${he(y.total_cost_of_ownership)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Services &amp; Parts</div>
              <div class="kpi-value">${he(y.service_total + y.standalone_replacement_total)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Expenses Logged</div>
              <div class="kpi-value">${he(y.expense_total)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Reminders &amp; Doc Alerts</div>
              <div class="kpi-value">${A.overdue_reminders + A.due_soon_reminders + A.expiring_or_expired_docs}</div>
            </div>
          </div>

          <div class="alert ${I.share_enabled ? "alert-info" : ""} small-text flex-between" style="margin-top:14px;">
            ${I.share_enabled && I.share_token ? `
              <div>
                <strong>Sanitized Resale Summary Active:</strong>
                <a href="/garage/shared/${c(I.share_token)}" data-link>/garage/shared/${c(I.share_token)}</a>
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
            ${v.services.length ? `
              <div class="stack">
                ${v.services.map(
        (x) => `
                  <div style="border-top:1px solid var(--border);padding-top:8px;">
                    <div class="flex-between">
                      <strong>${vn(x.service_date)} • ${c(x.workshop_name)}</strong>
                      <div class="flex-row">
                        ${Ve(x.record_source === "provider_verified" ? "Provider Verified" : "User Entered", x.record_source === "provider_verified" ? "success" : "info", x.record_source === "provider_verified" ? "✓" : "✎")}
                        <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="services" data-id="${x.id}" title="Delete service record">✕</button>
                      </div>
                    </div>
                    <div class="small-text">${c(x.work_performed)}</div>
                    <div class="small-text muted tabular">
                      ${Nt(x.odometer_km)} • Cost: ${he(x.total_cost)}
                      ${x.attachment_url ? ` • <a href="${c(x.attachment_url)}" target="_blank">📎 Bill</a>` : ""}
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
            ${v.reminders.length ? `
              <div class="stack">
                ${v.reminders.map(
        (x) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                    <div>
                      <strong>${c(x.title)}</strong>
                      <div class="small-text muted">
                        ${x.due_date ? `Due: ${vn(x.due_date)}` : ""}
                        ${x.due_odometer ? `• ${Nt(x.due_odometer)}` : ""}
                        (${c(x.source)})
                      </div>
                    </div>
                    <div class="flex-row">
                      ${dt(x.computed_status)}
                      ${x.computed_status !== "completed" ? `<button type="button" class="btn btn-ghost btn-sm toggle-rem-btn" data-id="${x.id}" data-next="completed">Done</button>` : `<button type="button" class="btn btn-ghost btn-sm toggle-rem-btn" data-id="${x.id}" data-next="upcoming">Reopen</button>`}
                      <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="reminders" data-id="${x.id}" title="Delete reminder">✕</button>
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
            ${_m(y.expense_by_category)}
            <div class="stack" style="margin-top:10px;">
              ${K.map(
        (x) => `
                <div class="flex-between small-text" style="border-top:1px solid var(--border);padding-top:6px;">
                  <span>
                    ${vn(x.expense_date)} • <strong>${c(x.category)}</strong>
                    ${x.description ? ` — ${c(x.description)}` : ""}
                    ${x.attachment_url ? ` <a href="${c(x.attachment_url)}" target="_blank">[Receipt]</a>` : ""}
                  </span>
                  <div class="flex-row">
                    <strong class="tabular">${he(x.amount)}</strong>
                    <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="expenses" data-id="${x.id}" title="Delete expense">✕</button>
                  </div>
                </div>`
      ).join("")}
            </div>
            ${v.expenses.length > 5 ? `
              <button type="button" id="btn-toggle-expenses" class="btn btn-ghost btn-sm" style="margin-top:8px;">
                ${l ? "Show Recent 5" : `Show All ${v.expenses.length} Expenses`}
              </button>` : ""}
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="h3">Documents &amp; Expiry Manager (Access-Controlled)</h3>
              <button type="button" id="btn-add-doc" class="btn btn-secondary btn-sm">+ Add Document</button>
            </div>
            <p class="small-text muted">RC, Insurance, PUC &amp; bills stay strictly private to your account.</p>
            ${v.documents.length ? `
              <div class="stack">
                ${v.documents.map(
        (x) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                    <div>
                      <strong>[${c(x.doc_type.toUpperCase())}] ${c(x.title)}</strong>
                      <div class="small-text muted">Ref: ${c(x.doc_number_masked || "—")} • Expiry: ${vn(x.expiry_date)}</div>
                    </div>
                    <div class="flex-row">
                      ${dt(x.expiry_status)}
                      ${x.file_url ? `<a href="${c(x.file_url)}" target="_blank" class="btn btn-ghost btn-sm">Open</a>` : ""}
                      <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="documents" data-id="${x.id}" title="Delete document">✕</button>
                    </div>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No documents stored yet.</p>'}

            <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;"/>
            <div class="card-header">
              <h3 class="h3">Parts Replacement Tracker</h3>
              <button type="button" id="btn-add-replacement" class="btn btn-secondary btn-sm">+ Log Part</button>
            </div>
            ${v.replacements.length ? `
              <div class="stack small-text">
                ${v.replacements.map(
        (x) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:6px;">
                    <span>
                      ${vn(x.replaced_date)} • <strong>${c(x.part_name)}</strong> (${c(x.part_type)})
                      ${x.brand ? ` • ${c(x.brand)}` : ""}
                    </span>
                    <div class="flex-row">
                      <span class="tabular">${he(x.cost)}</span>
                      <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="replacements" data-id="${x.id}" title="Delete replacement">✕</button>
                    </div>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No part replacements tracked yet.</p>'}
          </div>
        </div>
      `, o.querySelectorAll(".garage-tab").forEach((x) => {
        x.addEventListener("click", () => {
          u = Number(x.dataset.id), l = !1, m();
        });
      }), ($ = document.getElementById("btn-toggle-expenses")) == null || $.addEventListener("click", () => {
        l = !l, m();
      }), o.querySelectorAll(".toggle-rem-btn").forEach((x) => {
        x.addEventListener("click", async () => {
          try {
            await J(`/api/garage/reminders/${x.dataset.id}`, {
              method: "PATCH",
              body: { status: x.dataset.next }
            }), G(`Reminder marked ${x.dataset.next}!`, "success"), m();
          } catch (k) {
            G(k.message, "error");
          }
        });
      }), o.querySelectorAll(".del-rec-btn").forEach((x) => {
        x.addEventListener("click", async () => {
          try {
            await J(`/api/garage/${x.dataset.kind}/${x.dataset.id}`, { method: "DELETE" }), G("Record deleted.", "info"), m();
          } catch (k) {
            G(k.message, "error");
          }
        });
      }), (g = document.getElementById("btn-copy-share")) == null || g.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(q), G("Resale summary link copied!", "success");
        } catch {
          G(q, "info");
        }
      }), document.getElementById("btn-share-summary").addEventListener("click", async () => {
        try {
          const x = await J(`/api/garage/vehicles/${I.id}/share?enabled=${!I.share_enabled}`, { method: "POST" });
          G(x.share_enabled ? "Resale summary sharing enabled." : "Sharing disabled.", "success"), m();
        } catch (x) {
          G(x.message, "error");
        }
      }), document.getElementById("btn-book-gv-ppi").addEventListener("click", () => {
        ft(
          "Book Garage Diagnostic Inspection (PPI / PDI)",
          `
          <div class="alert alert-demo small-text" style="margin-bottom:12px;">
            <strong>Simulated Checkout:</strong> Standard fee ${he(ne)} (Comprehensive ${he(Math.round(ne * 1.4))}).
          </div>
          <form id="gv-ppi-form" class="form-grid">
            <div class="field">
              <label>Package</label>
              <select name="package_type">
                <option value="ppi_standard">PPI Standard (${he(ne)})</option>
                <option value="ppi_comprehensive">PPI Comprehensive (${he(Math.round(ne * 1.4))})</option>
              </select>
            </div>
            <div class="field"><label>Preferred Date</label><input name="preferred_date" type="date" required value="${new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10)}" /></div>
            <div class="field full"><label>Inspection Location</label><input name="location" required value="${c(w.city || me.user.city || "Pune")}" /></div>
            <div class="field"><label>Payment Method</label><select name="payment_method"><option value="simulated_upi">Simulated UPI</option><option value="simulated_card">Simulated Card</option><option value="simulated_netbanking">Simulated Netbanking</option></select></div>
            <div class="field full"><label>Focus Notes</label><textarea name="notes" placeholder="e.g. Pre-resale full health certification"></textarea></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Confirm Simulated Booking</button></div>
          </form>
          `,
          (x) => {
            const k = x.querySelector("#gv-ppi-form");
            k.addEventListener("submit", (j) => {
              j.preventDefault(), Ke(k, async () => {
                const R = new FormData(k);
                try {
                  const S = await J("/api/inspections/bookings", {
                    method: "POST",
                    body: {
                      garage_vehicle_id: I.id,
                      package_type: R.get("package_type"),
                      preferred_date: R.get("preferred_date"),
                      location: R.get("location"),
                      payment_method: R.get("payment_method"),
                      notes: R.get("notes") || null
                    }
                  });
                  at(), G(`Inspection Booking #${S.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${S.booking.id}`);
                } catch (S) {
                  G(S.message, "error");
                }
              });
            });
          }
        );
      }), document.getElementById("btn-edit-gv").addEventListener("click", () => {
        ft(
          "Edit Garage Motorcycle",
          `
          <form id="g-edit-form" class="form-grid">
            <div class="field"><label>Nickname</label><input name="nickname" value="${c(I.nickname || "")}" /></div>
            <div class="field"><label>Current Odometer (km)</label><input name="current_odometer" type="number" min="0" required value="${I.current_odometer}" /></div>
            <div class="field"><label>Purchase Price (₹)</label><input name="purchase_price" type="number" min="0" value="${I.purchase_price ?? ""}" /></div>
            <div class="field"><label>Purchase Date</label><input name="purchase_date" type="date" value="${c(I.purchase_date || "")}" /></div>
            <div class="field"><label>Color</label><input name="color" value="${c(w.color || "")}" /></div>
            <div class="field"><label>City</label><input name="city" value="${c(w.city || "")}" /></div>
            <div class="field full"><label>Notes</label><textarea name="notes">${c(I.notes || "")}</textarea></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Changes</button></div>
          </form>
          `,
          (x) => {
            const k = x.querySelector("#g-edit-form");
            k.addEventListener("submit", (j) => {
              j.preventDefault(), Ke(k, async () => {
                const R = new FormData(k);
                try {
                  await J(`/api/garage/vehicles/${I.id}`, {
                    method: "PATCH",
                    body: {
                      nickname: R.get("nickname") || null,
                      current_odometer: Number(R.get("current_odometer")),
                      purchase_price: R.get("purchase_price") ? Number(R.get("purchase_price")) : null,
                      purchase_date: R.get("purchase_date") || null,
                      color: R.get("color") || null,
                      city: R.get("city") || null,
                      notes: R.get("notes") || null
                    }
                  }), at(), G("Garage vehicle updated!", "success"), m();
                } catch (S) {
                  G(S.message, "error");
                }
              });
            });
          }
        );
      }), document.getElementById("btn-del-gv").addEventListener("click", () => {
        ft(
          "Remove Motorcycle from Garage",
          `
          <p>Are you sure you want to remove <strong>${c(w.year)} ${c(w.make)} ${c(w.model)}</strong> and all its associated service, reminder, expense, and document entries from My Garage?</p>
          <div class="flex-row" style="margin-top:16px;">
            <button type="button" id="confirm-del-gv" class="btn btn-danger btn-sm">Yes, Remove Vehicle</button>
            <button type="button" id="cancel-del-gv" class="btn btn-ghost btn-sm">Cancel</button>
          </div>
          `,
          (x) => {
            x.querySelector("#cancel-del-gv").addEventListener("click", at), x.querySelector("#confirm-del-gv").addEventListener("click", async () => {
              try {
                await J(`/api/garage/vehicles/${I.id}`, { method: "DELETE" }), u = null, at(), G("Vehicle removed from garage.", "info"), m();
              } catch (k) {
                G(k.message, "error");
              }
            });
          }
        );
      }), document.getElementById("btn-add-service").addEventListener("click", () => {
        ft("Log Service Record", `
          <form id="g-svc-form" class="form-grid">
            <div class="field"><label>Date</label><input name="service_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${I.current_odometer}"/></div>
            <div class="field"><label>Workshop Name</label><input name="workshop_name" required placeholder="e.g. Authorized Service / Local Garage"/></div>
            <div class="field"><label>Total Cost (₹)</label><input name="total_cost" type="number" required min="0" value="3500"/></div>
            <div class="field full"><label>Work Performed</label><textarea name="work_performed" required placeholder="Engine oil change, filter replacement, chain tension & brake cleaning"></textarea></div>
            <div class="field"><label>Replaced Part Name (optional)</label><input name="replaced_part_name" placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Part Type</label><select name="replaced_part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field full"><label>Service Bill Attachment (optional, private)</label><input id="svc-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Service Entry</button></div>
          </form>
        `, (x) => {
          const k = x.querySelector("#g-svc-form");
          k.addEventListener("submit", (j) => {
            j.preventDefault(), Ke(k, async () => {
              const R = new FormData(k), S = x.querySelector("#svc-file-input");
              try {
                let D = null;
                S.files && S.files[0] && (D = (await Wn(S.files[0], "garage_doc", "garage_vehicle", I.id)).file.id), await J(`/api/garage/vehicles/${I.id}/services`, {
                  method: "POST",
                  body: {
                    service_date: R.get("service_date"),
                    odometer_km: Number(R.get("odometer_km")),
                    workshop_name: R.get("workshop_name"),
                    work_performed: R.get("work_performed"),
                    total_cost: Number(R.get("total_cost")),
                    replaced_part_name: R.get("replaced_part_name") || null,
                    replaced_part_type: R.get("replaced_part_type"),
                    attachment_file_id: D
                  }
                }), at(), G("Service entry saved!", "success"), m();
              } catch (D) {
                G(D.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-expense").addEventListener("click", () => {
        ft("Log Vehicle Expense", `
          <form id="g-exp-form" class="form-grid">
            <div class="field"><label>Date</label><input name="expense_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Category</label><select name="category"><option value="fuel">Fuel</option><option value="repair">Repair</option><option value="maintenance">Maintenance</option><option value="insurance">Insurance</option><option value="accessory">Accessory</option><option value="tax_fee">Tax / Fee</option></select></div>
            <div class="field"><label>Amount (₹)</label><input name="amount" type="number" required min="1" value="1500"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" value="${I.current_odometer}"/></div>
            <div class="field full"><label>Description</label><input name="description" placeholder="e.g. Full tank petrol / Insurance renewal"/></div>
            <div class="field full"><label>Receipt Attachment (optional, private)</label><input id="exp-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Expense</button></div>
          </form>
        `, (x) => {
          const k = x.querySelector("#g-exp-form");
          k.addEventListener("submit", (j) => {
            j.preventDefault(), Ke(k, async () => {
              const R = new FormData(k), S = x.querySelector("#exp-file-input");
              try {
                let D = null;
                S.files && S.files[0] && (D = (await Wn(S.files[0], "garage_doc", "garage_vehicle", I.id)).file.id), await J(`/api/garage/vehicles/${I.id}/expenses`, {
                  method: "POST",
                  body: {
                    expense_date: R.get("expense_date"),
                    category: R.get("category"),
                    amount: Number(R.get("amount")),
                    odometer_km: R.get("odometer_km") ? Number(R.get("odometer_km")) : null,
                    description: R.get("description") || null,
                    attachment_file_id: D
                  }
                }), at(), G("Expense logged!", "success"), m();
              } catch (D) {
                G(D.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-reminder").addEventListener("click", () => {
        ft("Add Maintenance Reminder", `
          <form id="g-rem-form" class="form-grid">
            <div class="field full"><label>Title</label><input name="title" required placeholder="e.g. Coolant Flush &amp; Chain Tension Check"/></div>
            <div class="field"><label>Category</label><input name="category" required value="maintenance"/></div>
            <div class="field"><label>Due Date</label><input name="due_date" type="date"/></div>
            <div class="field"><label>Due Odometer (km)</label><input name="due_odometer" type="number" value="${I.current_odometer + 3500}"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Create Reminder</button></div>
          </form>
        `, (x) => {
          const k = x.querySelector("#g-rem-form");
          k.addEventListener("submit", (j) => {
            j.preventDefault(), Ke(k, async () => {
              const R = new FormData(k);
              try {
                await J(`/api/garage/vehicles/${I.id}/reminders`, {
                  method: "POST",
                  body: {
                    title: R.get("title"),
                    category: R.get("category"),
                    due_date: R.get("due_date") || null,
                    due_odometer: R.get("due_odometer") ? Number(R.get("due_odometer")) : null
                  }
                }), at(), G("Reminder added!", "success"), m();
              } catch (S) {
                G(S.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-doc").addEventListener("click", () => {
        ft("Upload Private Vehicle Document", `
          <form id="g-doc-form" class="form-grid">
            <div class="field"><label>Document Type</label><select name="doc_type"><option value="rc">RC</option><option value="insurance">Insurance</option><option value="puc">PUC</option><option value="service_bill">Service Bill</option><option value="warranty">Warranty</option></select></div>
            <div class="field"><label>Title</label><input name="title" required placeholder="e.g. Comprehensive Motor Policy"/></div>
            <div class="field"><label>Masked Ref #</label><input name="doc_number_masked" placeholder="e.g. POL-****-9921"/></div>
            <div class="field"><label>Expiry Date</label><input name="expiry_date" type="date"/></div>
            <div class="field full"><label>Attachment (PDF/JPG/PNG, strictly private)</label><input id="doc-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Document</button></div>
          </form>
        `, (x) => {
          const k = x.querySelector("#g-doc-form");
          k.addEventListener("submit", (j) => {
            j.preventDefault(), Ke(k, async () => {
              const R = new FormData(k), S = x.querySelector("#doc-file-input");
              try {
                let D = null;
                S.files && S.files[0] && (D = (await Wn(S.files[0], "garage_doc", "garage_vehicle", I.id)).file.id), await J(`/api/garage/vehicles/${I.id}/documents`, {
                  method: "POST",
                  body: {
                    doc_type: R.get("doc_type"),
                    title: R.get("title"),
                    doc_number_masked: R.get("doc_number_masked") || null,
                    expiry_date: R.get("expiry_date") || null,
                    file_id: D
                  }
                }), at(), G("Private document saved!", "success"), m();
              } catch (D) {
                G(D.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-replacement").addEventListener("click", () => {
        ft("Log Replaced Part", `
          <form id="g-rep-form" class="form-grid">
            <div class="field"><label>Part Name</label><input name="part_name" required placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Brand</label><input name="brand" placeholder="e.g. Brembo, OEM"/></div>
            <div class="field"><label>Part Type</label><select name="part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field"><label>Date</label><input name="replaced_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${I.current_odometer}"/></div>
            <div class="field"><label>Cost (₹)</label><input name="cost" type="number" required min="0" value="1800"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Replacement</button></div>
          </form>
        `, (x) => {
          const k = x.querySelector("#g-rep-form");
          k.addEventListener("submit", (j) => {
            j.preventDefault(), Ke(k, async () => {
              const R = new FormData(k);
              try {
                await J(`/api/garage/vehicles/${I.id}/replacements`, {
                  method: "POST",
                  body: {
                    part_name: R.get("part_name"),
                    brand: R.get("brand") || null,
                    part_type: R.get("part_type"),
                    replaced_date: R.get("replaced_date"),
                    odometer_km: Number(R.get("odometer_km")),
                    cost: Number(R.get("cost"))
                  }
                }), at(), G("Replacement logged!", "success"), m();
              } catch (S) {
                G(S.message, "error");
              }
            });
          });
        });
      });
    } catch (b) {
      o.innerHTML = `<div class="alert alert-danger">${c(b.message)}</div>`;
    }
  };
  document.getElementById("btn-add-garage-vehicle").addEventListener("click", f), await m();
}
async function Dm(i, u) {
  i.innerHTML = '<div class="state-box"><div class="spinner"></div><p>Loading shared resale summary...</p></div>';
  try {
    const l = await J(`/api/garage/shared/${encodeURIComponent(u)}`), f = l.vehicle;
    i.innerHTML = `
      <div class="section-block">
        <h1 class="h1">Resale-Preparation Service Summary</h1>
        <p class="alert alert-info small-text">${c(l.privacy_notice)}</p>
      </div>
      <div class="card section-block">
        <h2 class="h2">${c(f.year)} ${c(f.make)} ${c(f.model)} ${c(f.variant || "")} (${c(f.category.toUpperCase())})</h2>
        <p class="muted">Current Odometer: ${Nt(l.current_odometer)} • Fuel: ${c(f.fuel_type)} • Transmission: ${c(f.transmission)}</p>
      </div>
      <div class="grid grid-2">
        <div class="card">
          <h3 class="h3">Recorded Service History (${l.services.length})</h3>
          ${l.services.map(
      (m) => `
            <div style="border-top:1px solid var(--border);padding:8px 0;">
              <div class="flex-between">
                <strong>${vn(m.service_date)} • ${c(m.workshop_name)}</strong>
                ${Ve(m.record_source === "provider_verified" ? "Provider Verified" : "User Entered", m.record_source === "provider_verified" ? "success" : "info", "•")}
              </div>
              <div class="small-text">${c(m.work_performed)} (${Nt(m.odometer_km)})</div>
            </div>`
    ).join("") || '<p class="small-text muted">No services logged.</p>'}
        </div>
        <div class="card">
          <h3 class="h3">Parts Replaced (${l.replacements.length})</h3>
          ${l.replacements.map(
      (m) => `
            <div style="border-top:1px solid var(--border);padding:8px 0;" class="small-text">
              <strong>${c(m.part_name)}</strong> (${c(m.part_type)}) — ${vn(m.replaced_date)} at ${Nt(m.odometer_km)}
            </div>`
    ).join("") || '<p class="small-text muted">No part replacements logged.</p>'}
        </div>
      </div>
    `;
  } catch (l) {
    i.innerHTML = `<div class="alert alert-danger">${c(l.message)}</div>`;
  }
}
const ts = /* @__PURE__ */ new Map();
function hu(i, u) {
  if (!i) return null;
  let l = ts.get(i);
  return l || (l = uu.createRoot(i), ts.set(i, l)), l.render(u), l;
}
function Bm(i) {
  if (i)
    for (const [u, l] of ts.entries())
      (!u.isConnected || i.contains(u)) && (l.unmount(), ts.delete(u));
}
const Dd = typeof window > "u" ? Se.useEffect : Se.useLayoutEffect, Om = 0.25, Fm = 0.8, qm = 6, Bd = 4e3, Od = 0.7, Fd = 0.45, qd = Math.sqrt(Math.PI) / 2, ht = (i, u, l) => Math.min(l, Math.max(u, i)), zl = (i) => typeof i == "number" ? `${i}px` : i ?? void 0, zd = (i) => {
  const u = Math.abs(i), l = 1 / (1 + 0.3275911 * u), f = 1 - ((((1.061405429 * l - 1.453152027) * l + 1.421413741) * l - 0.284496736) * l + 0.254829592) * l * Math.exp(-u * u);
  return i < 0 ? -f : f;
}, Hd = (i) => i < 0.5 ? 4 * i * i * i : 1 - Math.pow(-2 * i + 2, 3) / 2, zm = (i) => 1 - Math.pow(1 - i, 3), Ud = (i) => i * i * i * (i * (i * 6 - 15) + 10), Hm = (i, u) => {
  const l = ht(i, 0, 0.5) * 100;
  if (l <= 0) return;
  const f = [];
  for (let m = 0; m <= 12; m++)
    f.push(`rgba(0,0,0,${Ud(m / 12).toFixed(4)}) ${(l * m / 12).toFixed(3)}%`);
  for (let m = 12; m >= 0; m--)
    f.push(`rgba(0,0,0,${Ud(m / 12).toFixed(4)}) ${(100 - l * m / 12).toFixed(3)}%`);
  return `linear-gradient(${u ? "to bottom" : "to right"}, ${f.join(", ")})`;
}, Um = (i, u) => {
  const l = i * Math.PI / 180, f = u * Math.PI / 180, m = Math.cos(l), o = Math.sin(l), h = Math.cos(f), $ = Math.sin(f);
  return [h, 0, $, o * $, m, -o * h, -m * $, o, m * h];
}, Hl = (i, u, l, f) => {
  const m = i[8] * u - i[2] * l - i[5] * f;
  if (m <= 1e-6) return null;
  const o = i[8] * u / m;
  if (o <= 0) return null;
  const h = o * l, $ = o * f, g = u * (1 - o);
  return [i[0] * h + i[3] * $ + i[6] * g, i[1] * h + i[4] * $ + i[7] * g];
}, Vd = (i, u, l, f) => {
  const m = u / (u - (i[6] * l + i[7] * f));
  return [(i[0] * l + i[1] * f) * m, (i[3] * l + i[4] * f) * m];
}, Vm = (i, u, l, f) => {
  var de;
  const m = typeof window.matchMedia == "function" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null, o = {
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
    introDone: !l.current.intro,
    itemMode: !1,
    active: null,
    raf: 0,
    last: 0,
    reduced: !!(m != null && m.matches),
    destroyed: !1
  }, h = () => {
    const M = [];
    Array.from(u.children).forEach((z, L) => {
      Array.from(z.children).forEach((Q, le) => {
        M.push({
          el: Q,
          copy: L,
          index: le,
          content: Q.children[0] || null,
          tip: Q.children[1] || null,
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
    }), o.items = M, o.active = null;
  }, $ = () => {
    for (const M of o.items)
      M.el.style.transform = "", M.el.style.opacity = "", M.el.style.visibility = "", M.el.style.zIndex = "", M.content && (M.content.style.transform = ""), M.tip && (M.tip.style.transform = ""), M.t = M.o = M.v = M.z = M.s = M.p = "";
  }, g = () => {
    const M = l.current, z = o.length, L = o.period, Q = o.crossMax, le = o.sizeMax, Ce = ht(M.bend, -1, 1), se = {
      mode: M.layout,
      shift: 0,
      uMin: -z / 2 - le,
      uMax: z / 2 + le,
      lead: 0,
      focus: ht(M.focus, 0, 1) * 0.9,
      focusSigma: Math.max(40, z * 0.18),
      magnify: ht(M.magnify, 0, 1),
      magSigma: Math.max(Q * 1.4, o.pitch * 1.1),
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
    let fe = M.scaleOnHover ? Q * 0.1 : 0;
    const Te = (1 + se.focus) * (1 + se.magnify) - 1;
    if (se.mode === "wave")
      se.amp = Ce * (Q * 0.6 + z * 0.035), se.k = 2 * Math.PI / Math.max(1, z / 1.25), fe += Math.abs(se.amp) + Te * Q / 2 + Q * 0.08;
    else if (se.mode === "arc" && Math.abs(Ce) > 5e-3) {
      const Pe = Math.abs(Ce) * (Math.PI / 4), ze = z / 2 / Math.sin(Pe), Je = ze * (1 - Math.cos(Pe));
      se.R = ze, se.sign = Math.sign(Ce), se.shift = Je / 2, se.limit = Math.PI * 0.6;
      const pt = ze * Math.min(Math.PI / 2, Math.asin(Math.min(1, (z / 2 + le) / ze))) + le;
      se.uMin = -pt, se.uMax = pt, fe += Je / 2 + le / 2 * Math.sin(Pe) + Te * Q / 2;
    } else if (se.mode === "orbit") {
      const Pe = Math.max(40, z * 0.43 - le * 0.2), ze = Math.max(1, Math.round(2 * Math.PI * Pe / L)), Je = Math.sign(Ce) * Math.atan2(Math.abs(Ce) * Math.max(Q * 2, Pe * 0.36), Pe), pt = Pe * 5, Oe = pt / (pt - Pe * Math.cos(Je)), lt = pt / (pt + Pe * Math.cos(Je)), He = Pe * Math.sin(Je) * Oe, nt = -Pe * Math.sin(Je) * lt, yt = (1 + Te) * (M.scaleOnHover ? 1.2 : 1), Ct = Math.min(He - Q * Oe * yt / 2, nt - Q * lt / 2), Et = Math.max(He + Q * Oe * yt / 2, nt + Q * lt / 2);
      se.R = Pe, se.C = ze * L, se.alpha = Je, se.depth = pt, se.pf = Oe, se.shift = (Ct + Et) / 2, se.uMin = -se.C / 2, se.uMax = se.C / 2, fe = Math.max(0, (Et - Ct) / 2 - Q / 2);
    } else
      fe += Te * Q / 2;
    M.labels === "hover" && (fe += M.vertical ? o.tipMax : Q * 0.2 + Math.max(11, Q * 0.26) * 1.3);
    const Ae = ht(M.tiltX, -60, 60), De = ht(M.tiltY, -60, 60);
    if (Math.abs(Ae) > 0.01 || Math.abs(De) > 0.01) {
      se.tilted = !0, se.tiltX = Ae, se.tiltY = De, se.m = Um(Ae, De), se.persp = Math.max(z, 480) * 1.3;
      const Pe = z / 2 + le, ze = (He) => {
        const nt = M.vertical ? Hl(se.m, se.persp, 0, He) : Hl(se.m, se.persp, He, 0);
        return nt ? ht(M.vertical ? nt[1] : nt[0], -z * 4, z * 4) : Math.sign(He) * z * 4;
      }, Je = ze(-Pe), pt = ze(Pe);
      se.uMin = Math.min(se.uMin, Je, pt) - le, se.uMax = Math.max(se.uMax, Je, pt) + le;
      const Oe = Q / 2 + fe;
      let lt = Oe;
      for (const He of [Je, pt, 0])
        for (const nt of [-Oe, Oe]) {
          const yt = M.vertical ? Vd(se.m, se.persp, nt, He) : Vd(se.m, se.persp, He, nt);
          lt = Math.max(lt, Math.abs(M.vertical ? yt[0] : yt[1]));
        }
      fe = lt - Q / 2;
    }
    const ut = M.links ? 2 : 0;
    se.lead = (Math.max(0, Math.ceil((-se.uMin - z / 2) / L)) + ut) * L;
    const gt = Math.max(2, Math.ceil((se.uMax + z / 2 + se.lead) / L) + 2 + (ut ? 1 : 0)), Re = Math.min(gt - 1, Math.floor((se.lead + z / 2) / L));
    o.geo = se, i.style.setProperty("--logoloop-pad", `${Math.ceil(fe)}px`), i.style.perspective = se.tilted ? `${se.persp}px` : "", u.style.transformOrigin = se.tilted ? M.vertical ? `50% ${z / 2}px` : `${z / 2}px 50%` : "", (gt !== o.layout.copies || Re !== o.layout.primary) && (o.layout = { copies: gt, primary: Re }, f(o.layout));
  }, b = () => {
    var Re;
    const M = l.current, z = u.children;
    if (!z.length || !o.items.length) {
      o.period = 0;
      return;
    }
    if (M.vertical) {
      const Pe = ((Re = i.parentElement) == null ? void 0 : Re.clientHeight) ?? 0;
      Pe > 0 && i.style.height !== `${Math.ceil(Pe)}px` && (i.style.height = `${Math.ceil(Pe)}px`);
    } else i.style.height && (i.style.height = "");
    u.style.transform = "none", $();
    const L = i.getBoundingClientRect(), Q = i.offsetWidth && L.width / i.offsetWidth || 1, le = u.getBoundingClientRect(), Ce = M.vertical ? le.top : le.left;
    let se = 0, fe = 0, Te = 0;
    for (const Pe of o.items) {
      const ze = Pe.el.getBoundingClientRect();
      Pe.center = ((M.vertical ? ze.top + ze.height / 2 : ze.left + ze.width / 2) - Ce) / Q, Pe.size = (M.vertical ? ze.height : ze.width) / Q, Pe.cross = (M.vertical ? ze.width : ze.height) / Q, se = Math.max(se, Pe.cross), fe = Math.max(fe, Pe.size), Pe.tip && Pe.copy === 0 && (Te = Math.max(Te, Pe.tip.offsetWidth));
    }
    const Ae = z[0].getBoundingClientRect(), De = z[1] ? z[1].getBoundingClientRect() : null;
    o.period = (De ? M.vertical ? De.top - Ae.top : De.left - Ae.left : M.vertical ? Ae.height : Ae.width) / Q;
    const ut = getComputedStyle(i);
    o.box = [i.offsetWidth, i.offsetHeight], o.length = M.vertical ? i.clientHeight - parseFloat(ut.paddingTop) - parseFloat(ut.paddingBottom) : i.clientWidth - parseFloat(ut.paddingLeft) - parseFloat(ut.paddingRight), o.crossMax = se, o.sizeMax = fe, o.tipMax = Te + se * 0.25;
    const gt = o.items.filter((Pe) => Pe.copy === 0);
    o.pitch = gt.length ? o.period / gt.length : o.period, o.snaps = gt.map((Pe) => Pe.center), o.itemMode = !1, !(o.period <= 0) && g();
  }, v = () => {
    const M = o.geo;
    if (!o.pointer || !M) return null;
    const z = l.current;
    let L = o.pointer[0] - o.box[0] / 2, Q = o.pointer[1] - o.box[1] / 2;
    if (M.tilted) {
      const Ce = Hl(M.m, M.persp, L, Q);
      if (!Ce) return null;
      L = Ce[0], Q = Ce[1];
    }
    const le = z.vertical ? Q : L;
    return M.mode === "arc" && M.R ? M.R * Math.asin(ht(le / M.R, -1, 1)) : M.mode === "orbit" ? Math.asin(ht(le / (M.R * M.pf), -1, 1)) : le;
  }, I = (M, z) => {
    var Ce;
    const L = o.period, Q = o.length / 2 + (((Ce = o.geo) == null ? void 0 : Ce.lead) ?? 0);
    let le = null;
    for (const se of o.snaps) {
      const fe = se - Q, Te = z > 0 ? fe + L * Math.ceil((M + 0.5 - fe) / L) : fe + L * Math.floor((M - 0.5 - fe) / L);
      (le === null || (z > 0 ? Te < le : Te > le)) && (le = Te);
    }
    return le ?? M;
  }, w = (M) => {
    var Ce;
    const z = o.period, L = o.length / 2 + (((Ce = o.geo) == null ? void 0 : Ce.lead) ?? 0);
    let Q = M, le = 1 / 0;
    for (const se of o.snaps) {
      const fe = se - L, Te = fe + z * Math.round((M - fe) / z);
      Math.abs(Te - M) < le && (le = Math.abs(Te - M), Q = Te);
    }
    return Q;
  }, y = (M, z) => {
    o.move = { from: o.offset, delta: M - o.offset, t: 0, dur: z };
  }, A = (M) => {
    const z = o.pitch / Math.max(1, Math.abs(M)), L = ht(z * 0.55, 0.35, 0.9);
    return { move: L, hold: Math.max(0.35, z - L) };
  }, q = (M, z, L, Q, le) => {
    M[z] !== Q && (M[z] = Q, le.style[L] = Q);
  }, K = (M) => {
    var pt;
    const z = l.current, L = o.geo, Q = o.length, le = Q / 2, Ce = -o.offset - L.lead, se = z.vertical ? `translate3d(0px, ${Ce.toFixed(2)}px, 0px)` : `translate3d(${Ce.toFixed(2)}px, 0px, 0px)`;
    u.style.transform = L.tilted ? `rotateX(${L.tiltX}deg) rotateY(${L.tiltY}deg) ${se}` : se;
    const fe = o.introStart >= 0, Te = fe ? (M - o.introStart) / 1e3 : 0, Ae = L.mode === "orbit" ? ht(z.focus, 0, 1) * 0.9 : L.focus, De = L.magnify * o.mag, ut = De > 0 && o.mag > 0.5 && L.mode !== "orbit", gt = z.focus > 0 || z.step || ut, Re = L.mode !== "line" || Ae > 0 || De > 5e-4 || fe;
    if (!Re && o.itemMode && $(), o.itemMode = Re, !Re && !gt) {
      o.active && (o.active.el.removeAttribute("data-active"), o.active = null);
      return;
    }
    let Pe = null, ze = 1 / 0;
    for (const Oe of o.items) {
      const lt = Ce + Oe.center - le;
      let He = lt, nt = 0, yt = 0, Ct = 1, Et = 1, Kt = "", an = !1, Sn = Math.abs(lt);
      if (L.mode === "orbit")
        if (lt < -L.C / 2 || lt >= L.C / 2)
          an = !0;
        else {
          const Ue = 2 * Math.PI * lt / L.C, Qt = L.R * Math.cos(Ue), Ze = L.depth / (L.depth - Qt * Math.cos(L.alpha));
          if (He = L.R * Math.sin(Ue) * Ze, nt = Qt * Math.sin(L.alpha) * Ze - L.shift, Ct = Ze, Ae > 0 && (Ct *= 1 + Ae * Math.exp(-((Ue / 0.55) ** 2))), De > 0) {
            const ae = L.magSigma * 2 * Math.PI / L.C;
            Ct *= 1 + De * Math.max(0, Math.cos(Ue)) * Math.exp(-(((Ue - o.magU) / ae) ** 2));
          }
          const Cn = (Math.cos(Ue) + 1) / 2;
          Et = 0.25 + 0.75 * Cn * Cn, Kt = String(Math.round(Cn * 1e3)), Sn = Math.cos(Ue) > 0 ? Math.abs(Ue) * L.R : 1 / 0;
        }
      else {
        let Ue = lt;
        if (Ae > 0) {
          const Ze = Ue / L.focusSigma;
          Ct *= 1 + Ae * Math.exp(-Ze * Ze), Et *= 1 - 0.45 * Ae * (1 - Math.exp(-((lt / (L.focusSigma * 1.8)) ** 2))), Ue += Ae * L.focusSigma * qd * zd(Ze);
        }
        const Qt = Math.abs(Ue - o.magU);
        if (De > 0) {
          const Ze = (Ue - o.magU) / L.magSigma;
          Ct *= 1 + De * Math.exp(-Ze * Ze), Ue += De * L.magSigma * qd * zd(Ze);
        }
        if (He = Ue, L.mode === "wave")
          nt = L.amp * Math.sin(L.k * Ue), yt = Math.atan(L.amp * L.k * Math.cos(L.k * Ue)) * 90 / Math.PI;
        else if (L.mode === "arc" && L.R) {
          const Ze = Ue / L.R;
          Math.abs(Ze) > L.limit && (an = !0), He = L.R * Math.sin(Ze), nt = L.sign * (L.R * (1 - Math.cos(Ze)) - L.shift), yt = L.sign * Ze * 180 / Math.PI;
        }
        Sn = ut ? Qt : Math.abs(He);
      }
      if (fe && !an) {
        const Ue = ht((He + le) / Math.max(1, Q), 0, 1), Qt = zm(ht((Te - Ue * Fd) / Od, 0, 1));
        Et *= Qt, nt += (1 - Qt) * 14;
      }
      if (gt && !an && Sn < ze && (ze = Sn, Pe = Oe), !Re) continue;
      const Gn = He - lt, Kn = an ? "" : `${z.vertical ? `translate3d(${nt.toFixed(2)}px, ${Gn.toFixed(2)}px, 0px)` : `translate3d(${Gn.toFixed(2)}px, ${nt.toFixed(2)}px, 0px)`}${yt ? ` rotate(${(z.vertical ? -yt : yt).toFixed(2)}deg)` : ""}`;
      if (q(Oe, "t", "transform", Kn, Oe.el), q(Oe, "o", "opacity", an ? "0" : Et > 0.999 ? "" : Et.toFixed(3), Oe.el), q(Oe, "v", "visibility", an ? "hidden" : "", Oe.el), q(Oe, "z", "zIndex", Kt, Oe.el), Oe.content && q(Oe, "s", "transform", Math.abs(Ct - 1) < 5e-4 ? "" : `scale(${Ct.toFixed(4)})`, Oe.content), Oe.tip) {
        const Ue = (Ct - 1) * Oe.cross / 2;
        q(
          Oe,
          "p",
          "transform",
          Math.abs(Ue) < 0.05 ? "" : z.vertical ? `translateX(${Ue.toFixed(2)}px)` : `translateY(${Ue.toFixed(2)}px)`,
          Oe.tip
        );
      }
    }
    const Je = Pe && ze < Math.max(Pe.size, o.pitch) / 2 + 1 ? Pe : null;
    Je !== o.active && ((pt = o.active) == null || pt.el.removeAttribute("data-active"), Je == null || Je.el.setAttribute("data-active", ""), o.active = Je);
  }, ne = (M) => {
    var ut, gt;
    if (o.raf = 0, o.destroyed || !o.geo || o.period <= 0) return;
    const z = l.current, L = o.last ? ht((M - o.last) / 1e3, 0, 0.1) : 0;
    o.last = M;
    const Q = o.period;
    let le = !1;
    o.introStart === -1 && !o.introDone && o.visible && (z.intro && !o.reduced ? o.introStart = M : o.introDone = !0, i.removeAttribute("data-intro")), o.introStart >= 0 && ((M - o.introStart) / 1e3 >= Od + Fd ? (o.introStart = -2, o.introDone = !0) : le = !0);
    const Ce = Math.sign(z.speed) || 1, se = o.focused || o.hovered && z.hoverValue !== void 0, fe = o.focused ? 0 : z.hoverValue ?? 0;
    let Te = o.reduced ? 0 : se ? fe * Ce * z.dirSign : z.speed * z.dirSign;
    if (z.scrollBoost > 0 && !o.reduced && (o.scrollVel *= Math.exp(-L / 0.18), Math.abs(o.scrollVel) > 1 && (le = !0), Te += ht(o.scrollVel * z.scrollBoost, -3e3, 3e3) * Ce * z.dirSign), (ut = o.drag) != null && ut.active)
      le = !0;
    else if (o.seek)
      o.seek.t = Math.min(1, o.seek.t + L / o.seek.dur), o.offset = o.seek.from + o.seek.delta * Hd(o.seek.t), o.velocity = 0, o.seek.t >= 1 && (o.seek = null), le = !0;
    else if (o.move)
      o.move.t = Math.min(1, o.move.t + L / o.move.dur), o.offset = o.move.from + o.move.delta * Hd(o.move.t), o.velocity = 0, le = !0, o.move.t >= 1 && (o.move = null, o.hold = A(se ? fe : z.speed).hold);
    else if (z.step && !o.reduced) {
      const Re = se ? fe : z.speed;
      if (o.velocity = 0, Re && (le = !0, o.hold -= L, o.hold <= 0)) {
        const Pe = Math.sign(Re) * z.dirSign;
        y(I(o.offset, Pe), A(Re).move);
      }
    } else {
      const Re = o.glide ? Fm : Om;
      o.velocity += (Te - o.velocity) * (1 - Math.exp(-L / Re)), o.glide && Math.abs(o.velocity - Te) < 2 && (o.glide = !1), Math.abs(o.velocity - Te) < 0.01 && (o.velocity = Te), o.offset += o.velocity * L, (o.velocity !== 0 || Te !== 0) && (le = !0);
    }
    if (!o.focused && !o.seek && !((gt = o.drag) != null && gt.active)) {
      const Re = (o.offset % Q + Q) % Q;
      o.move && (o.move.from += Re - o.offset), o.offset = Re;
    }
    const Ae = z.magnify > 0 && o.pointerInside && !o.reduced ? 1 : 0;
    o.mag !== Ae && (o.mag += (Ae - o.mag) * (1 - Math.exp(-L / (Ae ? 0.12 : 0.25))), Math.abs(Ae - o.mag) < 2e-3 && (o.mag = Ae), le = !0);
    const De = o.mag > 0 ? v() : null;
    if (De !== null) {
      o.magReady || (o.magU = De, o.magReady = !0);
      const Re = o.magU + (De - o.magU) * (1 - Math.exp(-L / 0.06));
      Math.abs(Re - De) > 0.05 && (le = !0), o.magU = Math.abs(Re - De) > 0.05 ? Re : De;
    } else o.mag === 0 && (o.magReady = !1);
    K(M), le && o.visible && !o.destroyed && (o.raf = requestAnimationFrame(ne));
  }, x = () => {
    o.raf || o.destroyed || !o.visible || (o.last = 0, o.raf = requestAnimationFrame(ne));
  }, k = (M) => {
    const z = i.getBoundingClientRect(), L = i.offsetWidth && z.width / i.offsetWidth || 1;
    return [(M.clientX - z.left) / L, (M.clientY - z.top) / L];
  }, j = () => {
    const M = o.geo;
    if (!M) return 1;
    if (M.mode === "orbit") return M.C / (2 * Math.PI * M.R * M.pf);
    const z = v();
    if (z === null || M.focus <= 0) return 1;
    const L = z / M.focusSigma;
    return 1 / (1 + M.focus * Math.exp(-L * L));
  }, R = (M) => {
    o.hovered = !0, M.pointerType !== "touch" && (o.pointerInside = !0, o.pointer = k(M)), x();
  }, S = () => {
    o.hovered = !1, o.pointerInside = !1, x();
  }, D = (M) => {
    if (o.pressedAt = performance.now(), !l.current.draggable || M.pointerType === "mouse" && M.button !== 0) return;
    const [z, L] = k(M);
    M.pointerType !== "touch" && (o.pointer = [z, L]), o.drag = { id: M.pointerId, x: z, y: L, active: !1, samples: [], scale: j(), anchor: 0, offset: 0 };
  }, U = (M) => {
    const z = l.current;
    M.pointerType !== "touch" && (o.pointer = k(M), o.pointerInside = !0);
    const L = o.drag;
    if (L && M.pointerId === L.id) {
      const [Q, le] = k(M), Ce = z.vertical ? le - L.y : Q - L.x, se = z.vertical ? Q - L.x : le - L.y;
      if (!L.active) {
        if (Math.abs(Ce) < qm) return x();
        if (Math.abs(se) > Math.abs(Ce))
          return o.drag = null, x();
        L.active = !0, L.anchor = Ce, L.offset = o.offset, o.move = null, o.seek = null, o.glide = !1, o.velocity = 0;
        try {
          i.setPointerCapture(M.pointerId);
        } catch {
        }
        i.setAttribute("data-dragging", "");
      }
      const fe = L.offset - (Ce - L.anchor) * L.scale, Te = o.period || 1;
      o.offset = (fe % Te + Te) % Te, L.offset += o.offset - fe;
      const Ae = performance.now();
      for (L.samples.push([Ae, Ce]); L.samples.length > 2 && Ae - L.samples[0][0] > 100; ) L.samples.shift();
    }
    x();
  }, F = (M, z) => {
    const L = o.drag;
    if (!L || M.pointerId !== L.id || (o.drag = null, !L.active)) return;
    i.removeAttribute("data-dragging");
    try {
      i.releasePointerCapture(M.pointerId);
    } catch {
    }
    const Q = l.current, le = performance.now();
    o.suppressUntil = le + 400;
    let Ce = 0;
    const se = L.samples;
    if (!z && se.length > 1) {
      const [fe, Te] = se[0], [Ae, De] = se[se.length - 1];
      Ae > fe && le - Ae < 80 && (Ce = ht(-(De - Te) / (Ae - fe) * 1e3 * L.scale, -Bd, Bd));
    }
    if (Q.step && !o.reduced) {
      const fe = w(o.offset + Ce * 0.35);
      y(fe, ht(0.3 + Math.abs(fe - o.offset) / 1800, 0.3, 0.8)), o.velocity = 0;
    } else
      o.velocity = Ce, o.glide = Math.abs(Ce) > 30;
    x();
  }, oe = (M) => F(M, !1), N = (M) => F(M, !0), V = (M) => {
    performance.now() < o.suppressUntil && (M.preventDefault(), M.stopPropagation(), o.suppressUntil = 0);
  }, ee = (M) => {
    l.current.draggable && M.preventDefault();
  }, ge = (M) => {
    const z = M.target;
    if (performance.now() - o.pressedAt < 800) return;
    o.focused = !0;
    const L = o.items.find((Q) => Q.el.contains(z));
    if (L && o.geo) {
      const Q = -o.offset - o.geo.lead + L.center - o.length / 2, le = o.geo.mode === "orbit" ? 1 : Math.max(0, o.length / 2 - L.size);
      Math.abs(Q) > le && (o.move = null, o.seek = { from: o.offset, delta: Q, t: 0, dur: ht(0.35 + Math.abs(Q) / 2e3, 0.35, 0.8) });
    }
    x();
  }, Ee = (M) => {
    i.contains(M.relatedTarget) || (o.focused = !1, x());
  }, be = () => {
    (i.scrollLeft || i.scrollTop) && (i.scrollLeft = 0, i.scrollTop = 0);
  }, ce = () => {
    const M = performance.now(), z = window.scrollY;
    if (o.scrollT && M > o.scrollT) {
      const L = (z - o.scrollY) / (M - o.scrollT) * 1e3;
      o.scrollVel += (ht(L, -6e3, 6e3) - o.scrollVel) * 0.5;
    }
    o.scrollY = z, o.scrollT = M, l.current.scrollBoost > 0 && x();
  }, W = () => {
    o.reduced = !!(m != null && m.matches), x();
  };
  i.addEventListener("pointerenter", R), i.addEventListener("pointerleave", S), i.addEventListener("pointerdown", D), i.addEventListener("pointermove", U), i.addEventListener("pointerup", oe), i.addEventListener("pointercancel", N), i.addEventListener("lostpointercapture", N), i.addEventListener("click", V, !0), i.addEventListener("dragstart", ee), i.addEventListener("focusin", ge), i.addEventListener("focusout", Ee), i.addEventListener("scroll", be), window.addEventListener("scroll", ce, { passive: !0 }), (de = m == null ? void 0 : m.addEventListener) == null || de.call(m, "change", W);
  let ie = null;
  const Y = /* @__PURE__ */ new Set(), C = () => {
    if (h(), b(), ie) {
      const M = u.children[0];
      for (const z of [i, M])
        z && !Y.has(z) && (ie.observe(z), Y.add(z));
    }
    o.last = 0, o.raf && cancelAnimationFrame(o.raf), o.raf = 0, o.geo && o.period > 0 && ne(performance.now());
  };
  typeof ResizeObserver < "u" ? ie = new ResizeObserver(() => {
    b(), o.geo && o.period > 0 && K(performance.now()), x();
  }) : window.addEventListener("resize", C);
  let T = null;
  typeof IntersectionObserver < "u" && (T = new IntersectionObserver(
    (M) => {
      const z = M[M.length - 1];
      o.visible = z.isIntersecting, o.visible && x();
    },
    { threshold: 0.1 }
  ), T.observe(i));
  const $e = () => {
    document.hidden || x();
  };
  return document.addEventListener("visibilitychange", $e), { refresh: C, wake: x, destroy: () => {
    var M;
    o.destroyed = !0, o.raf && cancelAnimationFrame(o.raf), i.removeEventListener("pointerenter", R), i.removeEventListener("pointerleave", S), i.removeEventListener("pointerdown", D), i.removeEventListener("pointermove", U), i.removeEventListener("pointerup", oe), i.removeEventListener("pointercancel", N), i.removeEventListener("lostpointercapture", N), i.removeEventListener("click", V, !0), i.removeEventListener("dragstart", ee), i.removeEventListener("focusin", ge), i.removeEventListener("focusout", Ee), i.removeEventListener("scroll", be), window.removeEventListener("scroll", ce), window.removeEventListener("resize", C), document.removeEventListener("visibilitychange", $e), (M = m == null ? void 0 : m.removeEventListener) == null || M.call(m, "change", W), ie == null || ie.disconnect(), T == null || T.disconnect();
  }, state: o };
}, gu = Se.memo(
  ({
    logos: i,
    speed: u = 120,
    direction: l = "left",
    width: f = "100%",
    logoHeight: m = 28,
    gap: o = 32,
    pauseOnHover: h,
    hoverSpeed: $,
    fadeOut: g = !0,
    fadeOutWidth: b = 0.12,
    scaleOnHover: v = !1,
    layout: I = "line",
    bend: w = 0.5,
    focus: y = 0,
    magnify: A = 0,
    tiltX: q = 0,
    tiltY: K = 0,
    step: ne = !1,
    muted: x = 0,
    labels: k = "none",
    draggable: j = !0,
    scrollBoost: R = 0,
    intro: S = !0,
    renderItem: D,
    ariaLabel: U = "Partner logos",
    className: F,
    style: oe
  }) => {
    const N = Se.useRef(null), V = Se.useRef(null), ee = Se.useRef(null), [{ copies: ge, primary: Ee }, be] = Se.useState({ copies: 3, primary: 1 }), [ce] = Se.useState(S), W = l === "up" || l === "down", ie = Se.useRef(null);
    ie.current = {
      speed: u,
      dirSign: (W ? l === "up" : l !== "right") ? 1 : -1,
      hoverValue: $ !== void 0 ? $ : h === !1 ? void 0 : 0,
      vertical: W,
      layout: I,
      bend: w,
      focus: y,
      magnify: A,
      tiltX: q,
      tiltY: K,
      step: ne,
      draggable: j,
      scrollBoost: R,
      intro: S,
      scaleOnHover: v,
      labels: k,
      links: i.some((de) => de.href)
    }, Dd(() => {
      const de = Vm(N.current, V.current, ie, be);
      return ee.current = de, () => {
        de.destroy(), ee.current = null;
      };
    }, []), Dd(() => {
      var de;
      (de = ee.current) == null || de.refresh();
    }, [
      ge,
      Ee,
      i,
      W,
      m,
      o,
      k,
      I,
      w,
      y,
      A,
      q,
      K,
      v
    ]), Se.useEffect(() => {
      var de;
      (de = ee.current) == null || de.wake();
    });
    const Y = Se.useMemo(
      () => Array.from({ length: ge }, (de, M) => {
        const z = M === Ee;
        return /* @__PURE__ */ p.jsx("ul", { className: "logoloop__list", role: "list", "aria-hidden": z ? void 0 : !0, children: i.map((L, Q) => {
          const le = `${M}-${Q}`, Ce = "node" in L, se = D ? D(L, le) : Ce ? /* @__PURE__ */ p.jsx("span", { className: "logoloop__node", "aria-hidden": !!L.href && !L.ariaLabel, children: L.node }) : /* @__PURE__ */ p.jsx(
            "img",
            {
              src: L.src,
              srcSet: L.srcSet,
              sizes: L.sizes,
              width: L.width,
              height: L.height,
              alt: L.alt ?? "",
              title: L.title,
              loading: "eager",
              decoding: "async",
              draggable: !1,
              onLoad: () => {
                var De;
                return (De = ee.current) == null ? void 0 : De.refresh();
              }
            }
          ), fe = (k === "inline" || k === "below") && L.title ? L.title : null, Te = /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
            se,
            fe && /* @__PURE__ */ p.jsx("span", { className: "logoloop__label", "aria-hidden": !Ce && !!L.alt, children: fe })
          ] }), Ae = Ce ? L.ariaLabel ?? L.title : L.alt ?? L.title;
          return /* @__PURE__ */ p.jsxs(
            "li",
            {
              className: "logoloop__item",
              role: "listitem",
              "data-color": L.hoverColor ? "" : void 0,
              style: L.hoverColor ? { "--logoloop-item-color": L.hoverColor } : void 0,
              children: [
                L.href ? /* @__PURE__ */ p.jsx(
                  "a",
                  {
                    className: "logoloop__content",
                    href: L.href,
                    "data-link": L.spa ? "" : void 0,
                    "aria-label": Ae || "logo link",
                    target: L.spa ? void 0 : "_blank",
                    rel: L.spa ? void 0 : "noreferrer noopener",
                    draggable: !1,
                    tabIndex: z ? void 0 : -1,
                    children: Te
                  }
                ) : /* @__PURE__ */ p.jsx("div", { className: "logoloop__content", children: Te }),
                k === "hover" && L.title && /* @__PURE__ */ p.jsx("span", { className: "logoloop__tip", "aria-hidden": "true", children: L.title })
              ]
            },
            le
          );
        }) }, M);
      }),
      [ge, Ee, i, D, k]
    ), C = g ? Hm(b, W) : void 0, T = ht(x, 0, 1), $e = {
      width: W ? zl(f) === "100%" ? void 0 : zl(f) : zl(f) ?? "100%",
      "--logoloop-gap": `${o}px`,
      "--logoloop-logoHeight": `${m}px`,
      ...T > 0 && {
        "--logoloop-gray": Math.min(1, T * 2).toFixed(3),
        "--logoloop-dim": (1 - T * 0.6).toFixed(3)
      },
      ...C && { WebkitMaskImage: C, maskImage: C },
      ...oe
    }, ue = [
      "logoloop",
      W ? "logoloop--vertical" : "logoloop--horizontal",
      v && "logoloop--scale-hover",
      F
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ p.jsx(
      "div",
      {
        ref: N,
        className: ue,
        style: $e,
        role: "region",
        "aria-label": U,
        "data-intro": ce ? "" : void 0,
        "data-draggable": j ? "" : void 0,
        "data-muted": T > 0 ? "" : void 0,
        "data-labels": k !== "none" ? k : void 0,
        children: /* @__PURE__ */ p.jsx("div", { className: "logoloop__track", ref: V, children: Y })
      }
    );
  }
);
gu.displayName = "LogoLoop";
const Wm = [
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
function Gm() {
  return /* @__PURE__ */ p.jsxs("div", { className: "brand-loop-strip", "aria-label": "Featured motorcycle marques", children: [
    /* @__PURE__ */ p.jsxs("div", { className: "brand-loop-header", children: [
      /* @__PURE__ */ p.jsxs("span", { className: "eyebrow-label", children: [
        /* @__PURE__ */ p.jsx("span", { className: "status-dot" }),
        "Marques & Engineering Partners"
      ] }),
      /* @__PURE__ */ p.jsx("span", { className: "small-text muted", children: "Select any brand to filter verified motorcycles" })
    ] }),
    /* @__PURE__ */ p.jsx(
      gu,
      {
        logos: Wm,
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
function Km(i) {
  const u = String(i.make || "").toUpperCase(), l = String(i.model || "").toUpperCase();
  return u.includes("KTM") || l.includes("DUKE") ? "DUKE" : l.includes("TRIPLE") ? "TRIPLE" : l.includes("CLASSIC") ? "CLASSIC" : l.includes("R15") ? "RACING" : l.split(/\s+/)[0] || "MOTO";
}
function Qm(i) {
  if (!i.length) return [];
  const u = i.find((f) => String(f.vehicle.make).toLowerCase().includes("ktm")), l = i.filter((f) => !u || f.id !== u.id);
  return (u ? [u, ...l] : l).slice(0, 4);
}
async function Ym(i) {
  var ge, Ee;
  const u = me.publicSettings.platform_title || "AutoSphere Moto";
  i.innerHTML = `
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
          <p>${c(u)} connects external bike evaluation, 12-section PPI inspections, My Bike Garage, and Reverse Auction spare parts.</p>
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
  let l = [], f = [], m = 0, o = "all", h = "";
  const $ = document.getElementById("hero-kicker"), g = document.getElementById("hero-bgword"), b = document.getElementById("hero-bike-stage"), v = document.getElementById("hero-caption"), I = document.getElementById("hero-step-list"), w = document.getElementById("hero-fab-link"), y = document.getElementById("hero-rail-compare"), A = document.getElementById("hero-rail-fav"), q = document.getElementById("home-bikes-grid"), K = document.getElementById("home-lineup-more"), ne = document.getElementById("lineup-count"), x = document.getElementById("hs-q"), k = document.getElementById("hs-clear-btn"), j = document.getElementById("home-cmp-btn"), R = document.getElementById("home-quick-compare"), S = () => {
    const be = nn().length;
    if (j && (j.textContent = `Compare Bikes (${be}) →`), f[m]) {
      const ce = f[m].id, W = nn().includes(ce);
      y && (y.classList.toggle("active", W), y.setAttribute("aria-pressed", String(W)), y.textContent = W ? "✓" : "+");
      const ie = document.getElementById("hero-inline-compare");
      ie && (ie.textContent = W ? "✓ In Comparison" : "+ Compare");
    }
  }, D = () => {
    if (!i.isConnected) {
      window.removeEventListener("autosphere:compare-change", D);
      return;
    }
    S();
  };
  window.addEventListener("autosphere:compare-change", D);
  const U = (be) => {
    var $e, ue, de;
    if (!f.length) return;
    m = (be + f.length) % f.length;
    const ce = f[m], W = ce.vehicle, ie = (ue = ($e = ce.gallery) == null ? void 0 : $e[0]) == null ? void 0 : ue.url;
    $.textContent = W.make.toUpperCase(), g.textContent = Km(W), b.innerHTML = ie ? `<img src="${c(ie)}" alt="${c(W.year + " " + W.make + " " + W.model)}" />` : Nr(), b.classList.add("is-3d"), b.style.setProperty("--hero-rotate-y", "0deg"), b.style.setProperty("--hero-rotate-x", "0deg"), b.onpointermove = (M) => {
      if (M.pointerType === "touch") return;
      const z = b.getBoundingClientRect(), L = ((M.clientX - z.left) / z.width - 0.5) * 2, Q = ((M.clientY - z.top) / z.height - 0.5) * 2;
      b.style.setProperty("--hero-rotate-y", `${L * 8}deg`), b.style.setProperty("--hero-rotate-x", `${Q * -5}deg`);
    }, b.onpointerleave = () => {
      b.style.setProperty("--hero-rotate-y", "0deg"), b.style.setProperty("--hero-rotate-x", "0deg");
    }, b.ondblclick = () => {
      b.style.setProperty("--hero-rotate-y", "0deg"), b.style.setProperty("--hero-rotate-x", "0deg");
    };
    const Y = () => {
      window.appNavigate && window.appNavigate(`/listings/${ce.id}`);
    };
    b.onclick = Y, b.setAttribute("role", "button"), b.setAttribute("tabindex", "0"), b.setAttribute("aria-label", `Inspect ${W.year} ${W.make} ${W.model}`), b.onkeydown = (M) => {
      (M.key === "Enter" || M.key === " ") && (M.preventDefault(), Y());
    };
    const C = nn().includes(ce.id), T = Ql().includes(ce.id);
    v.innerHTML = `
      <h1 class="moto-hero-model-line">${c(`${W.make} ${W.model}`.toUpperCase())}</h1>
      <div class="moto-hero-sub-meta">
        <span class="moto-hero-price">${he(ce.asking_price)} · ${c(W.year)} · ${Nt(W.odometer_km)}</span>
        ${ce.approved_inspection ? Ve(`PPI ${ce.approved_inspection.recommendation}`, "success", "✓") : ""}
        <a href="/listings/${ce.id}" data-link class="btn btn-primary btn-sm">Inspect Bike →</a>
        <button type="button" id="hero-inline-compare" class="btn btn-secondary btn-sm">${C ? "✓ In Comparison" : "+ Compare"}</button>
      </div>
    `, (de = document.getElementById("hero-inline-compare")) == null || de.addEventListener("click", () => {
      const M = Ji(ce.id);
      if (M.limitHit) {
        G(`Compare up to ${aa} motorcycles at once.`, "error");
        return;
      }
      es(document), S(), document.getElementById("hero-inline-compare").textContent = M.selected ? "✓ In Comparison" : "+ Compare";
    }), w && w.setAttribute("href", `/listings/${ce.id}`), y && (y.classList.toggle("active", C), y.setAttribute("aria-pressed", String(C)), y.textContent = C ? "✓" : "+"), A && (A.classList.toggle("active", T), A.setAttribute("aria-pressed", String(T))), I.querySelectorAll(".hero-step-num").forEach((M, z) => {
      const L = z === m;
      M.classList.toggle("active", L), M.setAttribute("aria-selected", String(L));
    });
  };
  y == null || y.addEventListener("click", () => {
    const be = f[m];
    if (!be) return;
    if (Ji(be.id).limitHit) {
      G(`Compare up to ${aa} motorcycles at once.`, "error");
      return;
    }
    es(document), S();
  }), A == null || A.addEventListener("click", () => {
    const be = f[m];
    if (!be) return;
    const ce = fu(be.id);
    A.classList.toggle("active", ce), A.setAttribute("aria-pressed", String(ce)), G(ce ? "Saved motorcycle to favorites." : "Removed from favorites.", "info");
  }), (ge = document.getElementById("hero-prev-btn")) == null || ge.addEventListener("click", () => U(m - 1)), (Ee = document.getElementById("hero-next-btn")) == null || Ee.addEventListener("click", () => U(m + 1));
  const F = 5, oe = () => {
    const be = !!(h.trim() || o !== "all");
    k.hidden = !be;
    const ce = h.trim().toLowerCase(), W = l.filter((Y) => {
      var T;
      const C = Y.vehicle;
      return !(o === "ppi" && !Y.approved_inspection || o === "under_250k" && Number(Y.asking_price) > 25e4 || ce && !`${C.year} ${C.make} ${C.model} ${C.variant || ""} ${C.city || ""} ${C.engine_spec || ""} ${((T = Y.seller) == null ? void 0 : T.display_name) || ""}`.toLowerCase().includes(ce));
    }), ie = W.slice(0, F);
    if (ne && (ne.textContent = W.length > F ? `Top ${ie.length} of ${W.length} motorcycles` : `${ie.length} motorcycle${ie.length === 1 ? "" : "s"}`), !ie.length) {
      q.innerHTML = `<div style="grid-column:1/-1;">${Gt(
        "No matching motorcycles",
        "Try resetting filters or evaluate an external motorcycle directly.",
        '<a href="/vehicle-want" data-link class="btn btn-primary btn-sm">Evaluate External Bike →</a>'
      )}</div>`, K && (K.hidden = !0);
      return;
    }
    if (q.innerHTML = ie.map((Y) => Yl(Y, { highlightQuery: h.trim() })).join(""), Xl(q), Zl(q), K)
      if (W.length > F) {
        const Y = h.trim() ? `/bikes?q=${encodeURIComponent(h.trim())}` : "/bikes";
        K.hidden = !1, K.innerHTML = `
          <span class="small-text muted">Showing the top ${ie.length} flagship matches out of ${W.length} approved motorcycles.</span>
          <a href="${Y}" data-link class="btn btn-secondary btn-sm">Explore All ${W.length} Motorcycles →</a>
        `;
      } else
        K.hidden = !0, K.innerHTML = "";
  };
  let N = null;
  x.addEventListener("input", (be) => {
    h = be.target.value, clearTimeout(N), N = setTimeout(oe, 60);
  }), i.querySelectorAll("[data-chip]").forEach((be) => {
    be.addEventListener("click", () => {
      o = be.dataset.chip, i.querySelectorAll("[data-chip]").forEach((ce) => {
        ce.setAttribute("aria-pressed", ce.dataset.chip === o ? "true" : "false");
      }), oe();
    });
  }), k.addEventListener("click", () => {
    h = "", o = "all", x.value = "", i.querySelectorAll("[data-chip]").forEach((be) => {
      be.setAttribute("aria-pressed", be.dataset.chip === "all" ? "true" : "false");
    }), oe();
  });
  const V = () => {
    if (l.length < 2) {
      R.innerHTML = Gt(
        "Need at least 2 motorcycles for comparison",
        "Seed demo listings or add a second motorcycle listing to compare specs side-by-side."
      );
      return;
    }
    let be = l[0].id, ce = l[1].id;
    const W = l.find((C) => String(C.vehicle.make).toLowerCase().includes("ktm")), ie = l.find((C) => String(C.vehicle.make).toLowerCase().includes("triumph"));
    W && ie && (be = W.id, ce = ie.id);
    const Y = () => {
      var z, L, Q, le, Ce, se;
      const C = l.find((fe) => fe.id === Number(be)) || l[0], T = l.find((fe) => fe.id === Number(ce)) || l[1] || l[0], $e = Math.min(Number(C.asking_price), Number(T.asking_price)), ue = Math.min(Number(C.vehicle.odometer_km), Number(T.vehicle.odometer_km)), de = (/* @__PURE__ */ new Set([Number(C.asking_price), Number(T.asking_price)])).size > 1, M = (/* @__PURE__ */ new Set([Number(C.vehicle.odometer_km), Number(T.vehicle.odometer_km)])).size > 1;
      R.innerHTML = `
        <div class="grid grid-2" style="margin-bottom:18px;">
          <div class="field">
            <label for="qc-bike-a">Motorcycle A</label>
            <select id="qc-bike-a">
              ${l.map((fe) => `<option value="${fe.id}" ${fe.id === C.id ? "selected" : ""}>${c(fe.vehicle.year)} ${c(fe.vehicle.make)} ${c(fe.vehicle.model)} (${he(fe.asking_price)})</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="qc-bike-b">Motorcycle B</label>
            <select id="qc-bike-b">
              ${l.map((fe) => `<option value="${fe.id}" ${fe.id === T.id ? "selected" : ""}>${c(fe.vehicle.year)} ${c(fe.vehicle.make)} ${c(fe.vehicle.model)} (${he(fe.asking_price)})</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="compare-matrix-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th class="cmp-metric-col">Metric</th>
                <th class="compare-bike-head">
                  <div class="compare-bike-photo">${(L = (z = C.gallery) == null ? void 0 : z[0]) != null && L.url ? `<img src="${c(C.gallery[0].url)}" alt="${c(C.vehicle.model)}" />` : Nr()}</div>
                  <strong>${c(C.vehicle.make)} ${c(C.vehicle.model)}</strong>
                </th>
                <th class="compare-bike-head">
                  <div class="compare-bike-photo">${(le = (Q = T.gallery) == null ? void 0 : Q[0]) != null && le.url ? `<img src="${c(T.gallery[0].url)}" alt="${c(T.vehicle.model)}" />` : Nr()}</div>
                  <strong>${c(T.vehicle.make)} ${c(T.vehicle.model)}</strong>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Asking Price</td>
                <td class="tabular"><strong>${he(C.asking_price)}</strong>${de && Number(C.asking_price) === $e ? '<span class="cmp-winner">Lower</span>' : ""}</td>
                <td class="tabular"><strong>${he(T.asking_price)}</strong>${de && Number(T.asking_price) === $e ? '<span class="cmp-winner">Lower</span>' : ""}</td>
              </tr>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Year &amp; Odometer</td>
                <td class="tabular">${c(C.vehicle.year)} · ${Nt(C.vehicle.odometer_km)}${M && Number(C.vehicle.odometer_km) === ue ? '<span class="cmp-winner">Less Km</span>' : ""}</td>
                <td class="tabular">${c(T.vehicle.year)} · ${Nt(T.vehicle.odometer_km)}${M && Number(T.vehicle.odometer_km) === ue ? '<span class="cmp-winner">Less Km</span>' : ""}</td>
              </tr>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Engine / Spec</td>
                <td>${c(C.vehicle.engine_spec || C.vehicle.fuel_type)}</td>
                <td>${c(T.vehicle.engine_spec || T.vehicle.fuel_type)}</td>
              </tr>
              <tr>
                <td class="cmp-metric-col">PPI Status</td>
                <td>${C.approved_inspection ? Ve(`PPI ${C.approved_inspection.recommendation}`, "success", "✓") : '<span class="muted">Not inspected</span>'}</td>
                <td>${T.approved_inspection ? Ve(`PPI ${T.approved_inspection.recommendation}`, "success", "✓") : '<span class="muted">Not inspected</span>'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="flex-between" style="margin-top:16px;">
          <span class="small-text muted">Need 3 motorcycles, completeness scores, and difference highlighting?</span>
          <a href="/compare?ids=${C.id},${T.id}" data-link class="btn btn-primary btn-sm">Open Full Comparison Matrix →</a>
        </div>
      `, (Ce = document.getElementById("qc-bike-a")) == null || Ce.addEventListener("change", (fe) => {
        be = Number(fe.target.value), Y();
      }), (se = document.getElementById("qc-bike-b")) == null || se.addEventListener("change", (fe) => {
        ce = Number(fe.target.value), Y();
      });
    };
    Y();
  }, ee = document.getElementById("home-brand-loop-host");
  ee && hu(ee, du.createElement(Gm));
  try {
    if (l = (await J("/api/listings?category=bike&page_size=50")).items || [], !l.length) {
      $.textContent = "AUTOSPHERE", g.textContent = "MOTO", b.innerHTML = Nr(), q.innerHTML = `<div style="grid-column:1/-1;">${Gt(
        "No approved motorcycles yet",
        "Sign in as a seller or admin to publish verified motorcycle listings.",
        '<a href="/account" data-link class="btn btn-primary btn-sm">Account &amp; Sign In →</a>'
      )}</div>`, R.innerHTML = Gt("No motorcycles loaded", "Add verified listings to compare motorcycles.");
      return;
    }
    f = Qm(l), I.innerHTML = f.map(
      (ce, W) => `
        <button
          type="button"
          class="hero-step-num${W === 0 ? " active" : ""}"
          data-hero-idx="${W}"
          role="tab"
          aria-selected="${W === 0 ? "true" : "false"}"
          title="${c(ce.vehicle.make + " " + ce.vehicle.model)}"
        >0${W + 1}</button>`
    ).join(""), I.querySelectorAll("[data-hero-idx]").forEach((ce) => {
      ce.addEventListener("click", () => U(Number(ce.dataset.heroIdx)));
    }), U(0), oe(), V(), S();
  } catch (be) {
    q.innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${c(be.message)}</div>`;
  }
}
async function Zm(i) {
  if (!me.user) {
    i.innerHTML = Gt(
      "Sign in to manage Pre-Purchase Inspections (PPI/PDI)",
      "Customers, inspectors, garage partners, and admins can track inspection bookings, 12-section checklists, evidence, and PDF reports.",
      `<a href="${c(rn())}" data-link class="btn btn-primary">Sign In</a>`
    );
    return;
  }
  const u = new URLSearchParams(window.location.search);
  let l = u.get("booking") ? Number(u.get("booking")) : null, f = 0;
  const m = St("inspector", "garage_partner", "admin");
  i.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Verified Diagnostics &amp; Evidence</span>
        <h1 class="h1" style="margin-top:10px;">Pre-Purchase Inspections (PPI / PDI)</h1>
        <p class="muted">12-section component checklist, photo evidence, repair estimates, and admin-reviewed BUY / NEGOTIATE / AVOID reports.</p>
      </div>
      <div class="flex-row">
        <button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="mine">My Bookings</button>
        ${m ? '<button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="assigned">Assigned to Me</button>' : ""}
        ${St("admin") ? '<button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="all">All Bookings (Admin)</button>' : ""}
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
  let o = St("inspector", "garage_partner") && !St("admin") ? "assigned" : "mine";
  const h = () => {
    i.querySelectorAll(".scope-tab").forEach((b) => {
      const v = b.dataset.scope === o;
      b.classList.toggle("btn-primary", v), b.classList.toggle("btn-secondary", !v), b.setAttribute("aria-pressed", String(v));
    }), i.querySelectorAll(".insp-item-btn").forEach((b) => {
      const v = Number(b.dataset.id) === Number(l);
      b.classList.toggle("active", v), b.setAttribute("aria-pressed", String(v)), v ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current");
    });
  }, $ = async (b = !1) => {
    const v = document.getElementById("insp-list"), I = document.getElementById("insp-detail");
    h();
    try {
      const w = await J(`/api/inspections/bookings?scope=${o}`);
      if (!w.bookings.length) {
        l = null, v.innerHTML = `<p class="small-text muted">No bookings in '${c(o)}' view. Book a PPI from any motorcycle listing or Evaluate a Bike.</p>`, !b && I && (delete I.dataset.loaded, I.classList.remove("is-loading"), I.innerHTML = '<p class="muted">No inspection bookings found in this view.</p>');
        return;
      }
      (!l || !w.bookings.some((y) => Number(y.id) === Number(l))) && (b || (l = Number(w.bookings[0].id))), v.innerHTML = w.bookings.map(
        (y) => `
          <button type="button" class="insp-item-btn${Number(y.id) === Number(l) ? " active" : ""}" data-id="${y.id}" aria-pressed="${Number(y.id) === Number(l) ? "true" : "false"}">
            <div class="flex-between">
              <strong>#${y.id} • ${c(y.year)} ${c(y.make)} ${c(y.model)}</strong>
              ${dt(y.status)}
            </div>
            <div class="small-text muted">${c(y.location)} • Preferred: ${vn(y.preferred_date)}</div>
            <div class="small-text muted">Fee: ${he(y.fee_amount)} (${c(y.payment_status)})</div>
          </button>`
      ).join(""), v.querySelectorAll(".insp-item-btn").forEach((y) => {
        y.addEventListener("click", () => g(y.dataset.id));
      }), h(), !b && l && await g(l);
    } catch (w) {
      v.innerHTML = `<div class="alert alert-danger">${c(w.message)}</div>`;
    }
  }, g = async (b) => {
    const v = document.getElementById("insp-detail");
    l = Number(b), h();
    const I = ++f;
    v.dataset.loaded === "1" ? v.classList.add("is-loading") : v.innerHTML = '<div class="spinner"></div>';
    try {
      const w = await J(`/api/inspections/bookings/${b}`);
      if (I !== f) return;
      v.classList.remove("is-loading"), v.dataset.loaded = "1";
      const y = w.booking, A = w.vehicle, q = w.assignments[0] || null, K = St("admin") || q && q.assignee_user_id === me.user.id && (q.assignee_type !== "garage_partner" || q.acceptance_state === "accepted"), ne = q && q.assignee_user_id === me.user.id && q.acceptance_state === "pending", x = w.report ? `
          <div class="alert ${w.report.recommendation === "BUY" ? "alert-success" : w.report.recommendation === "AVOID" ? "alert-danger" : "alert-warn"}">
            <div class="flex-between">
              <div>
                <strong>Recommendation: ${c(w.report.recommendation)}</strong> (Report v${w.report.version} • ${c(w.report.report_date)})
              </div>
              ${dt(w.report.review_status)}
            </div>
            <p style="margin-top:6px;">${c(w.report.recommendation_reasons)}</p>
            <p class="small-text">
              <strong>Estimated Repair Band:</strong> ${he(w.report.repair_total_low)} – ${he(w.report.repair_total_high)}<br/>
              <strong>Assumptions:</strong> ${c(w.report.repair_assumptions)}
            </p>
            ${w.report.market_val_low !== null ? `
              <p class="small-text">
                <strong>Market Range:</strong> ${he(w.report.market_val_low)} – ${he(w.report.market_val_high)}
                | <strong>Negotiation Band:</strong> ${he(w.report.negotiation_low)} – ${he(w.report.negotiation_high)}<br/>
                <em>Basis: ${c(w.report.valuation_basis)}</em>
              </p>` : `<p class="small-text"><em>${c(w.report.valuation_basis || "Market valuation omitted due to sparse comparables.")}</em></p>`}
            <p class="small-text"><strong>Limitations:</strong> ${c(w.report.limitations)}</p>
            <a href="/api/inspections/bookings/${y.id}/report.pdf" target="_blank" class="btn btn-secondary btn-sm">⬇ Download PDF Report</a>
          </div>` : `<div class="alert alert-info small-text">
             ${w.pending_report_count > 0 ? "An inspection report was submitted and is awaiting admin review/approval." : "No formal report submitted yet."}
           </div>`;
      v.innerHTML = `
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <h2 class="h2">Booking #${y.id} — ${c(A.year)} ${c(A.make)} ${c(A.model)}</h2>
            <p class="small-text muted">${Nt(A.odometer_km)} • ${c(y.location)} • Customer: ${c(w.customer.full_name)}</p>
          </div>
          ${dt(y.status)}
        </div>

        ${q ? `
          <div class="alert alert-info small-text" style="margin-bottom:10px;">
            <strong>Assigned To:</strong> ${c(q.assignee_name)} (${c(q.assignee_type)}) —
            Acceptance: ${dt(q.acceptance_state)}
            ${ne ? `
              <div class="flex-row" style="margin-top:8px;">
                <button type="button" class="btn btn-success btn-sm" id="btn-accept-assign">Accept Assignment</button>
                <button type="button" class="btn btn-danger btn-sm" id="btn-reject-assign">Reject Assignment</button>
              </div>` : ""}
          </div>` : '<div class="alert alert-warn small-text" style="margin-bottom:10px;">Awaiting admin assignment to an inspector or garage partner.</div>'}

        ${x}

        <div class="flex-between" style="margin:14px 0 8px;">
          <h3 class="h3">12-Section Checklist (${w.checklist_summary.checked}/${w.checklist_summary.total} checked, ${w.checklist_summary.not_tested_or_unchecked} not tested)</h3>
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
                ${w.checklist.map(
        (k) => `
                  <tr data-key="${c(k.item_key)}">
                    <td><strong>${c(k.item_label)}</strong><div class="small-text muted">${c(k.section.replaceAll("_", " "))}</div></td>
                    <td>
                      <select class="ck-state" ${K ? "" : "disabled"}>
                        <option value="not_tested" ${k.state === "not_tested" ? "selected" : ""}>not_tested</option>
                        <option value="not_checked" ${k.state === "not_checked" ? "selected" : ""}>not_checked</option>
                        <option value="not_applicable" ${k.state === "not_applicable" ? "selected" : ""}>not_applicable</option>
                        <option value="checked" ${k.state === "checked" ? "selected" : ""}>checked</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-cond" ${K ? "" : "disabled"}>
                        <option value="na" ${k.condition_rating === "na" ? "selected" : ""}>na</option>
                        <option value="good" ${k.condition_rating === "good" ? "selected" : ""}>good</option>
                        <option value="fair" ${k.condition_rating === "fair" ? "selected" : ""}>fair</option>
                        <option value="attention" ${k.condition_rating === "attention" ? "selected" : ""}>attention</option>
                        <option value="critical" ${k.condition_rating === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-sev" ${K ? "" : "disabled"}>
                        <option value="none" ${k.severity === "none" ? "selected" : ""}>none</option>
                        <option value="minor" ${k.severity === "minor" ? "selected" : ""}>minor</option>
                        <option value="moderate" ${k.severity === "moderate" ? "selected" : ""}>moderate</option>
                        <option value="major" ${k.severity === "major" ? "selected" : ""}>major</option>
                        <option value="critical" ${k.severity === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td style="min-width:130px;">
                      <input type="number" class="ck-low" value="${k.repair_est_low}" min="0" placeholder="Min" style="width:60px;" ${K ? "" : "disabled"} />
                      <input type="number" class="ck-high" value="${k.repair_est_high}" min="0" placeholder="Max" style="width:60px;" ${K ? "" : "disabled"} />
                    </td>
                    <td style="min-width:160px;">
                      <input type="text" class="ck-defect" value="${c(k.defect_description || k.remarks || "")}" placeholder="Findings / remarks" ${K ? "" : "disabled"} />
                    </td>
                  </tr>`
      ).join("")}
              </tbody>
            </table>
          </div>
          ${K ? '<button type="submit" class="btn btn-primary btn-sm" style="align-self:flex-start;">Save Checklist Progress</button>' : ""}
        </form>

        <div class="section-block" style="margin-top:16px;">
          <h3 class="h3">Photo Evidence (${w.evidence.length})</h3>
          <div class="grid grid-3" style="margin-bottom:10px;">
            ${w.evidence.map(
        (k) => `
              <div class="card" style="padding:8px;">
                <img src="${c(k.url)}" alt="${c(k.caption)}" style="width:100%;height:110px;object-fit:cover;border-radius:6px;" />
                <div class="small-text" style="margin-top:4px;">${c(k.caption)}</div>
              </div>`
      ).join("") || '<p class="small-text muted">No evidence uploaded yet.</p>'}
          </div>
          ${K ? `
            <form id="evidence-form" class="flex-row">
              <input type="file" id="ev-file" accept="image/jpeg,image/png,image/webp" required />
              <input type="text" id="ev-caption" placeholder="Caption linked to finding" required style="padding:6px 10px;border:1px solid var(--border-strong);border-radius:6px;" />
              <button type="submit" class="btn btn-secondary btn-sm">Upload Evidence</button>
            </form>` : ""}
        </div>

        ${K ? `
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
      `, ne && (v.querySelector("#btn-accept-assign").addEventListener("click", async () => {
        try {
          await J(`/api/inspections/bookings/${y.id}/respond`, {
            method: "POST",
            body: { acceptance_state: "accepted", response_note: "Accepted by partner" }
          }), G("Assignment accepted!", "success"), await g(y.id), $(!0);
        } catch (k) {
          G(k.message, "error");
        }
      }), v.querySelector("#btn-reject-assign").addEventListener("click", async () => {
        try {
          await J(`/api/inspections/bookings/${y.id}/respond`, {
            method: "POST",
            body: { acceptance_state: "rejected", response_note: "Unavailable for slot" }
          }), G("Assignment rejected.", "info"), await g(y.id), $(!0);
        } catch (k) {
          G(k.message, "error");
        }
      })), K && (v.querySelector("#checklist-form").addEventListener("submit", async (k) => {
        k.preventDefault(), await Ke(k.target, async () => {
          const j = [];
          v.querySelectorAll("tbody tr[data-key]").forEach((R) => {
            j.push({
              item_key: R.dataset.key,
              state: R.querySelector(".ck-state").value,
              condition_rating: R.querySelector(".ck-cond").value,
              severity: R.querySelector(".ck-sev").value,
              repair_est_low: Number(R.querySelector(".ck-low").value || 0),
              repair_est_high: Number(R.querySelector(".ck-high").value || 0),
              defect_description: R.querySelector(".ck-defect").value || null
            });
          });
          try {
            await J(`/api/inspections/bookings/${y.id}/checklist`, { method: "PUT", body: { items: j } }), G("Checklist saved! (Untested items remain strictly marked not passed.)", "success"), await g(y.id), $(!0);
          } catch (R) {
            G(R.message, "error");
          }
        });
      }), v.querySelector("#evidence-form").addEventListener("submit", async (k) => {
        k.preventDefault(), await Ke(k.target, async () => {
          const j = v.querySelector("#ev-file").files[0], R = v.querySelector("#ev-caption").value;
          try {
            const S = await Wn(j, "inspection_evidence", "inspection_booking", y.id);
            await J(`/api/inspections/bookings/${y.id}/evidence`, {
              method: "POST",
              body: { file_id: S.file.id, caption: R }
            }), G("Evidence photo uploaded!", "success"), await g(y.id);
          } catch (S) {
            G(S.message, "error");
          }
        });
      }), v.querySelector("#submit-report-form").addEventListener("submit", async (k) => {
        k.preventDefault(), await Ke(k.target, async () => {
          const j = new FormData(k.target);
          try {
            await J(`/api/inspections/bookings/${y.id}/report`, {
              method: "POST",
              body: {
                recommendation: j.get("recommendation"),
                recommendation_reasons: j.get("recommendation_reasons"),
                repair_assumptions: j.get("repair_assumptions")
              }
            }), G("Report submitted for admin approval!", "success"), await g(y.id), $(!0);
          } catch (R) {
            G(R.message, "error");
          }
        });
      }));
    } catch (w) {
      if (I !== f) return;
      v.classList.remove("is-loading"), delete v.dataset.loaded, v.innerHTML = `<div class="alert alert-danger">${c(w.message)}</div>`;
    }
  };
  i.querySelectorAll(".scope-tab").forEach((b) => {
    b.addEventListener("click", () => {
      o = b.dataset.scope, l = null, $();
    });
  }), await $();
}
const Xm = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none"
}, fn = Se.forwardRef(({ color: i = "currentColor", size: u = 24, strokeWidth: l, absoluteStrokeWidth: f = !1, className: m = "", altIcon: o, showAlt: h = !1, icon: $, primaryColor: g, secondaryColor: b, disableSecondaryOpacity: v = !1, ...I }, w) => {
  const y = l !== void 0 ? f ? Number(l) * 24 / Number(u) : l : void 0, A = y !== void 0 ? {
    strokeWidth: y,
    stroke: "currentColor"
  } : {}, q = {
    ref: w,
    ...Xm,
    width: u,
    height: u,
    color: g || i,
    className: m,
    ...A,
    ...I
  }, ne = [...h && o ? o : $].sort(([, x], [, k]) => {
    const j = x.opacity !== void 0;
    return k.opacity !== void 0 ? 1 : j ? -1 : 0;
  }).map(([x, k]) => {
    const j = k.opacity !== void 0, R = j && !v ? k.opacity : void 0, S = b ? {
      ...k.stroke !== void 0 ? {
        stroke: j ? b : g || i
      } : {
        fill: j ? b : g || i
      }
    } : {};
    return Se.createElement(x, {
      ...k,
      ...A,
      ...S,
      opacity: R,
      key: k.key
    });
  });
  return Se.createElement("svg", q, ne);
});
fn.displayName = "HugeiconsIcon";
const Jm = [
  ["path", { d: "M18.9905 19H19M18.9905 19C18.3678 19.6175 17.2393 19.4637 16.4479 19.4637C15.4765 19.4637 15.0087 19.6537 14.3154 20.347C13.7251 20.9374 12.9337 22 12 22C11.0663 22 10.2749 20.9374 9.68457 20.347C8.99128 19.6537 8.52349 19.4637 7.55206 19.4637C6.76068 19.4637 5.63218 19.6175 5.00949 19C4.38181 18.3776 4.53628 17.2444 4.53628 16.4479C4.53628 15.4414 4.31616 14.9786 3.59938 14.2618C2.53314 13.1956 2.00002 12.6624 2 12C2.00001 11.3375 2.53312 10.8044 3.59935 9.73817C4.2392 9.09832 4.53628 8.46428 4.53628 7.55206C4.53628 6.76065 4.38249 5.63214 5 5.00944C5.62243 4.38178 6.7556 4.53626 7.55208 4.53626C8.46427 4.53626 9.09832 4.2392 9.73815 3.59937C10.8044 2.53312 11.3375 2 12 2C12.6625 2 13.1956 2.53312 14.2618 3.59937C14.9015 4.23907 15.5355 4.53626 16.4479 4.53626C17.2393 4.53626 18.3679 4.38247 18.9906 5C19.6182 5.62243 19.4637 6.75559 19.4637 7.55206C19.4637 8.55858 19.6839 9.02137 20.4006 9.73817C21.4669 10.8044 22 11.3375 22 12C22 12.6624 21.4669 13.1956 20.4006 14.2618C19.6838 14.9786 19.4637 15.4414 19.4637 16.4479C19.4637 17.2444 19.6182 18.3776 18.9905 19Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M9 12.8929C9 12.8929 10.2 13.5447 10.8 14.5C10.8 14.5 12.6 10.75 15 9.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], ef = [
  ["path", { d: "M13.5 13L17 9M14 15C14 16.1046 13.1046 17 12 17C10.8954 17 10 16.1046 10 15C10 13.8954 10.8954 13 12 13C13.1046 13 14 13.8954 14 15Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M6 12C6 8.68629 8.68629 6 12 6C13.0929 6 14.1175 6.29218 15 6.80269", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M2.50006 12.0001C2.50006 7.52172 2.50006 5.28255 3.8913 3.8913C5.28255 2.50006 7.52172 2.50006 12.0001 2.50006C16.4784 2.50006 18.7176 2.50006 20.1088 3.8913C21.5001 5.28255 21.5001 7.52172 21.5001 12.0001C21.5001 16.4784 21.5001 18.7176 20.1088 20.1088C18.7176 21.5001 16.4784 21.5001 12.0001 21.5001C7.52172 21.5001 5.28255 21.5001 3.8913 20.1088C2.50006 18.7176 2.50006 16.4784 2.50006 12.0001Z", stroke: "currentColor", strokeWidth: "1.5", key: "2" }]
], tf = [
  ["circle", { cx: "15", cy: "12", r: "3", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M9 21C10.6569 21 12 19.6569 12 18V15H9C7.34315 15 6 16.3431 6 18C6 19.6569 7.34315 21 9 21Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 9V15H9C7.34315 15 6 13.6569 6 12C6 10.3431 7.34315 9 9 9H12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M12 3V9H9C7.34315 9 6 7.65685 6 6C6 4.34315 7.34315 3 9 3H12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M12 3V9H15C16.6569 9 18 7.65685 18 6C18 4.34315 16.6569 3 15 3H12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }]
], nf = [
  ["path", { d: "M9.72727 2C6.46607 2 4.83546 2 3.70307 2.79784C3.37862 3.02643 3.09058 3.29752 2.8477 3.60289C2 4.66867 2 6.20336 2 9.27273V11.8182C2 14.7814 2 16.2629 2.46894 17.4462C3.22281 19.3486 4.81714 20.8491 6.83836 21.5586C8.09563 22 9.66981 22 12.8182 22C14.6173 22 15.5168 22 16.2352 21.7478C17.3902 21.3424 18.3012 20.4849 18.732 19.3979C19 18.7217 19 17.8751 19 16.1818V15.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M15 7.5C15 7.5 15.5 7.5 16 8.5C16 8.5 17.5882 6 19 5.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M22 7C22 9.76142 19.7614 12 17 12C14.2386 12 12 9.76142 12 7C12 4.23858 14.2386 2 17 2C19.7614 2 22 4.23858 22 7Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M2 12C2 13.8409 3.49238 15.3333 5.33333 15.3333C5.99912 15.3333 6.78404 15.2167 7.43137 15.3901C8.00652 15.5442 8.45576 15.9935 8.60988 16.5686C8.78333 17.216 8.66667 18.0009 8.66667 18.6667C8.66667 20.5076 10.1591 22 12 22", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], rf = [
  ["path", { d: "M7.42857 3.36201C11.3996 0.664089 17.136 2.12432 19.2301 6.41803M10.8571 21.9236C15.5839 22.5822 20 18.8952 20 14.2103V10.3333M7.42857 20.6058C5.35602 19.1977 4 16.8583 4 14.2103V9.75757C4 8.57285 4.27144 7.44988 4.75704 6.44444", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M16 13.8C16 16.1196 14.2091 18 12 18C9.79086 18 8 16.1196 8 13.8V10.2C8 9.55584 8.13811 8.94555 8.38493 8.4M12 6C14.2091 6 16 7.8804 16 10.2", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 10.5L12 13.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], af = [
  ["path", { d: "M7 19H13C15.8284 19 17.2426 19 18.1213 18.1213C19 17.2426 19 15.8284 19 13V10M19 10C19.7002 10 21.0085 11.9943 21.5 12.5M19 10C18.2998 10 16.9915 11.9943 16.5 12.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M5 7L5 17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["circle", { cx: "5", cy: "5", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "2" }],
  ["circle", { cx: "19", cy: "5", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "3" }],
  ["circle", { cx: "5", cy: "19", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "4" }]
], sf = [
  ["path", { d: "M10 20.5675C6.57143 21.7248 3.71429 20.5675 2 17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M10 22V18.7579C10 18.1596 10.1839 17.6396 10.4804 17.1699C10.6838 16.8476 10.5445 16.3904 10.1771 16.2894C7.13394 15.4528 5 14.1077 5 9.64606C5 8.48611 5.38005 7.39556 6.04811 6.4464C6.21437 6.21018 6.29749 6.09208 6.31748 5.9851C6.33746 5.87813 6.30272 5.73852 6.23322 5.45932C5.95038 4.32292 5.96871 3.11619 6.39322 2.02823C6.39322 2.02823 7.27042 1.74242 9.26698 2.98969C9.72282 3.27447 9.95075 3.41686 10.1515 3.44871C10.3522 3.48056 10.6206 3.41384 11.1573 3.28041C11.8913 3.09795 12.6476 3 13.5 3C14.3524 3 15.1087 3.09795 15.8427 3.28041C16.3794 3.41384 16.6478 3.48056 16.8485 3.44871C17.0493 3.41686 17.2772 3.27447 17.733 2.98969C19.7296 1.74242 20.6068 2.02823 20.6068 2.02823C21.0313 3.11619 21.0496 4.32292 20.7668 5.45932C20.6973 5.73852 20.6625 5.87813 20.6825 5.9851C20.7025 6.09207 20.7856 6.21019 20.9519 6.4464C21.6199 7.39556 22 8.48611 22 9.64606C22 14.1077 19.8661 15.4528 16.8229 16.2894C16.4555 16.3904 16.3162 16.8476 16.5196 17.1699C16.8161 17.6396 17 18.1596 17 18.7579V22", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], lf = [
  ["path", { d: "M15.5 14.5C18.8137 14.5 21.5 11.8137 21.5 8.5C21.5 5.18629 18.8137 2.5 15.5 2.5C12.1863 2.5 9.5 5.18629 9.5 8.5C9.5 9.38041 9.68962 10.2165 10.0303 10.9697L2.5 18.5V21.5H5.5V19.5H7.5V17.5H9.5L13.0303 13.9697C13.7835 14.3104 14.6196 14.5 15.5 14.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M17.5 6.5L16.5 7.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], of = [
  ["path", { d: "M2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M8.42857 10L13.5196 16.3964C13.716 16.6432 13.9002 16.8767 14.2159 16.9639C14.3466 17 14.4882 17 14.7714 17C15.0515 17 15.1915 17 15.2984 16.9455C15.5894 16.7973 15.5714 16.4841 15.5714 16.2V13.4286M8.42857 10V7M8.42857 10V17M8.42857 7H9.53035C10.0067 7 10.2448 7 10.4514 7.10018C10.6581 7.20035 10.8056 7.38733 11.1006 7.76128L15.5714 13.4286M8.42857 7H7M8.42857 17H7M8.42857 17H10M15.5714 7V13.4286M15.5714 7H14M15.5714 7H17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], cf = [
  ["path", { d: "M15.5 12C15.5 13.933 13.933 15.5 12 15.5C10.067 15.5 8.5 13.933 8.5 12C8.5 10.067 10.067 8.5 12 8.5C13.933 8.5 15.5 10.067 15.5 12Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M21.011 14.0965C21.5329 13.9558 21.7939 13.8854 21.8969 13.7508C22 13.6163 22 13.3998 22 12.9669V11.0332C22 10.6003 22 10.3838 21.8969 10.2493C21.7938 10.1147 21.5329 10.0443 21.011 9.90358C19.0606 9.37759 17.8399 7.33851 18.3433 5.40087C18.4817 4.86799 18.5509 4.60156 18.4848 4.44529C18.4187 4.28902 18.2291 4.18134 17.8497 3.96596L16.125 2.98673C15.7528 2.77539 15.5667 2.66972 15.3997 2.69222C15.2326 2.71472 15.0442 2.90273 14.6672 3.27873C13.208 4.73448 10.7936 4.73442 9.33434 3.27864C8.95743 2.90263 8.76898 2.71463 8.60193 2.69212C8.43489 2.66962 8.24877 2.77529 7.87653 2.98663L6.15184 3.96587C5.77253 4.18123 5.58287 4.28891 5.51678 4.44515C5.45068 4.6014 5.51987 4.86787 5.65825 5.4008C6.16137 7.3385 4.93972 9.37763 2.98902 9.9036C2.46712 10.0443 2.20617 10.1147 2.10308 10.2492C2 10.3838 2 10.6003 2 11.0332V12.9669C2 13.3998 2 13.6163 2.10308 13.7508C2.20615 13.8854 2.46711 13.9558 2.98902 14.0965C4.9394 14.6225 6.16008 16.6616 5.65672 18.5992C5.51829 19.1321 5.44907 19.3985 5.51516 19.5548C5.58126 19.7111 5.77092 19.8188 6.15025 20.0341L7.87495 21.0134C8.24721 21.2247 8.43334 21.3304 8.6004 21.3079C8.76746 21.2854 8.95588 21.0973 9.33271 20.7213C10.7927 19.2644 13.2088 19.2643 14.6689 20.7212C15.0457 21.0973 15.2341 21.2853 15.4012 21.3078C15.5682 21.3303 15.7544 21.2246 16.1266 21.0133L17.8513 20.034C18.2307 19.8187 18.4204 19.711 18.4864 19.5547C18.5525 19.3984 18.4833 19.132 18.3448 18.5991C17.8412 16.6616 19.0609 14.6226 21.011 14.0965Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }]
], df = [
  ["path", { d: "M18.7088 3.49534C16.8165 2.55382 14.5009 2 12 2C9.4991 2 7.1835 2.55382 5.29116 3.49534C4.36318 3.95706 3.89919 4.18792 3.4496 4.91378C3 5.63965 3 6.34248 3 7.74814V11.2371C3 16.9205 7.54236 20.0804 10.173 21.4338C10.9067 21.8113 11.2735 22 12 22C12.7265 22 13.0933 21.8113 13.8269 21.4338C16.4576 20.0804 21 16.9205 21 11.2371L21 7.74814C21 6.34249 21 5.63966 20.5504 4.91378C20.1008 4.18791 19.6368 3.95706 18.7088 3.49534Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], uf = [
  ["path", { d: "M13 9.25V3.75C13 2.7835 13.7835 2 14.75 2C15.7165 2 16.5 2.7835 16.5 3.75V9.25C16.5 10.2165 15.7165 11 14.75 11C13.7835 11 13 10.2165 13 9.25Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7.5 20.25V14.75C7.5 13.7835 8.2835 13 9.25 13C10.2165 13 11 13.7835 11 14.75V20.25C11 21.2165 10.2165 22 9.25 22C8.2835 22 7.5 21.2165 7.5 20.25Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M14.75 13L20.25 13C21.2165 13 22 13.7835 22 14.75C22 15.7165 21.2165 16.5 20.25 16.5L14.75 16.5C13.7835 16.5 13 15.7165 13 14.75C13 13.7835 13.7835 13 14.75 13Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M3.75 7.5L9.25 7.5C10.2165 7.5 11 8.2835 11 9.25C11 10.2165 10.2165 11 9.25 11L3.75 11C2.7835 11 2 10.2165 2 9.25C2 8.2835 2.7835 7.5 3.75 7.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M7 3.75C7 4.7165 7.7835 5.5 8.75 5.5H10.5V3.75C10.5 2.7835 9.7165 2 8.75 2C7.7835 2 7 2.7835 7 3.75Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M17 20.25C17 19.2835 16.2165 18.5 15.25 18.5H13.5V20.25C13.5 21.2165 14.2835 22 15.25 22C16.2165 22 17 21.2165 17 20.25Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }],
  ["path", { d: "M20.25 7C19.2835 7 18.5 7.7835 18.5 8.75L18.5 10.5H20.25C21.2165 10.5 22 9.7165 22 8.75C22 7.7835 21.2165 7 20.25 7Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "6" }],
  ["path", { d: "M3.75 17C4.7165 17 5.5 16.2165 5.5 15.25V13.5L3.75 13.5C2.7835 13.5 2 14.2835 2 15.25C2 16.2165 2.7835 17 3.75 17Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "7" }]
], pf = [
  ["path", { d: "M15 2L15.5387 4.39157C15.9957 6.42015 17.5798 8.00431 19.6084 8.46127L22 9L19.6084 9.53873C17.5798 9.99569 15.9957 11.5798 15.5387 13.6084L15 16L14.4613 13.6084C14.0043 11.5798 12.4202 9.99569 10.3916 9.53873L8 9L10.3916 8.46127C12.4201 8.00431 14.0043 6.42015 14.4613 4.39158L15 2Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7 12L7.38481 13.7083C7.71121 15.1572 8.84275 16.2888 10.2917 16.6152L12 17L10.2917 17.3848C8.84275 17.7112 7.71121 18.8427 7.38481 20.2917L7 22L6.61519 20.2917C6.28879 18.8427 5.15725 17.7112 3.70827 17.3848L2 17L3.70827 16.6152C5.15725 16.2888 6.28879 15.1573 6.61519 13.7083L7 12Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], mf = [
  ["path", { d: "M5 14L8.5 17.5L19 6.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], ff = [
  ["path", { d: "M3.74416 16.1113L8.66248 12.5982C9.18807 12.2228 9.5 11.6167 9.5 10.9708V7.5C9.5 4.73858 11.7386 2.5 14.5 2.5H18L14.9811 6.81268C14.7029 7.2102 14.7501 7.75013 15.0932 8.09325L15.9068 8.90675C16.2499 9.24987 16.7898 9.29714 17.1873 9.01888L21.5 6V9.5C21.5 12.2614 19.2614 14.5 16.5 14.5H13.0292C12.3833 14.5 11.7772 14.8119 11.4018 15.3375L7.88869 20.2558C7.33099 21.0366 6.43055 21.5 5.47105 21.5C3.83018 21.5 2.5 20.1698 2.5 18.529C2.5 17.5695 2.96338 16.669 3.74416 16.1113Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], Wl = typeof window > "u" ? Se.useEffect : Se.useLayoutEffect, vf = {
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
}, Wd = { dark: [255, 90, 0], light: [24, 24, 27] }, hf = 150, gf = 200, Gd = 80, Kd = 5, Qd = 5, yf = [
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
], hr = (i, u, l) => Math.min(l, Math.max(u, i)), $t = (i) => i, Yd = (i) => {
  if (!i) return null;
  const u = String(i).trim(), l = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(u);
  if (l) {
    const m = l[1].length === 3 ? l[1].replace(/./g, (o) => o + o) : l[1];
    return [0, 2, 4].map((o) => parseInt(m.slice(o, o + 2), 16));
  }
  const f = u.match(/[\d.]+/g);
  return f && f.length >= 3 && /^(rgba?\(|[\d.\s,]+$)/i.test(u) ? f.slice(0, 3).map((m) => hr(Math.round(parseFloat(m)), 0, 255)) : null;
}, bf = (i) => {
  const [u, l, f] = i.map((m) => m / 255);
  return 0.2126 * u + 0.7152 * l + 0.0722 * f > 0.55 ? "#121016" : "#ffffff";
}, In = [3.1, 3.8, 3.5, 4.9, 4.4, 5.8, 5.3, 6.9, 6.5, 8.2, 9.4, 12.4], kf = (i, u, l) => {
  const o = Math.min(...i) * 0.7, h = Math.max(...i), $ = i.map((A, q) => [
    q / (i.length - 1) * u,
    6 + (1 - (A - o) / (h - o)) * (l - 6 - 2)
  ]), g = $.length, b = [];
  for (let A = 0; A < g - 1; A++)
    b.push(($[A + 1][1] - $[A][1]) / ($[A + 1][0] - $[A][0]));
  const v = $.map((A, q) => q === 0 ? b[0] : q === g - 1 ? b[g - 2] : b[q - 1] * b[q] > 0 ? (b[q - 1] + b[q]) / 2 : 0);
  for (let A = 0; A < g - 1; A++) {
    if (b[A] === 0) {
      v[A] = 0, v[A + 1] = 0;
      continue;
    }
    const q = v[A] / b[A], K = v[A + 1] / b[A], ne = q * q + K * K;
    if (ne > 9) {
      const x = 3 / Math.sqrt(ne);
      v[A] = x * q * b[A], v[A + 1] = x * K * b[A];
    }
  }
  let I = `M${$[0][0].toFixed(2)},${$[0][1].toFixed(2)}`;
  const w = [];
  for (let A = 0; A < g - 1; A++) {
    const [q, K] = $[A], [ne, x] = $[A + 1], k = (ne - q) / 3, j = [q + k, K + v[A] * k], R = [ne - k, x - v[A + 1] * k];
    I += ` C${j[0].toFixed(2)},${j[1].toFixed(2)} ${R[0].toFixed(2)},${R[1].toFixed(2)} ${ne.toFixed(2)},${x.toFixed(2)}`;
    for (let S = 0; S < 12; S++) {
      const D = S / 12, U = 1 - D;
      w.push([
        U * U * U * q + 3 * U * U * D * j[0] + 3 * U * D * D * R[0] + D * D * D * ne,
        U * U * U * K + 3 * U * U * D * j[1] + 3 * U * D * D * R[1] + D * D * D * x
      ]);
    }
  }
  w.push($[g - 1]);
  const y = `${I} L${u.toFixed(2)},${l.toFixed(2)} L0,${l.toFixed(2)} Z`;
  return { line: I, area: y, samples: w };
}, _f = (i, u) => {
  let l = 1;
  for (; l < i.length - 1 && i[l][0] < u; ) l++;
  const [f, m] = i[l - 1], [o, h] = i[l], $ = o === f ? 0 : hr((u - f) / (o - f), 0, 1);
  return m + (h - m) * $;
}, wf = () => {
  const i = Se.useRef(null), u = Se.useRef(null), l = Se.useRef(null), f = Se.useRef(null), m = Se.useRef(null), o = Se.useRef(null), [h, $] = Se.useState(null);
  Wl(() => {
    const I = u.current;
    if (!I) return;
    const w = () => {
      const A = { width: I.clientWidth, height: I.clientHeight };
      $(
        (q) => q && q.width === A.width && q.height === A.height ? q : A
      );
    };
    w();
    const y = new ResizeObserver(w);
    return y.observe(I), () => y.disconnect();
  }, []);
  const g = Se.useMemo(
    () => h && h.width > 4 && h.height > 4 ? kf(In, h.width, h.height) : null,
    [h]
  ), b = (I) => {
    const w = u.current, y = i.current, A = l.current, q = f.current, K = m.current, ne = o.current;
    if (!g || !w || !y || !A || !q || !K || !ne) return;
    const x = w.getBoundingClientRect(), k = hr(I.clientX - x.left, 0, x.width), j = _f(g.samples, k), R = k / Math.max(1, x.width) * (In.length - 1), S = Math.floor(R), D = Math.min(In.length - 1, S + 1), U = In[S] + (In[D] - In[S]) * (R - S);
    y.dataset.scrub = "", A.style.transform = `translateX(${k.toFixed(1)}px)`, q.style.transform = `translateY(${j.toFixed(1)}px)`, K.textContent = `${U.toFixed(1)}k`, ne.textContent = `Mo ${Math.round(R) + 1}`;
  }, v = () => {
    i.current && delete i.current.dataset.scrub, m.current && (m.current.textContent = `${In[In.length - 1].toFixed(1)}k`), o.current && (o.current.textContent = "Verified");
  };
  return /* @__PURE__ */ p.jsxs(
    "div",
    {
      ref: i,
      className: "magic-bento__chart",
      onPointerMove: b,
      onPointerDown: b,
      onPointerLeave: v,
      children: [
        /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__figure", children: [
          /* @__PURE__ */ p.jsxs("span", { ref: m, className: "magic-bento__figure-value", children: [
            In[In.length - 1].toFixed(1),
            "k"
          ] }),
          /* @__PURE__ */ p.jsx("span", { ref: o, className: "magic-bento__figure-note", children: "Verified" })
        ] }),
        /* @__PURE__ */ p.jsxs("div", { ref: u, className: "magic-bento__plot", children: [
          g && h && /* @__PURE__ */ p.jsxs("svg", { viewBox: `0 0 ${h.width} ${h.height}`, "aria-hidden": "true", children: [
            /* @__PURE__ */ p.jsx("path", { className: "magic-bento__chart-area", d: g.area }),
            /* @__PURE__ */ p.jsx("path", { className: "magic-bento__chart-line", d: g.line, pathLength: "1" })
          ] }),
          /* @__PURE__ */ p.jsx("span", { ref: l, className: "magic-bento__scrub", children: /* @__PURE__ */ p.jsx("span", { ref: f, className: "magic-bento__scrub-dot" }) })
        ] })
      ]
    }
  );
}, Zd = [42, 58, 49, 71, 63, 88, 76], xf = () => /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__bars", children: [
  /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__figure", children: [
    /* @__PURE__ */ p.jsx("span", { className: "magic-bento__figure-value", children: "12-Point" }),
    /* @__PURE__ */ p.jsx("span", { className: "magic-bento__figure-note", children: "PPI Matrix" })
  ] }),
  /* @__PURE__ */ p.jsx("div", { className: "magic-bento__bars-plot", children: Zd.map((i, u) => /* @__PURE__ */ p.jsx(
    "span",
    {
      className: "magic-bento__bar",
      "data-peak": i === Math.max(...Zd) ? "" : void 0,
      style: $t({ "--h": i / 100, "--i": u })
    },
    u
  )) })
] }), Xd = /* @__PURE__ */ p.jsx("svg", { width: "16", height: "18", viewBox: "0 0 16 18", "aria-hidden": "true", children: /* @__PURE__ */ p.jsx(
  "path",
  {
    d: "M2.2 1.6 13.4 9.9c.5.4.3 1.2-.4 1.3l-4.6.6-2.2 4.2c-.3.6-1.2.5-1.4-.1L1.2 2.4c-.2-.6.5-1.1 1-.8Z",
    strokeWidth: "1.2",
    strokeLinejoin: "round"
  }
) }), $f = () => /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__collab magic-bento__well", children: [
  /* @__PURE__ */ p.jsx("span", { className: "magic-bento__doc-title", children: "Inspection Dossier" }),
  /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__lines", children: [
    /* @__PURE__ */ p.jsx("span", { className: "magic-bento__line", style: $t({ "--w": "92%" }) }),
    /* @__PURE__ */ p.jsx("span", { className: "magic-bento__line", style: $t({ "--w": "78%" }) }),
    /* @__PURE__ */ p.jsx("span", { className: "magic-bento__line", style: $t({ "--w": "86%" }) }),
    /* @__PURE__ */ p.jsx("span", { className: "magic-bento__line", style: $t({ "--w": "44%" }) }),
    /* @__PURE__ */ p.jsx("span", { className: "magic-bento__line magic-bento__line--gap", style: $t({ "--w": "88%" }) }),
    /* @__PURE__ */ p.jsx("span", { className: "magic-bento__line", style: $t({ "--w": "70%" }), children: /* @__PURE__ */ p.jsx("span", { className: "magic-bento__selection", style: $t({ "--from": "18%", "--span": "58%" }), children: /* @__PURE__ */ p.jsx("span", { className: "magic-bento__caret" }) }) }),
    /* @__PURE__ */ p.jsx("span", { className: "magic-bento__line", style: $t({ "--w": "82%" }) })
  ] }),
  /* @__PURE__ */ p.jsxs(
    "span",
    {
      className: "magic-bento__cursor magic-bento__cursor--primary",
      style: $t({ "--x": "58%", "--y": "52%", "--i": 0, "--path": "magic-bento-path-a" }),
      children: [
        Xd,
        /* @__PURE__ */ p.jsx("span", { className: "magic-bento__cursor-name", children: "Inspector" })
      ]
    }
  ),
  /* @__PURE__ */ p.jsxs(
    "span",
    {
      className: "magic-bento__cursor magic-bento__cursor--secondary",
      style: $t({ "--x": "30%", "--y": "24%", "--i": 1, "--path": "magic-bento-path-b" }),
      children: [
        Xd,
        /* @__PURE__ */ p.jsx("span", { className: "magic-bento__cursor-name", children: "Admin" })
      ]
    }
  )
] }), Jd = [
  { label: "Engine & Idle", time: "OK" },
  { label: "Brakes & Forks", time: "OK" },
  { label: "Docs & Chassis", time: "OK" },
  { label: "Report Signoff", time: "LIVE" }
], Sf = () => /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__flow", style: $t({ "--n": Jd.length }), children: [
  /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__flow-trigger magic-bento__tile", children: [
    /* @__PURE__ */ p.jsx("span", { className: "magic-bento__flow-glyph", children: /* @__PURE__ */ p.jsx(fn, { icon: af, size: 15, strokeWidth: 1.8 }) }),
    /* @__PURE__ */ p.jsxs("span", { className: "magic-bento__flow-copy", children: [
      /* @__PURE__ */ p.jsx("span", { className: "magic-bento__flow-name", children: "PPI Verification Pipeline" }),
      /* @__PURE__ */ p.jsx("span", { className: "magic-bento__flow-meta magic-bento__flow-hash", children: "12-section audit" })
    ] })
  ] }),
  /* @__PURE__ */ p.jsxs("ol", { className: "magic-bento__steps magic-bento__well", children: [
    /* @__PURE__ */ p.jsx("span", { className: "magic-bento__rail", "aria-hidden": "true", children: /* @__PURE__ */ p.jsx("span", { className: "magic-bento__rail-fill" }) }),
    Jd.map((i, u) => /* @__PURE__ */ p.jsxs("li", { className: "magic-bento__step", style: $t({ "--i": u }), children: [
      /* @__PURE__ */ p.jsxs("span", { className: "magic-bento__status", children: [
        /* @__PURE__ */ p.jsx("span", { className: "magic-bento__pending" }),
        /* @__PURE__ */ p.jsx("span", { className: "magic-bento__spinner" }),
        /* @__PURE__ */ p.jsx("span", { className: "magic-bento__done", children: /* @__PURE__ */ p.jsx(fn, { icon: mf, size: 11, strokeWidth: 2.6 }) })
      ] }),
      i.label,
      /* @__PURE__ */ p.jsx("span", { className: "magic-bento__step-time", children: i.time })
    ] }, i.label))
  ] })
] }), Ul = [
  { icon: uf, x: "17%", y: "24%" },
  { icon: sf, x: "83%", y: "24%" },
  { icon: tf, x: "17%", y: "78%" },
  { icon: of, x: "83%", y: "78%" }
], Cf = () => /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__hub", children: [
  /* @__PURE__ */ p.jsx("svg", { className: "magic-bento__hub-links", viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", children: Ul.map((i) => /* @__PURE__ */ p.jsx("line", { x1: parseFloat(i.x), y1: parseFloat(i.y), x2: "50", y2: "51", pathLength: "1" }, i.x + i.y)) }),
  Ul.map((i, u) => /* @__PURE__ */ p.jsx(
    "span",
    {
      className: "magic-bento__packet",
      style: $t({ "--x": i.x, "--y": i.y, "--i": u })
    },
    `packet-${u}`
  )),
  Ul.map((i, u) => /* @__PURE__ */ p.jsx(
    "span",
    {
      className: "magic-bento__hub-node magic-bento__tile",
      style: $t({ "--x": i.x, "--y": i.y, "--s": "26px", "--i": u + 1 }),
      children: /* @__PURE__ */ p.jsx(fn, { icon: i.icon, size: 14, strokeWidth: 1.8 })
    },
    i.x + i.y
  )),
  /* @__PURE__ */ p.jsx(
    "span",
    {
      className: "magic-bento__hub-node magic-bento__tile",
      style: $t({ "--x": "50%", "--y": "51%", "--s": "34px", "--i": 0 }),
      children: /* @__PURE__ */ p.jsx(fn, { icon: pf, size: 17, strokeWidth: 1.8 })
    }
  )
] }), Ef = [
  { icon: lf, label: "ID Check" },
  { icon: rf, label: "RC Docs" }
], Mf = () => /* @__PURE__ */ p.jsx("div", { className: "magic-bento__shield", children: Ef.map((i, u) => /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__setting magic-bento__tile", children: [
  /* @__PURE__ */ p.jsx(fn, { icon: i.icon, size: 14, strokeWidth: 1.8 }),
  /* @__PURE__ */ p.jsx("span", { className: "magic-bento__setting-label", children: i.label }),
  /* @__PURE__ */ p.jsx("span", { className: "magic-bento__switch", style: $t({ "--i": u }) })
] }, i.label)) }), Lf = {
  analytics: wf,
  dashboard: xf,
  collaboration: $f,
  automation: Sf,
  integration: Cf,
  security: Mf
}, eu = /* @__PURE__ */ new Set([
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
]), Pf = /* @__PURE__ */ new Set([
  "magic-bento-wait",
  "magic-bento-run",
  "magic-bento-check",
  "magic-bento-rail",
  "magic-bento-fade"
]), tu = (i) => {
  var l, f;
  const u = (f = (l = i.effect) == null ? void 0 : l.getTiming) == null ? void 0 : f.call(l);
  return u ? u.iterations !== 1 / 0 : !1;
}, nu = (i) => i.animationName || "", Nf = ({
  items: i = yf,
  columns: u = 4,
  rowHeight: l = 200,
  gap: f = 12,
  radius: m = 20,
  theme: o = "dark",
  glowColor: h = "255, 90, 0",
  textAutoHide: $ = !0,
  enableBorderGlow: g = !0,
  enableSpotlight: b = !0,
  spotlightRadius: v = 300,
  enableStars: I = !1,
  particleCount: w = 24,
  enableTilt: y = !1,
  enableMagnetism: A = !1,
  clickEffect: q = !0,
  intro: K = !0,
  disableAnimations: ne = !1,
  onItemClick: x,
  className: k = "",
  style: j
}) => {
  const R = Se.useRef(null), S = Se.useRef([]), D = Se.useRef([]), U = Se.useRef([]), F = Se.useRef(null), [oe, N] = Se.useState(Math.max(1, Math.round(u))), V = o === "light" ? "light" : "dark", ee = Yd(h) ?? Wd[V], ge = {
    items: i,
    columns: Math.max(1, Math.round(u)),
    gap: Math.max(0, f),
    enableBorderGlow: g,
    enableSpotlight: b,
    spotlightRadius: Math.max(40, v),
    enableStars: I,
    particleCount: hr(Math.round(w), 0, 120),
    enableTilt: y,
    enableMagnetism: A,
    clickEffect: q,
    intro: K,
    disableAnimations: ne,
    onItemClick: x,
    glow: ee
  }, Ee = Se.useRef(ge);
  Ee.current = ge, Wl(() => {
    const Y = R.current;
    if (!Y) return;
    const C = window.matchMedia("(prefers-reduced-motion: reduce)").matches, T = !Ee.current.disableAnimations && !C, $e = T && Ee.current.intro;
    T ? Y.dataset.motion = "" : delete Y.dataset.motion, $e ? Y.dataset.intro = "" : delete Y.dataset.intro;
    const ue = { x: -1e5, y: -1e5, inside: !1, down: -1 }, de = { x: -1e5, y: -1e5, near: 0, ready: !1 }, M = [], z = { x: 0, y: 0, t: -1, duration: 1.1, reach: 800 };
    let L = [], Q = null, le = !0, Ce = 0, se = 0, fe = !0, Te = !$e, Ae = 0, De = 0;
    const ut = [], gt = (ae) => (M[ae] || (M[ae] = {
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
    }), M[ae]), Re = (ae, pe, je, Fe) => {
      pe.written[je] !== Fe && (pe.written[je] = Fe, ae.style.setProperty(je, Fe));
    }, Pe = () => {
      le = !1, Q = Y.getBoundingClientRect(), L = S.current.map((pe) => pe ? pe.getBoundingClientRect() : null);
      const ae = Math.min(window.devicePixelRatio || 1, 2);
      U.current.forEach((pe, je) => {
        const Fe = L[je];
        if (!pe || !Fe) return;
        const ot = Math.max(1, Math.round(Fe.width * ae)), Yt = Math.max(1, Math.round(Fe.height * ae));
        (pe.width !== ot || pe.height !== Yt) && (pe.width = ot, pe.height = Yt);
      });
    }, ze = (ae, pe) => {
      const je = Ee.current.particleCount, Fe = gt(ae);
      return Fe.particles && Fe.particles.length === je || (Fe.particles = Array.from({ length: je }, () => ({
        x: Math.random() * pe.width,
        y: Math.random() * pe.height,
        vx: (Math.random() - 0.5) * 6,
        vy: -4 - Math.random() * 10,
        size: 0.6 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        rate: 1.2 + Math.random() * 2.4
      }))), Fe.particles;
    }, Je = (ae, pe, je, Fe, ot, Yt, En) => {
      const hn = U.current[ae];
      if (!hn) return;
      const Ot = hn.getContext("2d");
      if (!Ot) return;
      const Qn = hn.width / Math.max(1, pe.width);
      if (Ot.setTransform(1, 0, 0, 1, 0, 0), Ot.clearRect(0, 0, hn.width, hn.height), je.stars < 4e-3) return;
      const sn = Ee.current, Ge = ze(ae, pe), jt = sn.spotlightRadius * 0.75, [Mt, _e, Mn] = sn.glow;
      Ot.setTransform(Qn, 0, 0, Qn, 0, 0);
      for (const Qe of Ge) {
        Qe.x += Qe.vx * Yt, Qe.y += Qe.vy * Yt, Qe.y < -4 && (Qe.y = pe.height + 4, Qe.x = Math.random() * pe.width), Qe.x < -4 && (Qe.x = pe.width + 4), Qe.x > pe.width + 4 && (Qe.x = -4);
        const ln = Math.hypot(Qe.x - Fe, Qe.y - ot) / jt;
        if (ln >= 1) continue;
        const gr = 1 - ln * ln * (3 - 2 * ln), gn = 0.55 + 0.45 * Math.sin(En * 1e-3 * Qe.rate + Qe.phase), An = je.stars * gr * gn;
        An < 0.01 || (Ot.fillStyle = `rgba(${Mt}, ${_e}, ${Mn}, ${An.toFixed(3)})`, Ot.beginPath(), Ot.arc(Qe.x, Qe.y, Qe.size, 0, Math.PI * 2), Ot.fill());
      }
    }, pt = (ae, pe) => {
      if (!(!T || !ae.getAnimations))
        for (const je of ae.getAnimations({ subtree: !0 })) {
          if (!pe.has(nu(je)) || !tu(je)) continue;
          const Fe = je.effect instanceof KeyframeEffect ? je.effect.target : null;
          Fe instanceof Element && Fe.classList.contains("magic-bento__cursor") || (je.currentTime = 0, je.play());
        }
    }, Oe = (ae, pe, je) => {
      !T || !Q || (z.x = ae, z.y = pe, z.t = 0, z.duration = je, z.reach = Math.max(
        Math.hypot(ae - Q.left, pe - Q.top),
        Math.hypot(ae - Q.right, pe - Q.top),
        Math.hypot(ae - Q.left, pe - Q.bottom),
        Math.hypot(ae - Q.right, pe - Q.bottom)
      ) + 140);
    }, lt = (ae) => {
      Ce = 0;
      const pe = Math.min(0.05, (ae - se) / 1e3 || 0);
      se = ae, le && Pe();
      const je = Ee.current, Fe = D.current;
      let ot = !1;
      const Yt = je.spotlightRadius * 0.5, En = ue.inside && Q && ue.x > Q.left - Yt && ue.x < Q.right + Yt && ue.y > Q.top - Yt && ue.y < Q.bottom + Yt ? 1 : 0;
      !de.ready && En && (de.x = ue.x, de.y = ue.y, de.ready = !0);
      const hn = 1 - Math.exp(-pe / 0.05);
      de.x += (ue.x - de.x) * hn, de.y += (ue.y - de.y) * hn;
      const Ot = 1 - Math.exp(-pe / (En > de.near ? 0.12 : 0.4));
      de.near += (En - de.near) * Ot, Math.abs(En - de.near) < 2e-3 ? de.near = En : ot = !0, Math.abs(ue.x - de.x) + Math.abs(ue.y - de.y) > 0.3 && (ot = !0);
      let Qn = 0, sn = 0;
      if (z.t >= 0) {
        z.t += pe;
        const Ge = Math.min(1, z.t / z.duration);
        Qn = z.reach * (1 - Math.pow(1 - Ge, 2.2)), sn = Math.pow(1 - Ge, 1.3), Ge >= 1 ? (z.t = -1, sn = 0) : ot = !0;
      }
      Fe.forEach((Ge, jt) => {
        const Mt = L[jt];
        if (!Ge || !Mt) return;
        const _e = gt(jt), Mn = de.x - Mt.left, Qe = de.y - Mt.top, ln = ue.x - Mt.left, gr = ue.y - Mt.top, gn = ue.inside && Te && ln >= 0 && gr >= 0 && ln <= Mt.width && gr <= Mt.height;
        gn !== _e.active && (_e.active = gn, gn ? (Ge.dataset.active = "", ae - (ut[jt] || -1e9) > 3200 && Ge.querySelector(".magic-bento__steps") && (ut[jt] = ae, pt(Ge, Pf))) : delete Ge.dataset.active);
        const An = gn && je.enableSpotlight ? 1 : 0;
        _e.hot += (An - _e.hot) * (1 - Math.exp(-pe / (An > _e.hot ? 0.14 : 0.32))), Math.abs(An - _e.hot) < 2e-3 ? _e.hot = An : ot = !0;
        const Ln = hr(ln / Math.max(1, Mt.width), 0, 1) - 0.5, ia = hr(gr / Math.max(1, Mt.height), 0, 1) - 0.5, sa = gn && je.enableTilt && T, Ua = gn && je.enableMagnetism && T, jr = [
          sa ? -ia * 2 * Kd : 0,
          sa ? Ln * 2 * Kd : 0,
          Ua ? Ln * 2 * Qd : 0,
          Ua ? ia * 2 * Qd : 0
        ], Va = [
          ["rx", "vrx"],
          ["ry", "vry"],
          ["tx", "vtx"],
          ["ty", "vty"]
        ], Tr = Math.max(1, Math.ceil(pe / (1 / 240))), yr = pe / Tr;
        Va.forEach(([Ft, Ye], oa) => {
          for (let Rr = 0; Rr < Tr; Rr++)
            _e[Ye] += (170 * (jr[oa] - _e[Ft]) - 20 * _e[Ye]) * yr, _e[Ft] += _e[Ye] * yr;
          Math.abs(jr[oa] - _e[Ft]) < 2e-3 && Math.abs(_e[Ye]) < 0.01 ? (_e[Ft] = jr[oa], _e[Ye] = 0) : ot = !0;
        });
        const la = ue.down === jt && je.clickEffect && T ? 0.985 : 1;
        for (let Ft = 0; Ft < Tr; Ft++)
          _e.vpress += (420 * (la - _e.press) - 28 * _e.vpress) * yr, _e.press += _e.vpress * yr;
        if (Math.abs(la - _e.press) < 2e-4 && Math.abs(_e.vpress) < 1e-3 ? (_e.press = la, _e.vpress = 0) : ot = !0, Re(Ge, _e, "--mb-x", `${Mn.toFixed(1)}px`), Re(Ge, _e, "--mb-y", `${Qe.toFixed(1)}px`), Re(Ge, _e, "--mb-near", (je.enableBorderGlow ? de.near : 0).toFixed(3)), Re(Ge, _e, "--mb-hot", _e.hot.toFixed(3)), Re(Ge, _e, "--mb-rx", `${_e.rx.toFixed(3)}deg`), Re(Ge, _e, "--mb-ry", `${_e.ry.toFixed(3)}deg`), Re(Ge, _e, "--mb-tx", `${_e.tx.toFixed(2)}px`), Re(Ge, _e, "--mb-ty", `${_e.ty.toFixed(2)}px`), Re(Ge, _e, "--mb-press", _e.press.toFixed(4)), Re(Ge, _e, "--mb-wx", `${(z.x - Mt.left).toFixed(1)}px`), Re(Ge, _e, "--mb-wy", `${(z.y - Mt.top).toFixed(1)}px`), Re(Ge, _e, "--mb-wr", `${Qn.toFixed(1)}px`), Re(Ge, _e, "--mb-wa", sn.toFixed(3)), je.enableStars && U.current[jt]) {
          const Ft = gn && T ? 1 : 0;
          _e.stars += (Ft - _e.stars) * (1 - Math.exp(-pe / (Ft ? 0.3 : 0.5))), _e.stars < 4e-3 && !Ft && (_e.stars = 0), _e.stars > 0 || Ft ? (Je(jt, Mt, _e, Mn, Qe, pe, ae), _e.drawn = !0, ot = !0) : _e.drawn && (Je(jt, Mt, _e, Mn, Qe, pe, ae), _e.drawn = !1);
        }
      }), ot && fe && (Ce = requestAnimationFrame(lt));
    }, He = () => {
      Ce || !fe || (se = performance.now(), Ce = requestAnimationFrame(lt));
    }, nt = (ae) => {
      if (!(ae instanceof Element)) return -1;
      const pe = ae.closest(".magic-bento__card");
      return pe instanceof HTMLElement ? D.current.indexOf(pe) : -1;
    }, yt = (ae) => {
      ue.x = ae.clientX, ue.y = ae.clientY, ue.inside = !0, He();
    }, Ct = (ae) => {
      ae.relatedTarget || (ue.inside = !1, ue.down = -1, He());
    }, Et = (ae) => {
      ue.x = ae.clientX, ue.y = ae.clientY, ue.inside = !0, ue.down = nt(ae.target), He();
    }, Kt = () => {
      ue.down < 0 || (ue.down = -1, He());
    }, an = (ae, pe, je) => {
      const Fe = Ee.current, ot = D.current[ae];
      ot && (Fe.clickEffect && (le && Pe(), Oe(pe, je, 1.1), pt(ot, eu), ut[ae] = performance.now()), He());
    }, Sn = (ae) => {
      const pe = nt(ae.target), je = D.current[pe];
      if (je)
        if (ae.detail === 0) {
          const Fe = je.getBoundingClientRect();
          an(pe, Fe.left + Fe.width / 2, Fe.top + Fe.height / 2);
        } else an(pe, ae.clientX, ae.clientY);
    }, Gn = (ae) => {
      if (ae.key !== "Enter" && ae.key !== " ") return;
      const pe = D.current[nt(ae.target)];
      !pe || ae.target !== pe || pe.tagName === "A" || (ae.preventDefault(), pe.click());
    }, Kn = () => {
      le = !0, He();
    }, Ue = new ResizeObserver(() => {
      const ae = Ee.current, pe = Y.clientWidth, je = (ot) => (pe - ae.gap * (ot - 1)) / ot, Fe = je(ae.columns) >= hf ? ae.columns : ae.columns >= 2 && je(2) >= gf ? 2 : 1;
      N(Fe), le = !0, He();
    });
    Ue.observe(Y);
    const Qt = () => {
      Te = !0;
      let ae = 0;
      S.current.forEach((pe) => {
        pe && (pe.style.setProperty("--mb-delay", `${ae++ * Gd}ms`), pe.dataset.state = "in");
      }), le && Pe(), De = window.setTimeout(() => {
        Q && Oe(Q.left, Q.top, 1.7), He();
      }, 260), Ae = window.setTimeout(
        () => {
          S.current.forEach((pe) => pe == null ? void 0 : pe.style.setProperty("--mb-delay", "0ms"));
        },
        ae * Gd + 2600
      ), He();
    };
    let Ze = null;
    if ($e && typeof IntersectionObserver < "u")
      Ze = new IntersectionObserver(
        (ae, pe) => {
          ae.some((je) => je.isIntersecting) && (pe.disconnect(), Qt());
        },
        { threshold: 0.15 }
      ), Ze.observe(Y);
    else if (S.current.forEach((ae) => {
      ae && (ae.style.setProperty("--mb-delay", "0ms"), ae.dataset.state = "in");
    }), T)
      for (const ae of Y.getAnimations ? Y.getAnimations({ subtree: !0 }) : [])
        eu.has(nu(ae)) && tu(ae) && ae.finish();
    const Cn = new IntersectionObserver((ae) => {
      fe = ae.some((pe) => pe.isIntersecting), fe && (le = !0, He());
    });
    return Cn.observe(Y), window.addEventListener("pointermove", yt, { passive: !0 }), window.addEventListener("pointerdown", Et, { passive: !0 }), window.addEventListener("pointerup", Kt, { passive: !0 }), window.addEventListener("pointercancel", Kt, { passive: !0 }), window.addEventListener("scroll", Kn, { passive: !0, capture: !0 }), window.addEventListener("resize", Kn, { passive: !0 }), document.addEventListener("pointerout", Ct), Y.addEventListener("click", Sn), Y.addEventListener("keydown", Gn), F.current = {
      sync: () => {
        S.current.forEach((ae) => {
          !ae || !Te && $e || ae.dataset.state !== "in" && (ae.style.setProperty("--mb-delay", "0ms"), ae.dataset.state = "in");
        }), le = !0, He();
      }
    }, () => {
      cancelAnimationFrame(Ce), window.clearTimeout(Ae), window.clearTimeout(De), Ze == null || Ze.disconnect(), Cn.disconnect(), Ue.disconnect(), window.removeEventListener("pointermove", yt), window.removeEventListener("pointerdown", Et), window.removeEventListener("pointerup", Kt), window.removeEventListener("pointercancel", Kt), window.removeEventListener("scroll", Kn, { capture: !0 }), window.removeEventListener("resize", Kn), document.removeEventListener("pointerout", Ct), Y.removeEventListener("click", Sn), Y.removeEventListener("keydown", Gn), F.current = null;
    };
  }, []), Wl(() => {
    var Y;
    (Y = F.current) == null || Y.sync();
  }, [i, oe, l, f, m, I, b, g]);
  const be = Wd[V], ce = Yd(h) ?? be, W = Math.max(0, m), ie = Math.max(1, oe);
  return S.current.length = i.length, D.current.length = i.length, U.current.length = i.length, /* @__PURE__ */ p.jsx(
    "div",
    {
      ref: R,
      className: `magic-bento ${k}`.trim(),
      "data-autohide": $ ? "" : void 0,
      "data-motion": ne ? void 0 : "",
      "data-intro": K && !ne ? "" : void 0,
      style: {
        ...$t({
          ...vf[V],
          "--mb-glow-rgb": ee.join(", "),
          "--mb-accent-rgb": ce.join(", "),
          "--mb-accent-ink": bf(ce),
          "--mb-radius": `${W}px`,
          "--mb-inner-radius": `${Math.round(hr(W * 0.5, 6, 12))}px`,
          "--mb-pad": `${Math.round(hr(W * 0.85, 14, 20))}px`,
          "--mb-spot-size": `${Math.max(40, v)}px`,
          "--mb-border-size": `${Math.round(Math.max(40, v) * 0.75)}px`
        }),
        gridTemplateColumns: `repeat(${ie}, minmax(0, 1fr))`,
        gridAutoRows: `minmax(${l}px, auto)`,
        gap: `${Math.max(0, f)}px`,
        ...j
      },
      children: i.map((Y, C) => {
        const T = Y ?? {}, $e = typeof T.visual == "string" ? Lf[T.visual] : null, ue = $e ? /* @__PURE__ */ p.jsx($e, {}) : typeof T.visual == "string" ? null : T.visual, de = !!(T.href || T.onClick || x), M = (Q) => {
          var le;
          (le = T.onClick) == null || le.call(T, Q), x == null || x(T, C);
        }, z = {
          ref: (Q) => {
            D.current[C] = Q;
          },
          className: "magic-bento__card",
          "data-clickable": de ? "" : void 0,
          "data-image": T.image ? "" : void 0,
          onClick: de ? M : void 0
        }, L = /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
          T.image && /* @__PURE__ */ p.jsx("img", { className: "magic-bento__image", src: T.image, alt: "", draggable: !1 }),
          T.image && /* @__PURE__ */ p.jsx("span", { className: "magic-bento__scrim" }),
          b && /* @__PURE__ */ p.jsx("span", { className: "magic-bento__light" }),
          I && /* @__PURE__ */ p.jsx(
            "canvas",
            {
              ref: (Q) => {
                U.current[C] = Q;
              },
              className: "magic-bento__stars",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ p.jsx("div", { className: "magic-bento__content", children: T.content ?? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
            (T.icon || T.label) && /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__header", children: [
              T.icon && /* @__PURE__ */ p.jsx("span", { className: "magic-bento__icon", children: T.icon }),
              T.label && /* @__PURE__ */ p.jsx("span", { className: "magic-bento__label", children: T.label })
            ] }),
            ue && /* @__PURE__ */ p.jsx("div", { className: "magic-bento__visual", "aria-hidden": "true", children: ue }),
            (T.title || T.description) && /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__text", children: [
              T.title && /* @__PURE__ */ p.jsx("h3", { className: "magic-bento__title", children: T.title }),
              T.description && /* @__PURE__ */ p.jsx("p", { className: "magic-bento__description", children: T.description })
            ] })
          ] }) }),
          /* @__PURE__ */ p.jsx("span", { className: "magic-bento__rim" }),
          /* @__PURE__ */ p.jsx("span", { className: "magic-bento__border" })
        ] });
        return /* @__PURE__ */ p.jsx(
          "div",
          {
            ref: (Q) => {
              S.current[C] = Q;
            },
            className: "magic-bento__cell",
            style: {
              gridColumn: `span ${Math.min(ie, Math.max(1, Math.round(T.colSpan ?? 1)))}`,
              gridRow: `span ${Math.max(1, Math.round(T.rowSpan ?? 1))}`
            },
            children: T.href ? /* @__PURE__ */ p.jsx("a", { ...z, href: T.href, "data-link": T.spa ? "" : void 0, target: T.target, rel: T.rel, children: L }) : /* @__PURE__ */ p.jsx(
              "div",
              {
                ...z,
                role: de ? "button" : void 0,
                tabIndex: de ? 0 : void 0,
                "aria-label": de ? T.title : void 0,
                children: L
              }
            )
          },
          T.id ?? C
        );
      })
    }
  );
};
function ru(i) {
  return i == null || Number.isNaN(Number(i)) ? "—" : "₹" + Number(i).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}
function jf(i) {
  return i == null ? "—" : Number(i).toLocaleString("en-IN") + " km";
}
function Tf(i) {
  return i ? String(i).slice(0, 10) : "—";
}
function Rf({
  item: i,
  fee: u,
  isInCompare: l,
  onBookPpi: f,
  onToggleCompare: m,
  onChatSeller: o,
  onAddToGarage: h,
  onReportListing: $,
  onNavigate: g
}) {
  var K, ne;
  const b = i.vehicle || {}, v = i.gallery || [], I = i.seller || {}, w = i.completeness || { completeness_score: 0, factors: [], disclaimer: "" }, y = I.verified_badges || [], A = i.approved_inspection, q = [
    {
      id: "specs-overview",
      colSpan: 2,
      rowSpan: 2,
      content: /* @__PURE__ */ p.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ p.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ p.jsx(fn, { icon: cf, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ p.jsx("span", { className: "magic-bento__label", children: "01 · Specifications & History" })
        ] }),
        /* @__PURE__ */ p.jsx("p", { className: "mb-bike-lead", children: i.description }),
        /* @__PURE__ */ p.jsxs("dl", { className: "mb-bike-dl", children: [
          /* @__PURE__ */ p.jsxs("div", { children: [
            /* @__PURE__ */ p.jsx("dt", { children: "Make & Model" }),
            /* @__PURE__ */ p.jsxs("dd", { children: [
              b.make,
              " ",
              b.model,
              " ",
              b.variant || ""
            ] })
          ] }),
          /* @__PURE__ */ p.jsxs("div", { children: [
            /* @__PURE__ */ p.jsx("dt", { children: "Engine / Displacement" }),
            /* @__PURE__ */ p.jsx("dd", { children: b.engine_spec || "Not specified" })
          ] }),
          /* @__PURE__ */ p.jsxs("div", { children: [
            /* @__PURE__ */ p.jsx("dt", { children: "Fuel & Gearbox" }),
            /* @__PURE__ */ p.jsxs("dd", { children: [
              b.fuel_type,
              " · ",
              b.transmission
            ] })
          ] }),
          /* @__PURE__ */ p.jsxs("div", { children: [
            /* @__PURE__ */ p.jsx("dt", { children: "Model Year & Odometer" }),
            /* @__PURE__ */ p.jsxs("dd", { children: [
              b.year,
              " · ",
              jf(b.odometer_km)
            ] })
          ] }),
          /* @__PURE__ */ p.jsxs("div", { children: [
            /* @__PURE__ */ p.jsx("dt", { children: "Exterior Finish" }),
            /* @__PURE__ */ p.jsx("dd", { children: b.color || "Studio Edition" })
          ] }),
          /* @__PURE__ */ p.jsxs("div", { children: [
            /* @__PURE__ */ p.jsx("dt", { children: "Masked Reg Prefix" }),
            /* @__PURE__ */ p.jsx("dd", { children: b.reg_prefix_masked || "Hidden / Private" })
          ] }),
          /* @__PURE__ */ p.jsxs("div", { children: [
            /* @__PURE__ */ p.jsx("dt", { children: "Location" }),
            /* @__PURE__ */ p.jsxs("dd", { children: [
              b.city || "India",
              b.state ? `, ${b.state}` : ""
            ] })
          ] }),
          /* @__PURE__ */ p.jsxs("div", { children: [
            /* @__PURE__ */ p.jsx("dt", { children: "Listed Date" }),
            /* @__PURE__ */ p.jsx("dd", { children: Tf(i.created_at) })
          ] })
        ] }),
        v.length > 1 && /* @__PURE__ */ p.jsx("div", { className: "mb-bike-thumbs", children: v.slice(1, 4).map((x) => /* @__PURE__ */ p.jsx("img", { src: x.url, alt: x.original_name || "Vehicle gallery", loading: "lazy" }, x.id)) })
      ] })
    },
    {
      id: "pricing-action",
      colSpan: 2,
      rowSpan: 1,
      content: /* @__PURE__ */ p.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ p.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ p.jsx(fn, { icon: ef, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ p.jsx("span", { className: "magic-bento__label", children: "02 · Pricing & Quick Actions" })
        ] }),
        /* @__PURE__ */ p.jsxs("div", { className: "mb-bike-price-row", children: [
          /* @__PURE__ */ p.jsxs("div", { children: [
            /* @__PURE__ */ p.jsx("div", { className: "mb-bike-price", children: ru(i.asking_price) }),
            /* @__PURE__ */ p.jsxs("div", { className: "small-text muted", children: [
              i.negotiable ? "Negotiable asking price" : "Fixed asking price",
              " · ",
              i.listing_state.toUpperCase()
            ] })
          ] }),
          /* @__PURE__ */ p.jsxs("div", { className: "flex-row", children: [
            /* @__PURE__ */ p.jsxs("button", { type: "button", className: "btn btn-primary btn-sm", onClick: f, children: [
              "Book PPI (",
              ru(u),
              ")"
            ] }),
            /* @__PURE__ */ p.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: m, children: l ? "✓ In Comparison" : "+ Compare Bike" }),
            /* @__PURE__ */ p.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: o, children: "Message Seller" })
          ] })
        ] })
      ] })
    },
    {
      id: "ppi-report",
      colSpan: 1,
      rowSpan: 1,
      icon: /* @__PURE__ */ p.jsx(fn, { icon: Jm, size: 16, strokeWidth: 1.8 }),
      label: "03 · PPI Status",
      title: A ? `Approved PPI: ${A.recommendation}` : "PPI Pending / On Demand",
      description: A ? `Report v${A.version} (${A.report_date}). Untested items never count as passed.` : "Book a 12-section visual & mechanical PPI before committing.",
      visual: A ? void 0 : "automation",
      href: A ? `/inspections?booking=${A.booking_id}` : void 0,
      spa: !!A,
      onClick: A ? void 0 : f
    },
    {
      id: "completeness",
      colSpan: 1,
      rowSpan: 1,
      icon: /* @__PURE__ */ p.jsx(fn, { icon: nf, size: 16, strokeWidth: 1.8 }),
      label: "04 · Transparency",
      title: `Completeness: ${w.completeness_score} / 100`,
      description: w.disclaimer || "Reflects listing disclosure completeness, not mechanical condition.",
      visual: "dashboard"
    },
    {
      id: "seller-trust",
      colSpan: 2,
      rowSpan: 1,
      content: /* @__PURE__ */ p.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ p.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ p.jsx(fn, { icon: df, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ p.jsx("span", { className: "magic-bento__label", children: "05 · Seller Trust & Verified Records" })
        ] }),
        /* @__PURE__ */ p.jsxs("div", { className: "flex-between", style: { gap: 12, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ p.jsxs("div", { children: [
            /* @__PURE__ */ p.jsx("strong", { style: { fontSize: 16, color: "#fff" }, children: I.display_name || "Seller" }),
            /* @__PURE__ */ p.jsxs("div", { className: "small-text muted", children: [
              (I.seller_type || "").replaceAll("_", " "),
              " · ",
              I.city || "India",
              " ·",
              " ",
              (K = I.reputation) != null && K.rating_avg ? `${I.reputation.rating_avg} / 5 (${I.reputation.review_count} reviews)` : "No ratings yet"
            ] })
          ] }),
          /* @__PURE__ */ p.jsx("div", { className: "flex-row", children: y.length > 0 ? y.map((x) => /* @__PURE__ */ p.jsxs("span", { className: "badge badge-accent", children: [
            "✓ ",
            x.replaceAll("_", " ")
          ] }, x)) : /* @__PURE__ */ p.jsx("span", { className: "badge badge-warn", children: "○ No verified badges yet" }) })
        ] }),
        ((ne = w.factors) == null ? void 0 : ne.length) > 0 && /* @__PURE__ */ p.jsx("div", { className: "mb-bike-factors", children: w.factors.slice(0, 4).map((x) => /* @__PURE__ */ p.jsxs("span", { className: "badge badge-info", children: [
          "• ",
          x
        ] }, x)) })
      ] })
    },
    {
      id: "lifecycle-tools",
      colSpan: 2,
      rowSpan: 1,
      content: /* @__PURE__ */ p.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ p.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ p.jsx(fn, { icon: ff, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ p.jsx("span", { className: "magic-bento__label", children: "06 · Lifecycle & Ownership Tools" })
        ] }),
        /* @__PURE__ */ p.jsx("p", { className: "small-text muted", style: { margin: "2px 0 8px" }, children: "Carry this motorcycle into My Garage for service & document alerts, browse fitment-matched spare parts, or flag listing discrepancies." }),
        /* @__PURE__ */ p.jsxs("div", { className: "flex-row", children: [
          /* @__PURE__ */ p.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: h, children: "+ Add to My Garage" }),
          /* @__PURE__ */ p.jsx(
            "a",
            {
              href: `/parts?vehicle_category=bike&make=${encodeURIComponent(b.make || "")}&model=${encodeURIComponent(b.model || "")}&year=${b.year || ""}`,
              "data-link": !0,
              className: "btn btn-secondary btn-sm",
              onClick: (x) => {
                g && (x.preventDefault(), g(`/parts?vehicle_category=bike&make=${encodeURIComponent(b.make || "")}&model=${encodeURIComponent(b.model || "")}&year=${b.year || ""}`));
              },
              children: "Compatible Parts"
            }
          ),
          /* @__PURE__ */ p.jsx(
            "a",
            {
              href: `/compare?ids=${i.id}`,
              "data-link": !0,
              className: "btn btn-secondary btn-sm",
              onClick: (x) => {
                g && (x.preventDefault(), g(`/compare?ids=${i.id}`));
              },
              children: "Compare Matrix"
            }
          ),
          /* @__PURE__ */ p.jsx("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: $, children: "Report Listing" })
        ] })
      ] })
    }
  ];
  return /* @__PURE__ */ p.jsx(
    Nf,
    {
      items: q,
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
async function If(i) {
  var b;
  const u = "bike", l = "Motorcycles & Touring", f = new URLSearchParams(window.location.search);
  i.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Verified Marketplace · 2-Wheelers</span>
        <h1 class="h1" style="margin-top:10px;">${c(l)}</h1>
        <p class="muted">Filter motorcycles by make, model, budget, year, kilometres, fuel, transmission, and city. Add up to 3 bikes to compare side-by-side.</p>
      </div>
      <div class="flex-row">
        <a href="/compare" data-link class="btn btn-primary">Compare Bikes (${nn().length}) →</a>
        <a href="/vehicle-want" data-link class="btn btn-secondary">Found a bike elsewhere? Evaluate it</a>
      </div>
    </div>

    <form id="market-filter-form" class="card section-block">
      <div class="form-grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));">
        <div class="field">
          <label for="f-q">Keyword</label>
          <input id="f-q" name="q" value="${c(f.get("q") || "")}" placeholder="e.g. KTM, Triumph, Classic 350" />
        </div>
        <div class="field">
          <label for="f-make">Make</label>
          <input id="f-make" name="make" value="${c(f.get("make") || "")}" placeholder="e.g. KTM, Royal Enfield, Yamaha" />
        </div>
        <div class="field">
          <label for="f-min-price">Min Price (₹)</label>
          <input id="f-min-price" name="min_price" type="number" min="0" value="${c(f.get("min_price") || "")}" />
        </div>
        <div class="field">
          <label for="f-max-price">Max Price (₹)</label>
          <input id="f-max-price" name="max_price" type="number" min="0" value="${c(f.get("max_price") || "")}" />
        </div>
        <div class="field">
          <label for="f-min-year">Min Year</label>
          <input id="f-min-year" name="min_year" type="number" min="1980" max="2027" value="${c(f.get("min_year") || "")}" />
        </div>
        <div class="field">
          <label for="f-max-km">Max Km</label>
          <input id="f-max-km" name="max_km" type="number" min="0" value="${c(f.get("max_km") || "")}" />
        </div>
        <div class="field">
          <label for="f-fuel">Fuel</label>
          <select id="f-fuel" name="fuel_type">
            <option value="">Any Fuel</option>
            ${["Petrol", "Diesel", "CNG", "Electric", "Hybrid"].map((v) => `<option value="${v}" ${f.get("fuel_type") === v ? "selected" : ""}>${v}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="f-trans">Transmission</label>
          <select id="f-trans" name="transmission">
            <option value="">Any</option>
            ${["Manual", "Automatic", "CVT", "AMT"].map((v) => `<option value="${v}" ${f.get("transmission") === v ? "selected" : ""}>${v}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="f-location">City / State</label>
          <input id="f-location" name="location" value="${c(f.get("location") || "")}" placeholder="e.g. Pune, Bengaluru" />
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
      <div class="state-box"><div class="spinner"></div><p>Loading ${c(u)}s...</p></div>
    </div>
    <div id="market-pagination" class="flex-between" style="margin-top:24px;" hidden></div>
  `;
  const m = document.getElementById("market-filter-form");
  let o = Math.max(1, Number(f.get("page") || 1));
  const h = 24, $ = async (v = o) => {
    var x, k;
    o = v;
    const I = document.getElementById("market-results"), w = document.getElementById("market-count"), y = document.getElementById("market-pagination"), A = new FormData(m), q = new URLSearchParams({ category: u, page: String(o), page_size: String(h) }), K = new URLSearchParams();
    for (const [j, R] of A.entries()) {
      const S = String(R).trim();
      S && (q.set(j, S), (j !== "sort" || S !== "newest") && K.set(j, S));
    }
    o > 1 && K.set("page", String(o));
    const ne = K.toString() ? `${window.location.pathname}?${K.toString()}` : window.location.pathname;
    window.history.replaceState({}, "", ne);
    try {
      const j = await J(`/api/listings?${q.toString()}`), R = Number(j.total || 0), S = Math.max(1, Math.ceil(R / h));
      if (w && (w.textContent = `${R} motorcycle${R === 1 ? "" : "s"} found`), !j.items.length) {
        I.innerHTML = `<div style="grid-column:1/-1;">${Gt("No matching vehicles found", "Try broadening your price, year, or location filters.")}</div>`, y && (y.hidden = !0);
        return;
      }
      const D = String(A.get("q") || "").trim();
      I.innerHTML = j.items.map((U) => Yl(U, { highlightQuery: D })).join(""), Xl(I), Zl(I), y && (S > 1 ? (y.hidden = !1, y.innerHTML = `
            <span class="small-text muted">Page ${o} of ${S} (${R} total)</span>
            <div class="flex-row">
              <button type="button" id="mkt-prev-btn" class="btn btn-secondary btn-sm" ${o <= 1 ? "disabled" : ""}>← Previous</button>
              <button type="button" id="mkt-next-btn" class="btn btn-secondary btn-sm" ${o >= S ? "disabled" : ""}>Next →</button>
            </div>
          `, (x = y.querySelector("#mkt-prev-btn")) == null || x.addEventListener("click", () => {
        $(o - 1), window.scrollTo({ top: 0, behavior: "smooth" });
      }), (k = y.querySelector("#mkt-next-btn")) == null || k.addEventListener("click", () => {
        $(o + 1), window.scrollTo({ top: 0, behavior: "smooth" });
      })) : (y.hidden = !0, y.innerHTML = ""));
    } catch (j) {
      I.innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${c(j.message)}</div>`;
    }
  };
  let g = null;
  (b = m.querySelector("#f-q")) == null || b.addEventListener("input", () => {
    clearTimeout(g), g = setTimeout(() => $(1), 180);
  }), m.querySelectorAll("select").forEach((v) => {
    v.addEventListener("change", () => $(1));
  }), m.addEventListener("submit", (v) => {
    v.preventDefault(), $(1);
  }), document.getElementById("reset-filters-btn").addEventListener("click", () => {
    m.reset(), $(1);
  }), await $(o);
}
async function Af(i, u) {
  var f;
  i.innerHTML = '<div class="state-box"><div class="spinner"></div><p>Loading vehicle showcase...</p></div>';
  try {
    let x = function(k) {
      ne && hu(
        ne,
        du.createElement(Rf, {
          item: o,
          fee: $,
          isInCompare: k,
          onBookPpi: y,
          onToggleCompare: w,
          onChatSeller: A,
          onAddToGarage: q,
          onReportListing: K,
          onNavigate: (j) => {
            var R;
            return (R = window.appNavigate) == null ? void 0 : R.call(window, j);
          }
        })
      );
    };
    var l = x;
    const o = (await J(`/api/listings/${u}`)).listing, h = o.vehicle, $ = me.publicSettings.inspection_fee_bike, g = o.gallery && o.gallery.length ? `<img src="${c(o.gallery[0].url)}" alt="${c(h.year + " " + h.make + " " + h.model)}" />` : Nr(), b = nn().includes(Number(o.id)), v = o.gallery && o.gallery.length > 1 ? `<div class="grid grid-2" style="margin-top:16px;">${o.gallery.slice(1).map((k) => `<img src="${c(k.url)}" alt="Additional vehicle view" style="width:100%;max-height:200px;object-fit:contain;border-radius:10px;background:var(--bg-deep);padding:8px;border:1px solid var(--border);" />`).join("")}</div>` : "", I = (((f = o.seller) == null ? void 0 : f.display_name) || "AS").split(" ").filter(Boolean).slice(0, 2).map((k) => k[0].toUpperCase()).join("") || "AS";
    i.innerHTML = `
      <section class="top-surface" aria-label="Vehicle Showroom Stage">
        <div class="showcase-inner">
          <div class="flex-between">
            <nav class="breadcrumb-line" aria-label="Breadcrumb">
              <a href="/" data-link>Home</a>
              <span>/</span>
              <a href="/bikes" data-link>Motorcycles</a>
              <span>/</span>
              <span>${c(h.year)} ${c(h.make)} ${c(h.model)}</span>
            </nav>
            <div class="flex-row">
              ${o.is_demo ? Ve("DEMO DATA", "demo", "◈") : ""}
              ${Ve(o.listing_state, "info", "•")}
              ${Ve(`Docs: ${o.document_review_state.replaceAll("_", " ")}`, o.document_review_state === "reviewed" ? "success" : "warn", "✓")}
            </div>
          </div>

          <div class="poster-heading">
            <span class="eyebrow-label" style="justify-content:center;margin-bottom:10px;">
              <span class="status-dot"></span> ${c(h.city || "India")}${h.state ? `, ${c(h.state)}` : ""} · ${c(h.color || "Studio Edition")}
            </span>
            <small>${c(h.make)} · ${c(h.year)}</small>
            <h1>${c(h.model)} ${c(h.variant || "")}</h1>
          </div>

          <div class="photo-stage-box" id="detail-model-stage">
            ${g}
          </div>
        </div>

        <div class="spec-strip">
          <div class="spec-strip-cell spec-strip-price">
            <span class="label">${o.negotiable ? "Asking Price (Negotiable)" : "Fixed Asking Price"}</span>
            <span class="spec-value">${he(o.asking_price)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Year</span>
            <span class="spec-value">${c(h.year)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Odometer</span>
            <span class="spec-value">${Nt(h.odometer_km)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Fuel</span>
            <span class="spec-value">${c(h.fuel_type)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Transmission</span>
            <span class="spec-value">${c(h.transmission)}</span>
          </div>
          <div class="spec-strip-actions">
            <button type="button" id="btn-book-ppi" class="btn btn-accent btn-sm">Book PPI (${he($)})</button>
            <button type="button" id="btn-toggle-compare" class="btn btn-secondary btn-sm">${b ? "✓ In Comparison" : "+ Compare Bike"}</button>
            <button type="button" id="btn-chat-seller" class="btn btn-secondary btn-sm">Message Seller</button>
          </div>
        </div>
      </section>

      <section id="detail-magic-bento" class="section-block" aria-label="Technical Details, Inspection, and Seller Trust"></section>
    `;
    const w = () => {
      const k = Ji(o.id);
      if (k.limitHit)
        return G("Compare up to 3 motorcycles at once. Remove one from the comparison bar first.", "error"), k;
      const j = document.getElementById("btn-toggle-compare");
      return j && (j.textContent = k.selected ? "✓ In Comparison" : "+ Compare Bike"), x(k.selected), k;
    }, y = () => {
      if (!me.user) {
        G("Please sign in first to book an inspection.", "error"), window.appNavigate(rn());
        return;
      }
      ft("Book Pre-Purchase Inspection (PPI/PDI)", `
        <div class="alert alert-demo" style="margin-bottom:14px;">
          <strong>Simulated Academic Checkout:</strong> Standard fee ${he($)} (Comprehensive 1.4x). No real money is charged.
        </div>
        <form id="ppi-book-form" class="form-grid">
          <div class="field">
            <label for="ppi-pkg">Inspection Package</label>
            <select id="ppi-pkg" name="package_type">
              <option value="ppi_standard">PPI Standard (${he($)})</option>
              <option value="ppi_comprehensive">PPI Comprehensive (${he(Math.round($ * 1.4))})</option>
            </select>
          </div>
          <div class="field">
            <label for="ppi-date">Preferred Date</label>
            <input id="ppi-date" name="preferred_date" type="date" required value="${new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10)}" />
          </div>
          <div class="field full">
            <label for="ppi-loc">Inspection Location</label>
            <input id="ppi-loc" name="location" required value="${c((h.city || "") + (h.state ? ", " + h.state : ""))}" />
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
      `, (k) => {
        k.querySelector("#ppi-book-form").addEventListener("submit", async (j) => {
          j.preventDefault();
          const R = new FormData(j.target);
          try {
            const S = await J("/api/inspections/bookings", {
              method: "POST",
              body: {
                listing_id: o.id,
                package_type: R.get("package_type"),
                preferred_date: R.get("preferred_date"),
                location: R.get("location"),
                payment_method: R.get("payment_method"),
                notes: R.get("notes") || null
              }
            });
            at(), G(`Simulated PPI Booking #${S.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${S.booking.id}`);
          } catch (S) {
            G(S.message, "error");
          }
        });
      });
    }, A = async () => {
      if (!me.user) {
        G("Please sign in to message the seller.", "error"), window.appNavigate(rn());
        return;
      }
      if (me.user.id === o.seller_id) {
        G("This is your own listing.", "info");
        return;
      }
      try {
        const k = await J("/api/conversations", {
          method: "POST",
          body: {
            context_type: "listing",
            context_id: o.id,
            recipient_user_id: o.seller_id,
            initial_message: `Hi, I am interested in your ${h.year} ${h.make} ${h.model} (Listing #${o.id}).`
          }
        });
        window.appNavigate(`/messages?conv=${k.conversation.id}`);
      } catch (k) {
        G(k.message, "error");
      }
    }, q = async () => {
      if (!me.user) {
        G("Sign in to add vehicles to My Garage.", "error"), window.appNavigate(rn());
        return;
      }
      try {
        await J("/api/garage/vehicles", {
          method: "POST",
          body: { listing_id: o.id, current_odometer: h.odometer_km, purchase_price: o.asking_price }
        }), G("Added to My Garage with smart maintenance reminders!", "success"), window.appNavigate("/garage");
      } catch (k) {
        G(k.message, "error");
      }
    }, K = () => {
      if (!me.user) {
        G("Sign in to report a listing.", "error");
        return;
      }
      ft("Report Listing", `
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
      `, (k) => {
        k.querySelector("#report-listing-form").addEventListener("submit", async (j) => {
          j.preventDefault();
          const R = new FormData(j.target);
          try {
            await J("/api/complaints", {
              method: "POST",
              body: { target_type: "listing", target_id: o.id, reason: R.get("reason"), details: R.get("details") }
            }), at(), G("Complaint submitted for admin moderation.", "success");
          } catch (S) {
            G(S.message, "error");
          }
        });
      });
    }, ne = document.getElementById("detail-magic-bento");
    x(b), document.getElementById("btn-toggle-compare").addEventListener("click", w), document.getElementById("btn-book-ppi").addEventListener("click", y), document.getElementById("btn-chat-seller").addEventListener("click", A);
  } catch (m) {
    i.innerHTML = `<div class="alert alert-danger">${c(m.message)}</div>`;
  }
}
async function Df(i) {
  if (!me.user) {
    i.innerHTML = Gt(
      "Sign in to access Messages",
      "Chat safely with sellers, inspectors, and parts suppliers, attach files, or launch a simulated masked call without revealing phone numbers.",
      `<a href="${c(rn())}" data-link class="btn btn-primary">Sign In</a>`
    );
    return;
  }
  const u = new URLSearchParams(window.location.search);
  let l = u.get("conv") ? Number(u.get("conv")) : null;
  i.innerHTML = `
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
  const f = async () => {
    const o = document.getElementById("conv-list");
    try {
      const h = await J("/api/conversations");
      if (!h.conversations.length) {
        o.innerHTML = '<p class="small-text muted">No conversations yet. Start one from any vehicle listing.</p>';
        return;
      }
      l || (l = h.conversations[0].id), o.innerHTML = h.conversations.map(($) => {
        const g = $.participant_a_id === me.user.id ? $.participant_b_name : $.participant_a_name;
        return `
            <button type="button" class="card conv-btn" data-id="${$.id}" style="text-align:left;padding:10px;cursor:pointer;border-color:${$.id === l ? "var(--primary)" : "var(--border)"};">
              <div class="flex-between">
                <strong>${c(g)}</strong>
                ${dt($.status)}
              </div>
              <div class="small-text muted">${c($.context_type)} ${$.context_id ? `#${$.context_id}` : ""}</div>
              <div class="small-text muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c($.last_message || "")}</div>
            </button>`;
      }).join(""), o.querySelectorAll(".conv-btn").forEach(($) => {
        $.addEventListener("click", () => {
          l = Number($.dataset.id), m(l);
        });
      }), await m(l);
    } catch (h) {
      o.innerHTML = `<div class="alert alert-danger">${c(h.message)}</div>`;
    }
  }, m = async (o) => {
    const h = document.getElementById("conv-thread");
    h.innerHTML = '<div class="spinner"></div>';
    try {
      const $ = await J(`/api/conversations/${o}`), g = $.conversation, b = g.participant_a_id === me.user.id ? g.participant_b : g.participant_a, v = g.status === "blocked";
      h.innerHTML = `
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <h2 class="h2">${c(b ? b.full_name : "Participant")}</h2>
            <span class="small-text muted">Context: ${c(g.context_type)} ${g.context_id ? `#${g.context_id}` : ""}</span>
          </div>
          <div class="flex-row">
            <button type="button" id="btn-sim-call" class="btn btn-secondary btn-sm" ${v ? "disabled" : ""}>📞 Simulated Masked Call</button>
            <button type="button" id="btn-block-conv" class="btn btn-ghost btn-sm">${v ? "Unblock" : "Block"}</button>
            <button type="button" id="btn-report-conv" class="btn btn-ghost btn-sm">⚑ Report</button>
          </div>
        </div>

        <div class="chat-messages">
          ${$.messages.map((w) => `
              <div class="msg-bubble ${w.is_simulated_call_event ? "call-event" : w.sender_id === me.user.id ? "mine" : ""}">
                <div class="small-text muted"><strong>${c(w.sender_name)}</strong> • ${vn(w.created_at)}</div>
                <div>${c(w.body)}</div>
                ${w.attachment_url ? `<div class="small-text" style="margin-top:4px;"><a href="${c(w.attachment_url)}" target="_blank">📎 ${c(w.attachment_name || "Attachment")}</a></div>` : ""}
              </div>`).join("") || '<p class="small-text muted">No messages yet.</p>'}
        </div>

        ${v ? '<div class="alert alert-danger small-text" style="margin-top:10px;">This conversation is blocked. Messaging is disabled.</div>' : `
          <form id="msg-send-form" class="stack" style="margin-top:12px;">
            <div class="msg-compose-row">
              <input id="msg-body" name="body" required class="msg-compose-text" aria-label="Message text" placeholder="Type a message..." />
              <input id="msg-file" type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" class="msg-compose-file" aria-label="Attach image or PDF" />
              <button type="submit" class="btn btn-primary btn-sm">Send</button>
            </div>
          </form>`}
      `;
      const I = h.querySelector("#msg-send-form");
      I && I.addEventListener("submit", async (w) => {
        w.preventDefault(), await Ke(I, async () => {
          const y = h.querySelector("#msg-body").value, A = h.querySelector("#msg-file");
          try {
            let q = null;
            A.files && A.files[0] && (q = (await Wn(A.files[0], "chat_attachment", "conversation", o)).file.id), await J(`/api/conversations/${o}/messages`, {
              method: "POST",
              body: { body: y, attachment_file_id: q }
            }), m(o);
          } catch (q) {
            G(q.message, "error");
          }
        });
      }), h.querySelector("#btn-sim-call").addEventListener("click", async () => {
        try {
          const y = (await J(`/api/conversations/${o}/simulate-call`, { method: "POST" })).simulated_call;
          ft("Simulated Masked Call (Academic Demo)", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED CALL ONLY:</strong> ${c(y.disclaimer)}
            </div>
            <p><strong>Session Reference:</strong> <code>${c(y.session_ref)}</code></p>
            <p><strong>Simulated Masked Bridge:</strong> <code>${c(y.masked_bridge_number)}</code></p>
            <p><strong>Status:</strong> ${c(y.status)}</p>
          `), m(o);
        } catch (w) {
          G(w.message, "error");
        }
      }), h.querySelector("#btn-block-conv").addEventListener("click", async () => {
        try {
          await J(`/api/conversations/${o}/block?block=${!v}`, { method: "POST" }), G(v ? "Conversation unblocked." : "Conversation blocked.", "info"), f();
        } catch (w) {
          G(w.message, "error");
        }
      }), h.querySelector("#btn-report-conv").addEventListener("click", () => {
        ft("Report Conversation", `
          <form id="rep-conv-form" class="form-grid">
            <div class="field full"><label>Reason</label><input name="reason" required placeholder="e.g. Spam or abusive message"/></div>
            <div class="field full"><label>Details</label><textarea name="details" required></textarea></div>
            <div class="field full"><button type="submit" class="btn btn-danger">Submit Report</button></div>
          </form>
        `, (w) => {
          w.querySelector("#rep-conv-form").addEventListener("submit", async (y) => {
            y.preventDefault();
            const A = new FormData(y.target);
            try {
              await J("/api/complaints", {
                method: "POST",
                body: { target_type: "conversation", target_id: o, reason: A.get("reason"), details: A.get("details") }
              }), at(), G("Report submitted for admin review.", "success");
            } catch (q) {
              G(q.message, "error");
            }
          });
        });
      });
    } catch ($) {
      h.innerHTML = `<div class="alert alert-danger">${c($.message)}</div>`;
    }
  };
  await f();
}
const Bf = Array.from({ length: 22 }, (i, u) => 2026 - u), Of = [
  { make: "Aprilia", model: "RS 457" },
  { make: "Aprilia", model: "RS 660" },
  { make: "BMW", model: "R nineT" },
  { make: "BMW", model: "S 1000 RR" },
  { make: "Ducati", model: "Monster SP" },
  { make: "Ducati", model: "Panigale V4 S" },
  { make: "Ducati", model: "Scrambler Icon" },
  { make: "Honda", model: "CB350RS" },
  { make: "Honda", model: "CBR650R" },
  { make: "KTM", model: "390 Adventure" },
  { make: "KTM", model: "390 Duke" },
  { make: "KTM", model: "RC 390" },
  { make: "Kawasaki", model: "Ninja 500" },
  { make: "Kawasaki", model: "Ninja ZX-10R" },
  { make: "Kawasaki", model: "Ninja ZX-6R" },
  { make: "Kawasaki", model: "Z900" },
  { make: "Royal Enfield", model: "Classic 350" },
  { make: "Royal Enfield", model: "Himalayan 450" },
  { make: "Suzuki", model: "Gixxer SF 250" },
  { make: "Suzuki", model: "Hayabusa" },
  { make: "Triumph", model: "Scrambler 400 X" },
  { make: "Triumph", model: "Speed 400" },
  { make: "Triumph", model: "Street Triple 765" },
  { make: "Triumph", model: "Trident 660" },
  { make: "Yamaha", model: "MT-03" },
  { make: "Yamaha", model: "MT-15 V2" },
  { make: "Yamaha", model: "YZF-R15M" }
], au = [
  "AS-LED-HEAD-400",
  "BRM-07BB37SA",
  "DID-520VX3-118",
  "EBC-FA630HH",
  "EVT-PRN0145",
  "KN-YA-1515",
  "KTM-93032000033",
  "MTL-7100-10W50",
  "NGK-CR9EIA-9",
  "OHL-STX46-TR",
  "PUIG-20755F",
  "RLN-428-R15",
  "WP-43570891",
  "YUA-YTX9-BS"
], Ff = [
  "Brake Pad",
  "Chain",
  "Air Filter",
  "Motul",
  "Spark Plug",
  "Clutch",
  "Fork Oil Seal",
  "Monoshock",
  "Battery",
  "Headlight",
  "Windscreen",
  "Mirror"
];
function ra(i, u, l = u) {
  if (!i) return;
  const f = String(u ?? "");
  if (f && !Array.from(i.options).some((m) => m.value === f)) {
    const m = document.createElement("option");
    m.value = f, m.textContent = l || f, i.appendChild(m);
  }
  i.value = f;
}
async function qf(i) {
  const u = new URLSearchParams(window.location.search);
  let l = u.get("system_zone") || "", f = [];
  if (me.user)
    try {
      f = (await J("/api/garage/vehicles")).vehicles || [];
    } catch {
      f = [];
    }
  i.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Motorcycle Compatibility &amp; OEM Fitment</span>
        <h1 class="h1" style="margin-top:10px;">Motorcycle Parts Finder</h1>
        <p class="muted">Auto-filter from My Garage, compare OEM vs Aftermarket vs Used prices, inspect 2-wheeler system zones, or check assistive image cues.</p>
      </div>
      <a id="parts-ra-header-cta" href="/reverse-auction" data-link class="btn btn-primary">Can't find it? Post Reverse Auction Request</a>
    </div>

    <div id="parts-alerts-bar" class="section-block" hidden></div>

    <div class="parts-finder-layout section-block">
      <form id="parts-filter-form" class="card form-grid">
        <div class="field full">
          <label for="p-gv">Auto-Filter by My Garage Motorcycle</label>
          <select id="p-gv" name="garage_vehicle_id">
            <option value="">-- Optional: Select from My Garage --</option>
            ${f.filter((k) => k.vehicle.category === "bike").map(
    (k) => `<option value="${k.garage_vehicle.id}" ${String(k.garage_vehicle.id) === u.get("garage_vehicle_id") ? "selected" : ""}>
                  ${c(k.vehicle.year)} ${c(k.vehicle.make)} ${c(k.vehicle.model)}
                </option>`
  ).join("")}
          </select>
        </div>
        <div class="field">
          <label for="p-cat">Category</label>
          <select id="p-cat" name="vehicle_category">
            <option value="bike" selected>Motorcycle (2-Wheeler)</option>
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
            ${Bf.map((k) => `<option value="${k}" ${String(k) === (u.get("year") || "") ? "selected" : ""}>${k}</option>`).join("")}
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
            <option value="new_oem" ${u.get("condition") === "new_oem" ? "selected" : ""}>New OEM</option>
            <option value="new_aftermarket" ${u.get("condition") === "new_aftermarket" ? "selected" : ""}>New Aftermarket</option>
            <option value="refurbished" ${u.get("condition") === "refurbished" ? "selected" : ""}>Refurbished</option>
            <option value="used" ${u.get("condition") === "used" ? "selected" : ""}>Used</option>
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
  const m = document.getElementById("p-make"), o = document.getElementById("p-model"), h = document.getElementById("p-year"), $ = document.getElementById("p-oem"), g = document.getElementById("p-q");
  let b = [...Of];
  const v = (k = o.value) => {
    const j = m.value.trim().toLowerCase(), R = [
      ...new Set(
        b.filter((S) => !j || S.make.toLowerCase() === j).map((S) => S.model)
      )
    ].sort((S, D) => S.localeCompare(D));
    o.innerHTML = [
      '<option value="">All Models</option>',
      ...R.map((S) => `<option value="${c(S)}">${c(S)}</option>`)
    ].join(""), ra(o, k || "");
  }, I = (k, j) => {
    const R = [...new Set(b.map((S) => S.make))].sort((S, D) => S.localeCompare(D));
    m.innerHTML = [
      '<option value="">All Makes</option>',
      ...R.map((S) => `<option value="${c(S)}">${c(S)}</option>`)
    ].join(""), ra(m, k || ""), v(j);
  }, w = (k, j) => {
    const R = [...new Set(k.filter(Boolean))].sort((S, D) => S.localeCompare(D));
    $.innerHTML = [
      '<option value="">All OEM Part Numbers</option>',
      ...R.map((S) => `<option value="${c(S)}">${c(S)}</option>`)
    ].join(""), ra($, j || "");
  }, y = (k, j) => {
    const R = [...new Set(k.filter(Boolean))].sort((D, U) => D.localeCompare(U)), S = [
      '<option value="">All Parts / Keywords</option>',
      '<optgroup label="Common Part Keywords">',
      ...Ff.map((D) => `<option value="${c(D)}">${c(D)}</option>`),
      "</optgroup>",
      '<optgroup label="Catalog Parts">',
      ...R.map((D) => `<option value="${c(D)}">${c(D)}</option>`),
      "</optgroup>"
    ];
    g.innerHTML = S.join(""), ra(g, j || "");
  };
  u.get("year") && ra(h, u.get("year")), I(u.get("make") || "", u.get("model") || ""), w(au, u.get("oem_number") || ""), y([], u.get("q") || ""), Promise.allSettled([
    J("/api/listings?category=bike&page_size=100"),
    J("/api/parts")
  ]).then(([k, j]) => {
    if (!i.isConnected) return;
    const R = [], S = [...au], D = [];
    k.status === "fulfilled" && (k.value.items || []).forEach((F) => {
      var oe, N;
      (oe = F.vehicle) != null && oe.make && ((N = F.vehicle) != null && N.model) && R.push({ make: F.vehicle.make, model: F.vehicle.model });
    }), j.status === "fulfilled" && (j.value.parts || []).forEach((F) => {
      F.name && D.push(F.name), F.oem_number && S.push(F.oem_number), (F.fitments || []).forEach((oe) => {
        oe.make && oe.model && R.push({ make: oe.make, model: oe.model });
      });
    });
    const U = /* @__PURE__ */ new Map();
    [...b, ...R].forEach((F) => {
      const oe = `${F.make.toLowerCase()}|${F.model.toLowerCase()}`;
      U.has(oe) || U.set(oe, F);
    }), b = [...U.values()], I(m.value, o.value), w(S, $.value), y(D, g.value);
  });
  const A = () => {
    const k = new FormData(document.getElementById("parts-filter-form")), j = new URLSearchParams({ new: "1" });
    return k.get("make") && j.set("make", String(k.get("make")).trim()), k.get("model") && j.set("model", String(k.get("model")).trim()), k.get("year") && j.set("year", String(k.get("year")).trim()), k.get("q") && j.set("part_name", String(k.get("q")).trim()), k.get("oem_number") && j.set("oem_number", String(k.get("oem_number")).trim()), k.get("garage_vehicle_id") && j.set("garage_vehicle_id", String(k.get("garage_vehicle_id")).trim()), `/reverse-auction?${j.toString()}`;
  }, q = () => {
    const k = document.getElementById("parts-ra-header-cta");
    k && k.setAttribute("href", A());
  }, K = async () => {
    const k = document.getElementById("parts-alerts-bar");
    if (!(!k || !me.user))
      try {
        const R = (await J("/api/parts/alerts")).alerts || [];
        if (!R.length) {
          k.hidden = !0, k.innerHTML = "";
          return;
        }
        k.hidden = !1, k.innerHTML = `
        <div class="card" style="padding:14px 18px;">
          <div class="flex-between" style="margin-bottom:8px;">
            <strong class="small-text" style="text-transform:uppercase;letter-spacing:0.1em;">🔔 Your Active Stock Alerts (${R.length})</strong>
            <span class="small-text muted">Click a part to filter or ✕ to mute alert</span>
          </div>
          <div class="flex-row">
            ${R.map(
          (S) => `
              <span class="compare-dock-chip">
                <button type="button" class="btn btn-ghost btn-sm jump-alert-part" data-q="${c(S.part_name)}" style="padding:0 4px;text-transform:none;">
                  ${c(S.part_name)} (${S.active_listings_count} seller${S.active_listings_count === 1 ? "" : "s"})
                </button>
                <button type="button" class="compare-dock-rm remove-alert-chip" data-part-id="${S.part_id}" title="Remove alert">✕</button>
              </span>`
        ).join("")}
          </div>
        </div>
      `, k.querySelectorAll(".jump-alert-part").forEach((S) => {
          S.addEventListener("click", () => {
            ra(g, S.dataset.q), x();
          });
        }), k.querySelectorAll(".remove-alert-chip").forEach((S) => {
          S.addEventListener("click", async () => {
            try {
              await J(`/api/parts/${S.dataset.partId}/alerts`, { method: "DELETE" }), G("Availability alert removed.", "info"), K(), x();
            } catch (D) {
              G(D.message, "error");
            }
          });
        });
      } catch {
        k.hidden = !0;
      }
  }, ne = () => {
    const k = document.getElementById("parts-diagram-host");
    k.innerHTML = km("bike", l), k.querySelectorAll("[data-zone]").forEach((j) => {
      const R = () => {
        l = j.dataset.zone, ne(), x();
      };
      j.addEventListener("click", R), j.addEventListener("keydown", (S) => {
        (S.key === "Enter" || S.key === " ") && (S.preventDefault(), R());
      });
    });
  }, x = async () => {
    var D;
    const k = document.getElementById("parts-results"), j = document.getElementById("parts-active-banner"), R = new FormData(document.getElementById("parts-filter-form")), S = new URLSearchParams();
    for (const [U, F] of R.entries())
      String(F).trim() && S.set(U, String(F).trim());
    l && S.set("system_zone", l), q();
    try {
      const U = await J(`/api/parts?${S.toString()}`);
      if (U.target_vehicle || l) {
        const F = U.target_vehicle;
        j.hidden = !1, j.innerHTML = `
          <div class="alert alert-info flex-between small-text">
            <div>
              ${F ? `<strong>Active Fitment Target:</strong> ${c(F.year)} ${c(F.make)} ${c(F.model)} ${c(F.variant || "")}` : ""}
              ${l ? ` ${F ? "•" : ""} <strong>Zone:</strong> ${c(l.replaceAll("_", " ").toUpperCase())}` : ""}
              <span class="muted"> — Found ${U.parts.length} matching part${U.parts.length === 1 ? "" : "s"}.</span>
            </div>
            ${l ? '<button type="button" id="clear-zone-banner" class="btn btn-ghost btn-sm">Clear Zone</button>' : ""}
          </div>
        `, (D = j.querySelector("#clear-zone-banner")) == null || D.addEventListener("click", () => {
          l = "", ne(), x();
        });
      } else
        j.hidden = !0, j.innerHTML = "";
      if (!U.parts.length) {
        k.innerHTML = Gt(
          "No matching parts found",
          "Try clearing filters or post a Reverse Auction request so verified parts sellers can quote you directly.",
          `<a href="${c(A())}" data-link class="btn btn-primary btn-sm">Post Reverse Auction Request →</a>`
        );
        return;
      }
      k.innerHTML = U.parts.map((F) => {
        const oe = F.fitment_status === "confirmed_fit" ? Ve("Confirmed fit", "accent", "✓") : Ve("Possible match — verify before purchase", "warn", "?"), N = (F.fitments || []).slice(0, 4).map((V) => `${V.make} ${V.model} (${V.year_from}–${V.year_to})`).join(", ");
        return `
          <article class="card">
            <div class="flex-between">
              <div>
                <h2 class="h2">${c(F.name)} <span class="small-text muted">(${c(F.brand)})</span></h2>
                <div class="flex-row">
                  ${oe}
                  ${Ve(F.system_zone.replaceAll("_", " "), "info", "⚙")}
                  ${F.oem_number ? `<span class="mono-tag">OEM: ${c(F.oem_number)}</span>` : ""}
                  ${F.is_safety_critical ? Ve("Safety-Critical Component", "danger", "!") : ""}
                </div>
              </div>
              <div style="text-align:right;">
                ${F.min_price !== null ? `<div class="price-tag">${he(F.min_price)}${F.max_price > F.min_price ? " – " + he(F.max_price) : ""}</div>` : '<div class="small-text muted">Out of stock</div>'}
                <button
                  type="button"
                  class="btn ${F.user_alert_active ? "btn-secondary" : "btn-ghost"} btn-sm alert-part-btn"
                  data-part-id="${F.id}"
                  data-active="${F.user_alert_active ? "1" : "0"}"
                >
                  ${F.user_alert_active ? "🔔 Alert Active (Mute)" : "🔔 Availability Alert"}
                </button>
              </div>
            </div>

            <p class="small-text muted" style="margin-top:8px;">
              ${c(F.fitment_reason)} ${c(F.description || "")}
              ${N ? `<br/><strong>Fits:</strong> ${c(N)}${F.fitments.length > 4 ? ` +${F.fitments.length - 4} more` : ""}` : ""}
            </p>
            ${F.safety_warning ? `<div class="alert alert-danger small-text" style="margin:8px 0;">${c(F.safety_warning)}</div>` : ""}

            ${F.listings.length ? `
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
                    ${F.listings.map(
          (V) => `
                      <tr>
                        <td><strong>${c(V.seller_name)}</strong><div class="small-text muted">${c(V.location)}</div></td>
                        <td>${Ve(V.condition.replaceAll("_", " "), V.condition === "new_oem" ? "success" : "info", "•")}</td>
                        <td class="tabular"><strong>${he(V.price)}</strong></td>
                        <td>${V.stock_qty > 0 ? V.stock_qty : '<span class="muted">0</span>'}</td>
                        <td class="small-text">${c(V.warranty_terms)}<div class="muted">${c(V.return_terms)}</div></td>
                        <td>
                          ${V.stock_qty > 0 ? `
                            <button
                              type="button"
                              class="btn btn-primary btn-sm buy-part-btn"
                              data-listing-id="${V.id}"
                              data-part-name="${c(F.name)}"
                              data-price="${V.price}"
                              data-stock="${V.stock_qty}"
                            >
                              Order (Simulated)
                            </button>` : '<span class="badge badge-warn">Out of Stock</span>'}
                        </td>
                      </tr>`
        ).join("")}
                  </tbody>
                </table>
              </div>` : '<p class="small-text muted">Out of stock across active sellers — set an Availability Alert or post a Reverse Auction request.</p>'}

            ${F.alternatives && F.alternatives.length ? `
              <div class="flex-row small-text muted" style="margin-top:10px;">
                <strong>Alternatives in ${c(F.system_zone.replaceAll("_", " "))}:</strong>
                ${F.alternatives.map(
          (V) => `<button type="button" class="btn btn-ghost btn-sm jump-alt-part" data-q="${c(V.name)}" style="padding:2px 8px;text-transform:none;">${c(V.name)} (${c(V.brand)})</button>`
        ).join("")}
              </div>` : ""}
          </article>`;
      }).join(""), k.querySelectorAll(".jump-alt-part").forEach((F) => {
        F.addEventListener("click", () => {
          document.getElementById("p-q").value = F.dataset.q, document.getElementById("p-oem").value = "", x();
        });
      }), k.querySelectorAll(".alert-part-btn").forEach((F) => {
        F.addEventListener("click", async () => {
          var N;
          if (!me.user) {
            G("Sign in to enable availability alerts.", "error"), window.appNavigate(rn());
            return;
          }
          const oe = F.dataset.active === "1";
          try {
            if (oe)
              await J(`/api/parts/${F.dataset.partId}/alerts`, { method: "DELETE" }), G("Availability alert muted.", "info");
            else {
              const V = (N = document.getElementById("p-gv")) == null ? void 0 : N.value, ee = V ? `?garage_vehicle_id=${encodeURIComponent(V)}` : "";
              await J(`/api/parts/${F.dataset.partId}/alerts${ee}`, { method: "POST" }), G("Availability alert enabled!", "success");
            }
            K(), x();
          } catch (V) {
            G(V.message, "error");
          }
        });
      }), k.querySelectorAll(".buy-part-btn").forEach((F) => {
        F.addEventListener("click", () => {
          if (!me.user) {
            G("Please sign in to place a simulated parts order.", "error"), window.appNavigate(rn());
            return;
          }
          const oe = Number(F.dataset.price), N = Math.max(1, Number(F.dataset.stock || 1));
          ft("Confirm Simulated Part Order", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>Academic Prototype Notice:</strong> This creates a simulated demo order only. No real charge occurs.
            </div>
            <p>Item: <strong>${c(F.dataset.partName)}</strong> — Unit Price: <strong>${he(oe)}</strong> (Stock: ${N})</p>
            <form id="sim-part-order-form" class="form-grid">
              <div class="field"><label>Quantity</label><input id="spo-qty" name="quantity" type="number" min="1" max="${N}" value="1" required/></div>
              <div class="field"><label>Simulated Method</label><select name="payment_method"><option value="simulated_upi">Simulated UPI</option><option value="simulated_card">Simulated Card</option><option value="direct_agreed">Direct Offline Agreed</option></select></div>
              <div class="field full"><div class="small-text">Estimated Total: <strong id="spo-total" class="tabular">${he(oe)}</strong></div></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Confirm Simulated Order</button></div>
            </form>
          `, (V) => {
            const ee = V.querySelector("#spo-qty"), ge = V.querySelector("#spo-total");
            ee.addEventListener("input", () => {
              const be = Math.max(1, Math.min(N, Number(ee.value || 1)));
              ge.textContent = he(be * oe);
            });
            const Ee = V.querySelector("#sim-part-order-form");
            Ee.addEventListener("submit", (be) => {
              be.preventDefault(), Ke(Ee, async () => {
                var W;
                const ce = new FormData(Ee);
                try {
                  const ie = await J("/api/parts/orders", {
                    method: "POST",
                    body: {
                      part_listing_id: Number(F.dataset.listingId),
                      quantity: Number(ce.get("quantity")),
                      payment_method: ce.get("payment_method"),
                      confirm_simulated_order: !0
                    }
                  });
                  at(), G(`Simulated Order #${ie.order.id} created! Ref: ${((W = ie.order.simulated_payment) == null ? void 0 : W.simulated_ref) || ""}`, "success"), x();
                } catch (ie) {
                  G(ie.message, "error");
                }
              });
            });
          });
        });
      });
    } catch (U) {
      k.innerHTML = `<div class="alert alert-danger">${c(U.message)}</div>`;
    }
  };
  document.getElementById("parts-filter-form").addEventListener("submit", (k) => {
    k.preventDefault(), x();
  }), document.getElementById("btn-parts-reset").addEventListener("click", () => {
    document.getElementById("p-gv").value = "", document.getElementById("p-cat").value = "bike", m.value = "", v(""), h.value = "", $.value = "", document.getElementById("p-cond").value = "", g.value = "", l = "", ne(), x();
  }), document.getElementById("p-gv").addEventListener("change", (k) => {
    k.target.value && (m.value = "", v(""), h.value = ""), x();
  }), m.addEventListener("change", () => {
    m.value && (document.getElementById("p-gv").value = ""), v(""), x();
  }), [o, h].forEach((k) => {
    k.addEventListener("change", () => {
      k.value && (document.getElementById("p-gv").value = ""), x();
    });
  }), [$, document.getElementById("p-cond"), g].forEach((k) => {
    k == null || k.addEventListener("change", () => {
      x();
    });
  }), document.getElementById("btn-img-identify").addEventListener("click", () => {
    if (!me.user) {
      G("Sign in to use the assistive part-image helper.", "error"), window.appNavigate(rn());
      return;
    }
    ft("Assistive Part-Image Identification Helper", `
      <div class="alert alert-warn small-text" style="margin-bottom:10px;">
        <strong>Limitation:</strong> Image-based recognition provides assistive category cues only. An image alone NEVER confirms vehicle fitment.
      </div>
      <form id="part-img-form" class="form-grid">
        <div class="field full"><label>Upload Part Photo (JPEG/PNG/WEBP)</label><input id="pi-file" type="file" accept="image/jpeg,image/png,image/webp" required/></div>
        <div class="field full"><label>Optional Hint (text/label on box)</label><input id="pi-hint" placeholder="e.g. brake pad, oil filter, chain kit"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Analyze Image Cues</button></div>
      </form>
      <div id="pi-out" style="margin-top:12px;"></div>
    `, (k) => {
      const j = k.querySelector("#part-img-form");
      j.addEventListener("submit", (R) => {
        R.preventDefault(), Ke(j, async () => {
          var D;
          const S = new FormData();
          S.append("file", k.querySelector("#pi-file").files[0]), S.append("hint_text", k.querySelector("#pi-hint").value || "");
          try {
            const U = await J("/api/parts/identify-image", { method: "POST", body: S });
            k.querySelector("#pi-out").innerHTML = `
              <div class="alert alert-info small-text">
                <strong>${c(U.fitment_label)}</strong><br/>
                ${U.suggestions.map((F) => `• <strong>${c(F.suggested_category)}</strong>: ${c(F.label)} (${c(F.confidence_note)})`).join("<br/>")}
                ${(D = U.candidate_parts) != null && D.length ? `<div style="margin-top:8px;"><strong>Candidate Catalog Parts:</strong> ${U.candidate_parts.map((F) => `<button type="button" class="btn btn-ghost btn-sm apply-cue-part" data-zone="${c(F.system_zone)}" style="padding:2px 6px;text-transform:none;">${c(F.name)}</button>`).join(" ")}</div>` : ""}
                <hr style="border:none;border-top:1px solid var(--border);margin:8px 0;"/>
                ${c(U.disclaimer)}
              </div>`, k.querySelectorAll(".apply-cue-part").forEach((F) => {
              F.addEventListener("click", () => {
                l = F.dataset.zone, at(), ne(), x();
              });
            });
          } catch (U) {
            G(U.message, "error");
          }
        });
      });
    });
  }), ne(), await Promise.all([K(), x()]);
}
const zf = Array.from({ length: 22 }, (i, u) => 2026 - u), Hf = [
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
], Vl = [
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
], Uf = [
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
], iu = {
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
function Vf(i, u) {
  let l = i[0], f = 1 / 0;
  for (const m of i) {
    const o = Math.abs(m - u);
    o < f && (f = o, l = m);
  }
  return l;
}
function Wf(i, u) {
  var h;
  const l = i.valuation, f = i.request, m = !!(i.saved && (f != null && f.id)), o = Array.isArray(l.comparables) ? l.comparables : [];
  return `
    <div class="card">
      <div class="flex-between">
        <div>
          <h2 class="h2">Indicative Valuation Result</h2>
          <p class="small-text muted" style="margin:2px 0 0;">
            ${c(f.year)} ${c(f.make)} ${c(f.model)} ${c(f.variant || "")}
          </p>
        </div>
        <div class="flex-row">
          ${m ? Ve(`Saved #${f.id}`, "success", "✓") : Ve("Guest Preview", "warn", "◐")}
          ${Ve(`Confidence: ${l.confidence}`, l.confidence === "medium" ? "info" : "warn", "◐")}
        </div>
      </div>

      ${f.photo_url ? `
        <div style="margin:12px 0;">
          <img src="${c(f.photo_url)}" alt="Uploaded motorcycle reference" style="max-height:170px;border-radius:8px;border:1px solid var(--border);object-fit:contain;background:var(--bg-deep);padding:4px;" />
        </div>` : ""}

      <div class="price-tag" style="font-size:1.55rem;margin:10px 0 6px;color:var(--accent-text);">
        ${he(l.estimate_low)} – ${he(l.estimate_high)}
      </div>
      <p class="small-text muted">
        Estimate Date: ${c(l.estimate_date)} • Asking Price: ${he(f.asking_price)} • Odometer: ${Nt(f.odometer_km)}
      </p>

      ${l.asking_assessment ? `<p class="alert alert-info small-text" style="margin:10px 0;">${c(l.asking_assessment)}</p>` : ""}

      <p class="small-text"><strong>Data Basis (${l.comparables_count ?? o.length} comparables):</strong> ${c(l.data_basis)}</p>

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
    ($) => `
                <tr>
                  <td>${$.listing_id ? `<a href="/listings/${$.listing_id}" data-link><strong>${c($.make)} ${c($.model)}</strong></a>` : `${c($.make)} ${c($.model)}`}</td>
                  <td class="tabular">${c($.year)}</td>
                  <td class="tabular">${Nt($.odometer_km)}</td>
                  <td class="tabular"><strong>${he($.price)}</strong></td>
                  <td class="small-text muted">${c(String($.source || "").replaceAll("_", " "))}</td>
                </tr>`
  ).join("")}
            </tbody>
          </table>
        </div>` : ""}

      <p class="small-text"><strong>Missing / Unverified Factors:</strong></p>
      <ul class="small-text muted" style="padding-left:18px;margin-bottom:10px;">
        ${(l.missing_info || []).map(($) => `<li>${c($)}</li>`).join("")}
      </ul>
      <div class="alert alert-warn small-text">${c(l.limitations)}</div>

      <div style="border-top:1px solid var(--border);margin-top:14px;padding-top:14px;">
        ${m ? `
          <div class="form-grid" style="margin-bottom:10px;">
            <div class="field">
              <label for="vw-ppi-pkg">PPI Package</label>
              <select id="vw-ppi-pkg">
                <option value="ppi_standard">PPI Standard (${he(u)})</option>
                <option value="ppi_comprehensive">PPI Comprehensive (${he(Math.round(u * 1.4))})</option>
              </select>
            </div>
            <div class="field">
              <label for="vw-ppi-date">Preferred Date</label>
              <input id="vw-ppi-date" type="date" value="${new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10)}" />
            </div>
          </div>
          <div class="flex-row">
            <button type="button" id="vw-book-ppi-btn" class="btn btn-primary btn-sm">🔍 Book PPI Inspection</button>
            <a href="/bikes?make=${encodeURIComponent(f.make)}" data-link class="btn btn-secondary btn-sm">Browse Similar Bikes</a>
            <a href="/parts?vehicle_category=bike&make=${encodeURIComponent(f.make)}&model=${encodeURIComponent(f.model)}&year=${encodeURIComponent(f.year)}" data-link class="btn btn-ghost btn-sm">Check Parts</a>
          </div>
        ` : `
          <div class="flex-row">
            <a href="${c(rn())}" data-link class="btn btn-primary btn-sm">Sign In to Save &amp; Book PPI →</a>
            <a href="/bikes?make=${encodeURIComponent(f.make)}" data-link class="btn btn-secondary btn-sm">Browse Similar Bikes</a>
          </div>
        `}
      </div>
    </div>

    ${(h = i.similar_listings) != null && h.length ? `
      <div class="card">
        <h3 class="h3">Similar Platform Motorcycles</h3>
        <div id="vw-similar-grid" class="similar-bikes-grid" style="padding-top:12px;">
          ${i.similar_listings.map(Yl).join("")}
        </div>
      </div>` : ""}
  `;
}
async function Gf(i) {
  i.innerHTML = `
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
            ${zf.map((S) => `<option value="${S}" ${S === 2022 ? "selected" : ""}>${S}</option>`).join("")}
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
            ${Hf.map((S) => `<option value="${S.value}" ${S.value === 8500 ? "selected" : ""}>${c(S.label)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="vw-price">Seller Asking Price (₹)</label>
          <select id="vw-price" name="asking_price" required>
            ${Vl.map((S, D) => {
    const U = D === 0 ? `Under ₹1,00,000 (~${he(S)})` : D === Vl.length - 1 ? `${he(S)}+` : he(S);
    return `<option value="${S}" ${S === 245e3 ? "selected" : ""}>${c(U)}</option>`;
  }).join("")}
          </select>
        </div>
        <div class="field">
          <label for="vw-loc">City / Location</label>
          <select id="vw-loc" name="location" required></select>
        </div>
        <div class="field full">
          <label for="vw-photo">Optional Reference Photo (JPEG/PNG/WEBP${me.user ? "" : " — sign in to attach"})</label>
          <input id="vw-photo" type="file" accept="image/jpeg,image/png,image/webp" ${me.user ? "" : "disabled"} />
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
            ${me.user ? "Generate &amp; Save Indicative Estimate" : "Preview Indicative Estimate"}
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
            ${me.user ? "" : `
              <div class="alert alert-info small-text" style="margin-top:8px;">
                Visitors can preview instant estimates immediately. <a href="${c(rn())}" data-link><strong>Sign in</strong></a> to save evaluations and convert any request into a PPI booking.
              </div>`}
          </div>
        </div>

        <div id="vw-history-box" class="card">
          <div class="flex-between" style="margin-bottom:8px;">
            <h3 class="h3" style="margin:0;">Your Saved Evaluations</h3>
            ${me.user ? "" : `<a href="${c(rn())}" data-link class="btn btn-ghost btn-sm">Sign In</a>`}
          </div>
          <div id="vw-history-list" class="small-text muted">
            ${me.user ? "Loading saved evaluations..." : "Sign in to save evaluations and revisit them anytime."}
          </div>
        </div>
      </div>
    </div>
  `;
  const u = document.getElementById("vw-cat"), l = document.getElementById("vw-make"), f = document.getElementById("vw-model"), m = document.getElementById("vw-variant"), o = document.getElementById("vw-price"), h = document.getElementById("vw-loc");
  let $ = [], g = !1, b = 0;
  o.addEventListener("change", () => {
    g = !0;
  });
  const v = (S = []) => {
    var oe;
    const D = h.value || ((oe = me.user) == null ? void 0 : oe.city) || "Pune", U = /* @__PURE__ */ new Set([...Uf, ...S.filter(Boolean)]);
    U.add(D);
    const F = [...U].sort((N, V) => N.localeCompare(V));
    h.innerHTML = F.map((N) => `<option value="${c(N)}">${c(N)}</option>`).join(""), h.value = U.has(D) ? D : F[0] || "Pune";
  }, I = () => {
    if (g) return;
    const S = l.value, D = f.value, U = $.find(
      (F) => F.make === S && F.model === D && Number(F.asking_price) > 0
    );
    U && (o.value = String(Vf(Vl, Number(U.asking_price))));
  }, w = () => {
    const S = m.value, D = l.value, U = f.value, F = [
      ...new Set(
        $.filter((oe) => oe.make === D && oe.model === U && oe.variant).map((oe) => String(oe.variant).trim())
      )
    ].sort((oe, N) => oe.localeCompare(N));
    m.innerHTML = [
      '<option value="">-- Any / Standard Variant --</option>',
      ...F.map((oe) => `<option value="${c(oe)}">${c(oe)}</option>`)
    ].join(""), m.value = F.includes(S) ? S : "";
  }, y = () => {
    const S = f.value, D = l.value, U = [
      ...new Set($.filter((F) => F.make === D).map((F) => F.model))
    ].sort((F, oe) => F.localeCompare(oe));
    f.innerHTML = U.map((F) => `<option value="${c(F)}">${c(F)}</option>`).join(""), U.includes(S) ? f.value = S : D === "KTM" && U.includes("390 Duke") ? f.value = "390 Duke" : U.length && (f.value = U[0]), w(), I();
  }, A = () => {
    const S = l.value, D = [...new Set($.map((U) => U.make))].sort((U, F) => U.localeCompare(F));
    l.innerHTML = D.map((U) => `<option value="${c(U)}">${c(U)}</option>`).join(""), D.includes(S) ? l.value = S : D.includes("KTM") ? l.value = "KTM" : D.length && (l.value = D[0]), y();
  }, q = async (S) => {
    const D = ++b, U = iu[S] || iu.bike;
    $ = [...U], A();
    try {
      const F = await J(`/api/listings?category=${encodeURIComponent(S)}&page_size=100`);
      if (D !== b || !i.isConnected) return;
      const oe = (F.items || []).map((V) => ({
        make: V.vehicle.make,
        model: V.vehicle.model,
        variant: V.vehicle.variant || "",
        asking_price: Number(V.asking_price) || 0,
        city: V.vehicle.city || ""
      })), N = /* @__PURE__ */ new Map();
      [...oe, ...U].forEach((V) => {
        const ee = `${V.make.toLowerCase()}|${V.model.toLowerCase()}|${String(V.variant || "").toLowerCase()}`;
        N.has(ee) || N.set(ee, V);
      }), $ = [...N.values()], v(oe.map((V) => V.city)), A();
    } catch {
    }
  };
  v(), q(u.value), u.addEventListener("change", () => {
    g = !1, q(u.value);
  }), l.addEventListener("change", y), f.addEventListener("change", () => {
    w(), I();
  });
  const K = document.getElementById("vw-consent"), ne = document.getElementById("vw-contact-wrap");
  K.addEventListener("change", () => {
    ne.classList.toggle("hidden", !K.checked);
  });
  const x = (S) => {
    const D = document.getElementById("vw-similar-grid");
    D && (Xl(D), Zl(D));
    const U = document.getElementById("vw-book-ppi-btn");
    U && (S != null && S.id) && U.addEventListener("click", () => {
      Ke(U, async () => {
        var F, oe;
        try {
          const N = ((F = document.getElementById("vw-ppi-pkg")) == null ? void 0 : F.value) || "ppi_standard", V = ((oe = document.getElementById("vw-ppi-date")) == null ? void 0 : oe.value) || new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10), ee = await J("/api/inspections/bookings", {
            method: "POST",
            body: {
              vehicle_request_id: S.id,
              package_type: N,
              preferred_date: V,
              location: S.location,
              notes: `External vehicle evaluation #${S.id}: ${S.year} ${S.make} ${S.model}`,
              payment_method: "simulated_upi"
            }
          });
          G(`Simulated PPI Booking #${ee.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${ee.booking.id}`);
        } catch (N) {
          G(N.message, "error");
        }
      });
    });
  }, k = (S) => {
    const D = document.getElementById("vw-result-box"), U = me.publicSettings.inspection_fee_bike;
    D.innerHTML = Wf(S, U), x(S.request);
  }, j = async () => {
    if (!me.user) return;
    const S = document.getElementById("vw-history-list");
    try {
      const D = await J("/api/vehicle-want");
      if (!D.requests.length) {
        S.textContent = "No saved evaluations yet. Submit the form to generate one.";
        return;
      }
      S.innerHTML = D.requests.map(
        (U) => `
          <div style="border-top:1px solid var(--border);padding:10px 0;" class="flex-between">
            <div>
              <strong>${c(U.year)} ${c(U.make)} ${c(U.model)}</strong> — Asking ${he(U.asking_price)}
              <div class="small-text muted">
                Indicative: ${he(U.estimate_low)} – ${he(U.estimate_high)} (${vn(U.estimate_date)})
              </div>
              <div style="margin-top:4px;">${Ve(U.status.replaceAll("_", " "), U.status === "inspection_requested" ? "success" : "info", "•")}</div>
            </div>
            <div class="flex-row">
              <button type="button" class="btn btn-secondary btn-sm vw-view-btn" data-id="${U.id}">Open</button>
              <button type="button" class="btn btn-ghost btn-sm vw-del-btn" data-id="${U.id}" title="Delete evaluation">✕</button>
            </div>
          </div>`
      ).join(""), S.querySelectorAll(".vw-view-btn").forEach((U) => {
        U.addEventListener("click", async () => {
          try {
            const F = await J(`/api/vehicle-want/${U.dataset.id}`);
            k(F);
          } catch (F) {
            G(F.message, "error");
          }
        });
      }), S.querySelectorAll(".vw-del-btn").forEach((U) => {
        U.addEventListener("click", async () => {
          try {
            await J(`/api/vehicle-want/${U.dataset.id}`, { method: "DELETE" }), G("Evaluation removed.", "info"), j();
          } catch (F) {
            G(F.message, "error");
          }
        });
      });
    } catch {
      S.textContent = "Unable to load evaluation history.";
    }
  };
  await j();
  const R = document.getElementById("vehicle-want-form");
  R.addEventListener("submit", (S) => {
    S.preventDefault(), Ke(R, async () => {
      const D = new FormData(R), U = {
        category: D.get("category"),
        make: D.get("make"),
        model: D.get("model"),
        variant: D.get("variant") || null,
        year: Number(D.get("year")),
        odometer_km: Number(D.get("odometer_km")),
        asking_price: Number(D.get("asking_price")),
        location: D.get("location"),
        notes: D.get("notes") || null,
        seller_contact_consent: K.checked,
        seller_contact_note: D.get("seller_contact_note") || null,
        photo_file_id: null
      };
      try {
        if (!me.user) {
          const N = await J("/api/vehicle-want/preview", { method: "POST", body: U });
          k(N), G("Indicative valuation preview generated!", "success");
          return;
        }
        const F = document.getElementById("vw-photo");
        if (F.files && F.files[0]) {
          const N = await Wn(F.files[0], "private_doc", "vehicle_request");
          U.photo_file_id = N.file.id;
        }
        const oe = await J("/api/vehicle-want", { method: "POST", body: U });
        k(oe), G("Evaluation saved!", "success"), j();
      } catch (F) {
        G(F.message, "error");
      }
    });
  });
}
function Kf(i) {
  const u = i.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  return u ? { h: parseFloat(u[1]), s: parseFloat(u[2]), l: parseFloat(u[3]) } : { h: 40, s: 80, l: 80 };
}
function Qf(i, u) {
  const { h: l, s: f, l: m } = Kf(i), o = `${l}deg ${f}% ${m}%`, h = [100, 60, 50, 40, 30, 20, 10], $ = ["", "-60", "-50", "-40", "-30", "-20", "-10"], g = {};
  for (let b = 0; b < h.length; b++)
    g[`--glow-color${$[b]}`] = `hsl(${o} / ${Math.min(h[b] * u, 100)}%)`;
  return g;
}
const Yf = ["80% 55%", "69% 34%", "8% 6%", "41% 38%", "86% 85%", "82% 18%", "51% 4%"], Zf = ["--gradient-one", "--gradient-two", "--gradient-three", "--gradient-four", "--gradient-five", "--gradient-six", "--gradient-seven"], Xf = [0, 1, 2, 0, 1, 2, 1];
function Jf(i) {
  const u = {};
  for (let l = 0; l < 7; l++) {
    const f = i[Math.min(Xf[l], i.length - 1)];
    u[Zf[l]] = `radial-gradient(at ${Yf[l]}, ${f} 0px, transparent 50%)`;
  }
  return u["--gradient-base"] = `linear-gradient(${i[0]} 0 100%)`, u;
}
function ev(i, u = {}) {
  if (!i || i.dataset.bgWired === "1") return;
  const {
    edgeSensitivity: l = 25,
    glowColor: f = "24 100 58",
    backgroundColor: m = "#181a1f",
    borderRadius: o = 10,
    glowRadius: h = 26,
    glowIntensity: $ = 0.85,
    coneSpread: g = 25,
    colors: b = ["#ff5a00", "#ff8c42", "#38bdf8"],
    fillOpacity: v = 0.35
  } = u;
  i.dataset.bgWired = "1", i.classList.add("border-glow-card", "border-glow-surface");
  const I = {
    "--card-bg": m,
    "--edge-sensitivity": l,
    "--border-radius": `${o}px`,
    "--glow-padding": `${h}px`,
    "--cone-spread": g,
    "--fill-opacity": v,
    ...Qf(f, $),
    ...Jf(b)
  };
  for (const [w, y] of Object.entries(I))
    i.style.getPropertyValue(w) || i.style.setProperty(w, String(y));
  if (!i.querySelector(":scope > .edge-light")) {
    const w = document.createElement("span");
    w.className = "edge-light", w.setAttribute("aria-hidden", "true"), i.prepend(w);
  }
  i.addEventListener("pointermove", (w) => {
    const y = i.getBoundingClientRect();
    if (!y.width || !y.height) return;
    const A = w.clientX - y.left, q = w.clientY - y.top, K = y.width / 2, ne = y.height / 2, x = A - K, k = q - ne, j = x !== 0 ? K / Math.abs(x) : 1 / 0, R = k !== 0 ? ne / Math.abs(k) : 1 / 0, S = Math.min(Math.max(1 / Math.min(j, R), 0), 1);
    let D = 0;
    (x !== 0 || k !== 0) && (D = Math.atan2(k, x) * (180 / Math.PI) + 90, D < 0 && (D += 360)), i.style.setProperty("--edge-proximity", `${(S * 100).toFixed(3)}`), i.style.setProperty("--cursor-angle", `${D.toFixed(3)}deg`);
  });
}
function yu(i, u, l, f) {
  const m = f === "horizontal" ? 0 : 30;
  return Array.from({ length: 6 }, (o, h) => {
    const $ = (m + h * 60) * Math.PI / 180;
    return [i + l * Math.cos($), u + l * Math.sin($)];
  });
}
function su(i, u, l, f) {
  return yu(i, u, l, f).map(([m, o]) => `${m},${o}`).join(" ");
}
function bu(i, u) {
  const [l, f] = i[0] < u[0] || i[0] === u[0] && i[1] <= u[1] ? [i, u] : [u, i];
  return `${l[0].toFixed(6)},${l[1].toFixed(6)}|${f[0].toFixed(6)},${f[1].toFixed(6)}`;
}
function tv(i, u, l) {
  const f = /* @__PURE__ */ new Set(), m = [];
  for (const [o, h] of i) {
    const $ = yu(o, h, u, l);
    for (let g = 0; g < 6; g++) {
      const b = $[g], v = $[(g + 1) % 6], I = bu(b, v);
      f.has(I) || (f.add(I), m.push([b, v]));
    }
  }
  return m;
}
function nv(i) {
  const u = String(i ?? "").trim();
  return u === "" || u === "none" || u === "0";
}
function ku(i, u, l) {
  const f = Math.sqrt(3);
  if (u === "horizontal") {
    const h = 3 * i / 2 + f * l / 2, $ = f * i + l;
    return {
      colStep: h,
      rowStep: $,
      tileW: h * 2,
      tileH: $
    };
  }
  const m = f * i + l, o = 3 * i / 2 + f * l / 2;
  return {
    colStep: m,
    rowStep: o,
    tileW: m,
    tileH: o * 2
  };
}
function rv(i, u, l) {
  const { colStep: f, rowStep: m, tileW: o, tileH: h } = ku(i, u, l), $ = u === "horizontal" ? [
    [f / 2, m / 2],
    [f * 3 / 2, m]
  ] : [
    [f / 2, m / 2],
    [f, m * 3 / 2]
  ], g = [];
  for (const [b, v] of $)
    g.push([b, v]), v - i < 0 && g.push([b, v + h]), v + i > h && g.push([b, v - h]), b - i < 0 && g.push([b + o, v]), b + i > o && g.push([b - o, v]), v - i < 0 && b - i < 0 && g.push([b + o, v + h]), v - i < 0 && b + i > o && g.push([b - o, v + h]), v + i > h && b - i < 0 && g.push([b + o, v - h]), v + i > h && b + i > o && g.push([b - o, v - h]);
  return { tileW: o, tileH: h, centers: g };
}
function av(i, u, l, f, m) {
  const { colStep: o, rowStep: h } = ku(l, f, m);
  if (f === "horizontal") {
    const b = i * o + o / 2, v = u * h + h / 2 + (i % 2 !== 0 ? h / 2 : 0);
    return [b, v];
  }
  const $ = i * o + o / 2 + (u % 2 !== 0 ? o / 2 : 0), g = u * h + h / 2;
  return [$, g];
}
function _u({
  radius: i = 40,
  gap: u = 0,
  x: l = -1,
  y: f = -1,
  strokeDasharray: m = "0",
  direction: o = "horizontal",
  hexagons: h,
  className: $ = "",
  ...g
}) {
  const v = `hex-pattern-${Se.useId().replace(/:/g, "")}`, { tileW: I, tileH: w, centers: y } = rv(i, o, u), A = nv(m), q = A ? null : tv(y, i, o);
  return /* @__PURE__ */ p.jsxs(
    "svg",
    {
      "aria-hidden": "true",
      className: `hexagon-pattern ${$}`.trim(),
      ...g,
      children: [
        /* @__PURE__ */ p.jsx("defs", { children: /* @__PURE__ */ p.jsx(
          "pattern",
          {
            id: v,
            width: I,
            height: w,
            patternUnits: "userSpaceOnUse",
            x: l,
            y: f,
            children: A ? y.map(([K, ne], x) => /* @__PURE__ */ p.jsx(
              "polygon",
              {
                className: "hexagon-pattern-cell",
                fill: "none",
                points: su(K, ne, i, o),
                strokeDasharray: m
              },
              `${x}-${K}-${ne}`
            )) : q == null ? void 0 : q.map(([K, ne]) => /* @__PURE__ */ p.jsx(
              "line",
              {
                className: "hexagon-pattern-cell",
                fill: "none",
                x1: K[0],
                x2: ne[0],
                y1: K[1],
                y2: ne[1],
                strokeDasharray: m
              },
              bu(K, ne)
            ))
          }
        ) }),
        /* @__PURE__ */ p.jsx("rect", { width: "100%", height: "100%", fill: `url(#${v})`, stroke: "none" }),
        h && h.length > 0 && /* @__PURE__ */ p.jsx("svg", { "aria-hidden": "true", className: "hexagon-pattern-highlights", x: l, y: f, children: h.map(([K, ne]) => {
          const [x, k] = av(K, ne, i, o, u);
          return /* @__PURE__ */ p.jsx(
            "polygon",
            {
              points: su(x, k, i - 1, o),
              strokeWidth: "0"
            },
            `${K}-${ne}`
          );
        }) })
      ]
    }
  );
}
Se.memo(_u);
const lu = [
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
function iv(i, u, l) {
  return u === "/" || u === "" ? Ym(i) : u === "/bikes" ? If(i) : u === "/compare" ? Sm(i) : /^\/listings\/\d+$/.test(u) ? Af(i, u.split("/")[2]) : u === "/vehicle-want" ? Gf(i) : u === "/inspections" ? Zm(i) : u === "/garage" ? Am(i) : u.startsWith("/garage/shared/") ? Dm(i, u.replace("/garage/shared/", "")) : u === "/parts" ? qf(i) : u === "/reverse-auction" ? xm(i) : u === "/messages" ? Df(i) : u === "/account" ? Xi(i, l) : u === "/dashboard/seller" ? Cm(i) : u === "/dashboard/parts-seller" ? Em(i) : u === "/dashboard/inspector" ? Mm(i) : u === "/dashboard/admin" ? Lm(i) : (i.innerHTML = `
    <div class="state-box">
      <h1 class="h2">Page Not Found</h1>
      <p class="muted">The requested route <code></code> does not exist.</p>
      <a href="/" data-link class="btn btn-primary btn-sm">Return Home</a>
    </div>`, i.querySelector("code").textContent = u, Promise.resolve());
}
function sv({ className: i = "brand-emblem" }) {
  return /* @__PURE__ */ p.jsxs("svg", { className: i, viewBox: "0 0 48 44", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ p.jsx(
      "path",
      {
        d: "M24 3 41 11.5v11.5c0 9.6-7 15.8-17 18C14 38.8 7 32.6 7 23V11.5L24 3Z",
        stroke: "currentColor",
        strokeWidth: "2.5",
        strokeLinejoin: "round"
      }
    ),
    /* @__PURE__ */ p.jsx("path", { d: "M15 26.5 24 12l9 14.5h-4.6L24 19l-4.4 7.5H15Z", fill: "currentColor" }),
    /* @__PURE__ */ p.jsx("path", { d: "M18.5 30.5h11", stroke: "currentColor", strokeWidth: "2.6", strokeLinecap: "round" })
  ] });
}
function ou() {
  return /* @__PURE__ */ p.jsxs("span", { className: "brand-lockup", children: [
    /* @__PURE__ */ p.jsx(sv, {}),
    /* @__PURE__ */ p.jsxs("span", { className: "brand", children: [
      "AUTO",
      /* @__PURE__ */ p.jsx("span", { children: "MOTO" })
    ] })
  ] });
}
function lv() {
  const [i, u] = Se.useState(!1), [l, f] = Se.useState(""), [m, o] = Se.useState([]), [h, $] = Se.useState(!1), g = Se.useRef(null), b = Se.useRef(null);
  return Se.useEffect(() => {
    const v = (w) => {
      g.current && !g.current.contains(w.target) && u(!1);
    }, I = (w) => {
      var y;
      w.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes((y = document.activeElement) == null ? void 0 : y.tagName) ? (w.preventDefault(), u(!0), setTimeout(() => {
        var A;
        return (A = b.current) == null ? void 0 : A.focus();
      }, 20)) : w.key === "Escape" && u(!1);
    };
    return document.addEventListener("click", v), document.addEventListener("keydown", I), () => {
      document.removeEventListener("click", v), document.removeEventListener("keydown", I);
    };
  }, []), Se.useEffect(() => {
    if (!i) return;
    let v = !1;
    $(!0);
    const I = setTimeout(() => {
      const w = l.trim() ? `?category=bike&q=${encodeURIComponent(l.trim())}&page_size=6` : "?category=bike&page_size=6";
      J(`/api/listings${w}`).then((y) => {
        v || o(y.items || []);
      }).catch(() => {
        v || o([]);
      }).finally(() => {
        v || $(!1);
      });
    }, l.trim() ? 160 : 0);
    return () => {
      v = !0, clearTimeout(I);
    };
  }, [i, l]), /* @__PURE__ */ p.jsxs("div", { className: `nav-rech${i ? " open" : ""}`, ref: g, role: "search", children: [
    /* @__PURE__ */ p.jsx(
      "button",
      {
        type: "button",
        className: "header-icon-btn",
        "aria-expanded": i,
        "aria-label": "Quick search motorcycles",
        title: "Search motorcycles (/)",
        onClick: () => {
          u((v) => !v), setTimeout(() => {
            var v;
            return (v = b.current) == null ? void 0 : v.focus();
          }, 20);
        },
        children: /* @__PURE__ */ p.jsxs("svg", { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: [
          /* @__PURE__ */ p.jsx("circle", { cx: "11", cy: "11", r: "7" }),
          /* @__PURE__ */ p.jsx("path", { d: "m20 20-3.5-3.5" })
        ] })
      }
    ),
    i && /* @__PURE__ */ p.jsxs("div", { className: "nr-panel", role: "region", "aria-label": "Quick search results", children: [
      /* @__PURE__ */ p.jsxs("label", { className: "nr-q", children: [
        /* @__PURE__ */ p.jsxs("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: [
          /* @__PURE__ */ p.jsx("circle", { cx: "11", cy: "11", r: "7" }),
          /* @__PURE__ */ p.jsx("path", { d: "m20 20-3.5-3.5" })
        ] }),
        /* @__PURE__ */ p.jsx(
          "input",
          {
            ref: b,
            type: "search",
            value: l,
            onChange: (v) => f(v.target.value),
            placeholder: "Search KTM, Triumph, Classic 350, R15, Pune…",
            autoComplete: "off"
          }
        ),
        /* @__PURE__ */ p.jsx("kbd", { className: "nr-kbd", children: "ESC" })
      ] }),
      /* @__PURE__ */ p.jsx("div", { className: "nr-results", children: h ? /* @__PURE__ */ p.jsx("div", { className: "small-text muted", style: { padding: "12px 8px" }, children: "Searching motorcycles…" }) : m.length === 0 ? /* @__PURE__ */ p.jsxs("div", { className: "small-text muted", style: { padding: "12px 8px" }, children: [
        "No approved motorcycles match “",
        l,
        "”. Try ",
        /* @__PURE__ */ p.jsx("a", { href: "/vehicle-want", "data-link": !0, onClick: () => u(!1), children: "Evaluate Bike" }),
        "."
      ] }) : m.map((v) => {
        var y, A;
        const I = v.vehicle, w = (A = (y = v.gallery) == null ? void 0 : y[0]) == null ? void 0 : A.url;
        return /* @__PURE__ */ p.jsxs(
          "a",
          {
            href: `/listings/${v.id}`,
            "data-link": !0,
            className: "nr-res",
            onClick: () => u(!1),
            children: [
              w ? /* @__PURE__ */ p.jsx("img", { src: w, alt: `${I.year} ${I.make} ${I.model}` }) : /* @__PURE__ */ p.jsx("span", { className: "garage-round", style: { width: 48, height: 32, borderRadius: 4, fontSize: 10 }, children: "BIKE" }),
              /* @__PURE__ */ p.jsxs("div", { className: "nr-res-txt", children: [
                /* @__PURE__ */ p.jsxs("strong", { children: [
                  I.year,
                  " ",
                  I.make,
                  " ",
                  I.model,
                  " ",
                  I.variant || ""
                ] }),
                /* @__PURE__ */ p.jsxs("small", { children: [
                  he(v.asking_price),
                  " · ",
                  I.city,
                  " · ",
                  I.engine_spec || I.fuel_type
                ] })
              ] })
            ]
          },
          v.id
        );
      }) }),
      /* @__PURE__ */ p.jsxs("div", { className: "nr-foot", children: [
        /* @__PURE__ */ p.jsxs("span", { children: [
          m.length,
          " motorcycle",
          m.length === 1 ? "" : "s"
        ] }),
        /* @__PURE__ */ p.jsxs("div", { className: "flex-row", children: [
          /* @__PURE__ */ p.jsx("a", { href: "/bikes", "data-link": !0, onClick: () => u(!1), children: "All Bikes" }),
          /* @__PURE__ */ p.jsx("a", { href: "/compare", "data-link": !0, onClick: () => u(!1), children: "Compare Bikes" }),
          /* @__PURE__ */ p.jsx("a", { href: "/parts", "data-link": !0, onClick: () => u(!1), children: "Parts Finder" })
        ] })
      ] })
    ] })
  ] });
}
function cu(i, u, l) {
  return i === "/" ? l : i === "/bikes" ? u === "/bikes" || u.startsWith("/listings/") : u.startsWith(i);
}
function Gl() {
  const i = [];
  return St("individual_seller", "dealer", "admin") && i.push(["/dashboard/seller", "Seller Workspace"]), St("parts_seller", "admin") && i.push(["/dashboard/parts-seller", "Parts Seller Workspace"]), St("inspector", "garage_partner", "admin") && i.push(["/dashboard/inspector", "Inspector / Partner"]), St("admin") && i.push(["/dashboard/admin", "Admin Dashboard"]), i;
}
function ov() {
  const i = Gl();
  return i.length ? /* @__PURE__ */ p.jsx("div", { className: "role-bar", children: /* @__PURE__ */ p.jsxs("div", { className: "role-bar-inner", children: [
    /* @__PURE__ */ p.jsx("strong", { children: "Workspaces" }),
    i.map(([u, l]) => /* @__PURE__ */ p.jsx("a", { href: u, "data-link": !0, className: "btn btn-ghost btn-sm", children: l }, u))
  ] }) }) : null;
}
function cv() {
  const i = Se.useRef(null), u = Se.useRef(null), [l, f] = Se.useState(
    () => window.location.pathname + window.location.search
  ), [m, o] = Se.useState(!1), [h, $] = Se.useState(!1), [g, b] = Se.useState(!1), [v, I] = Se.useState(() => nn()), [, w] = Se.useState(0), y = l.split("?")[0], A = y === "/" || y === "", q = me.publicSettings.platform_title || "AutoSphere Moto", K = Se.useCallback(() => {
    w((j) => j + 1);
  }, []);
  Se.useEffect(() => {
    document.documentElement.dataset.theme = "obsidian", document.body.classList.add("theme-obsidian"), document.body.classList.remove("theme-workspace", "theme-showroom");
  }, []), Se.useEffect(() => {
    const j = (R) => {
      var S;
      I(((S = R.detail) == null ? void 0 : S.ids) || nn());
    };
    return window.addEventListener("autosphere:compare-change", j), window.addEventListener("storage", j), () => {
      window.removeEventListener("autosphere:compare-change", j), window.removeEventListener("storage", j);
    };
  }, []);
  const ne = Se.useCallback((j) => {
    window.history.pushState({}, "", j), f(window.location.pathname + window.location.search), o(!1), $(!1), window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  Se.useEffect(() => {
    window.appNavigate = ne;
    const j = () => f(window.location.pathname + window.location.search), R = (D) => {
      const U = D.target;
      if (!U.closest(".site-header") && !U.closest("#mega-menu") && $(!1), D.defaultPrevented || D.button !== 0 || D.metaKey || D.ctrlKey || D.shiftKey || D.altKey) return;
      const F = D.target.closest("a[data-link]");
      !F || F.target === "_blank" || (D.preventDefault(), ne(F.getAttribute("href")));
    }, S = (D) => {
      D.key === "Escape" && (at(), $(!1), o(!1));
    };
    return window.addEventListener("popstate", j), document.addEventListener("click", R), document.addEventListener("keydown", S), vr().then(() => b(!0)), () => {
      window.removeEventListener("popstate", j), document.removeEventListener("click", R), document.removeEventListener("keydown", S), delete window.appNavigate;
    };
  }, [ne]), Se.useEffect(() => {
    const j = u.current;
    if (!j) return;
    const R = () => {
      const D = Math.ceil(j.getBoundingClientRect().height);
      D > 0 && document.documentElement.style.setProperty("--header-height", `${D}px`);
    };
    if (R(), typeof ResizeObserver > "u") return;
    const S = new ResizeObserver(R);
    return S.observe(j), () => S.disconnect();
  }, [g, l]), Se.useEffect(() => {
    const j = i.current;
    if (!j) return;
    const R = [
      ".card:not([data-bg-wired='1'])",
      ".other-card:not([data-bg-wired='1'])",
      ".spec-card:not([data-bg-wired='1'])",
      ".kpi-card:not([data-bg-wired='1'])",
      ".diagram-box:not([data-bg-wired='1'])",
      ".top-surface:not([data-bg-wired='1'])",
      ".brand-loop-strip:not([data-bg-wired='1'])"
    ].join(", ");
    let S = 0;
    const D = () => {
      S = 0;
      const oe = j.querySelectorAll(R);
      oe.length && oe.forEach((N) => {
        if (N.closest("#hero-bike-stage") || N.classList.contains("magic-bento__card")) return;
        const V = N.classList.contains("kpi-card") || N.classList.contains("other-card");
        ev(N, {
          borderRadius: N.classList.contains("top-surface") || N.classList.contains("brand-loop-strip") ? 12 : 10,
          glowRadius: V ? 22 : 28,
          glowIntensity: 0.85,
          edgeSensitivity: 24
        });
      });
    }, U = (oe) => {
      S || oe && !oe.some((N) => Array.from(N.addedNodes).some((V) => {
        var ee;
        return V.nodeType === 1 && !((ee = V.classList) != null && ee.contains("edge-light"));
      })) || (S = requestAnimationFrame(D));
    };
    D();
    const F = new MutationObserver(U);
    return F.observe(j, { childList: !0, subtree: !0 }), () => {
      S && cancelAnimationFrame(S), F.disconnect();
    };
  }, [g]), Se.useEffect(() => {
    if (!g || !i.current) return;
    const j = i.current;
    Bm(j), j.innerHTML = '<div class="state-box" style="margin:32px auto;max-width:520px;"><div class="spinner" aria-hidden="true"></div><p>Loading platform workspace...</p></div>';
    let R = !0;
    return Promise.resolve().then(() => iv(j, y, K)).catch((S) => {
      if (!R) return;
      const D = document.createElement("div");
      D.className = "alert alert-danger", D.textContent = S.message || "Unable to load this page.", j.replaceChildren(D);
    }), () => {
      R = !1;
    };
  }, [l, y, g, K]);
  const x = me.user ? me.user.full_name.split(" ")[0] : "Sign in", k = St("individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin");
  return /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
    /* @__PURE__ */ p.jsx("div", { className: "site-hexagon-bg", "aria-hidden": "true", children: /* @__PURE__ */ p.jsx(
      _u,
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
    /* @__PURE__ */ p.jsx("a", { href: "#main-content", className: "skip-link", children: "Skip to main content" }),
    /* @__PURE__ */ p.jsxs("header", { ref: u, className: `site-header${h ? " mega-open" : ""}`, children: [
      /* @__PURE__ */ p.jsxs("div", { className: "site-header-bar", children: [
        /* @__PURE__ */ p.jsxs("div", { className: "header-left", children: [
          /* @__PURE__ */ p.jsx("a", { href: "/", "data-link": !0, "aria-label": "AutoSphere Moto Home", onClick: () => $(!1), children: /* @__PURE__ */ p.jsx(ou, {}) }),
          /* @__PURE__ */ p.jsx("span", { className: "header-moto-tag", children: "Motorcycles" })
        ] }),
        /* @__PURE__ */ p.jsxs("nav", { className: "primary-nav", "aria-label": "Primary navigation", children: [
          lu.map(({ href: j, label: R }) => {
            const S = cu(j, y, A);
            return /* @__PURE__ */ p.jsxs(
              "a",
              {
                href: j,
                "data-link": !0,
                className: `nav-link${S ? " active" : ""}`,
                "aria-current": S ? "page" : void 0,
                children: [
                  /* @__PURE__ */ p.jsx("span", { children: R }),
                  j === "/compare" && v.length > 0 && /* @__PURE__ */ p.jsx("span", { className: "nav-compare-pill", children: v.length })
                ]
              },
              j
            );
          }),
          /* @__PURE__ */ p.jsxs(
            "button",
            {
              type: "button",
              className: "mega-trigger",
              "aria-expanded": h,
              "aria-controls": "mega-menu",
              onClick: () => $((j) => !j),
              children: [
                /* @__PURE__ */ p.jsx("span", { children: "More" }),
                /* @__PURE__ */ p.jsx("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ p.jsx("path", { d: "m6 9 6 6 6-6" }) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ p.jsxs("div", { className: "header-right", children: [
          /* @__PURE__ */ p.jsxs("div", { className: "header-icon-group", children: [
            /* @__PURE__ */ p.jsx(lv, {}),
            /* @__PURE__ */ p.jsx("span", { className: "header-vsep", "aria-hidden": "true" }),
            /* @__PURE__ */ p.jsxs(
              "a",
              {
                href: "/account",
                "data-link": !0,
                className: "header-icon-btn",
                "aria-label": me.user ? `Account: ${me.user.full_name}` : "Sign in or Register",
                title: me.user ? me.user.full_name : "Sign in",
                children: [
                  /* @__PURE__ */ p.jsxs("svg", { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                    /* @__PURE__ */ p.jsx("path", { d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" }),
                    /* @__PURE__ */ p.jsx("circle", { cx: "12", cy: "7", r: "4" })
                  ] }),
                  /* @__PURE__ */ p.jsx("span", { className: "header-user-tag", children: x }),
                  me.unreadNotifications > 0 && /* @__PURE__ */ p.jsx("span", { className: "header-notif-badge", children: me.unreadNotifications })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ p.jsxs(
            "button",
            {
              type: "button",
              className: "mobile-nav-toggle",
              "aria-expanded": m,
              "aria-controls": "mobile-nav",
              onClick: () => o((j) => !j),
              children: [
                /* @__PURE__ */ p.jsx("span", { children: m ? "Close" : "Menu" }),
                /* @__PURE__ */ p.jsx("svg", { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: m ? /* @__PURE__ */ p.jsx("path", { d: "M18 6 6 18M6 6l12 12" }) : /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
                  /* @__PURE__ */ p.jsx("path", { d: "M4 7h16" }),
                  /* @__PURE__ */ p.jsx("path", { d: "M4 12h16" }),
                  /* @__PURE__ */ p.jsx("path", { d: "M4 17h16" })
                ] }) })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ p.jsx(ov, {})
    ] }),
    h && /* @__PURE__ */ p.jsx("div", { className: "mega-menu", id: "mega-menu", children: /* @__PURE__ */ p.jsxs("div", { className: "mega-inner", children: [
      /* @__PURE__ */ p.jsxs("div", { className: "mega-col", children: [
        /* @__PURE__ */ p.jsx("span", { className: "mega-label", children: "Motorcycles" }),
        /* @__PURE__ */ p.jsx("a", { href: "/", "data-link": !0, className: A ? "active" : "", children: "Showroom Hero" }),
        /* @__PURE__ */ p.jsx("a", { href: "/bikes", "data-link": !0, className: y === "/bikes" ? "active" : "", children: "All Motorcycles" }),
        /* @__PURE__ */ p.jsx("a", { href: "/compare", "data-link": !0, className: y === "/compare" ? "active" : "", children: "Compare Motorcycles" }),
        /* @__PURE__ */ p.jsx("a", { href: "/vehicle-want", "data-link": !0, className: y === "/vehicle-want" ? "active" : "", children: "Evaluate External Bike" })
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: "mega-col", children: [
        /* @__PURE__ */ p.jsx("span", { className: "mega-label", children: "Inspect & Own" }),
        /* @__PURE__ */ p.jsx("a", { href: "/inspections", "data-link": !0, className: y === "/inspections" ? "active" : "", children: "PPI / PDI Inspections" }),
        /* @__PURE__ */ p.jsx("a", { href: "/garage", "data-link": !0, className: y === "/garage" ? "active" : "", children: "My Bike Garage" }),
        /* @__PURE__ */ p.jsx("a", { href: "/parts", "data-link": !0, className: y === "/parts" ? "active" : "", children: "Motorcycle Parts Finder" }),
        /* @__PURE__ */ p.jsx("a", { href: "/reverse-auction", "data-link": !0, className: y === "/reverse-auction" ? "active" : "", children: "Reverse Auction Quotes" })
      ] }),
      /* @__PURE__ */ p.jsxs("div", { className: "mega-col", children: [
        /* @__PURE__ */ p.jsx("span", { className: "mega-label", children: "Account & Trust" }),
        /* @__PURE__ */ p.jsx("a", { href: "/messages", "data-link": !0, className: y === "/messages" ? "active" : "", children: "Messages & Masked Call" }),
        /* @__PURE__ */ p.jsx("a", { href: "/account", "data-link": !0, className: y === "/account" ? "active" : "", children: "Account & Verification" }),
        Gl().map(([j, R]) => /* @__PURE__ */ p.jsx("a", { href: j, "data-link": !0, className: y === j ? "active" : "", children: R }, j))
      ] }),
      /* @__PURE__ */ p.jsxs("a", { href: "/compare", "data-link": !0, className: "mega-feature", children: [
        /* @__PURE__ */ p.jsxs("div", { children: [
          /* @__PURE__ */ p.jsx("small", { children: "Motorcycle Lifecycle · ₹0 Local Mode" }),
          /* @__PURE__ */ p.jsx("strong", { children: "Discover → Compare → Inspect → Own → Maintain → Resell" }),
          /* @__PURE__ */ p.jsx("p", { children: "Compare motorcycles side-by-side across price, engine cc, odometer, 12-section PPI checklists, and verified seller trust badges." })
        ] }),
        /* @__PURE__ */ p.jsx("span", { className: "btn btn-primary btn-sm", style: { alignSelf: "flex-start" }, children: "Compare Motorcycles →" })
      ] })
    ] }) }),
    m && /* @__PURE__ */ p.jsxs("nav", { id: "mobile-nav", className: "mobile-nav", "aria-label": "Mobile navigation", children: [
      lu.map(({ href: j, label: R }) => {
        const S = cu(j, y, A);
        return /* @__PURE__ */ p.jsxs(
          "a",
          {
            href: j,
            "data-link": !0,
            className: S ? "active" : "",
            "aria-current": S ? "page" : void 0,
            children: [
              R,
              j === "/compare" && v.length > 0 ? ` (${v.length})` : ""
            ]
          },
          j
        );
      }),
      Gl().map(([j, R]) => /* @__PURE__ */ p.jsx(
        "a",
        {
          href: j,
          "data-link": !0,
          className: `mobile-nav-role${y === j ? " active" : ""}`,
          "aria-current": y === j ? "page" : void 0,
          children: R
        },
        j
      )),
      /* @__PURE__ */ p.jsxs(
        "a",
        {
          href: "/account",
          "data-link": !0,
          className: y === "/account" ? "active" : "",
          "aria-current": y === "/account" ? "page" : void 0,
          children: [
            "Account (",
            x,
            ")"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ p.jsx(
      "main",
      {
        id: "main-content",
        ref: i,
        className: `${A ? "is-home " : ""}container main-shell${k ? " has-role-bar" : ""}`,
        tabIndex: "-1",
        children: !g && /* @__PURE__ */ p.jsxs("div", { className: "state-box", style: { margin: "40px auto", maxWidth: 520 }, children: [
          /* @__PURE__ */ p.jsx("div", { className: "spinner", "aria-hidden": "true" }),
          /* @__PURE__ */ p.jsx("p", { children: "Loading platform workspace..." })
        ] })
      }
    ),
    /* @__PURE__ */ p.jsxs("footer", { className: "alpine-footer", children: [
      /* @__PURE__ */ p.jsx("div", { className: "footer-horizon", "aria-hidden": "true", children: /* @__PURE__ */ p.jsxs("svg", { viewBox: "0 0 1440 320", preserveAspectRatio: "none", children: [
        /* @__PURE__ */ p.jsx("defs", { children: /* @__PURE__ */ p.jsxs("radialGradient", { id: "footer-glow", cx: "50%", cy: "100%", r: "75%", children: [
          /* @__PURE__ */ p.jsx("stop", { offset: "0%", stopColor: "rgba(255, 90, 0, 0.14)" }),
          /* @__PURE__ */ p.jsx("stop", { offset: "60%", stopColor: "rgba(255, 90, 0, 0.04)" }),
          /* @__PURE__ */ p.jsx("stop", { offset: "100%", stopColor: "transparent" })
        ] }) }),
        /* @__PURE__ */ p.jsx("rect", { width: "1440", height: "320", fill: "url(#footer-glow)" })
      ] }) }),
      /* @__PURE__ */ p.jsxs("div", { className: "footer-80k", children: [
        /* @__PURE__ */ p.jsxs("div", { className: "f-brand", children: [
          /* @__PURE__ */ p.jsx("a", { href: "/", "data-link": !0, "aria-label": "AutoSphere Moto Home", children: /* @__PURE__ */ p.jsx(ou, {}) }),
          /* @__PURE__ */ p.jsx("p", { children: "Unified motorcycle marketplace, side-by-side comparison & ownership lifecycle platform. Discover → Compare → Inspect → Own → Maintain → Resell." })
        ] }),
        /* @__PURE__ */ p.jsxs("div", { className: "f-cols", children: [
          /* @__PURE__ */ p.jsxs("nav", { className: "f-col", "aria-label": "Motorcycles", children: [
            /* @__PURE__ */ p.jsx("span", { className: "f-title", children: "Motorcycles" }),
            /* @__PURE__ */ p.jsxs("ul", { children: [
              /* @__PURE__ */ p.jsx("li", { children: /* @__PURE__ */ p.jsx("a", { href: "/", "data-link": !0, children: "Showroom Hero" }) }),
              /* @__PURE__ */ p.jsx("li", { children: /* @__PURE__ */ p.jsx("a", { href: "/bikes", "data-link": !0, children: "All Motorcycles" }) }),
              /* @__PURE__ */ p.jsx("li", { children: /* @__PURE__ */ p.jsx("a", { href: "/compare", "data-link": !0, children: "Compare Motorcycles" }) }),
              /* @__PURE__ */ p.jsx("li", { children: /* @__PURE__ */ p.jsx("a", { href: "/vehicle-want", "data-link": !0, children: "Evaluate External Bike" }) })
            ] })
          ] }),
          /* @__PURE__ */ p.jsxs("nav", { className: "f-col", "aria-label": "Lifecycle Tools", children: [
            /* @__PURE__ */ p.jsx("span", { className: "f-title", children: "Lifecycle & Parts" }),
            /* @__PURE__ */ p.jsxs("ul", { children: [
              /* @__PURE__ */ p.jsx("li", { children: /* @__PURE__ */ p.jsx("a", { href: "/inspections", "data-link": !0, children: "PPI / PDI Reports" }) }),
              /* @__PURE__ */ p.jsx("li", { children: /* @__PURE__ */ p.jsx("a", { href: "/garage", "data-link": !0, children: "My Bike Garage" }) }),
              /* @__PURE__ */ p.jsx("li", { children: /* @__PURE__ */ p.jsx("a", { href: "/parts", "data-link": !0, children: "Motorcycle Parts Finder" }) }),
              /* @__PURE__ */ p.jsx("li", { children: /* @__PURE__ */ p.jsx("a", { href: "/reverse-auction", "data-link": !0, children: "Reverse Auction" }) })
            ] })
          ] }),
          /* @__PURE__ */ p.jsxs("nav", { className: "f-col", "aria-label": "Platform", children: [
            /* @__PURE__ */ p.jsx("span", { className: "f-title", children: "Account & Trust" }),
            /* @__PURE__ */ p.jsxs("ul", { children: [
              /* @__PURE__ */ p.jsx("li", { children: /* @__PURE__ */ p.jsx("a", { href: "/messages", "data-link": !0, children: "Messages & Masked Call" }) }),
              /* @__PURE__ */ p.jsx("li", { children: /* @__PURE__ */ p.jsx("a", { href: "/account", "data-link": !0, children: "Account & Demo Sign-In" }) }),
              /* @__PURE__ */ p.jsx("li", { children: /* @__PURE__ */ p.jsx("a", { href: "/docs", target: "_blank", rel: "noreferrer", children: "OpenAPI Docs" }) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ p.jsxs("div", { className: "f-bottom", children: [
          /* @__PURE__ */ p.jsxs("span", { children: [
            q,
            " · ₹0 Academic Prototype — Simulated payments, masked calls & demo motorcycle inventory only."
          ] }),
          /* @__PURE__ */ p.jsxs("span", { className: "f-legal", children: [
            /* @__PURE__ */ p.jsx("span", { children: "Indicative valuations are not certified appraisals" }),
            /* @__PURE__ */ p.jsx("span", { children: "Untested PPI items never imply passed" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ p.jsx("div", { id: "toast-region", className: "toast-region", "aria-live": "polite", "aria-atomic": "true" }),
    /* @__PURE__ */ p.jsx(
      "div",
      {
        id: "modal-root",
        className: "modal-backdrop hidden",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "modal-title",
        onClick: (j) => {
          j.target === j.currentTarget && at();
        },
        children: /* @__PURE__ */ p.jsxs("div", { className: "modal-panel", children: [
          /* @__PURE__ */ p.jsxs("div", { className: "modal-header", children: [
            /* @__PURE__ */ p.jsx("h2", { id: "modal-title", className: "h3", children: "Dialog" }),
            /* @__PURE__ */ p.jsx("button", { id: "modal-close-btn", type: "button", className: "btn btn-ghost btn-sm", "aria-label": "Close dialog", onClick: at, children: "Close" })
          ] }),
          /* @__PURE__ */ p.jsx("div", { id: "modal-body", className: "modal-body" })
        ] })
      }
    )
  ] });
}
uu.createRoot(document.getElementById("root")).render(/* @__PURE__ */ p.jsx(cv, {}));
