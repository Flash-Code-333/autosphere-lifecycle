function Jc(p) {
  return p && p.__esModule && Object.prototype.hasOwnProperty.call(p, "default") ? p.default : p;
}
var Fl = { exports: {} }, te = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var jd;
function ep() {
  if (jd) return te;
  jd = 1;
  var p = Symbol.for("react.element"), b = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), x = Symbol.for("react.strict_mode"), u = Symbol.for("react.profiler"), f = Symbol.for("react.provider"), c = Symbol.for("react.context"), g = Symbol.for("react.forward_ref"), h = Symbol.for("react.suspense"), _ = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), C = Symbol.iterator;
  function k(w) {
    return w === null || typeof w != "object" ? null : (w = C && w[C] || w["@@iterator"], typeof w == "function" ? w : null);
  }
  var M = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, V = Object.assign, G = {};
  function O(w, N, ee) {
    this.props = w, this.context = N, this.refs = G, this.updater = ee || M;
  }
  O.prototype.isReactComponent = {}, O.prototype.setState = function(w, N) {
    if (typeof w != "object" && typeof w != "function" && w != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, w, N, "setState");
  }, O.prototype.forceUpdate = function(w) {
    this.updater.enqueueForceUpdate(this, w, "forceUpdate");
  };
  function ce() {
  }
  ce.prototype = O.prototype;
  function W(w, N, ee) {
    this.props = w, this.context = N, this.refs = G, this.updater = ee || M;
  }
  var ae = W.prototype = new ce();
  ae.constructor = W, V(ae, O.prototype), ae.isPureReactComponent = !0;
  var pe = Array.isArray, re = Object.prototype.hasOwnProperty, Le = { current: null }, We = { key: !0, ref: !0, __self: !0, __source: !0 };
  function st(w, N, ee) {
    var ne, le = {}, se = null, fe = null;
    if (N != null) for (ne in N.ref !== void 0 && (fe = N.ref), N.key !== void 0 && (se = "" + N.key), N) re.call(N, ne) && !We.hasOwnProperty(ne) && (le[ne] = N[ne]);
    var de = arguments.length - 2;
    if (de === 1) le.children = ee;
    else if (1 < de) {
      for (var he = Array(de), tt = 0; tt < de; tt++) he[tt] = arguments[tt + 2];
      le.children = he;
    }
    if (w && w.defaultProps) for (ne in de = w.defaultProps, de) le[ne] === void 0 && (le[ne] = de[ne]);
    return { $$typeof: p, type: w, key: se, ref: fe, props: le, _owner: Le.current };
  }
  function zt(w, N) {
    return { $$typeof: p, type: w.type, key: N, ref: w.ref, props: w.props, _owner: w._owner };
  }
  function Tt(w) {
    return typeof w == "object" && w !== null && w.$$typeof === p;
  }
  function sn(w) {
    var N = { "=": "=0", ":": "=2" };
    return "$" + w.replace(/[=:]/g, function(ee) {
      return N[ee];
    });
  }
  var St = /\/+/g;
  function et(w, N) {
    return typeof w == "object" && w !== null && w.key != null ? sn("" + w.key) : N.toString(36);
  }
  function vt(w, N, ee, ne, le) {
    var se = typeof w;
    (se === "undefined" || se === "boolean") && (w = null);
    var fe = !1;
    if (w === null) fe = !0;
    else switch (se) {
      case "string":
      case "number":
        fe = !0;
        break;
      case "object":
        switch (w.$$typeof) {
          case p:
          case b:
            fe = !0;
        }
    }
    if (fe) return fe = w, le = le(fe), w = ne === "" ? "." + et(fe, 0) : ne, pe(le) ? (ee = "", w != null && (ee = w.replace(St, "$&/") + "/"), vt(le, N, ee, "", function(tt) {
      return tt;
    })) : le != null && (Tt(le) && (le = zt(le, ee + (!le.key || fe && fe.key === le.key ? "" : ("" + le.key).replace(St, "$&/") + "/") + w)), N.push(le)), 1;
    if (fe = 0, ne = ne === "" ? "." : ne + ":", pe(w)) for (var de = 0; de < w.length; de++) {
      se = w[de];
      var he = ne + et(se, de);
      fe += vt(se, N, ee, he, le);
    }
    else if (he = k(w), typeof he == "function") for (w = he.call(w), de = 0; !(se = w.next()).done; ) se = se.value, he = ne + et(se, de++), fe += vt(se, N, ee, he, le);
    else if (se === "object") throw N = String(w), Error("Objects are not valid as a React child (found: " + (N === "[object Object]" ? "object with keys {" + Object.keys(w).join(", ") + "}" : N) + "). If you meant to render a collection of children, use an array instead.");
    return fe;
  }
  function Et(w, N, ee) {
    if (w == null) return w;
    var ne = [], le = 0;
    return vt(w, ne, "", "", function(se) {
      return N.call(ee, se, le++);
    }), ne;
  }
  function Qe(w) {
    if (w._status === -1) {
      var N = w._result;
      N = N(), N.then(function(ee) {
        (w._status === 0 || w._status === -1) && (w._status = 1, w._result = ee);
      }, function(ee) {
        (w._status === 0 || w._status === -1) && (w._status = 2, w._result = ee);
      }), w._status === -1 && (w._status = 0, w._result = N);
    }
    if (w._status === 1) return w._result.default;
    throw w._result;
  }
  var we = { current: null }, q = { transition: null }, X = { ReactCurrentDispatcher: we, ReactCurrentBatchConfig: q, ReactCurrentOwner: Le };
  function F() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return te.Children = { map: Et, forEach: function(w, N, ee) {
    Et(w, function() {
      N.apply(this, arguments);
    }, ee);
  }, count: function(w) {
    var N = 0;
    return Et(w, function() {
      N++;
    }), N;
  }, toArray: function(w) {
    return Et(w, function(N) {
      return N;
    }) || [];
  }, only: function(w) {
    if (!Tt(w)) throw Error("React.Children.only expected to receive a single React element child.");
    return w;
  } }, te.Component = O, te.Fragment = s, te.Profiler = u, te.PureComponent = W, te.StrictMode = x, te.Suspense = h, te.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = X, te.act = F, te.cloneElement = function(w, N, ee) {
    if (w == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + w + ".");
    var ne = V({}, w.props), le = w.key, se = w.ref, fe = w._owner;
    if (N != null) {
      if (N.ref !== void 0 && (se = N.ref, fe = Le.current), N.key !== void 0 && (le = "" + N.key), w.type && w.type.defaultProps) var de = w.type.defaultProps;
      for (he in N) re.call(N, he) && !We.hasOwnProperty(he) && (ne[he] = N[he] === void 0 && de !== void 0 ? de[he] : N[he]);
    }
    var he = arguments.length - 2;
    if (he === 1) ne.children = ee;
    else if (1 < he) {
      de = Array(he);
      for (var tt = 0; tt < he; tt++) de[tt] = arguments[tt + 2];
      ne.children = de;
    }
    return { $$typeof: p, type: w.type, key: le, ref: se, props: ne, _owner: fe };
  }, te.createContext = function(w) {
    return w = { $$typeof: c, _currentValue: w, _currentValue2: w, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, w.Provider = { $$typeof: f, _context: w }, w.Consumer = w;
  }, te.createElement = st, te.createFactory = function(w) {
    var N = st.bind(null, w);
    return N.type = w, N;
  }, te.createRef = function() {
    return { current: null };
  }, te.forwardRef = function(w) {
    return { $$typeof: g, render: w };
  }, te.isValidElement = Tt, te.lazy = function(w) {
    return { $$typeof: v, _payload: { _status: -1, _result: w }, _init: Qe };
  }, te.memo = function(w, N) {
    return { $$typeof: _, type: w, compare: N === void 0 ? null : N };
  }, te.startTransition = function(w) {
    var N = q.transition;
    q.transition = {};
    try {
      w();
    } finally {
      q.transition = N;
    }
  }, te.unstable_act = F, te.useCallback = function(w, N) {
    return we.current.useCallback(w, N);
  }, te.useContext = function(w) {
    return we.current.useContext(w);
  }, te.useDebugValue = function() {
  }, te.useDeferredValue = function(w) {
    return we.current.useDeferredValue(w);
  }, te.useEffect = function(w, N) {
    return we.current.useEffect(w, N);
  }, te.useId = function() {
    return we.current.useId();
  }, te.useImperativeHandle = function(w, N, ee) {
    return we.current.useImperativeHandle(w, N, ee);
  }, te.useInsertionEffect = function(w, N) {
    return we.current.useInsertionEffect(w, N);
  }, te.useLayoutEffect = function(w, N) {
    return we.current.useLayoutEffect(w, N);
  }, te.useMemo = function(w, N) {
    return we.current.useMemo(w, N);
  }, te.useReducer = function(w, N, ee) {
    return we.current.useReducer(w, N, ee);
  }, te.useRef = function(w) {
    return we.current.useRef(w);
  }, te.useState = function(w) {
    return we.current.useState(w);
  }, te.useSyncExternalStore = function(w, N, ee) {
    return we.current.useSyncExternalStore(w, N, ee);
  }, te.useTransition = function() {
    return we.current.useTransition();
  }, te.version = "18.3.1", te;
}
var Hd;
function Zd() {
  return Hd || (Hd = 1, Fl.exports = ep()), Fl.exports;
}
var Pe = Zd();
const S = /* @__PURE__ */ Jc(Pe);
var Vi = {}, jl = { exports: {} }, Je = {}, Hl = { exports: {} }, Ul = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ud;
function tp() {
  return Ud || (Ud = 1, (function(p) {
    function b(q, X) {
      var F = q.length;
      q.push(X);
      e: for (; 0 < F; ) {
        var w = F - 1 >>> 1, N = q[w];
        if (0 < u(N, X)) q[w] = X, q[F] = N, F = w;
        else break e;
      }
    }
    function s(q) {
      return q.length === 0 ? null : q[0];
    }
    function x(q) {
      if (q.length === 0) return null;
      var X = q[0], F = q.pop();
      if (F !== X) {
        q[0] = F;
        e: for (var w = 0, N = q.length, ee = N >>> 1; w < ee; ) {
          var ne = 2 * (w + 1) - 1, le = q[ne], se = ne + 1, fe = q[se];
          if (0 > u(le, F)) se < N && 0 > u(fe, le) ? (q[w] = fe, q[se] = F, w = se) : (q[w] = le, q[ne] = F, w = ne);
          else if (se < N && 0 > u(fe, F)) q[w] = fe, q[se] = F, w = se;
          else break e;
        }
      }
      return X;
    }
    function u(q, X) {
      var F = q.sortIndex - X.sortIndex;
      return F !== 0 ? F : q.id - X.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      p.unstable_now = function() {
        return f.now();
      };
    } else {
      var c = Date, g = c.now();
      p.unstable_now = function() {
        return c.now() - g;
      };
    }
    var h = [], _ = [], v = 1, C = null, k = 3, M = !1, V = !1, G = !1, O = typeof setTimeout == "function" ? setTimeout : null, ce = typeof clearTimeout == "function" ? clearTimeout : null, W = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function ae(q) {
      for (var X = s(_); X !== null; ) {
        if (X.callback === null) x(_);
        else if (X.startTime <= q) x(_), X.sortIndex = X.expirationTime, b(h, X);
        else break;
        X = s(_);
      }
    }
    function pe(q) {
      if (G = !1, ae(q), !V) if (s(h) !== null) V = !0, Qe(re);
      else {
        var X = s(_);
        X !== null && we(pe, X.startTime - q);
      }
    }
    function re(q, X) {
      V = !1, G && (G = !1, ce(st), st = -1), M = !0;
      var F = k;
      try {
        for (ae(X), C = s(h); C !== null && (!(C.expirationTime > X) || q && !sn()); ) {
          var w = C.callback;
          if (typeof w == "function") {
            C.callback = null, k = C.priorityLevel;
            var N = w(C.expirationTime <= X);
            X = p.unstable_now(), typeof N == "function" ? C.callback = N : C === s(h) && x(h), ae(X);
          } else x(h);
          C = s(h);
        }
        if (C !== null) var ee = !0;
        else {
          var ne = s(_);
          ne !== null && we(pe, ne.startTime - X), ee = !1;
        }
        return ee;
      } finally {
        C = null, k = F, M = !1;
      }
    }
    var Le = !1, We = null, st = -1, zt = 5, Tt = -1;
    function sn() {
      return !(p.unstable_now() - Tt < zt);
    }
    function St() {
      if (We !== null) {
        var q = p.unstable_now();
        Tt = q;
        var X = !0;
        try {
          X = We(!0, q);
        } finally {
          X ? et() : (Le = !1, We = null);
        }
      } else Le = !1;
    }
    var et;
    if (typeof W == "function") et = function() {
      W(St);
    };
    else if (typeof MessageChannel < "u") {
      var vt = new MessageChannel(), Et = vt.port2;
      vt.port1.onmessage = St, et = function() {
        Et.postMessage(null);
      };
    } else et = function() {
      O(St, 0);
    };
    function Qe(q) {
      We = q, Le || (Le = !0, et());
    }
    function we(q, X) {
      st = O(function() {
        q(p.unstable_now());
      }, X);
    }
    p.unstable_IdlePriority = 5, p.unstable_ImmediatePriority = 1, p.unstable_LowPriority = 4, p.unstable_NormalPriority = 3, p.unstable_Profiling = null, p.unstable_UserBlockingPriority = 2, p.unstable_cancelCallback = function(q) {
      q.callback = null;
    }, p.unstable_continueExecution = function() {
      V || M || (V = !0, Qe(re));
    }, p.unstable_forceFrameRate = function(q) {
      0 > q || 125 < q ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : zt = 0 < q ? Math.floor(1e3 / q) : 5;
    }, p.unstable_getCurrentPriorityLevel = function() {
      return k;
    }, p.unstable_getFirstCallbackNode = function() {
      return s(h);
    }, p.unstable_next = function(q) {
      switch (k) {
        case 1:
        case 2:
        case 3:
          var X = 3;
          break;
        default:
          X = k;
      }
      var F = k;
      k = X;
      try {
        return q();
      } finally {
        k = F;
      }
    }, p.unstable_pauseExecution = function() {
    }, p.unstable_requestPaint = function() {
    }, p.unstable_runWithPriority = function(q, X) {
      switch (q) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          q = 3;
      }
      var F = k;
      k = q;
      try {
        return X();
      } finally {
        k = F;
      }
    }, p.unstable_scheduleCallback = function(q, X, F) {
      var w = p.unstable_now();
      switch (typeof F == "object" && F !== null ? (F = F.delay, F = typeof F == "number" && 0 < F ? w + F : w) : F = w, q) {
        case 1:
          var N = -1;
          break;
        case 2:
          N = 250;
          break;
        case 5:
          N = 1073741823;
          break;
        case 4:
          N = 1e4;
          break;
        default:
          N = 5e3;
      }
      return N = F + N, q = { id: v++, callback: X, priorityLevel: q, startTime: F, expirationTime: N, sortIndex: -1 }, F > w ? (q.sortIndex = F, b(_, q), s(h) === null && q === s(_) && (G ? (ce(st), st = -1) : G = !0, we(pe, F - w))) : (q.sortIndex = N, b(h, q), V || M || (V = !0, Qe(re))), q;
    }, p.unstable_shouldYield = sn, p.unstable_wrapCallback = function(q) {
      var X = k;
      return function() {
        var F = k;
        k = X;
        try {
          return q.apply(this, arguments);
        } finally {
          k = F;
        }
      };
    };
  })(Ul)), Ul;
}
var Vd;
function np() {
  return Vd || (Vd = 1, Hl.exports = tp()), Hl.exports;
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
var Wd;
function rp() {
  if (Wd) return Je;
  Wd = 1;
  var p = Zd(), b = np();
  function s(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var x = /* @__PURE__ */ new Set(), u = {};
  function f(e, t) {
    c(e, t), c(e + "Capture", t);
  }
  function c(e, t) {
    for (u[e] = t, e = 0; e < t.length; e++) x.add(t[e]);
  }
  var g = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), h = Object.prototype.hasOwnProperty, _ = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, C = {};
  function k(e) {
    return h.call(C, e) ? !0 : h.call(v, e) ? !1 : _.test(e) ? C[e] = !0 : (v[e] = !0, !1);
  }
  function M(e, t, n, r) {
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
  function V(e, t, n, r) {
    if (t === null || typeof t > "u" || M(e, t, n, r)) return !0;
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
  function G(e, t, n, r, i, a, l) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = a, this.removeEmptyString = l;
  }
  var O = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    O[e] = new G(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    O[t] = new G(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    O[e] = new G(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    O[e] = new G(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    O[e] = new G(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    O[e] = new G(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    O[e] = new G(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    O[e] = new G(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    O[e] = new G(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var ce = /[\-:]([a-z])/g;
  function W(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      ce,
      W
    );
    O[t] = new G(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(ce, W);
    O[t] = new G(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(ce, W);
    O[t] = new G(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    O[e] = new G(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), O.xlinkHref = new G("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    O[e] = new G(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function ae(e, t, n, r) {
    var i = O.hasOwnProperty(t) ? O[t] : null;
    (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (V(t, n, i, r) && (n = null), r || i === null ? k(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var pe = p.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, re = Symbol.for("react.element"), Le = Symbol.for("react.portal"), We = Symbol.for("react.fragment"), st = Symbol.for("react.strict_mode"), zt = Symbol.for("react.profiler"), Tt = Symbol.for("react.provider"), sn = Symbol.for("react.context"), St = Symbol.for("react.forward_ref"), et = Symbol.for("react.suspense"), vt = Symbol.for("react.suspense_list"), Et = Symbol.for("react.memo"), Qe = Symbol.for("react.lazy"), we = Symbol.for("react.offscreen"), q = Symbol.iterator;
  function X(e) {
    return e === null || typeof e != "object" ? null : (e = q && e[q] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var F = Object.assign, w;
  function N(e) {
    if (w === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      w = t && t[1] || "";
    }
    return `
` + w + e;
  }
  var ee = !1;
  function ne(e, t) {
    if (!e || ee) return "";
    ee = !0;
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
        } catch (P) {
          var r = P;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (P) {
          r = P;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (P) {
          r = P;
        }
        e();
      }
    } catch (P) {
      if (P && r && typeof P.stack == "string") {
        for (var i = P.stack.split(`
`), a = r.stack.split(`
`), l = i.length - 1, d = a.length - 1; 1 <= l && 0 <= d && i[l] !== a[d]; ) d--;
        for (; 1 <= l && 0 <= d; l--, d--) if (i[l] !== a[d]) {
          if (l !== 1 || d !== 1)
            do
              if (l--, d--, 0 > d || i[l] !== a[d]) {
                var m = `
` + i[l].replace(" at new ", " at ");
                return e.displayName && m.includes("<anonymous>") && (m = m.replace("<anonymous>", e.displayName)), m;
              }
            while (1 <= l && 0 <= d);
          break;
        }
      }
    } finally {
      ee = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? N(e) : "";
  }
  function le(e) {
    switch (e.tag) {
      case 5:
        return N(e.type);
      case 16:
        return N("Lazy");
      case 13:
        return N("Suspense");
      case 19:
        return N("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = ne(e.type, !1), e;
      case 11:
        return e = ne(e.type.render, !1), e;
      case 1:
        return e = ne(e.type, !0), e;
      default:
        return "";
    }
  }
  function se(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case We:
        return "Fragment";
      case Le:
        return "Portal";
      case zt:
        return "Profiler";
      case st:
        return "StrictMode";
      case et:
        return "Suspense";
      case vt:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case sn:
        return (e.displayName || "Context") + ".Consumer";
      case Tt:
        return (e._context.displayName || "Context") + ".Provider";
      case St:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Et:
        return t = e.displayName || null, t !== null ? t : se(e.type) || "Memo";
      case Qe:
        t = e._payload, e = e._init;
        try {
          return se(e(t));
        } catch {
        }
    }
    return null;
  }
  function fe(e) {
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
        return se(t);
      case 8:
        return t === st ? "StrictMode" : "Mode";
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
  function de(e) {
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
  function he(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function tt(e) {
    var t = he(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var i = n.get, a = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return i.call(this);
      }, set: function(l) {
        r = "" + l, a.call(this, l);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(l) {
        r = "" + l;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function Ar(e) {
    e._valueTracker || (e._valueTracker = tt(e));
  }
  function Ql(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = he(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function Dr(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Gi(e, t) {
    var n = t.checked;
    return F({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Gl(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = de(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Yl(e, t) {
    t = t.checked, t != null && ae(e, "checked", t, !1);
  }
  function Yi(e, t) {
    Yl(e, t);
    var n = de(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Ki(e, t.type, n) : t.hasOwnProperty("defaultValue") && Ki(e, t.type, de(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Kl(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Ki(e, t, n) {
    (t !== "number" || Dr(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Kn = Array.isArray;
  function Sn(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
      for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + de(n), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === n) {
          e[i].selected = !0, r && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Xi(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(s(91));
    return F({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Xl(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(s(92));
        if (Kn(n)) {
          if (1 < n.length) throw Error(s(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: de(n) };
  }
  function Zl(e, t) {
    var n = de(t.value), r = de(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Jl(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function es(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Zi(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? es(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Or, ts = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, i);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (Or = Or || document.createElement("div"), Or.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Or.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Xn(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Zn = {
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
  }, ru = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Zn).forEach(function(e) {
    ru.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Zn[t] = Zn[e];
    });
  });
  function ns(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Zn.hasOwnProperty(e) && Zn[e] ? ("" + t).trim() : t + "px";
  }
  function rs(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, i = ns(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
    }
  }
  var iu = F({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Ji(e, t) {
    if (t) {
      if (iu[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(s(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(s(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(s(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(s(62));
    }
  }
  function ea(e, t) {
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
  var ta = null;
  function na(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ra = null, En = null, $n = null;
  function is(e) {
    if (e = kr(e)) {
      if (typeof ra != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = li(t), ra(e.stateNode, e.type, t));
    }
  }
  function as(e) {
    En ? $n ? $n.push(e) : $n = [e] : En = e;
  }
  function ls() {
    if (En) {
      var e = En, t = $n;
      if ($n = En = null, is(e), t) for (e = 0; e < t.length; e++) is(t[e]);
    }
  }
  function ss(e, t) {
    return e(t);
  }
  function os() {
  }
  var ia = !1;
  function ds(e, t, n) {
    if (ia) return e(t, n);
    ia = !0;
    try {
      return ss(e, t, n);
    } finally {
      ia = !1, (En !== null || $n !== null) && (os(), ls());
    }
  }
  function Jn(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = li(n);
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
    if (n && typeof n != "function") throw Error(s(231, t, typeof n));
    return n;
  }
  var aa = !1;
  if (g) try {
    var er = {};
    Object.defineProperty(er, "passive", { get: function() {
      aa = !0;
    } }), window.addEventListener("test", er, er), window.removeEventListener("test", er, er);
  } catch {
    aa = !1;
  }
  function au(e, t, n, r, i, a, l, d, m) {
    var P = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, P);
    } catch (T) {
      this.onError(T);
    }
  }
  var tr = !1, qr = null, Br = !1, la = null, lu = { onError: function(e) {
    tr = !0, qr = e;
  } };
  function su(e, t, n, r, i, a, l, d, m) {
    tr = !1, qr = null, au.apply(lu, arguments);
  }
  function ou(e, t, n, r, i, a, l, d, m) {
    if (su.apply(this, arguments), tr) {
      if (tr) {
        var P = qr;
        tr = !1, qr = null;
      } else throw Error(s(198));
      Br || (Br = !0, la = P);
    }
  }
  function on(e) {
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
  function us(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function cs(e) {
    if (on(e) !== e) throw Error(s(188));
  }
  function du(e) {
    var t = e.alternate;
    if (!t) {
      if (t = on(e), t === null) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var i = n.return;
      if (i === null) break;
      var a = i.alternate;
      if (a === null) {
        if (r = i.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (i.child === a.child) {
        for (a = i.child; a; ) {
          if (a === n) return cs(i), e;
          if (a === r) return cs(i), t;
          a = a.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== r.return) n = i, r = a;
      else {
        for (var l = !1, d = i.child; d; ) {
          if (d === n) {
            l = !0, n = i, r = a;
            break;
          }
          if (d === r) {
            l = !0, r = i, n = a;
            break;
          }
          d = d.sibling;
        }
        if (!l) {
          for (d = a.child; d; ) {
            if (d === n) {
              l = !0, n = a, r = i;
              break;
            }
            if (d === r) {
              l = !0, r = a, n = i;
              break;
            }
            d = d.sibling;
          }
          if (!l) throw Error(s(189));
        }
      }
      if (n.alternate !== r) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
    return n.stateNode.current === n ? e : t;
  }
  function ps(e) {
    return e = du(e), e !== null ? fs(e) : null;
  }
  function fs(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = fs(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var ms = b.unstable_scheduleCallback, vs = b.unstable_cancelCallback, uu = b.unstable_shouldYield, cu = b.unstable_requestPaint, $e = b.unstable_now, pu = b.unstable_getCurrentPriorityLevel, sa = b.unstable_ImmediatePriority, gs = b.unstable_UserBlockingPriority, zr = b.unstable_NormalPriority, fu = b.unstable_LowPriority, hs = b.unstable_IdlePriority, Fr = null, $t = null;
  function mu(e) {
    if ($t && typeof $t.onCommitFiberRoot == "function") try {
      $t.onCommitFiberRoot(Fr, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var gt = Math.clz32 ? Math.clz32 : hu, vu = Math.log, gu = Math.LN2;
  function hu(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (vu(e) / gu | 0) | 0;
  }
  var jr = 64, Hr = 4194304;
  function nr(e) {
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
  function Ur(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, i = e.suspendedLanes, a = e.pingedLanes, l = n & 268435455;
    if (l !== 0) {
      var d = l & ~i;
      d !== 0 ? r = nr(d) : (a &= l, a !== 0 && (r = nr(a)));
    } else l = n & ~i, l !== 0 ? r = nr(l) : a !== 0 && (r = nr(a));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & i) === 0 && (i = r & -r, a = t & -t, i >= a || i === 16 && (a & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - gt(t), i = 1 << n, r |= e[n], t &= ~i;
    return r;
  }
  function yu(e, t) {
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
  function bu(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes; 0 < a; ) {
      var l = 31 - gt(a), d = 1 << l, m = i[l];
      m === -1 ? ((d & n) === 0 || (d & r) !== 0) && (i[l] = yu(d, t)) : m <= t && (e.expiredLanes |= d), a &= ~d;
    }
  }
  function oa(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function ys() {
    var e = jr;
    return jr <<= 1, (jr & 4194240) === 0 && (jr = 64), e;
  }
  function da(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function rr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - gt(t), e[t] = n;
  }
  function ku(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var i = 31 - gt(n), a = 1 << i;
      t[i] = 0, r[i] = -1, e[i] = -1, n &= ~a;
    }
  }
  function ua(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - gt(n), i = 1 << r;
      i & t | e[r] & t && (e[r] |= t), n &= ~i;
    }
  }
  var ue = 0;
  function bs(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var ks, ca, _s, ws, Ss, pa = !1, Vr = [], Ft = null, jt = null, Ht = null, ir = /* @__PURE__ */ new Map(), ar = /* @__PURE__ */ new Map(), Ut = [], _u = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Es(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ft = null;
        break;
      case "dragenter":
      case "dragleave":
        jt = null;
        break;
      case "mouseover":
      case "mouseout":
        Ht = null;
        break;
      case "pointerover":
      case "pointerout":
        ir.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ar.delete(t.pointerId);
    }
  }
  function lr(e, t, n, r, i, a) {
    return e === null || e.nativeEvent !== a ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: a, targetContainers: [i] }, t !== null && (t = kr(t), t !== null && ca(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function wu(e, t, n, r, i) {
    switch (t) {
      case "focusin":
        return Ft = lr(Ft, e, t, n, r, i), !0;
      case "dragenter":
        return jt = lr(jt, e, t, n, r, i), !0;
      case "mouseover":
        return Ht = lr(Ht, e, t, n, r, i), !0;
      case "pointerover":
        var a = i.pointerId;
        return ir.set(a, lr(ir.get(a) || null, e, t, n, r, i)), !0;
      case "gotpointercapture":
        return a = i.pointerId, ar.set(a, lr(ar.get(a) || null, e, t, n, r, i)), !0;
    }
    return !1;
  }
  function $s(e) {
    var t = dn(e.target);
    if (t !== null) {
      var n = on(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = us(n), t !== null) {
            e.blockedOn = t, Ss(e.priority, function() {
              _s(n);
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
  function Wr(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = ma(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        ta = r, n.target.dispatchEvent(r), ta = null;
      } else return t = kr(n), t !== null && ca(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function xs(e, t, n) {
    Wr(e) && n.delete(t);
  }
  function Su() {
    pa = !1, Ft !== null && Wr(Ft) && (Ft = null), jt !== null && Wr(jt) && (jt = null), Ht !== null && Wr(Ht) && (Ht = null), ir.forEach(xs), ar.forEach(xs);
  }
  function sr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, pa || (pa = !0, b.unstable_scheduleCallback(b.unstable_NormalPriority, Su)));
  }
  function or(e) {
    function t(i) {
      return sr(i, e);
    }
    if (0 < Vr.length) {
      sr(Vr[0], e);
      for (var n = 1; n < Vr.length; n++) {
        var r = Vr[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Ft !== null && sr(Ft, e), jt !== null && sr(jt, e), Ht !== null && sr(Ht, e), ir.forEach(t), ar.forEach(t), n = 0; n < Ut.length; n++) r = Ut[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Ut.length && (n = Ut[0], n.blockedOn === null); ) $s(n), n.blockedOn === null && Ut.shift();
  }
  var xn = pe.ReactCurrentBatchConfig, Qr = !0;
  function Eu(e, t, n, r) {
    var i = ue, a = xn.transition;
    xn.transition = null;
    try {
      ue = 1, fa(e, t, n, r);
    } finally {
      ue = i, xn.transition = a;
    }
  }
  function $u(e, t, n, r) {
    var i = ue, a = xn.transition;
    xn.transition = null;
    try {
      ue = 4, fa(e, t, n, r);
    } finally {
      ue = i, xn.transition = a;
    }
  }
  function fa(e, t, n, r) {
    if (Qr) {
      var i = ma(e, t, n, r);
      if (i === null) Ta(e, t, r, Gr, n), Es(e, r);
      else if (wu(i, e, t, n, r)) r.stopPropagation();
      else if (Es(e, r), t & 4 && -1 < _u.indexOf(e)) {
        for (; i !== null; ) {
          var a = kr(i);
          if (a !== null && ks(a), a = ma(e, t, n, r), a === null && Ta(e, t, r, Gr, n), a === i) break;
          i = a;
        }
        i !== null && r.stopPropagation();
      } else Ta(e, t, r, null, n);
    }
  }
  var Gr = null;
  function ma(e, t, n, r) {
    if (Gr = null, e = na(r), e = dn(e), e !== null) if (t = on(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = us(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Gr = e, null;
  }
  function Ps(e) {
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
        switch (pu()) {
          case sa:
            return 1;
          case gs:
            return 4;
          case zr:
          case fu:
            return 16;
          case hs:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Vt = null, va = null, Yr = null;
  function Cs() {
    if (Yr) return Yr;
    var e, t = va, n = t.length, r, i = "value" in Vt ? Vt.value : Vt.textContent, a = i.length;
    for (e = 0; e < n && t[e] === i[e]; e++) ;
    var l = n - e;
    for (r = 1; r <= l && t[n - r] === i[a - r]; r++) ;
    return Yr = i.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Kr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Xr() {
    return !0;
  }
  function Ls() {
    return !1;
  }
  function nt(e) {
    function t(n, r, i, a, l) {
      this._reactName = n, this._targetInst = i, this.type = r, this.nativeEvent = a, this.target = l, this.currentTarget = null;
      for (var d in e) e.hasOwnProperty(d) && (n = e[d], this[d] = n ? n(a) : a[d]);
      return this.isDefaultPrevented = (a.defaultPrevented != null ? a.defaultPrevented : a.returnValue === !1) ? Xr : Ls, this.isPropagationStopped = Ls, this;
    }
    return F(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Xr);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Xr);
    }, persist: function() {
    }, isPersistent: Xr }), t;
  }
  var Pn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, ga = nt(Pn), dr = F({}, Pn, { view: 0, detail: 0 }), xu = nt(dr), ha, ya, ur, Zr = F({}, dr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ka, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== ur && (ur && e.type === "mousemove" ? (ha = e.screenX - ur.screenX, ya = e.screenY - ur.screenY) : ya = ha = 0, ur = e), ha);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : ya;
  } }), Ns = nt(Zr), Pu = F({}, Zr, { dataTransfer: 0 }), Cu = nt(Pu), Lu = F({}, dr, { relatedTarget: 0 }), ba = nt(Lu), Nu = F({}, Pn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Tu = nt(Nu), Mu = F({}, Pn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Ru = nt(Mu), Iu = F({}, Pn, { data: 0 }), Ts = nt(Iu), Au = {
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
  }, Du = {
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
  }, Ou = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function qu(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Ou[e]) ? !!t[e] : !1;
  }
  function ka() {
    return qu;
  }
  var Bu = F({}, dr, { key: function(e) {
    if (e.key) {
      var t = Au[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Kr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Du[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ka, charCode: function(e) {
    return e.type === "keypress" ? Kr(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Kr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), zu = nt(Bu), Fu = F({}, Zr, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ms = nt(Fu), ju = F({}, dr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ka }), Hu = nt(ju), Uu = F({}, Pn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Vu = nt(Uu), Wu = F({}, Zr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Qu = nt(Wu), Gu = [9, 13, 27, 32], _a = g && "CompositionEvent" in window, cr = null;
  g && "documentMode" in document && (cr = document.documentMode);
  var Yu = g && "TextEvent" in window && !cr, Rs = g && (!_a || cr && 8 < cr && 11 >= cr), Is = " ", As = !1;
  function Ds(e, t) {
    switch (e) {
      case "keyup":
        return Gu.indexOf(t.keyCode) !== -1;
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
  function Os(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Cn = !1;
  function Ku(e, t) {
    switch (e) {
      case "compositionend":
        return Os(t);
      case "keypress":
        return t.which !== 32 ? null : (As = !0, Is);
      case "textInput":
        return e = t.data, e === Is && As ? null : e;
      default:
        return null;
    }
  }
  function Xu(e, t) {
    if (Cn) return e === "compositionend" || !_a && Ds(e, t) ? (e = Cs(), Yr = va = Vt = null, Cn = !1, e) : null;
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
        return Rs && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Zu = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function qs(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Zu[e.type] : t === "textarea";
  }
  function Bs(e, t, n, r) {
    as(r), t = ri(t, "onChange"), 0 < t.length && (n = new ga("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var pr = null, fr = null;
  function Ju(e) {
    ro(e, 0);
  }
  function Jr(e) {
    var t = Rn(e);
    if (Ql(t)) return e;
  }
  function ec(e, t) {
    if (e === "change") return t;
  }
  var zs = !1;
  if (g) {
    var wa;
    if (g) {
      var Sa = "oninput" in document;
      if (!Sa) {
        var Fs = document.createElement("div");
        Fs.setAttribute("oninput", "return;"), Sa = typeof Fs.oninput == "function";
      }
      wa = Sa;
    } else wa = !1;
    zs = wa && (!document.documentMode || 9 < document.documentMode);
  }
  function js() {
    pr && (pr.detachEvent("onpropertychange", Hs), fr = pr = null);
  }
  function Hs(e) {
    if (e.propertyName === "value" && Jr(fr)) {
      var t = [];
      Bs(t, fr, e, na(e)), ds(Ju, t);
    }
  }
  function tc(e, t, n) {
    e === "focusin" ? (js(), pr = t, fr = n, pr.attachEvent("onpropertychange", Hs)) : e === "focusout" && js();
  }
  function nc(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Jr(fr);
  }
  function rc(e, t) {
    if (e === "click") return Jr(t);
  }
  function ic(e, t) {
    if (e === "input" || e === "change") return Jr(t);
  }
  function ac(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var ht = typeof Object.is == "function" ? Object.is : ac;
  function mr(e, t) {
    if (ht(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var i = n[r];
      if (!h.call(t, i) || !ht(e[i], t[i])) return !1;
    }
    return !0;
  }
  function Us(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Vs(e, t) {
    var n = Us(e);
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
      n = Us(n);
    }
  }
  function Ws(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ws(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Qs() {
    for (var e = window, t = Dr(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Dr(e.document);
    }
    return t;
  }
  function Ea(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function lc(e) {
    var t = Qs(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Ws(n.ownerDocument.documentElement, n)) {
      if (r !== null && Ea(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var i = n.textContent.length, a = Math.min(r.start, i);
          r = r.end === void 0 ? a : Math.min(r.end, i), !e.extend && a > r && (i = r, r = a, a = i), i = Vs(n, a);
          var l = Vs(
            n,
            r
          );
          i && l && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== l.node || e.focusOffset !== l.offset) && (t = t.createRange(), t.setStart(i.node, i.offset), e.removeAllRanges(), a > r ? (e.addRange(t), e.extend(l.node, l.offset)) : (t.setEnd(l.node, l.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var sc = g && "documentMode" in document && 11 >= document.documentMode, Ln = null, $a = null, vr = null, xa = !1;
  function Gs(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    xa || Ln == null || Ln !== Dr(r) || (r = Ln, "selectionStart" in r && Ea(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), vr && mr(vr, r) || (vr = r, r = ri($a, "onSelect"), 0 < r.length && (t = new ga("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Ln)));
  }
  function ei(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Nn = { animationend: ei("Animation", "AnimationEnd"), animationiteration: ei("Animation", "AnimationIteration"), animationstart: ei("Animation", "AnimationStart"), transitionend: ei("Transition", "TransitionEnd") }, Pa = {}, Ys = {};
  g && (Ys = document.createElement("div").style, "AnimationEvent" in window || (delete Nn.animationend.animation, delete Nn.animationiteration.animation, delete Nn.animationstart.animation), "TransitionEvent" in window || delete Nn.transitionend.transition);
  function ti(e) {
    if (Pa[e]) return Pa[e];
    if (!Nn[e]) return e;
    var t = Nn[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Ys) return Pa[e] = t[n];
    return e;
  }
  var Ks = ti("animationend"), Xs = ti("animationiteration"), Zs = ti("animationstart"), Js = ti("transitionend"), eo = /* @__PURE__ */ new Map(), to = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Wt(e, t) {
    eo.set(e, t), f(t, [e]);
  }
  for (var Ca = 0; Ca < to.length; Ca++) {
    var La = to[Ca], oc = La.toLowerCase(), dc = La[0].toUpperCase() + La.slice(1);
    Wt(oc, "on" + dc);
  }
  Wt(Ks, "onAnimationEnd"), Wt(Xs, "onAnimationIteration"), Wt(Zs, "onAnimationStart"), Wt("dblclick", "onDoubleClick"), Wt("focusin", "onFocus"), Wt("focusout", "onBlur"), Wt(Js, "onTransitionEnd"), c("onMouseEnter", ["mouseout", "mouseover"]), c("onMouseLeave", ["mouseout", "mouseover"]), c("onPointerEnter", ["pointerout", "pointerover"]), c("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var gr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), uc = new Set("cancel close invalid load scroll toggle".split(" ").concat(gr));
  function no(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, ou(r, t, void 0, e), e.currentTarget = null;
  }
  function ro(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], i = r.event;
      r = r.listeners;
      e: {
        var a = void 0;
        if (t) for (var l = r.length - 1; 0 <= l; l--) {
          var d = r[l], m = d.instance, P = d.currentTarget;
          if (d = d.listener, m !== a && i.isPropagationStopped()) break e;
          no(i, d, P), a = m;
        }
        else for (l = 0; l < r.length; l++) {
          if (d = r[l], m = d.instance, P = d.currentTarget, d = d.listener, m !== a && i.isPropagationStopped()) break e;
          no(i, d, P), a = m;
        }
      }
    }
    if (Br) throw e = la, Br = !1, la = null, e;
  }
  function ve(e, t) {
    var n = t[Oa];
    n === void 0 && (n = t[Oa] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (io(t, e, 2, !1), n.add(r));
  }
  function Na(e, t, n) {
    var r = 0;
    t && (r |= 4), io(n, e, r, t);
  }
  var ni = "_reactListening" + Math.random().toString(36).slice(2);
  function hr(e) {
    if (!e[ni]) {
      e[ni] = !0, x.forEach(function(n) {
        n !== "selectionchange" && (uc.has(n) || Na(n, !1, e), Na(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[ni] || (t[ni] = !0, Na("selectionchange", !1, t));
    }
  }
  function io(e, t, n, r) {
    switch (Ps(t)) {
      case 1:
        var i = Eu;
        break;
      case 4:
        i = $u;
        break;
      default:
        i = fa;
    }
    n = i.bind(null, t, n, e), i = void 0, !aa || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: i }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, { passive: i }) : e.addEventListener(t, n, !1);
  }
  function Ta(e, t, n, r, i) {
    var a = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var l = r.tag;
      if (l === 3 || l === 4) {
        var d = r.stateNode.containerInfo;
        if (d === i || d.nodeType === 8 && d.parentNode === i) break;
        if (l === 4) for (l = r.return; l !== null; ) {
          var m = l.tag;
          if ((m === 3 || m === 4) && (m = l.stateNode.containerInfo, m === i || m.nodeType === 8 && m.parentNode === i)) return;
          l = l.return;
        }
        for (; d !== null; ) {
          if (l = dn(d), l === null) return;
          if (m = l.tag, m === 5 || m === 6) {
            r = a = l;
            continue e;
          }
          d = d.parentNode;
        }
      }
      r = r.return;
    }
    ds(function() {
      var P = a, T = na(n), R = [];
      e: {
        var L = eo.get(e);
        if (L !== void 0) {
          var B = ga, j = e;
          switch (e) {
            case "keypress":
              if (Kr(n) === 0) break e;
            case "keydown":
            case "keyup":
              B = zu;
              break;
            case "focusin":
              j = "focus", B = ba;
              break;
            case "focusout":
              j = "blur", B = ba;
              break;
            case "beforeblur":
            case "afterblur":
              B = ba;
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
              B = Ns;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              B = Cu;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              B = Hu;
              break;
            case Ks:
            case Xs:
            case Zs:
              B = Tu;
              break;
            case Js:
              B = Vu;
              break;
            case "scroll":
              B = xu;
              break;
            case "wheel":
              B = Qu;
              break;
            case "copy":
            case "cut":
            case "paste":
              B = Ru;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              B = Ms;
          }
          var H = (t & 4) !== 0, xe = !H && e === "scroll", E = H ? L !== null ? L + "Capture" : null : L;
          H = [];
          for (var y = P, $; y !== null; ) {
            $ = y;
            var I = $.stateNode;
            if ($.tag === 5 && I !== null && ($ = I, E !== null && (I = Jn(y, E), I != null && H.push(yr(y, I, $)))), xe) break;
            y = y.return;
          }
          0 < H.length && (L = new B(L, j, null, n, T), R.push({ event: L, listeners: H }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (L = e === "mouseover" || e === "pointerover", B = e === "mouseout" || e === "pointerout", L && n !== ta && (j = n.relatedTarget || n.fromElement) && (dn(j) || j[Mt])) break e;
          if ((B || L) && (L = T.window === T ? T : (L = T.ownerDocument) ? L.defaultView || L.parentWindow : window, B ? (j = n.relatedTarget || n.toElement, B = P, j = j ? dn(j) : null, j !== null && (xe = on(j), j !== xe || j.tag !== 5 && j.tag !== 6) && (j = null)) : (B = null, j = P), B !== j)) {
            if (H = Ns, I = "onMouseLeave", E = "onMouseEnter", y = "mouse", (e === "pointerout" || e === "pointerover") && (H = Ms, I = "onPointerLeave", E = "onPointerEnter", y = "pointer"), xe = B == null ? L : Rn(B), $ = j == null ? L : Rn(j), L = new H(I, y + "leave", B, n, T), L.target = xe, L.relatedTarget = $, I = null, dn(T) === P && (H = new H(E, y + "enter", j, n, T), H.target = $, H.relatedTarget = xe, I = H), xe = I, B && j) t: {
              for (H = B, E = j, y = 0, $ = H; $; $ = Tn($)) y++;
              for ($ = 0, I = E; I; I = Tn(I)) $++;
              for (; 0 < y - $; ) H = Tn(H), y--;
              for (; 0 < $ - y; ) E = Tn(E), $--;
              for (; y--; ) {
                if (H === E || E !== null && H === E.alternate) break t;
                H = Tn(H), E = Tn(E);
              }
              H = null;
            }
            else H = null;
            B !== null && ao(R, L, B, H, !1), j !== null && xe !== null && ao(R, xe, j, H, !0);
          }
        }
        e: {
          if (L = P ? Rn(P) : window, B = L.nodeName && L.nodeName.toLowerCase(), B === "select" || B === "input" && L.type === "file") var U = ec;
          else if (qs(L)) if (zs) U = ic;
          else {
            U = nc;
            var Y = tc;
          }
          else (B = L.nodeName) && B.toLowerCase() === "input" && (L.type === "checkbox" || L.type === "radio") && (U = rc);
          if (U && (U = U(e, P))) {
            Bs(R, U, n, T);
            break e;
          }
          Y && Y(e, L, P), e === "focusout" && (Y = L._wrapperState) && Y.controlled && L.type === "number" && Ki(L, "number", L.value);
        }
        switch (Y = P ? Rn(P) : window, e) {
          case "focusin":
            (qs(Y) || Y.contentEditable === "true") && (Ln = Y, $a = P, vr = null);
            break;
          case "focusout":
            vr = $a = Ln = null;
            break;
          case "mousedown":
            xa = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            xa = !1, Gs(R, n, T);
            break;
          case "selectionchange":
            if (sc) break;
          case "keydown":
          case "keyup":
            Gs(R, n, T);
        }
        var K;
        if (_a) e: {
          switch (e) {
            case "compositionstart":
              var Z = "onCompositionStart";
              break e;
            case "compositionend":
              Z = "onCompositionEnd";
              break e;
            case "compositionupdate":
              Z = "onCompositionUpdate";
              break e;
          }
          Z = void 0;
        }
        else Cn ? Ds(e, n) && (Z = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Z = "onCompositionStart");
        Z && (Rs && n.locale !== "ko" && (Cn || Z !== "onCompositionStart" ? Z === "onCompositionEnd" && Cn && (K = Cs()) : (Vt = T, va = "value" in Vt ? Vt.value : Vt.textContent, Cn = !0)), Y = ri(P, Z), 0 < Y.length && (Z = new Ts(Z, e, null, n, T), R.push({ event: Z, listeners: Y }), K ? Z.data = K : (K = Os(n), K !== null && (Z.data = K)))), (K = Yu ? Ku(e, n) : Xu(e, n)) && (P = ri(P, "onBeforeInput"), 0 < P.length && (T = new Ts("onBeforeInput", "beforeinput", null, n, T), R.push({ event: T, listeners: P }), T.data = K));
      }
      ro(R, t);
    });
  }
  function yr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function ri(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var i = e, a = i.stateNode;
      i.tag === 5 && a !== null && (i = a, a = Jn(e, n), a != null && r.unshift(yr(e, a, i)), a = Jn(e, t), a != null && r.push(yr(e, a, i))), e = e.return;
    }
    return r;
  }
  function Tn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function ao(e, t, n, r, i) {
    for (var a = t._reactName, l = []; n !== null && n !== r; ) {
      var d = n, m = d.alternate, P = d.stateNode;
      if (m !== null && m === r) break;
      d.tag === 5 && P !== null && (d = P, i ? (m = Jn(n, a), m != null && l.unshift(yr(n, m, d))) : i || (m = Jn(n, a), m != null && l.push(yr(n, m, d)))), n = n.return;
    }
    l.length !== 0 && e.push({ event: t, listeners: l });
  }
  var cc = /\r\n?/g, pc = /\u0000|\uFFFD/g;
  function lo(e) {
    return (typeof e == "string" ? e : "" + e).replace(cc, `
`).replace(pc, "");
  }
  function ii(e, t, n) {
    if (t = lo(t), lo(e) !== t && n) throw Error(s(425));
  }
  function ai() {
  }
  var Ma = null, Ra = null;
  function Ia(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Aa = typeof setTimeout == "function" ? setTimeout : void 0, fc = typeof clearTimeout == "function" ? clearTimeout : void 0, so = typeof Promise == "function" ? Promise : void 0, mc = typeof queueMicrotask == "function" ? queueMicrotask : typeof so < "u" ? function(e) {
    return so.resolve(null).then(e).catch(vc);
  } : Aa;
  function vc(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Da(e, t) {
    var n = t, r = 0;
    do {
      var i = n.nextSibling;
      if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$") {
        if (r === 0) {
          e.removeChild(i), or(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = i;
    } while (n);
    or(t);
  }
  function Qt(e) {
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
  function oo(e) {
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
  var Mn = Math.random().toString(36).slice(2), xt = "__reactFiber$" + Mn, br = "__reactProps$" + Mn, Mt = "__reactContainer$" + Mn, Oa = "__reactEvents$" + Mn, gc = "__reactListeners$" + Mn, hc = "__reactHandles$" + Mn;
  function dn(e) {
    var t = e[xt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Mt] || n[xt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = oo(e); e !== null; ) {
          if (n = e[xt]) return n;
          e = oo(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function kr(e) {
    return e = e[xt] || e[Mt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Rn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(s(33));
  }
  function li(e) {
    return e[br] || null;
  }
  var qa = [], In = -1;
  function Gt(e) {
    return { current: e };
  }
  function ge(e) {
    0 > In || (e.current = qa[In], qa[In] = null, In--);
  }
  function me(e, t) {
    In++, qa[In] = e.current, e.current = t;
  }
  var Yt = {}, ze = Gt(Yt), Ge = Gt(!1), un = Yt;
  function An(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Yt;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var i = {}, a;
    for (a in n) i[a] = t[a];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i;
  }
  function Ye(e) {
    return e = e.childContextTypes, e != null;
  }
  function si() {
    ge(Ge), ge(ze);
  }
  function uo(e, t, n) {
    if (ze.current !== Yt) throw Error(s(168));
    me(ze, t), me(Ge, n);
  }
  function co(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var i in r) if (!(i in t)) throw Error(s(108, fe(e) || "Unknown", i));
    return F({}, n, r);
  }
  function oi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Yt, un = ze.current, me(ze, e), me(Ge, Ge.current), !0;
  }
  function po(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(s(169));
    n ? (e = co(e, t, un), r.__reactInternalMemoizedMergedChildContext = e, ge(Ge), ge(ze), me(ze, e)) : ge(Ge), me(Ge, n);
  }
  var Rt = null, di = !1, Ba = !1;
  function fo(e) {
    Rt === null ? Rt = [e] : Rt.push(e);
  }
  function yc(e) {
    di = !0, fo(e);
  }
  function Kt() {
    if (!Ba && Rt !== null) {
      Ba = !0;
      var e = 0, t = ue;
      try {
        var n = Rt;
        for (ue = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        Rt = null, di = !1;
      } catch (i) {
        throw Rt !== null && (Rt = Rt.slice(e + 1)), ms(sa, Kt), i;
      } finally {
        ue = t, Ba = !1;
      }
    }
    return null;
  }
  var Dn = [], On = 0, ui = null, ci = 0, ot = [], dt = 0, cn = null, It = 1, At = "";
  function pn(e, t) {
    Dn[On++] = ci, Dn[On++] = ui, ui = e, ci = t;
  }
  function mo(e, t, n) {
    ot[dt++] = It, ot[dt++] = At, ot[dt++] = cn, cn = e;
    var r = It;
    e = At;
    var i = 32 - gt(r) - 1;
    r &= ~(1 << i), n += 1;
    var a = 32 - gt(t) + i;
    if (30 < a) {
      var l = i - i % 5;
      a = (r & (1 << l) - 1).toString(32), r >>= l, i -= l, It = 1 << 32 - gt(t) + i | n << i | r, At = a + e;
    } else It = 1 << a | n << i | r, At = e;
  }
  function za(e) {
    e.return !== null && (pn(e, 1), mo(e, 1, 0));
  }
  function Fa(e) {
    for (; e === ui; ) ui = Dn[--On], Dn[On] = null, ci = Dn[--On], Dn[On] = null;
    for (; e === cn; ) cn = ot[--dt], ot[dt] = null, At = ot[--dt], ot[dt] = null, It = ot[--dt], ot[dt] = null;
  }
  var rt = null, it = null, ye = !1, yt = null;
  function vo(e, t) {
    var n = ft(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function go(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, rt = e, it = Qt(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, rt = e, it = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = cn !== null ? { id: It, overflow: At } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = ft(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, rt = e, it = null, !0) : !1;
      default:
        return !1;
    }
  }
  function ja(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Ha(e) {
    if (ye) {
      var t = it;
      if (t) {
        var n = t;
        if (!go(e, t)) {
          if (ja(e)) throw Error(s(418));
          t = Qt(n.nextSibling);
          var r = rt;
          t && go(e, t) ? vo(r, n) : (e.flags = e.flags & -4097 | 2, ye = !1, rt = e);
        }
      } else {
        if (ja(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, ye = !1, rt = e;
      }
    }
  }
  function ho(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    rt = e;
  }
  function pi(e) {
    if (e !== rt) return !1;
    if (!ye) return ho(e), ye = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ia(e.type, e.memoizedProps)), t && (t = it)) {
      if (ja(e)) throw yo(), Error(s(418));
      for (; t; ) vo(e, t), t = Qt(t.nextSibling);
    }
    if (ho(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                it = Qt(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        it = null;
      }
    } else it = rt ? Qt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function yo() {
    for (var e = it; e; ) e = Qt(e.nextSibling);
  }
  function qn() {
    it = rt = null, ye = !1;
  }
  function Ua(e) {
    yt === null ? yt = [e] : yt.push(e);
  }
  var bc = pe.ReactCurrentBatchConfig;
  function _r(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(s(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(s(147, e));
        var i = r, a = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === a ? t.ref : (t = function(l) {
          var d = i.refs;
          l === null ? delete d[a] : d[a] = l;
        }, t._stringRef = a, t);
      }
      if (typeof e != "string") throw Error(s(284));
      if (!n._owner) throw Error(s(290, e));
    }
    return e;
  }
  function fi(e, t) {
    throw e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function bo(e) {
    var t = e._init;
    return t(e._payload);
  }
  function ko(e) {
    function t(E, y) {
      if (e) {
        var $ = E.deletions;
        $ === null ? (E.deletions = [y], E.flags |= 16) : $.push(y);
      }
    }
    function n(E, y) {
      if (!e) return null;
      for (; y !== null; ) t(E, y), y = y.sibling;
      return null;
    }
    function r(E, y) {
      for (E = /* @__PURE__ */ new Map(); y !== null; ) y.key !== null ? E.set(y.key, y) : E.set(y.index, y), y = y.sibling;
      return E;
    }
    function i(E, y) {
      return E = an(E, y), E.index = 0, E.sibling = null, E;
    }
    function a(E, y, $) {
      return E.index = $, e ? ($ = E.alternate, $ !== null ? ($ = $.index, $ < y ? (E.flags |= 2, y) : $) : (E.flags |= 2, y)) : (E.flags |= 1048576, y);
    }
    function l(E) {
      return e && E.alternate === null && (E.flags |= 2), E;
    }
    function d(E, y, $, I) {
      return y === null || y.tag !== 6 ? (y = Al($, E.mode, I), y.return = E, y) : (y = i(y, $), y.return = E, y);
    }
    function m(E, y, $, I) {
      var U = $.type;
      return U === We ? T(E, y, $.props.children, I, $.key) : y !== null && (y.elementType === U || typeof U == "object" && U !== null && U.$$typeof === Qe && bo(U) === y.type) ? (I = i(y, $.props), I.ref = _r(E, y, $), I.return = E, I) : (I = Oi($.type, $.key, $.props, null, E.mode, I), I.ref = _r(E, y, $), I.return = E, I);
    }
    function P(E, y, $, I) {
      return y === null || y.tag !== 4 || y.stateNode.containerInfo !== $.containerInfo || y.stateNode.implementation !== $.implementation ? (y = Dl($, E.mode, I), y.return = E, y) : (y = i(y, $.children || []), y.return = E, y);
    }
    function T(E, y, $, I, U) {
      return y === null || y.tag !== 7 ? (y = kn($, E.mode, I, U), y.return = E, y) : (y = i(y, $), y.return = E, y);
    }
    function R(E, y, $) {
      if (typeof y == "string" && y !== "" || typeof y == "number") return y = Al("" + y, E.mode, $), y.return = E, y;
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case re:
            return $ = Oi(y.type, y.key, y.props, null, E.mode, $), $.ref = _r(E, null, y), $.return = E, $;
          case Le:
            return y = Dl(y, E.mode, $), y.return = E, y;
          case Qe:
            var I = y._init;
            return R(E, I(y._payload), $);
        }
        if (Kn(y) || X(y)) return y = kn(y, E.mode, $, null), y.return = E, y;
        fi(E, y);
      }
      return null;
    }
    function L(E, y, $, I) {
      var U = y !== null ? y.key : null;
      if (typeof $ == "string" && $ !== "" || typeof $ == "number") return U !== null ? null : d(E, y, "" + $, I);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case re:
            return $.key === U ? m(E, y, $, I) : null;
          case Le:
            return $.key === U ? P(E, y, $, I) : null;
          case Qe:
            return U = $._init, L(
              E,
              y,
              U($._payload),
              I
            );
        }
        if (Kn($) || X($)) return U !== null ? null : T(E, y, $, I, null);
        fi(E, $);
      }
      return null;
    }
    function B(E, y, $, I, U) {
      if (typeof I == "string" && I !== "" || typeof I == "number") return E = E.get($) || null, d(y, E, "" + I, U);
      if (typeof I == "object" && I !== null) {
        switch (I.$$typeof) {
          case re:
            return E = E.get(I.key === null ? $ : I.key) || null, m(y, E, I, U);
          case Le:
            return E = E.get(I.key === null ? $ : I.key) || null, P(y, E, I, U);
          case Qe:
            var Y = I._init;
            return B(E, y, $, Y(I._payload), U);
        }
        if (Kn(I) || X(I)) return E = E.get($) || null, T(y, E, I, U, null);
        fi(y, I);
      }
      return null;
    }
    function j(E, y, $, I) {
      for (var U = null, Y = null, K = y, Z = y = 0, Ae = null; K !== null && Z < $.length; Z++) {
        K.index > Z ? (Ae = K, K = null) : Ae = K.sibling;
        var oe = L(E, K, $[Z], I);
        if (oe === null) {
          K === null && (K = Ae);
          break;
        }
        e && K && oe.alternate === null && t(E, K), y = a(oe, y, Z), Y === null ? U = oe : Y.sibling = oe, Y = oe, K = Ae;
      }
      if (Z === $.length) return n(E, K), ye && pn(E, Z), U;
      if (K === null) {
        for (; Z < $.length; Z++) K = R(E, $[Z], I), K !== null && (y = a(K, y, Z), Y === null ? U = K : Y.sibling = K, Y = K);
        return ye && pn(E, Z), U;
      }
      for (K = r(E, K); Z < $.length; Z++) Ae = B(K, E, Z, $[Z], I), Ae !== null && (e && Ae.alternate !== null && K.delete(Ae.key === null ? Z : Ae.key), y = a(Ae, y, Z), Y === null ? U = Ae : Y.sibling = Ae, Y = Ae);
      return e && K.forEach(function(ln) {
        return t(E, ln);
      }), ye && pn(E, Z), U;
    }
    function H(E, y, $, I) {
      var U = X($);
      if (typeof U != "function") throw Error(s(150));
      if ($ = U.call($), $ == null) throw Error(s(151));
      for (var Y = U = null, K = y, Z = y = 0, Ae = null, oe = $.next(); K !== null && !oe.done; Z++, oe = $.next()) {
        K.index > Z ? (Ae = K, K = null) : Ae = K.sibling;
        var ln = L(E, K, oe.value, I);
        if (ln === null) {
          K === null && (K = Ae);
          break;
        }
        e && K && ln.alternate === null && t(E, K), y = a(ln, y, Z), Y === null ? U = ln : Y.sibling = ln, Y = ln, K = Ae;
      }
      if (oe.done) return n(
        E,
        K
      ), ye && pn(E, Z), U;
      if (K === null) {
        for (; !oe.done; Z++, oe = $.next()) oe = R(E, oe.value, I), oe !== null && (y = a(oe, y, Z), Y === null ? U = oe : Y.sibling = oe, Y = oe);
        return ye && pn(E, Z), U;
      }
      for (K = r(E, K); !oe.done; Z++, oe = $.next()) oe = B(K, E, Z, oe.value, I), oe !== null && (e && oe.alternate !== null && K.delete(oe.key === null ? Z : oe.key), y = a(oe, y, Z), Y === null ? U = oe : Y.sibling = oe, Y = oe);
      return e && K.forEach(function(Zc) {
        return t(E, Zc);
      }), ye && pn(E, Z), U;
    }
    function xe(E, y, $, I) {
      if (typeof $ == "object" && $ !== null && $.type === We && $.key === null && ($ = $.props.children), typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case re:
            e: {
              for (var U = $.key, Y = y; Y !== null; ) {
                if (Y.key === U) {
                  if (U = $.type, U === We) {
                    if (Y.tag === 7) {
                      n(E, Y.sibling), y = i(Y, $.props.children), y.return = E, E = y;
                      break e;
                    }
                  } else if (Y.elementType === U || typeof U == "object" && U !== null && U.$$typeof === Qe && bo(U) === Y.type) {
                    n(E, Y.sibling), y = i(Y, $.props), y.ref = _r(E, Y, $), y.return = E, E = y;
                    break e;
                  }
                  n(E, Y);
                  break;
                } else t(E, Y);
                Y = Y.sibling;
              }
              $.type === We ? (y = kn($.props.children, E.mode, I, $.key), y.return = E, E = y) : (I = Oi($.type, $.key, $.props, null, E.mode, I), I.ref = _r(E, y, $), I.return = E, E = I);
            }
            return l(E);
          case Le:
            e: {
              for (Y = $.key; y !== null; ) {
                if (y.key === Y) if (y.tag === 4 && y.stateNode.containerInfo === $.containerInfo && y.stateNode.implementation === $.implementation) {
                  n(E, y.sibling), y = i(y, $.children || []), y.return = E, E = y;
                  break e;
                } else {
                  n(E, y);
                  break;
                }
                else t(E, y);
                y = y.sibling;
              }
              y = Dl($, E.mode, I), y.return = E, E = y;
            }
            return l(E);
          case Qe:
            return Y = $._init, xe(E, y, Y($._payload), I);
        }
        if (Kn($)) return j(E, y, $, I);
        if (X($)) return H(E, y, $, I);
        fi(E, $);
      }
      return typeof $ == "string" && $ !== "" || typeof $ == "number" ? ($ = "" + $, y !== null && y.tag === 6 ? (n(E, y.sibling), y = i(y, $), y.return = E, E = y) : (n(E, y), y = Al($, E.mode, I), y.return = E, E = y), l(E)) : n(E, y);
    }
    return xe;
  }
  var Bn = ko(!0), _o = ko(!1), mi = Gt(null), vi = null, zn = null, Va = null;
  function Wa() {
    Va = zn = vi = null;
  }
  function Qa(e) {
    var t = mi.current;
    ge(mi), e._currentValue = t;
  }
  function Ga(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Fn(e, t) {
    vi = e, Va = zn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Ke = !0), e.firstContext = null);
  }
  function ut(e) {
    var t = e._currentValue;
    if (Va !== e) if (e = { context: e, memoizedValue: t, next: null }, zn === null) {
      if (vi === null) throw Error(s(308));
      zn = e, vi.dependencies = { lanes: 0, firstContext: e };
    } else zn = zn.next = e;
    return t;
  }
  var fn = null;
  function Ya(e) {
    fn === null ? fn = [e] : fn.push(e);
  }
  function wo(e, t, n, r) {
    var i = t.interleaved;
    return i === null ? (n.next = n, Ya(t)) : (n.next = i.next, i.next = n), t.interleaved = n, Dt(e, r);
  }
  function Dt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Xt = !1;
  function Ka(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function So(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Ot(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Zt(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (ie & 2) !== 0) {
      var i = r.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, Dt(e, n);
    }
    return i = r.interleaved, i === null ? (t.next = t, Ya(r)) : (t.next = i.next, i.next = t), r.interleaved = t, Dt(e, n);
  }
  function gi(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, ua(e, n);
    }
  }
  function Eo(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var i = null, a = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var l = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          a === null ? i = a = l : a = a.next = l, n = n.next;
        } while (n !== null);
        a === null ? i = a = t : a = a.next = t;
      } else i = a = t;
      n = { baseState: r.baseState, firstBaseUpdate: i, lastBaseUpdate: a, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function hi(e, t, n, r) {
    var i = e.updateQueue;
    Xt = !1;
    var a = i.firstBaseUpdate, l = i.lastBaseUpdate, d = i.shared.pending;
    if (d !== null) {
      i.shared.pending = null;
      var m = d, P = m.next;
      m.next = null, l === null ? a = P : l.next = P, l = m;
      var T = e.alternate;
      T !== null && (T = T.updateQueue, d = T.lastBaseUpdate, d !== l && (d === null ? T.firstBaseUpdate = P : d.next = P, T.lastBaseUpdate = m));
    }
    if (a !== null) {
      var R = i.baseState;
      l = 0, T = P = m = null, d = a;
      do {
        var L = d.lane, B = d.eventTime;
        if ((r & L) === L) {
          T !== null && (T = T.next = {
            eventTime: B,
            lane: 0,
            tag: d.tag,
            payload: d.payload,
            callback: d.callback,
            next: null
          });
          e: {
            var j = e, H = d;
            switch (L = t, B = n, H.tag) {
              case 1:
                if (j = H.payload, typeof j == "function") {
                  R = j.call(B, R, L);
                  break e;
                }
                R = j;
                break e;
              case 3:
                j.flags = j.flags & -65537 | 128;
              case 0:
                if (j = H.payload, L = typeof j == "function" ? j.call(B, R, L) : j, L == null) break e;
                R = F({}, R, L);
                break e;
              case 2:
                Xt = !0;
            }
          }
          d.callback !== null && d.lane !== 0 && (e.flags |= 64, L = i.effects, L === null ? i.effects = [d] : L.push(d));
        } else B = { eventTime: B, lane: L, tag: d.tag, payload: d.payload, callback: d.callback, next: null }, T === null ? (P = T = B, m = R) : T = T.next = B, l |= L;
        if (d = d.next, d === null) {
          if (d = i.shared.pending, d === null) break;
          L = d, d = L.next, L.next = null, i.lastBaseUpdate = L, i.shared.pending = null;
        }
      } while (!0);
      if (T === null && (m = R), i.baseState = m, i.firstBaseUpdate = P, i.lastBaseUpdate = T, t = i.shared.interleaved, t !== null) {
        i = t;
        do
          l |= i.lane, i = i.next;
        while (i !== t);
      } else a === null && (i.shared.lanes = 0);
      gn |= l, e.lanes = l, e.memoizedState = R;
    }
  }
  function $o(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], i = r.callback;
      if (i !== null) {
        if (r.callback = null, r = n, typeof i != "function") throw Error(s(191, i));
        i.call(r);
      }
    }
  }
  var wr = {}, Pt = Gt(wr), Sr = Gt(wr), Er = Gt(wr);
  function mn(e) {
    if (e === wr) throw Error(s(174));
    return e;
  }
  function Xa(e, t) {
    switch (me(Er, t), me(Sr, e), me(Pt, wr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Zi(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Zi(t, e);
    }
    ge(Pt), me(Pt, t);
  }
  function jn() {
    ge(Pt), ge(Sr), ge(Er);
  }
  function xo(e) {
    mn(Er.current);
    var t = mn(Pt.current), n = Zi(t, e.type);
    t !== n && (me(Sr, e), me(Pt, n));
  }
  function Za(e) {
    Sr.current === e && (ge(Pt), ge(Sr));
  }
  var ke = Gt(0);
  function yi(e) {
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
  var Ja = [];
  function el() {
    for (var e = 0; e < Ja.length; e++) Ja[e]._workInProgressVersionPrimary = null;
    Ja.length = 0;
  }
  var bi = pe.ReactCurrentDispatcher, tl = pe.ReactCurrentBatchConfig, vn = 0, _e = null, Ne = null, Re = null, ki = !1, $r = !1, xr = 0, kc = 0;
  function Fe() {
    throw Error(s(321));
  }
  function nl(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!ht(e[n], t[n])) return !1;
    return !0;
  }
  function rl(e, t, n, r, i, a) {
    if (vn = a, _e = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, bi.current = e === null || e.memoizedState === null ? Ec : $c, e = n(r, i), $r) {
      a = 0;
      do {
        if ($r = !1, xr = 0, 25 <= a) throw Error(s(301));
        a += 1, Re = Ne = null, t.updateQueue = null, bi.current = xc, e = n(r, i);
      } while ($r);
    }
    if (bi.current = Si, t = Ne !== null && Ne.next !== null, vn = 0, Re = Ne = _e = null, ki = !1, t) throw Error(s(300));
    return e;
  }
  function il() {
    var e = xr !== 0;
    return xr = 0, e;
  }
  function Ct() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Re === null ? _e.memoizedState = Re = e : Re = Re.next = e, Re;
  }
  function ct() {
    if (Ne === null) {
      var e = _e.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ne.next;
    var t = Re === null ? _e.memoizedState : Re.next;
    if (t !== null) Re = t, Ne = e;
    else {
      if (e === null) throw Error(s(310));
      Ne = e, e = { memoizedState: Ne.memoizedState, baseState: Ne.baseState, baseQueue: Ne.baseQueue, queue: Ne.queue, next: null }, Re === null ? _e.memoizedState = Re = e : Re = Re.next = e;
    }
    return Re;
  }
  function Pr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function al(e) {
    var t = ct(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = Ne, i = r.baseQueue, a = n.pending;
    if (a !== null) {
      if (i !== null) {
        var l = i.next;
        i.next = a.next, a.next = l;
      }
      r.baseQueue = i = a, n.pending = null;
    }
    if (i !== null) {
      a = i.next, r = r.baseState;
      var d = l = null, m = null, P = a;
      do {
        var T = P.lane;
        if ((vn & T) === T) m !== null && (m = m.next = { lane: 0, action: P.action, hasEagerState: P.hasEagerState, eagerState: P.eagerState, next: null }), r = P.hasEagerState ? P.eagerState : e(r, P.action);
        else {
          var R = {
            lane: T,
            action: P.action,
            hasEagerState: P.hasEagerState,
            eagerState: P.eagerState,
            next: null
          };
          m === null ? (d = m = R, l = r) : m = m.next = R, _e.lanes |= T, gn |= T;
        }
        P = P.next;
      } while (P !== null && P !== a);
      m === null ? l = r : m.next = d, ht(r, t.memoizedState) || (Ke = !0), t.memoizedState = r, t.baseState = l, t.baseQueue = m, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      i = e;
      do
        a = i.lane, _e.lanes |= a, gn |= a, i = i.next;
      while (i !== e);
    } else i === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function ll(e) {
    var t = ct(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, i = n.pending, a = t.memoizedState;
    if (i !== null) {
      n.pending = null;
      var l = i = i.next;
      do
        a = e(a, l.action), l = l.next;
      while (l !== i);
      ht(a, t.memoizedState) || (Ke = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
    }
    return [a, r];
  }
  function Po() {
  }
  function Co(e, t) {
    var n = _e, r = ct(), i = t(), a = !ht(r.memoizedState, i);
    if (a && (r.memoizedState = i, Ke = !0), r = r.queue, sl(To.bind(null, n, r, e), [e]), r.getSnapshot !== t || a || Re !== null && Re.memoizedState.tag & 1) {
      if (n.flags |= 2048, Cr(9, No.bind(null, n, r, i, t), void 0, null), Ie === null) throw Error(s(349));
      (vn & 30) !== 0 || Lo(n, t, i);
    }
    return i;
  }
  function Lo(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = _e.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, _e.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function No(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Mo(t) && Ro(e);
  }
  function To(e, t, n) {
    return n(function() {
      Mo(t) && Ro(e);
    });
  }
  function Mo(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !ht(e, n);
    } catch {
      return !0;
    }
  }
  function Ro(e) {
    var t = Dt(e, 1);
    t !== null && wt(t, e, 1, -1);
  }
  function Io(e) {
    var t = Ct();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Pr, lastRenderedState: e }, t.queue = e, e = e.dispatch = Sc.bind(null, _e, e), [t.memoizedState, e];
  }
  function Cr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = _e.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, _e.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Ao() {
    return ct().memoizedState;
  }
  function _i(e, t, n, r) {
    var i = Ct();
    _e.flags |= e, i.memoizedState = Cr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function wi(e, t, n, r) {
    var i = ct();
    r = r === void 0 ? null : r;
    var a = void 0;
    if (Ne !== null) {
      var l = Ne.memoizedState;
      if (a = l.destroy, r !== null && nl(r, l.deps)) {
        i.memoizedState = Cr(t, n, a, r);
        return;
      }
    }
    _e.flags |= e, i.memoizedState = Cr(1 | t, n, a, r);
  }
  function Do(e, t) {
    return _i(8390656, 8, e, t);
  }
  function sl(e, t) {
    return wi(2048, 8, e, t);
  }
  function Oo(e, t) {
    return wi(4, 2, e, t);
  }
  function qo(e, t) {
    return wi(4, 4, e, t);
  }
  function Bo(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function zo(e, t, n) {
    return n = n != null ? n.concat([e]) : null, wi(4, 4, Bo.bind(null, t, e), n);
  }
  function ol() {
  }
  function Fo(e, t) {
    var n = ct();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && nl(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function jo(e, t) {
    var n = ct();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && nl(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Ho(e, t, n) {
    return (vn & 21) === 0 ? (e.baseState && (e.baseState = !1, Ke = !0), e.memoizedState = n) : (ht(n, t) || (n = ys(), _e.lanes |= n, gn |= n, e.baseState = !0), t);
  }
  function _c(e, t) {
    var n = ue;
    ue = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = tl.transition;
    tl.transition = {};
    try {
      e(!1), t();
    } finally {
      ue = n, tl.transition = r;
    }
  }
  function Uo() {
    return ct().memoizedState;
  }
  function wc(e, t, n) {
    var r = nn(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Vo(e)) Wo(t, n);
    else if (n = wo(e, t, n, r), n !== null) {
      var i = Ve();
      wt(n, e, r, i), Qo(n, t, r);
    }
  }
  function Sc(e, t, n) {
    var r = nn(e), i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Vo(e)) Wo(t, i);
    else {
      var a = e.alternate;
      if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
        var l = t.lastRenderedState, d = a(l, n);
        if (i.hasEagerState = !0, i.eagerState = d, ht(d, l)) {
          var m = t.interleaved;
          m === null ? (i.next = i, Ya(t)) : (i.next = m.next, m.next = i), t.interleaved = i;
          return;
        }
      } catch {
      } finally {
      }
      n = wo(e, t, i, r), n !== null && (i = Ve(), wt(n, e, r, i), Qo(n, t, r));
    }
  }
  function Vo(e) {
    var t = e.alternate;
    return e === _e || t !== null && t === _e;
  }
  function Wo(e, t) {
    $r = ki = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Qo(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, ua(e, n);
    }
  }
  var Si = { readContext: ut, useCallback: Fe, useContext: Fe, useEffect: Fe, useImperativeHandle: Fe, useInsertionEffect: Fe, useLayoutEffect: Fe, useMemo: Fe, useReducer: Fe, useRef: Fe, useState: Fe, useDebugValue: Fe, useDeferredValue: Fe, useTransition: Fe, useMutableSource: Fe, useSyncExternalStore: Fe, useId: Fe, unstable_isNewReconciler: !1 }, Ec = { readContext: ut, useCallback: function(e, t) {
    return Ct().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: ut, useEffect: Do, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, _i(
      4194308,
      4,
      Bo.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return _i(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return _i(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Ct();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Ct();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = wc.bind(null, _e, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Ct();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Io, useDebugValue: ol, useDeferredValue: function(e) {
    return Ct().memoizedState = e;
  }, useTransition: function() {
    var e = Io(!1), t = e[0];
    return e = _c.bind(null, e[1]), Ct().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = _e, i = Ct();
    if (ye) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else {
      if (n = t(), Ie === null) throw Error(s(349));
      (vn & 30) !== 0 || Lo(r, t, n);
    }
    i.memoizedState = n;
    var a = { value: n, getSnapshot: t };
    return i.queue = a, Do(To.bind(
      null,
      r,
      a,
      e
    ), [e]), r.flags |= 2048, Cr(9, No.bind(null, r, a, n, t), void 0, null), n;
  }, useId: function() {
    var e = Ct(), t = Ie.identifierPrefix;
    if (ye) {
      var n = At, r = It;
      n = (r & ~(1 << 32 - gt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = xr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = kc++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, $c = {
    readContext: ut,
    useCallback: Fo,
    useContext: ut,
    useEffect: sl,
    useImperativeHandle: zo,
    useInsertionEffect: Oo,
    useLayoutEffect: qo,
    useMemo: jo,
    useReducer: al,
    useRef: Ao,
    useState: function() {
      return al(Pr);
    },
    useDebugValue: ol,
    useDeferredValue: function(e) {
      var t = ct();
      return Ho(t, Ne.memoizedState, e);
    },
    useTransition: function() {
      var e = al(Pr)[0], t = ct().memoizedState;
      return [e, t];
    },
    useMutableSource: Po,
    useSyncExternalStore: Co,
    useId: Uo,
    unstable_isNewReconciler: !1
  }, xc = { readContext: ut, useCallback: Fo, useContext: ut, useEffect: sl, useImperativeHandle: zo, useInsertionEffect: Oo, useLayoutEffect: qo, useMemo: jo, useReducer: ll, useRef: Ao, useState: function() {
    return ll(Pr);
  }, useDebugValue: ol, useDeferredValue: function(e) {
    var t = ct();
    return Ne === null ? t.memoizedState = e : Ho(t, Ne.memoizedState, e);
  }, useTransition: function() {
    var e = ll(Pr)[0], t = ct().memoizedState;
    return [e, t];
  }, useMutableSource: Po, useSyncExternalStore: Co, useId: Uo, unstable_isNewReconciler: !1 };
  function bt(e, t) {
    if (e && e.defaultProps) {
      t = F({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function dl(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : F({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Ei = { isMounted: function(e) {
    return (e = e._reactInternals) ? on(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = Ve(), i = nn(e), a = Ot(r, i);
    a.payload = t, n != null && (a.callback = n), t = Zt(e, a, i), t !== null && (wt(t, e, i, r), gi(t, e, i));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Ve(), i = nn(e), a = Ot(r, i);
    a.tag = 1, a.payload = t, n != null && (a.callback = n), t = Zt(e, a, i), t !== null && (wt(t, e, i, r), gi(t, e, i));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Ve(), r = nn(e), i = Ot(n, r);
    i.tag = 2, t != null && (i.callback = t), t = Zt(e, i, r), t !== null && (wt(t, e, r, n), gi(t, e, r));
  } };
  function Go(e, t, n, r, i, a, l) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, l) : t.prototype && t.prototype.isPureReactComponent ? !mr(n, r) || !mr(i, a) : !0;
  }
  function Yo(e, t, n) {
    var r = !1, i = Yt, a = t.contextType;
    return typeof a == "object" && a !== null ? a = ut(a) : (i = Ye(t) ? un : ze.current, r = t.contextTypes, a = (r = r != null) ? An(e, i) : Yt), t = new t(n, a), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Ei, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = a), t;
  }
  function Ko(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ei.enqueueReplaceState(t, t.state, null);
  }
  function ul(e, t, n, r) {
    var i = e.stateNode;
    i.props = n, i.state = e.memoizedState, i.refs = {}, Ka(e);
    var a = t.contextType;
    typeof a == "object" && a !== null ? i.context = ut(a) : (a = Ye(t) ? un : ze.current, i.context = An(e, a)), i.state = e.memoizedState, a = t.getDerivedStateFromProps, typeof a == "function" && (dl(e, t, a, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && Ei.enqueueReplaceState(i, i.state, null), hi(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Hn(e, t) {
    try {
      var n = "", r = t;
      do
        n += le(r), r = r.return;
      while (r);
      var i = n;
    } catch (a) {
      i = `
Error generating stack: ` + a.message + `
` + a.stack;
    }
    return { value: e, source: t, stack: i, digest: null };
  }
  function cl(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function pl(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Pc = typeof WeakMap == "function" ? WeakMap : Map;
  function Xo(e, t, n) {
    n = Ot(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Ti || (Ti = !0, Pl = r), pl(e, t);
    }, n;
  }
  function Zo(e, t, n) {
    n = Ot(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var i = t.value;
      n.payload = function() {
        return r(i);
      }, n.callback = function() {
        pl(e, t);
      };
    }
    var a = e.stateNode;
    return a !== null && typeof a.componentDidCatch == "function" && (n.callback = function() {
      pl(e, t), typeof r != "function" && (en === null ? en = /* @__PURE__ */ new Set([this]) : en.add(this));
      var l = t.stack;
      this.componentDidCatch(t.value, { componentStack: l !== null ? l : "" });
    }), n;
  }
  function Jo(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Pc();
      var i = /* @__PURE__ */ new Set();
      r.set(t, i);
    } else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
    i.has(n) || (i.add(n), e = Fc.bind(null, e, t, n), t.then(e, e));
  }
  function ed(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function td(e, t, n, r, i) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ot(-1, 1), t.tag = 2, Zt(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = i, e);
  }
  var Cc = pe.ReactCurrentOwner, Ke = !1;
  function Ue(e, t, n, r) {
    t.child = e === null ? _o(t, null, n, r) : Bn(t, e.child, n, r);
  }
  function nd(e, t, n, r, i) {
    n = n.render;
    var a = t.ref;
    return Fn(t, i), r = rl(e, t, n, r, a, i), n = il(), e !== null && !Ke ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, qt(e, t, i)) : (ye && n && za(t), t.flags |= 1, Ue(e, t, r, i), t.child);
  }
  function rd(e, t, n, r, i) {
    if (e === null) {
      var a = n.type;
      return typeof a == "function" && !Il(a) && a.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = a, id(e, t, a, r, i)) : (e = Oi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (a = e.child, (e.lanes & i) === 0) {
      var l = a.memoizedProps;
      if (n = n.compare, n = n !== null ? n : mr, n(l, r) && e.ref === t.ref) return qt(e, t, i);
    }
    return t.flags |= 1, e = an(a, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function id(e, t, n, r, i) {
    if (e !== null) {
      var a = e.memoizedProps;
      if (mr(a, r) && e.ref === t.ref) if (Ke = !1, t.pendingProps = r = a, (e.lanes & i) !== 0) (e.flags & 131072) !== 0 && (Ke = !0);
      else return t.lanes = e.lanes, qt(e, t, i);
    }
    return fl(e, t, n, r, i);
  }
  function ad(e, t, n) {
    var r = t.pendingProps, i = r.children, a = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, me(Vn, at), at |= n;
    else {
      if ((n & 1073741824) === 0) return e = a !== null ? a.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, me(Vn, at), at |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = a !== null ? a.baseLanes : n, me(Vn, at), at |= r;
    }
    else a !== null ? (r = a.baseLanes | n, t.memoizedState = null) : r = n, me(Vn, at), at |= r;
    return Ue(e, t, i, n), t.child;
  }
  function ld(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function fl(e, t, n, r, i) {
    var a = Ye(n) ? un : ze.current;
    return a = An(t, a), Fn(t, i), n = rl(e, t, n, r, a, i), r = il(), e !== null && !Ke ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, qt(e, t, i)) : (ye && r && za(t), t.flags |= 1, Ue(e, t, n, i), t.child);
  }
  function sd(e, t, n, r, i) {
    if (Ye(n)) {
      var a = !0;
      oi(t);
    } else a = !1;
    if (Fn(t, i), t.stateNode === null) xi(e, t), Yo(t, n, r), ul(t, n, r, i), r = !0;
    else if (e === null) {
      var l = t.stateNode, d = t.memoizedProps;
      l.props = d;
      var m = l.context, P = n.contextType;
      typeof P == "object" && P !== null ? P = ut(P) : (P = Ye(n) ? un : ze.current, P = An(t, P));
      var T = n.getDerivedStateFromProps, R = typeof T == "function" || typeof l.getSnapshotBeforeUpdate == "function";
      R || typeof l.UNSAFE_componentWillReceiveProps != "function" && typeof l.componentWillReceiveProps != "function" || (d !== r || m !== P) && Ko(t, l, r, P), Xt = !1;
      var L = t.memoizedState;
      l.state = L, hi(t, r, l, i), m = t.memoizedState, d !== r || L !== m || Ge.current || Xt ? (typeof T == "function" && (dl(t, n, T, r), m = t.memoizedState), (d = Xt || Go(t, n, d, r, L, m, P)) ? (R || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount()), typeof l.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof l.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = m), l.props = r, l.state = m, l.context = P, r = d) : (typeof l.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      l = t.stateNode, So(e, t), d = t.memoizedProps, P = t.type === t.elementType ? d : bt(t.type, d), l.props = P, R = t.pendingProps, L = l.context, m = n.contextType, typeof m == "object" && m !== null ? m = ut(m) : (m = Ye(n) ? un : ze.current, m = An(t, m));
      var B = n.getDerivedStateFromProps;
      (T = typeof B == "function" || typeof l.getSnapshotBeforeUpdate == "function") || typeof l.UNSAFE_componentWillReceiveProps != "function" && typeof l.componentWillReceiveProps != "function" || (d !== R || L !== m) && Ko(t, l, r, m), Xt = !1, L = t.memoizedState, l.state = L, hi(t, r, l, i);
      var j = t.memoizedState;
      d !== R || L !== j || Ge.current || Xt ? (typeof B == "function" && (dl(t, n, B, r), j = t.memoizedState), (P = Xt || Go(t, n, P, r, L, j, m) || !1) ? (T || typeof l.UNSAFE_componentWillUpdate != "function" && typeof l.componentWillUpdate != "function" || (typeof l.componentWillUpdate == "function" && l.componentWillUpdate(r, j, m), typeof l.UNSAFE_componentWillUpdate == "function" && l.UNSAFE_componentWillUpdate(r, j, m)), typeof l.componentDidUpdate == "function" && (t.flags |= 4), typeof l.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof l.componentDidUpdate != "function" || d === e.memoizedProps && L === e.memoizedState || (t.flags |= 4), typeof l.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && L === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = j), l.props = r, l.state = j, l.context = m, r = P) : (typeof l.componentDidUpdate != "function" || d === e.memoizedProps && L === e.memoizedState || (t.flags |= 4), typeof l.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && L === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return ml(e, t, n, r, a, i);
  }
  function ml(e, t, n, r, i, a) {
    ld(e, t);
    var l = (t.flags & 128) !== 0;
    if (!r && !l) return i && po(t, n, !1), qt(e, t, a);
    r = t.stateNode, Cc.current = t;
    var d = l && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && l ? (t.child = Bn(t, e.child, null, a), t.child = Bn(t, null, d, a)) : Ue(e, t, d, a), t.memoizedState = r.state, i && po(t, n, !0), t.child;
  }
  function od(e) {
    var t = e.stateNode;
    t.pendingContext ? uo(e, t.pendingContext, t.pendingContext !== t.context) : t.context && uo(e, t.context, !1), Xa(e, t.containerInfo);
  }
  function dd(e, t, n, r, i) {
    return qn(), Ua(i), t.flags |= 256, Ue(e, t, n, r), t.child;
  }
  var vl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function gl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function ud(e, t, n) {
    var r = t.pendingProps, i = ke.current, a = !1, l = (t.flags & 128) !== 0, d;
    if ((d = l) || (d = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), d ? (a = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), me(ke, i & 1), e === null)
      return Ha(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (l = r.children, e = r.fallback, a ? (r = t.mode, a = t.child, l = { mode: "hidden", children: l }, (r & 1) === 0 && a !== null ? (a.childLanes = 0, a.pendingProps = l) : a = qi(l, r, 0, null), e = kn(e, r, n, null), a.return = t, e.return = t, a.sibling = e, t.child = a, t.child.memoizedState = gl(n), t.memoizedState = vl, e) : hl(t, l));
    if (i = e.memoizedState, i !== null && (d = i.dehydrated, d !== null)) return Lc(e, t, l, r, d, i, n);
    if (a) {
      a = r.fallback, l = t.mode, i = e.child, d = i.sibling;
      var m = { mode: "hidden", children: r.children };
      return (l & 1) === 0 && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = m, t.deletions = null) : (r = an(i, m), r.subtreeFlags = i.subtreeFlags & 14680064), d !== null ? a = an(d, a) : (a = kn(a, l, n, null), a.flags |= 2), a.return = t, r.return = t, r.sibling = a, t.child = r, r = a, a = t.child, l = e.child.memoizedState, l = l === null ? gl(n) : { baseLanes: l.baseLanes | n, cachePool: null, transitions: l.transitions }, a.memoizedState = l, a.childLanes = e.childLanes & ~n, t.memoizedState = vl, r;
    }
    return a = e.child, e = a.sibling, r = an(a, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function hl(e, t) {
    return t = qi({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function $i(e, t, n, r) {
    return r !== null && Ua(r), Bn(t, e.child, null, n), e = hl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Lc(e, t, n, r, i, a, l) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = cl(Error(s(422))), $i(e, t, l, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (a = r.fallback, i = t.mode, r = qi({ mode: "visible", children: r.children }, i, 0, null), a = kn(a, i, l, null), a.flags |= 2, r.return = t, a.return = t, r.sibling = a, t.child = r, (t.mode & 1) !== 0 && Bn(t, e.child, null, l), t.child.memoizedState = gl(l), t.memoizedState = vl, a);
    if ((t.mode & 1) === 0) return $i(e, t, l, null);
    if (i.data === "$!") {
      if (r = i.nextSibling && i.nextSibling.dataset, r) var d = r.dgst;
      return r = d, a = Error(s(419)), r = cl(a, r, void 0), $i(e, t, l, r);
    }
    if (d = (l & e.childLanes) !== 0, Ke || d) {
      if (r = Ie, r !== null) {
        switch (l & -l) {
          case 4:
            i = 2;
            break;
          case 16:
            i = 8;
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
            i = 32;
            break;
          case 536870912:
            i = 268435456;
            break;
          default:
            i = 0;
        }
        i = (i & (r.suspendedLanes | l)) !== 0 ? 0 : i, i !== 0 && i !== a.retryLane && (a.retryLane = i, Dt(e, i), wt(r, e, i, -1));
      }
      return Rl(), r = cl(Error(s(421))), $i(e, t, l, r);
    }
    return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = jc.bind(null, e), i._reactRetry = t, null) : (e = a.treeContext, it = Qt(i.nextSibling), rt = t, ye = !0, yt = null, e !== null && (ot[dt++] = It, ot[dt++] = At, ot[dt++] = cn, It = e.id, At = e.overflow, cn = t), t = hl(t, r.children), t.flags |= 4096, t);
  }
  function cd(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Ga(e.return, t, n);
  }
  function yl(e, t, n, r, i) {
    var a = e.memoizedState;
    a === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: i } : (a.isBackwards = t, a.rendering = null, a.renderingStartTime = 0, a.last = r, a.tail = n, a.tailMode = i);
  }
  function pd(e, t, n) {
    var r = t.pendingProps, i = r.revealOrder, a = r.tail;
    if (Ue(e, t, r.children, n), r = ke.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && cd(e, n, t);
        else if (e.tag === 19) cd(e, n, t);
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
    if (me(ke, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (i) {
      case "forwards":
        for (n = t.child, i = null; n !== null; ) e = n.alternate, e !== null && yi(e) === null && (i = n), n = n.sibling;
        n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), yl(t, !1, i, n, a);
        break;
      case "backwards":
        for (n = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && yi(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = n, n = i, i = e;
        }
        yl(t, !0, n, null, a);
        break;
      case "together":
        yl(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function xi(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function qt(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), gn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, n = an(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = an(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Nc(e, t, n) {
    switch (t.tag) {
      case 3:
        od(t), qn();
        break;
      case 5:
        xo(t);
        break;
      case 1:
        Ye(t.type) && oi(t);
        break;
      case 4:
        Xa(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, i = t.memoizedProps.value;
        me(mi, r._currentValue), r._currentValue = i;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (me(ke, ke.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? ud(e, t, n) : (me(ke, ke.current & 1), e = qt(e, t, n), e !== null ? e.sibling : null);
        me(ke, ke.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return pd(e, t, n);
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), me(ke, ke.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, ad(e, t, n);
    }
    return qt(e, t, n);
  }
  var fd, bl, md, vd;
  fd = function(e, t) {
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
  }, bl = function() {
  }, md = function(e, t, n, r) {
    var i = e.memoizedProps;
    if (i !== r) {
      e = t.stateNode, mn(Pt.current);
      var a = null;
      switch (n) {
        case "input":
          i = Gi(e, i), r = Gi(e, r), a = [];
          break;
        case "select":
          i = F({}, i, { value: void 0 }), r = F({}, r, { value: void 0 }), a = [];
          break;
        case "textarea":
          i = Xi(e, i), r = Xi(e, r), a = [];
          break;
        default:
          typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = ai);
      }
      Ji(n, r);
      var l;
      n = null;
      for (P in i) if (!r.hasOwnProperty(P) && i.hasOwnProperty(P) && i[P] != null) if (P === "style") {
        var d = i[P];
        for (l in d) d.hasOwnProperty(l) && (n || (n = {}), n[l] = "");
      } else P !== "dangerouslySetInnerHTML" && P !== "children" && P !== "suppressContentEditableWarning" && P !== "suppressHydrationWarning" && P !== "autoFocus" && (u.hasOwnProperty(P) ? a || (a = []) : (a = a || []).push(P, null));
      for (P in r) {
        var m = r[P];
        if (d = i != null ? i[P] : void 0, r.hasOwnProperty(P) && m !== d && (m != null || d != null)) if (P === "style") if (d) {
          for (l in d) !d.hasOwnProperty(l) || m && m.hasOwnProperty(l) || (n || (n = {}), n[l] = "");
          for (l in m) m.hasOwnProperty(l) && d[l] !== m[l] && (n || (n = {}), n[l] = m[l]);
        } else n || (a || (a = []), a.push(
          P,
          n
        )), n = m;
        else P === "dangerouslySetInnerHTML" ? (m = m ? m.__html : void 0, d = d ? d.__html : void 0, m != null && d !== m && (a = a || []).push(P, m)) : P === "children" ? typeof m != "string" && typeof m != "number" || (a = a || []).push(P, "" + m) : P !== "suppressContentEditableWarning" && P !== "suppressHydrationWarning" && (u.hasOwnProperty(P) ? (m != null && P === "onScroll" && ve("scroll", e), a || d === m || (a = [])) : (a = a || []).push(P, m));
      }
      n && (a = a || []).push("style", n);
      var P = a;
      (t.updateQueue = P) && (t.flags |= 4);
    }
  }, vd = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Lr(e, t) {
    if (!ye) switch (e.tailMode) {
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
  function je(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 14680064, r |= i.flags & 14680064, i.return = e, i = i.sibling;
    else for (i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function Tc(e, t, n) {
    var r = t.pendingProps;
    switch (Fa(t), t.tag) {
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
        return je(t), null;
      case 1:
        return Ye(t.type) && si(), je(t), null;
      case 3:
        return r = t.stateNode, jn(), ge(Ge), ge(ze), el(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (pi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, yt !== null && (Nl(yt), yt = null))), bl(e, t), je(t), null;
      case 5:
        Za(t);
        var i = mn(Er.current);
        if (n = t.type, e !== null && t.stateNode != null) md(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(s(166));
            return je(t), null;
          }
          if (e = mn(Pt.current), pi(t)) {
            r = t.stateNode, n = t.type;
            var a = t.memoizedProps;
            switch (r[xt] = t, r[br] = a, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                ve("cancel", r), ve("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                ve("load", r);
                break;
              case "video":
              case "audio":
                for (i = 0; i < gr.length; i++) ve(gr[i], r);
                break;
              case "source":
                ve("error", r);
                break;
              case "img":
              case "image":
              case "link":
                ve(
                  "error",
                  r
                ), ve("load", r);
                break;
              case "details":
                ve("toggle", r);
                break;
              case "input":
                Gl(r, a), ve("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!a.multiple }, ve("invalid", r);
                break;
              case "textarea":
                Xl(r, a), ve("invalid", r);
            }
            Ji(n, a), i = null;
            for (var l in a) if (a.hasOwnProperty(l)) {
              var d = a[l];
              l === "children" ? typeof d == "string" ? r.textContent !== d && (a.suppressHydrationWarning !== !0 && ii(r.textContent, d, e), i = ["children", d]) : typeof d == "number" && r.textContent !== "" + d && (a.suppressHydrationWarning !== !0 && ii(
                r.textContent,
                d,
                e
              ), i = ["children", "" + d]) : u.hasOwnProperty(l) && d != null && l === "onScroll" && ve("scroll", r);
            }
            switch (n) {
              case "input":
                Ar(r), Kl(r, a, !0);
                break;
              case "textarea":
                Ar(r), Jl(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof a.onClick == "function" && (r.onclick = ai);
            }
            r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            l = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = es(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = l.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = l.createElement(n, { is: r.is }) : (e = l.createElement(n), n === "select" && (l = e, r.multiple ? l.multiple = !0 : r.size && (l.size = r.size))) : e = l.createElementNS(e, n), e[xt] = t, e[br] = r, fd(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (l = ea(n, r), n) {
                case "dialog":
                  ve("cancel", e), ve("close", e), i = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  ve("load", e), i = r;
                  break;
                case "video":
                case "audio":
                  for (i = 0; i < gr.length; i++) ve(gr[i], e);
                  i = r;
                  break;
                case "source":
                  ve("error", e), i = r;
                  break;
                case "img":
                case "image":
                case "link":
                  ve(
                    "error",
                    e
                  ), ve("load", e), i = r;
                  break;
                case "details":
                  ve("toggle", e), i = r;
                  break;
                case "input":
                  Gl(e, r), i = Gi(e, r), ve("invalid", e);
                  break;
                case "option":
                  i = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, i = F({}, r, { value: void 0 }), ve("invalid", e);
                  break;
                case "textarea":
                  Xl(e, r), i = Xi(e, r), ve("invalid", e);
                  break;
                default:
                  i = r;
              }
              Ji(n, i), d = i;
              for (a in d) if (d.hasOwnProperty(a)) {
                var m = d[a];
                a === "style" ? rs(e, m) : a === "dangerouslySetInnerHTML" ? (m = m ? m.__html : void 0, m != null && ts(e, m)) : a === "children" ? typeof m == "string" ? (n !== "textarea" || m !== "") && Xn(e, m) : typeof m == "number" && Xn(e, "" + m) : a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && a !== "autoFocus" && (u.hasOwnProperty(a) ? m != null && a === "onScroll" && ve("scroll", e) : m != null && ae(e, a, m, l));
              }
              switch (n) {
                case "input":
                  Ar(e), Kl(e, r, !1);
                  break;
                case "textarea":
                  Ar(e), Jl(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + de(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, a = r.value, a != null ? Sn(e, !!r.multiple, a, !1) : r.defaultValue != null && Sn(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof i.onClick == "function" && (e.onclick = ai);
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
        return je(t), null;
      case 6:
        if (e && t.stateNode != null) vd(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(s(166));
          if (n = mn(Er.current), mn(Pt.current), pi(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[xt] = t, (a = r.nodeValue !== n) && (e = rt, e !== null)) switch (e.tag) {
              case 3:
                ii(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && ii(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            a && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[xt] = t, t.stateNode = r;
        }
        return je(t), null;
      case 13:
        if (ge(ke), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (ye && it !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) yo(), qn(), t.flags |= 98560, a = !1;
          else if (a = pi(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!a) throw Error(s(318));
              if (a = t.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(s(317));
              a[xt] = t;
            } else qn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            je(t), a = !1;
          } else yt !== null && (Nl(yt), yt = null), a = !0;
          if (!a) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ke.current & 1) !== 0 ? Te === 0 && (Te = 3) : Rl())), t.updateQueue !== null && (t.flags |= 4), je(t), null);
      case 4:
        return jn(), bl(e, t), e === null && hr(t.stateNode.containerInfo), je(t), null;
      case 10:
        return Qa(t.type._context), je(t), null;
      case 17:
        return Ye(t.type) && si(), je(t), null;
      case 19:
        if (ge(ke), a = t.memoizedState, a === null) return je(t), null;
        if (r = (t.flags & 128) !== 0, l = a.rendering, l === null) if (r) Lr(a, !1);
        else {
          if (Te !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (l = yi(e), l !== null) {
              for (t.flags |= 128, Lr(a, !1), r = l.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) a = n, e = r, a.flags &= 14680066, l = a.alternate, l === null ? (a.childLanes = 0, a.lanes = e, a.child = null, a.subtreeFlags = 0, a.memoizedProps = null, a.memoizedState = null, a.updateQueue = null, a.dependencies = null, a.stateNode = null) : (a.childLanes = l.childLanes, a.lanes = l.lanes, a.child = l.child, a.subtreeFlags = 0, a.deletions = null, a.memoizedProps = l.memoizedProps, a.memoizedState = l.memoizedState, a.updateQueue = l.updateQueue, a.type = l.type, e = l.dependencies, a.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return me(ke, ke.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          a.tail !== null && $e() > Wn && (t.flags |= 128, r = !0, Lr(a, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = yi(l), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Lr(a, !0), a.tail === null && a.tailMode === "hidden" && !l.alternate && !ye) return je(t), null;
          } else 2 * $e() - a.renderingStartTime > Wn && n !== 1073741824 && (t.flags |= 128, r = !0, Lr(a, !1), t.lanes = 4194304);
          a.isBackwards ? (l.sibling = t.child, t.child = l) : (n = a.last, n !== null ? n.sibling = l : t.child = l, a.last = l);
        }
        return a.tail !== null ? (t = a.tail, a.rendering = t, a.tail = t.sibling, a.renderingStartTime = $e(), t.sibling = null, n = ke.current, me(ke, r ? n & 1 | 2 : n & 1), t) : (je(t), null);
      case 22:
      case 23:
        return Ml(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (at & 1073741824) !== 0 && (je(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : je(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function Mc(e, t) {
    switch (Fa(t), t.tag) {
      case 1:
        return Ye(t.type) && si(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return jn(), ge(Ge), ge(ze), el(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Za(t), null;
      case 13:
        if (ge(ke), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          qn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ge(ke), null;
      case 4:
        return jn(), null;
      case 10:
        return Qa(t.type._context), null;
      case 22:
      case 23:
        return Ml(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Pi = !1, He = !1, Rc = typeof WeakSet == "function" ? WeakSet : Set, z = null;
  function Un(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Se(e, t, r);
    }
    else n.current = null;
  }
  function kl(e, t, n) {
    try {
      n();
    } catch (r) {
      Se(e, t, r);
    }
  }
  var gd = !1;
  function Ic(e, t) {
    if (Ma = Qr, e = Qs(), Ea(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var i = r.anchorOffset, a = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, a.nodeType;
          } catch {
            n = null;
            break e;
          }
          var l = 0, d = -1, m = -1, P = 0, T = 0, R = e, L = null;
          t: for (; ; ) {
            for (var B; R !== n || i !== 0 && R.nodeType !== 3 || (d = l + i), R !== a || r !== 0 && R.nodeType !== 3 || (m = l + r), R.nodeType === 3 && (l += R.nodeValue.length), (B = R.firstChild) !== null; )
              L = R, R = B;
            for (; ; ) {
              if (R === e) break t;
              if (L === n && ++P === i && (d = l), L === a && ++T === r && (m = l), (B = R.nextSibling) !== null) break;
              R = L, L = R.parentNode;
            }
            R = B;
          }
          n = d === -1 || m === -1 ? null : { start: d, end: m };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Ra = { focusedElem: e, selectionRange: n }, Qr = !1, z = t; z !== null; ) if (t = z, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, z = e;
    else for (; z !== null; ) {
      t = z;
      try {
        var j = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (j !== null) {
              var H = j.memoizedProps, xe = j.memoizedState, E = t.stateNode, y = E.getSnapshotBeforeUpdate(t.elementType === t.type ? H : bt(t.type, H), xe);
              E.__reactInternalSnapshotBeforeUpdate = y;
            }
            break;
          case 3:
            var $ = t.stateNode.containerInfo;
            $.nodeType === 1 ? $.textContent = "" : $.nodeType === 9 && $.documentElement && $.removeChild($.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(s(163));
        }
      } catch (I) {
        Se(t, t.return, I);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, z = e;
        break;
      }
      z = t.return;
    }
    return j = gd, gd = !1, j;
  }
  function Nr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var i = r = r.next;
      do {
        if ((i.tag & e) === e) {
          var a = i.destroy;
          i.destroy = void 0, a !== void 0 && kl(t, n, a);
        }
        i = i.next;
      } while (i !== r);
    }
  }
  function Ci(e, t) {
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
  function _l(e) {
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
  function hd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, hd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[xt], delete t[br], delete t[Oa], delete t[gc], delete t[hc])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function yd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function bd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || yd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function wl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = ai));
    else if (r !== 4 && (e = e.child, e !== null)) for (wl(e, t, n), e = e.sibling; e !== null; ) wl(e, t, n), e = e.sibling;
  }
  function Sl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (Sl(e, t, n), e = e.sibling; e !== null; ) Sl(e, t, n), e = e.sibling;
  }
  var qe = null, kt = !1;
  function Jt(e, t, n) {
    for (n = n.child; n !== null; ) kd(e, t, n), n = n.sibling;
  }
  function kd(e, t, n) {
    if ($t && typeof $t.onCommitFiberUnmount == "function") try {
      $t.onCommitFiberUnmount(Fr, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        He || Un(n, t);
      case 6:
        var r = qe, i = kt;
        qe = null, Jt(e, t, n), qe = r, kt = i, qe !== null && (kt ? (e = qe, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : qe.removeChild(n.stateNode));
        break;
      case 18:
        qe !== null && (kt ? (e = qe, n = n.stateNode, e.nodeType === 8 ? Da(e.parentNode, n) : e.nodeType === 1 && Da(e, n), or(e)) : Da(qe, n.stateNode));
        break;
      case 4:
        r = qe, i = kt, qe = n.stateNode.containerInfo, kt = !0, Jt(e, t, n), qe = r, kt = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!He && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          i = r = r.next;
          do {
            var a = i, l = a.destroy;
            a = a.tag, l !== void 0 && ((a & 2) !== 0 || (a & 4) !== 0) && kl(n, t, l), i = i.next;
          } while (i !== r);
        }
        Jt(e, t, n);
        break;
      case 1:
        if (!He && (Un(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (d) {
          Se(n, t, d);
        }
        Jt(e, t, n);
        break;
      case 21:
        Jt(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (He = (r = He) || n.memoizedState !== null, Jt(e, t, n), He = r) : Jt(e, t, n);
        break;
      default:
        Jt(e, t, n);
    }
  }
  function _d(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Rc()), t.forEach(function(r) {
        var i = Hc.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(i, i));
      });
    }
  }
  function _t(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var i = n[r];
      try {
        var a = e, l = t, d = l;
        e: for (; d !== null; ) {
          switch (d.tag) {
            case 5:
              qe = d.stateNode, kt = !1;
              break e;
            case 3:
              qe = d.stateNode.containerInfo, kt = !0;
              break e;
            case 4:
              qe = d.stateNode.containerInfo, kt = !0;
              break e;
          }
          d = d.return;
        }
        if (qe === null) throw Error(s(160));
        kd(a, l, i), qe = null, kt = !1;
        var m = i.alternate;
        m !== null && (m.return = null), i.return = null;
      } catch (P) {
        Se(i, t, P);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) wd(t, e), t = t.sibling;
  }
  function wd(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (_t(t, e), Lt(e), r & 4) {
          try {
            Nr(3, e, e.return), Ci(3, e);
          } catch (H) {
            Se(e, e.return, H);
          }
          try {
            Nr(5, e, e.return);
          } catch (H) {
            Se(e, e.return, H);
          }
        }
        break;
      case 1:
        _t(t, e), Lt(e), r & 512 && n !== null && Un(n, n.return);
        break;
      case 5:
        if (_t(t, e), Lt(e), r & 512 && n !== null && Un(n, n.return), e.flags & 32) {
          var i = e.stateNode;
          try {
            Xn(i, "");
          } catch (H) {
            Se(e, e.return, H);
          }
        }
        if (r & 4 && (i = e.stateNode, i != null)) {
          var a = e.memoizedProps, l = n !== null ? n.memoizedProps : a, d = e.type, m = e.updateQueue;
          if (e.updateQueue = null, m !== null) try {
            d === "input" && a.type === "radio" && a.name != null && Yl(i, a), ea(d, l);
            var P = ea(d, a);
            for (l = 0; l < m.length; l += 2) {
              var T = m[l], R = m[l + 1];
              T === "style" ? rs(i, R) : T === "dangerouslySetInnerHTML" ? ts(i, R) : T === "children" ? Xn(i, R) : ae(i, T, R, P);
            }
            switch (d) {
              case "input":
                Yi(i, a);
                break;
              case "textarea":
                Zl(i, a);
                break;
              case "select":
                var L = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!a.multiple;
                var B = a.value;
                B != null ? Sn(i, !!a.multiple, B, !1) : L !== !!a.multiple && (a.defaultValue != null ? Sn(
                  i,
                  !!a.multiple,
                  a.defaultValue,
                  !0
                ) : Sn(i, !!a.multiple, a.multiple ? [] : "", !1));
            }
            i[br] = a;
          } catch (H) {
            Se(e, e.return, H);
          }
        }
        break;
      case 6:
        if (_t(t, e), Lt(e), r & 4) {
          if (e.stateNode === null) throw Error(s(162));
          i = e.stateNode, a = e.memoizedProps;
          try {
            i.nodeValue = a;
          } catch (H) {
            Se(e, e.return, H);
          }
        }
        break;
      case 3:
        if (_t(t, e), Lt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          or(t.containerInfo);
        } catch (H) {
          Se(e, e.return, H);
        }
        break;
      case 4:
        _t(t, e), Lt(e);
        break;
      case 13:
        _t(t, e), Lt(e), i = e.child, i.flags & 8192 && (a = i.memoizedState !== null, i.stateNode.isHidden = a, !a || i.alternate !== null && i.alternate.memoizedState !== null || (xl = $e())), r & 4 && _d(e);
        break;
      case 22:
        if (T = n !== null && n.memoizedState !== null, e.mode & 1 ? (He = (P = He) || T, _t(t, e), He = P) : _t(t, e), Lt(e), r & 8192) {
          if (P = e.memoizedState !== null, (e.stateNode.isHidden = P) && !T && (e.mode & 1) !== 0) for (z = e, T = e.child; T !== null; ) {
            for (R = z = T; z !== null; ) {
              switch (L = z, B = L.child, L.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Nr(4, L, L.return);
                  break;
                case 1:
                  Un(L, L.return);
                  var j = L.stateNode;
                  if (typeof j.componentWillUnmount == "function") {
                    r = L, n = L.return;
                    try {
                      t = r, j.props = t.memoizedProps, j.state = t.memoizedState, j.componentWillUnmount();
                    } catch (H) {
                      Se(r, n, H);
                    }
                  }
                  break;
                case 5:
                  Un(L, L.return);
                  break;
                case 22:
                  if (L.memoizedState !== null) {
                    $d(R);
                    continue;
                  }
              }
              B !== null ? (B.return = L, z = B) : $d(R);
            }
            T = T.sibling;
          }
          e: for (T = null, R = e; ; ) {
            if (R.tag === 5) {
              if (T === null) {
                T = R;
                try {
                  i = R.stateNode, P ? (a = i.style, typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none") : (d = R.stateNode, m = R.memoizedProps.style, l = m != null && m.hasOwnProperty("display") ? m.display : null, d.style.display = ns("display", l));
                } catch (H) {
                  Se(e, e.return, H);
                }
              }
            } else if (R.tag === 6) {
              if (T === null) try {
                R.stateNode.nodeValue = P ? "" : R.memoizedProps;
              } catch (H) {
                Se(e, e.return, H);
              }
            } else if ((R.tag !== 22 && R.tag !== 23 || R.memoizedState === null || R === e) && R.child !== null) {
              R.child.return = R, R = R.child;
              continue;
            }
            if (R === e) break e;
            for (; R.sibling === null; ) {
              if (R.return === null || R.return === e) break e;
              T === R && (T = null), R = R.return;
            }
            T === R && (T = null), R.sibling.return = R.return, R = R.sibling;
          }
        }
        break;
      case 19:
        _t(t, e), Lt(e), r & 4 && _d(e);
        break;
      case 21:
        break;
      default:
        _t(
          t,
          e
        ), Lt(e);
    }
  }
  function Lt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (yd(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(s(160));
        }
        switch (r.tag) {
          case 5:
            var i = r.stateNode;
            r.flags & 32 && (Xn(i, ""), r.flags &= -33);
            var a = bd(e);
            Sl(e, a, i);
            break;
          case 3:
          case 4:
            var l = r.stateNode.containerInfo, d = bd(e);
            wl(e, d, l);
            break;
          default:
            throw Error(s(161));
        }
      } catch (m) {
        Se(e, e.return, m);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Ac(e, t, n) {
    z = e, Sd(e);
  }
  function Sd(e, t, n) {
    for (var r = (e.mode & 1) !== 0; z !== null; ) {
      var i = z, a = i.child;
      if (i.tag === 22 && r) {
        var l = i.memoizedState !== null || Pi;
        if (!l) {
          var d = i.alternate, m = d !== null && d.memoizedState !== null || He;
          d = Pi;
          var P = He;
          if (Pi = l, (He = m) && !P) for (z = i; z !== null; ) l = z, m = l.child, l.tag === 22 && l.memoizedState !== null ? xd(i) : m !== null ? (m.return = l, z = m) : xd(i);
          for (; a !== null; ) z = a, Sd(a), a = a.sibling;
          z = i, Pi = d, He = P;
        }
        Ed(e);
      } else (i.subtreeFlags & 8772) !== 0 && a !== null ? (a.return = i, z = a) : Ed(e);
    }
  }
  function Ed(e) {
    for (; z !== null; ) {
      var t = z;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              He || Ci(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !He) if (n === null) r.componentDidMount();
              else {
                var i = t.elementType === t.type ? n.memoizedProps : bt(t.type, n.memoizedProps);
                r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var a = t.updateQueue;
              a !== null && $o(t, a, r);
              break;
            case 3:
              var l = t.updateQueue;
              if (l !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                $o(t, l, n);
              }
              break;
            case 5:
              var d = t.stateNode;
              if (n === null && t.flags & 4) {
                n = d;
                var m = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    m.autoFocus && n.focus();
                    break;
                  case "img":
                    m.src && (n.src = m.src);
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
                var P = t.alternate;
                if (P !== null) {
                  var T = P.memoizedState;
                  if (T !== null) {
                    var R = T.dehydrated;
                    R !== null && or(R);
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
              throw Error(s(163));
          }
          He || t.flags & 512 && _l(t);
        } catch (L) {
          Se(t, t.return, L);
        }
      }
      if (t === e) {
        z = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, z = n;
        break;
      }
      z = t.return;
    }
  }
  function $d(e) {
    for (; z !== null; ) {
      var t = z;
      if (t === e) {
        z = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, z = n;
        break;
      }
      z = t.return;
    }
  }
  function xd(e) {
    for (; z !== null; ) {
      var t = z;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Ci(4, t);
            } catch (m) {
              Se(t, n, m);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var i = t.return;
              try {
                r.componentDidMount();
              } catch (m) {
                Se(t, i, m);
              }
            }
            var a = t.return;
            try {
              _l(t);
            } catch (m) {
              Se(t, a, m);
            }
            break;
          case 5:
            var l = t.return;
            try {
              _l(t);
            } catch (m) {
              Se(t, l, m);
            }
        }
      } catch (m) {
        Se(t, t.return, m);
      }
      if (t === e) {
        z = null;
        break;
      }
      var d = t.sibling;
      if (d !== null) {
        d.return = t.return, z = d;
        break;
      }
      z = t.return;
    }
  }
  var Dc = Math.ceil, Li = pe.ReactCurrentDispatcher, El = pe.ReactCurrentOwner, pt = pe.ReactCurrentBatchConfig, ie = 0, Ie = null, Ce = null, Be = 0, at = 0, Vn = Gt(0), Te = 0, Tr = null, gn = 0, Ni = 0, $l = 0, Mr = null, Xe = null, xl = 0, Wn = 1 / 0, Bt = null, Ti = !1, Pl = null, en = null, Mi = !1, tn = null, Ri = 0, Rr = 0, Cl = null, Ii = -1, Ai = 0;
  function Ve() {
    return (ie & 6) !== 0 ? $e() : Ii !== -1 ? Ii : Ii = $e();
  }
  function nn(e) {
    return (e.mode & 1) === 0 ? 1 : (ie & 2) !== 0 && Be !== 0 ? Be & -Be : bc.transition !== null ? (Ai === 0 && (Ai = ys()), Ai) : (e = ue, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Ps(e.type)), e);
  }
  function wt(e, t, n, r) {
    if (50 < Rr) throw Rr = 0, Cl = null, Error(s(185));
    rr(e, n, r), ((ie & 2) === 0 || e !== Ie) && (e === Ie && ((ie & 2) === 0 && (Ni |= n), Te === 4 && rn(e, Be)), Ze(e, r), n === 1 && ie === 0 && (t.mode & 1) === 0 && (Wn = $e() + 500, di && Kt()));
  }
  function Ze(e, t) {
    var n = e.callbackNode;
    bu(e, t);
    var r = Ur(e, e === Ie ? Be : 0);
    if (r === 0) n !== null && vs(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && vs(n), t === 1) e.tag === 0 ? yc(Cd.bind(null, e)) : fo(Cd.bind(null, e)), mc(function() {
        (ie & 6) === 0 && Kt();
      }), n = null;
      else {
        switch (bs(r)) {
          case 1:
            n = sa;
            break;
          case 4:
            n = gs;
            break;
          case 16:
            n = zr;
            break;
          case 536870912:
            n = hs;
            break;
          default:
            n = zr;
        }
        n = Dd(n, Pd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Pd(e, t) {
    if (Ii = -1, Ai = 0, (ie & 6) !== 0) throw Error(s(327));
    var n = e.callbackNode;
    if (Qn() && e.callbackNode !== n) return null;
    var r = Ur(e, e === Ie ? Be : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Di(e, r);
    else {
      t = r;
      var i = ie;
      ie |= 2;
      var a = Nd();
      (Ie !== e || Be !== t) && (Bt = null, Wn = $e() + 500, yn(e, t));
      do
        try {
          Bc();
          break;
        } catch (d) {
          Ld(e, d);
        }
      while (!0);
      Wa(), Li.current = a, ie = i, Ce !== null ? t = 0 : (Ie = null, Be = 0, t = Te);
    }
    if (t !== 0) {
      if (t === 2 && (i = oa(e), i !== 0 && (r = i, t = Ll(e, i))), t === 1) throw n = Tr, yn(e, 0), rn(e, r), Ze(e, $e()), n;
      if (t === 6) rn(e, r);
      else {
        if (i = e.current.alternate, (r & 30) === 0 && !Oc(i) && (t = Di(e, r), t === 2 && (a = oa(e), a !== 0 && (r = a, t = Ll(e, a))), t === 1)) throw n = Tr, yn(e, 0), rn(e, r), Ze(e, $e()), n;
        switch (e.finishedWork = i, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            bn(e, Xe, Bt);
            break;
          case 3:
            if (rn(e, r), (r & 130023424) === r && (t = xl + 500 - $e(), 10 < t)) {
              if (Ur(e, 0) !== 0) break;
              if (i = e.suspendedLanes, (i & r) !== r) {
                Ve(), e.pingedLanes |= e.suspendedLanes & i;
                break;
              }
              e.timeoutHandle = Aa(bn.bind(null, e, Xe, Bt), t);
              break;
            }
            bn(e, Xe, Bt);
            break;
          case 4:
            if (rn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, i = -1; 0 < r; ) {
              var l = 31 - gt(r);
              a = 1 << l, l = t[l], l > i && (i = l), r &= ~a;
            }
            if (r = i, r = $e() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Dc(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Aa(bn.bind(null, e, Xe, Bt), r);
              break;
            }
            bn(e, Xe, Bt);
            break;
          case 5:
            bn(e, Xe, Bt);
            break;
          default:
            throw Error(s(329));
        }
      }
    }
    return Ze(e, $e()), e.callbackNode === n ? Pd.bind(null, e) : null;
  }
  function Ll(e, t) {
    var n = Mr;
    return e.current.memoizedState.isDehydrated && (yn(e, t).flags |= 256), e = Di(e, t), e !== 2 && (t = Xe, Xe = n, t !== null && Nl(t)), e;
  }
  function Nl(e) {
    Xe === null ? Xe = e : Xe.push.apply(Xe, e);
  }
  function Oc(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var i = n[r], a = i.getSnapshot;
          i = i.value;
          try {
            if (!ht(a(), i)) return !1;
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
  function rn(e, t) {
    for (t &= ~$l, t &= ~Ni, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - gt(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Cd(e) {
    if ((ie & 6) !== 0) throw Error(s(327));
    Qn();
    var t = Ur(e, 0);
    if ((t & 1) === 0) return Ze(e, $e()), null;
    var n = Di(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = oa(e);
      r !== 0 && (t = r, n = Ll(e, r));
    }
    if (n === 1) throw n = Tr, yn(e, 0), rn(e, t), Ze(e, $e()), n;
    if (n === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, bn(e, Xe, Bt), Ze(e, $e()), null;
  }
  function Tl(e, t) {
    var n = ie;
    ie |= 1;
    try {
      return e(t);
    } finally {
      ie = n, ie === 0 && (Wn = $e() + 500, di && Kt());
    }
  }
  function hn(e) {
    tn !== null && tn.tag === 0 && (ie & 6) === 0 && Qn();
    var t = ie;
    ie |= 1;
    var n = pt.transition, r = ue;
    try {
      if (pt.transition = null, ue = 1, e) return e();
    } finally {
      ue = r, pt.transition = n, ie = t, (ie & 6) === 0 && Kt();
    }
  }
  function Ml() {
    at = Vn.current, ge(Vn);
  }
  function yn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, fc(n)), Ce !== null) for (n = Ce.return; n !== null; ) {
      var r = n;
      switch (Fa(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && si();
          break;
        case 3:
          jn(), ge(Ge), ge(ze), el();
          break;
        case 5:
          Za(r);
          break;
        case 4:
          jn();
          break;
        case 13:
          ge(ke);
          break;
        case 19:
          ge(ke);
          break;
        case 10:
          Qa(r.type._context);
          break;
        case 22:
        case 23:
          Ml();
      }
      n = n.return;
    }
    if (Ie = e, Ce = e = an(e.current, null), Be = at = t, Te = 0, Tr = null, $l = Ni = gn = 0, Xe = Mr = null, fn !== null) {
      for (t = 0; t < fn.length; t++) if (n = fn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var i = r.next, a = n.pending;
        if (a !== null) {
          var l = a.next;
          a.next = i, r.next = l;
        }
        n.pending = r;
      }
      fn = null;
    }
    return e;
  }
  function Ld(e, t) {
    do {
      var n = Ce;
      try {
        if (Wa(), bi.current = Si, ki) {
          for (var r = _e.memoizedState; r !== null; ) {
            var i = r.queue;
            i !== null && (i.pending = null), r = r.next;
          }
          ki = !1;
        }
        if (vn = 0, Re = Ne = _e = null, $r = !1, xr = 0, El.current = null, n === null || n.return === null) {
          Te = 1, Tr = t, Ce = null;
          break;
        }
        e: {
          var a = e, l = n.return, d = n, m = t;
          if (t = Be, d.flags |= 32768, m !== null && typeof m == "object" && typeof m.then == "function") {
            var P = m, T = d, R = T.tag;
            if ((T.mode & 1) === 0 && (R === 0 || R === 11 || R === 15)) {
              var L = T.alternate;
              L ? (T.updateQueue = L.updateQueue, T.memoizedState = L.memoizedState, T.lanes = L.lanes) : (T.updateQueue = null, T.memoizedState = null);
            }
            var B = ed(l);
            if (B !== null) {
              B.flags &= -257, td(B, l, d, a, t), B.mode & 1 && Jo(a, P, t), t = B, m = P;
              var j = t.updateQueue;
              if (j === null) {
                var H = /* @__PURE__ */ new Set();
                H.add(m), t.updateQueue = H;
              } else j.add(m);
              break e;
            } else {
              if ((t & 1) === 0) {
                Jo(a, P, t), Rl();
                break e;
              }
              m = Error(s(426));
            }
          } else if (ye && d.mode & 1) {
            var xe = ed(l);
            if (xe !== null) {
              (xe.flags & 65536) === 0 && (xe.flags |= 256), td(xe, l, d, a, t), Ua(Hn(m, d));
              break e;
            }
          }
          a = m = Hn(m, d), Te !== 4 && (Te = 2), Mr === null ? Mr = [a] : Mr.push(a), a = l;
          do {
            switch (a.tag) {
              case 3:
                a.flags |= 65536, t &= -t, a.lanes |= t;
                var E = Xo(a, m, t);
                Eo(a, E);
                break e;
              case 1:
                d = m;
                var y = a.type, $ = a.stateNode;
                if ((a.flags & 128) === 0 && (typeof y.getDerivedStateFromError == "function" || $ !== null && typeof $.componentDidCatch == "function" && (en === null || !en.has($)))) {
                  a.flags |= 65536, t &= -t, a.lanes |= t;
                  var I = Zo(a, d, t);
                  Eo(a, I);
                  break e;
                }
            }
            a = a.return;
          } while (a !== null);
        }
        Md(n);
      } catch (U) {
        t = U, Ce === n && n !== null && (Ce = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Nd() {
    var e = Li.current;
    return Li.current = Si, e === null ? Si : e;
  }
  function Rl() {
    (Te === 0 || Te === 3 || Te === 2) && (Te = 4), Ie === null || (gn & 268435455) === 0 && (Ni & 268435455) === 0 || rn(Ie, Be);
  }
  function Di(e, t) {
    var n = ie;
    ie |= 2;
    var r = Nd();
    (Ie !== e || Be !== t) && (Bt = null, yn(e, t));
    do
      try {
        qc();
        break;
      } catch (i) {
        Ld(e, i);
      }
    while (!0);
    if (Wa(), ie = n, Li.current = r, Ce !== null) throw Error(s(261));
    return Ie = null, Be = 0, Te;
  }
  function qc() {
    for (; Ce !== null; ) Td(Ce);
  }
  function Bc() {
    for (; Ce !== null && !uu(); ) Td(Ce);
  }
  function Td(e) {
    var t = Ad(e.alternate, e, at);
    e.memoizedProps = e.pendingProps, t === null ? Md(e) : Ce = t, El.current = null;
  }
  function Md(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Tc(n, t, at), n !== null) {
          Ce = n;
          return;
        }
      } else {
        if (n = Mc(n, t), n !== null) {
          n.flags &= 32767, Ce = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Te = 6, Ce = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Ce = t;
        return;
      }
      Ce = t = e;
    } while (t !== null);
    Te === 0 && (Te = 5);
  }
  function bn(e, t, n) {
    var r = ue, i = pt.transition;
    try {
      pt.transition = null, ue = 1, zc(e, t, n, r);
    } finally {
      pt.transition = i, ue = r;
    }
    return null;
  }
  function zc(e, t, n, r) {
    do
      Qn();
    while (tn !== null);
    if ((ie & 6) !== 0) throw Error(s(327));
    n = e.finishedWork;
    var i = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(s(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var a = n.lanes | n.childLanes;
    if (ku(e, a), e === Ie && (Ce = Ie = null, Be = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Mi || (Mi = !0, Dd(zr, function() {
      return Qn(), null;
    })), a = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || a) {
      a = pt.transition, pt.transition = null;
      var l = ue;
      ue = 1;
      var d = ie;
      ie |= 4, El.current = null, Ic(e, n), wd(n, e), lc(Ra), Qr = !!Ma, Ra = Ma = null, e.current = n, Ac(n), cu(), ie = d, ue = l, pt.transition = a;
    } else e.current = n;
    if (Mi && (Mi = !1, tn = e, Ri = i), a = e.pendingLanes, a === 0 && (en = null), mu(n.stateNode), Ze(e, $e()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, { componentStack: i.stack, digest: i.digest });
    if (Ti) throw Ti = !1, e = Pl, Pl = null, e;
    return (Ri & 1) !== 0 && e.tag !== 0 && Qn(), a = e.pendingLanes, (a & 1) !== 0 ? e === Cl ? Rr++ : (Rr = 0, Cl = e) : Rr = 0, Kt(), null;
  }
  function Qn() {
    if (tn !== null) {
      var e = bs(Ri), t = pt.transition, n = ue;
      try {
        if (pt.transition = null, ue = 16 > e ? 16 : e, tn === null) var r = !1;
        else {
          if (e = tn, tn = null, Ri = 0, (ie & 6) !== 0) throw Error(s(331));
          var i = ie;
          for (ie |= 4, z = e.current; z !== null; ) {
            var a = z, l = a.child;
            if ((z.flags & 16) !== 0) {
              var d = a.deletions;
              if (d !== null) {
                for (var m = 0; m < d.length; m++) {
                  var P = d[m];
                  for (z = P; z !== null; ) {
                    var T = z;
                    switch (T.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Nr(8, T, a);
                    }
                    var R = T.child;
                    if (R !== null) R.return = T, z = R;
                    else for (; z !== null; ) {
                      T = z;
                      var L = T.sibling, B = T.return;
                      if (hd(T), T === P) {
                        z = null;
                        break;
                      }
                      if (L !== null) {
                        L.return = B, z = L;
                        break;
                      }
                      z = B;
                    }
                  }
                }
                var j = a.alternate;
                if (j !== null) {
                  var H = j.child;
                  if (H !== null) {
                    j.child = null;
                    do {
                      var xe = H.sibling;
                      H.sibling = null, H = xe;
                    } while (H !== null);
                  }
                }
                z = a;
              }
            }
            if ((a.subtreeFlags & 2064) !== 0 && l !== null) l.return = a, z = l;
            else e: for (; z !== null; ) {
              if (a = z, (a.flags & 2048) !== 0) switch (a.tag) {
                case 0:
                case 11:
                case 15:
                  Nr(9, a, a.return);
              }
              var E = a.sibling;
              if (E !== null) {
                E.return = a.return, z = E;
                break e;
              }
              z = a.return;
            }
          }
          var y = e.current;
          for (z = y; z !== null; ) {
            l = z;
            var $ = l.child;
            if ((l.subtreeFlags & 2064) !== 0 && $ !== null) $.return = l, z = $;
            else e: for (l = y; z !== null; ) {
              if (d = z, (d.flags & 2048) !== 0) try {
                switch (d.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Ci(9, d);
                }
              } catch (U) {
                Se(d, d.return, U);
              }
              if (d === l) {
                z = null;
                break e;
              }
              var I = d.sibling;
              if (I !== null) {
                I.return = d.return, z = I;
                break e;
              }
              z = d.return;
            }
          }
          if (ie = i, Kt(), $t && typeof $t.onPostCommitFiberRoot == "function") try {
            $t.onPostCommitFiberRoot(Fr, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        ue = n, pt.transition = t;
      }
    }
    return !1;
  }
  function Rd(e, t, n) {
    t = Hn(n, t), t = Xo(e, t, 1), e = Zt(e, t, 1), t = Ve(), e !== null && (rr(e, 1, t), Ze(e, t));
  }
  function Se(e, t, n) {
    if (e.tag === 3) Rd(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Rd(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (en === null || !en.has(r))) {
          e = Hn(n, e), e = Zo(t, e, 1), t = Zt(t, e, 1), e = Ve(), t !== null && (rr(t, 1, e), Ze(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Fc(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Ve(), e.pingedLanes |= e.suspendedLanes & n, Ie === e && (Be & n) === n && (Te === 4 || Te === 3 && (Be & 130023424) === Be && 500 > $e() - xl ? yn(e, 0) : $l |= n), Ze(e, t);
  }
  function Id(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Hr, Hr <<= 1, (Hr & 130023424) === 0 && (Hr = 4194304)));
    var n = Ve();
    e = Dt(e, t), e !== null && (rr(e, t, n), Ze(e, n));
  }
  function jc(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Id(e, n);
  }
  function Hc(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, i = e.memoizedState;
        i !== null && (n = i.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(s(314));
    }
    r !== null && r.delete(t), Id(e, n);
  }
  var Ad;
  Ad = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Ge.current) Ke = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Ke = !1, Nc(e, t, n);
      Ke = (e.flags & 131072) !== 0;
    }
    else Ke = !1, ye && (t.flags & 1048576) !== 0 && mo(t, ci, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        xi(e, t), e = t.pendingProps;
        var i = An(t, ze.current);
        Fn(t, n), i = rl(null, t, r, e, i, n);
        var a = il();
        return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ye(r) ? (a = !0, oi(t)) : a = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, Ka(t), i.updater = Ei, t.stateNode = i, i._reactInternals = t, ul(t, r, e, n), t = ml(null, t, r, !0, a, n)) : (t.tag = 0, ye && a && za(t), Ue(null, t, i, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (xi(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = Vc(r), e = bt(r, e), i) {
            case 0:
              t = fl(null, t, r, e, n);
              break e;
            case 1:
              t = sd(null, t, r, e, n);
              break e;
            case 11:
              t = nd(null, t, r, e, n);
              break e;
            case 14:
              t = rd(null, t, r, bt(r.type, e), n);
              break e;
          }
          throw Error(s(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : bt(r, i), fl(e, t, r, i, n);
      case 1:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : bt(r, i), sd(e, t, r, i, n);
      case 3:
        e: {
          if (od(t), e === null) throw Error(s(387));
          r = t.pendingProps, a = t.memoizedState, i = a.element, So(e, t), hi(t, r, null, n);
          var l = t.memoizedState;
          if (r = l.element, a.isDehydrated) if (a = { element: r, isDehydrated: !1, cache: l.cache, pendingSuspenseBoundaries: l.pendingSuspenseBoundaries, transitions: l.transitions }, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
            i = Hn(Error(s(423)), t), t = dd(e, t, r, n, i);
            break e;
          } else if (r !== i) {
            i = Hn(Error(s(424)), t), t = dd(e, t, r, n, i);
            break e;
          } else for (it = Qt(t.stateNode.containerInfo.firstChild), rt = t, ye = !0, yt = null, n = _o(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (qn(), r === i) {
              t = qt(e, t, n);
              break e;
            }
            Ue(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return xo(t), e === null && Ha(t), r = t.type, i = t.pendingProps, a = e !== null ? e.memoizedProps : null, l = i.children, Ia(r, i) ? l = null : a !== null && Ia(r, a) && (t.flags |= 32), ld(e, t), Ue(e, t, l, n), t.child;
      case 6:
        return e === null && Ha(t), null;
      case 13:
        return ud(e, t, n);
      case 4:
        return Xa(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Bn(t, null, r, n) : Ue(e, t, r, n), t.child;
      case 11:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : bt(r, i), nd(e, t, r, i, n);
      case 7:
        return Ue(e, t, t.pendingProps, n), t.child;
      case 8:
        return Ue(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Ue(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, i = t.pendingProps, a = t.memoizedProps, l = i.value, me(mi, r._currentValue), r._currentValue = l, a !== null) if (ht(a.value, l)) {
            if (a.children === i.children && !Ge.current) {
              t = qt(e, t, n);
              break e;
            }
          } else for (a = t.child, a !== null && (a.return = t); a !== null; ) {
            var d = a.dependencies;
            if (d !== null) {
              l = a.child;
              for (var m = d.firstContext; m !== null; ) {
                if (m.context === r) {
                  if (a.tag === 1) {
                    m = Ot(-1, n & -n), m.tag = 2;
                    var P = a.updateQueue;
                    if (P !== null) {
                      P = P.shared;
                      var T = P.pending;
                      T === null ? m.next = m : (m.next = T.next, T.next = m), P.pending = m;
                    }
                  }
                  a.lanes |= n, m = a.alternate, m !== null && (m.lanes |= n), Ga(
                    a.return,
                    n,
                    t
                  ), d.lanes |= n;
                  break;
                }
                m = m.next;
              }
            } else if (a.tag === 10) l = a.type === t.type ? null : a.child;
            else if (a.tag === 18) {
              if (l = a.return, l === null) throw Error(s(341));
              l.lanes |= n, d = l.alternate, d !== null && (d.lanes |= n), Ga(l, n, t), l = a.sibling;
            } else l = a.child;
            if (l !== null) l.return = a;
            else for (l = a; l !== null; ) {
              if (l === t) {
                l = null;
                break;
              }
              if (a = l.sibling, a !== null) {
                a.return = l.return, l = a;
                break;
              }
              l = l.return;
            }
            a = l;
          }
          Ue(e, t, i.children, n), t = t.child;
        }
        return t;
      case 9:
        return i = t.type, r = t.pendingProps.children, Fn(t, n), i = ut(i), r = r(i), t.flags |= 1, Ue(e, t, r, n), t.child;
      case 14:
        return r = t.type, i = bt(r, t.pendingProps), i = bt(r.type, i), rd(e, t, r, i, n);
      case 15:
        return id(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : bt(r, i), xi(e, t), t.tag = 1, Ye(r) ? (e = !0, oi(t)) : e = !1, Fn(t, n), Yo(t, r, i), ul(t, r, i, n), ml(null, t, r, !0, e, n);
      case 19:
        return pd(e, t, n);
      case 22:
        return ad(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function Dd(e, t) {
    return ms(e, t);
  }
  function Uc(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ft(e, t, n, r) {
    return new Uc(e, t, n, r);
  }
  function Il(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Vc(e) {
    if (typeof e == "function") return Il(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === St) return 11;
      if (e === Et) return 14;
    }
    return 2;
  }
  function an(e, t) {
    var n = e.alternate;
    return n === null ? (n = ft(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Oi(e, t, n, r, i, a) {
    var l = 2;
    if (r = e, typeof e == "function") Il(e) && (l = 1);
    else if (typeof e == "string") l = 5;
    else e: switch (e) {
      case We:
        return kn(n.children, i, a, t);
      case st:
        l = 8, i |= 8;
        break;
      case zt:
        return e = ft(12, n, t, i | 2), e.elementType = zt, e.lanes = a, e;
      case et:
        return e = ft(13, n, t, i), e.elementType = et, e.lanes = a, e;
      case vt:
        return e = ft(19, n, t, i), e.elementType = vt, e.lanes = a, e;
      case we:
        return qi(n, i, a, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case Tt:
            l = 10;
            break e;
          case sn:
            l = 9;
            break e;
          case St:
            l = 11;
            break e;
          case Et:
            l = 14;
            break e;
          case Qe:
            l = 16, r = null;
            break e;
        }
        throw Error(s(130, e == null ? e : typeof e, ""));
    }
    return t = ft(l, n, t, i), t.elementType = e, t.type = r, t.lanes = a, t;
  }
  function kn(e, t, n, r) {
    return e = ft(7, e, r, t), e.lanes = n, e;
  }
  function qi(e, t, n, r) {
    return e = ft(22, e, r, t), e.elementType = we, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Al(e, t, n) {
    return e = ft(6, e, null, t), e.lanes = n, e;
  }
  function Dl(e, t, n) {
    return t = ft(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Wc(e, t, n, r, i) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = da(0), this.expirationTimes = da(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = da(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
  }
  function Ol(e, t, n, r, i, a, l, d, m) {
    return e = new Wc(e, t, n, d, m), t === 1 ? (t = 1, a === !0 && (t |= 8)) : t = 0, a = ft(3, null, null, t), e.current = a, a.stateNode = e, a.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ka(a), e;
  }
  function Qc(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Le, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Od(e) {
    if (!e) return Yt;
    e = e._reactInternals;
    e: {
      if (on(e) !== e || e.tag !== 1) throw Error(s(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Ye(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(s(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (Ye(n)) return co(e, n, t);
    }
    return t;
  }
  function qd(e, t, n, r, i, a, l, d, m) {
    return e = Ol(n, r, !0, e, i, a, l, d, m), e.context = Od(null), n = e.current, r = Ve(), i = nn(n), a = Ot(r, i), a.callback = t ?? null, Zt(n, a, i), e.current.lanes = i, rr(e, i, r), Ze(e, r), e;
  }
  function Bi(e, t, n, r) {
    var i = t.current, a = Ve(), l = nn(i);
    return n = Od(n), t.context === null ? t.context = n : t.pendingContext = n, t = Ot(a, l), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Zt(i, t, l), e !== null && (wt(e, i, l, a), gi(e, i, l)), l;
  }
  function zi(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Bd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ql(e, t) {
    Bd(e, t), (e = e.alternate) && Bd(e, t);
  }
  function Gc() {
    return null;
  }
  var zd = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Bl(e) {
    this._internalRoot = e;
  }
  Fi.prototype.render = Bl.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    Bi(e, t, null, null);
  }, Fi.prototype.unmount = Bl.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      hn(function() {
        Bi(null, e, null, null);
      }), t[Mt] = null;
    }
  };
  function Fi(e) {
    this._internalRoot = e;
  }
  Fi.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = ws();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Ut.length && t !== 0 && t < Ut[n].priority; n++) ;
      Ut.splice(n, 0, e), n === 0 && $s(e);
    }
  };
  function zl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function ji(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Fd() {
  }
  function Yc(e, t, n, r, i) {
    if (i) {
      if (typeof r == "function") {
        var a = r;
        r = function() {
          var P = zi(l);
          a.call(P);
        };
      }
      var l = qd(t, r, e, 0, null, !1, !1, "", Fd);
      return e._reactRootContainer = l, e[Mt] = l.current, hr(e.nodeType === 8 ? e.parentNode : e), hn(), l;
    }
    for (; i = e.lastChild; ) e.removeChild(i);
    if (typeof r == "function") {
      var d = r;
      r = function() {
        var P = zi(m);
        d.call(P);
      };
    }
    var m = Ol(e, 0, !1, null, null, !1, !1, "", Fd);
    return e._reactRootContainer = m, e[Mt] = m.current, hr(e.nodeType === 8 ? e.parentNode : e), hn(function() {
      Bi(t, m, n, r);
    }), m;
  }
  function Hi(e, t, n, r, i) {
    var a = n._reactRootContainer;
    if (a) {
      var l = a;
      if (typeof i == "function") {
        var d = i;
        i = function() {
          var m = zi(l);
          d.call(m);
        };
      }
      Bi(t, l, e, i);
    } else l = Yc(n, t, e, i, r);
    return zi(l);
  }
  ks = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = nr(t.pendingLanes);
          n !== 0 && (ua(t, n | 1), Ze(t, $e()), (ie & 6) === 0 && (Wn = $e() + 500, Kt()));
        }
        break;
      case 13:
        hn(function() {
          var r = Dt(e, 1);
          if (r !== null) {
            var i = Ve();
            wt(r, e, 1, i);
          }
        }), ql(e, 1);
    }
  }, ca = function(e) {
    if (e.tag === 13) {
      var t = Dt(e, 134217728);
      if (t !== null) {
        var n = Ve();
        wt(t, e, 134217728, n);
      }
      ql(e, 134217728);
    }
  }, _s = function(e) {
    if (e.tag === 13) {
      var t = nn(e), n = Dt(e, t);
      if (n !== null) {
        var r = Ve();
        wt(n, e, t, r);
      }
      ql(e, t);
    }
  }, ws = function() {
    return ue;
  }, Ss = function(e, t) {
    var n = ue;
    try {
      return ue = e, t();
    } finally {
      ue = n;
    }
  }, ra = function(e, t, n) {
    switch (t) {
      case "input":
        if (Yi(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var i = li(r);
              if (!i) throw Error(s(90));
              Ql(r), Yi(r, i);
            }
          }
        }
        break;
      case "textarea":
        Zl(e, n);
        break;
      case "select":
        t = n.value, t != null && Sn(e, !!n.multiple, t, !1);
    }
  }, ss = Tl, os = hn;
  var Kc = { usingClientEntryPoint: !1, Events: [kr, Rn, li, as, ls, Tl] }, Ir = { findFiberByHostInstance: dn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Xc = { bundleType: Ir.bundleType, version: Ir.version, rendererPackageName: Ir.rendererPackageName, rendererConfig: Ir.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: pe.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = ps(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Ir.findFiberByHostInstance || Gc, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ui = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ui.isDisabled && Ui.supportsFiber) try {
      Fr = Ui.inject(Xc), $t = Ui;
    } catch {
    }
  }
  return Je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Kc, Je.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!zl(t)) throw Error(s(200));
    return Qc(e, t, null, n);
  }, Je.createRoot = function(e, t) {
    if (!zl(e)) throw Error(s(299));
    var n = !1, r = "", i = zd;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Ol(e, 1, !1, null, null, n, !1, r, i), e[Mt] = t.current, hr(e.nodeType === 8 ? e.parentNode : e), new Bl(t);
  }, Je.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = ps(t), e = e === null ? null : e.stateNode, e;
  }, Je.flushSync = function(e) {
    return hn(e);
  }, Je.hydrate = function(e, t, n) {
    if (!ji(t)) throw Error(s(200));
    return Hi(null, e, t, !0, n);
  }, Je.hydrateRoot = function(e, t, n) {
    if (!zl(e)) throw Error(s(405));
    var r = n != null && n.hydratedSources || null, i = !1, a = "", l = zd;
    if (n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (a = n.identifierPrefix), n.onRecoverableError !== void 0 && (l = n.onRecoverableError)), t = qd(t, null, e, 1, n ?? null, i, !1, a, l), e[Mt] = t.current, hr(e), r) for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(
      n,
      i
    );
    return new Fi(t);
  }, Je.render = function(e, t, n) {
    if (!ji(t)) throw Error(s(200));
    return Hi(null, e, t, !1, n);
  }, Je.unmountComponentAtNode = function(e) {
    if (!ji(e)) throw Error(s(40));
    return e._reactRootContainer ? (hn(function() {
      Hi(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Mt] = null;
      });
    }), !0) : !1;
  }, Je.unstable_batchedUpdates = Tl, Je.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!ji(n)) throw Error(s(200));
    if (e == null || e._reactInternals === void 0) throw Error(s(38));
    return Hi(e, t, n, !1, r);
  }, Je.version = "18.3.1-next-f1338f8080-20240426", Je;
}
var Qd;
function ip() {
  if (Qd) return jl.exports;
  Qd = 1;
  function p() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(p);
      } catch (b) {
        console.error(b);
      }
  }
  return p(), jl.exports = rp(), jl.exports;
}
var Gd;
function ap() {
  if (Gd) return Vi;
  Gd = 1;
  var p = ip();
  return Vi.createRoot = p.createRoot, Vi.hydrateRoot = p.hydrateRoot, Vi;
}
var lp = ap();
const Q = {
  user: null,
  profiles: {},
  verifications: [],
  unreadNotifications: 0,
  publicSettings: {
    platform_title: "AutoSphere Lifecycle Prototype",
    inspection_fee_car: 1499,
    inspection_fee_bike: 699,
    parts_commission_rate: 0.05,
    inspection_commission_rate: 0.15
  }
};
async function D(p, b = {}) {
  const s = {
    credentials: "same-origin",
    headers: {},
    ...b
  };
  s.body && !(s.body instanceof FormData) && (s.headers["Content-Type"] = "application/json", typeof s.body != "string" && (s.body = JSON.stringify(s.body)));
  const x = await fetch(p, s), u = x.headers.get("content-type") || "";
  let f = null;
  if (u.includes("application/json") ? f = await x.json() : x.ok || (f = { detail: await x.text() }), !x.ok) {
    const c = sp(f, x.status), g = new Error(c);
    throw g.status = x.status, g.data = f, g;
  }
  return f;
}
function sp(p, b) {
  return p ? typeof p.detail == "string" ? p.detail : Array.isArray(p.detail) ? p.detail.map((s) => {
    const x = Array.isArray(s.loc) ? s.loc.slice(1).join(".") : "";
    return x ? `${x}: ${s.msg}` : s.msg;
  }).join(" | ") : `Request failed (HTTP ${b})` : `Request failed (HTTP ${b})`;
}
async function wn(p, b, s = null, x = null) {
  const u = new FormData();
  return u.append("file", p), u.append("visibility", b), s && u.append("access_scope_type", s), x && u.append("access_scope_id", String(x)), D("/api/files/upload", { method: "POST", body: u });
}
async function _n() {
  try {
    const p = await D("/api/orders/settings/public");
    Q.publicSettings = p;
  } catch {
  }
  try {
    const p = await D("/api/auth/me");
    Q.user = p.user, Q.profiles = p.profiles || {}, Q.verifications = p.verifications || [], Q.unreadNotifications = p.unread_notifications || 0;
  } catch {
    Q.user = null, Q.profiles = {}, Q.verifications = [], Q.unreadNotifications = 0;
  }
}
function Me(...p) {
  return !Q.user || !Array.isArray(Q.user.roles) ? !1 : p.some((b) => Q.user.roles.includes(b));
}
const op = {
  identity_verified: "Identity verified",
  vehicle_documents_reviewed: "Vehicle documents reviewed",
  ownership_evidence_reviewed: "Ownership evidence reviewed",
  business_verified: "Business verified",
  address_reviewed: "Address reviewed",
  authorized_dealer: "Authorized dealer"
}, Jd = "autosphere_favorites_v1";
function eu() {
  try {
    const p = localStorage.getItem(Jd), b = p ? JSON.parse(p) : [];
    return Array.isArray(b) ? b.map(Number) : [];
  } catch {
    return [];
  }
}
function dp(p) {
  const b = Number(p), s = new Set(eu());
  let x = !1;
  s.has(b) ? s.delete(b) : (s.add(b), x = !0);
  try {
    localStorage.setItem(Jd, JSON.stringify([...s]));
  } catch {
  }
  return x;
}
function o(p) {
  return p == null ? "" : String(p).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function Vl(p, b = "") {
  const s = String(p ?? ""), x = String(b || "").trim();
  if (!x) return o(s);
  const u = s.toLowerCase().indexOf(x.toLowerCase());
  if (u === -1) return o(s);
  const f = s.slice(0, u), c = s.slice(u, u + x.length), g = s.slice(u + x.length);
  return `${o(f)}<mark class="hs-mark">${o(c)}</mark>${o(g)}`;
}
function J(p) {
  return p == null || Number.isNaN(Number(p)) ? "—" : "₹" + Number(p).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}
function Nt(p) {
  return p == null ? "—" : Number(p).toLocaleString("en-IN") + " km";
}
function lt(p) {
  return p ? String(p).slice(0, 10) : "—";
}
function be(p, b = "info", s = "•") {
  return `<span class="badge badge-${o(b)}"><span aria-hidden="true">${o(s)}</span> ${o(p)}</span>`;
}
function Ee(p) {
  const b = String(p || "").toLowerCase();
  return ["approved", "completed", "confirmed_fit", "confirmed_simulated", "simulated_paid", "simulated_settled", "buy", "good", "valid", "accepted", "resolved"].includes(b) ? be(b.replaceAll("_", " "), "success", "✓") : ["pending_review", "pending", "due_soon", "negotiate", "fair", "attention", "possible_match", "quoted", "countered", "expiring_soon", "in_progress", "assigned", "partner_accepted", "scheduled", "submitted", "reopened"].includes(b) ? be(b.replaceAll("_", " "), "warn", "◐") : ["rejected", "avoid", "overdue", "expired", "critical", "cancelled", "partner_rejected", "blocked", "revoked", "attention_required", "revision_required"].includes(b) ? be(b.replaceAll("_", " "), "danger", "!") : be(b.replaceAll("_", " "), "info", "•");
}
function tu(p = []) {
  return !p || p.length === 0 ? be("No verified badges yet", "warn", "○") : p.map((b) => be(op[b] || b.replaceAll("_", " "), "success", "✓")).join(" ");
}
function nu(p) {
  return p === "bike" ? `
      <svg width="160" height="86" viewBox="0 0 120 72" fill="none" aria-hidden="true">
        <circle cx="28" cy="50" r="14" stroke="rgba(244,245,242,0.45)" stroke-width="3.2"/>
        <circle cx="92" cy="50" r="14" stroke="rgba(244,245,242,0.45)" stroke-width="3.2"/>
        <path d="M28 50L48 28H72L92 50M54 28L46 18H36M72 28L78 18H88" stroke="#e7ef98" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>` : `
    <svg width="180" height="86" viewBox="0 0 136 72" fill="none" aria-hidden="true">
      <path d="M18 44L30 24C33 20 38 18 44 18H88C94 18 99 20 103 25L116 40L122 44V52H110H26H16V46L18 44Z" stroke="#e7ef98" stroke-width="2.8" fill="rgba(255,255,255,0.04)"/>
      <circle cx="38" cy="52" r="10" fill="#171a19" stroke="rgba(244,245,242,0.5)" stroke-width="3.2"/>
      <circle cx="98" cy="52" r="10" fill="#171a19" stroke="rgba(244,245,242,0.5)" stroke-width="3.2"/>
    </svg>`;
}
function Yn(p, b = {}) {
  var k, M, V;
  const { highlightQuery: s = "", extraClass: x = "" } = b, u = p.vehicle, f = p.gallery && p.gallery.length ? `<img src="${o(p.gallery[0].url)}" alt="${o(u.year + " " + u.make + " " + u.model)}" loading="lazy" />` : nu(u.category), g = eu().includes(Number(p.id)), h = ((k = p.seller) == null ? void 0 : k.verified_badges) || [], _ = h.length ? `${h.length} verified check${h.length > 1 ? "s" : ""}` : ((M = p.seller) == null ? void 0 : M.seller_type) === "dealer" ? "Dealer listing" : "Private owner", v = p.approved_inspection ? `<span class="badge-360 is-ppi" title="Approved PPI Report">✓ PPI ${o(p.approved_inspection.recommendation)}</span>` : "", C = p.is_demo ? '<span class="badge-360 is-demo">DEMO</span>' : "";
  return `
    <article class="other-card ${o(x)}" data-listing-id="${p.id}">
      <div class="other-photo">${f}</div>
      <div class="other-body essai-carte">
        <div class="essai-tete">
          <div class="essai-titre">
            <h3>
              <a class="card-link" href="/listings/${p.id}" data-link>
                ${Vl(`${u.make} ${u.model}`, s)}
              </a>
            </h3>
            <p class="essai-lieu">
              <span>${Vl(u.city || "India", s)}${u.variant ? ` · ${Vl(u.variant, s)}` : ""}</span>
              ${v}
              ${C}
            </p>
          </div>
          <div class="card-actions">
            <button
              type="button"
              class="card-act card-signet"
              data-fav-id="${p.id}"
              aria-label="Save to favorites"
              aria-pressed="${g ? "true" : "false"}"
              title="${g ? "Saved" : "Save vehicle"}"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3.2l2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6-4.4-4.3 6.1-.9z"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="other-infos">
          <dl>
            <div><dd>${o(u.year)}</dd><dt>Year</dt></div>
            <div><dd>${Nt(u.odometer_km)}</dd><dt>Odometer</dt></div>
            <div><dd>${o(u.fuel_type)} · ${o(u.transmission)}</dd><dt>Powertrain</dt></div>
            <div><dd>${o(_)}</dd><dt>Verification</dt></div>
          </dl>

          <div class="essai-pied">
            <div>
              <p class="other-price">${J(p.asking_price)}</p>
              <span class="small-text muted">${p.negotiable ? "Negotiable" : "Fixed price"} · ${o(((V = p.seller) == null ? void 0 : V.display_name) || "Seller")}</span>
            </div>
            <a class="card-contact" href="/listings/${p.id}" data-link>Inspect</a>
          </div>
        </div>
      </div>
    </article>`;
}
function up(p) {
  return p ? Yn(p, { extraClass: "une-card" }) : "";
}
function Gn(p) {
  p && p.querySelectorAll("[data-fav-id]").forEach((b) => {
    b.addEventListener("click", (s) => {
      s.preventDefault(), s.stopPropagation();
      const x = dp(b.dataset.favId);
      b.setAttribute("aria-pressed", x ? "true" : "false"), b.title = x ? "Saved" : "Save vehicle", A(x ? "Added to saved vehicles." : "Removed from saved vehicles.", "info");
    });
  });
}
function cp(p = "car", b = "") {
  const s = [
    { id: "engine", label: "Engine", x: 65, y: 55, w: 72, h: 42 },
    { id: "filters_fluids", label: "Filters & Fluids", x: 148, y: 55, w: 86, h: 42 },
    { id: "transmission", label: "Transmission", x: 245, y: 55, w: 85, h: 42 },
    { id: "brakes", label: "Brakes", x: 65, y: 112, w: 78, h: 42 },
    { id: "suspension", label: "Suspension", x: 155, y: 112, w: 86, h: 42 },
    { id: "electrical", label: "Electrical", x: 252, y: 112, w: 78, h: 42 },
    { id: "body", label: "Body & Exterior", x: 342, y: 82, w: 92, h: 46 }
  ], x = p === "bike" ? "Interactive Motorcycle System Explorer" : "Interactive Car System Explorer", u = s.map((f) => {
    const c = b === f.id;
    return `
        <g class="diagram-zone ${c ? "active" : ""}" data-zone="${f.id}" tabindex="0" role="button" aria-label="Filter ${f.label} parts">
          <rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" rx="8"
                fill="${c ? "rgba(231,239,152,0.16)" : "#1c211e"}"
                stroke="${c ? "#e7ef98" : "rgba(255,255,255,0.22)"}" stroke-width="${c ? "2" : "1.2"}"/>
          <text x="${f.x + f.w / 2}" y="${f.y + f.h / 2 + 4}" text-anchor="middle" font-size="11" font-weight="500" fill="${c ? "#e7ef98" : "#f4f5f2"}">${f.label}</text>
        </g>`;
  }).join("");
  return `
    <div class="diagram-box">
      <div class="flex-between" style="margin-bottom:10px;">
        <strong style="color:#ffffff;">${o(x)}</strong>
        <button type="button" class="btn btn-ghost btn-sm" data-zone="">Clear zone filter</button>
      </div>
      <svg viewBox="0 0 460 180" width="100%" style="max-height:205px;display:block;background:#121513;border-radius:10px;border:1px solid rgba(255,255,255,0.12);" role="img" aria-label="${o(x)}">
        <rect x="20" y="25" width="420" height="140" rx="22" fill="#171a19" stroke="rgba(255,255,255,0.18)" stroke-dasharray="5 4"/>
        <text x="230" y="42" text-anchor="middle" font-size="10.5" letter-spacing="1.2" fill="#9ba19d">${p === "bike" ? "2-WHEELER SYSTEM ZONES (CLICK TO FILTER)" : "4-WHEELER SYSTEM ZONES (CLICK TO FILTER)"}</text>
        ${u}
      </svg>
    </div>`;
}
function pp(p = {}) {
  const b = Object.entries(p);
  if (!b.length)
    return '<p class="small-text muted">No expense records logged yet to chart.</p>';
  const s = Math.max(...b.map(([, f]) => Number(f)), 1), x = b.map(([f, c], g) => {
    const h = g * 32 + 12, _ = Math.max(10, Math.round(Number(c) / s * 210));
    return `
        <text x="4" y="${h + 14}" font-size="11" fill="#9ba19d" font-weight="500">${o(f.toUpperCase())}</text>
        <rect x="108" y="${h}" width="${_}" height="18" rx="4" fill="#e7ef98"/>
        <text x="${116 + _}" y="${h + 13}" font-size="11" fill="#f4f5f2" font-weight="500">${o(J(c))}</text>`;
  }).join("");
  return `<svg viewBox="0 0 420 ${b.length * 32 + 18}" width="100%" role="img" aria-label="Ownership expense breakdown chart">${x}</svg>`;
}
function A(p, b = "info") {
  const s = document.getElementById("toast-region");
  if (!s) return;
  const x = document.createElement("div");
  x.className = `toast ${b}`, x.textContent = p, s.appendChild(x), setTimeout(() => {
    x.remove();
  }, 4200);
}
function De(p, b, s = null) {
  const x = document.getElementById("modal-root"), u = document.getElementById("modal-title"), f = document.getElementById("modal-body");
  !x || !u || !f || (u.textContent = p, f.innerHTML = b, x.classList.remove("hidden"), s && s(f));
}
function Oe() {
  const p = document.getElementById("modal-root");
  p && p.classList.add("hidden");
}
function mt(p, b, s = "") {
  return `
    <div class="state-box">
      <h3 class="h3">${o(p)}</h3>
      <p class="muted">${o(b)}</p>
      ${s}
    </div>`;
}
function Qi(p) {
  return `
    <div class="alert alert-danger">
      <h2 class="h3">Permission Denied</h2>
      <p>Your account does not currently have access to this workspace (requires: <strong>${o(p)}</strong>).</p>
      <a href="/account" data-link class="btn btn-secondary btn-sm">Go to Account</a>
    </div>`;
}
async function Wi(p, b) {
  if (!Q.user) {
    let g = "";
    try {
      const h = await D("/api/auth/demo-accounts");
      h.enabled && h.accounts.length && (g = `
          <div class="card section-block">
            <div class="flex-between">
              <h2 class="h3">Seeded Demo Prototype Accounts (Click Email to Pre-fill)</h2>
              ${be("DEMO METADATA ONLY", "demo", "◈")}
            </div>
            <p class="small-text muted">Passwords are never embedded in source code; use the local password configured when running <code>scripts/seed_demo.py</code>.</p>
            <div class="flex-row" style="margin-top:8px;">
              ${h.accounts.map(
        (_) => `<button type="button" class="btn btn-secondary btn-sm demo-fill-btn" data-email="${o(_.email)}">
                    ${o(_.full_name)} (${o(_.roles.join(", "))})
                  </button>`
      ).join("")}
            </div>
          </div>`);
    } catch {
      g = "";
    }
    p.innerHTML = `
      <div class="page-header-editorial">
        <div>
          <span class="eyebrow-label"><span class="status-dot"></span> Identity &amp; Role Access</span>
          <h1 class="h1" style="margin-top:10px;">Account Sign In or Registration</h1>
          <p class="muted">Access your garage, inspection bookings, reverse auctions, messages, and role dashboards.</p>
        </div>
      </div>
      ${g}
      <div class="grid grid-2">
        <form id="login-form" class="card form-grid">
          <h2 class="h2 full">Sign In</h2>
          <div class="field full"><label for="login-email">Email</label><input id="login-email" name="email" type="email" required /></div>
          <div class="field full"><label for="login-pass">Password</label><input id="login-pass" name="password" type="password" required /></div>
          <div class="field full"><button type="submit" class="btn btn-primary">Sign In</button></div>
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
          <div class="field full"><button type="submit" class="btn btn-secondary">Register Account</button></div>
        </form>
      </div>
    `, p.querySelectorAll(".demo-fill-btn").forEach((h) => {
      h.addEventListener("click", () => {
        document.getElementById("login-email").value = h.dataset.email, document.getElementById("login-pass").focus();
      });
    }), document.getElementById("login-form").addEventListener("submit", async (h) => {
      h.preventDefault();
      const _ = new FormData(h.target);
      try {
        await D("/api/auth/login", {
          method: "POST",
          body: { email: _.get("email"), password: _.get("password") }
        }), await _n(), b(), A("Signed in successfully!", "success"), window.appNavigate("/account");
      } catch (v) {
        A(v.message, "error");
      }
    }), document.getElementById("register-form").addEventListener("submit", async (h) => {
      h.preventDefault();
      const _ = new FormData(h.target);
      try {
        await D("/api/auth/register", {
          method: "POST",
          body: {
            full_name: _.get("full_name"),
            email: _.get("email"),
            password: _.get("password"),
            role: _.get("role"),
            city: _.get("city") || null,
            state: _.get("state") || null,
            phone: _.get("phone") || null
          }
        }), await _n(), b(), A("Account created and signed in!", "success"), window.appNavigate("/account");
      } catch (v) {
        A(v.message, "error");
      }
    });
    return;
  }
  const s = Q.user, x = Q.profiles.garage_partner, u = Q.profiles.dealer;
  let f = [], c = [];
  try {
    const [g, h] = await Promise.all([
      D("/api/orders"),
      D("/api/auth/notifications")
    ]);
    f = g.orders || [], c = h.notifications || [];
  } catch {
  }
  p.innerHTML = `
    <div class="flex-between section-block">
      <div>
        <h1 class="h1">${o(s.full_name)}</h1>
        <p class="muted">${o(s.email)} • Roles: ${s.roles.map((g) => be(g, "info", "•")).join(" ")}</p>
        <div class="flex-row">${tu(s.verified_badges)}</div>
      </div>
      <button type="button" id="btn-logout" class="btn btn-secondary">Sign Out</button>
    </div>

    <div class="grid grid-2 section-block">
      <form id="profile-form" class="card form-grid">
        <h2 class="h2 full">Profile &amp; Partner Capabilities</h2>
        <div class="field"><label>Full Name</label><input name="full_name" value="${o(s.full_name)}" required /></div>
        <div class="field"><label>City</label><input name="city" value="${o(s.city || "")}" /></div>
        <div class="field"><label>State</label><input name="state" value="${o(s.state || "")}" /></div>
        <div class="field"><label>Update Phone (masked)</label><input name="phone" placeholder="Leave blank to keep ${o(s.phone_masked || "unset")}" /></div>
        ${u ? `
          <div class="field"><label>Business Name</label><input name="business_name" value="${o(u.business_name)}" /></div>
          <div class="field"><label>GSTIN Reference</label><input name="gstin_ref" value="${o(u.gstin_ref || "")}" /></div>
        ` : ""}
        ${x ? `
          <div class="field"><label>Workshop Name</label><input name="workshop_name" value="${o(x.workshop_name)}" /></div>
          <div class="field">
            <label>Availability</label>
            <select name="availability_status">
              <option value="available" ${x.availability_status === "available" ? "selected" : ""}>Available</option>
              <option value="busy" ${x.availability_status === "busy" ? "selected" : ""}>Busy</option>
              <option value="unavailable" ${x.availability_status === "unavailable" ? "selected" : ""}>Unavailable</option>
            </select>
          </div>
          <div class="field"><label>Capabilities (comma-separated)</label><input name="capabilities" value="${o(JSON.parse(x.capabilities_json || "[]").join(", "))}" /></div>
          <div class="field"><label>Service Areas (comma-separated)</label><input name="service_areas" value="${o(JSON.parse(x.service_areas_json || "[]").join(", "))}" /></div>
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
          ${Q.verifications.map((g) => `<div class="small-text">${o(g.badge_type)} — ${Ee(g.status)} ${g.review_notes ? `(${o(g.review_notes)})` : ""}</div>`).join("") || '<p class="small-text muted">None submitted yet.</p>'}
        </div>
      </form>
    </div>

    <div class="grid grid-2">
      <div class="card">
        <h2 class="h3">Simulated Orders &amp; Hybrid Payment Records</h2>
        <p class="small-text muted">All orders and payment entries below are academic prototype simulations.</p>
        ${f.length ? `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Order</th><th>Type</th><th>Total</th><th>Status</th><th>Simulated Ref</th></tr></thead>
              <tbody>
                ${f.map(
    (g) => `
                  <tr>
                    <td>#${g.id} • ${o(g.item_summary)}</td>
                    <td>${o(g.order_type)}</td>
                    <td class="tabular">${J(g.total_amount)}</td>
                    <td>${Ee(g.order_status)}</td>
                    <td class="mono-tag">${o(g.payment_record ? g.payment_record.simulated_ref : "—")}</td>
                  </tr>`
  ).join("")}
              </tbody>
            </table>
          </div>` : '<p class="small-text muted">No orders recorded yet.</p>'}
      </div>

      <div class="card">
        <h2 class="h3">Notifications (${Q.unreadNotifications} unread)</h2>
        ${c.length ? `
          <div class="stack">
            ${c.slice(0, 10).map(
    (g) => `
              <div class="flex-between" style="border-top:1px solid var(--border);padding-top:6px;">
                <div>
                  <strong>${o(g.title)}</strong>
                  <div class="small-text muted">${o(g.body)} • ${lt(g.created_at)}</div>
                </div>
                ${g.is_read ? '<span class="small-text muted">Read</span>' : `<button type="button" class="btn btn-ghost btn-sm mark-read-btn" data-id="${g.id}">Mark Read</button>`}
              </div>`
  ).join("")}
          </div>` : '<p class="small-text muted">No notifications.</p>'}
      </div>
    </div>
  `, document.getElementById("btn-logout").addEventListener("click", async () => {
    await D("/api/auth/logout", { method: "POST" }), await _n(), b(), A("Signed out.", "info"), window.appNavigate("/");
  }), document.getElementById("profile-form").addEventListener("submit", async (g) => {
    g.preventDefault();
    const h = new FormData(g.target), _ = {
      full_name: h.get("full_name"),
      city: h.get("city") || null,
      state: h.get("state") || null,
      phone: h.get("phone") || null,
      business_name: h.get("business_name") || null,
      gstin_ref: h.get("gstin_ref") || null,
      workshop_name: h.get("workshop_name") || null,
      availability_status: h.get("availability_status") || null,
      capabilities: h.get("capabilities") ? String(h.get("capabilities")).split(",").map((v) => v.trim()).filter(Boolean) : null,
      service_areas: h.get("service_areas") ? String(h.get("service_areas")).split(",").map((v) => v.trim()).filter(Boolean) : null
    };
    await D("/api/auth/profile", { method: "PUT", body: _ }), await _n(), b(), A("Profile updated!", "success"), Wi(p, b);
  }), document.getElementById("verif-form").addEventListener("submit", async (g) => {
    g.preventDefault();
    const h = new FormData(g.target), _ = document.getElementById("verif-file");
    try {
      let v = null;
      _.files && _.files[0] && (v = (await wn(_.files[0], "private_doc", "verification")).file.id), await D("/api/auth/verifications", {
        method: "POST",
        body: { badge_type: h.get("badge_type"), evidence_note: h.get("evidence_note"), evidence_file_id: v }
      }), await _n(), A("Verification submitted for admin review!", "success"), Wi(p, b);
    } catch (v) {
      A(v.message, "error");
    }
  }), p.querySelectorAll(".mark-read-btn").forEach((g) => {
    g.addEventListener("click", async () => {
      await D(`/api/auth/notifications/${g.dataset.id}/read`, { method: "POST" }), await _n(), b(), Wi(p, b);
    });
  });
}
function fp(p) {
  const b = new Date(p).getTime() - Date.now();
  if (b <= 0) return "Expired";
  const s = Math.floor(b / 36e5), x = Math.floor(b % 36e5 / 6e4);
  return `${s}h ${x}m remaining`;
}
async function mp(p) {
  if (!Q.user) {
    p.innerHTML = mt(
      "Sign in to use Reverse Auction (Buyer Request / Seller Quotation)",
      "Post a spare-part requirement for your vehicle, receive competing quotations from parts sellers, counteroffer, and create a clearly labelled simulated order.",
      '<a href="/account" data-link class="btn btn-primary">Sign In</a>'
    );
    return;
  }
  const b = Me("parts_seller", "admin");
  let s = [];
  try {
    s = (await D("/api/garage/vehicles")).vehicles || [];
  } catch {
    s = [];
  }
  p.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Buyer Requests &amp; Competing Quotes</span>
        <h1 class="h1" style="margin-top:10px;">Reverse Auction</h1>
        <p class="muted">Buyers submit part requirements; verified parts sellers compete with quotations, warranty, and delivery terms.</p>
      </div>
      <div class="flex-row">
        <button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="mine">My Part Requests</button>
        ${b ? '<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="matching">Matching Open Requests (Seller)</button>' : ""}
        <button type="button" id="btn-new-part-req" class="btn btn-primary">+ Post Part Request</button>
      </div>
    </div>

    <div class="alert alert-demo small-text section-block">
      <strong>Simulated Order Policy:</strong> Accepting a quotation requires explicit confirmation and creates a clearly labelled
      <strong>SIMULATED ORDER</strong> for academic prototype demonstration. No real funds are transferred.
    </div>

    <div id="ra-list" class="stack"><div class="spinner"></div></div>
  `;
  let x = b && !Me("customer") ? "matching" : "mine";
  const u = async () => {
    const f = document.getElementById("ra-list");
    try {
      const c = await D(`/api/reverse-auction/requests?scope=${x}`);
      if (!c.requests.length) {
        f.innerHTML = mt("No part requests in this view", "Post a new part request to invite seller quotations.");
        return;
      }
      f.innerHTML = c.requests.map((g) => {
        const h = g.buyer_id === Q.user.id, _ = b && !h && ["open", "quoted", "reopened"].includes(g.status), v = h && ["open", "quoted", "expired"].includes(g.status);
        return `
          <article class="card">
            <div class="flex-between">
              <div>
                <h2 class="h2">#${g.id} • ${o(g.part_name)} (Qty: ${g.quantity})</h2>
                <p class="small-text muted">
                  Vehicle: ${o(g.year)} ${o(g.make)} ${o(g.model)} ${o(g.variant || "")} (${o(g.vehicle_category)})
                  ${g.oem_number ? `• OEM: <code>${o(g.oem_number)}</code>` : ""}
                  • Condition Pref: ${o(g.condition_pref)} • Location: ${o(g.location)}
                </p>
              </div>
              <div style="text-align:right;">
                ${Ee(g.status)}
                <div class="small-text muted" style="margin-top:4px;">⏱ ${o(fp(g.expires_at))}</div>
                ${g.budget_max ? `<div class="small-text">Target Budget: ${J(g.budget_max)}</div>` : ""}
              </div>
            </div>
            ${g.notes ? `<p class="small-text">${o(g.notes)}</p>` : ""}

            <div class="flex-row" style="margin:8px 0;">
              ${_ ? `<button type="button" class="btn btn-primary btn-sm quote-btn" data-req-id="${g.id}">Submit Seller Quotation</button>` : ""}
              ${v ? `<button type="button" class="btn btn-secondary btn-sm reopen-btn" data-req-id="${g.id}">↻ Reopen Request (+72h)</button>` : ""}
            </div>

            ${g.quotations.length ? `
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
                    ${g.quotations.map((C) => {
          const k = (h || C.seller_id === Q.user.id) && ["open", "quoted", "reopened"].includes(g.status), M = h && ["open", "quoted", "reopened"].includes(g.status);
          return `
                        <tr>
                          <td>
                            <strong>${o(C.seller_name)}</strong>
                            <div class="small-text muted">${o(C.seller_city || "")} • ★ ${Number(C.seller_rating || 0).toFixed(1)} (${C.seller_completed_orders} orders)</div>
                          </td>
                          <td>
                            ${be(C.fitment_label, C.fitment_confidence === "confirmed_fit" ? "success" : "warn", "•")}
                            <div class="small-text muted">${o(C.condition.replaceAll("_", " "))}</div>
                          </td>
                          <td class="tabular">
                            Unit: ${J(C.effective_unit_price)}<br/>
                            Delivery: ${J(C.delivery_fee)}<br/>
                            <strong>Total: ${J(C.effective_total)}</strong>
                          </td>
                          <td class="small-text">${o(C.warranty_terms)}<div class="muted">${C.delivery_days} day(s)</div></td>
                          <td>
                            ${Ee(C.status)}
                            ${C.counter_offers.map((V) => `<div class="small-text muted">${o(V.sender_role)}: ${J(V.proposed_price)} (${o(V.status)})</div>`).join("")}
                          </td>
                          <td>
                            <div class="stack" style="gap:6px;">
                              ${k ? `<button type="button" class="btn btn-secondary btn-sm counter-btn" data-quote-id="${C.id}" data-unit="${C.effective_unit_price}">Counteroffer</button>` : ""}
                              ${M ? `<button type="button" class="btn btn-success btn-sm accept-btn" data-quote-id="${C.id}" data-total="${C.effective_total}">Accept (Simulated Order)</button>` : ""}
                            </div>
                          </td>
                        </tr>`;
        }).join("")}
                  </tbody>
                </table>
              </div>` : '<p class="small-text muted">No quotations submitted yet.</p>'}
          </article>`;
      }).join(""), f.querySelectorAll(".reopen-btn").forEach((g) => {
        g.addEventListener("click", async () => {
          await D(`/api/reverse-auction/requests/${g.dataset.reqId}/reopen`, { method: "POST" }), A("Request reopened for 72 hours!", "success"), u();
        });
      }), f.querySelectorAll(".quote-btn").forEach((g) => {
        g.addEventListener("click", () => {
          De(`Submit Quotation for Request #${g.dataset.reqId}`, `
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
          `, (h) => {
            h.querySelector("#quote-form").addEventListener("submit", async (_) => {
              _.preventDefault();
              const v = new FormData(_.target);
              try {
                await D(`/api/reverse-auction/requests/${g.dataset.reqId}/quotations`, {
                  method: "POST",
                  body: {
                    unit_price: Number(v.get("unit_price")),
                    delivery_fee: Number(v.get("delivery_fee")),
                    condition: v.get("condition"),
                    fitment_confidence: v.get("fitment_confidence"),
                    delivery_days: Number(v.get("delivery_days")),
                    warranty_terms: v.get("warranty_terms"),
                    notes: v.get("notes") || null
                  }
                }), Oe(), A("Quotation submitted!", "success"), u();
              } catch (C) {
                A(C.message, "error");
              }
            });
          });
        });
      }), f.querySelectorAll(".counter-btn").forEach((g) => {
        g.addEventListener("click", () => {
          De("Submit Counteroffer", `
            <form id="counter-form" class="form-grid">
              <div class="field full"><label>Proposed Unit Price (₹)</label><input name="proposed_price" type="number" min="1" required value="${o(g.dataset.unit)}"/></div>
              <div class="field full"><label>Message</label><input name="message" placeholder="e.g. Can you match this price with 2-day shipping?"/></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Send Counteroffer</button></div>
            </form>
          `, (h) => {
            h.querySelector("#counter-form").addEventListener("submit", async (_) => {
              _.preventDefault();
              const v = new FormData(_.target);
              try {
                await D(`/api/reverse-auction/quotations/${g.dataset.quoteId}/counter`, {
                  method: "POST",
                  body: { proposed_price: Number(v.get("proposed_price")), message: v.get("message") || null }
                }), Oe(), A("Counteroffer sent!", "success"), u();
              } catch (C) {
                A(C.message, "error");
              }
            });
          });
        });
      }), f.querySelectorAll(".accept-btn").forEach((g) => {
        g.addEventListener("click", () => {
          De("Confirm Simulated Order Acceptance", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED ORDER CONFIRMATION:</strong> Total ${J(g.dataset.total)}.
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
          `, (h) => {
            h.querySelector("#accept-quote-form").addEventListener("submit", async (_) => {
              _.preventDefault();
              const v = new FormData(_.target);
              try {
                const C = await D(`/api/reverse-auction/quotations/${g.dataset.quoteId}/accept`, {
                  method: "POST",
                  body: { confirm_simulated_order: !0, payment_method: v.get("payment_method") }
                });
                Oe(), A(`Simulated Order #${C.order.id} created!`, "success"), u();
              } catch (C) {
                A(C.message, "error");
              }
            });
          });
        });
      });
    } catch (c) {
      f.innerHTML = `<div class="alert alert-danger">${o(c.message)}</div>`;
    }
  };
  p.querySelectorAll(".ra-scope").forEach((f) => {
    f.addEventListener("click", () => {
      x = f.dataset.scope, u();
    });
  }), document.getElementById("btn-new-part-req").addEventListener("click", () => {
    De("Post Reverse Auction Part Request", `
      <form id="new-req-form" class="form-grid">
        <div class="field full">
          <label>Auto-fill from My Garage (optional)</label>
          <select id="ra-gv-pick" name="garage_vehicle_id">
            <option value="">-- Enter manually --</option>
            ${s.map((f) => `<option value="${f.garage_vehicle.id}" data-cat="${o(f.vehicle.category)}" data-make="${o(f.vehicle.make)}" data-model="${o(f.vehicle.model)}" data-year="${f.vehicle.year}">${o(f.vehicle.year)} ${o(f.vehicle.make)} ${o(f.vehicle.model)}</option>`).join("")}
          </select>
        </div>
        <div class="field"><label>Category</label><select id="ra-cat" name="vehicle_category"><option value="car">Car</option><option value="bike">Bike</option></select></div>
        <div class="field"><label>Year</label><input id="ra-year" name="year" type="number" value="2021" required/></div>
        <div class="field"><label>Make</label><input id="ra-make" name="make" required placeholder="e.g. Maruti Suzuki"/></div>
        <div class="field"><label>Model</label><input id="ra-model" name="model" required placeholder="e.g. Swift"/></div>
        <div class="field"><label>Part Name</label><input name="part_name" required placeholder="e.g. Front Brake Pad Set"/></div>
        <div class="field"><label>Part Category</label><input name="part_category" required value="Brakes"/></div>
        <div class="field"><label>OEM Number (optional)</label><input name="oem_number"/></div>
        <div class="field"><label>Condition Preference</label><select name="condition_pref"><option value="any">Any</option><option value="new_oem">New OEM</option><option value="new_aftermarket">New Aftermarket</option><option value="refurbished">Refurbished</option><option value="used">Used</option></select></div>
        <div class="field"><label>Quantity</label><input name="quantity" type="number" min="1" value="1" required/></div>
        <div class="field"><label>Max Budget (₹, optional)</label><input name="budget_max" type="number" min="100"/></div>
        <div class="field"><label>Location</label><input name="location" required value="${o(Q.user.city || "Pune")}"/></div>
        <div class="field"><label>Expiry (hours)</label><input name="expires_in_hours" type="number" min="1" max="720" value="72"/></div>
        <div class="field full"><label>Notes</label><textarea name="notes"></textarea></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Post Part Request</button></div>
      </form>
    `, (f) => {
      f.querySelector("#ra-gv-pick").addEventListener("change", (c) => {
        const g = c.target.selectedOptions[0];
        g && g.value && (f.querySelector("#ra-cat").value = g.dataset.cat, f.querySelector("#ra-make").value = g.dataset.make, f.querySelector("#ra-model").value = g.dataset.model, f.querySelector("#ra-year").value = g.dataset.year);
      }), f.querySelector("#new-req-form").addEventListener("submit", async (c) => {
        c.preventDefault();
        const g = new FormData(c.target);
        try {
          await D("/api/reverse-auction/requests", {
            method: "POST",
            body: {
              garage_vehicle_id: g.get("garage_vehicle_id") ? Number(g.get("garage_vehicle_id")) : null,
              vehicle_category: g.get("vehicle_category"),
              make: g.get("make"),
              model: g.get("model"),
              year: Number(g.get("year")),
              part_name: g.get("part_name"),
              part_category: g.get("part_category"),
              oem_number: g.get("oem_number") || null,
              condition_pref: g.get("condition_pref"),
              quantity: Number(g.get("quantity")),
              budget_max: g.get("budget_max") ? Number(g.get("budget_max")) : null,
              location: g.get("location"),
              expires_in_hours: Number(g.get("expires_in_hours")),
              notes: g.get("notes") || null
            }
          }), Oe(), x = "mine", A("Part request posted!", "success"), u();
        } catch (h) {
          A(h.message, "error");
        }
      });
    });
  }), await u();
}
async function vp(p) {
  if (!Me("individual_seller", "dealer", "admin")) {
    p.innerHTML = Qi("individual_seller, dealer, or admin");
    return;
  }
  p.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Vehicle Listing Operations</span>
        <h1 class="h1" style="margin-top:10px;">Seller / Dealer Workspace</h1>
        <p class="muted">Submit car or bike listings for admin review, attach private ownership docs safely, and manage active listings.</p>
      </div>
      <button type="button" id="btn-new-listing" class="btn btn-primary">+ Submit Vehicle Listing</button>
    </div>
    <div id="seller-listings-root"><div class="spinner"></div></div>
  `;
  const b = async () => {
    const s = document.getElementById("seller-listings-root"), x = await D("/api/listings/mine");
    if (!x.items.length) {
      s.innerHTML = '<div class="state-box"><p>No listings submitted yet. Click "+ Submit Vehicle Listing" above.</p></div>';
      return;
    }
    s.innerHTML = `
      <div class="table-wrap">
        <table>
          <thead><tr><th>ID &amp; Vehicle</th><th>Price</th><th>Listing State</th><th>Doc Review</th><th>Actions</th></tr></thead>
          <tbody>
            ${x.items.map(
      (u) => `
              <tr>
                <td><a href="/listings/${u.id}" data-link><strong>#${u.id} ${o(u.vehicle.year)} ${o(u.vehicle.make)} ${o(u.vehicle.model)}</strong></a></td>
                <td class="tabular">${J(u.asking_price)}</td>
                <td>${Ee(u.listing_state)}</td>
                <td>${Ee(u.document_review_state)}</td>
                <td class="flex-row">
                  ${u.listing_state === "approved" ? `<button type="button" class="btn btn-secondary btn-sm mod-own-btn" data-id="${u.id}" data-state="paused">Pause</button>` : ""}
                  ${u.listing_state === "paused" ? `<button type="button" class="btn btn-secondary btn-sm mod-own-btn" data-id="${u.id}" data-state="pending_review">Resubmit</button>` : ""}
                  ${u.listing_state !== "sold" ? `<button type="button" class="btn btn-ghost btn-sm mod-own-btn" data-id="${u.id}" data-state="sold">Mark Sold</button>` : ""}
                </td>
              </tr>`
    ).join("")}
          </tbody>
        </table>
      </div>`, s.querySelectorAll(".mod-own-btn").forEach((u) => {
      u.addEventListener("click", async () => {
        await D(`/api/listings/${u.dataset.id}/moderate`, {
          method: "PATCH",
          body: { listing_state: u.dataset.state }
        }), A(`Listing updated to ${u.dataset.state}.`, "success"), b();
      });
    });
  };
  document.getElementById("btn-new-listing").addEventListener("click", () => {
    De("Submit Vehicle Listing (Requires Admin Review)", `
      <form id="create-listing-form" class="form-grid">
        <div class="field"><label>Category</label><select name="category"><option value="car">Car</option><option value="bike">Bike</option></select></div>
        <div class="field"><label>Year</label><input name="year" type="number" min="1980" max="2027" value="2021" required/></div>
        <div class="field"><label>Make</label><input name="make" required placeholder="e.g. Tata"/></div>
        <div class="field"><label>Model</label><input name="model" required placeholder="e.g. Nexon"/></div>
        <div class="field"><label>Variant</label><input name="variant" placeholder="e.g. XZ+"/></div>
        <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" min="0" value="24000" required/></div>
        <div class="field"><label>Fuel</label><input name="fuel_type" value="Petrol" required/></div>
        <div class="field"><label>Transmission</label><input name="transmission" value="Manual" required/></div>
        <div class="field"><label>Asking Price (₹)</label><input name="asking_price" type="number" min="1000" value="850000" required/></div>
        <div class="field"><label>City</label><input name="city" value="${o(Q.user.city || "Pune")}" required/></div>
        <div class="field"><label>State</label><input name="state" value="${o(Q.user.state || "Maharashtra")}" required/></div>
        <div class="field"><label>Masked Reg Prefix</label><input name="reg_prefix_masked" placeholder="e.g. MH-12-XX"/></div>
        <div class="field full"><label>Description</label><textarea name="description" required minlength="10" placeholder="Service history, ownership count, tyre condition..."></textarea></div>
        <div class="field"><label>Public Photo (JPG/PNG/WEBP)</label><input id="lst-photo" type="file" accept="image/jpeg,image/png,image/webp"/></div>
        <div class="field"><label>Private RC/Ownership Doc (Never Public)</label><input id="lst-priv" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Submit Listing</button></div>
      </form>
    `, (s) => {
      s.querySelector("#create-listing-form").addEventListener("submit", async (x) => {
        x.preventDefault();
        const u = new FormData(x.target);
        try {
          const f = [], c = [], g = s.querySelector("#lst-photo").files[0], h = s.querySelector("#lst-priv").files[0];
          g && f.push((await wn(g, "public_listing", "listing")).file.id), h && c.push((await wn(h, "private_doc", "listing")).file.id);
          const _ = await D("/api/listings", {
            method: "POST",
            body: {
              category: u.get("category"),
              year: Number(u.get("year")),
              make: u.get("make"),
              model: u.get("model"),
              variant: u.get("variant") || null,
              odometer_km: Number(u.get("odometer_km")),
              fuel_type: u.get("fuel_type"),
              transmission: u.get("transmission"),
              asking_price: Number(u.get("asking_price")),
              city: u.get("city"),
              state: u.get("state"),
              reg_prefix_masked: u.get("reg_prefix_masked") || null,
              description: u.get("description"),
              gallery_file_ids: f,
              private_doc_file_ids: c
            }
          });
          Oe(), A(`Listing #${_.listing.id} submitted (${_.listing.listing_state})!`, "success"), b();
        } catch (f) {
          A(f.message, "error");
        }
      });
    });
  }), await b();
}
async function gp(p) {
  if (!Me("parts_seller", "admin")) {
    p.innerHTML = Qi("parts_seller or admin");
    return;
  }
  p.innerHTML = `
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
      <div class="field"><label>Vehicle Category</label><select name="vehicle_category"><option value="car">Car</option><option value="bike">Bike</option></select></div>
      <div class="field"><label>Compatible Make</label><input name="fitment_make" required placeholder="e.g. Maruti Suzuki"/></div>
      <div class="field"><label>Compatible Model</label><input name="fitment_model" required placeholder="e.g. Swift"/></div>
      <div class="field"><label>Fitment Confidence</label><select name="fitment_confidence"><option value="confirmed_fit">Confirmed fit</option><option value="possible_match">Possible match</option></select></div>
      <div class="field"><label>Year From</label><input name="year_from" type="number" value="2018" required/></div>
      <div class="field"><label>Year To</label><input name="year_to" type="number" value="2025" required/></div>
      <div class="field"><label>Price (₹)</label><input name="price" type="number" min="1" required value="1850"/></div>
      <div class="field"><label>Stock Qty</label><input name="stock_qty" type="number" min="0" required value="8"/></div>
      <div class="field"><label>Warranty Terms</label><input name="warranty_terms" required value="6 months manufacturer warranty"/></div>
      <div class="field"><label>Return Terms</label><input name="return_terms" required value="7-day unused box return"/></div>
      <div class="field"><label>Seller Location</label><input name="location" required value="${o(Q.user.city || "Pune")}"/></div>
      <div class="field" style="justify-content:center;"><label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="is_safety_critical" style="width:auto;"/> Safety-Critical Part</label></div>
      <div class="field full"><button type="submit" class="btn btn-primary">Publish Spare Part Listing</button></div>
    </form>
  `, document.getElementById("add-part-listing-form").addEventListener("submit", async (b) => {
    b.preventDefault();
    const s = new FormData(b.target);
    try {
      await D("/api/parts/listings", {
        method: "POST",
        body: {
          name: s.get("name"),
          category: s.get("category"),
          system_zone: s.get("system_zone"),
          brand: s.get("brand"),
          oem_number: s.get("oem_number") || null,
          condition: s.get("condition"),
          vehicle_category: s.get("vehicle_category"),
          fitment_make: s.get("fitment_make"),
          fitment_model: s.get("fitment_model"),
          fitment_confidence: s.get("fitment_confidence"),
          year_from: Number(s.get("year_from")),
          year_to: Number(s.get("year_to")),
          price: Number(s.get("price")),
          stock_qty: Number(s.get("stock_qty")),
          warranty_terms: s.get("warranty_terms"),
          return_terms: s.get("return_terms"),
          location: s.get("location"),
          is_safety_critical: s.get("is_safety_critical") === "on"
        }
      }), A("Part listing published!", "success"), b.target.reset();
    } catch (x) {
      A(x.message, "error");
    }
  });
}
async function hp(p) {
  if (!Me("inspector", "garage_partner", "admin")) {
    p.innerHTML = Qi("inspector, garage_partner, or admin");
    return;
  }
  const b = await D("/api/inspections/bookings?scope=assigned");
  p.innerHTML = `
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
          ${b.bookings.map(
    (x) => `
            <tr>
              <td>#${x.id}</td>
              <td>${o(x.year)} ${o(x.make)} ${o(x.model)}</td>
              <td>${o(x.location)}</td>
              <td>${Ee(x.acceptance_state || "assigned")}</td>
              <td>${Ee(x.status)}</td>
              <td><a href="/inspections?booking=${x.id}" data-link class="btn btn-secondary btn-sm">Open Checklist</a></td>
            </tr>`
  ).join("") || '<tr><td colspan="6" class="muted">No assignments currently queued for your account.</td></tr>'}
        </tbody>
      </table>
    </div>
    ${Me("garage_partner", "admin") ? `
      <form id="pv-service-form" class="card form-grid">
        <h2 class="h2 full">Log Provider-Verified Service Record (For Customer Garage Vehicle)</h2>
        <div class="field"><label>Garage Vehicle ID</label><input name="garage_vehicle_id" type="number" min="1" required/></div>
        <div class="field"><label>Date</label><input name="service_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
        <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="30000"/></div>
        <div class="field"><label>Workshop Name</label><input name="workshop_name" required value="${o(Q.profiles.garage_partner ? Q.profiles.garage_partner.workshop_name : Q.user.full_name)}"/></div>
        <div class="field"><label>Total Cost (₹)</label><input name="total_cost" type="number" min="0" required value="3200"/></div>
        <div class="field full"><label>Verified Work Performed</label><textarea name="work_performed" required></textarea></div>
        <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Record Provider-Verified Service</button></div>
      </form>` : ""}
  `;
  const s = document.getElementById("pv-service-form");
  s && s.addEventListener("submit", async (x) => {
    x.preventDefault();
    const u = new FormData(x.target);
    try {
      await D(`/api/garage/vehicles/${u.get("garage_vehicle_id")}/services/provider-verified`, {
        method: "POST",
        body: {
          service_date: u.get("service_date"),
          odometer_km: Number(u.get("odometer_km")),
          workshop_name: u.get("workshop_name"),
          work_performed: u.get("work_performed"),
          total_cost: Number(u.get("total_cost"))
        }
      }), A("Provider-verified service record saved!", "success"), x.target.reset();
    } catch (f) {
      A(f.message, "error");
    }
  });
}
async function yp(p) {
  if (!Me("admin")) {
    p.innerHTML = Qi("admin");
    return;
  }
  let b = "listings";
  p.innerHTML = `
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
  const s = async () => {
    const u = (await D("/api/admin/overview")).overview;
    document.getElementById("admin-kpis").innerHTML = `
      <div class="kpi-card"><div class="kpi-label">Total Users</div><div class="kpi-value">${u.total_users}</div></div>
      <div class="kpi-card"><div class="kpi-label">Pending Listings</div><div class="kpi-value">${u.listings_by_state.pending_review || 0}</div></div>
      <div class="kpi-card"><div class="kpi-label">Pending Verifications</div><div class="kpi-value">${u.pending_verifications}</div></div>
      <div class="kpi-card"><div class="kpi-label">Simulated Orders</div><div class="kpi-value">${u.simulated_orders_count} (${J(u.simulated_gross_volume)})</div></div>
      <div class="kpi-card"><div class="kpi-label">Open Complaints</div><div class="kpi-value">${u.open_complaints}</div></div>
    `;
  }, x = async () => {
    const u = document.getElementById("admin-tab-body");
    u.innerHTML = '<div class="spinner"></div>';
    try {
      if (b === "listings") {
        const f = await D("/api/admin/listings");
        u.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Listing</th><th>Seller</th><th>Price</th><th>State</th><th>Docs</th><th>Actions</th></tr></thead>
              <tbody>
                ${f.items.map(
          (c) => `
                  <tr>
                    <td><a href="/listings/${c.id}" data-link>#${c.id} ${o(c.vehicle.year)} ${o(c.vehicle.make)} ${o(c.vehicle.model)}</a></td>
                    <td>${o(c.seller.display_name)}</td>
                    <td class="tabular">${J(c.asking_price)}</td>
                    <td>${Ee(c.listing_state)}</td>
                    <td>${Ee(c.document_review_state)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-lst-btn" data-id="${c.id}" data-state="approved" data-doc="reviewed">Approve + Docs Reviewed</button>
                      <button type="button" class="btn btn-danger btn-sm adm-lst-btn" data-id="${c.id}" data-state="rejected" data-doc="flagged">Reject</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-lst-btn" data-id="${c.id}" data-state="paused">Pause</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, u.querySelectorAll(".adm-lst-btn").forEach((c) => {
          c.addEventListener("click", async () => {
            await D(`/api/listings/${c.dataset.id}/moderate`, {
              method: "PATCH",
              body: {
                listing_state: c.dataset.state,
                document_review_state: c.dataset.doc || null,
                review_notes: `Admin set state=${c.dataset.state}`
              }
            }), A(`Listing #${c.dataset.id} -> ${c.dataset.state}`, "success"), await s(), x();
          });
        });
      } else if (b === "inspections") {
        const [f, c] = await Promise.all([
          D("/api/inspections/bookings?scope=all"),
          D("/api/inspections/workforce")
        ]), g = [
          ...c.inspectors.map((h) => ({ id: h.id, type: "inspector", label: `[Inspector] ${h.full_name} (${h.city || "Any"})` })),
          ...c.garage_partners.map((h) => ({ id: h.id, type: "garage_partner", label: `[Garage] ${h.workshop_name} (${h.city || "Any"})` }))
        ];
        u.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Booking</th><th>Vehicle &amp; Customer</th><th>Status</th><th>Assign Inspector / Partner</th><th>Report Review</th></tr></thead>
              <tbody>
                ${f.bookings.map(
          (h) => `
                  <tr>
                    <td><a href="/inspections?booking=${h.id}" data-link>#${h.id}</a></td>
                    <td>${o(h.year)} ${o(h.make)} ${o(h.model)}<div class="small-text muted">${o(h.customer_name)} • ${o(h.location)}</div></td>
                    <td>${Ee(h.status)}</td>
                    <td>
                      <div class="flex-row">
                        <select class="wf-select" data-bid="${h.id}">
                          ${g.map((_) => `<option value="${_.id}:${_.type}">${o(_.label)}</option>`).join("")}
                        </select>
                        <button type="button" class="btn btn-secondary btn-sm adm-assign-btn" data-bid="${h.id}">Assign</button>
                      </div>
                    </td>
                    <td class="flex-row">
                      ${h.status === "submitted" ? `
                        <button type="button" class="btn btn-success btn-sm adm-rev-btn" data-bid="${h.id}" data-status="approved">Approve Report</button>
                        <button type="button" class="btn btn-danger btn-sm adm-rev-btn" data-bid="${h.id}" data-status="revision_required">Request Revision</button>
                      ` : `<a href="/inspections?booking=${h.id}" data-link class="btn btn-ghost btn-sm">View</a>`}
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, u.querySelectorAll(".adm-assign-btn").forEach((h) => {
          h.addEventListener("click", async () => {
            const _ = u.querySelector(`.wf-select[data-bid="${h.dataset.bid}"]`).value, [v, C] = _.split(":");
            await D(`/api/inspections/bookings/${h.dataset.bid}/assign`, {
              method: "POST",
              body: { assignee_user_id: Number(v), assignee_type: C }
            }), A(`Booking #${h.dataset.bid} assigned!`, "success"), x();
          });
        }), u.querySelectorAll(".adm-rev-btn").forEach((h) => {
          h.addEventListener("click", async () => {
            await D(`/api/inspections/bookings/${h.dataset.bid}/review`, {
              method: "POST",
              body: { review_status: h.dataset.status, review_notes: `Admin review decision: ${h.dataset.status}` }
            }), A(`Report #${h.dataset.bid} marked ${h.dataset.status}!`, "success"), x();
          });
        });
      } else if (b === "verifications") {
        const f = await D("/api/admin/verifications");
        u.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Badge Type</th><th>Evidence</th><th>Status</th><th>Decision</th></tr></thead>
              <tbody>
                ${f.verifications.map(
          (c) => `
                  <tr>
                    <td><strong>${o(c.user_name)}</strong><div class="small-text muted">${o(c.user_email)}</div></td>
                    <td>${be(c.badge_type.replaceAll("_", " "), "info", "•")}</td>
                    <td class="small-text">${o(c.evidence_note || "")} ${c.evidence_url ? `<a href="${o(c.evidence_url)}" target="_blank">[File]</a>` : ""}</td>
                    <td>${Ee(c.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-ver-btn" data-id="${c.id}" data-status="approved">Approve</button>
                      <button type="button" class="btn btn-danger btn-sm adm-ver-btn" data-id="${c.id}" data-status="rejected">Reject</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, u.querySelectorAll(".adm-ver-btn").forEach((c) => {
          c.addEventListener("click", async () => {
            await D(`/api/admin/verifications/${c.dataset.id}`, {
              method: "PATCH",
              body: { status: c.dataset.status, review_notes: `Reviewed by admin (${c.dataset.status})` }
            }), A("Verification decision saved!", "success"), await s(), x();
          });
        });
      } else if (b === "users") {
        const f = await D("/api/admin/users");
        u.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Roles</th><th>Verified Badges</th><th>Manage Roles</th></tr></thead>
              <tbody>
                ${f.users.map(
          (c) => `
                  <tr>
                    <td><strong>${o(c.full_name)}</strong><div class="small-text muted">${o(c.email)}</div></td>
                    <td>${c.roles.map((g) => be(g, "info", "•")).join(" ")}</td>
                    <td>${c.verified_badges.map((g) => be(g, "success", "✓")).join(" ") || "—"}</td>
                    <td>
                      <button type="button" class="btn btn-secondary btn-sm adm-role-btn" data-uid="${c.id}" data-roles="${o(c.roles.join(","))}" data-active="${c.is_active}">Edit Roles</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, u.querySelectorAll(".adm-role-btn").forEach((c) => {
          c.addEventListener("click", () => {
            const g = c.dataset.roles.split(","), h = ["customer", "individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin"];
            De(`Manage Roles for User #${c.dataset.uid}`, `
              <form id="adm-role-form" class="stack">
                ${h.map(
              (_) => `<label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="roles" value="${_}" ${g.includes(_) ? "checked" : ""} style="width:auto;"/> ${_}</label>`
            ).join("")}
                <label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="is_active" ${c.dataset.active === "true" ? "checked" : ""} style="width:auto;"/> Account Active</label>
                <button type="submit" class="btn btn-primary btn-sm">Save Roles</button>
              </form>
            `, (_) => {
              _.querySelector("#adm-role-form").addEventListener("submit", async (v) => {
                v.preventDefault();
                const C = Array.from(_.querySelectorAll('input[name="roles"]:checked')).map((M) => M.value), k = _.querySelector('input[name="is_active"]').checked;
                try {
                  await D(`/api/admin/users/${c.dataset.uid}/roles`, {
                    method: "PATCH",
                    body: { roles: C, is_active: k }
                  }), Oe(), A("User roles updated!", "success"), x();
                } catch (M) {
                  A(M.message, "error");
                }
              });
            });
          });
        });
      } else if (b === "complaints") {
        const f = await D("/api/admin/complaints");
        u.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>ID &amp; Target</th><th>Reporter</th><th>Reason &amp; Details</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${f.complaints.map(
          (c) => `
                  <tr>
                    <td>#${c.id} (${o(c.target_type)} #${c.target_id})</td>
                    <td>${o(c.reporter_name)}</td>
                    <td><strong>${o(c.reason)}</strong><div class="small-text muted">${o(c.details)}</div></td>
                    <td>${Ee(c.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-comp-btn" data-id="${c.id}" data-status="resolved">Resolve</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-comp-btn" data-id="${c.id}" data-status="dismissed">Dismiss</button>
                    </td>
                  </tr>`
        ).join("") || '<tr><td colspan="5" class="muted">No complaints filed.</td></tr>'}
              </tbody>
            </table>
          </div>`, u.querySelectorAll(".adm-comp-btn").forEach((c) => {
          c.addEventListener("click", async () => {
            await D(`/api/admin/complaints/${c.dataset.id}`, {
              method: "PATCH",
              body: { status: c.dataset.status, resolution_notes: `Admin marked ${c.dataset.status}` }
            }), A("Complaint updated!", "success"), await s(), x();
          });
        });
      } else if (b === "settings") {
        const [f, c] = await Promise.all([D("/api/admin/settings"), D("/api/orders?scope=all")]), g = Object.fromEntries(f.settings.map((h) => [h.key, h.value]));
        u.innerHTML = `
          <form id="adm-settings-form" class="card form-grid section-block">
            <h2 class="h3 full">Configurable Prototype Pricing &amp; Commission Rates</h2>
            <div class="field"><label>Platform Title</label><input name="platform_title" value="${o(g.platform_title || "")}" /></div>
            <div class="field"><label>Car PPI Fee (₹)</label><input name="inspection_fee_car" type="number" value="${o(g.inspection_fee_car || 1499)}" /></div>
            <div class="field"><label>Bike PPI Fee (₹)</label><input name="inspection_fee_bike" type="number" value="${o(g.inspection_fee_bike || 699)}" /></div>
            <div class="field"><label>Parts Commission Rate (0-0.5)</label><input name="parts_commission_rate" type="number" step="0.01" value="${o(g.parts_commission_rate || 0.05)}" /></div>
            <div class="field"><label>Inspection Commission Rate (0-0.5)</label><input name="inspection_commission_rate" type="number" step="0.01" value="${o(g.inspection_commission_rate || 0.15)}" /></div>
            <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Save Configuration</button></div>
          </form>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Simulated Order</th><th>Gross</th><th>Commission</th><th>Settlement</th><th>Action</th></tr></thead>
              <tbody>
                ${c.orders.map(
          (h) => `
                  <tr>
                    <td>#${h.id} • ${o(h.item_summary)}</td>
                    <td class="tabular">${J(h.total_amount)}</td>
                    <td class="tabular">${J(h.commission_amount)} (${Math.round(h.commission_rate * 100)}%)</td>
                    <td>${h.commission_record ? Ee(h.commission_record.settlement_status) : "—"}</td>
                    <td>${h.commission_record && h.commission_record.settlement_status === "simulated_pending" ? `<button type="button" class="btn btn-secondary btn-sm adm-settle-btn" data-cid="${h.commission_record.id}">Mark Simulated Settled</button>` : "—"}</td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, u.querySelector("#adm-settings-form").addEventListener("submit", async (h) => {
          h.preventDefault();
          const _ = new FormData(h.target);
          await D("/api/admin/settings", {
            method: "PUT",
            body: {
              platform_title: _.get("platform_title"),
              inspection_fee_car: Number(_.get("inspection_fee_car")),
              inspection_fee_bike: Number(_.get("inspection_fee_bike")),
              parts_commission_rate: Number(_.get("parts_commission_rate")),
              inspection_commission_rate: Number(_.get("inspection_commission_rate"))
            }
          }), A("Platform settings updated!", "success");
        }), u.querySelectorAll(".adm-settle-btn").forEach((h) => {
          h.addEventListener("click", async () => {
            await D(`/api/admin/commissions/${h.dataset.cid}/settle`, { method: "POST" }), A("Simulated settlement recorded!", "success"), x();
          });
        });
      } else if (b === "audit") {
        const f = await D("/api/admin/audit-logs");
        u.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Target</th><th>Metadata</th></tr></thead>
              <tbody>
                ${f.audit_logs.map(
          (c) => `
                  <tr>
                    <td class="small-text">${lt(c.created_at)}</td>
                    <td>${o(c.actor_name || "System")} (${o(c.actor_role || "")})</td>
                    <td><code>${o(c.action)}</code></td>
                    <td>${o(c.target_type)} ${c.target_id ? `#${c.target_id}` : ""}</td>
                    <td class="small-text muted">${o(JSON.stringify(c.metadata))}</td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`;
      }
    } catch (f) {
      u.innerHTML = `<div class="alert alert-danger">${o(f.message)}</div>`;
    }
  };
  p.querySelectorAll(".tab-btn").forEach((u) => {
    u.addEventListener("click", () => {
      p.querySelectorAll(".tab-btn").forEach((f) => f.classList.remove("active")), u.classList.add("active"), b = u.dataset.tab, x();
    });
  }), await s(), await x();
}
async function bp(p) {
  if (!Q.user) {
    p.innerHTML = mt(
      "Sign in to access My Garage",
      "Manage multiple cars and bikes, service records, maintenance reminders, fuel/repair expenses, RC/Insurance/PUC documents, and shareable resale summaries.",
      '<a href="/account" data-link class="btn btn-primary">Sign In / Register</a>'
    );
    return;
  }
  p.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Ownership &amp; Maintenance</span>
        <h1 class="h1" style="margin-top:10px;">My Garage</h1>
        <p class="muted">Complete ownership dashboard: vehicle health, service history, parts replacements, reminders, expenses &amp; documents.</p>
      </div>
      <button type="button" id="btn-add-garage-vehicle" class="btn btn-primary">+ Add Vehicle to Garage</button>
    </div>
    <div id="garage-root"><div class="state-box"><div class="spinner"></div><p>Loading your vehicles...</p></div></div>
  `;
  let b = null;
  const s = async () => {
    const x = document.getElementById("garage-root");
    try {
      const u = await D("/api/garage/vehicles");
      if (!u.vehicles.length) {
        x.innerHTML = mt("Your garage is empty", "Add an existing car or bike you own (or add any listing from the marketplace).");
        return;
      }
      (!b || !u.vehicles.some((v) => v.garage_vehicle.id === b)) && (b = u.vehicles[0].garage_vehicle.id);
      const f = u.vehicles.find((v) => v.garage_vehicle.id === b), c = f.garage_vehicle, g = f.vehicle, h = f.ownership_cost, _ = f.health_summary;
      x.innerHTML = `
        <div class="flex-row section-block">
          ${u.vehicles.map((v) => {
        const C = v.garage_vehicle, k = v.vehicle;
        return `<button type="button" class="btn ${C.id === b ? "btn-primary" : "btn-secondary"} btn-sm garage-tab" data-id="${C.id}">
                ${k.category === "bike" ? "🏍" : "🚗"} ${o(C.nickname || `${k.year} ${k.make} ${k.model}`)}
              </button>`;
      }).join("")}
        </div>

        <div class="card section-block">
          <div class="flex-between">
            <div>
              <h2 class="h2">${o(g.year)} ${o(g.make)} ${o(g.model)} ${o(g.variant || "")}</h2>
              <p class="small-text muted tabular">
                Odometer: ${Nt(c.current_odometer)} • ${o(g.fuel_type)} • ${o(g.transmission)} • Source: ${o(c.acquired_source)}
              </p>
            </div>
            <div class="flex-row">
              ${Ee(_.status)}
              <a href="/parts?garage_vehicle_id=${c.id}" data-link class="btn btn-primary btn-sm">⚙ Find Compatible Parts</a>
              <button type="button" id="btn-share-summary" class="btn btn-secondary btn-sm">🔗 ${c.share_enabled ? "Resale Share Link" : "Enable Resale Summary"}</button>
            </div>
          </div>

          <div class="kpi-grid" style="margin-top:14px;">
            <div class="kpi-card">
              <div class="kpi-label">Total Ownership Cost</div>
              <div class="kpi-value">${J(h.total_cost_of_ownership)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Services &amp; Parts</div>
              <div class="kpi-value">${J(h.service_total + h.standalone_replacement_total)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Expenses Logged</div>
              <div class="kpi-value">${J(h.expense_total)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Reminders &amp; Doc Alerts</div>
              <div class="kpi-value">${_.overdue_reminders + _.due_soon_reminders + _.expiring_or_expired_docs}</div>
            </div>
          </div>
          ${c.share_enabled && c.share_token ? `
            <div class="alert alert-info small-text" style="margin-top:12px;">
              <strong>Sanitized Resale Summary Link Active:</strong>
              <a href="/garage/shared/${o(c.share_token)}" data-link>/garage/shared/${o(c.share_token)}</a>
              (Private RC/Insurance files &amp; contact info remain strictly hidden.)
            </div>` : ""}
        </div>

        <div class="grid grid-2 section-block">
          <div class="card">
            <div class="card-header">
              <h3 class="h3">Chronological Service &amp; Repair History</h3>
              <button type="button" id="btn-add-service" class="btn btn-secondary btn-sm">+ Log Service</button>
            </div>
            <p class="small-text muted">Clearly distinguishes <code>user_entered</code> vs <code>provider_verified</code> records.</p>
            ${f.services.length ? `
              <div class="stack">
                ${f.services.map(
        (v) => `
                  <div style="border-top:1px solid var(--border);padding-top:8px;">
                    <div class="flex-between">
                      <strong>${lt(v.service_date)} • ${o(v.workshop_name)}</strong>
                      <span>${be(v.record_source === "provider_verified" ? "Provider Verified" : "User Entered", v.record_source === "provider_verified" ? "success" : "info", v.record_source === "provider_verified" ? "✓" : "✎")}</span>
                    </div>
                    <div class="small-text">${o(v.work_performed)}</div>
                    <div class="small-text muted tabular">${Nt(v.odometer_km)} • Cost: ${J(v.total_cost)}</div>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No service records logged yet.</p>'}
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="h3">Smart Maintenance Reminders</h3>
              <button type="button" id="btn-add-reminder" class="btn btn-secondary btn-sm">+ Add Reminder</button>
            </div>
            <div class="stack">
              ${f.reminders.map(
        (v) => `
                <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                  <div>
                    <strong>${o(v.title)}</strong>
                    <div class="small-text muted">
                      ${v.due_date ? `Due: ${lt(v.due_date)}` : ""}
                      ${v.due_odometer ? `• ${Nt(v.due_odometer)}` : ""}
                      (${o(v.source)})
                    </div>
                  </div>
                  <div class="flex-row">
                    ${Ee(v.computed_status)}
                    ${v.computed_status !== "completed" ? `<button type="button" class="btn btn-ghost btn-sm complete-rem-btn" data-id="${v.id}">Done</button>` : ""}
                  </div>
                </div>`
      ).join("")}
            </div>
          </div>
        </div>

        <div class="grid grid-2 section-block">
          <div class="card">
            <div class="card-header">
              <h3 class="h3">Ownership Cost Breakdown &amp; Expenses</h3>
              <button type="button" id="btn-add-expense" class="btn btn-secondary btn-sm">+ Log Expense</button>
            </div>
            ${pp(h.expense_by_category)}
            <div class="stack" style="margin-top:10px;">
              ${f.expenses.slice(0, 5).map(
        (v) => `
                <div class="flex-between small-text" style="border-top:1px solid var(--border);padding-top:6px;">
                  <span>${lt(v.expense_date)} • <strong>${o(v.category)}</strong> — ${o(v.description || "")}</span>
                  <strong class="tabular">${J(v.amount)}</strong>
                </div>`
      ).join("")}
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="h3">Documents &amp; Expiry Manager (Access-Controlled)</h3>
              <button type="button" id="btn-add-doc" class="btn btn-secondary btn-sm">+ Add Document</button>
            </div>
            <p class="small-text muted">RC, Insurance, PUC &amp; bills stay strictly private to your account.</p>
            ${f.documents.length ? `
              <div class="stack">
                ${f.documents.map(
        (v) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                    <div>
                      <strong>[${o(v.doc_type.toUpperCase())}] ${o(v.title)}</strong>
                      <div class="small-text muted">Ref: ${o(v.doc_number_masked || "—")} • Expiry: ${lt(v.expiry_date)}</div>
                    </div>
                    <div class="flex-row">
                      ${Ee(v.expiry_status)}
                      ${v.file_url ? `<a href="${o(v.file_url)}" target="_blank" class="btn btn-ghost btn-sm">Open</a>` : ""}
                    </div>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No documents stored yet.</p>'}

            <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;"/>
            <div class="card-header">
              <h3 class="h3">Parts Replacement Tracker</h3>
              <button type="button" id="btn-add-replacement" class="btn btn-secondary btn-sm">+ Log Part</button>
            </div>
            ${f.replacements.length ? `
              <div class="stack small-text">
                ${f.replacements.map(
        (v) => `
                  <div class="flex-between">
                    <span>${lt(v.replaced_date)} • <strong>${o(v.part_name)}</strong> (${o(v.part_type)})</span>
                    <span>${J(v.cost)}</span>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No part replacements tracked yet.</p>'}
          </div>
        </div>
      `, x.querySelectorAll(".garage-tab").forEach((v) => {
        v.addEventListener("click", () => {
          b = Number(v.dataset.id), s();
        });
      }), x.querySelectorAll(".complete-rem-btn").forEach((v) => {
        v.addEventListener("click", async () => {
          await D(`/api/garage/reminders/${v.dataset.id}`, {
            method: "PATCH",
            body: { status: "completed" }
          }), A("Reminder marked completed!", "success"), s();
        });
      }), document.getElementById("btn-share-summary").addEventListener("click", async () => {
        const v = await D(`/api/garage/vehicles/${c.id}/share?enabled=${!c.share_enabled}`, { method: "POST" });
        A(v.share_enabled ? "Resale summary sharing enabled." : "Sharing disabled.", "success"), s();
      }), document.getElementById("btn-add-service").addEventListener("click", () => {
        De("Log Service Record", `
          <form id="g-svc-form" class="form-grid">
            <div class="field"><label>Date</label><input name="service_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${c.current_odometer}"/></div>
            <div class="field"><label>Workshop Name</label><input name="workshop_name" required placeholder="e.g. Authorized Service / Local Garage"/></div>
            <div class="field"><label>Total Cost (₹)</label><input name="total_cost" type="number" required min="0" value="4500"/></div>
            <div class="field full"><label>Work Performed</label><textarea name="work_performed" required placeholder="Engine oil change, filter replacement, brake cleaning"></textarea></div>
            <div class="field"><label>Replaced Part Name (optional)</label><input name="replaced_part_name" placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Part Type</label><select name="replaced_part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Service Entry</button></div>
          </form>
        `, (v) => {
          v.querySelector("#g-svc-form").addEventListener("submit", async (C) => {
            C.preventDefault();
            const k = new FormData(C.target);
            try {
              await D(`/api/garage/vehicles/${c.id}/services`, {
                method: "POST",
                body: {
                  service_date: k.get("service_date"),
                  odometer_km: Number(k.get("odometer_km")),
                  workshop_name: k.get("workshop_name"),
                  work_performed: k.get("work_performed"),
                  total_cost: Number(k.get("total_cost")),
                  replaced_part_name: k.get("replaced_part_name") || null,
                  replaced_part_type: k.get("replaced_part_type")
                }
              }), Oe(), A("Service entry saved!", "success"), s();
            } catch (M) {
              A(M.message, "error");
            }
          });
        });
      }), document.getElementById("btn-add-expense").addEventListener("click", () => {
        De("Log Vehicle Expense", `
          <form id="g-exp-form" class="form-grid">
            <div class="field"><label>Date</label><input name="expense_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Category</label><select name="category"><option value="fuel">Fuel</option><option value="repair">Repair</option><option value="maintenance">Maintenance</option><option value="insurance">Insurance</option><option value="accessory">Accessory</option><option value="tax_fee">Tax / Fee</option></select></div>
            <div class="field"><label>Amount (₹)</label><input name="amount" type="number" required min="1" value="2000"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" value="${c.current_odometer}"/></div>
            <div class="field full"><label>Description</label><input name="description" placeholder="e.g. Full tank petrol / Insurance renewal"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Expense</button></div>
          </form>
        `, (v) => {
          v.querySelector("#g-exp-form").addEventListener("submit", async (C) => {
            C.preventDefault();
            const k = new FormData(C.target);
            try {
              await D(`/api/garage/vehicles/${c.id}/expenses`, {
                method: "POST",
                body: {
                  expense_date: k.get("expense_date"),
                  category: k.get("category"),
                  amount: Number(k.get("amount")),
                  odometer_km: k.get("odometer_km") ? Number(k.get("odometer_km")) : null,
                  description: k.get("description") || null
                }
              }), Oe(), A("Expense logged!", "success"), s();
            } catch (M) {
              A(M.message, "error");
            }
          });
        });
      }), document.getElementById("btn-add-reminder").addEventListener("click", () => {
        De("Add Maintenance Reminder", `
          <form id="g-rem-form" class="form-grid">
            <div class="field full"><label>Title</label><input name="title" required placeholder="e.g. Coolant Flush & Belt Check"/></div>
            <div class="field"><label>Category</label><input name="category" required value="maintenance"/></div>
            <div class="field"><label>Due Date</label><input name="due_date" type="date"/></div>
            <div class="field"><label>Due Odometer (km)</label><input name="due_odometer" type="number" value="${c.current_odometer + 5e3}"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Create Reminder</button></div>
          </form>
        `, (v) => {
          v.querySelector("#g-rem-form").addEventListener("submit", async (C) => {
            C.preventDefault();
            const k = new FormData(C.target);
            try {
              await D(`/api/garage/vehicles/${c.id}/reminders`, {
                method: "POST",
                body: {
                  title: k.get("title"),
                  category: k.get("category"),
                  due_date: k.get("due_date") || null,
                  due_odometer: k.get("due_odometer") ? Number(k.get("due_odometer")) : null
                }
              }), Oe(), A("Reminder added!", "success"), s();
            } catch (M) {
              A(M.message, "error");
            }
          });
        });
      }), document.getElementById("btn-add-doc").addEventListener("click", () => {
        De("Upload Private Vehicle Document", `
          <form id="g-doc-form" class="form-grid">
            <div class="field"><label>Document Type</label><select name="doc_type"><option value="rc">RC</option><option value="insurance">Insurance</option><option value="puc">PUC</option><option value="service_bill">Service Bill</option><option value="warranty">Warranty</option></select></div>
            <div class="field"><label>Title</label><input name="title" required placeholder="e.g. Comprehensive Motor Policy"/></div>
            <div class="field"><label>Masked Ref #</label><input name="doc_number_masked" placeholder="e.g. POL-****-9921"/></div>
            <div class="field"><label>Expiry Date</label><input name="expiry_date" type="date"/></div>
            <div class="field full"><label>Attachment (PDF/JPG/PNG, strictly private)</label><input id="doc-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Document</button></div>
          </form>
        `, (v) => {
          v.querySelector("#g-doc-form").addEventListener("submit", async (C) => {
            C.preventDefault();
            const k = new FormData(C.target), M = v.querySelector("#doc-file-input");
            try {
              let V = null;
              M.files && M.files[0] && (V = (await wn(M.files[0], "garage_doc", "garage_vehicle", c.id)).file.id), await D(`/api/garage/vehicles/${c.id}/documents`, {
                method: "POST",
                body: {
                  doc_type: k.get("doc_type"),
                  title: k.get("title"),
                  doc_number_masked: k.get("doc_number_masked") || null,
                  expiry_date: k.get("expiry_date") || null,
                  file_id: V
                }
              }), Oe(), A("Private document saved!", "success"), s();
            } catch (V) {
              A(V.message, "error");
            }
          });
        });
      }), document.getElementById("btn-add-replacement").addEventListener("click", () => {
        De("Log Replaced Part", `
          <form id="g-rep-form" class="form-grid">
            <div class="field"><label>Part Name</label><input name="part_name" required placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Brand</label><input name="brand" placeholder="e.g. Bosch, OEM"/></div>
            <div class="field"><label>Part Type</label><select name="part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field"><label>Date</label><input name="replaced_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${c.current_odometer}"/></div>
            <div class="field"><label>Cost (₹)</label><input name="cost" type="number" required min="0" value="1800"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Replacement</button></div>
          </form>
        `, (v) => {
          v.querySelector("#g-rep-form").addEventListener("submit", async (C) => {
            C.preventDefault();
            const k = new FormData(C.target);
            try {
              await D(`/api/garage/vehicles/${c.id}/replacements`, {
                method: "POST",
                body: {
                  part_name: k.get("part_name"),
                  brand: k.get("brand") || null,
                  part_type: k.get("part_type"),
                  replaced_date: k.get("replaced_date"),
                  odometer_km: Number(k.get("odometer_km")),
                  cost: Number(k.get("cost"))
                }
              }), Oe(), A("Replacement logged!", "success"), s();
            } catch (M) {
              A(M.message, "error");
            }
          });
        });
      });
    } catch (u) {
      x.innerHTML = `<div class="alert alert-danger">${o(u.message)}</div>`;
    }
  };
  document.getElementById("btn-add-garage-vehicle").addEventListener("click", () => {
    De("Add External or Existing Vehicle to My Garage", `
      <form id="add-gv-form" class="form-grid">
        <div class="field"><label>Category</label><select name="category"><option value="car">Car</option><option value="bike">Bike</option></select></div>
        <div class="field"><label>Year</label><input name="year" type="number" min="1980" max="2027" value="2021" required/></div>
        <div class="field"><label>Make</label><input name="make" required placeholder="e.g. Maruti Suzuki"/></div>
        <div class="field"><label>Model</label><input name="model" required placeholder="e.g. Swift"/></div>
        <div class="field"><label>Variant</label><input name="variant" placeholder="e.g. ZXi"/></div>
        <div class="field"><label>Current Odometer (km)</label><input name="current_odometer" type="number" min="0" value="22000" required/></div>
        <div class="field"><label>Fuel</label><input name="fuel_type" value="Petrol" required/></div>
        <div class="field"><label>Transmission</label><input name="transmission" value="Manual" required/></div>
        <div class="field"><label>Purchase Price (₹, optional)</label><input name="purchase_price" type="number" min="0"/></div>
        <div class="field"><label>Nickname (optional)</label><input name="nickname" placeholder="e.g. Daily Commuter"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Add Vehicle &amp; Generate Smart Reminders</button></div>
      </form>
    `, (x) => {
      x.querySelector("#add-gv-form").addEventListener("submit", async (u) => {
        u.preventDefault();
        const f = new FormData(u.target);
        try {
          b = (await D("/api/garage/vehicles", {
            method: "POST",
            body: {
              category: f.get("category"),
              year: Number(f.get("year")),
              make: f.get("make"),
              model: f.get("model"),
              variant: f.get("variant") || null,
              current_odometer: Number(f.get("current_odometer")),
              fuel_type: f.get("fuel_type"),
              transmission: f.get("transmission"),
              purchase_price: f.get("purchase_price") ? Number(f.get("purchase_price")) : null,
              nickname: f.get("nickname") || null
            }
          })).garage_vehicle.id, Oe(), A("Vehicle added with smart maintenance reminders!", "success"), s();
        } catch (c) {
          A(c.message, "error");
        }
      });
    });
  }), await s();
}
async function kp(p, b) {
  p.innerHTML = '<div class="state-box"><div class="spinner"></div><p>Loading shared resale summary...</p></div>';
  try {
    const s = await D(`/api/garage/shared/${encodeURIComponent(b)}`), x = s.vehicle;
    p.innerHTML = `
      <div class="section-block">
        <h1 class="h1">Resale-Preparation Service Summary</h1>
        <p class="alert alert-info small-text">${o(s.privacy_notice)}</p>
      </div>
      <div class="card section-block">
        <h2 class="h2">${o(x.year)} ${o(x.make)} ${o(x.model)} ${o(x.variant || "")} (${o(x.category.toUpperCase())})</h2>
        <p class="muted">Current Odometer: ${Nt(s.current_odometer)} • Fuel: ${o(x.fuel_type)} • Transmission: ${o(x.transmission)}</p>
      </div>
      <div class="grid grid-2">
        <div class="card">
          <h3 class="h3">Recorded Service History (${s.services.length})</h3>
          ${s.services.map(
      (u) => `
            <div style="border-top:1px solid var(--border);padding:8px 0;">
              <div class="flex-between">
                <strong>${lt(u.service_date)} • ${o(u.workshop_name)}</strong>
                ${be(u.record_source === "provider_verified" ? "Provider Verified" : "User Entered", u.record_source === "provider_verified" ? "success" : "info", "•")}
              </div>
              <div class="small-text">${o(u.work_performed)} (${Nt(u.odometer_km)})</div>
            </div>`
    ).join("") || '<p class="small-text muted">No services logged.</p>'}
        </div>
        <div class="card">
          <h3 class="h3">Parts Replaced (${s.replacements.length})</h3>
          ${s.replacements.map(
      (u) => `
            <div style="border-top:1px solid var(--border);padding:8px 0;" class="small-text">
              <strong>${o(u.part_name)}</strong> (${o(u.part_type)}) — ${lt(u.replaced_date)} at ${Nt(u.odometer_km)}
            </div>`
    ).join("") || '<p class="small-text muted">No part replacements logged.</p>'}
        </div>
      </div>
    `;
  } catch (s) {
    p.innerHTML = `<div class="alert alert-danger">${o(s.message)}</div>`;
  }
}
function Yd(p) {
  const b = document.getElementById(p);
  if (!b) return;
  const s = b.querySelector(".rail-track");
  if (!s) return;
  const x = b.querySelector('[data-dir="-1"]'), u = b.querySelector('[data-dir="1"]'), f = () => Math.max(320, Math.round(s.clientWidth * 0.72)), c = () => {
    x && (x.disabled = s.scrollLeft <= 6), u && (u.disabled = s.scrollLeft + s.clientWidth >= s.scrollWidth - 6);
  };
  x == null || x.addEventListener("click", () => {
    s.scrollBy({ left: -f(), behavior: "smooth" });
  }), u == null || u.addEventListener("click", () => {
    s.scrollBy({ left: f(), behavior: "smooth" });
  }), s.addEventListener("scroll", c, { passive: !0 }), setTimeout(c, 60);
}
async function _p(p) {
  p.innerHTML = `
    <section class="home-hero" aria-labelledby="home-title">
      <span class="label">AUTOSPHERE · CARS &amp; BIKES · ACADEMIC PROTOTYPE</span>
      <h1 id="home-title">Every Vehicle. One Lifecycle.</h1>

      <div class="home-search">
        <div class="hs-bar" role="search">
          <label class="hs-seg hs-text">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              id="hs-q"
              placeholder="Search BMW, Swift, Classic 350, Pune, Diesel…"
              autocomplete="off"
              aria-label="Search marketplace vehicles"
            />
          </label>
          <button type="button" class="hs-filter-btn" data-quick-cat="car">Cars</button>
          <button type="button" class="hs-filter-btn" data-quick-cat="bike">Bikes</button>
          <button type="button" class="hs-filter-btn" id="hs-clear-btn" hidden>Clear</button>
        </div>

        <div class="hs-chips" aria-label="Quick lifecycle filters and actions">
          <button type="button" class="hs-chip" data-chip="all" aria-pressed="true">All Curated</button>
          <button type="button" class="hs-chip" data-chip="ppi" aria-pressed="false">PPI Verified</button>
          <button type="button" class="hs-chip" data-chip="under_10l" aria-pressed="false">Under ₹10L</button>
          <a href="/vehicle-want" data-link class="hs-chip">Vehicle I Want</a>
          <a href="/garage" data-link class="hs-chip">My Garage</a>
          <a href="/parts" data-link class="hs-chip">Spare Parts</a>
          <a href="/reverse-auction" data-link class="hs-chip">Reverse Auction</a>
        </div>
      </div>
    </section>

    <section id="home-filtered-section" class="section-block hidden" aria-label="Filtered search results">
      <div class="rail-head">
        <div>
          <h2>Matching Vehicles</h2>
        </div>
        <span class="rail-n" id="home-filtered-count"></span>
      </div>
      <div id="home-filtered-grid" class="other-grid"></div>
    </section>

    <div id="home-showcase-flow">
      <section class="une" aria-labelledby="rail-une-title">
        <div class="rail-head">
          <h2 id="rail-une-title">Featured Spotlight</h2>
          <a href="/cars" data-link class="btn btn-ghost btn-sm">Explore Marketplace →</a>
        </div>
        <div id="home-spotlight">
          <div class="state-box"><div class="spinner"></div><p>Loading spotlight vehicle...</p></div>
        </div>
      </section>

      <section class="rail" id="rail-cars" aria-labelledby="rail-cars-title">
        <div class="rail-head">
          <div>
            <h2 id="rail-cars-title">Cars Collection</h2>
            <span class="rail-n" id="rail-cars-count"></span>
          </div>
          <div class="rail-nav">
            <a href="/cars" data-link class="btn btn-ghost btn-sm">View all cars</a>
            <button type="button" class="rail-btn" data-dir="-1" aria-label="Previous cars">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>
            </button>
            <button type="button" class="rail-btn" data-dir="1" aria-label="Next cars">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
            </button>
          </div>
        </div>
        <div id="rail-cars-track" class="rail-track"></div>
      </section>

      <section class="rail" id="rail-bikes" aria-labelledby="rail-bikes-title">
        <div class="rail-head">
          <div>
            <h2 id="rail-bikes-title">Motorcycles &amp; Touring</h2>
            <span class="rail-n" id="rail-bikes-count"></span>
          </div>
          <div class="rail-nav">
            <a href="/bikes" data-link class="btn btn-ghost btn-sm">View all bikes</a>
            <button type="button" class="rail-btn" data-dir="-1" aria-label="Previous bikes">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>
            </button>
            <button type="button" class="rail-btn" data-dir="1" aria-label="Next bikes">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
            </button>
          </div>
        </div>
        <div id="rail-bikes-track" class="rail-track"></div>
      </section>
    </div>

    <section class="section-block" style="margin-top:48px;" aria-label="Platform Lifecycle Capabilities">
      <div class="rail-head">
        <h2>One Shared Lifecycle Architecture</h2>
      </div>
      <div class="spec-cards">
        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">01</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>Pre-Purchase Inspection &amp; External Evaluation.</strong> 12-section checklists, evidence photos, and indicative valuation ranges before you commit.</p>
          </div>
          <dl class="spec-dl">
            <div><dt>Checklist integrity</dt><dd>Untested ≠ passed</dd></div>
            <div><dt>Recommendations</dt><dd>BUY / NEGOTIATE / AVOID</dd></div>
            <div><dt>PDF Export</dt><dd>ReportLab v1+</dd></div>
          </dl>
          <div class="flex-row">
            <a href="/inspections" data-link class="btn btn-secondary btn-sm">Open Inspections</a>
            <a href="/vehicle-want" data-link class="btn btn-ghost btn-sm">Evaluate Vehicle</a>
          </div>
        </div>

        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">02</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17l6-6 4 4 6-8"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>My Garage Ownership.</strong> Service logs, expiry alerts, expense charts, and sanitized resale summaries.</p>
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
            <p class="spec-lead"><strong>Smart Parts &amp; Reverse Auction.</strong> Fitment-matched spares and competing seller quotes.</p>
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

    <section class="card" style="margin-top:32px;">
      <div class="flex-between">
        <div>
          <span class="eyebrow-label"><span class="status-dot"></span> Prototype Transparency</span>
          <h2 class="h3" style="margin-top:8px;">${o(Q.publicSettings.platform_title || "AutoSphere")} — ₹0 Academic Prototype</h2>
        </div>
        <a href="/account" data-link class="btn btn-secondary btn-sm">Sign In / Demo Accounts</a>
      </div>
      <p class="small-text muted" style="margin-top:10px;margin-bottom:0;">
        All demo inventory, indicative valuations, simulated masked calls, and hybrid payment records operate in local simulation mode.
        Indicative prices and assistive image cues never replace certified inspections or verified fitment checks.
      </p>
    </section>
  `;
  let b = [], s = "", x = "all", u = "";
  const f = document.getElementById("hs-q"), c = document.getElementById("hs-clear-btn"), g = document.getElementById("home-filtered-section"), h = document.getElementById("home-filtered-grid"), _ = document.getElementById("home-filtered-count"), v = document.getElementById("home-showcase-flow"), C = () => {
    const k = !!(u.trim() || s || x !== "all");
    if (c.hidden = !k, g.classList.toggle("hidden", !k), v.classList.toggle("hidden", k), !k) return;
    const M = u.trim().toLowerCase(), V = b.filter((G) => {
      var ce;
      const O = G.vehicle;
      return !(s && O.category !== s || x === "ppi" && !G.approved_inspection || x === "under_10l" && Number(G.asking_price) > 1e6 || M && !`${O.year} ${O.make} ${O.model} ${O.variant || ""} ${O.city || ""} ${O.fuel_type} ${O.transmission} ${((ce = G.seller) == null ? void 0 : ce.display_name) || ""}`.toLowerCase().includes(M));
    });
    if (_.textContent = `${V.length} vehicle${V.length === 1 ? "" : "s"}`, !V.length) {
      h.innerHTML = mt(
        "No matching vehicles",
        "Try clearing a filter or evaluate an external vehicle directly in Vehicle I Want.",
        '<a href="/vehicle-want" data-link class="btn btn-primary btn-sm">Evaluate External Vehicle</a>'
      );
      return;
    }
    h.innerHTML = V.map((G) => Yn(G, { highlightQuery: u.trim() })).join(""), Gn(h);
  };
  f.addEventListener("input", (k) => {
    u = k.target.value, C();
  }), p.querySelectorAll("[data-quick-cat]").forEach((k) => {
    k.addEventListener("click", () => {
      const M = k.dataset.quickCat;
      s = s === M ? "" : M, p.querySelectorAll("[data-quick-cat]").forEach((V) => {
        V.classList.toggle("active", V.dataset.quickCat === s);
      }), C();
    });
  }), p.querySelectorAll("[data-chip]").forEach((k) => {
    k.addEventListener("click", () => {
      x = k.dataset.chip, p.querySelectorAll("[data-chip]").forEach((M) => {
        M.setAttribute("aria-pressed", M.dataset.chip === x ? "true" : "false");
      }), C();
    });
  }), c.addEventListener("click", () => {
    u = "", s = "", x = "all", f.value = "", p.querySelectorAll("[data-quick-cat]").forEach((k) => k.classList.remove("active")), p.querySelectorAll("[data-chip]").forEach((k) => {
      k.setAttribute("aria-pressed", k.dataset.chip === "all" ? "true" : "false");
    }), C();
  });
  try {
    b = (await D("/api/listings?page_size=36")).items || [];
    const M = document.getElementById("home-spotlight"), V = document.getElementById("rail-cars-track"), G = document.getElementById("rail-bikes-track"), O = document.getElementById("rail-cars-count"), ce = document.getElementById("rail-bikes-count");
    if (!b.length) {
      M.innerHTML = mt(
        "No approved vehicles yet",
        "Run scripts/seed_demo.py or sign in as a seller/admin to populate listings."
      );
      return;
    }
    const W = b.find((re) => re.featured) || b[0];
    M.innerHTML = up(W), Gn(M);
    const ae = b.filter((re) => re.vehicle.category === "car"), pe = b.filter((re) => re.vehicle.category === "bike");
    O && (O.textContent = `${ae.length} vehicle${ae.length === 1 ? "" : "s"}`), ce && (ce.textContent = `${pe.length} vehicle${pe.length === 1 ? "" : "s"}`), V && (V.innerHTML = ae.length ? ae.map((re) => Yn(re)).join("") : mt("No approved cars yet", "Submit a car listing or run demo seeder."), Gn(V), Yd("rail-cars")), G && (G.innerHTML = pe.length ? pe.map((re) => Yn(re)).join("") : mt("No approved bikes yet", "Submit a bike listing or run demo seeder."), Gn(G), Yd("rail-bikes"));
  } catch (k) {
    const M = document.getElementById("home-spotlight");
    M && (M.innerHTML = `<div class="alert alert-danger">${o(k.message)}</div>`);
  }
}
async function wp(p) {
  if (!Q.user) {
    p.innerHTML = mt(
      "Sign in to manage Pre-Purchase Inspections (PPI/PDI)",
      "Customers, inspectors, garage partners, and admins can track inspection bookings, 12-section checklists, evidence, and PDF reports.",
      '<a href="/account" data-link class="btn btn-primary">Sign In</a>'
    );
    return;
  }
  const s = new URLSearchParams(window.location.search).get("booking"), x = Me("inspector", "garage_partner", "admin");
  p.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Verified Diagnostics &amp; Evidence</span>
        <h1 class="h1" style="margin-top:10px;">Pre-Purchase Inspections (PPI / PDI)</h1>
        <p class="muted">12-section component checklist, photo evidence, repair estimates, and admin-reviewed BUY / NEGOTIATE / AVOID reports.</p>
      </div>
      <div class="flex-row">
        <button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="mine">My Bookings</button>
        ${x ? '<button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="assigned">Assigned to Me</button>' : ""}
        ${Me("admin") ? '<button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="all">All Bookings (Admin)</button>' : ""}
      </div>
    </div>

    <div class="alert alert-warn section-block small-text">
      <strong>Inspection Integrity Policy:</strong> Items marked <code>not_tested</code> or <code>not_checked</code> NEVER count as passed.
      A visual inspection is not a full mechanical diagnosis and cannot guarantee hidden defects do not exist.
    </div>

    <div class="grid grid-2" style="grid-template-columns:minmax(260px, 0.9fr) 1.5fr;align-items:start;">
      <div class="card">
        <h2 class="h3">Inspection Bookings</h2>
        <div id="insp-list" class="stack"><div class="spinner"></div></div>
      </div>
      <div id="insp-detail" class="card">
        <p class="muted">Select an inspection booking on the left to view checklist findings, evidence, and report.</p>
      </div>
    </div>
  `;
  let u = Me("inspector", "garage_partner") && !Me("admin") ? "assigned" : "mine";
  const f = async () => {
    const g = document.getElementById("insp-list");
    try {
      const h = await D(`/api/inspections/bookings?scope=${u}`);
      if (!h.bookings.length) {
        g.innerHTML = `<p class="small-text muted">No bookings in '${o(u)}' view. Book a PPI from any car/bike listing or Vehicle I Want.</p>`;
        return;
      }
      g.innerHTML = h.bookings.map(
        (_) => `
          <button type="button" class="card insp-item-btn" data-id="${_.id}" style="text-align:left;cursor:pointer;padding:10px;border-color:${String(_.id) === String(s) ? "var(--primary)" : "var(--border)"};">
            <div class="flex-between">
              <strong>#${_.id} • ${o(_.year)} ${o(_.make)} ${o(_.model)}</strong>
              ${Ee(_.status)}
            </div>
            <div class="small-text muted">${o(_.location)} • Preferred: ${lt(_.preferred_date)}</div>
            <div class="small-text muted">Fee: ${J(_.fee_amount)} (${o(_.payment_status)})</div>
          </button>`
      ).join(""), g.querySelectorAll(".insp-item-btn").forEach((_) => {
        _.addEventListener("click", () => c(_.dataset.id));
      }), s ? await c(s) : await c(h.bookings[0].id);
    } catch (h) {
      g.innerHTML = `<div class="alert alert-danger">${o(h.message)}</div>`;
    }
  }, c = async (g) => {
    const h = document.getElementById("insp-detail");
    h.innerHTML = '<div class="spinner"></div>';
    try {
      const _ = await D(`/api/inspections/bookings/${g}`), v = _.booking, C = _.vehicle, k = _.assignments[0] || null, M = Me("admin") || k && k.assignee_user_id === Q.user.id && (k.assignee_type !== "garage_partner" || k.acceptance_state === "accepted"), V = k && k.assignee_user_id === Q.user.id && k.acceptance_state === "pending", G = _.report ? `
          <div class="alert ${_.report.recommendation === "BUY" ? "alert-success" : _.report.recommendation === "AVOID" ? "alert-danger" : "alert-warn"}">
            <div class="flex-between">
              <div>
                <strong>Recommendation: ${o(_.report.recommendation)}</strong> (Report v${_.report.version} • ${o(_.report.report_date)})
              </div>
              ${Ee(_.report.review_status)}
            </div>
            <p style="margin-top:6px;">${o(_.report.recommendation_reasons)}</p>
            <p class="small-text">
              <strong>Estimated Repair Band:</strong> ${J(_.report.repair_total_low)} – ${J(_.report.repair_total_high)}<br/>
              <strong>Assumptions:</strong> ${o(_.report.repair_assumptions)}
            </p>
            ${_.report.market_val_low !== null ? `
              <p class="small-text">
                <strong>Market Range:</strong> ${J(_.report.market_val_low)} – ${J(_.report.market_val_high)}
                | <strong>Negotiation Band:</strong> ${J(_.report.negotiation_low)} – ${J(_.report.negotiation_high)}<br/>
                <em>Basis: ${o(_.report.valuation_basis)}</em>
              </p>` : `<p class="small-text"><em>${o(_.report.valuation_basis || "Market valuation omitted due to sparse comparables.")}</em></p>`}
            <p class="small-text"><strong>Limitations:</strong> ${o(_.report.limitations)}</p>
            <a href="/api/inspections/bookings/${v.id}/report.pdf" target="_blank" class="btn btn-secondary btn-sm">⬇ Download PDF Report</a>
          </div>` : `<div class="alert alert-info small-text">
             ${_.pending_report_count > 0 ? "An inspection report was submitted and is awaiting admin review/approval." : "No formal report submitted yet."}
           </div>`;
      h.innerHTML = `
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <h2 class="h2">Booking #${v.id} — ${o(C.year)} ${o(C.make)} ${o(C.model)}</h2>
            <p class="small-text muted">${Nt(C.odometer_km)} • ${o(v.location)} • Customer: ${o(_.customer.full_name)}</p>
          </div>
          ${Ee(v.status)}
        </div>

        ${k ? `
          <div class="alert alert-info small-text" style="margin-bottom:10px;">
            <strong>Assigned To:</strong> ${o(k.assignee_name)} (${o(k.assignee_type)}) —
            Acceptance: ${Ee(k.acceptance_state)}
            ${V ? `
              <div class="flex-row" style="margin-top:8px;">
                <button type="button" class="btn btn-success btn-sm" id="btn-accept-assign">Accept Assignment</button>
                <button type="button" class="btn btn-danger btn-sm" id="btn-reject-assign">Reject Assignment</button>
              </div>` : ""}
          </div>` : '<div class="alert alert-warn small-text" style="margin-bottom:10px;">Awaiting admin assignment to an inspector or garage partner.</div>'}

        ${G}

        <div class="flex-between" style="margin:14px 0 8px;">
          <h3 class="h3">12-Section Checklist (${_.checklist_summary.checked}/${_.checklist_summary.total} checked, ${_.checklist_summary.not_tested_or_unchecked} not tested)</h3>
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
                ${_.checklist.map(
        (O) => `
                  <tr data-key="${o(O.item_key)}">
                    <td><strong>${o(O.item_label)}</strong><div class="small-text muted">${o(O.section.replaceAll("_", " "))}</div></td>
                    <td>
                      <select class="ck-state" ${M ? "" : "disabled"}>
                        <option value="not_tested" ${O.state === "not_tested" ? "selected" : ""}>not_tested</option>
                        <option value="not_checked" ${O.state === "not_checked" ? "selected" : ""}>not_checked</option>
                        <option value="not_applicable" ${O.state === "not_applicable" ? "selected" : ""}>not_applicable</option>
                        <option value="checked" ${O.state === "checked" ? "selected" : ""}>checked</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-cond" ${M ? "" : "disabled"}>
                        <option value="na" ${O.condition_rating === "na" ? "selected" : ""}>na</option>
                        <option value="good" ${O.condition_rating === "good" ? "selected" : ""}>good</option>
                        <option value="fair" ${O.condition_rating === "fair" ? "selected" : ""}>fair</option>
                        <option value="attention" ${O.condition_rating === "attention" ? "selected" : ""}>attention</option>
                        <option value="critical" ${O.condition_rating === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-sev" ${M ? "" : "disabled"}>
                        <option value="none" ${O.severity === "none" ? "selected" : ""}>none</option>
                        <option value="minor" ${O.severity === "minor" ? "selected" : ""}>minor</option>
                        <option value="moderate" ${O.severity === "moderate" ? "selected" : ""}>moderate</option>
                        <option value="major" ${O.severity === "major" ? "selected" : ""}>major</option>
                        <option value="critical" ${O.severity === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td style="min-width:130px;">
                      <input type="number" class="ck-low" value="${O.repair_est_low}" min="0" placeholder="Min" style="width:60px;" ${M ? "" : "disabled"} />
                      <input type="number" class="ck-high" value="${O.repair_est_high}" min="0" placeholder="Max" style="width:60px;" ${M ? "" : "disabled"} />
                    </td>
                    <td style="min-width:160px;">
                      <input type="text" class="ck-defect" value="${o(O.defect_description || O.remarks || "")}" placeholder="Findings / remarks" ${M ? "" : "disabled"} />
                    </td>
                  </tr>`
      ).join("")}
              </tbody>
            </table>
          </div>
          ${M ? '<button type="submit" class="btn btn-primary btn-sm" style="align-self:flex-start;">Save Checklist Progress</button>' : ""}
        </form>

        <div class="section-block" style="margin-top:16px;">
          <h3 class="h3">Photo Evidence (${_.evidence.length})</h3>
          <div class="grid grid-3" style="margin-bottom:10px;">
            ${_.evidence.map(
        (O) => `
              <div class="card" style="padding:8px;">
                <img src="${o(O.url)}" alt="${o(O.caption)}" style="width:100%;height:110px;object-fit:cover;border-radius:6px;" />
                <div class="small-text" style="margin-top:4px;">${o(O.caption)}</div>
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
      `, V && (h.querySelector("#btn-accept-assign").addEventListener("click", async () => {
        await D(`/api/inspections/bookings/${v.id}/respond`, {
          method: "POST",
          body: { acceptance_state: "accepted", response_note: "Accepted by partner" }
        }), A("Assignment accepted!", "success"), c(v.id);
      }), h.querySelector("#btn-reject-assign").addEventListener("click", async () => {
        await D(`/api/inspections/bookings/${v.id}/respond`, {
          method: "POST",
          body: { acceptance_state: "rejected", response_note: "Unavailable for slot" }
        }), A("Assignment rejected.", "info"), c(v.id);
      })), M && (h.querySelector("#checklist-form").addEventListener("submit", async (O) => {
        O.preventDefault();
        const ce = [];
        h.querySelectorAll("tbody tr[data-key]").forEach((W) => {
          ce.push({
            item_key: W.dataset.key,
            state: W.querySelector(".ck-state").value,
            condition_rating: W.querySelector(".ck-cond").value,
            severity: W.querySelector(".ck-sev").value,
            repair_est_low: Number(W.querySelector(".ck-low").value || 0),
            repair_est_high: Number(W.querySelector(".ck-high").value || 0),
            defect_description: W.querySelector(".ck-defect").value || null
          });
        });
        try {
          await D(`/api/inspections/bookings/${v.id}/checklist`, { method: "PUT", body: { items: ce } }), A("Checklist saved! (Untested items remain strictly marked not passed.)", "success"), c(v.id);
        } catch (W) {
          A(W.message, "error");
        }
      }), h.querySelector("#evidence-form").addEventListener("submit", async (O) => {
        O.preventDefault();
        const ce = h.querySelector("#ev-file").files[0], W = h.querySelector("#ev-caption").value;
        try {
          const ae = await wn(ce, "inspection_evidence", "inspection_booking", v.id);
          await D(`/api/inspections/bookings/${v.id}/evidence`, {
            method: "POST",
            body: { file_id: ae.file.id, caption: W }
          }), A("Evidence photo uploaded!", "success"), c(v.id);
        } catch (ae) {
          A(ae.message, "error");
        }
      }), h.querySelector("#submit-report-form").addEventListener("submit", async (O) => {
        O.preventDefault();
        const ce = new FormData(O.target);
        try {
          await D(`/api/inspections/bookings/${v.id}/report`, {
            method: "POST",
            body: {
              recommendation: ce.get("recommendation"),
              recommendation_reasons: ce.get("recommendation_reasons"),
              repair_assumptions: ce.get("repair_assumptions")
            }
          }), A("Report submitted for admin approval!", "success"), c(v.id);
        } catch (W) {
          A(W.message, "error");
        }
      }));
    } catch (_) {
      h.innerHTML = `<div class="alert alert-danger">${o(_.message)}</div>`;
    }
  };
  p.querySelectorAll(".scope-tab").forEach((g) => {
    g.addEventListener("click", () => {
      u = g.dataset.scope, f();
    });
  }), await f();
}
async function Kd(p, b) {
  const s = b === "bike" ? "Motorcycles & Touring" : "Used Cars Collection", x = new URLSearchParams(window.location.search);
  p.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Verified Marketplace · ${o(b === "bike" ? "2-Wheelers" : "4-Wheelers")}</span>
        <h1 class="h1" style="margin-top:10px;">${o(s)}</h1>
        <p class="muted">Filter by make, model, budget, year, kilometres, fuel, transmission, and city. Demo records are clearly labelled.</p>
      </div>
      <div class="flex-row">
        <a href="/vehicle-want" data-link class="btn btn-secondary">Found a ${b} elsewhere? Evaluate it</a>
      </div>
    </div>

    <form id="market-filter-form" class="card section-block">
      <div class="form-grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));">
        <div class="field">
          <label for="f-q">Keyword</label>
          <input id="f-q" name="q" value="${o(x.get("q") || "")}" placeholder="e.g. Swift, BMW, Classic 350" />
        </div>
        <div class="field">
          <label for="f-make">Make</label>
          <input id="f-make" name="make" value="${o(x.get("make") || "")}" placeholder="e.g. Hyundai, Tata" />
        </div>
        <div class="field">
          <label for="f-min-price">Min Price (₹)</label>
          <input id="f-min-price" name="min_price" type="number" min="0" value="${o(x.get("min_price") || "")}" />
        </div>
        <div class="field">
          <label for="f-max-price">Max Price (₹)</label>
          <input id="f-max-price" name="max_price" type="number" min="0" value="${o(x.get("max_price") || "")}" />
        </div>
        <div class="field">
          <label for="f-min-year">Min Year</label>
          <input id="f-min-year" name="min_year" type="number" min="1980" max="2027" value="${o(x.get("min_year") || "")}" />
        </div>
        <div class="field">
          <label for="f-max-km">Max Km</label>
          <input id="f-max-km" name="max_km" type="number" min="0" value="${o(x.get("max_km") || "")}" />
        </div>
        <div class="field">
          <label for="f-fuel">Fuel</label>
          <select id="f-fuel" name="fuel_type">
            <option value="">Any Fuel</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="CNG">CNG</option>
            <option value="Electric">Electric</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>
        <div class="field">
          <label for="f-trans">Transmission</label>
          <select id="f-trans" name="transmission">
            <option value="">Any</option>
            <option value="Manual">Manual</option>
            <option value="Automatic">Automatic</option>
            <option value="CVT">CVT</option>
            <option value="AMT">AMT</option>
          </select>
        </div>
        <div class="field">
          <label for="f-location">City / State</label>
          <input id="f-location" name="location" placeholder="e.g. Pune, Bengaluru" />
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
      <div class="flex-row" style="margin-top:16px;">
        <button type="submit" class="btn btn-primary btn-sm">Apply Filters</button>
        <button type="button" id="reset-filters-btn" class="btn btn-ghost btn-sm">Reset Filters</button>
      </div>
    </form>

    <div id="market-results" class="other-grid">
      <div class="state-box"><div class="spinner"></div><p>Loading ${o(b)}s...</p></div>
    </div>
  `;
  const u = document.getElementById("market-filter-form"), f = async () => {
    const c = document.getElementById("market-results"), g = new FormData(u), h = new URLSearchParams({ category: b, page_size: "24" });
    for (const [_, v] of g.entries())
      String(v).trim() && h.set(_, String(v).trim());
    try {
      const _ = await D(`/api/listings?${h.toString()}`);
      if (!_.items.length) {
        c.innerHTML = `<div style="grid-column:1/-1;">${mt("No matching vehicles found", "Try broadening your price, year, or location filters.")}</div>`;
        return;
      }
      const v = String(g.get("q") || "").trim();
      c.innerHTML = _.items.map((C) => Yn(C, { highlightQuery: v })).join(""), Gn(c);
    } catch (_) {
      c.innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${o(_.message)}</div>`;
    }
  };
  u.addEventListener("submit", (c) => {
    c.preventDefault(), f();
  }), document.getElementById("reset-filters-btn").addEventListener("click", () => {
    u.reset(), f();
  }), await f();
}
async function Sp(p, b) {
  var s;
  p.innerHTML = '<div class="state-box"><div class="spinner"></div><p>Loading vehicle showcase...</p></div>';
  try {
    const u = (await D(`/api/listings/${b}`)).listing, f = u.vehicle, c = f.category === "bike" ? Q.publicSettings.inspection_fee_bike : Q.publicSettings.inspection_fee_car, g = u.gallery && u.gallery.length ? `<img src="${o(u.gallery[0].url)}" alt="${o(f.year + " " + f.make + " " + f.model)}" />` : nu(f.category), h = u.gallery && u.gallery.length > 1 ? `<div class="grid grid-2" style="margin-top:16px;">${u.gallery.slice(1).map((v) => `<img src="${o(v.url)}" alt="Additional vehicle view" style="width:100%;max-height:200px;object-fit:contain;border-radius:10px;background:#121513;padding:8px;border:1px solid var(--line);" />`).join("")}</div>` : "", _ = (((s = u.seller) == null ? void 0 : s.display_name) || "AS").split(" ").filter(Boolean).slice(0, 2).map((v) => v[0].toUpperCase()).join("");
    p.innerHTML = `
      <section class="top-surface" aria-label="Vehicle Showroom Stage">
        <div class="showcase-inner">
          <div class="flex-between">
            <nav class="breadcrumb-line" aria-label="Breadcrumb">
              <a href="/" data-link>Home</a>
              <span>/</span>
              <a href="/${f.category === "bike" ? "bikes" : "cars"}" data-link>${f.category === "bike" ? "Bikes" : "Cars"}</a>
              <span>/</span>
              <span>${o(f.year)} ${o(f.make)} ${o(f.model)}</span>
            </nav>
            <div class="flex-row">
              ${u.is_demo ? be("DEMO DATA", "demo", "◈") : ""}
              ${be(u.listing_state, "info", "•")}
              ${be(`Docs: ${u.document_review_state.replaceAll("_", " ")}`, u.document_review_state === "reviewed" ? "success" : "warn", "✓")}
            </div>
          </div>

          <div class="poster-heading">
            <span class="eyebrow-label" style="justify-content:center;margin-bottom:10px;">
              <span class="status-dot"></span> ${o(f.city || "India")}${f.state ? `, ${o(f.state)}` : ""} · ${o(f.color || "Studio Edition")}
            </span>
            <small>${o(f.make)} · ${o(f.year)}</small>
            <h1>${o(f.model)} ${o(f.variant || "")}</h1>
          </div>

          <div class="photo-stage-box">
            ${g}
          </div>
        </div>

        <div class="spec-strip">
          <div class="spec-strip-cell spec-strip-price">
            <span class="label">${u.negotiable ? "Asking Price (Negotiable)" : "Fixed Asking Price"}</span>
            <span class="spec-value">${J(u.asking_price)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Year</span>
            <span class="spec-value">${o(f.year)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Odometer</span>
            <span class="spec-value">${Nt(f.odometer_km)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Fuel</span>
            <span class="spec-value">${o(f.fuel_type)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Transmission</span>
            <span class="spec-value">${o(f.transmission)}</span>
          </div>
          <div class="spec-strip-actions">
            <button type="button" id="btn-book-ppi" class="btn btn-accent btn-sm">Book PPI (${J(c)})</button>
            <button type="button" id="btn-chat-seller" class="btn btn-secondary btn-sm">Message Seller</button>
          </div>
        </div>
      </section>

      <section class="spec-cards section-block" aria-label="Technical Details, Inspection, and Seller Trust">
        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">01</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h6M7 16h8"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>Specifications &amp; Vehicle History.</strong> ${o(u.description)}</p>
            ${h}
          </div>
          <dl class="spec-dl">
            <div><dt>Category</dt><dd>${o(f.category.toUpperCase())}</dd></div>
            <div><dt>Engine / Motor</dt><dd>${o(f.engine_spec || "Not specified")}</dd></div>
            <div><dt>Exterior Color</dt><dd>${o(f.color || "Not specified")}</dd></div>
            <div><dt>Masked Reg Prefix</dt><dd>${o(f.reg_prefix_masked || "Hidden / Private")}</dd></div>
            <div><dt>Location</dt><dd>${o(f.city || "")}${f.state ? `, ${o(f.state)}` : ""}</dd></div>
            <div><dt>Listed Date</dt><dd>${lt(u.created_at)}</dd></div>
          </dl>
        </div>

        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">02</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>PPI &amp; Listing Completeness.</strong> ${o(u.completeness.disclaimer)}</p>
            ${u.approved_inspection ? `
              <div class="alert ${u.approved_inspection.recommendation === "BUY" ? "alert-success" : "alert-warn"}" style="margin-top:14px;">
                <strong>Approved PPI Report (v${u.approved_inspection.version})</strong><br/>
                Verdict: <strong>${o(u.approved_inspection.recommendation)}</strong> (${o(u.approved_inspection.report_date)})<br/>
                <a href="/inspections?booking=${u.approved_inspection.booking_id}" data-link class="btn btn-secondary btn-sm" style="margin-top:10px;">Open Full Report</a>
              </div>` : ""}
          </div>
          <div>
            <dl class="spec-dl">
              <div><dt>Completeness Score</dt><dd>${u.completeness.completeness_score} / 100</dd></div>
            </dl>
            <ul class="small-text muted" style="padding-left:18px;margin:10px 0 0;">
              ${u.completeness.factors.map((v) => `<li>${o(v)}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">03</span>
            <span class="garage-round">${o(_)}</span>
          </div>
          <div>
            <p class="spec-lead"><strong>${o(u.seller.display_name)}</strong> (${o(u.seller.seller_type.replaceAll("_", " "))}) — ${o(u.seller.city || "")}</p>
            <p class="small-text muted" style="margin-top:8px;">Badges strictly describe checked records — separate from seller reputation.</p>
            <div class="flex-row" style="margin-top:12px;">${tu(u.seller.verified_badges)}</div>
          </div>
          <div>
            <dl class="spec-dl">
              <div><dt>Seller Rating</dt><dd>${u.seller.reputation.rating_avg ? `${u.seller.reputation.rating_avg} / 5` : "No ratings yet"}</dd></div>
              <div><dt>Reviews / Orders</dt><dd>${u.seller.reputation.review_count} reviews · ${u.seller.reputation.completed_orders} simulated</dd></div>
            </dl>
            <div class="flex-row" style="margin-top:16px;">
              <button type="button" id="btn-add-to-garage" class="btn btn-secondary btn-sm">+ Add to My Garage</button>
              <a href="/parts?vehicle_category=${o(f.category)}&make=${encodeURIComponent(f.make)}&model=${encodeURIComponent(f.model)}&year=${f.year}" data-link class="btn btn-secondary btn-sm">Compatible Parts</a>
              <button type="button" id="btn-report-listing" class="btn btn-ghost btn-sm">Report</button>
            </div>
          </div>
        </div>
      </section>
    `, document.getElementById("btn-book-ppi").addEventListener("click", () => {
      if (!Q.user) {
        A("Please sign in first to book an inspection.", "error"), window.appNavigate("/account");
        return;
      }
      De("Book Pre-Purchase Inspection (PPI/PDI)", `
        <div class="alert alert-demo" style="margin-bottom:14px;">
          <strong>Simulated Academic Checkout:</strong> Standard fee ${J(c)} (Comprehensive 1.4x). No real money is charged.
        </div>
        <form id="ppi-book-form" class="form-grid">
          <div class="field">
            <label for="ppi-pkg">Inspection Package</label>
            <select id="ppi-pkg" name="package_type">
              <option value="ppi_standard">PPI Standard (${J(c)})</option>
              <option value="ppi_comprehensive">PPI Comprehensive (${J(Math.round(c * 1.4))})</option>
            </select>
          </div>
          <div class="field">
            <label for="ppi-date">Preferred Date</label>
            <input id="ppi-date" name="preferred_date" type="date" required value="${new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10)}" />
          </div>
          <div class="field full">
            <label for="ppi-loc">Inspection Location</label>
            <input id="ppi-loc" name="location" required value="${o((f.city || "") + (f.state ? ", " + f.state : ""))}" />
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
      `, (v) => {
        v.querySelector("#ppi-book-form").addEventListener("submit", async (C) => {
          C.preventDefault();
          const k = new FormData(C.target);
          try {
            const M = await D("/api/inspections/bookings", {
              method: "POST",
              body: {
                listing_id: u.id,
                package_type: k.get("package_type"),
                preferred_date: k.get("preferred_date"),
                location: k.get("location"),
                payment_method: k.get("payment_method"),
                notes: k.get("notes") || null
              }
            });
            Oe(), A(`Simulated PPI Booking #${M.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${M.booking.id}`);
          } catch (M) {
            A(M.message, "error");
          }
        });
      });
    }), document.getElementById("btn-chat-seller").addEventListener("click", async () => {
      if (!Q.user) {
        A("Please sign in to message the seller.", "error"), window.appNavigate("/account");
        return;
      }
      if (Q.user.id === u.seller_id) {
        A("This is your own listing.", "info");
        return;
      }
      try {
        const v = await D("/api/conversations", {
          method: "POST",
          body: {
            context_type: "listing",
            context_id: u.id,
            recipient_user_id: u.seller_id,
            initial_message: `Hi, I am interested in your ${f.year} ${f.make} ${f.model} (Listing #${u.id}).`
          }
        });
        window.appNavigate(`/messages?conv=${v.conversation.id}`);
      } catch (v) {
        A(v.message, "error");
      }
    }), document.getElementById("btn-add-to-garage").addEventListener("click", async () => {
      if (!Q.user) {
        A("Sign in to add vehicles to My Garage.", "error"), window.appNavigate("/account");
        return;
      }
      try {
        await D("/api/garage/vehicles", {
          method: "POST",
          body: { listing_id: u.id, current_odometer: f.odometer_km, purchase_price: u.asking_price }
        }), A("Added to My Garage with smart maintenance reminders!", "success"), window.appNavigate("/garage");
      } catch (v) {
        A(v.message, "error");
      }
    }), document.getElementById("btn-report-listing").addEventListener("click", () => {
      if (!Q.user) {
        A("Sign in to report a listing.", "error");
        return;
      }
      De("Report Listing", `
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
      `, (v) => {
        v.querySelector("#report-listing-form").addEventListener("submit", async (C) => {
          C.preventDefault();
          const k = new FormData(C.target);
          try {
            await D("/api/complaints", {
              method: "POST",
              body: { target_type: "listing", target_id: u.id, reason: k.get("reason"), details: k.get("details") }
            }), Oe(), A("Complaint submitted for admin moderation.", "success");
          } catch (M) {
            A(M.message, "error");
          }
        });
      });
    });
  } catch (x) {
    p.innerHTML = `<div class="alert alert-danger">${o(x.message)}</div>`;
  }
}
async function Ep(p) {
  if (!Q.user) {
    p.innerHTML = mt(
      "Sign in to access Messages",
      "Chat safely with sellers, inspectors, and parts suppliers, attach files, or launch a simulated masked call without revealing phone numbers.",
      '<a href="/account" data-link class="btn btn-primary">Sign In</a>'
    );
    return;
  }
  const b = new URLSearchParams(window.location.search);
  let s = b.get("conv") ? Number(b.get("conv")) : null;
  p.innerHTML = `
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
  const x = async () => {
    const f = document.getElementById("conv-list");
    try {
      const c = await D("/api/conversations");
      if (!c.conversations.length) {
        f.innerHTML = '<p class="small-text muted">No conversations yet. Start one from any vehicle listing.</p>';
        return;
      }
      s || (s = c.conversations[0].id), f.innerHTML = c.conversations.map((g) => {
        const h = g.participant_a_id === Q.user.id ? g.participant_b_name : g.participant_a_name;
        return `
            <button type="button" class="card conv-btn" data-id="${g.id}" style="text-align:left;padding:10px;cursor:pointer;border-color:${g.id === s ? "var(--primary)" : "var(--border)"};">
              <div class="flex-between">
                <strong>${o(h)}</strong>
                ${Ee(g.status)}
              </div>
              <div class="small-text muted">${o(g.context_type)} ${g.context_id ? `#${g.context_id}` : ""}</div>
              <div class="small-text muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${o(g.last_message || "")}</div>
            </button>`;
      }).join(""), f.querySelectorAll(".conv-btn").forEach((g) => {
        g.addEventListener("click", () => {
          s = Number(g.dataset.id), u(s);
        });
      }), await u(s);
    } catch (c) {
      f.innerHTML = `<div class="alert alert-danger">${o(c.message)}</div>`;
    }
  }, u = async (f) => {
    const c = document.getElementById("conv-thread");
    c.innerHTML = '<div class="spinner"></div>';
    try {
      const g = await D(`/api/conversations/${f}`), h = g.conversation, _ = h.participant_a_id === Q.user.id ? h.participant_b : h.participant_a, v = h.status === "blocked";
      c.innerHTML = `
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <h2 class="h2">${o(_ ? _.full_name : "Participant")}</h2>
            <span class="small-text muted">Context: ${o(h.context_type)} ${h.context_id ? `#${h.context_id}` : ""}</span>
          </div>
          <div class="flex-row">
            <button type="button" id="btn-sim-call" class="btn btn-secondary btn-sm" ${v ? "disabled" : ""}>📞 Simulated Masked Call</button>
            <button type="button" id="btn-block-conv" class="btn btn-ghost btn-sm">${v ? "Unblock" : "Block"}</button>
            <button type="button" id="btn-report-conv" class="btn btn-ghost btn-sm">⚑ Report</button>
          </div>
        </div>

        <div class="chat-messages">
          ${g.messages.map((k) => `
              <div class="msg-bubble ${k.is_simulated_call_event ? "call-event" : k.sender_id === Q.user.id ? "mine" : ""}">
                <div class="small-text muted"><strong>${o(k.sender_name)}</strong> • ${lt(k.created_at)}</div>
                <div>${o(k.body)}</div>
                ${k.attachment_url ? `<div class="small-text" style="margin-top:4px;"><a href="${o(k.attachment_url)}" target="_blank">📎 ${o(k.attachment_name || "Attachment")}</a></div>` : ""}
              </div>`).join("") || '<p class="small-text muted">No messages yet.</p>'}
        </div>

        ${v ? '<div class="alert alert-danger small-text" style="margin-top:10px;">This conversation is blocked. Messaging is disabled.</div>' : `
          <form id="msg-send-form" class="stack" style="margin-top:12px;">
            <div class="flex-row">
              <input id="msg-body" name="body" required placeholder="Type a message..." style="flex:1;padding:9px 10px;border:1px solid var(--border-strong);border-radius:6px;" />
              <input id="msg-file" type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" style="max-width:210px;" />
              <button type="submit" class="btn btn-primary btn-sm">Send</button>
            </div>
          </form>`}
      `;
      const C = c.querySelector("#msg-send-form");
      C && C.addEventListener("submit", async (k) => {
        k.preventDefault();
        const M = c.querySelector("#msg-body").value, V = c.querySelector("#msg-file");
        try {
          let G = null;
          V.files && V.files[0] && (G = (await wn(V.files[0], "chat_attachment", "conversation", f)).file.id), await D(`/api/conversations/${f}/messages`, {
            method: "POST",
            body: { body: M, attachment_file_id: G }
          }), u(f);
        } catch (G) {
          A(G.message, "error");
        }
      }), c.querySelector("#btn-sim-call").addEventListener("click", async () => {
        try {
          const M = (await D(`/api/conversations/${f}/simulate-call`, { method: "POST" })).simulated_call;
          De("Simulated Masked Call (Academic Demo)", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED CALL ONLY:</strong> ${o(M.disclaimer)}
            </div>
            <p><strong>Session Reference:</strong> <code>${o(M.session_ref)}</code></p>
            <p><strong>Simulated Masked Bridge:</strong> <code>${o(M.masked_bridge_number)}</code></p>
            <p><strong>Status:</strong> ${o(M.status)}</p>
          `), u(f);
        } catch (k) {
          A(k.message, "error");
        }
      }), c.querySelector("#btn-block-conv").addEventListener("click", async () => {
        try {
          await D(`/api/conversations/${f}/block?block=${!v}`, { method: "POST" }), A(v ? "Conversation unblocked." : "Conversation blocked.", "info"), x();
        } catch (k) {
          A(k.message, "error");
        }
      }), c.querySelector("#btn-report-conv").addEventListener("click", () => {
        De("Report Conversation", `
          <form id="rep-conv-form" class="form-grid">
            <div class="field full"><label>Reason</label><input name="reason" required placeholder="e.g. Spam or abusive message"/></div>
            <div class="field full"><label>Details</label><textarea name="details" required></textarea></div>
            <div class="field full"><button type="submit" class="btn btn-danger">Submit Report</button></div>
          </form>
        `, (k) => {
          k.querySelector("#rep-conv-form").addEventListener("submit", async (M) => {
            M.preventDefault();
            const V = new FormData(M.target);
            await D("/api/complaints", {
              method: "POST",
              body: { target_type: "conversation", target_id: f, reason: V.get("reason"), details: V.get("details") }
            }), Oe(), A("Report submitted for admin review.", "success");
          });
        });
      });
    } catch (g) {
      c.innerHTML = `<div class="alert alert-danger">${o(g.message)}</div>`;
    }
  };
  await x();
}
async function $p(p) {
  const b = new URLSearchParams(window.location.search);
  let s = b.get("system_zone") || "", x = [];
  if (Q.user)
    try {
      x = (await D("/api/garage/vehicles")).vehicles || [];
    } catch {
      x = [];
    }
  p.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Compatibility &amp; OEM Fitment</span>
        <h1 class="h1" style="margin-top:10px;">Smart Parts Finder</h1>
        <p class="muted">Auto-filter from My Garage, compare OEM vs Aftermarket vs Used prices, inspect system zones, or check assistive image cues.</p>
      </div>
      <a href="/reverse-auction" data-link class="btn btn-primary">Can't find it? Post Reverse Auction Request</a>
    </div>

    <div class="grid grid-2 section-block" style="grid-template-columns:1.2fr 1fr;align-items:start;">
      <form id="parts-filter-form" class="card form-grid">
        <div class="field full">
          <label for="p-gv">Auto-Filter by My Garage Vehicle</label>
          <select id="p-gv" name="garage_vehicle_id">
            <option value="">-- Optional: Select from My Garage --</option>
            ${x.map(
    (c) => `<option value="${c.garage_vehicle.id}" ${String(c.garage_vehicle.id) === b.get("garage_vehicle_id") ? "selected" : ""}>
                  ${o(c.vehicle.year)} ${o(c.vehicle.make)} ${o(c.vehicle.model)} (${o(c.vehicle.category)})
                </option>`
  ).join("")}
          </select>
        </div>
        <div class="field">
          <label for="p-cat">Vehicle Category</label>
          <select id="p-cat" name="vehicle_category">
            <option value="">Cars &amp; Bikes</option>
            <option value="car" ${b.get("vehicle_category") === "car" ? "selected" : ""}>Car</option>
            <option value="bike" ${b.get("vehicle_category") === "bike" ? "selected" : ""}>Bike</option>
          </select>
        </div>
        <div class="field"><label for="p-make">Make</label><input id="p-make" name="make" value="${o(b.get("make") || "")}" placeholder="e.g. Maruti Suzuki" /></div>
        <div class="field"><label for="p-model">Model</label><input id="p-model" name="model" value="${o(b.get("model") || "")}" placeholder="e.g. Swift" /></div>
        <div class="field"><label for="p-year">Year</label><input id="p-year" name="year" type="number" value="${o(b.get("year") || "")}" placeholder="e.g. 2021" /></div>
        <div class="field"><label for="p-oem">OEM Part Number</label><input id="p-oem" name="oem_number" placeholder="e.g. 55810M75J00" /></div>
        <div class="field">
          <label for="p-cond">Condition</label>
          <select id="p-cond" name="condition">
            <option value="">All Conditions</option>
            <option value="new_oem">New OEM</option>
            <option value="new_aftermarket">New Aftermarket</option>
            <option value="refurbished">Refurbished</option>
            <option value="used">Used</option>
          </select>
        </div>
        <div class="field full"><label for="p-q">Part Name / Keyword</label><input id="p-q" name="q" placeholder="e.g. Brake Pad, Oil Filter, Chain Kit" /></div>
        <div class="field full flex-row">
          <button type="submit" class="btn btn-primary btn-sm">Search Compatible Parts</button>
          <button type="button" id="btn-img-identify" class="btn btn-secondary btn-sm">📷 Assistive Part-Image Helper</button>
        </div>
      </form>

      <div id="parts-diagram-host"></div>
    </div>

    <div id="parts-results" class="stack">
      <div class="state-box"><div class="spinner"></div><p>Searching spare parts...</p></div>
    </div>
  `;
  const u = () => {
    const c = document.getElementById("p-cat").value || "car", g = document.getElementById("parts-diagram-host");
    g.innerHTML = cp(c, s), g.querySelectorAll("[data-zone]").forEach((h) => {
      h.addEventListener("click", () => {
        s = h.dataset.zone, u(), f();
      });
    });
  }, f = async () => {
    const c = document.getElementById("parts-results"), g = new FormData(document.getElementById("parts-filter-form")), h = new URLSearchParams();
    for (const [_, v] of g.entries())
      String(v).trim() && h.set(_, String(v).trim());
    s && h.set("system_zone", s);
    try {
      const _ = await D(`/api/parts?${h.toString()}`);
      if (!_.parts.length) {
        c.innerHTML = mt(
          "No matching parts found",
          "Try clearing filters or post a Reverse Auction request so parts sellers can quote you directly.",
          '<a href="/reverse-auction" data-link class="btn btn-primary btn-sm">Post Reverse Auction Request</a>'
        );
        return;
      }
      c.innerHTML = _.parts.map((v) => {
        const C = v.fitment_status === "confirmed_fit" ? be("Confirmed fit", "success", "✓") : be("Possible match — verify before purchase", "warn", "?");
        return `
          <article class="card">
            <div class="flex-between">
              <div>
                <h2 class="h2">${o(v.name)} <span class="small-text muted">(${o(v.brand)})</span></h2>
                <div class="flex-row">
                  ${C}
                  ${be(v.system_zone.replaceAll("_", " "), "info", "⚙")}
                  ${v.oem_number ? `<span class="mono-tag">OEM: ${o(v.oem_number)}</span>` : ""}
                  ${v.is_safety_critical ? be("Safety-Critical Component", "danger", "!") : ""}
                </div>
              </div>
              <div style="text-align:right;">
                ${v.min_price !== null ? `<div class="price-tag">${J(v.min_price)}${v.max_price > v.min_price ? " – " + J(v.max_price) : ""}</div>` : ""}
                <button type="button" class="btn btn-ghost btn-sm alert-part-btn" data-part-id="${v.id}">🔔 Availability Alert</button>
              </div>
            </div>

            <p class="small-text muted" style="margin-top:8px;">${o(v.fitment_reason)} ${o(v.description || "")}</p>
            ${v.safety_warning ? `<div class="alert alert-danger small-text" style="margin:8px 0;">${o(v.safety_warning)}</div>` : ""}

            ${v.listings.length ? `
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
                    ${v.listings.map(
          (k) => `
                      <tr>
                        <td><strong>${o(k.seller_name)}</strong><div class="small-text muted">${o(k.location)}</div></td>
                        <td>${be(k.condition.replaceAll("_", " "), k.condition === "new_oem" ? "success" : "info", "•")}</td>
                        <td class="tabular"><strong>${J(k.price)}</strong></td>
                        <td>${k.stock_qty}</td>
                        <td class="small-text">${o(k.warranty_terms)}<div class="muted">${o(k.return_terms)}</div></td>
                        <td>
                          <button type="button" class="btn btn-primary btn-sm buy-part-btn" data-listing-id="${k.id}" data-part-name="${o(v.name)}" data-price="${k.price}">
                            Order (Simulated)
                          </button>
                        </td>
                      </tr>`
        ).join("")}
                  </tbody>
                </table>
              </div>` : '<p class="small-text muted">Out of stock across active sellers — set an Availability Alert or post a Reverse Auction request.</p>'}

            ${v.alternatives && v.alternatives.length ? `
              <div class="small-text muted" style="margin-top:8px;">
                <strong>Alternative / Related Parts in ${o(v.system_zone)}:</strong>
                ${v.alternatives.map((k) => `${o(k.name)} (${o(k.brand)})`).join(" • ")}
              </div>` : ""}
          </article>`;
      }).join(""), c.querySelectorAll(".alert-part-btn").forEach((v) => {
        v.addEventListener("click", async () => {
          if (!Q.user) {
            A("Sign in to enable availability alerts.", "error");
            return;
          }
          await D(`/api/parts/${v.dataset.partId}/alerts`, { method: "POST" }), A("Availability alert enabled!", "success");
        });
      }), c.querySelectorAll(".buy-part-btn").forEach((v) => {
        v.addEventListener("click", () => {
          if (!Q.user) {
            A("Please sign in to place a simulated parts order.", "error"), window.appNavigate("/account");
            return;
          }
          De("Confirm Simulated Part Order", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>Academic Prototype Notice:</strong> This creates a simulated demo order only. No real charge occurs.
            </div>
            <p>Item: <strong>${o(v.dataset.partName)}</strong> — Unit Price: <strong>${J(v.dataset.price)}</strong></p>
            <form id="sim-part-order-form" class="form-grid">
              <div class="field"><label>Quantity</label><input name="quantity" type="number" min="1" max="10" value="1" required/></div>
              <div class="field"><label>Simulated Method</label><select name="payment_method"><option value="simulated_upi">Simulated UPI</option><option value="simulated_card">Simulated Card</option><option value="direct_agreed">Direct Offline Agreed</option></select></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Confirm Simulated Order</button></div>
            </form>
          `, (C) => {
            C.querySelector("#sim-part-order-form").addEventListener("submit", async (k) => {
              k.preventDefault();
              const M = new FormData(k.target);
              try {
                const V = await D("/api/parts/orders", {
                  method: "POST",
                  body: {
                    part_listing_id: Number(v.dataset.listingId),
                    quantity: Number(M.get("quantity")),
                    payment_method: M.get("payment_method"),
                    confirm_simulated_order: !0
                  }
                });
                Oe(), A(`Simulated Order #${V.order.id} created!`, "success"), f();
              } catch (V) {
                A(V.message, "error");
              }
            });
          });
        });
      });
    } catch (_) {
      c.innerHTML = `<div class="alert alert-danger">${o(_.message)}</div>`;
    }
  };
  document.getElementById("parts-filter-form").addEventListener("submit", (c) => {
    c.preventDefault(), f();
  }), document.getElementById("p-cat").addEventListener("change", u), document.getElementById("p-gv").addEventListener("change", f), document.getElementById("btn-img-identify").addEventListener("click", () => {
    if (!Q.user) {
      A("Sign in to use the assistive part-image helper.", "error");
      return;
    }
    De("Assistive Part-Image Identification Helper", `
      <div class="alert alert-warn small-text" style="margin-bottom:10px;">
        <strong>Limitation:</strong> Image-based recognition provides assistive category cues only. An image alone NEVER confirms vehicle fitment.
      </div>
      <form id="part-img-form" class="form-grid">
        <div class="field full"><label>Upload Part Photo (JPEG/PNG/WEBP)</label><input id="pi-file" type="file" accept="image/jpeg,image/png,image/webp" required/></div>
        <div class="field full"><label>Optional Hint (text/label on box)</label><input id="pi-hint" placeholder="e.g. brake pad, oil filter"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Analyze Image Cues</button></div>
      </form>
      <div id="pi-out" style="margin-top:12px;"></div>
    `, (c) => {
      c.querySelector("#part-img-form").addEventListener("submit", async (g) => {
        g.preventDefault();
        const h = new FormData();
        h.append("file", c.querySelector("#pi-file").files[0]), h.append("hint_text", c.querySelector("#pi-hint").value || "");
        try {
          const _ = await D("/api/parts/identify-image", { method: "POST", body: h });
          c.querySelector("#pi-out").innerHTML = `
            <div class="alert alert-info small-text">
              <strong>${o(_.fitment_label)}</strong><br/>
              ${_.suggestions.map((v) => `• <strong>${o(v.suggested_category)}</strong>: ${o(v.label)} (${o(v.confidence_note)})`).join("<br/>")}
              <hr style="border:none;border-top:1px solid var(--border);margin:8px 0;"/>
              ${o(_.disclaimer)}
            </div>`;
        } catch (_) {
          A(_.message, "error");
        }
      });
    });
  }), u(), await f();
}
async function xp(p) {
  p.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> External Vehicle Evaluation</span>
        <h1 class="h1" style="margin-top:10px;">Vehicle I Want</h1>
        <p class="muted">
          Found a car or bike offline or on another portal? Enter its details to get an <strong>indicative estimate range</strong>
          (not a certified valuation), view comparable platform listings, or book an independent PPI/PDI inspection.
        </p>
      </div>
    </div>

    <div class="grid grid-2 section-block">
      <form id="vehicle-want-form" class="card form-grid">
        <h2 class="h2 full">External Vehicle Details</h2>
        <div class="field">
          <label for="vw-cat">Category</label>
          <select id="vw-cat" name="category">
            <option value="car">Car</option>
            <option value="bike">Bike</option>
          </select>
        </div>
        <div class="field">
          <label for="vw-year">Year</label>
          <input id="vw-year" name="year" type="number" min="1980" max="2027" value="2020" required />
        </div>
        <div class="field">
          <label for="vw-make">Make</label>
          <input id="vw-make" name="make" required placeholder="e.g. Hyundai, Royal Enfield" />
        </div>
        <div class="field">
          <label for="vw-model">Model</label>
          <input id="vw-model" name="model" required placeholder="e.g. i20, Classic 350" />
        </div>
        <div class="field">
          <label for="vw-variant">Variant (optional)</label>
          <input id="vw-variant" name="variant" placeholder="e.g. Sportz, Signals" />
        </div>
        <div class="field">
          <label for="vw-km">Odometer (km)</label>
          <input id="vw-km" name="odometer_km" type="number" min="0" value="35000" required />
        </div>
        <div class="field">
          <label for="vw-price">Seller Asking Price (₹)</label>
          <input id="vw-price" name="asking_price" type="number" min="1000" value="650000" required />
        </div>
        <div class="field">
          <label for="vw-loc">City / Location</label>
          <input id="vw-loc" name="location" required placeholder="e.g. Pune" />
        </div>
        <div class="field full">
          <label for="vw-photo">Optional Reference Photo (JPEG/PNG/WEBP)</label>
          <input id="vw-photo" type="file" accept="image/jpeg,image/png,image/webp" />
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
          <button type="submit" class="btn btn-primary">Generate Indicative Estimate</button>
        </div>
      </form>

      <div id="vw-result-panel" class="stack">
        <div class="card">
          <h2 class="h2">How Indicative Valuation Works</h2>
          <p class="small-text muted">
            The prototype compares your target vehicle against approved platform listings and a documented synthetic reference dataset,
            adjusting transparently for age and odometer mileage. Missing condition/document details are always flagged explicitly.
          </p>
        </div>
        <div id="vw-history-box" class="card">
          <h3 class="h3">Your Recent Evaluations</h3>
          <div id="vw-history-list" class="small-text muted">Sign in to view saved evaluations.</div>
        </div>
      </div>
    </div>
  `;
  const b = document.getElementById("vw-consent"), s = document.getElementById("vw-contact-wrap");
  b.addEventListener("change", () => {
    s.classList.toggle("hidden", !b.checked);
  }), await (async () => {
    if (Q.user)
      try {
        const u = await D("/api/vehicle-want"), f = document.getElementById("vw-history-list");
        if (!u.requests.length) {
          f.textContent = "No evaluations submitted yet.";
          return;
        }
        f.innerHTML = u.requests.slice(0, 5).map(
          (c) => `
          <div style="border-top:1px solid var(--border);padding:8px 0;">
            <strong>${o(c.year)} ${o(c.make)} ${o(c.model)}</strong> — Asking ${J(c.asking_price)}<br/>
            Indicative: ${J(c.estimate_low)} – ${J(c.estimate_high)} (${lt(c.estimate_date)})
            ${be(c.status, "info", "•")}
          </div>`
        ).join("");
      } catch {
      }
  })(), document.getElementById("vehicle-want-form").addEventListener("submit", async (u) => {
    if (u.preventDefault(), !Q.user) {
      A("Please sign in first to evaluate and save your request.", "error"), window.appNavigate("/account");
      return;
    }
    const f = new FormData(u.target);
    let c = null;
    const g = document.getElementById("vw-photo");
    try {
      g.files && g.files[0] && (c = (await wn(g.files[0], "private_doc", "vehicle_request")).file.id);
      const h = await D("/api/vehicle-want", {
        method: "POST",
        body: {
          category: f.get("category"),
          make: f.get("make"),
          model: f.get("model"),
          variant: f.get("variant") || null,
          year: Number(f.get("year")),
          odometer_km: Number(f.get("odometer_km")),
          asking_price: Number(f.get("asking_price")),
          location: f.get("location"),
          notes: f.get("notes") || null,
          seller_contact_consent: b.checked,
          seller_contact_note: f.get("seller_contact_note") || null,
          photo_file_id: c
        }
      }), _ = h.valuation, v = h.request, C = document.getElementById("vw-result-panel"), k = v.category === "bike" ? Q.publicSettings.inspection_fee_bike : Q.publicSettings.inspection_fee_car;
      C.innerHTML = `
        <div class="card">
          <div class="flex-between">
            <h2 class="h2">Indicative Valuation Result</h2>
            ${be(`Confidence: ${_.confidence}`, _.confidence === "medium" ? "info" : "warn", "◐")}
          </div>
          <div class="price-tag" style="font-size:1.5rem;margin:6px 0;">
            ${J(_.estimate_low)} – ${J(_.estimate_high)}
          </div>
          <p class="small-text muted">Estimate Date: ${o(_.estimate_date)} • Asking Price: ${J(v.asking_price)} (${Nt(v.odometer_km)})</p>
          ${_.asking_assessment ? `<p class="alert alert-info">${o(_.asking_assessment)}</p>` : ""}
          <p class="small-text"><strong>Data Basis:</strong> ${o(_.data_basis)}</p>
          <p class="small-text"><strong>Missing / Unverified Factors:</strong></p>
          <ul class="small-text muted" style="padding-left:18px;">
            ${_.missing_info.map((M) => `<li>${o(M)}</li>`).join("")}
          </ul>
          <div class="alert alert-warn small-text">${o(_.limitations)}</div>
          <div class="flex-row" style="margin-top:12px;">
            <button type="button" id="vw-book-ppi-btn" class="btn btn-primary">🔍 Request PPI/PDI Inspection (${J(k)})</button>
            <a href="/${v.category === "bike" ? "bikes" : "cars"}?make=${encodeURIComponent(v.make)}" data-link class="btn btn-secondary">Browse Similar Listings</a>
          </div>
        </div>
        ${h.similar_listings.length ? `
          <div class="card">
            <h3 class="h3">Similar Platform Listings</h3>
            <div id="vw-similar-grid" class="other-grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr));padding-top:72px;">${h.similar_listings.map(Yn).join("")}</div>
          </div>` : ""}
      `, Gn(document.getElementById("vw-similar-grid")), document.getElementById("vw-book-ppi-btn").addEventListener("click", async () => {
        try {
          const M = await D("/api/inspections/bookings", {
            method: "POST",
            body: {
              vehicle_request_id: v.id,
              package_type: "ppi_standard",
              preferred_date: new Date(Date.now() + 1728e5).toISOString().slice(0, 10),
              location: v.location,
              notes: `External vehicle evaluation #${v.id}: ${v.year} ${v.make} ${v.model}`,
              payment_method: "simulated_upi"
            }
          });
          A(`Simulated PPI Booking #${M.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${M.booking.id}`);
        } catch (M) {
          A(M.message, "error");
        }
      });
    } catch (h) {
      A(h.message, "error");
    }
  });
}
const Wl = [
  { href: "/", label: "Home" },
  { href: "/cars", label: "Cars" },
  { href: "/bikes", label: "Bikes" },
  { href: "/vehicle-want", label: "Vehicle I Want" },
  { href: "/inspections", label: "Inspections" },
  { href: "/garage", label: "My Garage" },
  { href: "/parts", label: "Spare Parts" },
  { href: "/reverse-auction", label: "Reverse Auction" },
  { href: "/messages", label: "Messages" }
];
function Pp(p, b, s) {
  return b === "/" || b === "" ? _p(p) : b === "/cars" ? Kd(p, "car") : b === "/bikes" ? Kd(p, "bike") : /^\/listings\/\d+$/.test(b) ? Sp(p, b.split("/")[2]) : b === "/vehicle-want" ? xp(p) : b === "/inspections" ? wp(p) : b === "/garage" ? bp(p) : b.startsWith("/garage/shared/") ? kp(p, b.replace("/garage/shared/", "")) : b === "/parts" ? $p(p) : b === "/reverse-auction" ? mp(p) : b === "/messages" ? Ep(p) : b === "/account" ? Wi(p, s) : b === "/dashboard/seller" ? vp(p) : b === "/dashboard/parts-seller" ? gp(p) : b === "/dashboard/inspector" ? hp(p) : b === "/dashboard/admin" ? yp(p) : (p.innerHTML = `
    <div class="state-box">
      <h1 class="h2">Page Not Found</h1>
      <p class="muted">The requested route <code></code> does not exist.</p>
      <a href="/" data-link class="btn btn-primary btn-sm">Return Home</a>
    </div>`, p.querySelector("code").textContent = b, Promise.resolve());
}
function Xd() {
  return /* @__PURE__ */ S.createElement("span", { className: "brand" }, "AUTO", /* @__PURE__ */ S.createElement("span", null, "sphere"), /* @__PURE__ */ S.createElement("i", { "aria-hidden": "true" }));
}
function Cp({ onNavigate: p }) {
  const [b, s] = Pe.useState(!1), [x, u] = Pe.useState(""), [f, c] = Pe.useState([]), [g, h] = Pe.useState(!1), _ = Pe.useRef(null), v = Pe.useRef(null);
  return Pe.useEffect(() => {
    const C = (M) => {
      _.current && !_.current.contains(M.target) && s(!1);
    }, k = (M) => {
      var V;
      M.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes((V = document.activeElement) == null ? void 0 : V.tagName) ? (M.preventDefault(), s(!0), setTimeout(() => {
        var G;
        return (G = v.current) == null ? void 0 : G.focus();
      }, 20)) : M.key === "Escape" && s(!1);
    };
    return document.addEventListener("click", C), document.addEventListener("keydown", k), () => {
      document.removeEventListener("click", C), document.removeEventListener("keydown", k);
    };
  }, []), Pe.useEffect(() => {
    if (!b) return;
    let C = !1;
    h(!0);
    const k = x.trim() ? `?q=${encodeURIComponent(x.trim())}&page_size=6` : "?page_size=6";
    return D(`/api/listings${k}`).then((M) => {
      C || c(M.items || []);
    }).catch(() => {
      C || c([]);
    }).finally(() => {
      C || h(!1);
    }), () => {
      C = !0;
    };
  }, [b, x]), /* @__PURE__ */ S.createElement("div", { className: `nav-rech${b ? " open" : ""}`, ref: _, role: "search" }, /* @__PURE__ */ S.createElement(
    "button",
    {
      type: "button",
      className: "nr-trigger",
      "aria-expanded": b,
      "aria-label": "Quick search vehicles",
      onClick: () => {
        s((C) => !C), setTimeout(() => {
          var C;
          return (C = v.current) == null ? void 0 : C.focus();
        }, 20);
      }
    },
    /* @__PURE__ */ S.createElement("svg", { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true" }, /* @__PURE__ */ S.createElement("circle", { cx: "11", cy: "11", r: "7" }), /* @__PURE__ */ S.createElement("path", { d: "m20 20-3.5-3.5" })),
    /* @__PURE__ */ S.createElement("span", { className: "nr-ph" }, "Search make, model, city…"),
    /* @__PURE__ */ S.createElement("kbd", { className: "nr-kbd" }, "/")
  ), b && /* @__PURE__ */ S.createElement("div", { className: "nr-panel", role: "region", "aria-label": "Quick search results" }, /* @__PURE__ */ S.createElement("label", { className: "nr-q" }, /* @__PURE__ */ S.createElement("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true" }, /* @__PURE__ */ S.createElement("circle", { cx: "11", cy: "11", r: "7" }), /* @__PURE__ */ S.createElement("path", { d: "m20 20-3.5-3.5" })), /* @__PURE__ */ S.createElement(
    "input",
    {
      ref: v,
      type: "search",
      value: x,
      onChange: (C) => u(C.target.value),
      placeholder: "Search BMW, Swift, Classic 350, Pune…",
      autoComplete: "off"
    }
  )), /* @__PURE__ */ S.createElement("div", { className: "nr-results" }, g ? /* @__PURE__ */ S.createElement("div", { className: "small-text muted", style: { padding: "12px 8px" } }, "Searching listings…") : f.length === 0 ? /* @__PURE__ */ S.createElement("div", { className: "small-text muted", style: { padding: "12px 8px" } }, "No approved vehicles match “", x, "”. Try ", /* @__PURE__ */ S.createElement("a", { href: "/vehicle-want", "data-link": !0, onClick: () => s(!1) }, "Vehicle I Want"), ".") : f.map((C) => {
    var V, G;
    const k = C.vehicle, M = (G = (V = C.gallery) == null ? void 0 : V[0]) == null ? void 0 : G.url;
    return /* @__PURE__ */ S.createElement(
      "a",
      {
        key: C.id,
        href: `/listings/${C.id}`,
        "data-link": !0,
        className: "nr-res",
        onClick: () => s(!1)
      },
      M ? /* @__PURE__ */ S.createElement("img", { src: M, alt: `${k.year} ${k.make} ${k.model}` }) : /* @__PURE__ */ S.createElement("span", { className: "garage-round", style: { width: 48, height: 32, borderRadius: 6, fontSize: 10 } }, k.category.toUpperCase()),
      /* @__PURE__ */ S.createElement("div", { className: "nr-res-txt" }, /* @__PURE__ */ S.createElement("strong", null, k.year, " ", k.make, " ", k.model, " ", k.variant || ""), /* @__PURE__ */ S.createElement("small", null, J(C.asking_price), " · ", k.city, " · ", k.fuel_type))
    );
  })), /* @__PURE__ */ S.createElement("div", { className: "nr-foot" }, /* @__PURE__ */ S.createElement("span", null, f.length, " result", f.length === 1 ? "" : "s"), /* @__PURE__ */ S.createElement("div", { className: "flex-row" }, /* @__PURE__ */ S.createElement("a", { href: "/cars", "data-link": !0, onClick: () => s(!1) }, "All Cars"), /* @__PURE__ */ S.createElement("a", { href: "/bikes", "data-link": !0, onClick: () => s(!1) }, "All Bikes"), /* @__PURE__ */ S.createElement("a", { href: "/parts", "data-link": !0, onClick: () => s(!1) }, "Parts Finder")))));
}
function Lp() {
  const p = [];
  return Me("individual_seller", "dealer", "admin") && p.push(["/dashboard/seller", "Seller Workspace"]), Me("parts_seller", "admin") && p.push(["/dashboard/parts-seller", "Parts Seller Workspace"]), Me("inspector", "garage_partner", "admin") && p.push(["/dashboard/inspector", "Inspector / Partner"]), Me("admin") && p.push(["/dashboard/admin", "Admin Dashboard"]), p.length ? /* @__PURE__ */ S.createElement("div", { className: "role-bar" }, /* @__PURE__ */ S.createElement("div", { className: "role-bar-inner" }, /* @__PURE__ */ S.createElement("strong", null, "Workspaces"), p.map(([b, s]) => /* @__PURE__ */ S.createElement("a", { href: b, "data-link": !0, className: "btn btn-ghost btn-sm", key: b }, s)))) : null;
}
function Np() {
  const p = Pe.useRef(null), [b, s] = Pe.useState(
    () => window.location.pathname + window.location.search
  ), [x, u] = Pe.useState(!1), [f, c] = Pe.useState(!1), [g, h] = Pe.useState(!1), [_, v] = Pe.useState(!1), [, C] = Pe.useState(0), k = b.split("?")[0], M = Q.publicSettings.platform_title || "AutoSphere", V = Pe.useCallback(() => {
    C((W) => W + 1);
  }, []), G = Pe.useCallback((W) => {
    window.history.pushState({}, "", W), s(window.location.pathname + window.location.search), u(!1), c(!1), window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  Pe.useEffect(() => {
    const W = () => h(window.scrollY > 12);
    return W(), window.addEventListener("scroll", W, { passive: !0 }), () => window.removeEventListener("scroll", W);
  }, []), Pe.useEffect(() => {
    window.appNavigate = G;
    const W = () => s(window.location.pathname + window.location.search), ae = (re) => {
      if (re.defaultPrevented || re.button !== 0 || re.metaKey || re.ctrlKey || re.shiftKey || re.altKey) return;
      const Le = re.target.closest("a[data-link]");
      !Le || Le.target === "_blank" || (re.preventDefault(), G(Le.getAttribute("href")));
    }, pe = (re) => {
      re.key === "Escape" && (Oe(), c(!1), u(!1));
    };
    return window.addEventListener("popstate", W), document.addEventListener("click", ae), document.addEventListener("keydown", pe), _n().then(() => v(!0)), () => {
      window.removeEventListener("popstate", W), document.removeEventListener("click", ae), document.removeEventListener("keydown", pe), delete window.appNavigate;
    };
  }, [G]), Pe.useEffect(() => {
    if (!_ || !p.current) return;
    const W = p.current;
    W.innerHTML = '<div class="state-box"><div class="spinner" aria-hidden="true"></div><p>Loading platform workspace...</p></div>';
    let ae = !0;
    return Promise.resolve().then(() => Pp(W, k, V)).catch((pe) => {
      if (!ae) return;
      const re = document.createElement("div");
      re.className = "alert alert-danger", re.textContent = pe.message || "Unable to load this page.", W.replaceChildren(re);
    }), () => {
      ae = !1;
    };
  }, [b, k, _, V]);
  const O = Q.user ? `${Q.user.full_name.split(" ")[0]}${Q.unreadNotifications > 0 ? ` (${Q.unreadNotifications})` : ""}` : "Sign in", ce = Me("individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin");
  return /* @__PURE__ */ S.createElement(S.Fragment, null, /* @__PURE__ */ S.createElement("a", { href: "#main-content", className: "skip-link" }, "Skip to main content"), /* @__PURE__ */ S.createElement("header", { className: `site-header${g ? " scrolled" : ""}${f ? " mega-open" : ""}` }, /* @__PURE__ */ S.createElement("div", { className: "nav-frost", "aria-hidden": "true" }, /* @__PURE__ */ S.createElement("div", null), /* @__PURE__ */ S.createElement("div", null), /* @__PURE__ */ S.createElement("div", null), /* @__PURE__ */ S.createElement("div", null)), /* @__PURE__ */ S.createElement("div", { className: "site-header-bar" }, /* @__PURE__ */ S.createElement("div", { className: "header-left" }, /* @__PURE__ */ S.createElement("a", { href: "/", "data-link": !0, "aria-label": "AutoSphere Home", onClick: () => c(!1) }, /* @__PURE__ */ S.createElement(Xd, null)), /* @__PURE__ */ S.createElement(
    "button",
    {
      type: "button",
      className: "mega-trigger",
      "aria-expanded": f,
      "aria-controls": "mega-menu",
      onClick: () => c((W) => !W)
    },
    /* @__PURE__ */ S.createElement("span", null, "Menu"),
    /* @__PURE__ */ S.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, /* @__PURE__ */ S.createElement("path", { d: "m6 9 6 6 6-6" }))
  ), /* @__PURE__ */ S.createElement("nav", { className: "primary-nav", "aria-label": "Primary navigation" }, Wl.slice(0, 6).map(({ href: W, label: ae }) => /* @__PURE__ */ S.createElement(
    "a",
    {
      href: W,
      "data-link": !0,
      className: `nav-link${(W === "/" ? k === "/" : k.startsWith(W)) ? " active" : ""}`,
      key: W
    },
    ae
  )))), k !== "/" ? /* @__PURE__ */ S.createElement(Cp, { onNavigate: G }) : /* @__PURE__ */ S.createElement("div", null), /* @__PURE__ */ S.createElement("div", { className: "header-right" }, /* @__PURE__ */ S.createElement("nav", { className: "primary-nav", "aria-label": "Lifecycle tools" }, Wl.slice(6).map(({ href: W, label: ae }) => /* @__PURE__ */ S.createElement(
    "a",
    {
      href: W,
      "data-link": !0,
      className: `nav-link${k.startsWith(W) ? " active" : ""}`,
      key: W
    },
    ae
  ))), /* @__PURE__ */ S.createElement("a", { href: "/account", "data-link": !0, className: "nav-pill-btn" }, /* @__PURE__ */ S.createElement("span", null, O)), /* @__PURE__ */ S.createElement(
    "button",
    {
      type: "button",
      className: "mobile-nav-toggle",
      "aria-expanded": x,
      "aria-controls": "mobile-nav",
      onClick: () => u((W) => !W)
    },
    /* @__PURE__ */ S.createElement("span", null, x ? "Close" : "Menu"),
    /* @__PURE__ */ S.createElement("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", "aria-hidden": "true" }, x ? /* @__PURE__ */ S.createElement("path", { d: "M18 6 6 18M6 6l12 12" }) : /* @__PURE__ */ S.createElement(S.Fragment, null, /* @__PURE__ */ S.createElement("path", { d: "M4 7h16" }), /* @__PURE__ */ S.createElement("path", { d: "M4 12h16" }), /* @__PURE__ */ S.createElement("path", { d: "M4 17h16" })))
  ))), /* @__PURE__ */ S.createElement(Lp, null)), f && /* @__PURE__ */ S.createElement("div", { className: "mega-menu", id: "mega-menu" }, /* @__PURE__ */ S.createElement("div", { className: "mega-inner" }, /* @__PURE__ */ S.createElement("div", { className: "mega-col" }, /* @__PURE__ */ S.createElement("span", { className: "mega-label" }, "Marketplace"), /* @__PURE__ */ S.createElement("a", { href: "/", "data-link": !0, className: k === "/" ? "active" : "" }, "Home Collection"), /* @__PURE__ */ S.createElement("a", { href: "/cars", "data-link": !0, className: k === "/cars" ? "active" : "" }, "Used Cars"), /* @__PURE__ */ S.createElement("a", { href: "/bikes", "data-link": !0, className: k === "/bikes" ? "active" : "" }, "Used Bikes"), /* @__PURE__ */ S.createElement("a", { href: "/vehicle-want", "data-link": !0, className: k === "/vehicle-want" ? "active" : "" }, "Vehicle I Want")), /* @__PURE__ */ S.createElement("div", { className: "mega-col" }, /* @__PURE__ */ S.createElement("span", { className: "mega-label" }, "Inspect & Own"), /* @__PURE__ */ S.createElement("a", { href: "/inspections", "data-link": !0, className: k === "/inspections" ? "active" : "" }, "PPI / PDI Inspections"), /* @__PURE__ */ S.createElement("a", { href: "/garage", "data-link": !0, className: k === "/garage" ? "active" : "" }, "My Garage"), /* @__PURE__ */ S.createElement("a", { href: "/parts", "data-link": !0, className: k === "/parts" ? "active" : "" }, "Smart Parts Finder"), /* @__PURE__ */ S.createElement("a", { href: "/reverse-auction", "data-link": !0, className: k === "/reverse-auction" ? "active" : "" }, "Reverse Auction")), /* @__PURE__ */ S.createElement("div", { className: "mega-col" }, /* @__PURE__ */ S.createElement("span", { className: "mega-label" }, "Account & Trust"), /* @__PURE__ */ S.createElement("a", { href: "/messages", "data-link": !0, className: k === "/messages" ? "active" : "" }, "Messages & Masked Call"), /* @__PURE__ */ S.createElement("a", { href: "/account", "data-link": !0, className: k === "/account" ? "active" : "" }, "Account & Verification"), Me("individual_seller", "dealer", "admin") && /* @__PURE__ */ S.createElement("a", { href: "/dashboard/seller", "data-link": !0 }, "Seller Workspace"), Me("admin") && /* @__PURE__ */ S.createElement("a", { href: "/dashboard/admin", "data-link": !0 }, "Admin Dashboard")), /* @__PURE__ */ S.createElement("a", { href: "/inspections", "data-link": !0, className: "mega-feature" }, /* @__PURE__ */ S.createElement("div", null, /* @__PURE__ */ S.createElement("small", null, "Academic Prototype · ₹0 Local Mode"), /* @__PURE__ */ S.createElement("strong", null, "Discover → Inspect → Buy → Own → Maintain → Resell"), /* @__PURE__ */ S.createElement("p", null, "Every vehicle connects across verified seller badges, 12-section PPI checklists, My Garage tracking, and Reverse Auctions.")), /* @__PURE__ */ S.createElement("span", { className: "btn btn-primary btn-sm", style: { alignSelf: "flex-start" } }, "Open PPI Reports")))), x && /* @__PURE__ */ S.createElement("nav", { id: "mobile-nav", className: "mobile-nav", "aria-label": "Mobile navigation" }, Wl.map(({ href: W, label: ae }) => /* @__PURE__ */ S.createElement("a", { href: W, "data-link": !0, key: W }, ae)), /* @__PURE__ */ S.createElement("a", { href: "/account", "data-link": !0 }, "Account (", O, ")")), /* @__PURE__ */ S.createElement(
    "main",
    {
      id: "main-content",
      key: b,
      ref: p,
      className: `container main-shell${ce ? " has-role-bar" : ""}`,
      tabIndex: "-1"
    },
    !_ && /* @__PURE__ */ S.createElement("div", { className: "state-box" }, /* @__PURE__ */ S.createElement("div", { className: "spinner", "aria-hidden": "true" }), /* @__PURE__ */ S.createElement("p", null, "Loading platform workspace..."))
  ), /* @__PURE__ */ S.createElement("footer", { className: "alpine-footer" }, /* @__PURE__ */ S.createElement("div", { className: "footer-horizon", "aria-hidden": "true" }, /* @__PURE__ */ S.createElement("svg", { viewBox: "0 0 1440 320", preserveAspectRatio: "none" }, /* @__PURE__ */ S.createElement("defs", null, /* @__PURE__ */ S.createElement("radialGradient", { id: "footer-glow", cx: "50%", cy: "100%", r: "70%" }, /* @__PURE__ */ S.createElement("stop", { offset: "0%", stopColor: "rgba(231, 239, 152, 0.08)" }), /* @__PURE__ */ S.createElement("stop", { offset: "60%", stopColor: "rgba(255, 255, 255, 0.02)" }), /* @__PURE__ */ S.createElement("stop", { offset: "100%", stopColor: "transparent" }))), /* @__PURE__ */ S.createElement("rect", { width: "1440", height: "320", fill: "url(#footer-glow)" }), /* @__PURE__ */ S.createElement(
    "path",
    {
      d: "M0 280 L190 215 L360 250 L540 168 L740 230 L960 154 L1180 220 L1340 185 L1440 235 L1440 320 L0 320 Z",
      fill: "rgba(255, 255, 255, 0.025)"
    }
  ), /* @__PURE__ */ S.createElement(
    "path",
    {
      d: "M0 300 L260 255 L460 275 L690 210 L890 265 L1120 205 L1440 270 L1440 320 L0 320 Z",
      fill: "rgba(0, 0, 0, 0.35)"
    }
  ))), /* @__PURE__ */ S.createElement("div", { className: "footer-80k" }, /* @__PURE__ */ S.createElement("div", { className: "f-brand" }, /* @__PURE__ */ S.createElement("a", { href: "/", "data-link": !0, "aria-label": "AutoSphere Home" }, /* @__PURE__ */ S.createElement(Xd, null)), /* @__PURE__ */ S.createElement("p", null, "Unified automotive marketplace & vehicle lifecycle prototype for cars and bikes. Discover → Inspect → Buy → Own → Maintain → Repair → Resell.")), /* @__PURE__ */ S.createElement("div", { className: "f-cols" }, /* @__PURE__ */ S.createElement("nav", { className: "f-col", "aria-label": "Marketplace" }, /* @__PURE__ */ S.createElement("span", { className: "f-title" }, "Marketplace"), /* @__PURE__ */ S.createElement("ul", null, /* @__PURE__ */ S.createElement("li", null, /* @__PURE__ */ S.createElement("a", { href: "/", "data-link": !0 }, "Featured Collection")), /* @__PURE__ */ S.createElement("li", null, /* @__PURE__ */ S.createElement("a", { href: "/cars", "data-link": !0 }, "Used Cars")), /* @__PURE__ */ S.createElement("li", null, /* @__PURE__ */ S.createElement("a", { href: "/bikes", "data-link": !0 }, "Used Bikes")), /* @__PURE__ */ S.createElement("li", null, /* @__PURE__ */ S.createElement("a", { href: "/vehicle-want", "data-link": !0 }, "Vehicle I Want")))), /* @__PURE__ */ S.createElement("nav", { className: "f-col", "aria-label": "Lifecycle Tools" }, /* @__PURE__ */ S.createElement("span", { className: "f-title" }, "Lifecycle & Parts"), /* @__PURE__ */ S.createElement("ul", null, /* @__PURE__ */ S.createElement("li", null, /* @__PURE__ */ S.createElement("a", { href: "/inspections", "data-link": !0 }, "PPI / PDI Reports")), /* @__PURE__ */ S.createElement("li", null, /* @__PURE__ */ S.createElement("a", { href: "/garage", "data-link": !0 }, "My Garage")), /* @__PURE__ */ S.createElement("li", null, /* @__PURE__ */ S.createElement("a", { href: "/parts", "data-link": !0 }, "Smart Parts Finder")), /* @__PURE__ */ S.createElement("li", null, /* @__PURE__ */ S.createElement("a", { href: "/reverse-auction", "data-link": !0 }, "Reverse Auction")))), /* @__PURE__ */ S.createElement("nav", { className: "f-col", "aria-label": "Platform" }, /* @__PURE__ */ S.createElement("span", { className: "f-title" }, "Account & Trust"), /* @__PURE__ */ S.createElement("ul", null, /* @__PURE__ */ S.createElement("li", null, /* @__PURE__ */ S.createElement("a", { href: "/messages", "data-link": !0 }, "Messages & Masked Call")), /* @__PURE__ */ S.createElement("li", null, /* @__PURE__ */ S.createElement("a", { href: "/account", "data-link": !0 }, "Account & Demo Sign-In")), /* @__PURE__ */ S.createElement("li", null, /* @__PURE__ */ S.createElement("a", { href: "/docs", target: "_blank", rel: "noreferrer" }, "OpenAPI Docs"))))), /* @__PURE__ */ S.createElement("div", { className: "f-bottom" }, /* @__PURE__ */ S.createElement("span", null, o(M), " · ₹0 Academic Prototype — Simulated payments, masked calls & demo inventory only."), /* @__PURE__ */ S.createElement("span", { className: "f-legal" }, /* @__PURE__ */ S.createElement("span", null, "Indicative valuations are not certified appraisals"), /* @__PURE__ */ S.createElement("span", null, "Untested PPI items never imply passed"))))), /* @__PURE__ */ S.createElement("div", { id: "toast-region", className: "toast-region", "aria-live": "polite", "aria-atomic": "true" }), /* @__PURE__ */ S.createElement("div", { id: "modal-root", className: "modal-backdrop hidden", role: "dialog", "aria-modal": "true", "aria-labelledby": "modal-title" }, /* @__PURE__ */ S.createElement("div", { className: "modal-panel" }, /* @__PURE__ */ S.createElement("div", { className: "modal-header" }, /* @__PURE__ */ S.createElement("h2", { id: "modal-title", className: "h3" }, "Dialog"), /* @__PURE__ */ S.createElement("button", { id: "modal-close-btn", type: "button", className: "btn btn-ghost btn-sm", "aria-label": "Close dialog", onClick: Oe }, "Close")), /* @__PURE__ */ S.createElement("div", { id: "modal-body", className: "modal-body" }))));
}
lp.createRoot(document.getElementById("root")).render(/* @__PURE__ */ S.createElement(Np, null));
