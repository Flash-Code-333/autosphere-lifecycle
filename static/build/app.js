function Wp(l) {
  return l && l.__esModule && Object.prototype.hasOwnProperty.call(l, "default") ? l.default : l;
}
var Nl = { exports: {} }, Oi = {}, Pl = { exports: {} }, Ne = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var gd;
function Qp() {
  if (gd) return Ne;
  gd = 1;
  var l = Symbol.for("react.element"), p = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), k = Symbol.for("react.strict_mode"), f = Symbol.for("react.profiler"), s = Symbol.for("react.provider"), u = Symbol.for("react.context"), h = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), b = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), S = Symbol.iterator;
  function _(E) {
    return E === null || typeof E != "object" ? null : (E = S && E[S] || E["@@iterator"], typeof E == "function" ? E : null);
  }
  var R = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, D = Object.assign, z = {};
  function re(E, L, se) {
    this.props = E, this.context = L, this.refs = z, this.updater = se || R;
  }
  re.prototype.isReactComponent = {}, re.prototype.setState = function(E, L) {
    if (typeof E != "object" && typeof E != "function" && E != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, E, L, "setState");
  }, re.prototype.forceUpdate = function(E) {
    this.updater.enqueueForceUpdate(this, E, "forceUpdate");
  };
  function ge() {
  }
  ge.prototype = re.prototype;
  function Z(E, L, se) {
    this.props = E, this.context = L, this.refs = z, this.updater = se || R;
  }
  var j = Z.prototype = new ge();
  j.constructor = Z, D(j, re.prototype), j.isPureReactComponent = !0;
  var ne = Array.isArray, X = Object.prototype.hasOwnProperty, $ = { current: null }, A = { key: !0, ref: !0, __self: !0, __source: !0 };
  function le(E, L, se) {
    var J, ee = {}, M = null, I = null;
    if (L != null) for (J in L.ref !== void 0 && (I = L.ref), L.key !== void 0 && (M = "" + L.key), L) X.call(L, J) && !A.hasOwnProperty(J) && (ee[J] = L[J]);
    var x = arguments.length - 2;
    if (x === 1) ee.children = se;
    else if (1 < x) {
      for (var B = Array(x), te = 0; te < x; te++) B[te] = arguments[te + 2];
      ee.children = B;
    }
    if (E && E.defaultProps) for (J in x = E.defaultProps, x) ee[J] === void 0 && (ee[J] = x[J]);
    return { $$typeof: l, type: E, key: M, ref: I, props: ee, _owner: $.current };
  }
  function Ie(E, L) {
    return { $$typeof: l, type: E.type, key: L, ref: E.ref, props: E.props, _owner: E._owner };
  }
  function Ke(E) {
    return typeof E == "object" && E !== null && E.$$typeof === l;
  }
  function tt(E) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + E.replace(/[=:]/g, function(se) {
      return L[se];
    });
  }
  var nt = /\/+/g;
  function ye(E, L) {
    return typeof E == "object" && E !== null && E.key != null ? tt("" + E.key) : L.toString(36);
  }
  function ve(E, L, se, J, ee) {
    var M = typeof E;
    (M === "undefined" || M === "boolean") && (E = null);
    var I = !1;
    if (E === null) I = !0;
    else switch (M) {
      case "string":
      case "number":
        I = !0;
        break;
      case "object":
        switch (E.$$typeof) {
          case l:
          case p:
            I = !0;
        }
    }
    if (I) return I = E, ee = ee(I), E = J === "" ? "." + ye(I, 0) : J, ne(ee) ? (se = "", E != null && (se = E.replace(nt, "$&/") + "/"), ve(ee, L, se, "", function(te) {
      return te;
    })) : ee != null && (Ke(ee) && (ee = Ie(ee, se + (!ee.key || I && I.key === ee.key ? "" : ("" + ee.key).replace(nt, "$&/") + "/") + E)), L.push(ee)), 1;
    if (I = 0, J = J === "" ? "." : J + ":", ne(E)) for (var x = 0; x < E.length; x++) {
      M = E[x];
      var B = J + ye(M, x);
      I += ve(M, L, se, B, ee);
    }
    else if (B = _(E), typeof B == "function") for (E = B.call(E), x = 0; !(M = E.next()).done; ) M = M.value, B = J + ye(M, x++), I += ve(M, L, se, B, ee);
    else if (M === "object") throw L = String(E), Error("Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(E).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead.");
    return I;
  }
  function fe(E, L, se) {
    if (E == null) return E;
    var J = [], ee = 0;
    return ve(E, J, "", "", function(M) {
      return L.call(se, M, ee++);
    }), J;
  }
  function Pe(E) {
    if (E._status === -1) {
      var L = E._result;
      L = L(), L.then(function(se) {
        (E._status === 0 || E._status === -1) && (E._status = 1, E._result = se);
      }, function(se) {
        (E._status === 0 || E._status === -1) && (E._status = 2, E._result = se);
      }), E._status === -1 && (E._status = 0, E._result = L);
    }
    if (E._status === 1) return E._result.default;
    throw E._result;
  }
  var Ee = { current: null }, O = { transition: null }, Q = { ReactCurrentDispatcher: Ee, ReactCurrentBatchConfig: O, ReactCurrentOwner: $ };
  function U() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ne.Children = { map: fe, forEach: function(E, L, se) {
    fe(E, function() {
      L.apply(this, arguments);
    }, se);
  }, count: function(E) {
    var L = 0;
    return fe(E, function() {
      L++;
    }), L;
  }, toArray: function(E) {
    return fe(E, function(L) {
      return L;
    }) || [];
  }, only: function(E) {
    if (!Ke(E)) throw Error("React.Children.only expected to receive a single React element child.");
    return E;
  } }, Ne.Component = re, Ne.Fragment = o, Ne.Profiler = f, Ne.PureComponent = Z, Ne.StrictMode = k, Ne.Suspense = g, Ne.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Q, Ne.act = U, Ne.cloneElement = function(E, L, se) {
    if (E == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + E + ".");
    var J = D({}, E.props), ee = E.key, M = E.ref, I = E._owner;
    if (L != null) {
      if (L.ref !== void 0 && (M = L.ref, I = $.current), L.key !== void 0 && (ee = "" + L.key), E.type && E.type.defaultProps) var x = E.type.defaultProps;
      for (B in L) X.call(L, B) && !A.hasOwnProperty(B) && (J[B] = L[B] === void 0 && x !== void 0 ? x[B] : L[B]);
    }
    var B = arguments.length - 2;
    if (B === 1) J.children = se;
    else if (1 < B) {
      x = Array(B);
      for (var te = 0; te < B; te++) x[te] = arguments[te + 2];
      J.children = x;
    }
    return { $$typeof: l, type: E.type, key: ee, ref: M, props: J, _owner: I };
  }, Ne.createContext = function(E) {
    return E = { $$typeof: u, _currentValue: E, _currentValue2: E, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, E.Provider = { $$typeof: s, _context: E }, E.Consumer = E;
  }, Ne.createElement = le, Ne.createFactory = function(E) {
    var L = le.bind(null, E);
    return L.type = E, L;
  }, Ne.createRef = function() {
    return { current: null };
  }, Ne.forwardRef = function(E) {
    return { $$typeof: h, render: E };
  }, Ne.isValidElement = Ke, Ne.lazy = function(E) {
    return { $$typeof: v, _payload: { _status: -1, _result: E }, _init: Pe };
  }, Ne.memo = function(E, L) {
    return { $$typeof: b, type: E, compare: L === void 0 ? null : L };
  }, Ne.startTransition = function(E) {
    var L = O.transition;
    O.transition = {};
    try {
      E();
    } finally {
      O.transition = L;
    }
  }, Ne.unstable_act = U, Ne.useCallback = function(E, L) {
    return Ee.current.useCallback(E, L);
  }, Ne.useContext = function(E) {
    return Ee.current.useContext(E);
  }, Ne.useDebugValue = function() {
  }, Ne.useDeferredValue = function(E) {
    return Ee.current.useDeferredValue(E);
  }, Ne.useEffect = function(E, L) {
    return Ee.current.useEffect(E, L);
  }, Ne.useId = function() {
    return Ee.current.useId();
  }, Ne.useImperativeHandle = function(E, L, se) {
    return Ee.current.useImperativeHandle(E, L, se);
  }, Ne.useInsertionEffect = function(E, L) {
    return Ee.current.useInsertionEffect(E, L);
  }, Ne.useLayoutEffect = function(E, L) {
    return Ee.current.useLayoutEffect(E, L);
  }, Ne.useMemo = function(E, L) {
    return Ee.current.useMemo(E, L);
  }, Ne.useReducer = function(E, L, se) {
    return Ee.current.useReducer(E, L, se);
  }, Ne.useRef = function(E) {
    return Ee.current.useRef(E);
  }, Ne.useState = function(E) {
    return Ee.current.useState(E);
  }, Ne.useSyncExternalStore = function(E, L, se) {
    return Ee.current.useSyncExternalStore(E, L, se);
  }, Ne.useTransition = function() {
    return Ee.current.useTransition();
  }, Ne.version = "18.3.1", Ne;
}
var yd;
function Fl() {
  return yd || (yd = 1, Pl.exports = Qp()), Pl.exports;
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
var bd;
function Gp() {
  if (bd) return Oi;
  bd = 1;
  var l = Fl(), p = Symbol.for("react.element"), o = Symbol.for("react.fragment"), k = Object.prototype.hasOwnProperty, f = l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, s = { key: !0, ref: !0, __self: !0, __source: !0 };
  function u(h, g, b) {
    var v, S = {}, _ = null, R = null;
    b !== void 0 && (_ = "" + b), g.key !== void 0 && (_ = "" + g.key), g.ref !== void 0 && (R = g.ref);
    for (v in g) k.call(g, v) && !s.hasOwnProperty(v) && (S[v] = g[v]);
    if (h && h.defaultProps) for (v in g = h.defaultProps, g) S[v] === void 0 && (S[v] = g[v]);
    return { $$typeof: p, type: h, key: _, ref: R, props: S, _owner: f.current };
  }
  return Oi.Fragment = o, Oi.jsx = u, Oi.jsxs = u, Oi;
}
var kd;
function Kp() {
  return kd || (kd = 1, Nl.exports = Gp()), Nl.exports;
}
var d = Kp(), he = Fl();
const Xd = /* @__PURE__ */ Wp(he);
var Wa = {}, jl = { exports: {} }, Vt = {}, Rl = { exports: {} }, Tl = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var _d;
function Yp() {
  return _d || (_d = 1, (function(l) {
    function p(O, Q) {
      var U = O.length;
      O.push(Q);
      e: for (; 0 < U; ) {
        var E = U - 1 >>> 1, L = O[E];
        if (0 < f(L, Q)) O[E] = Q, O[U] = L, U = E;
        else break e;
      }
    }
    function o(O) {
      return O.length === 0 ? null : O[0];
    }
    function k(O) {
      if (O.length === 0) return null;
      var Q = O[0], U = O.pop();
      if (U !== Q) {
        O[0] = U;
        e: for (var E = 0, L = O.length, se = L >>> 1; E < se; ) {
          var J = 2 * (E + 1) - 1, ee = O[J], M = J + 1, I = O[M];
          if (0 > f(ee, U)) M < L && 0 > f(I, ee) ? (O[E] = I, O[M] = U, E = M) : (O[E] = ee, O[J] = U, E = J);
          else if (M < L && 0 > f(I, U)) O[E] = I, O[M] = U, E = M;
          else break e;
        }
      }
      return Q;
    }
    function f(O, Q) {
      var U = O.sortIndex - Q.sortIndex;
      return U !== 0 ? U : O.id - Q.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var s = performance;
      l.unstable_now = function() {
        return s.now();
      };
    } else {
      var u = Date, h = u.now();
      l.unstable_now = function() {
        return u.now() - h;
      };
    }
    var g = [], b = [], v = 1, S = null, _ = 3, R = !1, D = !1, z = !1, re = typeof setTimeout == "function" ? setTimeout : null, ge = typeof clearTimeout == "function" ? clearTimeout : null, Z = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function j(O) {
      for (var Q = o(b); Q !== null; ) {
        if (Q.callback === null) k(b);
        else if (Q.startTime <= O) k(b), Q.sortIndex = Q.expirationTime, p(g, Q);
        else break;
        Q = o(b);
      }
    }
    function ne(O) {
      if (z = !1, j(O), !D) if (o(g) !== null) D = !0, Pe(X);
      else {
        var Q = o(b);
        Q !== null && Ee(ne, Q.startTime - O);
      }
    }
    function X(O, Q) {
      D = !1, z && (z = !1, ge(le), le = -1), R = !0;
      var U = _;
      try {
        for (j(Q), S = o(g); S !== null && (!(S.expirationTime > Q) || O && !tt()); ) {
          var E = S.callback;
          if (typeof E == "function") {
            S.callback = null, _ = S.priorityLevel;
            var L = E(S.expirationTime <= Q);
            Q = l.unstable_now(), typeof L == "function" ? S.callback = L : S === o(g) && k(g), j(Q);
          } else k(g);
          S = o(g);
        }
        if (S !== null) var se = !0;
        else {
          var J = o(b);
          J !== null && Ee(ne, J.startTime - Q), se = !1;
        }
        return se;
      } finally {
        S = null, _ = U, R = !1;
      }
    }
    var $ = !1, A = null, le = -1, Ie = 5, Ke = -1;
    function tt() {
      return !(l.unstable_now() - Ke < Ie);
    }
    function nt() {
      if (A !== null) {
        var O = l.unstable_now();
        Ke = O;
        var Q = !0;
        try {
          Q = A(!0, O);
        } finally {
          Q ? ye() : ($ = !1, A = null);
        }
      } else $ = !1;
    }
    var ye;
    if (typeof Z == "function") ye = function() {
      Z(nt);
    };
    else if (typeof MessageChannel < "u") {
      var ve = new MessageChannel(), fe = ve.port2;
      ve.port1.onmessage = nt, ye = function() {
        fe.postMessage(null);
      };
    } else ye = function() {
      re(nt, 0);
    };
    function Pe(O) {
      A = O, $ || ($ = !0, ye());
    }
    function Ee(O, Q) {
      le = re(function() {
        O(l.unstable_now());
      }, Q);
    }
    l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, l.unstable_continueExecution = function() {
      D || R || (D = !0, Pe(X));
    }, l.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Ie = 0 < O ? Math.floor(1e3 / O) : 5;
    }, l.unstable_getCurrentPriorityLevel = function() {
      return _;
    }, l.unstable_getFirstCallbackNode = function() {
      return o(g);
    }, l.unstable_next = function(O) {
      switch (_) {
        case 1:
        case 2:
        case 3:
          var Q = 3;
          break;
        default:
          Q = _;
      }
      var U = _;
      _ = Q;
      try {
        return O();
      } finally {
        _ = U;
      }
    }, l.unstable_pauseExecution = function() {
    }, l.unstable_requestPaint = function() {
    }, l.unstable_runWithPriority = function(O, Q) {
      switch (O) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          O = 3;
      }
      var U = _;
      _ = O;
      try {
        return Q();
      } finally {
        _ = U;
      }
    }, l.unstable_scheduleCallback = function(O, Q, U) {
      var E = l.unstable_now();
      switch (typeof U == "object" && U !== null ? (U = U.delay, U = typeof U == "number" && 0 < U ? E + U : E) : U = E, O) {
        case 1:
          var L = -1;
          break;
        case 2:
          L = 250;
          break;
        case 5:
          L = 1073741823;
          break;
        case 4:
          L = 1e4;
          break;
        default:
          L = 5e3;
      }
      return L = U + L, O = { id: v++, callback: Q, priorityLevel: O, startTime: U, expirationTime: L, sortIndex: -1 }, U > E ? (O.sortIndex = U, p(b, O), o(g) === null && O === o(b) && (z ? (ge(le), le = -1) : z = !0, Ee(ne, U - E))) : (O.sortIndex = L, p(g, O), D || R || (D = !0, Pe(X))), O;
    }, l.unstable_shouldYield = tt, l.unstable_wrapCallback = function(O) {
      var Q = _;
      return function() {
        var U = _;
        _ = Q;
        try {
          return O.apply(this, arguments);
        } finally {
          _ = U;
        }
      };
    };
  })(Tl)), Tl;
}
var wd;
function Zp() {
  return wd || (wd = 1, Rl.exports = Yp()), Rl.exports;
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
var xd;
function Xp() {
  if (xd) return Vt;
  xd = 1;
  var l = Fl(), p = Zp();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var k = /* @__PURE__ */ new Set(), f = {};
  function s(e, t) {
    u(e, t), u(e + "Capture", t);
  }
  function u(e, t) {
    for (f[e] = t, e = 0; e < t.length; e++) k.add(t[e]);
  }
  var h = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), g = Object.prototype.hasOwnProperty, b = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, S = {};
  function _(e) {
    return g.call(S, e) ? !0 : g.call(v, e) ? !1 : b.test(e) ? S[e] = !0 : (v[e] = !0, !1);
  }
  function R(e, t, n, r) {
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
  function D(e, t, n, r) {
    if (t === null || typeof t > "u" || R(e, t, n, r)) return !0;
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
  function z(e, t, n, r, i, a, c) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = a, this.removeEmptyString = c;
  }
  var re = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    re[e] = new z(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    re[t] = new z(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    re[e] = new z(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    re[e] = new z(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    re[e] = new z(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    re[e] = new z(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    re[e] = new z(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    re[e] = new z(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    re[e] = new z(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var ge = /[\-:]([a-z])/g;
  function Z(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      ge,
      Z
    );
    re[t] = new z(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(ge, Z);
    re[t] = new z(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(ge, Z);
    re[t] = new z(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    re[e] = new z(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), re.xlinkHref = new z("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    re[e] = new z(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function j(e, t, n, r) {
    var i = re.hasOwnProperty(t) ? re[t] : null;
    (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (D(t, n, i, r) && (n = null), r || i === null ? _(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var ne = l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, X = Symbol.for("react.element"), $ = Symbol.for("react.portal"), A = Symbol.for("react.fragment"), le = Symbol.for("react.strict_mode"), Ie = Symbol.for("react.profiler"), Ke = Symbol.for("react.provider"), tt = Symbol.for("react.context"), nt = Symbol.for("react.forward_ref"), ye = Symbol.for("react.suspense"), ve = Symbol.for("react.suspense_list"), fe = Symbol.for("react.memo"), Pe = Symbol.for("react.lazy"), Ee = Symbol.for("react.offscreen"), O = Symbol.iterator;
  function Q(e) {
    return e === null || typeof e != "object" ? null : (e = O && e[O] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var U = Object.assign, E;
  function L(e) {
    if (E === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      E = t && t[1] || "";
    }
    return `
` + E + e;
  }
  var se = !1;
  function J(e, t) {
    if (!e || se) return "";
    se = !0;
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
        } catch (T) {
          var r = T;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (T) {
          r = T;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (T) {
          r = T;
        }
        e();
      }
    } catch (T) {
      if (T && r && typeof T.stack == "string") {
        for (var i = T.stack.split(`
`), a = r.stack.split(`
`), c = i.length - 1, y = a.length - 1; 1 <= c && 0 <= y && i[c] !== a[y]; ) y--;
        for (; 1 <= c && 0 <= y; c--, y--) if (i[c] !== a[y]) {
          if (c !== 1 || y !== 1)
            do
              if (c--, y--, 0 > y || i[c] !== a[y]) {
                var w = `
` + i[c].replace(" at new ", " at ");
                return e.displayName && w.includes("<anonymous>") && (w = w.replace("<anonymous>", e.displayName)), w;
              }
            while (1 <= c && 0 <= y);
          break;
        }
      }
    } finally {
      se = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? L(e) : "";
  }
  function ee(e) {
    switch (e.tag) {
      case 5:
        return L(e.type);
      case 16:
        return L("Lazy");
      case 13:
        return L("Suspense");
      case 19:
        return L("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = J(e.type, !1), e;
      case 11:
        return e = J(e.type.render, !1), e;
      case 1:
        return e = J(e.type, !0), e;
      default:
        return "";
    }
  }
  function M(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case A:
        return "Fragment";
      case $:
        return "Portal";
      case Ie:
        return "Profiler";
      case le:
        return "StrictMode";
      case ye:
        return "Suspense";
      case ve:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case tt:
        return (e.displayName || "Context") + ".Consumer";
      case Ke:
        return (e._context.displayName || "Context") + ".Provider";
      case nt:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case fe:
        return t = e.displayName || null, t !== null ? t : M(e.type) || "Memo";
      case Pe:
        t = e._payload, e = e._init;
        try {
          return M(e(t));
        } catch {
        }
    }
    return null;
  }
  function I(e) {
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
        return t === le ? "StrictMode" : "Mode";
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
  function x(e) {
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
  function B(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function te(e) {
    var t = B(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var i = n.get, a = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return i.call(this);
      }, set: function(c) {
        r = "" + c, a.call(this, c);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(c) {
        r = "" + c;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function we(e) {
    e._valueTracker || (e._valueTracker = te(e));
  }
  function Y(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = B(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function Se(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Me(e, t) {
    var n = t.checked;
    return U({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function je(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = x(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Re(e, t) {
    t = t.checked, t != null && j(e, "checked", t, !1);
  }
  function ct(e, t) {
    Re(e, t);
    var n = x(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Le(e, t.type, n) : t.hasOwnProperty("defaultValue") && Le(e, t.type, x(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function vt(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Le(e, t, n) {
    (t !== "number" || Se(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var xe = Array.isArray;
  function Be(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
      for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + x(n), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === n) {
          e[i].selected = !0, r && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ye(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
    return U({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function dt(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(o(92));
        if (xe(n)) {
          if (1 < n.length) throw Error(o(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: x(n) };
  }
  function Ae(e, t) {
    var n = x(t.value), r = x(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function at(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Fe(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Je(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Fe(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var ht, $t = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, i);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (ht = ht || document.createElement("div"), ht.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = ht.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Ct(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Qt = {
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
  }, tn = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Qt).forEach(function(e) {
    tn.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Qt[t] = Qt[e];
    });
  });
  function wn(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Qt.hasOwnProperty(e) && Qt[e] ? ("" + t).trim() : t + "px";
  }
  function Hn(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, i = wn(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
    }
  }
  var Un = U({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function ze(e, t) {
    if (t) {
      if (Un[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(o(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(o(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(o(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(o(62));
    }
  }
  function Gt(e, t) {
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
  var Qe = null;
  function xn(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var G = null, ie = null, Ce = null;
  function De(e) {
    if (e = xi(e)) {
      if (typeof G != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = la(t), G(e.stateNode, e.type, t));
    }
  }
  function st(e) {
    ie ? Ce ? Ce.push(e) : Ce = [e] : ie = e;
  }
  function Kt() {
    if (ie) {
      var e = ie, t = Ce;
      if (Ce = ie = null, De(e), t) for (e = 0; e < t.length; e++) De(t[e]);
    }
  }
  function Sn(e, t) {
    return e(t);
  }
  function mn() {
  }
  var Ot = !1;
  function Vn(e, t, n) {
    if (Ot) return e(t, n);
    Ot = !0;
    try {
      return Sn(e, t, n);
    } finally {
      Ot = !1, (ie !== null || Ce !== null) && (mn(), Kt());
    }
  }
  function nn(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = la(n);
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
    if (n && typeof n != "function") throw Error(o(231, t, typeof n));
    return n;
  }
  var Ue = !1;
  if (h) try {
    var Nt = {};
    Object.defineProperty(Nt, "passive", { get: function() {
      Ue = !0;
    } }), window.addEventListener("test", Nt, Nt), window.removeEventListener("test", Nt, Nt);
  } catch {
    Ue = !1;
  }
  function Et(e, t, n, r, i, a, c, y, w) {
    var T = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, T);
    } catch (H) {
      this.onError(H);
    }
  }
  var de = !1, $n = null, Ve = !1, rn = null, mr = { onError: function(e) {
    de = !0, $n = e;
  } };
  function fn(e, t, n, r, i, a, c, y, w) {
    de = !1, $n = null, Et.apply(mr, arguments);
  }
  function Rn(e, t, n, r, i, a, c, y, w) {
    if (fn.apply(this, arguments), de) {
      if (de) {
        var T = $n;
        de = !1, $n = null;
      } else throw Error(o(198));
      Ve || (Ve = !0, rn = T);
    }
  }
  function Cn(e) {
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
  function ti(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function ni(e) {
    if (Cn(e) !== e) throw Error(o(188));
  }
  function Bi(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Cn(e), t === null) throw Error(o(188));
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
          if (a === n) return ni(i), e;
          if (a === r) return ni(i), t;
          a = a.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== r.return) n = i, r = a;
      else {
        for (var c = !1, y = i.child; y; ) {
          if (y === n) {
            c = !0, n = i, r = a;
            break;
          }
          if (y === r) {
            c = !0, r = i, n = a;
            break;
          }
          y = y.sibling;
        }
        if (!c) {
          for (y = a.child; y; ) {
            if (y === n) {
              c = !0, n = a, r = i;
              break;
            }
            if (y === r) {
              c = !0, r = a, n = i;
              break;
            }
            y = y.sibling;
          }
          if (!c) throw Error(o(189));
        }
      }
      if (n.alternate !== r) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function Lr(e) {
    return e = Bi(e), e !== null ? Fi(e) : null;
  }
  function Fi(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Fi(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Nr = p.unstable_scheduleCallback, fr = p.unstable_cancelCallback, ri = p.unstable_shouldYield, Bt = p.unstable_requestPaint, We = p.unstable_now, ii = p.unstable_getCurrentPriorityLevel, Pr = p.unstable_ImmediatePriority, Vl = p.unstable_UserBlockingPriority, zi = p.unstable_NormalPriority, su = p.unstable_LowPriority, Wl = p.unstable_IdlePriority, qi = null, En = null;
  function lu(e) {
    if (En && typeof En.onCommitFiberRoot == "function") try {
      En.onCommitFiberRoot(qi, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var vn = Math.clz32 ? Math.clz32 : du, ou = Math.log, cu = Math.LN2;
  function du(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (ou(e) / cu | 0) | 0;
  }
  var Hi = 64, Ui = 4194304;
  function ai(e) {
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
  function Vi(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, i = e.suspendedLanes, a = e.pingedLanes, c = n & 268435455;
    if (c !== 0) {
      var y = c & ~i;
      y !== 0 ? r = ai(y) : (a &= c, a !== 0 && (r = ai(a)));
    } else c = n & ~i, c !== 0 ? r = ai(c) : a !== 0 && (r = ai(a));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & i) === 0 && (i = r & -r, a = t & -t, i >= a || i === 16 && (a & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - vn(t), i = 1 << n, r |= e[n], t &= ~i;
    return r;
  }
  function uu(e, t) {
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
  function pu(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes; 0 < a; ) {
      var c = 31 - vn(a), y = 1 << c, w = i[c];
      w === -1 ? ((y & n) === 0 || (y & r) !== 0) && (i[c] = uu(y, t)) : w <= t && (e.expiredLanes |= y), a &= ~y;
    }
  }
  function Za(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Ql() {
    var e = Hi;
    return Hi <<= 1, (Hi & 4194240) === 0 && (Hi = 64), e;
  }
  function Xa(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function si(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - vn(t), e[t] = n;
  }
  function mu(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var i = 31 - vn(n), a = 1 << i;
      t[i] = 0, r[i] = -1, e[i] = -1, n &= ~a;
    }
  }
  function Ja(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - vn(n), i = 1 << r;
      i & t | e[r] & t && (e[r] |= t), n &= ~i;
    }
  }
  var qe = 0;
  function Gl(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Kl, es, Yl, Zl, Xl, ts = !1, Wi = [], Wn = null, Qn = null, Gn = null, li = /* @__PURE__ */ new Map(), oi = /* @__PURE__ */ new Map(), Kn = [], fu = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Jl(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Wn = null;
        break;
      case "dragenter":
      case "dragleave":
        Qn = null;
        break;
      case "mouseover":
      case "mouseout":
        Gn = null;
        break;
      case "pointerover":
      case "pointerout":
        li.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        oi.delete(t.pointerId);
    }
  }
  function ci(e, t, n, r, i, a) {
    return e === null || e.nativeEvent !== a ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: a, targetContainers: [i] }, t !== null && (t = xi(t), t !== null && es(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function vu(e, t, n, r, i) {
    switch (t) {
      case "focusin":
        return Wn = ci(Wn, e, t, n, r, i), !0;
      case "dragenter":
        return Qn = ci(Qn, e, t, n, r, i), !0;
      case "mouseover":
        return Gn = ci(Gn, e, t, n, r, i), !0;
      case "pointerover":
        var a = i.pointerId;
        return li.set(a, ci(li.get(a) || null, e, t, n, r, i)), !0;
      case "gotpointercapture":
        return a = i.pointerId, oi.set(a, ci(oi.get(a) || null, e, t, n, r, i)), !0;
    }
    return !1;
  }
  function eo(e) {
    var t = vr(e.target);
    if (t !== null) {
      var n = Cn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = ti(n), t !== null) {
            e.blockedOn = t, Xl(e.priority, function() {
              Yl(n);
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
  function Qi(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = rs(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        Qe = r, n.target.dispatchEvent(r), Qe = null;
      } else return t = xi(n), t !== null && es(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function to(e, t, n) {
    Qi(e) && n.delete(t);
  }
  function hu() {
    ts = !1, Wn !== null && Qi(Wn) && (Wn = null), Qn !== null && Qi(Qn) && (Qn = null), Gn !== null && Qi(Gn) && (Gn = null), li.forEach(to), oi.forEach(to);
  }
  function di(e, t) {
    e.blockedOn === t && (e.blockedOn = null, ts || (ts = !0, p.unstable_scheduleCallback(p.unstable_NormalPriority, hu)));
  }
  function ui(e) {
    function t(i) {
      return di(i, e);
    }
    if (0 < Wi.length) {
      di(Wi[0], e);
      for (var n = 1; n < Wi.length; n++) {
        var r = Wi[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Wn !== null && di(Wn, e), Qn !== null && di(Qn, e), Gn !== null && di(Gn, e), li.forEach(t), oi.forEach(t), n = 0; n < Kn.length; n++) r = Kn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Kn.length && (n = Kn[0], n.blockedOn === null); ) eo(n), n.blockedOn === null && Kn.shift();
  }
  var jr = ne.ReactCurrentBatchConfig, Gi = !0;
  function gu(e, t, n, r) {
    var i = qe, a = jr.transition;
    jr.transition = null;
    try {
      qe = 1, ns(e, t, n, r);
    } finally {
      qe = i, jr.transition = a;
    }
  }
  function yu(e, t, n, r) {
    var i = qe, a = jr.transition;
    jr.transition = null;
    try {
      qe = 4, ns(e, t, n, r);
    } finally {
      qe = i, jr.transition = a;
    }
  }
  function ns(e, t, n, r) {
    if (Gi) {
      var i = rs(e, t, n, r);
      if (i === null) ks(e, t, r, Ki, n), Jl(e, r);
      else if (vu(i, e, t, n, r)) r.stopPropagation();
      else if (Jl(e, r), t & 4 && -1 < fu.indexOf(e)) {
        for (; i !== null; ) {
          var a = xi(i);
          if (a !== null && Kl(a), a = rs(e, t, n, r), a === null && ks(e, t, r, Ki, n), a === i) break;
          i = a;
        }
        i !== null && r.stopPropagation();
      } else ks(e, t, r, null, n);
    }
  }
  var Ki = null;
  function rs(e, t, n, r) {
    if (Ki = null, e = xn(r), e = vr(e), e !== null) if (t = Cn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = ti(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Ki = e, null;
  }
  function no(e) {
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
        switch (ii()) {
          case Pr:
            return 1;
          case Vl:
            return 4;
          case zi:
          case su:
            return 16;
          case Wl:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Yn = null, is = null, Yi = null;
  function ro() {
    if (Yi) return Yi;
    var e, t = is, n = t.length, r, i = "value" in Yn ? Yn.value : Yn.textContent, a = i.length;
    for (e = 0; e < n && t[e] === i[e]; e++) ;
    var c = n - e;
    for (r = 1; r <= c && t[n - r] === i[a - r]; r++) ;
    return Yi = i.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Zi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Xi() {
    return !0;
  }
  function io() {
    return !1;
  }
  function Yt(e) {
    function t(n, r, i, a, c) {
      this._reactName = n, this._targetInst = i, this.type = r, this.nativeEvent = a, this.target = c, this.currentTarget = null;
      for (var y in e) e.hasOwnProperty(y) && (n = e[y], this[y] = n ? n(a) : a[y]);
      return this.isDefaultPrevented = (a.defaultPrevented != null ? a.defaultPrevented : a.returnValue === !1) ? Xi : io, this.isPropagationStopped = io, this;
    }
    return U(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Xi);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Xi);
    }, persist: function() {
    }, isPersistent: Xi }), t;
  }
  var Rr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, as = Yt(Rr), pi = U({}, Rr, { view: 0, detail: 0 }), bu = Yt(pi), ss, ls, mi, Ji = U({}, pi, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: cs, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== mi && (mi && e.type === "mousemove" ? (ss = e.screenX - mi.screenX, ls = e.screenY - mi.screenY) : ls = ss = 0, mi = e), ss);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : ls;
  } }), ao = Yt(Ji), ku = U({}, Ji, { dataTransfer: 0 }), _u = Yt(ku), wu = U({}, pi, { relatedTarget: 0 }), os = Yt(wu), xu = U({}, Rr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Su = Yt(xu), $u = U({}, Rr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Cu = Yt($u), Eu = U({}, Rr, { data: 0 }), so = Yt(Eu), Mu = {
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
  }, Lu = {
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
  }, Nu = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Pu(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Nu[e]) ? !!t[e] : !1;
  }
  function cs() {
    return Pu;
  }
  var ju = U({}, pi, { key: function(e) {
    if (e.key) {
      var t = Mu[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Zi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Lu[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: cs, charCode: function(e) {
    return e.type === "keypress" ? Zi(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Zi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Ru = Yt(ju), Tu = U({}, Ji, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), lo = Yt(Tu), Iu = U({}, pi, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: cs }), Au = Yt(Iu), Du = U({}, Rr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Ou = Yt(Du), Bu = U({}, Ji, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Fu = Yt(Bu), zu = [9, 13, 27, 32], ds = h && "CompositionEvent" in window, fi = null;
  h && "documentMode" in document && (fi = document.documentMode);
  var qu = h && "TextEvent" in window && !fi, oo = h && (!ds || fi && 8 < fi && 11 >= fi), co = " ", uo = !1;
  function po(e, t) {
    switch (e) {
      case "keyup":
        return zu.indexOf(t.keyCode) !== -1;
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
  function mo(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Tr = !1;
  function Hu(e, t) {
    switch (e) {
      case "compositionend":
        return mo(t);
      case "keypress":
        return t.which !== 32 ? null : (uo = !0, co);
      case "textInput":
        return e = t.data, e === co && uo ? null : e;
      default:
        return null;
    }
  }
  function Uu(e, t) {
    if (Tr) return e === "compositionend" || !ds && po(e, t) ? (e = ro(), Yi = is = Yn = null, Tr = !1, e) : null;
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
        return oo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Vu = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function fo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Vu[e.type] : t === "textarea";
  }
  function vo(e, t, n, r) {
    st(r), t = ia(t, "onChange"), 0 < t.length && (n = new as("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var vi = null, hi = null;
  function Wu(e) {
    Ro(e, 0);
  }
  function ea(e) {
    var t = Br(e);
    if (Y(t)) return e;
  }
  function Qu(e, t) {
    if (e === "change") return t;
  }
  var ho = !1;
  if (h) {
    var us;
    if (h) {
      var ps = "oninput" in document;
      if (!ps) {
        var go = document.createElement("div");
        go.setAttribute("oninput", "return;"), ps = typeof go.oninput == "function";
      }
      us = ps;
    } else us = !1;
    ho = us && (!document.documentMode || 9 < document.documentMode);
  }
  function yo() {
    vi && (vi.detachEvent("onpropertychange", bo), hi = vi = null);
  }
  function bo(e) {
    if (e.propertyName === "value" && ea(hi)) {
      var t = [];
      vo(t, hi, e, xn(e)), Vn(Wu, t);
    }
  }
  function Gu(e, t, n) {
    e === "focusin" ? (yo(), vi = t, hi = n, vi.attachEvent("onpropertychange", bo)) : e === "focusout" && yo();
  }
  function Ku(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return ea(hi);
  }
  function Yu(e, t) {
    if (e === "click") return ea(t);
  }
  function Zu(e, t) {
    if (e === "input" || e === "change") return ea(t);
  }
  function Xu(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var hn = typeof Object.is == "function" ? Object.is : Xu;
  function gi(e, t) {
    if (hn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var i = n[r];
      if (!g.call(t, i) || !hn(e[i], t[i])) return !1;
    }
    return !0;
  }
  function ko(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function _o(e, t) {
    var n = ko(e);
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
      n = ko(n);
    }
  }
  function wo(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? wo(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function xo() {
    for (var e = window, t = Se(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Se(e.document);
    }
    return t;
  }
  function ms(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Ju(e) {
    var t = xo(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && wo(n.ownerDocument.documentElement, n)) {
      if (r !== null && ms(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var i = n.textContent.length, a = Math.min(r.start, i);
          r = r.end === void 0 ? a : Math.min(r.end, i), !e.extend && a > r && (i = r, r = a, a = i), i = _o(n, a);
          var c = _o(
            n,
            r
          );
          i && c && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== c.node || e.focusOffset !== c.offset) && (t = t.createRange(), t.setStart(i.node, i.offset), e.removeAllRanges(), a > r ? (e.addRange(t), e.extend(c.node, c.offset)) : (t.setEnd(c.node, c.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var ep = h && "documentMode" in document && 11 >= document.documentMode, Ir = null, fs = null, yi = null, vs = !1;
  function So(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    vs || Ir == null || Ir !== Se(r) || (r = Ir, "selectionStart" in r && ms(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), yi && gi(yi, r) || (yi = r, r = ia(fs, "onSelect"), 0 < r.length && (t = new as("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Ir)));
  }
  function ta(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Ar = { animationend: ta("Animation", "AnimationEnd"), animationiteration: ta("Animation", "AnimationIteration"), animationstart: ta("Animation", "AnimationStart"), transitionend: ta("Transition", "TransitionEnd") }, hs = {}, $o = {};
  h && ($o = document.createElement("div").style, "AnimationEvent" in window || (delete Ar.animationend.animation, delete Ar.animationiteration.animation, delete Ar.animationstart.animation), "TransitionEvent" in window || delete Ar.transitionend.transition);
  function na(e) {
    if (hs[e]) return hs[e];
    if (!Ar[e]) return e;
    var t = Ar[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in $o) return hs[e] = t[n];
    return e;
  }
  var Co = na("animationend"), Eo = na("animationiteration"), Mo = na("animationstart"), Lo = na("transitionend"), No = /* @__PURE__ */ new Map(), Po = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Zn(e, t) {
    No.set(e, t), s(t, [e]);
  }
  for (var gs = 0; gs < Po.length; gs++) {
    var ys = Po[gs], tp = ys.toLowerCase(), np = ys[0].toUpperCase() + ys.slice(1);
    Zn(tp, "on" + np);
  }
  Zn(Co, "onAnimationEnd"), Zn(Eo, "onAnimationIteration"), Zn(Mo, "onAnimationStart"), Zn("dblclick", "onDoubleClick"), Zn("focusin", "onFocus"), Zn("focusout", "onBlur"), Zn(Lo, "onTransitionEnd"), u("onMouseEnter", ["mouseout", "mouseover"]), u("onMouseLeave", ["mouseout", "mouseover"]), u("onPointerEnter", ["pointerout", "pointerover"]), u("onPointerLeave", ["pointerout", "pointerover"]), s("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), s("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), s("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), s("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), s("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), s("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var bi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), rp = new Set("cancel close invalid load scroll toggle".split(" ").concat(bi));
  function jo(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Rn(r, t, void 0, e), e.currentTarget = null;
  }
  function Ro(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], i = r.event;
      r = r.listeners;
      e: {
        var a = void 0;
        if (t) for (var c = r.length - 1; 0 <= c; c--) {
          var y = r[c], w = y.instance, T = y.currentTarget;
          if (y = y.listener, w !== a && i.isPropagationStopped()) break e;
          jo(i, y, T), a = w;
        }
        else for (c = 0; c < r.length; c++) {
          if (y = r[c], w = y.instance, T = y.currentTarget, y = y.listener, w !== a && i.isPropagationStopped()) break e;
          jo(i, y, T), a = w;
        }
      }
    }
    if (Ve) throw e = rn, Ve = !1, rn = null, e;
  }
  function Ze(e, t) {
    var n = t[Cs];
    n === void 0 && (n = t[Cs] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (To(t, e, 2, !1), n.add(r));
  }
  function bs(e, t, n) {
    var r = 0;
    t && (r |= 4), To(n, e, r, t);
  }
  var ra = "_reactListening" + Math.random().toString(36).slice(2);
  function ki(e) {
    if (!e[ra]) {
      e[ra] = !0, k.forEach(function(n) {
        n !== "selectionchange" && (rp.has(n) || bs(n, !1, e), bs(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[ra] || (t[ra] = !0, bs("selectionchange", !1, t));
    }
  }
  function To(e, t, n, r) {
    switch (no(t)) {
      case 1:
        var i = gu;
        break;
      case 4:
        i = yu;
        break;
      default:
        i = ns;
    }
    n = i.bind(null, t, n, e), i = void 0, !Ue || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: i }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, { passive: i }) : e.addEventListener(t, n, !1);
  }
  function ks(e, t, n, r, i) {
    var a = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var c = r.tag;
      if (c === 3 || c === 4) {
        var y = r.stateNode.containerInfo;
        if (y === i || y.nodeType === 8 && y.parentNode === i) break;
        if (c === 4) for (c = r.return; c !== null; ) {
          var w = c.tag;
          if ((w === 3 || w === 4) && (w = c.stateNode.containerInfo, w === i || w.nodeType === 8 && w.parentNode === i)) return;
          c = c.return;
        }
        for (; y !== null; ) {
          if (c = vr(y), c === null) return;
          if (w = c.tag, w === 5 || w === 6) {
            r = a = c;
            continue e;
          }
          y = y.parentNode;
        }
      }
      r = r.return;
    }
    Vn(function() {
      var T = a, H = xn(n), V = [];
      e: {
        var q = No.get(e);
        if (q !== void 0) {
          var ae = as, ce = e;
          switch (e) {
            case "keypress":
              if (Zi(n) === 0) break e;
            case "keydown":
            case "keyup":
              ae = Ru;
              break;
            case "focusin":
              ce = "focus", ae = os;
              break;
            case "focusout":
              ce = "blur", ae = os;
              break;
            case "beforeblur":
            case "afterblur":
              ae = os;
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
              ae = ao;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ae = _u;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ae = Au;
              break;
            case Co:
            case Eo:
            case Mo:
              ae = Su;
              break;
            case Lo:
              ae = Ou;
              break;
            case "scroll":
              ae = bu;
              break;
            case "wheel":
              ae = Fu;
              break;
            case "copy":
            case "cut":
            case "paste":
              ae = Cu;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ae = lo;
          }
          var ue = (t & 4) !== 0, ut = !ue && e === "scroll", N = ue ? q !== null ? q + "Capture" : null : q;
          ue = [];
          for (var C = T, P; C !== null; ) {
            P = C;
            var W = P.stateNode;
            if (P.tag === 5 && W !== null && (P = W, N !== null && (W = nn(C, N), W != null && ue.push(_i(C, W, P)))), ut) break;
            C = C.return;
          }
          0 < ue.length && (q = new ae(q, ce, null, n, H), V.push({ event: q, listeners: ue }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (q = e === "mouseover" || e === "pointerover", ae = e === "mouseout" || e === "pointerout", q && n !== Qe && (ce = n.relatedTarget || n.fromElement) && (vr(ce) || ce[Tn])) break e;
          if ((ae || q) && (q = H.window === H ? H : (q = H.ownerDocument) ? q.defaultView || q.parentWindow : window, ae ? (ce = n.relatedTarget || n.toElement, ae = T, ce = ce ? vr(ce) : null, ce !== null && (ut = Cn(ce), ce !== ut || ce.tag !== 5 && ce.tag !== 6) && (ce = null)) : (ae = null, ce = T), ae !== ce)) {
            if (ue = ao, W = "onMouseLeave", N = "onMouseEnter", C = "mouse", (e === "pointerout" || e === "pointerover") && (ue = lo, W = "onPointerLeave", N = "onPointerEnter", C = "pointer"), ut = ae == null ? q : Br(ae), P = ce == null ? q : Br(ce), q = new ue(W, C + "leave", ae, n, H), q.target = ut, q.relatedTarget = P, W = null, vr(H) === T && (ue = new ue(N, C + "enter", ce, n, H), ue.target = P, ue.relatedTarget = ut, W = ue), ut = W, ae && ce) t: {
              for (ue = ae, N = ce, C = 0, P = ue; P; P = Dr(P)) C++;
              for (P = 0, W = N; W; W = Dr(W)) P++;
              for (; 0 < C - P; ) ue = Dr(ue), C--;
              for (; 0 < P - C; ) N = Dr(N), P--;
              for (; C--; ) {
                if (ue === N || N !== null && ue === N.alternate) break t;
                ue = Dr(ue), N = Dr(N);
              }
              ue = null;
            }
            else ue = null;
            ae !== null && Io(V, q, ae, ue, !1), ce !== null && ut !== null && Io(V, ut, ce, ue, !0);
          }
        }
        e: {
          if (q = T ? Br(T) : window, ae = q.nodeName && q.nodeName.toLowerCase(), ae === "select" || ae === "input" && q.type === "file") var pe = Qu;
          else if (fo(q)) if (ho) pe = Zu;
          else {
            pe = Ku;
            var be = Gu;
          }
          else (ae = q.nodeName) && ae.toLowerCase() === "input" && (q.type === "checkbox" || q.type === "radio") && (pe = Yu);
          if (pe && (pe = pe(e, T))) {
            vo(V, pe, n, H);
            break e;
          }
          be && be(e, q, T), e === "focusout" && (be = q._wrapperState) && be.controlled && q.type === "number" && Le(q, "number", q.value);
        }
        switch (be = T ? Br(T) : window, e) {
          case "focusin":
            (fo(be) || be.contentEditable === "true") && (Ir = be, fs = T, yi = null);
            break;
          case "focusout":
            yi = fs = Ir = null;
            break;
          case "mousedown":
            vs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            vs = !1, So(V, n, H);
            break;
          case "selectionchange":
            if (ep) break;
          case "keydown":
          case "keyup":
            So(V, n, H);
        }
        var ke;
        if (ds) e: {
          switch (e) {
            case "compositionstart":
              var $e = "onCompositionStart";
              break e;
            case "compositionend":
              $e = "onCompositionEnd";
              break e;
            case "compositionupdate":
              $e = "onCompositionUpdate";
              break e;
          }
          $e = void 0;
        }
        else Tr ? po(e, n) && ($e = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && ($e = "onCompositionStart");
        $e && (oo && n.locale !== "ko" && (Tr || $e !== "onCompositionStart" ? $e === "onCompositionEnd" && Tr && (ke = ro()) : (Yn = H, is = "value" in Yn ? Yn.value : Yn.textContent, Tr = !0)), be = ia(T, $e), 0 < be.length && ($e = new so($e, e, null, n, H), V.push({ event: $e, listeners: be }), ke ? $e.data = ke : (ke = mo(n), ke !== null && ($e.data = ke)))), (ke = qu ? Hu(e, n) : Uu(e, n)) && (T = ia(T, "onBeforeInput"), 0 < T.length && (H = new so("onBeforeInput", "beforeinput", null, n, H), V.push({ event: H, listeners: T }), H.data = ke));
      }
      Ro(V, t);
    });
  }
  function _i(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function ia(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var i = e, a = i.stateNode;
      i.tag === 5 && a !== null && (i = a, a = nn(e, n), a != null && r.unshift(_i(e, a, i)), a = nn(e, t), a != null && r.push(_i(e, a, i))), e = e.return;
    }
    return r;
  }
  function Dr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Io(e, t, n, r, i) {
    for (var a = t._reactName, c = []; n !== null && n !== r; ) {
      var y = n, w = y.alternate, T = y.stateNode;
      if (w !== null && w === r) break;
      y.tag === 5 && T !== null && (y = T, i ? (w = nn(n, a), w != null && c.unshift(_i(n, w, y))) : i || (w = nn(n, a), w != null && c.push(_i(n, w, y)))), n = n.return;
    }
    c.length !== 0 && e.push({ event: t, listeners: c });
  }
  var ip = /\r\n?/g, ap = /\u0000|\uFFFD/g;
  function Ao(e) {
    return (typeof e == "string" ? e : "" + e).replace(ip, `
`).replace(ap, "");
  }
  function aa(e, t, n) {
    if (t = Ao(t), Ao(e) !== t && n) throw Error(o(425));
  }
  function sa() {
  }
  var _s = null, ws = null;
  function xs(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Ss = typeof setTimeout == "function" ? setTimeout : void 0, sp = typeof clearTimeout == "function" ? clearTimeout : void 0, Do = typeof Promise == "function" ? Promise : void 0, lp = typeof queueMicrotask == "function" ? queueMicrotask : typeof Do < "u" ? function(e) {
    return Do.resolve(null).then(e).catch(op);
  } : Ss;
  function op(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function $s(e, t) {
    var n = t, r = 0;
    do {
      var i = n.nextSibling;
      if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$") {
        if (r === 0) {
          e.removeChild(i), ui(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = i;
    } while (n);
    ui(t);
  }
  function Xn(e) {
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
  function Oo(e) {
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
  var Or = Math.random().toString(36).slice(2), Mn = "__reactFiber$" + Or, wi = "__reactProps$" + Or, Tn = "__reactContainer$" + Or, Cs = "__reactEvents$" + Or, cp = "__reactListeners$" + Or, dp = "__reactHandles$" + Or;
  function vr(e) {
    var t = e[Mn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Tn] || n[Mn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Oo(e); e !== null; ) {
          if (n = e[Mn]) return n;
          e = Oo(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function xi(e) {
    return e = e[Mn] || e[Tn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Br(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function la(e) {
    return e[wi] || null;
  }
  var Es = [], Fr = -1;
  function Jn(e) {
    return { current: e };
  }
  function Xe(e) {
    0 > Fr || (e.current = Es[Fr], Es[Fr] = null, Fr--);
  }
  function Ge(e, t) {
    Fr++, Es[Fr] = e.current, e.current = t;
  }
  var er = {}, Pt = Jn(er), Ft = Jn(!1), hr = er;
  function zr(e, t) {
    var n = e.type.contextTypes;
    if (!n) return er;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var i = {}, a;
    for (a in n) i[a] = t[a];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i;
  }
  function zt(e) {
    return e = e.childContextTypes, e != null;
  }
  function oa() {
    Xe(Ft), Xe(Pt);
  }
  function Bo(e, t, n) {
    if (Pt.current !== er) throw Error(o(168));
    Ge(Pt, t), Ge(Ft, n);
  }
  function Fo(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var i in r) if (!(i in t)) throw Error(o(108, I(e) || "Unknown", i));
    return U({}, n, r);
  }
  function ca(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || er, hr = Pt.current, Ge(Pt, e), Ge(Ft, Ft.current), !0;
  }
  function zo(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(o(169));
    n ? (e = Fo(e, t, hr), r.__reactInternalMemoizedMergedChildContext = e, Xe(Ft), Xe(Pt), Ge(Pt, e)) : Xe(Ft), Ge(Ft, n);
  }
  var In = null, da = !1, Ms = !1;
  function qo(e) {
    In === null ? In = [e] : In.push(e);
  }
  function up(e) {
    da = !0, qo(e);
  }
  function tr() {
    if (!Ms && In !== null) {
      Ms = !0;
      var e = 0, t = qe;
      try {
        var n = In;
        for (qe = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        In = null, da = !1;
      } catch (i) {
        throw In !== null && (In = In.slice(e + 1)), Nr(Pr, tr), i;
      } finally {
        qe = t, Ms = !1;
      }
    }
    return null;
  }
  var qr = [], Hr = 0, ua = null, pa = 0, an = [], sn = 0, gr = null, An = 1, Dn = "";
  function yr(e, t) {
    qr[Hr++] = pa, qr[Hr++] = ua, ua = e, pa = t;
  }
  function Ho(e, t, n) {
    an[sn++] = An, an[sn++] = Dn, an[sn++] = gr, gr = e;
    var r = An;
    e = Dn;
    var i = 32 - vn(r) - 1;
    r &= ~(1 << i), n += 1;
    var a = 32 - vn(t) + i;
    if (30 < a) {
      var c = i - i % 5;
      a = (r & (1 << c) - 1).toString(32), r >>= c, i -= c, An = 1 << 32 - vn(t) + i | n << i | r, Dn = a + e;
    } else An = 1 << a | n << i | r, Dn = e;
  }
  function Ls(e) {
    e.return !== null && (yr(e, 1), Ho(e, 1, 0));
  }
  function Ns(e) {
    for (; e === ua; ) ua = qr[--Hr], qr[Hr] = null, pa = qr[--Hr], qr[Hr] = null;
    for (; e === gr; ) gr = an[--sn], an[sn] = null, Dn = an[--sn], an[sn] = null, An = an[--sn], an[sn] = null;
  }
  var Zt = null, Xt = null, et = !1, gn = null;
  function Uo(e, t) {
    var n = dn(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Vo(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Zt = e, Xt = Xn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Zt = e, Xt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = gr !== null ? { id: An, overflow: Dn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = dn(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Zt = e, Xt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Ps(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function js(e) {
    if (et) {
      var t = Xt;
      if (t) {
        var n = t;
        if (!Vo(e, t)) {
          if (Ps(e)) throw Error(o(418));
          t = Xn(n.nextSibling);
          var r = Zt;
          t && Vo(e, t) ? Uo(r, n) : (e.flags = e.flags & -4097 | 2, et = !1, Zt = e);
        }
      } else {
        if (Ps(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, et = !1, Zt = e;
      }
    }
  }
  function Wo(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Zt = e;
  }
  function ma(e) {
    if (e !== Zt) return !1;
    if (!et) return Wo(e), et = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !xs(e.type, e.memoizedProps)), t && (t = Xt)) {
      if (Ps(e)) throw Qo(), Error(o(418));
      for (; t; ) Uo(e, t), t = Xn(t.nextSibling);
    }
    if (Wo(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Xt = Xn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Xt = null;
      }
    } else Xt = Zt ? Xn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Qo() {
    for (var e = Xt; e; ) e = Xn(e.nextSibling);
  }
  function Ur() {
    Xt = Zt = null, et = !1;
  }
  function Rs(e) {
    gn === null ? gn = [e] : gn.push(e);
  }
  var pp = ne.ReactCurrentBatchConfig;
  function Si(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(o(147, e));
        var i = r, a = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === a ? t.ref : (t = function(c) {
          var y = i.refs;
          c === null ? delete y[a] : y[a] = c;
        }, t._stringRef = a, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!n._owner) throw Error(o(290, e));
    }
    return e;
  }
  function fa(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Go(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Ko(e) {
    function t(N, C) {
      if (e) {
        var P = N.deletions;
        P === null ? (N.deletions = [C], N.flags |= 16) : P.push(C);
      }
    }
    function n(N, C) {
      if (!e) return null;
      for (; C !== null; ) t(N, C), C = C.sibling;
      return null;
    }
    function r(N, C) {
      for (N = /* @__PURE__ */ new Map(); C !== null; ) C.key !== null ? N.set(C.key, C) : N.set(C.index, C), C = C.sibling;
      return N;
    }
    function i(N, C) {
      return N = cr(N, C), N.index = 0, N.sibling = null, N;
    }
    function a(N, C, P) {
      return N.index = P, e ? (P = N.alternate, P !== null ? (P = P.index, P < C ? (N.flags |= 2, C) : P) : (N.flags |= 2, C)) : (N.flags |= 1048576, C);
    }
    function c(N) {
      return e && N.alternate === null && (N.flags |= 2), N;
    }
    function y(N, C, P, W) {
      return C === null || C.tag !== 6 ? (C = Sl(P, N.mode, W), C.return = N, C) : (C = i(C, P), C.return = N, C);
    }
    function w(N, C, P, W) {
      var pe = P.type;
      return pe === A ? H(N, C, P.props.children, W, P.key) : C !== null && (C.elementType === pe || typeof pe == "object" && pe !== null && pe.$$typeof === Pe && Go(pe) === C.type) ? (W = i(C, P.props), W.ref = Si(N, C, P), W.return = N, W) : (W = Oa(P.type, P.key, P.props, null, N.mode, W), W.ref = Si(N, C, P), W.return = N, W);
    }
    function T(N, C, P, W) {
      return C === null || C.tag !== 4 || C.stateNode.containerInfo !== P.containerInfo || C.stateNode.implementation !== P.implementation ? (C = $l(P, N.mode, W), C.return = N, C) : (C = i(C, P.children || []), C.return = N, C);
    }
    function H(N, C, P, W, pe) {
      return C === null || C.tag !== 7 ? (C = Cr(P, N.mode, W, pe), C.return = N, C) : (C = i(C, P), C.return = N, C);
    }
    function V(N, C, P) {
      if (typeof C == "string" && C !== "" || typeof C == "number") return C = Sl("" + C, N.mode, P), C.return = N, C;
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case X:
            return P = Oa(C.type, C.key, C.props, null, N.mode, P), P.ref = Si(N, null, C), P.return = N, P;
          case $:
            return C = $l(C, N.mode, P), C.return = N, C;
          case Pe:
            var W = C._init;
            return V(N, W(C._payload), P);
        }
        if (xe(C) || Q(C)) return C = Cr(C, N.mode, P, null), C.return = N, C;
        fa(N, C);
      }
      return null;
    }
    function q(N, C, P, W) {
      var pe = C !== null ? C.key : null;
      if (typeof P == "string" && P !== "" || typeof P == "number") return pe !== null ? null : y(N, C, "" + P, W);
      if (typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case X:
            return P.key === pe ? w(N, C, P, W) : null;
          case $:
            return P.key === pe ? T(N, C, P, W) : null;
          case Pe:
            return pe = P._init, q(
              N,
              C,
              pe(P._payload),
              W
            );
        }
        if (xe(P) || Q(P)) return pe !== null ? null : H(N, C, P, W, null);
        fa(N, P);
      }
      return null;
    }
    function ae(N, C, P, W, pe) {
      if (typeof W == "string" && W !== "" || typeof W == "number") return N = N.get(P) || null, y(C, N, "" + W, pe);
      if (typeof W == "object" && W !== null) {
        switch (W.$$typeof) {
          case X:
            return N = N.get(W.key === null ? P : W.key) || null, w(C, N, W, pe);
          case $:
            return N = N.get(W.key === null ? P : W.key) || null, T(C, N, W, pe);
          case Pe:
            var be = W._init;
            return ae(N, C, P, be(W._payload), pe);
        }
        if (xe(W) || Q(W)) return N = N.get(P) || null, H(C, N, W, pe, null);
        fa(C, W);
      }
      return null;
    }
    function ce(N, C, P, W) {
      for (var pe = null, be = null, ke = C, $e = C = 0, wt = null; ke !== null && $e < P.length; $e++) {
        ke.index > $e ? (wt = ke, ke = null) : wt = ke.sibling;
        var Oe = q(N, ke, P[$e], W);
        if (Oe === null) {
          ke === null && (ke = wt);
          break;
        }
        e && ke && Oe.alternate === null && t(N, ke), C = a(Oe, C, $e), be === null ? pe = Oe : be.sibling = Oe, be = Oe, ke = wt;
      }
      if ($e === P.length) return n(N, ke), et && yr(N, $e), pe;
      if (ke === null) {
        for (; $e < P.length; $e++) ke = V(N, P[$e], W), ke !== null && (C = a(ke, C, $e), be === null ? pe = ke : be.sibling = ke, be = ke);
        return et && yr(N, $e), pe;
      }
      for (ke = r(N, ke); $e < P.length; $e++) wt = ae(ke, N, $e, P[$e], W), wt !== null && (e && wt.alternate !== null && ke.delete(wt.key === null ? $e : wt.key), C = a(wt, C, $e), be === null ? pe = wt : be.sibling = wt, be = wt);
      return e && ke.forEach(function(dr) {
        return t(N, dr);
      }), et && yr(N, $e), pe;
    }
    function ue(N, C, P, W) {
      var pe = Q(P);
      if (typeof pe != "function") throw Error(o(150));
      if (P = pe.call(P), P == null) throw Error(o(151));
      for (var be = pe = null, ke = C, $e = C = 0, wt = null, Oe = P.next(); ke !== null && !Oe.done; $e++, Oe = P.next()) {
        ke.index > $e ? (wt = ke, ke = null) : wt = ke.sibling;
        var dr = q(N, ke, Oe.value, W);
        if (dr === null) {
          ke === null && (ke = wt);
          break;
        }
        e && ke && dr.alternate === null && t(N, ke), C = a(dr, C, $e), be === null ? pe = dr : be.sibling = dr, be = dr, ke = wt;
      }
      if (Oe.done) return n(
        N,
        ke
      ), et && yr(N, $e), pe;
      if (ke === null) {
        for (; !Oe.done; $e++, Oe = P.next()) Oe = V(N, Oe.value, W), Oe !== null && (C = a(Oe, C, $e), be === null ? pe = Oe : be.sibling = Oe, be = Oe);
        return et && yr(N, $e), pe;
      }
      for (ke = r(N, ke); !Oe.done; $e++, Oe = P.next()) Oe = ae(ke, N, $e, Oe.value, W), Oe !== null && (e && Oe.alternate !== null && ke.delete(Oe.key === null ? $e : Oe.key), C = a(Oe, C, $e), be === null ? pe = Oe : be.sibling = Oe, be = Oe);
      return e && ke.forEach(function(Vp) {
        return t(N, Vp);
      }), et && yr(N, $e), pe;
    }
    function ut(N, C, P, W) {
      if (typeof P == "object" && P !== null && P.type === A && P.key === null && (P = P.props.children), typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case X:
            e: {
              for (var pe = P.key, be = C; be !== null; ) {
                if (be.key === pe) {
                  if (pe = P.type, pe === A) {
                    if (be.tag === 7) {
                      n(N, be.sibling), C = i(be, P.props.children), C.return = N, N = C;
                      break e;
                    }
                  } else if (be.elementType === pe || typeof pe == "object" && pe !== null && pe.$$typeof === Pe && Go(pe) === be.type) {
                    n(N, be.sibling), C = i(be, P.props), C.ref = Si(N, be, P), C.return = N, N = C;
                    break e;
                  }
                  n(N, be);
                  break;
                } else t(N, be);
                be = be.sibling;
              }
              P.type === A ? (C = Cr(P.props.children, N.mode, W, P.key), C.return = N, N = C) : (W = Oa(P.type, P.key, P.props, null, N.mode, W), W.ref = Si(N, C, P), W.return = N, N = W);
            }
            return c(N);
          case $:
            e: {
              for (be = P.key; C !== null; ) {
                if (C.key === be) if (C.tag === 4 && C.stateNode.containerInfo === P.containerInfo && C.stateNode.implementation === P.implementation) {
                  n(N, C.sibling), C = i(C, P.children || []), C.return = N, N = C;
                  break e;
                } else {
                  n(N, C);
                  break;
                }
                else t(N, C);
                C = C.sibling;
              }
              C = $l(P, N.mode, W), C.return = N, N = C;
            }
            return c(N);
          case Pe:
            return be = P._init, ut(N, C, be(P._payload), W);
        }
        if (xe(P)) return ce(N, C, P, W);
        if (Q(P)) return ue(N, C, P, W);
        fa(N, P);
      }
      return typeof P == "string" && P !== "" || typeof P == "number" ? (P = "" + P, C !== null && C.tag === 6 ? (n(N, C.sibling), C = i(C, P), C.return = N, N = C) : (n(N, C), C = Sl(P, N.mode, W), C.return = N, N = C), c(N)) : n(N, C);
    }
    return ut;
  }
  var Vr = Ko(!0), Yo = Ko(!1), va = Jn(null), ha = null, Wr = null, Ts = null;
  function Is() {
    Ts = Wr = ha = null;
  }
  function As(e) {
    var t = va.current;
    Xe(va), e._currentValue = t;
  }
  function Ds(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Qr(e, t) {
    ha = e, Ts = Wr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (qt = !0), e.firstContext = null);
  }
  function ln(e) {
    var t = e._currentValue;
    if (Ts !== e) if (e = { context: e, memoizedValue: t, next: null }, Wr === null) {
      if (ha === null) throw Error(o(308));
      Wr = e, ha.dependencies = { lanes: 0, firstContext: e };
    } else Wr = Wr.next = e;
    return t;
  }
  var br = null;
  function Os(e) {
    br === null ? br = [e] : br.push(e);
  }
  function Zo(e, t, n, r) {
    var i = t.interleaved;
    return i === null ? (n.next = n, Os(t)) : (n.next = i.next, i.next = n), t.interleaved = n, On(e, r);
  }
  function On(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var nr = !1;
  function Bs(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Xo(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Bn(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function rr(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (Te & 2) !== 0) {
      var i = r.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, On(e, n);
    }
    return i = r.interleaved, i === null ? (t.next = t, Os(r)) : (t.next = i.next, i.next = t), r.interleaved = t, On(e, n);
  }
  function ga(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Ja(e, n);
    }
  }
  function Jo(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var i = null, a = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var c = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          a === null ? i = a = c : a = a.next = c, n = n.next;
        } while (n !== null);
        a === null ? i = a = t : a = a.next = t;
      } else i = a = t;
      n = { baseState: r.baseState, firstBaseUpdate: i, lastBaseUpdate: a, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function ya(e, t, n, r) {
    var i = e.updateQueue;
    nr = !1;
    var a = i.firstBaseUpdate, c = i.lastBaseUpdate, y = i.shared.pending;
    if (y !== null) {
      i.shared.pending = null;
      var w = y, T = w.next;
      w.next = null, c === null ? a = T : c.next = T, c = w;
      var H = e.alternate;
      H !== null && (H = H.updateQueue, y = H.lastBaseUpdate, y !== c && (y === null ? H.firstBaseUpdate = T : y.next = T, H.lastBaseUpdate = w));
    }
    if (a !== null) {
      var V = i.baseState;
      c = 0, H = T = w = null, y = a;
      do {
        var q = y.lane, ae = y.eventTime;
        if ((r & q) === q) {
          H !== null && (H = H.next = {
            eventTime: ae,
            lane: 0,
            tag: y.tag,
            payload: y.payload,
            callback: y.callback,
            next: null
          });
          e: {
            var ce = e, ue = y;
            switch (q = t, ae = n, ue.tag) {
              case 1:
                if (ce = ue.payload, typeof ce == "function") {
                  V = ce.call(ae, V, q);
                  break e;
                }
                V = ce;
                break e;
              case 3:
                ce.flags = ce.flags & -65537 | 128;
              case 0:
                if (ce = ue.payload, q = typeof ce == "function" ? ce.call(ae, V, q) : ce, q == null) break e;
                V = U({}, V, q);
                break e;
              case 2:
                nr = !0;
            }
          }
          y.callback !== null && y.lane !== 0 && (e.flags |= 64, q = i.effects, q === null ? i.effects = [y] : q.push(y));
        } else ae = { eventTime: ae, lane: q, tag: y.tag, payload: y.payload, callback: y.callback, next: null }, H === null ? (T = H = ae, w = V) : H = H.next = ae, c |= q;
        if (y = y.next, y === null) {
          if (y = i.shared.pending, y === null) break;
          q = y, y = q.next, q.next = null, i.lastBaseUpdate = q, i.shared.pending = null;
        }
      } while (!0);
      if (H === null && (w = V), i.baseState = w, i.firstBaseUpdate = T, i.lastBaseUpdate = H, t = i.shared.interleaved, t !== null) {
        i = t;
        do
          c |= i.lane, i = i.next;
        while (i !== t);
      } else a === null && (i.shared.lanes = 0);
      wr |= c, e.lanes = c, e.memoizedState = V;
    }
  }
  function ec(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], i = r.callback;
      if (i !== null) {
        if (r.callback = null, r = n, typeof i != "function") throw Error(o(191, i));
        i.call(r);
      }
    }
  }
  var $i = {}, Ln = Jn($i), Ci = Jn($i), Ei = Jn($i);
  function kr(e) {
    if (e === $i) throw Error(o(174));
    return e;
  }
  function Fs(e, t) {
    switch (Ge(Ei, t), Ge(Ci, e), Ge(Ln, $i), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Je(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Je(t, e);
    }
    Xe(Ln), Ge(Ln, t);
  }
  function Gr() {
    Xe(Ln), Xe(Ci), Xe(Ei);
  }
  function tc(e) {
    kr(Ei.current);
    var t = kr(Ln.current), n = Je(t, e.type);
    t !== n && (Ge(Ci, e), Ge(Ln, n));
  }
  function zs(e) {
    Ci.current === e && (Xe(Ln), Xe(Ci));
  }
  var rt = Jn(0);
  function ba(e) {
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
  var qs = [];
  function Hs() {
    for (var e = 0; e < qs.length; e++) qs[e]._workInProgressVersionPrimary = null;
    qs.length = 0;
  }
  var ka = ne.ReactCurrentDispatcher, Us = ne.ReactCurrentBatchConfig, _r = 0, it = null, gt = null, kt = null, _a = !1, Mi = !1, Li = 0, mp = 0;
  function jt() {
    throw Error(o(321));
  }
  function Vs(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!hn(e[n], t[n])) return !1;
    return !0;
  }
  function Ws(e, t, n, r, i, a) {
    if (_r = a, it = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ka.current = e === null || e.memoizedState === null ? gp : yp, e = n(r, i), Mi) {
      a = 0;
      do {
        if (Mi = !1, Li = 0, 25 <= a) throw Error(o(301));
        a += 1, kt = gt = null, t.updateQueue = null, ka.current = bp, e = n(r, i);
      } while (Mi);
    }
    if (ka.current = Sa, t = gt !== null && gt.next !== null, _r = 0, kt = gt = it = null, _a = !1, t) throw Error(o(300));
    return e;
  }
  function Qs() {
    var e = Li !== 0;
    return Li = 0, e;
  }
  function Nn() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return kt === null ? it.memoizedState = kt = e : kt = kt.next = e, kt;
  }
  function on() {
    if (gt === null) {
      var e = it.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = gt.next;
    var t = kt === null ? it.memoizedState : kt.next;
    if (t !== null) kt = t, gt = e;
    else {
      if (e === null) throw Error(o(310));
      gt = e, e = { memoizedState: gt.memoizedState, baseState: gt.baseState, baseQueue: gt.baseQueue, queue: gt.queue, next: null }, kt === null ? it.memoizedState = kt = e : kt = kt.next = e;
    }
    return kt;
  }
  function Ni(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Gs(e) {
    var t = on(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var r = gt, i = r.baseQueue, a = n.pending;
    if (a !== null) {
      if (i !== null) {
        var c = i.next;
        i.next = a.next, a.next = c;
      }
      r.baseQueue = i = a, n.pending = null;
    }
    if (i !== null) {
      a = i.next, r = r.baseState;
      var y = c = null, w = null, T = a;
      do {
        var H = T.lane;
        if ((_r & H) === H) w !== null && (w = w.next = { lane: 0, action: T.action, hasEagerState: T.hasEagerState, eagerState: T.eagerState, next: null }), r = T.hasEagerState ? T.eagerState : e(r, T.action);
        else {
          var V = {
            lane: H,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null
          };
          w === null ? (y = w = V, c = r) : w = w.next = V, it.lanes |= H, wr |= H;
        }
        T = T.next;
      } while (T !== null && T !== a);
      w === null ? c = r : w.next = y, hn(r, t.memoizedState) || (qt = !0), t.memoizedState = r, t.baseState = c, t.baseQueue = w, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      i = e;
      do
        a = i.lane, it.lanes |= a, wr |= a, i = i.next;
      while (i !== e);
    } else i === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Ks(e) {
    var t = on(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, i = n.pending, a = t.memoizedState;
    if (i !== null) {
      n.pending = null;
      var c = i = i.next;
      do
        a = e(a, c.action), c = c.next;
      while (c !== i);
      hn(a, t.memoizedState) || (qt = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
    }
    return [a, r];
  }
  function nc() {
  }
  function rc(e, t) {
    var n = it, r = on(), i = t(), a = !hn(r.memoizedState, i);
    if (a && (r.memoizedState = i, qt = !0), r = r.queue, Ys(sc.bind(null, n, r, e), [e]), r.getSnapshot !== t || a || kt !== null && kt.memoizedState.tag & 1) {
      if (n.flags |= 2048, Pi(9, ac.bind(null, n, r, i, t), void 0, null), _t === null) throw Error(o(349));
      (_r & 30) !== 0 || ic(n, t, i);
    }
    return i;
  }
  function ic(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = it.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, it.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function ac(e, t, n, r) {
    t.value = n, t.getSnapshot = r, lc(t) && oc(e);
  }
  function sc(e, t, n) {
    return n(function() {
      lc(t) && oc(e);
    });
  }
  function lc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !hn(e, n);
    } catch {
      return !0;
    }
  }
  function oc(e) {
    var t = On(e, 1);
    t !== null && _n(t, e, 1, -1);
  }
  function cc(e) {
    var t = Nn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ni, lastRenderedState: e }, t.queue = e, e = e.dispatch = hp.bind(null, it, e), [t.memoizedState, e];
  }
  function Pi(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = it.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, it.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function dc() {
    return on().memoizedState;
  }
  function wa(e, t, n, r) {
    var i = Nn();
    it.flags |= e, i.memoizedState = Pi(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function xa(e, t, n, r) {
    var i = on();
    r = r === void 0 ? null : r;
    var a = void 0;
    if (gt !== null) {
      var c = gt.memoizedState;
      if (a = c.destroy, r !== null && Vs(r, c.deps)) {
        i.memoizedState = Pi(t, n, a, r);
        return;
      }
    }
    it.flags |= e, i.memoizedState = Pi(1 | t, n, a, r);
  }
  function uc(e, t) {
    return wa(8390656, 8, e, t);
  }
  function Ys(e, t) {
    return xa(2048, 8, e, t);
  }
  function pc(e, t) {
    return xa(4, 2, e, t);
  }
  function mc(e, t) {
    return xa(4, 4, e, t);
  }
  function fc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function vc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, xa(4, 4, fc.bind(null, t, e), n);
  }
  function Zs() {
  }
  function hc(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Vs(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function gc(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Vs(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function yc(e, t, n) {
    return (_r & 21) === 0 ? (e.baseState && (e.baseState = !1, qt = !0), e.memoizedState = n) : (hn(n, t) || (n = Ql(), it.lanes |= n, wr |= n, e.baseState = !0), t);
  }
  function fp(e, t) {
    var n = qe;
    qe = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Us.transition;
    Us.transition = {};
    try {
      e(!1), t();
    } finally {
      qe = n, Us.transition = r;
    }
  }
  function bc() {
    return on().memoizedState;
  }
  function vp(e, t, n) {
    var r = lr(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, kc(e)) _c(t, n);
    else if (n = Zo(e, t, n, r), n !== null) {
      var i = Dt();
      _n(n, e, r, i), wc(n, t, r);
    }
  }
  function hp(e, t, n) {
    var r = lr(e), i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (kc(e)) _c(t, i);
    else {
      var a = e.alternate;
      if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
        var c = t.lastRenderedState, y = a(c, n);
        if (i.hasEagerState = !0, i.eagerState = y, hn(y, c)) {
          var w = t.interleaved;
          w === null ? (i.next = i, Os(t)) : (i.next = w.next, w.next = i), t.interleaved = i;
          return;
        }
      } catch {
      } finally {
      }
      n = Zo(e, t, i, r), n !== null && (i = Dt(), _n(n, e, r, i), wc(n, t, r));
    }
  }
  function kc(e) {
    var t = e.alternate;
    return e === it || t !== null && t === it;
  }
  function _c(e, t) {
    Mi = _a = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function wc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Ja(e, n);
    }
  }
  var Sa = { readContext: ln, useCallback: jt, useContext: jt, useEffect: jt, useImperativeHandle: jt, useInsertionEffect: jt, useLayoutEffect: jt, useMemo: jt, useReducer: jt, useRef: jt, useState: jt, useDebugValue: jt, useDeferredValue: jt, useTransition: jt, useMutableSource: jt, useSyncExternalStore: jt, useId: jt, unstable_isNewReconciler: !1 }, gp = { readContext: ln, useCallback: function(e, t) {
    return Nn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: ln, useEffect: uc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, wa(
      4194308,
      4,
      fc.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return wa(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return wa(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Nn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Nn();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = vp.bind(null, it, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Nn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: cc, useDebugValue: Zs, useDeferredValue: function(e) {
    return Nn().memoizedState = e;
  }, useTransition: function() {
    var e = cc(!1), t = e[0];
    return e = fp.bind(null, e[1]), Nn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = it, i = Nn();
    if (et) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), _t === null) throw Error(o(349));
      (_r & 30) !== 0 || ic(r, t, n);
    }
    i.memoizedState = n;
    var a = { value: n, getSnapshot: t };
    return i.queue = a, uc(sc.bind(
      null,
      r,
      a,
      e
    ), [e]), r.flags |= 2048, Pi(9, ac.bind(null, r, a, n, t), void 0, null), n;
  }, useId: function() {
    var e = Nn(), t = _t.identifierPrefix;
    if (et) {
      var n = Dn, r = An;
      n = (r & ~(1 << 32 - vn(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Li++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = mp++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, yp = {
    readContext: ln,
    useCallback: hc,
    useContext: ln,
    useEffect: Ys,
    useImperativeHandle: vc,
    useInsertionEffect: pc,
    useLayoutEffect: mc,
    useMemo: gc,
    useReducer: Gs,
    useRef: dc,
    useState: function() {
      return Gs(Ni);
    },
    useDebugValue: Zs,
    useDeferredValue: function(e) {
      var t = on();
      return yc(t, gt.memoizedState, e);
    },
    useTransition: function() {
      var e = Gs(Ni)[0], t = on().memoizedState;
      return [e, t];
    },
    useMutableSource: nc,
    useSyncExternalStore: rc,
    useId: bc,
    unstable_isNewReconciler: !1
  }, bp = { readContext: ln, useCallback: hc, useContext: ln, useEffect: Ys, useImperativeHandle: vc, useInsertionEffect: pc, useLayoutEffect: mc, useMemo: gc, useReducer: Ks, useRef: dc, useState: function() {
    return Ks(Ni);
  }, useDebugValue: Zs, useDeferredValue: function(e) {
    var t = on();
    return gt === null ? t.memoizedState = e : yc(t, gt.memoizedState, e);
  }, useTransition: function() {
    var e = Ks(Ni)[0], t = on().memoizedState;
    return [e, t];
  }, useMutableSource: nc, useSyncExternalStore: rc, useId: bc, unstable_isNewReconciler: !1 };
  function yn(e, t) {
    if (e && e.defaultProps) {
      t = U({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Xs(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : U({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var $a = { isMounted: function(e) {
    return (e = e._reactInternals) ? Cn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = Dt(), i = lr(e), a = Bn(r, i);
    a.payload = t, n != null && (a.callback = n), t = rr(e, a, i), t !== null && (_n(t, e, i, r), ga(t, e, i));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Dt(), i = lr(e), a = Bn(r, i);
    a.tag = 1, a.payload = t, n != null && (a.callback = n), t = rr(e, a, i), t !== null && (_n(t, e, i, r), ga(t, e, i));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Dt(), r = lr(e), i = Bn(n, r);
    i.tag = 2, t != null && (i.callback = t), t = rr(e, i, r), t !== null && (_n(t, e, r, n), ga(t, e, r));
  } };
  function xc(e, t, n, r, i, a, c) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, c) : t.prototype && t.prototype.isPureReactComponent ? !gi(n, r) || !gi(i, a) : !0;
  }
  function Sc(e, t, n) {
    var r = !1, i = er, a = t.contextType;
    return typeof a == "object" && a !== null ? a = ln(a) : (i = zt(t) ? hr : Pt.current, r = t.contextTypes, a = (r = r != null) ? zr(e, i) : er), t = new t(n, a), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = $a, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = a), t;
  }
  function $c(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && $a.enqueueReplaceState(t, t.state, null);
  }
  function Js(e, t, n, r) {
    var i = e.stateNode;
    i.props = n, i.state = e.memoizedState, i.refs = {}, Bs(e);
    var a = t.contextType;
    typeof a == "object" && a !== null ? i.context = ln(a) : (a = zt(t) ? hr : Pt.current, i.context = zr(e, a)), i.state = e.memoizedState, a = t.getDerivedStateFromProps, typeof a == "function" && (Xs(e, t, a, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && $a.enqueueReplaceState(i, i.state, null), ya(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Kr(e, t) {
    try {
      var n = "", r = t;
      do
        n += ee(r), r = r.return;
      while (r);
      var i = n;
    } catch (a) {
      i = `
Error generating stack: ` + a.message + `
` + a.stack;
    }
    return { value: e, source: t, stack: i, digest: null };
  }
  function el(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function tl(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var kp = typeof WeakMap == "function" ? WeakMap : Map;
  function Cc(e, t, n) {
    n = Bn(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      ja || (ja = !0, hl = r), tl(e, t);
    }, n;
  }
  function Ec(e, t, n) {
    n = Bn(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var i = t.value;
      n.payload = function() {
        return r(i);
      }, n.callback = function() {
        tl(e, t);
      };
    }
    var a = e.stateNode;
    return a !== null && typeof a.componentDidCatch == "function" && (n.callback = function() {
      tl(e, t), typeof r != "function" && (ar === null ? ar = /* @__PURE__ */ new Set([this]) : ar.add(this));
      var c = t.stack;
      this.componentDidCatch(t.value, { componentStack: c !== null ? c : "" });
    }), n;
  }
  function Mc(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new kp();
      var i = /* @__PURE__ */ new Set();
      r.set(t, i);
    } else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
    i.has(n) || (i.add(n), e = Tp.bind(null, e, t, n), t.then(e, e));
  }
  function Lc(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Nc(e, t, n, r, i) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Bn(-1, 1), t.tag = 2, rr(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = i, e);
  }
  var _p = ne.ReactCurrentOwner, qt = !1;
  function At(e, t, n, r) {
    t.child = e === null ? Yo(t, null, n, r) : Vr(t, e.child, n, r);
  }
  function Pc(e, t, n, r, i) {
    n = n.render;
    var a = t.ref;
    return Qr(t, i), r = Ws(e, t, n, r, a, i), n = Qs(), e !== null && !qt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Fn(e, t, i)) : (et && n && Ls(t), t.flags |= 1, At(e, t, r, i), t.child);
  }
  function jc(e, t, n, r, i) {
    if (e === null) {
      var a = n.type;
      return typeof a == "function" && !xl(a) && a.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = a, Rc(e, t, a, r, i)) : (e = Oa(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (a = e.child, (e.lanes & i) === 0) {
      var c = a.memoizedProps;
      if (n = n.compare, n = n !== null ? n : gi, n(c, r) && e.ref === t.ref) return Fn(e, t, i);
    }
    return t.flags |= 1, e = cr(a, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Rc(e, t, n, r, i) {
    if (e !== null) {
      var a = e.memoizedProps;
      if (gi(a, r) && e.ref === t.ref) if (qt = !1, t.pendingProps = r = a, (e.lanes & i) !== 0) (e.flags & 131072) !== 0 && (qt = !0);
      else return t.lanes = e.lanes, Fn(e, t, i);
    }
    return nl(e, t, n, r, i);
  }
  function Tc(e, t, n) {
    var r = t.pendingProps, i = r.children, a = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Ge(Zr, Jt), Jt |= n;
    else {
      if ((n & 1073741824) === 0) return e = a !== null ? a.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Ge(Zr, Jt), Jt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = a !== null ? a.baseLanes : n, Ge(Zr, Jt), Jt |= r;
    }
    else a !== null ? (r = a.baseLanes | n, t.memoizedState = null) : r = n, Ge(Zr, Jt), Jt |= r;
    return At(e, t, i, n), t.child;
  }
  function Ic(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function nl(e, t, n, r, i) {
    var a = zt(n) ? hr : Pt.current;
    return a = zr(t, a), Qr(t, i), n = Ws(e, t, n, r, a, i), r = Qs(), e !== null && !qt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Fn(e, t, i)) : (et && r && Ls(t), t.flags |= 1, At(e, t, n, i), t.child);
  }
  function Ac(e, t, n, r, i) {
    if (zt(n)) {
      var a = !0;
      ca(t);
    } else a = !1;
    if (Qr(t, i), t.stateNode === null) Ea(e, t), Sc(t, n, r), Js(t, n, r, i), r = !0;
    else if (e === null) {
      var c = t.stateNode, y = t.memoizedProps;
      c.props = y;
      var w = c.context, T = n.contextType;
      typeof T == "object" && T !== null ? T = ln(T) : (T = zt(n) ? hr : Pt.current, T = zr(t, T));
      var H = n.getDerivedStateFromProps, V = typeof H == "function" || typeof c.getSnapshotBeforeUpdate == "function";
      V || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (y !== r || w !== T) && $c(t, c, r, T), nr = !1;
      var q = t.memoizedState;
      c.state = q, ya(t, r, c, i), w = t.memoizedState, y !== r || q !== w || Ft.current || nr ? (typeof H == "function" && (Xs(t, n, H, r), w = t.memoizedState), (y = nr || xc(t, n, y, r, q, w, T)) ? (V || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = w), c.props = r, c.state = w, c.context = T, r = y) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      c = t.stateNode, Xo(e, t), y = t.memoizedProps, T = t.type === t.elementType ? y : yn(t.type, y), c.props = T, V = t.pendingProps, q = c.context, w = n.contextType, typeof w == "object" && w !== null ? w = ln(w) : (w = zt(n) ? hr : Pt.current, w = zr(t, w));
      var ae = n.getDerivedStateFromProps;
      (H = typeof ae == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (y !== V || q !== w) && $c(t, c, r, w), nr = !1, q = t.memoizedState, c.state = q, ya(t, r, c, i);
      var ce = t.memoizedState;
      y !== V || q !== ce || Ft.current || nr ? (typeof ae == "function" && (Xs(t, n, ae, r), ce = t.memoizedState), (T = nr || xc(t, n, T, r, q, ce, w) || !1) ? (H || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(r, ce, w), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(r, ce, w)), typeof c.componentDidUpdate == "function" && (t.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || y === e.memoizedProps && q === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || y === e.memoizedProps && q === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = ce), c.props = r, c.state = ce, c.context = w, r = T) : (typeof c.componentDidUpdate != "function" || y === e.memoizedProps && q === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || y === e.memoizedProps && q === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return rl(e, t, n, r, a, i);
  }
  function rl(e, t, n, r, i, a) {
    Ic(e, t);
    var c = (t.flags & 128) !== 0;
    if (!r && !c) return i && zo(t, n, !1), Fn(e, t, a);
    r = t.stateNode, _p.current = t;
    var y = c && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && c ? (t.child = Vr(t, e.child, null, a), t.child = Vr(t, null, y, a)) : At(e, t, y, a), t.memoizedState = r.state, i && zo(t, n, !0), t.child;
  }
  function Dc(e) {
    var t = e.stateNode;
    t.pendingContext ? Bo(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Bo(e, t.context, !1), Fs(e, t.containerInfo);
  }
  function Oc(e, t, n, r, i) {
    return Ur(), Rs(i), t.flags |= 256, At(e, t, n, r), t.child;
  }
  var il = { dehydrated: null, treeContext: null, retryLane: 0 };
  function al(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Bc(e, t, n) {
    var r = t.pendingProps, i = rt.current, a = !1, c = (t.flags & 128) !== 0, y;
    if ((y = c) || (y = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), y ? (a = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), Ge(rt, i & 1), e === null)
      return js(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (c = r.children, e = r.fallback, a ? (r = t.mode, a = t.child, c = { mode: "hidden", children: c }, (r & 1) === 0 && a !== null ? (a.childLanes = 0, a.pendingProps = c) : a = Ba(c, r, 0, null), e = Cr(e, r, n, null), a.return = t, e.return = t, a.sibling = e, t.child = a, t.child.memoizedState = al(n), t.memoizedState = il, e) : sl(t, c));
    if (i = e.memoizedState, i !== null && (y = i.dehydrated, y !== null)) return wp(e, t, c, r, y, i, n);
    if (a) {
      a = r.fallback, c = t.mode, i = e.child, y = i.sibling;
      var w = { mode: "hidden", children: r.children };
      return (c & 1) === 0 && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = w, t.deletions = null) : (r = cr(i, w), r.subtreeFlags = i.subtreeFlags & 14680064), y !== null ? a = cr(y, a) : (a = Cr(a, c, n, null), a.flags |= 2), a.return = t, r.return = t, r.sibling = a, t.child = r, r = a, a = t.child, c = e.child.memoizedState, c = c === null ? al(n) : { baseLanes: c.baseLanes | n, cachePool: null, transitions: c.transitions }, a.memoizedState = c, a.childLanes = e.childLanes & ~n, t.memoizedState = il, r;
    }
    return a = e.child, e = a.sibling, r = cr(a, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function sl(e, t) {
    return t = Ba({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Ca(e, t, n, r) {
    return r !== null && Rs(r), Vr(t, e.child, null, n), e = sl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function wp(e, t, n, r, i, a, c) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = el(Error(o(422))), Ca(e, t, c, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (a = r.fallback, i = t.mode, r = Ba({ mode: "visible", children: r.children }, i, 0, null), a = Cr(a, i, c, null), a.flags |= 2, r.return = t, a.return = t, r.sibling = a, t.child = r, (t.mode & 1) !== 0 && Vr(t, e.child, null, c), t.child.memoizedState = al(c), t.memoizedState = il, a);
    if ((t.mode & 1) === 0) return Ca(e, t, c, null);
    if (i.data === "$!") {
      if (r = i.nextSibling && i.nextSibling.dataset, r) var y = r.dgst;
      return r = y, a = Error(o(419)), r = el(a, r, void 0), Ca(e, t, c, r);
    }
    if (y = (c & e.childLanes) !== 0, qt || y) {
      if (r = _t, r !== null) {
        switch (c & -c) {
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
        i = (i & (r.suspendedLanes | c)) !== 0 ? 0 : i, i !== 0 && i !== a.retryLane && (a.retryLane = i, On(e, i), _n(r, e, i, -1));
      }
      return wl(), r = el(Error(o(421))), Ca(e, t, c, r);
    }
    return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Ip.bind(null, e), i._reactRetry = t, null) : (e = a.treeContext, Xt = Xn(i.nextSibling), Zt = t, et = !0, gn = null, e !== null && (an[sn++] = An, an[sn++] = Dn, an[sn++] = gr, An = e.id, Dn = e.overflow, gr = t), t = sl(t, r.children), t.flags |= 4096, t);
  }
  function Fc(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Ds(e.return, t, n);
  }
  function ll(e, t, n, r, i) {
    var a = e.memoizedState;
    a === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: i } : (a.isBackwards = t, a.rendering = null, a.renderingStartTime = 0, a.last = r, a.tail = n, a.tailMode = i);
  }
  function zc(e, t, n) {
    var r = t.pendingProps, i = r.revealOrder, a = r.tail;
    if (At(e, t, r.children, n), r = rt.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Fc(e, n, t);
        else if (e.tag === 19) Fc(e, n, t);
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
    if (Ge(rt, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (i) {
      case "forwards":
        for (n = t.child, i = null; n !== null; ) e = n.alternate, e !== null && ba(e) === null && (i = n), n = n.sibling;
        n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), ll(t, !1, i, n, a);
        break;
      case "backwards":
        for (n = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && ba(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = n, n = i, i = e;
        }
        ll(t, !0, n, null, a);
        break;
      case "together":
        ll(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Ea(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Fn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), wr |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = cr(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = cr(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function xp(e, t, n) {
    switch (t.tag) {
      case 3:
        Dc(t), Ur();
        break;
      case 5:
        tc(t);
        break;
      case 1:
        zt(t.type) && ca(t);
        break;
      case 4:
        Fs(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, i = t.memoizedProps.value;
        Ge(va, r._currentValue), r._currentValue = i;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (Ge(rt, rt.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Bc(e, t, n) : (Ge(rt, rt.current & 1), e = Fn(e, t, n), e !== null ? e.sibling : null);
        Ge(rt, rt.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return zc(e, t, n);
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Ge(rt, rt.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Tc(e, t, n);
    }
    return Fn(e, t, n);
  }
  var qc, ol, Hc, Uc;
  qc = function(e, t) {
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
  }, ol = function() {
  }, Hc = function(e, t, n, r) {
    var i = e.memoizedProps;
    if (i !== r) {
      e = t.stateNode, kr(Ln.current);
      var a = null;
      switch (n) {
        case "input":
          i = Me(e, i), r = Me(e, r), a = [];
          break;
        case "select":
          i = U({}, i, { value: void 0 }), r = U({}, r, { value: void 0 }), a = [];
          break;
        case "textarea":
          i = Ye(e, i), r = Ye(e, r), a = [];
          break;
        default:
          typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = sa);
      }
      ze(n, r);
      var c;
      n = null;
      for (T in i) if (!r.hasOwnProperty(T) && i.hasOwnProperty(T) && i[T] != null) if (T === "style") {
        var y = i[T];
        for (c in y) y.hasOwnProperty(c) && (n || (n = {}), n[c] = "");
      } else T !== "dangerouslySetInnerHTML" && T !== "children" && T !== "suppressContentEditableWarning" && T !== "suppressHydrationWarning" && T !== "autoFocus" && (f.hasOwnProperty(T) ? a || (a = []) : (a = a || []).push(T, null));
      for (T in r) {
        var w = r[T];
        if (y = i != null ? i[T] : void 0, r.hasOwnProperty(T) && w !== y && (w != null || y != null)) if (T === "style") if (y) {
          for (c in y) !y.hasOwnProperty(c) || w && w.hasOwnProperty(c) || (n || (n = {}), n[c] = "");
          for (c in w) w.hasOwnProperty(c) && y[c] !== w[c] && (n || (n = {}), n[c] = w[c]);
        } else n || (a || (a = []), a.push(
          T,
          n
        )), n = w;
        else T === "dangerouslySetInnerHTML" ? (w = w ? w.__html : void 0, y = y ? y.__html : void 0, w != null && y !== w && (a = a || []).push(T, w)) : T === "children" ? typeof w != "string" && typeof w != "number" || (a = a || []).push(T, "" + w) : T !== "suppressContentEditableWarning" && T !== "suppressHydrationWarning" && (f.hasOwnProperty(T) ? (w != null && T === "onScroll" && Ze("scroll", e), a || y === w || (a = [])) : (a = a || []).push(T, w));
      }
      n && (a = a || []).push("style", n);
      var T = a;
      (t.updateQueue = T) && (t.flags |= 4);
    }
  }, Uc = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function ji(e, t) {
    if (!et) switch (e.tailMode) {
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
  function Rt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 14680064, r |= i.flags & 14680064, i.return = e, i = i.sibling;
    else for (i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function Sp(e, t, n) {
    var r = t.pendingProps;
    switch (Ns(t), t.tag) {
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
        return Rt(t), null;
      case 1:
        return zt(t.type) && oa(), Rt(t), null;
      case 3:
        return r = t.stateNode, Gr(), Xe(Ft), Xe(Pt), Hs(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (ma(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, gn !== null && (bl(gn), gn = null))), ol(e, t), Rt(t), null;
      case 5:
        zs(t);
        var i = kr(Ei.current);
        if (n = t.type, e !== null && t.stateNode != null) Hc(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(o(166));
            return Rt(t), null;
          }
          if (e = kr(Ln.current), ma(t)) {
            r = t.stateNode, n = t.type;
            var a = t.memoizedProps;
            switch (r[Mn] = t, r[wi] = a, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                Ze("cancel", r), Ze("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                Ze("load", r);
                break;
              case "video":
              case "audio":
                for (i = 0; i < bi.length; i++) Ze(bi[i], r);
                break;
              case "source":
                Ze("error", r);
                break;
              case "img":
              case "image":
              case "link":
                Ze(
                  "error",
                  r
                ), Ze("load", r);
                break;
              case "details":
                Ze("toggle", r);
                break;
              case "input":
                je(r, a), Ze("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!a.multiple }, Ze("invalid", r);
                break;
              case "textarea":
                dt(r, a), Ze("invalid", r);
            }
            ze(n, a), i = null;
            for (var c in a) if (a.hasOwnProperty(c)) {
              var y = a[c];
              c === "children" ? typeof y == "string" ? r.textContent !== y && (a.suppressHydrationWarning !== !0 && aa(r.textContent, y, e), i = ["children", y]) : typeof y == "number" && r.textContent !== "" + y && (a.suppressHydrationWarning !== !0 && aa(
                r.textContent,
                y,
                e
              ), i = ["children", "" + y]) : f.hasOwnProperty(c) && y != null && c === "onScroll" && Ze("scroll", r);
            }
            switch (n) {
              case "input":
                we(r), vt(r, a, !0);
                break;
              case "textarea":
                we(r), at(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof a.onClick == "function" && (r.onclick = sa);
            }
            r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            c = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Fe(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = c.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = c.createElement(n, { is: r.is }) : (e = c.createElement(n), n === "select" && (c = e, r.multiple ? c.multiple = !0 : r.size && (c.size = r.size))) : e = c.createElementNS(e, n), e[Mn] = t, e[wi] = r, qc(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (c = Gt(n, r), n) {
                case "dialog":
                  Ze("cancel", e), Ze("close", e), i = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Ze("load", e), i = r;
                  break;
                case "video":
                case "audio":
                  for (i = 0; i < bi.length; i++) Ze(bi[i], e);
                  i = r;
                  break;
                case "source":
                  Ze("error", e), i = r;
                  break;
                case "img":
                case "image":
                case "link":
                  Ze(
                    "error",
                    e
                  ), Ze("load", e), i = r;
                  break;
                case "details":
                  Ze("toggle", e), i = r;
                  break;
                case "input":
                  je(e, r), i = Me(e, r), Ze("invalid", e);
                  break;
                case "option":
                  i = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, i = U({}, r, { value: void 0 }), Ze("invalid", e);
                  break;
                case "textarea":
                  dt(e, r), i = Ye(e, r), Ze("invalid", e);
                  break;
                default:
                  i = r;
              }
              ze(n, i), y = i;
              for (a in y) if (y.hasOwnProperty(a)) {
                var w = y[a];
                a === "style" ? Hn(e, w) : a === "dangerouslySetInnerHTML" ? (w = w ? w.__html : void 0, w != null && $t(e, w)) : a === "children" ? typeof w == "string" ? (n !== "textarea" || w !== "") && Ct(e, w) : typeof w == "number" && Ct(e, "" + w) : a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && a !== "autoFocus" && (f.hasOwnProperty(a) ? w != null && a === "onScroll" && Ze("scroll", e) : w != null && j(e, a, w, c));
              }
              switch (n) {
                case "input":
                  we(e), vt(e, r, !1);
                  break;
                case "textarea":
                  we(e), at(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + x(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, a = r.value, a != null ? Be(e, !!r.multiple, a, !1) : r.defaultValue != null && Be(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof i.onClick == "function" && (e.onclick = sa);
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
        return Rt(t), null;
      case 6:
        if (e && t.stateNode != null) Uc(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(o(166));
          if (n = kr(Ei.current), kr(Ln.current), ma(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Mn] = t, (a = r.nodeValue !== n) && (e = Zt, e !== null)) switch (e.tag) {
              case 3:
                aa(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && aa(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            a && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Mn] = t, t.stateNode = r;
        }
        return Rt(t), null;
      case 13:
        if (Xe(rt), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (et && Xt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Qo(), Ur(), t.flags |= 98560, a = !1;
          else if (a = ma(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!a) throw Error(o(318));
              if (a = t.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(o(317));
              a[Mn] = t;
            } else Ur(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Rt(t), a = !1;
          } else gn !== null && (bl(gn), gn = null), a = !0;
          if (!a) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (rt.current & 1) !== 0 ? yt === 0 && (yt = 3) : wl())), t.updateQueue !== null && (t.flags |= 4), Rt(t), null);
      case 4:
        return Gr(), ol(e, t), e === null && ki(t.stateNode.containerInfo), Rt(t), null;
      case 10:
        return As(t.type._context), Rt(t), null;
      case 17:
        return zt(t.type) && oa(), Rt(t), null;
      case 19:
        if (Xe(rt), a = t.memoizedState, a === null) return Rt(t), null;
        if (r = (t.flags & 128) !== 0, c = a.rendering, c === null) if (r) ji(a, !1);
        else {
          if (yt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (c = ba(e), c !== null) {
              for (t.flags |= 128, ji(a, !1), r = c.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) a = n, e = r, a.flags &= 14680066, c = a.alternate, c === null ? (a.childLanes = 0, a.lanes = e, a.child = null, a.subtreeFlags = 0, a.memoizedProps = null, a.memoizedState = null, a.updateQueue = null, a.dependencies = null, a.stateNode = null) : (a.childLanes = c.childLanes, a.lanes = c.lanes, a.child = c.child, a.subtreeFlags = 0, a.deletions = null, a.memoizedProps = c.memoizedProps, a.memoizedState = c.memoizedState, a.updateQueue = c.updateQueue, a.type = c.type, e = c.dependencies, a.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Ge(rt, rt.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          a.tail !== null && We() > Xr && (t.flags |= 128, r = !0, ji(a, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = ba(c), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), ji(a, !0), a.tail === null && a.tailMode === "hidden" && !c.alternate && !et) return Rt(t), null;
          } else 2 * We() - a.renderingStartTime > Xr && n !== 1073741824 && (t.flags |= 128, r = !0, ji(a, !1), t.lanes = 4194304);
          a.isBackwards ? (c.sibling = t.child, t.child = c) : (n = a.last, n !== null ? n.sibling = c : t.child = c, a.last = c);
        }
        return a.tail !== null ? (t = a.tail, a.rendering = t, a.tail = t.sibling, a.renderingStartTime = We(), t.sibling = null, n = rt.current, Ge(rt, r ? n & 1 | 2 : n & 1), t) : (Rt(t), null);
      case 22:
      case 23:
        return _l(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (Jt & 1073741824) !== 0 && (Rt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Rt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function $p(e, t) {
    switch (Ns(t), t.tag) {
      case 1:
        return zt(t.type) && oa(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Gr(), Xe(Ft), Xe(Pt), Hs(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return zs(t), null;
      case 13:
        if (Xe(rt), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          Ur();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Xe(rt), null;
      case 4:
        return Gr(), null;
      case 10:
        return As(t.type._context), null;
      case 22:
      case 23:
        return _l(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Ma = !1, Tt = !1, Cp = typeof WeakSet == "function" ? WeakSet : Set, oe = null;
  function Yr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      lt(e, t, r);
    }
    else n.current = null;
  }
  function cl(e, t, n) {
    try {
      n();
    } catch (r) {
      lt(e, t, r);
    }
  }
  var Vc = !1;
  function Ep(e, t) {
    if (_s = Gi, e = xo(), ms(e)) {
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
          var c = 0, y = -1, w = -1, T = 0, H = 0, V = e, q = null;
          t: for (; ; ) {
            for (var ae; V !== n || i !== 0 && V.nodeType !== 3 || (y = c + i), V !== a || r !== 0 && V.nodeType !== 3 || (w = c + r), V.nodeType === 3 && (c += V.nodeValue.length), (ae = V.firstChild) !== null; )
              q = V, V = ae;
            for (; ; ) {
              if (V === e) break t;
              if (q === n && ++T === i && (y = c), q === a && ++H === r && (w = c), (ae = V.nextSibling) !== null) break;
              V = q, q = V.parentNode;
            }
            V = ae;
          }
          n = y === -1 || w === -1 ? null : { start: y, end: w };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (ws = { focusedElem: e, selectionRange: n }, Gi = !1, oe = t; oe !== null; ) if (t = oe, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, oe = e;
    else for (; oe !== null; ) {
      t = oe;
      try {
        var ce = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (ce !== null) {
              var ue = ce.memoizedProps, ut = ce.memoizedState, N = t.stateNode, C = N.getSnapshotBeforeUpdate(t.elementType === t.type ? ue : yn(t.type, ue), ut);
              N.__reactInternalSnapshotBeforeUpdate = C;
            }
            break;
          case 3:
            var P = t.stateNode.containerInfo;
            P.nodeType === 1 ? P.textContent = "" : P.nodeType === 9 && P.documentElement && P.removeChild(P.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(o(163));
        }
      } catch (W) {
        lt(t, t.return, W);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, oe = e;
        break;
      }
      oe = t.return;
    }
    return ce = Vc, Vc = !1, ce;
  }
  function Ri(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var i = r = r.next;
      do {
        if ((i.tag & e) === e) {
          var a = i.destroy;
          i.destroy = void 0, a !== void 0 && cl(t, n, a);
        }
        i = i.next;
      } while (i !== r);
    }
  }
  function La(e, t) {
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
  function dl(e) {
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
  function Wc(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Wc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Mn], delete t[wi], delete t[Cs], delete t[cp], delete t[dp])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Qc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Gc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Qc(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ul(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = sa));
    else if (r !== 4 && (e = e.child, e !== null)) for (ul(e, t, n), e = e.sibling; e !== null; ) ul(e, t, n), e = e.sibling;
  }
  function pl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (pl(e, t, n), e = e.sibling; e !== null; ) pl(e, t, n), e = e.sibling;
  }
  var Mt = null, bn = !1;
  function ir(e, t, n) {
    for (n = n.child; n !== null; ) Kc(e, t, n), n = n.sibling;
  }
  function Kc(e, t, n) {
    if (En && typeof En.onCommitFiberUnmount == "function") try {
      En.onCommitFiberUnmount(qi, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Tt || Yr(n, t);
      case 6:
        var r = Mt, i = bn;
        Mt = null, ir(e, t, n), Mt = r, bn = i, Mt !== null && (bn ? (e = Mt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Mt.removeChild(n.stateNode));
        break;
      case 18:
        Mt !== null && (bn ? (e = Mt, n = n.stateNode, e.nodeType === 8 ? $s(e.parentNode, n) : e.nodeType === 1 && $s(e, n), ui(e)) : $s(Mt, n.stateNode));
        break;
      case 4:
        r = Mt, i = bn, Mt = n.stateNode.containerInfo, bn = !0, ir(e, t, n), Mt = r, bn = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Tt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          i = r = r.next;
          do {
            var a = i, c = a.destroy;
            a = a.tag, c !== void 0 && ((a & 2) !== 0 || (a & 4) !== 0) && cl(n, t, c), i = i.next;
          } while (i !== r);
        }
        ir(e, t, n);
        break;
      case 1:
        if (!Tt && (Yr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (y) {
          lt(n, t, y);
        }
        ir(e, t, n);
        break;
      case 21:
        ir(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Tt = (r = Tt) || n.memoizedState !== null, ir(e, t, n), Tt = r) : ir(e, t, n);
        break;
      default:
        ir(e, t, n);
    }
  }
  function Yc(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Cp()), t.forEach(function(r) {
        var i = Ap.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(i, i));
      });
    }
  }
  function kn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var i = n[r];
      try {
        var a = e, c = t, y = c;
        e: for (; y !== null; ) {
          switch (y.tag) {
            case 5:
              Mt = y.stateNode, bn = !1;
              break e;
            case 3:
              Mt = y.stateNode.containerInfo, bn = !0;
              break e;
            case 4:
              Mt = y.stateNode.containerInfo, bn = !0;
              break e;
          }
          y = y.return;
        }
        if (Mt === null) throw Error(o(160));
        Kc(a, c, i), Mt = null, bn = !1;
        var w = i.alternate;
        w !== null && (w.return = null), i.return = null;
      } catch (T) {
        lt(i, t, T);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Zc(t, e), t = t.sibling;
  }
  function Zc(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (kn(t, e), Pn(e), r & 4) {
          try {
            Ri(3, e, e.return), La(3, e);
          } catch (ue) {
            lt(e, e.return, ue);
          }
          try {
            Ri(5, e, e.return);
          } catch (ue) {
            lt(e, e.return, ue);
          }
        }
        break;
      case 1:
        kn(t, e), Pn(e), r & 512 && n !== null && Yr(n, n.return);
        break;
      case 5:
        if (kn(t, e), Pn(e), r & 512 && n !== null && Yr(n, n.return), e.flags & 32) {
          var i = e.stateNode;
          try {
            Ct(i, "");
          } catch (ue) {
            lt(e, e.return, ue);
          }
        }
        if (r & 4 && (i = e.stateNode, i != null)) {
          var a = e.memoizedProps, c = n !== null ? n.memoizedProps : a, y = e.type, w = e.updateQueue;
          if (e.updateQueue = null, w !== null) try {
            y === "input" && a.type === "radio" && a.name != null && Re(i, a), Gt(y, c);
            var T = Gt(y, a);
            for (c = 0; c < w.length; c += 2) {
              var H = w[c], V = w[c + 1];
              H === "style" ? Hn(i, V) : H === "dangerouslySetInnerHTML" ? $t(i, V) : H === "children" ? Ct(i, V) : j(i, H, V, T);
            }
            switch (y) {
              case "input":
                ct(i, a);
                break;
              case "textarea":
                Ae(i, a);
                break;
              case "select":
                var q = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!a.multiple;
                var ae = a.value;
                ae != null ? Be(i, !!a.multiple, ae, !1) : q !== !!a.multiple && (a.defaultValue != null ? Be(
                  i,
                  !!a.multiple,
                  a.defaultValue,
                  !0
                ) : Be(i, !!a.multiple, a.multiple ? [] : "", !1));
            }
            i[wi] = a;
          } catch (ue) {
            lt(e, e.return, ue);
          }
        }
        break;
      case 6:
        if (kn(t, e), Pn(e), r & 4) {
          if (e.stateNode === null) throw Error(o(162));
          i = e.stateNode, a = e.memoizedProps;
          try {
            i.nodeValue = a;
          } catch (ue) {
            lt(e, e.return, ue);
          }
        }
        break;
      case 3:
        if (kn(t, e), Pn(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          ui(t.containerInfo);
        } catch (ue) {
          lt(e, e.return, ue);
        }
        break;
      case 4:
        kn(t, e), Pn(e);
        break;
      case 13:
        kn(t, e), Pn(e), i = e.child, i.flags & 8192 && (a = i.memoizedState !== null, i.stateNode.isHidden = a, !a || i.alternate !== null && i.alternate.memoizedState !== null || (vl = We())), r & 4 && Yc(e);
        break;
      case 22:
        if (H = n !== null && n.memoizedState !== null, e.mode & 1 ? (Tt = (T = Tt) || H, kn(t, e), Tt = T) : kn(t, e), Pn(e), r & 8192) {
          if (T = e.memoizedState !== null, (e.stateNode.isHidden = T) && !H && (e.mode & 1) !== 0) for (oe = e, H = e.child; H !== null; ) {
            for (V = oe = H; oe !== null; ) {
              switch (q = oe, ae = q.child, q.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Ri(4, q, q.return);
                  break;
                case 1:
                  Yr(q, q.return);
                  var ce = q.stateNode;
                  if (typeof ce.componentWillUnmount == "function") {
                    r = q, n = q.return;
                    try {
                      t = r, ce.props = t.memoizedProps, ce.state = t.memoizedState, ce.componentWillUnmount();
                    } catch (ue) {
                      lt(r, n, ue);
                    }
                  }
                  break;
                case 5:
                  Yr(q, q.return);
                  break;
                case 22:
                  if (q.memoizedState !== null) {
                    ed(V);
                    continue;
                  }
              }
              ae !== null ? (ae.return = q, oe = ae) : ed(V);
            }
            H = H.sibling;
          }
          e: for (H = null, V = e; ; ) {
            if (V.tag === 5) {
              if (H === null) {
                H = V;
                try {
                  i = V.stateNode, T ? (a = i.style, typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none") : (y = V.stateNode, w = V.memoizedProps.style, c = w != null && w.hasOwnProperty("display") ? w.display : null, y.style.display = wn("display", c));
                } catch (ue) {
                  lt(e, e.return, ue);
                }
              }
            } else if (V.tag === 6) {
              if (H === null) try {
                V.stateNode.nodeValue = T ? "" : V.memoizedProps;
              } catch (ue) {
                lt(e, e.return, ue);
              }
            } else if ((V.tag !== 22 && V.tag !== 23 || V.memoizedState === null || V === e) && V.child !== null) {
              V.child.return = V, V = V.child;
              continue;
            }
            if (V === e) break e;
            for (; V.sibling === null; ) {
              if (V.return === null || V.return === e) break e;
              H === V && (H = null), V = V.return;
            }
            H === V && (H = null), V.sibling.return = V.return, V = V.sibling;
          }
        }
        break;
      case 19:
        kn(t, e), Pn(e), r & 4 && Yc(e);
        break;
      case 21:
        break;
      default:
        kn(
          t,
          e
        ), Pn(e);
    }
  }
  function Pn(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Qc(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(o(160));
        }
        switch (r.tag) {
          case 5:
            var i = r.stateNode;
            r.flags & 32 && (Ct(i, ""), r.flags &= -33);
            var a = Gc(e);
            pl(e, a, i);
            break;
          case 3:
          case 4:
            var c = r.stateNode.containerInfo, y = Gc(e);
            ul(e, y, c);
            break;
          default:
            throw Error(o(161));
        }
      } catch (w) {
        lt(e, e.return, w);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Mp(e, t, n) {
    oe = e, Xc(e);
  }
  function Xc(e, t, n) {
    for (var r = (e.mode & 1) !== 0; oe !== null; ) {
      var i = oe, a = i.child;
      if (i.tag === 22 && r) {
        var c = i.memoizedState !== null || Ma;
        if (!c) {
          var y = i.alternate, w = y !== null && y.memoizedState !== null || Tt;
          y = Ma;
          var T = Tt;
          if (Ma = c, (Tt = w) && !T) for (oe = i; oe !== null; ) c = oe, w = c.child, c.tag === 22 && c.memoizedState !== null ? td(i) : w !== null ? (w.return = c, oe = w) : td(i);
          for (; a !== null; ) oe = a, Xc(a), a = a.sibling;
          oe = i, Ma = y, Tt = T;
        }
        Jc(e);
      } else (i.subtreeFlags & 8772) !== 0 && a !== null ? (a.return = i, oe = a) : Jc(e);
    }
  }
  function Jc(e) {
    for (; oe !== null; ) {
      var t = oe;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Tt || La(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Tt) if (n === null) r.componentDidMount();
              else {
                var i = t.elementType === t.type ? n.memoizedProps : yn(t.type, n.memoizedProps);
                r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var a = t.updateQueue;
              a !== null && ec(t, a, r);
              break;
            case 3:
              var c = t.updateQueue;
              if (c !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                ec(t, c, n);
              }
              break;
            case 5:
              var y = t.stateNode;
              if (n === null && t.flags & 4) {
                n = y;
                var w = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    w.autoFocus && n.focus();
                    break;
                  case "img":
                    w.src && (n.src = w.src);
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
                var T = t.alternate;
                if (T !== null) {
                  var H = T.memoizedState;
                  if (H !== null) {
                    var V = H.dehydrated;
                    V !== null && ui(V);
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
              throw Error(o(163));
          }
          Tt || t.flags & 512 && dl(t);
        } catch (q) {
          lt(t, t.return, q);
        }
      }
      if (t === e) {
        oe = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, oe = n;
        break;
      }
      oe = t.return;
    }
  }
  function ed(e) {
    for (; oe !== null; ) {
      var t = oe;
      if (t === e) {
        oe = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, oe = n;
        break;
      }
      oe = t.return;
    }
  }
  function td(e) {
    for (; oe !== null; ) {
      var t = oe;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              La(4, t);
            } catch (w) {
              lt(t, n, w);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var i = t.return;
              try {
                r.componentDidMount();
              } catch (w) {
                lt(t, i, w);
              }
            }
            var a = t.return;
            try {
              dl(t);
            } catch (w) {
              lt(t, a, w);
            }
            break;
          case 5:
            var c = t.return;
            try {
              dl(t);
            } catch (w) {
              lt(t, c, w);
            }
        }
      } catch (w) {
        lt(t, t.return, w);
      }
      if (t === e) {
        oe = null;
        break;
      }
      var y = t.sibling;
      if (y !== null) {
        y.return = t.return, oe = y;
        break;
      }
      oe = t.return;
    }
  }
  var Lp = Math.ceil, Na = ne.ReactCurrentDispatcher, ml = ne.ReactCurrentOwner, cn = ne.ReactCurrentBatchConfig, Te = 0, _t = null, mt = null, Lt = 0, Jt = 0, Zr = Jn(0), yt = 0, Ti = null, wr = 0, Pa = 0, fl = 0, Ii = null, Ht = null, vl = 0, Xr = 1 / 0, zn = null, ja = !1, hl = null, ar = null, Ra = !1, sr = null, Ta = 0, Ai = 0, gl = null, Ia = -1, Aa = 0;
  function Dt() {
    return (Te & 6) !== 0 ? We() : Ia !== -1 ? Ia : Ia = We();
  }
  function lr(e) {
    return (e.mode & 1) === 0 ? 1 : (Te & 2) !== 0 && Lt !== 0 ? Lt & -Lt : pp.transition !== null ? (Aa === 0 && (Aa = Ql()), Aa) : (e = qe, e !== 0 || (e = window.event, e = e === void 0 ? 16 : no(e.type)), e);
  }
  function _n(e, t, n, r) {
    if (50 < Ai) throw Ai = 0, gl = null, Error(o(185));
    si(e, n, r), ((Te & 2) === 0 || e !== _t) && (e === _t && ((Te & 2) === 0 && (Pa |= n), yt === 4 && or(e, Lt)), Ut(e, r), n === 1 && Te === 0 && (t.mode & 1) === 0 && (Xr = We() + 500, da && tr()));
  }
  function Ut(e, t) {
    var n = e.callbackNode;
    pu(e, t);
    var r = Vi(e, e === _t ? Lt : 0);
    if (r === 0) n !== null && fr(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && fr(n), t === 1) e.tag === 0 ? up(rd.bind(null, e)) : qo(rd.bind(null, e)), lp(function() {
        (Te & 6) === 0 && tr();
      }), n = null;
      else {
        switch (Gl(r)) {
          case 1:
            n = Pr;
            break;
          case 4:
            n = Vl;
            break;
          case 16:
            n = zi;
            break;
          case 536870912:
            n = Wl;
            break;
          default:
            n = zi;
        }
        n = ud(n, nd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function nd(e, t) {
    if (Ia = -1, Aa = 0, (Te & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (Jr() && e.callbackNode !== n) return null;
    var r = Vi(e, e === _t ? Lt : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Da(e, r);
    else {
      t = r;
      var i = Te;
      Te |= 2;
      var a = ad();
      (_t !== e || Lt !== t) && (zn = null, Xr = We() + 500, Sr(e, t));
      do
        try {
          jp();
          break;
        } catch (y) {
          id(e, y);
        }
      while (!0);
      Is(), Na.current = a, Te = i, mt !== null ? t = 0 : (_t = null, Lt = 0, t = yt);
    }
    if (t !== 0) {
      if (t === 2 && (i = Za(e), i !== 0 && (r = i, t = yl(e, i))), t === 1) throw n = Ti, Sr(e, 0), or(e, r), Ut(e, We()), n;
      if (t === 6) or(e, r);
      else {
        if (i = e.current.alternate, (r & 30) === 0 && !Np(i) && (t = Da(e, r), t === 2 && (a = Za(e), a !== 0 && (r = a, t = yl(e, a))), t === 1)) throw n = Ti, Sr(e, 0), or(e, r), Ut(e, We()), n;
        switch (e.finishedWork = i, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            $r(e, Ht, zn);
            break;
          case 3:
            if (or(e, r), (r & 130023424) === r && (t = vl + 500 - We(), 10 < t)) {
              if (Vi(e, 0) !== 0) break;
              if (i = e.suspendedLanes, (i & r) !== r) {
                Dt(), e.pingedLanes |= e.suspendedLanes & i;
                break;
              }
              e.timeoutHandle = Ss($r.bind(null, e, Ht, zn), t);
              break;
            }
            $r(e, Ht, zn);
            break;
          case 4:
            if (or(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, i = -1; 0 < r; ) {
              var c = 31 - vn(r);
              a = 1 << c, c = t[c], c > i && (i = c), r &= ~a;
            }
            if (r = i, r = We() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Lp(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Ss($r.bind(null, e, Ht, zn), r);
              break;
            }
            $r(e, Ht, zn);
            break;
          case 5:
            $r(e, Ht, zn);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return Ut(e, We()), e.callbackNode === n ? nd.bind(null, e) : null;
  }
  function yl(e, t) {
    var n = Ii;
    return e.current.memoizedState.isDehydrated && (Sr(e, t).flags |= 256), e = Da(e, t), e !== 2 && (t = Ht, Ht = n, t !== null && bl(t)), e;
  }
  function bl(e) {
    Ht === null ? Ht = e : Ht.push.apply(Ht, e);
  }
  function Np(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var i = n[r], a = i.getSnapshot;
          i = i.value;
          try {
            if (!hn(a(), i)) return !1;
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
  function or(e, t) {
    for (t &= ~fl, t &= ~Pa, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - vn(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function rd(e) {
    if ((Te & 6) !== 0) throw Error(o(327));
    Jr();
    var t = Vi(e, 0);
    if ((t & 1) === 0) return Ut(e, We()), null;
    var n = Da(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Za(e);
      r !== 0 && (t = r, n = yl(e, r));
    }
    if (n === 1) throw n = Ti, Sr(e, 0), or(e, t), Ut(e, We()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, $r(e, Ht, zn), Ut(e, We()), null;
  }
  function kl(e, t) {
    var n = Te;
    Te |= 1;
    try {
      return e(t);
    } finally {
      Te = n, Te === 0 && (Xr = We() + 500, da && tr());
    }
  }
  function xr(e) {
    sr !== null && sr.tag === 0 && (Te & 6) === 0 && Jr();
    var t = Te;
    Te |= 1;
    var n = cn.transition, r = qe;
    try {
      if (cn.transition = null, qe = 1, e) return e();
    } finally {
      qe = r, cn.transition = n, Te = t, (Te & 6) === 0 && tr();
    }
  }
  function _l() {
    Jt = Zr.current, Xe(Zr);
  }
  function Sr(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, sp(n)), mt !== null) for (n = mt.return; n !== null; ) {
      var r = n;
      switch (Ns(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && oa();
          break;
        case 3:
          Gr(), Xe(Ft), Xe(Pt), Hs();
          break;
        case 5:
          zs(r);
          break;
        case 4:
          Gr();
          break;
        case 13:
          Xe(rt);
          break;
        case 19:
          Xe(rt);
          break;
        case 10:
          As(r.type._context);
          break;
        case 22:
        case 23:
          _l();
      }
      n = n.return;
    }
    if (_t = e, mt = e = cr(e.current, null), Lt = Jt = t, yt = 0, Ti = null, fl = Pa = wr = 0, Ht = Ii = null, br !== null) {
      for (t = 0; t < br.length; t++) if (n = br[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var i = r.next, a = n.pending;
        if (a !== null) {
          var c = a.next;
          a.next = i, r.next = c;
        }
        n.pending = r;
      }
      br = null;
    }
    return e;
  }
  function id(e, t) {
    do {
      var n = mt;
      try {
        if (Is(), ka.current = Sa, _a) {
          for (var r = it.memoizedState; r !== null; ) {
            var i = r.queue;
            i !== null && (i.pending = null), r = r.next;
          }
          _a = !1;
        }
        if (_r = 0, kt = gt = it = null, Mi = !1, Li = 0, ml.current = null, n === null || n.return === null) {
          yt = 1, Ti = t, mt = null;
          break;
        }
        e: {
          var a = e, c = n.return, y = n, w = t;
          if (t = Lt, y.flags |= 32768, w !== null && typeof w == "object" && typeof w.then == "function") {
            var T = w, H = y, V = H.tag;
            if ((H.mode & 1) === 0 && (V === 0 || V === 11 || V === 15)) {
              var q = H.alternate;
              q ? (H.updateQueue = q.updateQueue, H.memoizedState = q.memoizedState, H.lanes = q.lanes) : (H.updateQueue = null, H.memoizedState = null);
            }
            var ae = Lc(c);
            if (ae !== null) {
              ae.flags &= -257, Nc(ae, c, y, a, t), ae.mode & 1 && Mc(a, T, t), t = ae, w = T;
              var ce = t.updateQueue;
              if (ce === null) {
                var ue = /* @__PURE__ */ new Set();
                ue.add(w), t.updateQueue = ue;
              } else ce.add(w);
              break e;
            } else {
              if ((t & 1) === 0) {
                Mc(a, T, t), wl();
                break e;
              }
              w = Error(o(426));
            }
          } else if (et && y.mode & 1) {
            var ut = Lc(c);
            if (ut !== null) {
              (ut.flags & 65536) === 0 && (ut.flags |= 256), Nc(ut, c, y, a, t), Rs(Kr(w, y));
              break e;
            }
          }
          a = w = Kr(w, y), yt !== 4 && (yt = 2), Ii === null ? Ii = [a] : Ii.push(a), a = c;
          do {
            switch (a.tag) {
              case 3:
                a.flags |= 65536, t &= -t, a.lanes |= t;
                var N = Cc(a, w, t);
                Jo(a, N);
                break e;
              case 1:
                y = w;
                var C = a.type, P = a.stateNode;
                if ((a.flags & 128) === 0 && (typeof C.getDerivedStateFromError == "function" || P !== null && typeof P.componentDidCatch == "function" && (ar === null || !ar.has(P)))) {
                  a.flags |= 65536, t &= -t, a.lanes |= t;
                  var W = Ec(a, y, t);
                  Jo(a, W);
                  break e;
                }
            }
            a = a.return;
          } while (a !== null);
        }
        ld(n);
      } catch (pe) {
        t = pe, mt === n && n !== null && (mt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function ad() {
    var e = Na.current;
    return Na.current = Sa, e === null ? Sa : e;
  }
  function wl() {
    (yt === 0 || yt === 3 || yt === 2) && (yt = 4), _t === null || (wr & 268435455) === 0 && (Pa & 268435455) === 0 || or(_t, Lt);
  }
  function Da(e, t) {
    var n = Te;
    Te |= 2;
    var r = ad();
    (_t !== e || Lt !== t) && (zn = null, Sr(e, t));
    do
      try {
        Pp();
        break;
      } catch (i) {
        id(e, i);
      }
    while (!0);
    if (Is(), Te = n, Na.current = r, mt !== null) throw Error(o(261));
    return _t = null, Lt = 0, yt;
  }
  function Pp() {
    for (; mt !== null; ) sd(mt);
  }
  function jp() {
    for (; mt !== null && !ri(); ) sd(mt);
  }
  function sd(e) {
    var t = dd(e.alternate, e, Jt);
    e.memoizedProps = e.pendingProps, t === null ? ld(e) : mt = t, ml.current = null;
  }
  function ld(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Sp(n, t, Jt), n !== null) {
          mt = n;
          return;
        }
      } else {
        if (n = $p(n, t), n !== null) {
          n.flags &= 32767, mt = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          yt = 6, mt = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        mt = t;
        return;
      }
      mt = t = e;
    } while (t !== null);
    yt === 0 && (yt = 5);
  }
  function $r(e, t, n) {
    var r = qe, i = cn.transition;
    try {
      cn.transition = null, qe = 1, Rp(e, t, n, r);
    } finally {
      cn.transition = i, qe = r;
    }
    return null;
  }
  function Rp(e, t, n, r) {
    do
      Jr();
    while (sr !== null);
    if ((Te & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var i = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var a = n.lanes | n.childLanes;
    if (mu(e, a), e === _t && (mt = _t = null, Lt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Ra || (Ra = !0, ud(zi, function() {
      return Jr(), null;
    })), a = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || a) {
      a = cn.transition, cn.transition = null;
      var c = qe;
      qe = 1;
      var y = Te;
      Te |= 4, ml.current = null, Ep(e, n), Zc(n, e), Ju(ws), Gi = !!_s, ws = _s = null, e.current = n, Mp(n), Bt(), Te = y, qe = c, cn.transition = a;
    } else e.current = n;
    if (Ra && (Ra = !1, sr = e, Ta = i), a = e.pendingLanes, a === 0 && (ar = null), lu(n.stateNode), Ut(e, We()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, { componentStack: i.stack, digest: i.digest });
    if (ja) throw ja = !1, e = hl, hl = null, e;
    return (Ta & 1) !== 0 && e.tag !== 0 && Jr(), a = e.pendingLanes, (a & 1) !== 0 ? e === gl ? Ai++ : (Ai = 0, gl = e) : Ai = 0, tr(), null;
  }
  function Jr() {
    if (sr !== null) {
      var e = Gl(Ta), t = cn.transition, n = qe;
      try {
        if (cn.transition = null, qe = 16 > e ? 16 : e, sr === null) var r = !1;
        else {
          if (e = sr, sr = null, Ta = 0, (Te & 6) !== 0) throw Error(o(331));
          var i = Te;
          for (Te |= 4, oe = e.current; oe !== null; ) {
            var a = oe, c = a.child;
            if ((oe.flags & 16) !== 0) {
              var y = a.deletions;
              if (y !== null) {
                for (var w = 0; w < y.length; w++) {
                  var T = y[w];
                  for (oe = T; oe !== null; ) {
                    var H = oe;
                    switch (H.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Ri(8, H, a);
                    }
                    var V = H.child;
                    if (V !== null) V.return = H, oe = V;
                    else for (; oe !== null; ) {
                      H = oe;
                      var q = H.sibling, ae = H.return;
                      if (Wc(H), H === T) {
                        oe = null;
                        break;
                      }
                      if (q !== null) {
                        q.return = ae, oe = q;
                        break;
                      }
                      oe = ae;
                    }
                  }
                }
                var ce = a.alternate;
                if (ce !== null) {
                  var ue = ce.child;
                  if (ue !== null) {
                    ce.child = null;
                    do {
                      var ut = ue.sibling;
                      ue.sibling = null, ue = ut;
                    } while (ue !== null);
                  }
                }
                oe = a;
              }
            }
            if ((a.subtreeFlags & 2064) !== 0 && c !== null) c.return = a, oe = c;
            else e: for (; oe !== null; ) {
              if (a = oe, (a.flags & 2048) !== 0) switch (a.tag) {
                case 0:
                case 11:
                case 15:
                  Ri(9, a, a.return);
              }
              var N = a.sibling;
              if (N !== null) {
                N.return = a.return, oe = N;
                break e;
              }
              oe = a.return;
            }
          }
          var C = e.current;
          for (oe = C; oe !== null; ) {
            c = oe;
            var P = c.child;
            if ((c.subtreeFlags & 2064) !== 0 && P !== null) P.return = c, oe = P;
            else e: for (c = C; oe !== null; ) {
              if (y = oe, (y.flags & 2048) !== 0) try {
                switch (y.tag) {
                  case 0:
                  case 11:
                  case 15:
                    La(9, y);
                }
              } catch (pe) {
                lt(y, y.return, pe);
              }
              if (y === c) {
                oe = null;
                break e;
              }
              var W = y.sibling;
              if (W !== null) {
                W.return = y.return, oe = W;
                break e;
              }
              oe = y.return;
            }
          }
          if (Te = i, tr(), En && typeof En.onPostCommitFiberRoot == "function") try {
            En.onPostCommitFiberRoot(qi, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        qe = n, cn.transition = t;
      }
    }
    return !1;
  }
  function od(e, t, n) {
    t = Kr(n, t), t = Cc(e, t, 1), e = rr(e, t, 1), t = Dt(), e !== null && (si(e, 1, t), Ut(e, t));
  }
  function lt(e, t, n) {
    if (e.tag === 3) od(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        od(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (ar === null || !ar.has(r))) {
          e = Kr(n, e), e = Ec(t, e, 1), t = rr(t, e, 1), e = Dt(), t !== null && (si(t, 1, e), Ut(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Tp(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Dt(), e.pingedLanes |= e.suspendedLanes & n, _t === e && (Lt & n) === n && (yt === 4 || yt === 3 && (Lt & 130023424) === Lt && 500 > We() - vl ? Sr(e, 0) : fl |= n), Ut(e, t);
  }
  function cd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Ui, Ui <<= 1, (Ui & 130023424) === 0 && (Ui = 4194304)));
    var n = Dt();
    e = On(e, t), e !== null && (si(e, t, n), Ut(e, n));
  }
  function Ip(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), cd(e, n);
  }
  function Ap(e, t) {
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
        throw Error(o(314));
    }
    r !== null && r.delete(t), cd(e, n);
  }
  var dd;
  dd = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Ft.current) qt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return qt = !1, xp(e, t, n);
      qt = (e.flags & 131072) !== 0;
    }
    else qt = !1, et && (t.flags & 1048576) !== 0 && Ho(t, pa, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Ea(e, t), e = t.pendingProps;
        var i = zr(t, Pt.current);
        Qr(t, n), i = Ws(null, t, r, e, i, n);
        var a = Qs();
        return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, zt(r) ? (a = !0, ca(t)) : a = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, Bs(t), i.updater = $a, t.stateNode = i, i._reactInternals = t, Js(t, r, e, n), t = rl(null, t, r, !0, a, n)) : (t.tag = 0, et && a && Ls(t), At(null, t, i, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Ea(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = Op(r), e = yn(r, e), i) {
            case 0:
              t = nl(null, t, r, e, n);
              break e;
            case 1:
              t = Ac(null, t, r, e, n);
              break e;
            case 11:
              t = Pc(null, t, r, e, n);
              break e;
            case 14:
              t = jc(null, t, r, yn(r.type, e), n);
              break e;
          }
          throw Error(o(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : yn(r, i), nl(e, t, r, i, n);
      case 1:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : yn(r, i), Ac(e, t, r, i, n);
      case 3:
        e: {
          if (Dc(t), e === null) throw Error(o(387));
          r = t.pendingProps, a = t.memoizedState, i = a.element, Xo(e, t), ya(t, r, null, n);
          var c = t.memoizedState;
          if (r = c.element, a.isDehydrated) if (a = { element: r, isDehydrated: !1, cache: c.cache, pendingSuspenseBoundaries: c.pendingSuspenseBoundaries, transitions: c.transitions }, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
            i = Kr(Error(o(423)), t), t = Oc(e, t, r, n, i);
            break e;
          } else if (r !== i) {
            i = Kr(Error(o(424)), t), t = Oc(e, t, r, n, i);
            break e;
          } else for (Xt = Xn(t.stateNode.containerInfo.firstChild), Zt = t, et = !0, gn = null, n = Yo(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Ur(), r === i) {
              t = Fn(e, t, n);
              break e;
            }
            At(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return tc(t), e === null && js(t), r = t.type, i = t.pendingProps, a = e !== null ? e.memoizedProps : null, c = i.children, xs(r, i) ? c = null : a !== null && xs(r, a) && (t.flags |= 32), Ic(e, t), At(e, t, c, n), t.child;
      case 6:
        return e === null && js(t), null;
      case 13:
        return Bc(e, t, n);
      case 4:
        return Fs(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Vr(t, null, r, n) : At(e, t, r, n), t.child;
      case 11:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : yn(r, i), Pc(e, t, r, i, n);
      case 7:
        return At(e, t, t.pendingProps, n), t.child;
      case 8:
        return At(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return At(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, i = t.pendingProps, a = t.memoizedProps, c = i.value, Ge(va, r._currentValue), r._currentValue = c, a !== null) if (hn(a.value, c)) {
            if (a.children === i.children && !Ft.current) {
              t = Fn(e, t, n);
              break e;
            }
          } else for (a = t.child, a !== null && (a.return = t); a !== null; ) {
            var y = a.dependencies;
            if (y !== null) {
              c = a.child;
              for (var w = y.firstContext; w !== null; ) {
                if (w.context === r) {
                  if (a.tag === 1) {
                    w = Bn(-1, n & -n), w.tag = 2;
                    var T = a.updateQueue;
                    if (T !== null) {
                      T = T.shared;
                      var H = T.pending;
                      H === null ? w.next = w : (w.next = H.next, H.next = w), T.pending = w;
                    }
                  }
                  a.lanes |= n, w = a.alternate, w !== null && (w.lanes |= n), Ds(
                    a.return,
                    n,
                    t
                  ), y.lanes |= n;
                  break;
                }
                w = w.next;
              }
            } else if (a.tag === 10) c = a.type === t.type ? null : a.child;
            else if (a.tag === 18) {
              if (c = a.return, c === null) throw Error(o(341));
              c.lanes |= n, y = c.alternate, y !== null && (y.lanes |= n), Ds(c, n, t), c = a.sibling;
            } else c = a.child;
            if (c !== null) c.return = a;
            else for (c = a; c !== null; ) {
              if (c === t) {
                c = null;
                break;
              }
              if (a = c.sibling, a !== null) {
                a.return = c.return, c = a;
                break;
              }
              c = c.return;
            }
            a = c;
          }
          At(e, t, i.children, n), t = t.child;
        }
        return t;
      case 9:
        return i = t.type, r = t.pendingProps.children, Qr(t, n), i = ln(i), r = r(i), t.flags |= 1, At(e, t, r, n), t.child;
      case 14:
        return r = t.type, i = yn(r, t.pendingProps), i = yn(r.type, i), jc(e, t, r, i, n);
      case 15:
        return Rc(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : yn(r, i), Ea(e, t), t.tag = 1, zt(r) ? (e = !0, ca(t)) : e = !1, Qr(t, n), Sc(t, r, i), Js(t, r, i, n), rl(null, t, r, !0, e, n);
      case 19:
        return zc(e, t, n);
      case 22:
        return Tc(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function ud(e, t) {
    return Nr(e, t);
  }
  function Dp(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function dn(e, t, n, r) {
    return new Dp(e, t, n, r);
  }
  function xl(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Op(e) {
    if (typeof e == "function") return xl(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === nt) return 11;
      if (e === fe) return 14;
    }
    return 2;
  }
  function cr(e, t) {
    var n = e.alternate;
    return n === null ? (n = dn(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Oa(e, t, n, r, i, a) {
    var c = 2;
    if (r = e, typeof e == "function") xl(e) && (c = 1);
    else if (typeof e == "string") c = 5;
    else e: switch (e) {
      case A:
        return Cr(n.children, i, a, t);
      case le:
        c = 8, i |= 8;
        break;
      case Ie:
        return e = dn(12, n, t, i | 2), e.elementType = Ie, e.lanes = a, e;
      case ye:
        return e = dn(13, n, t, i), e.elementType = ye, e.lanes = a, e;
      case ve:
        return e = dn(19, n, t, i), e.elementType = ve, e.lanes = a, e;
      case Ee:
        return Ba(n, i, a, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case Ke:
            c = 10;
            break e;
          case tt:
            c = 9;
            break e;
          case nt:
            c = 11;
            break e;
          case fe:
            c = 14;
            break e;
          case Pe:
            c = 16, r = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = dn(c, n, t, i), t.elementType = e, t.type = r, t.lanes = a, t;
  }
  function Cr(e, t, n, r) {
    return e = dn(7, e, r, t), e.lanes = n, e;
  }
  function Ba(e, t, n, r) {
    return e = dn(22, e, r, t), e.elementType = Ee, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Sl(e, t, n) {
    return e = dn(6, e, null, t), e.lanes = n, e;
  }
  function $l(e, t, n) {
    return t = dn(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Bp(e, t, n, r, i) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Xa(0), this.expirationTimes = Xa(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Xa(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
  }
  function Cl(e, t, n, r, i, a, c, y, w) {
    return e = new Bp(e, t, n, y, w), t === 1 ? (t = 1, a === !0 && (t |= 8)) : t = 0, a = dn(3, null, null, t), e.current = a, a.stateNode = e, a.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Bs(a), e;
  }
  function Fp(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: $, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function pd(e) {
    if (!e) return er;
    e = e._reactInternals;
    e: {
      if (Cn(e) !== e || e.tag !== 1) throw Error(o(170));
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
      throw Error(o(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (zt(n)) return Fo(e, n, t);
    }
    return t;
  }
  function md(e, t, n, r, i, a, c, y, w) {
    return e = Cl(n, r, !0, e, i, a, c, y, w), e.context = pd(null), n = e.current, r = Dt(), i = lr(n), a = Bn(r, i), a.callback = t ?? null, rr(n, a, i), e.current.lanes = i, si(e, i, r), Ut(e, r), e;
  }
  function Fa(e, t, n, r) {
    var i = t.current, a = Dt(), c = lr(i);
    return n = pd(n), t.context === null ? t.context = n : t.pendingContext = n, t = Bn(a, c), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = rr(i, t, c), e !== null && (_n(e, i, c, a), ga(e, i, c)), c;
  }
  function za(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function fd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function El(e, t) {
    fd(e, t), (e = e.alternate) && fd(e, t);
  }
  function zp() {
    return null;
  }
  var vd = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Ml(e) {
    this._internalRoot = e;
  }
  qa.prototype.render = Ml.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    Fa(e, t, null, null);
  }, qa.prototype.unmount = Ml.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      xr(function() {
        Fa(null, e, null, null);
      }), t[Tn] = null;
    }
  };
  function qa(e) {
    this._internalRoot = e;
  }
  qa.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Zl();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Kn.length && t !== 0 && t < Kn[n].priority; n++) ;
      Kn.splice(n, 0, e), n === 0 && eo(e);
    }
  };
  function Ll(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Ha(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function hd() {
  }
  function qp(e, t, n, r, i) {
    if (i) {
      if (typeof r == "function") {
        var a = r;
        r = function() {
          var T = za(c);
          a.call(T);
        };
      }
      var c = md(t, r, e, 0, null, !1, !1, "", hd);
      return e._reactRootContainer = c, e[Tn] = c.current, ki(e.nodeType === 8 ? e.parentNode : e), xr(), c;
    }
    for (; i = e.lastChild; ) e.removeChild(i);
    if (typeof r == "function") {
      var y = r;
      r = function() {
        var T = za(w);
        y.call(T);
      };
    }
    var w = Cl(e, 0, !1, null, null, !1, !1, "", hd);
    return e._reactRootContainer = w, e[Tn] = w.current, ki(e.nodeType === 8 ? e.parentNode : e), xr(function() {
      Fa(t, w, n, r);
    }), w;
  }
  function Ua(e, t, n, r, i) {
    var a = n._reactRootContainer;
    if (a) {
      var c = a;
      if (typeof i == "function") {
        var y = i;
        i = function() {
          var w = za(c);
          y.call(w);
        };
      }
      Fa(t, c, e, i);
    } else c = qp(n, t, e, i, r);
    return za(c);
  }
  Kl = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = ai(t.pendingLanes);
          n !== 0 && (Ja(t, n | 1), Ut(t, We()), (Te & 6) === 0 && (Xr = We() + 500, tr()));
        }
        break;
      case 13:
        xr(function() {
          var r = On(e, 1);
          if (r !== null) {
            var i = Dt();
            _n(r, e, 1, i);
          }
        }), El(e, 1);
    }
  }, es = function(e) {
    if (e.tag === 13) {
      var t = On(e, 134217728);
      if (t !== null) {
        var n = Dt();
        _n(t, e, 134217728, n);
      }
      El(e, 134217728);
    }
  }, Yl = function(e) {
    if (e.tag === 13) {
      var t = lr(e), n = On(e, t);
      if (n !== null) {
        var r = Dt();
        _n(n, e, t, r);
      }
      El(e, t);
    }
  }, Zl = function() {
    return qe;
  }, Xl = function(e, t) {
    var n = qe;
    try {
      return qe = e, t();
    } finally {
      qe = n;
    }
  }, G = function(e, t, n) {
    switch (t) {
      case "input":
        if (ct(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var i = la(r);
              if (!i) throw Error(o(90));
              Y(r), ct(r, i);
            }
          }
        }
        break;
      case "textarea":
        Ae(e, n);
        break;
      case "select":
        t = n.value, t != null && Be(e, !!n.multiple, t, !1);
    }
  }, Sn = kl, mn = xr;
  var Hp = { usingClientEntryPoint: !1, Events: [xi, Br, la, st, Kt, kl] }, Di = { findFiberByHostInstance: vr, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Up = { bundleType: Di.bundleType, version: Di.version, rendererPackageName: Di.rendererPackageName, rendererConfig: Di.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ne.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Lr(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Di.findFiberByHostInstance || zp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Va = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Va.isDisabled && Va.supportsFiber) try {
      qi = Va.inject(Up), En = Va;
    } catch {
    }
  }
  return Vt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Hp, Vt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Ll(t)) throw Error(o(200));
    return Fp(e, t, null, n);
  }, Vt.createRoot = function(e, t) {
    if (!Ll(e)) throw Error(o(299));
    var n = !1, r = "", i = vd;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Cl(e, 1, !1, null, null, n, !1, r, i), e[Tn] = t.current, ki(e.nodeType === 8 ? e.parentNode : e), new Ml(t);
  }, Vt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = Lr(t), e = e === null ? null : e.stateNode, e;
  }, Vt.flushSync = function(e) {
    return xr(e);
  }, Vt.hydrate = function(e, t, n) {
    if (!Ha(t)) throw Error(o(200));
    return Ua(null, e, t, !0, n);
  }, Vt.hydrateRoot = function(e, t, n) {
    if (!Ll(e)) throw Error(o(405));
    var r = n != null && n.hydratedSources || null, i = !1, a = "", c = vd;
    if (n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (a = n.identifierPrefix), n.onRecoverableError !== void 0 && (c = n.onRecoverableError)), t = md(t, null, e, 1, n ?? null, i, !1, a, c), e[Tn] = t.current, ki(e), r) for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(
      n,
      i
    );
    return new qa(t);
  }, Vt.render = function(e, t, n) {
    if (!Ha(t)) throw Error(o(200));
    return Ua(null, e, t, !1, n);
  }, Vt.unmountComponentAtNode = function(e) {
    if (!Ha(e)) throw Error(o(40));
    return e._reactRootContainer ? (xr(function() {
      Ua(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Tn] = null;
      });
    }), !0) : !1;
  }, Vt.unstable_batchedUpdates = kl, Vt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Ha(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return Ua(e, t, n, !1, r);
  }, Vt.version = "18.3.1-next-f1338f8080-20240426", Vt;
}
var Sd;
function Jp() {
  if (Sd) return jl.exports;
  Sd = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (p) {
        console.error(p);
      }
  }
  return l(), jl.exports = Xp(), jl.exports;
}
var $d;
function em() {
  if ($d) return Wa;
  $d = 1;
  var l = Jp();
  return Wa.createRoot = l.createRoot, Wa.hydrateRoot = l.hydrateRoot, Wa;
}
var Jd = em();
const me = {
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
async function K(l, p = {}) {
  const o = {
    credentials: "same-origin",
    headers: {},
    ...p
  };
  o.body && !(o.body instanceof FormData) && (o.headers["Content-Type"] = "application/json", typeof o.body != "string" && (o.body = JSON.stringify(o.body)));
  const k = await fetch(l, o), f = k.headers.get("content-type") || "";
  let s = null;
  if (f.includes("application/json") ? s = await k.json() : k.ok || (s = { detail: await k.text() }), !k.ok) {
    const u = tm(s, k.status), h = new Error(u);
    throw h.status = k.status, h.data = s, h;
  }
  return s;
}
function tm(l, p) {
  return l ? typeof l.detail == "string" ? l.detail : Array.isArray(l.detail) ? l.detail.map((o) => {
    const k = Array.isArray(o.loc) ? o.loc.slice(1).join(".") : "";
    return k ? `${k}: ${o.msg}` : o.msg;
  }).join(" | ") : `Request failed (HTTP ${p})` : `Request failed (HTTP ${p})`;
}
async function Mr(l, p, o = null, k = null) {
  const f = new FormData();
  return f.append("file", l), f.append("visibility", p), o && f.append("access_scope_type", o), k && f.append("access_scope_id", String(k)), K("/api/files/upload", { method: "POST", body: f });
}
async function ur() {
  try {
    const l = await K("/api/orders/settings/public");
    me.publicSettings = l;
  } catch {
  }
  try {
    const l = await K("/api/auth/me");
    me.user = l.user, me.profiles = l.profiles || {}, me.verifications = l.verifications || [], me.unreadNotifications = l.unread_notifications || 0;
  } catch {
    me.user = null, me.profiles = {}, me.verifications = [], me.unreadNotifications = 0;
  }
}
function pt(...l) {
  return !me.user || !Array.isArray(me.user.roles) ? !1 : l.some((p) => me.user.roles.includes(p));
}
const nm = {
  identity_verified: "Identity verified",
  vehicle_documents_reviewed: "Vehicle documents reviewed",
  ownership_evidence_reviewed: "Ownership evidence reviewed",
  business_verified: "Business verified",
  address_reviewed: "Address reviewed",
  authorized_dealer: "Authorized dealer"
}, eu = "autosphere_favorites_v1", tu = "autosphere_bike_compare_v1", ei = 3;
function zl() {
  try {
    const l = localStorage.getItem(eu), p = l ? JSON.parse(l) : [];
    return Array.isArray(p) ? p.map(Number) : [];
  } catch {
    return [];
  }
}
function nu(l) {
  const p = Number(l), o = new Set(zl());
  let k = !1;
  o.has(p) ? o.delete(p) : (o.add(p), k = !0);
  try {
    localStorage.setItem(eu, JSON.stringify([...o]));
  } catch {
  }
  return k;
}
function en() {
  try {
    const l = localStorage.getItem(tu), p = l ? JSON.parse(l) : [];
    return Array.isArray(p) ? [...new Set(p.map(Number).filter((o) => Number.isFinite(o) && o > 0))].slice(0, ei) : [];
  } catch {
    return [];
  }
}
function qn(l) {
  const p = [...new Set(l.map(Number).filter((o) => Number.isFinite(o) && o > 0))].slice(0, ei);
  try {
    localStorage.setItem(tu, JSON.stringify(p));
  } catch {
  }
  return window.dispatchEvent(new CustomEvent("autosphere:compare-change", { detail: { ids: p } })), p;
}
function Ga(l) {
  const p = Number(l), o = en();
  return o.includes(p) ? { selected: !1, limitHit: !1, ids: qn(o.filter((s) => s !== p)) } : o.length >= ei ? { selected: !1, limitHit: !0, ids: o } : { selected: !0, limitHit: !1, ids: qn([...o, p]) };
}
function rm() {
  return qn([]);
}
function m(l) {
  return l == null ? "" : String(l).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function Il(l, p = "") {
  const o = String(l ?? ""), k = String(p || "").trim();
  if (!k) return m(o);
  const f = o.toLowerCase().indexOf(k.toLowerCase());
  if (f === -1) return m(o);
  const s = o.slice(0, f), u = o.slice(f, f + k.length), h = o.slice(f + k.length);
  return `${m(s)}<mark class="hs-mark">${m(u)}</mark>${m(h)}`;
}
function _e(l) {
  return l == null || Number.isNaN(Number(l)) ? "—" : "₹" + Number(l).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}
function It(l) {
  return l == null ? "—" : Number(l).toLocaleString("en-IN") + " km";
}
function pn(l) {
  return l ? String(l).slice(0, 10) : "—";
}
function He(l, p = "info", o = "•") {
  return `<span class="badge badge-${m(p)}"><span aria-hidden="true">${m(o)}</span> ${m(l)}</span>`;
}
function ot(l) {
  const p = String(l || "").toLowerCase();
  return p === "confirmed_fit" ? He(p.replaceAll("_", " "), "accent", "✓") : ["approved", "completed", "confirmed_simulated", "simulated_paid", "simulated_settled", "buy", "good", "valid", "accepted", "resolved"].includes(p) ? He(p.replaceAll("_", " "), "success", "✓") : ["pending_review", "pending", "due_soon", "negotiate", "fair", "attention", "possible_match", "quoted", "countered", "in_progress", "assigned", "partner_accepted", "scheduled", "submitted", "reopened"].includes(p) ? He(p.replaceAll("_", " "), "warn", "◐") : ["rejected", "avoid", "overdue", "expired", "expiring_soon", "critical", "cancelled", "partner_rejected", "blocked", "revoked", "attention_required", "revision_required"].includes(p) ? He(p.replaceAll("_", " "), "danger", "!") : He(p.replaceAll("_", " "), "info", "•");
}
function ru(l = []) {
  return !l || l.length === 0 ? He("No verified badges yet", "warn", "○") : l.map((p) => He(nm[p] || p.replaceAll("_", " "), "accent", "✓")).join(" ");
}
function Er() {
  return `
    <svg width="160" height="86" viewBox="0 0 120 72" fill="none" aria-hidden="true">
      <circle cx="28" cy="50" r="14" stroke="var(--muted)" stroke-width="3.2"/>
      <circle cx="92" cy="50" r="14" stroke="var(--muted)" stroke-width="3.2"/>
      <path d="M28 50L48 28H72L92 50M54 28L46 18H36M72 28L78 18H88" stroke="var(--accent)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
}
function ql(l, p = {}) {
  var R, D, z;
  const { highlightQuery: o = "", extraClass: k = "" } = p, f = l.vehicle, s = l.gallery && l.gallery.length ? `<img src="${m(l.gallery[0].url)}" alt="${m(f.year + " " + f.make + " " + f.model)}" loading="lazy" />` : Er(), h = zl().includes(Number(l.id)), g = en().includes(Number(l.id)), b = ((R = l.seller) == null ? void 0 : R.verified_badges) || [], v = b.length ? `${b.length} verified check${b.length > 1 ? "s" : ""}` : ((D = l.seller) == null ? void 0 : D.seller_type) === "dealer" ? "Dealer listing" : "Private owner", S = l.approved_inspection ? `<span class="badge-360 is-ppi" title="Approved PPI Report">✓ PPI ${m(l.approved_inspection.recommendation)}</span>` : "", _ = l.is_demo ? '<span class="badge-360 is-demo">DEMO</span>' : "";
  return `
    <article class="other-card ${m(k)}" data-listing-id="${l.id}">
      <div class="other-photo">${s}</div>
      <div class="other-body essai-carte">
        <div class="essai-tete">
          <div class="essai-titre">
            <h3>
              <a class="card-link" href="/listings/${l.id}" data-link>
                ${Il(`${f.make} ${f.model}`, o)}
              </a>
            </h3>
            <p class="essai-lieu">
              <span>${Il(f.city || "India", o)}${f.variant ? ` · ${Il(f.variant, o)}` : ""}</span>
              ${S}
              ${_}
            </p>
          </div>
          <div class="card-actions">
            <button
              type="button"
              class="card-act card-compare-btn"
              data-compare-id="${l.id}"
              aria-pressed="${g ? "true" : "false"}"
              title="${g ? "Remove from comparison" : "Add motorcycle to comparison"}"
            >
              ${g ? "✓ Compare" : "+ Compare"}
            </button>
            <button
              type="button"
              class="card-act card-signet"
              data-fav-id="${l.id}"
              aria-label="Save to favorites"
              aria-pressed="${h ? "true" : "false"}"
              title="${h ? "Saved" : "Save motorcycle"}"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3.2l2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6-4.4-4.3 6.1-.9z"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="other-infos">
          <dl>
            <div><dd>${m(f.year)}</dd><dt>Year</dt></div>
            <div><dd>${It(f.odometer_km)}</dd><dt>Odometer</dt></div>
            <div><dd>${m(f.engine_spec || f.fuel_type)} · ${m(f.transmission)}</dd><dt>Engine</dt></div>
            <div><dd>${m(v)}</dd><dt>Verification</dt></div>
          </dl>

          <div class="essai-pied">
            <div>
              <p class="other-price">${_e(l.asking_price)}</p>
              <span class="small-text muted">${l.negotiable ? "Negotiable" : "Fixed price"} · ${m(((z = l.seller) == null ? void 0 : z.display_name) || "Seller")}</span>
            </div>
            <a class="card-contact" href="/listings/${l.id}" data-link>Inspect →</a>
          </div>
        </div>
      </div>
    </article>`;
}
function Ka(l = document) {
  const p = en();
  l.querySelectorAll("[data-compare-id]").forEach((o) => {
    const k = p.includes(Number(o.dataset.compareId));
    o.setAttribute("aria-pressed", k ? "true" : "false"), o.textContent = k ? "✓ Compare" : "+ Compare", o.title = k ? "Remove from comparison" : "Add motorcycle to comparison";
  });
}
function Hl(l) {
  l && (Ka(l), l.querySelectorAll("[data-compare-id]").forEach((p) => {
    p.addEventListener("click", (o) => {
      if (o.preventDefault(), o.stopPropagation(), Ga(p.dataset.compareId).limitHit) {
        F(`Compare up to ${ei} motorcycles at once. Remove one first.`, "error");
        return;
      }
      Ka(document);
    });
  }));
}
function Ul(l) {
  l && l.querySelectorAll("[data-fav-id]").forEach((p) => {
    p.addEventListener("click", (o) => {
      o.preventDefault(), o.stopPropagation();
      const k = nu(p.dataset.favId);
      p.setAttribute("aria-pressed", k ? "true" : "false"), p.title = k ? "Saved" : "Save motorcycle", F(k ? "Added to saved motorcycles." : "Removed from saved motorcycles.", "info");
    });
  });
}
function im(l = "bike", p = "") {
  const o = [
    { id: "engine", label: "Engine", x: 65, y: 55, w: 72, h: 42 },
    { id: "filters_fluids", label: "Filters & Fluids", x: 148, y: 55, w: 86, h: 42 },
    { id: "transmission", label: "Chain & Gearbox", x: 245, y: 55, w: 94, h: 42 },
    { id: "brakes", label: "Brakes", x: 65, y: 112, w: 78, h: 42 },
    { id: "suspension", label: "Suspension", x: 155, y: 112, w: 86, h: 42 },
    { id: "electrical", label: "Electrical", x: 252, y: 112, w: 78, h: 42 },
    { id: "body", label: "Fairing & Body", x: 344, y: 82, w: 92, h: 46 }
  ], k = "Interactive Motorcycle System Explorer", f = o.map((s) => {
    const u = p === s.id;
    return `
        <g class="diagram-zone ${u ? "active" : ""}" data-zone="${s.id}" tabindex="0" role="button" aria-label="Filter ${s.label} parts">
          <rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="5"
                fill="${u ? "var(--accent)" : "var(--surface)"}"
                stroke="${u ? "var(--accent)" : "var(--border-strong)"}" stroke-width="${u ? "2" : "1.2"}"/>
          <text x="${s.x + s.w / 2}" y="${s.y + s.h / 2 + 4}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${u ? "#ffffff" : "var(--ink)"}">${s.label}</text>
        </g>`;
  }).join("");
  return `
    <div class="diagram-box">
      <div class="flex-between" style="margin-bottom:10px;">
        <strong style="color:var(--heading-ink);">${m(k)}</strong>
        <button type="button" class="btn btn-ghost btn-sm" data-zone="">Clear zone filter</button>
      </div>
      <svg viewBox="0 0 460 180" width="100%" style="max-height:205px;display:block;background:var(--bg);border-radius:6px;border:1px solid var(--border);" role="img" aria-label="${m(k)}">
        <rect x="20" y="25" width="420" height="140" rx="16" fill="var(--surface-alt)" stroke="var(--border-strong)" stroke-dasharray="5 4"/>
        <text x="230" y="42" text-anchor="middle" font-size="10.5" letter-spacing="1.2" fill="var(--muted)">2-WHEELER SYSTEM ZONES (CLICK TO FILTER)</text>
        ${f}
      </svg>
    </div>`;
}
function am(l = {}) {
  const p = Object.entries(l);
  if (!p.length)
    return '<p class="small-text muted">No expense records logged yet to chart.</p>';
  const o = Math.max(...p.map(([, s]) => Number(s)), 1), k = p.map(([s, u], h) => {
    const g = h * 32 + 12, b = Math.max(10, Math.round(Number(u) / o * 210));
    return `
        <text x="4" y="${g + 14}" font-size="11" fill="var(--muted)" font-weight="500">${m(s.toUpperCase())}</text>
        <rect x="108" y="${g}" width="${b}" height="18" rx="3" fill="var(--accent)"/>
        <text x="${116 + b}" y="${g + 13}" font-size="11" fill="var(--ink)" font-weight="500">${m(_e(u))}</text>`;
  }).join("");
  return `<svg viewBox="0 0 420 ${p.length * 32 + 18}" width="100%" role="img" aria-label="Ownership expense breakdown chart">${k}</svg>`;
}
function F(l, p = "info") {
  const o = document.getElementById("toast-region");
  if (!o) return;
  const k = document.createElement("div");
  k.className = `toast ${p}`, k.textContent = l, o.appendChild(k), setTimeout(() => {
    k.remove();
  }, 4200);
}
function St(l, p, o = null) {
  const k = document.getElementById("modal-root"), f = document.getElementById("modal-title"), s = document.getElementById("modal-body");
  !k || !f || !s || (f.textContent = l, s.innerHTML = p, k.classList.remove("hidden"), o && o(s));
}
function bt() {
  const l = document.getElementById("modal-root");
  l && l.classList.add("hidden");
}
function Wt(l, p, o = "") {
  return `
    <div class="state-box">
      <h3 class="h3">${m(l)}</h3>
      <p class="muted">${m(p)}</p>
      ${o}
    </div>`;
}
function Ya(l) {
  return `
    <div class="alert alert-danger">
      <h2 class="h3">Permission Denied</h2>
      <p>Your account does not currently have access to this workspace (requires: <strong>${m(l)}</strong>).</p>
      <a href="/account" data-link class="btn btn-secondary btn-sm">Go to Account</a>
    </div>`;
}
function Cd(l) {
  try {
    const p = JSON.parse(l || "[]");
    return Array.isArray(p) ? p : [];
  } catch {
    return [];
  }
}
async function Qa(l, p) {
  if (!me.user) {
    l.innerHTML = `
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
    `, document.getElementById("login-form").addEventListener("submit", async (h) => {
      h.preventDefault();
      const g = new FormData(h.target);
      try {
        await K("/api/auth/login", {
          method: "POST",
          body: { email: g.get("email"), password: g.get("password") }
        }), await ur(), p(), F("Signed in successfully!", "success"), window.appNavigate("/account");
      } catch (b) {
        F(b.message, "error");
      }
    }), document.getElementById("register-form").addEventListener("submit", async (h) => {
      h.preventDefault();
      const g = new FormData(h.target);
      try {
        await K("/api/auth/register", {
          method: "POST",
          body: {
            full_name: g.get("full_name"),
            email: g.get("email"),
            password: g.get("password"),
            role: g.get("role"),
            city: g.get("city") || null,
            state: g.get("state") || null,
            phone: g.get("phone") || null
          }
        }), await ur(), p(), F("Account created and signed in!", "success"), window.appNavigate("/account");
      } catch (b) {
        F(b.message, "error");
      }
    });
    return;
  }
  const o = me.user, k = me.profiles.garage_partner, f = me.profiles.dealer;
  let s = [], u = [];
  try {
    const [h, g] = await Promise.all([
      K("/api/orders"),
      K("/api/auth/notifications")
    ]);
    s = h.orders || [], u = g.notifications || [];
  } catch {
  }
  l.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Member Profile &amp; Trust</span>
        <h1 class="h1" style="margin-top:10px;">${m(o.full_name)}</h1>
        <p class="muted">${m(o.email)} • Roles: ${o.roles.map((h) => He(h, "info", "•")).join(" ")}</p>
        <div class="flex-row" style="margin-top:10px;">${ru(o.verified_badges)}</div>
      </div>
      <button type="button" id="btn-logout" class="btn btn-secondary">Sign Out</button>
    </div>

    <div class="grid grid-2 section-block">
      <form id="profile-form" class="card form-grid">
        <h2 class="h2 full">Profile &amp; Partner Capabilities</h2>
        <div class="field"><label>Full Name</label><input name="full_name" value="${m(o.full_name)}" required /></div>
        <div class="field"><label>City</label><input name="city" value="${m(o.city || "")}" /></div>
        <div class="field"><label>State</label><input name="state" value="${m(o.state || "")}" /></div>
        <div class="field"><label>Update Phone (masked)</label><input name="phone" placeholder="Leave blank to keep ${m(o.phone_masked || "unset")}" /></div>
        ${f ? `
          <div class="field"><label>Business Name</label><input name="business_name" value="${m(f.business_name)}" /></div>
          <div class="field"><label>GSTIN Reference</label><input name="gstin_ref" value="${m(f.gstin_ref || "")}" /></div>
        ` : ""}
        ${k ? `
          <div class="field"><label>Workshop Name</label><input name="workshop_name" value="${m(k.workshop_name)}" /></div>
          <div class="field">
            <label>Availability</label>
            <select name="availability_status">
              <option value="available" ${k.availability_status === "available" ? "selected" : ""}>Available</option>
              <option value="busy" ${k.availability_status === "busy" ? "selected" : ""}>Busy</option>
              <option value="unavailable" ${k.availability_status === "unavailable" ? "selected" : ""}>Unavailable</option>
            </select>
          </div>
          <div class="field"><label>Capabilities (comma-separated)</label><input name="capabilities" value="${m(Cd(k.capabilities_json).join(", "))}" /></div>
          <div class="field"><label>Service Areas (comma-separated)</label><input name="service_areas" value="${m(Cd(k.service_areas_json).join(", "))}" /></div>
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
          ${me.verifications.map((h) => `<div class="small-text">${m(h.badge_type)} — ${ot(h.status)} ${h.review_notes ? `(${m(h.review_notes)})` : ""}</div>`).join("") || '<p class="small-text muted">None submitted yet.</p>'}
        </div>
      </form>
    </div>

    <div class="grid grid-2">
      <div class="card">
        <h2 class="h3">Simulated Orders &amp; Hybrid Payment Records</h2>
        <p class="small-text muted">All orders and payment entries below are academic prototype simulations.</p>
        ${s.length ? `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Order</th><th>Type</th><th>Total</th><th>Status</th><th>Simulated Ref</th></tr></thead>
              <tbody>
                ${s.map(
    (h) => `
                  <tr>
                    <td>#${h.id} • ${m(h.item_summary)}</td>
                    <td>${m(h.order_type)}</td>
                    <td class="tabular">${_e(h.total_amount)}</td>
                    <td>${ot(h.order_status)}</td>
                    <td class="mono-tag">${m(h.payment_record ? h.payment_record.simulated_ref : "—")}</td>
                  </tr>`
  ).join("")}
              </tbody>
            </table>
          </div>` : '<p class="small-text muted">No orders recorded yet.</p>'}
      </div>

      <div class="card">
        <h2 class="h3">Notifications (${me.unreadNotifications} unread)</h2>
        ${u.length ? `
          <div class="stack">
            ${u.slice(0, 10).map(
    (h) => `
              <div class="flex-between" style="border-top:1px solid var(--border);padding-top:6px;">
                <div>
                  <strong>${m(h.title)}</strong>
                  <div class="small-text muted">${m(h.body)} • ${pn(h.created_at)}</div>
                </div>
                ${h.is_read ? '<span class="small-text muted">Read</span>' : `<button type="button" class="btn btn-ghost btn-sm mark-read-btn" data-id="${h.id}">Mark Read</button>`}
              </div>`
  ).join("")}
          </div>` : '<p class="small-text muted">No notifications.</p>'}
      </div>
    </div>
  `, document.getElementById("btn-logout").addEventListener("click", async () => {
    try {
      await K("/api/auth/logout", { method: "POST" }), await ur(), p(), F("Signed out.", "info"), window.appNavigate("/");
    } catch (h) {
      F(h.message, "error");
    }
  }), document.getElementById("profile-form").addEventListener("submit", async (h) => {
    h.preventDefault();
    const g = new FormData(h.target), b = {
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
      await K("/api/auth/profile", { method: "PUT", body: b }), await ur(), p(), F("Profile updated!", "success"), Qa(l, p);
    } catch (v) {
      F(v.message, "error");
    }
  }), document.getElementById("verif-form").addEventListener("submit", async (h) => {
    h.preventDefault();
    const g = new FormData(h.target), b = document.getElementById("verif-file");
    try {
      let v = null;
      b.files && b.files[0] && (v = (await Mr(b.files[0], "private_doc", "verification")).file.id), await K("/api/auth/verifications", {
        method: "POST",
        body: { badge_type: g.get("badge_type"), evidence_note: g.get("evidence_note"), evidence_file_id: v }
      }), await ur(), F("Verification submitted for admin review!", "success"), Qa(l, p);
    } catch (v) {
      F(v.message, "error");
    }
  }), l.querySelectorAll(".mark-read-btn").forEach((h) => {
    h.addEventListener("click", async () => {
      try {
        await K(`/api/auth/notifications/${h.dataset.id}/read`, { method: "POST" }), await ur(), p(), Qa(l, p);
      } catch (g) {
        F(g.message, "error");
      }
    });
  });
}
function sm(l) {
  const p = new Date(l).getTime() - Date.now();
  if (p <= 0) return "Expired";
  const o = Math.floor(p / 36e5), k = Math.floor(p % 36e5 / 6e4);
  return `${o}h ${k}m remaining`;
}
async function lm(l) {
  if (!me.user) {
    l.innerHTML = Wt(
      "Sign in to use Reverse Auction (Buyer Request / Seller Quotation)",
      "Post a spare-part requirement for your vehicle, receive competing quotations from parts sellers, counteroffer, and create a clearly labelled simulated order.",
      '<a href="/account" data-link class="btn btn-primary">Sign In</a>'
    );
    return;
  }
  const p = pt("parts_seller", "admin");
  let o = [];
  try {
    o = (await K("/api/garage/vehicles")).vehicles || [];
  } catch {
    o = [];
  }
  l.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Buyer Requests &amp; Competing Quotes</span>
        <h1 class="h1" style="margin-top:10px;">Reverse Auction</h1>
        <p class="muted">Buyers submit part requirements; verified parts sellers compete with quotations, warranty, and delivery terms.</p>
      </div>
      <div class="flex-row">
        <button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="mine">My Part Requests</button>
        ${p ? '<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="matching">Matching Open Requests (Seller)</button>' : ""}
        <button type="button" id="btn-new-part-req" class="btn btn-primary">+ Post Part Request</button>
      </div>
    </div>

    <div class="alert alert-demo small-text section-block">
      <strong>Simulated Order Policy:</strong> Accepting a quotation requires explicit confirmation and creates a clearly labelled
      <strong>SIMULATED ORDER</strong> for academic prototype demonstration. No real funds are transferred.
    </div>

    <div id="ra-list" class="stack"><div class="spinner"></div></div>
  `;
  let k = p && !pt("customer") ? "matching" : "mine";
  const f = async () => {
    const s = document.getElementById("ra-list");
    try {
      const u = await K(`/api/reverse-auction/requests?scope=${k}`);
      if (!u.requests.length) {
        s.innerHTML = Wt("No part requests in this view", "Post a new part request to invite seller quotations.");
        return;
      }
      s.innerHTML = u.requests.map((h) => {
        const g = h.buyer_id === me.user.id, b = p && !g && ["open", "quoted", "reopened"].includes(h.status), v = g && ["open", "quoted", "expired"].includes(h.status);
        return `
          <article class="card">
            <div class="flex-between">
              <div>
                <h2 class="h2">#${h.id} • ${m(h.part_name)} (Qty: ${h.quantity})</h2>
                <p class="small-text muted">
                  Vehicle: ${m(h.year)} ${m(h.make)} ${m(h.model)} ${m(h.variant || "")} (${m(h.vehicle_category)})
                  ${h.oem_number ? `• OEM: <code>${m(h.oem_number)}</code>` : ""}
                  • Condition Pref: ${m(h.condition_pref)} • Location: ${m(h.location)}
                </p>
              </div>
              <div style="text-align:right;">
                ${ot(h.status)}
                <div class="small-text muted" style="margin-top:4px;">⏱ ${m(sm(h.expires_at))}</div>
                ${h.budget_max ? `<div class="small-text">Target Budget: ${_e(h.budget_max)}</div>` : ""}
              </div>
            </div>
            ${h.notes ? `<p class="small-text">${m(h.notes)}</p>` : ""}

            <div class="flex-row" style="margin:8px 0;">
              ${b ? `<button type="button" class="btn btn-primary btn-sm quote-btn" data-req-id="${h.id}">Submit Seller Quotation</button>` : ""}
              ${v ? `<button type="button" class="btn btn-secondary btn-sm reopen-btn" data-req-id="${h.id}">↻ Reopen Request (+72h)</button>` : ""}
            </div>

            ${h.quotations.length ? `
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
                    ${h.quotations.map((S) => {
          const _ = (g || S.seller_id === me.user.id) && ["open", "quoted", "reopened"].includes(h.status), R = g && ["open", "quoted", "reopened"].includes(h.status);
          return `
                        <tr>
                          <td>
                            <strong>${m(S.seller_name)}</strong>
                            <div class="small-text muted">${m(S.seller_city || "")} • ★ ${Number(S.seller_rating || 0).toFixed(1)} (${S.seller_completed_orders} orders)</div>
                          </td>
                          <td>
                            ${He(S.fitment_label, S.fitment_confidence === "confirmed_fit" ? "accent" : "warn", "•")}
                            <div class="small-text muted">${m(S.condition.replaceAll("_", " "))}</div>
                          </td>
                          <td class="tabular">
                            Unit: ${_e(S.effective_unit_price)}<br/>
                            Delivery: ${_e(S.delivery_fee)}<br/>
                            <strong>Total: ${_e(S.effective_total)}</strong>
                          </td>
                          <td class="small-text">${m(S.warranty_terms)}<div class="muted">${S.delivery_days} day(s)</div></td>
                          <td>
                            ${ot(S.status)}
                            ${S.counter_offers.map((D) => `<div class="small-text muted">${m(D.sender_role)}: ${_e(D.proposed_price)} (${m(D.status)})</div>`).join("")}
                          </td>
                          <td>
                            <div class="stack" style="gap:6px;">
                              ${_ ? `<button type="button" class="btn btn-secondary btn-sm counter-btn" data-quote-id="${S.id}" data-unit="${S.effective_unit_price}">Counteroffer</button>` : ""}
                              ${R ? `<button type="button" class="btn btn-success btn-sm accept-btn" data-quote-id="${S.id}" data-total="${S.effective_total}">Accept (Simulated Order)</button>` : ""}
                            </div>
                          </td>
                        </tr>`;
        }).join("")}
                  </tbody>
                </table>
              </div>` : '<p class="small-text muted">No quotations submitted yet.</p>'}
          </article>`;
      }).join(""), s.querySelectorAll(".reopen-btn").forEach((h) => {
        h.addEventListener("click", async () => {
          try {
            await K(`/api/reverse-auction/requests/${h.dataset.reqId}/reopen`, { method: "POST" }), F("Request reopened for 72 hours!", "success"), f();
          } catch (g) {
            F(g.message, "error");
          }
        });
      }), s.querySelectorAll(".quote-btn").forEach((h) => {
        h.addEventListener("click", () => {
          St(`Submit Quotation for Request #${h.dataset.reqId}`, `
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
          `, (g) => {
            g.querySelector("#quote-form").addEventListener("submit", async (b) => {
              b.preventDefault();
              const v = new FormData(b.target);
              try {
                await K(`/api/reverse-auction/requests/${h.dataset.reqId}/quotations`, {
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
                }), bt(), F("Quotation submitted!", "success"), f();
              } catch (S) {
                F(S.message, "error");
              }
            });
          });
        });
      }), s.querySelectorAll(".counter-btn").forEach((h) => {
        h.addEventListener("click", () => {
          St("Submit Counteroffer", `
            <form id="counter-form" class="form-grid">
              <div class="field full"><label>Proposed Unit Price (₹)</label><input name="proposed_price" type="number" min="1" required value="${m(h.dataset.unit)}"/></div>
              <div class="field full"><label>Message</label><input name="message" placeholder="e.g. Can you match this price with 2-day shipping?"/></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Send Counteroffer</button></div>
            </form>
          `, (g) => {
            g.querySelector("#counter-form").addEventListener("submit", async (b) => {
              b.preventDefault();
              const v = new FormData(b.target);
              try {
                await K(`/api/reverse-auction/quotations/${h.dataset.quoteId}/counter`, {
                  method: "POST",
                  body: { proposed_price: Number(v.get("proposed_price")), message: v.get("message") || null }
                }), bt(), F("Counteroffer sent!", "success"), f();
              } catch (S) {
                F(S.message, "error");
              }
            });
          });
        });
      }), s.querySelectorAll(".accept-btn").forEach((h) => {
        h.addEventListener("click", () => {
          St("Confirm Simulated Order Acceptance", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED ORDER CONFIRMATION:</strong> Total ${_e(h.dataset.total)}.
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
          `, (g) => {
            g.querySelector("#accept-quote-form").addEventListener("submit", async (b) => {
              b.preventDefault();
              const v = new FormData(b.target);
              try {
                const S = await K(`/api/reverse-auction/quotations/${h.dataset.quoteId}/accept`, {
                  method: "POST",
                  body: { confirm_simulated_order: !0, payment_method: v.get("payment_method") }
                });
                bt(), F(`Simulated Order #${S.order.id} created!`, "success"), f();
              } catch (S) {
                F(S.message, "error");
              }
            });
          });
        });
      });
    } catch (u) {
      s.innerHTML = `<div class="alert alert-danger">${m(u.message)}</div>`;
    }
  };
  l.querySelectorAll(".ra-scope").forEach((s) => {
    s.addEventListener("click", () => {
      k = s.dataset.scope, f();
    });
  }), document.getElementById("btn-new-part-req").addEventListener("click", () => {
    St("Post Reverse Auction Part Request", `
      <form id="new-req-form" class="form-grid">
        <div class="field full">
          <label>Auto-fill from My Garage (optional)</label>
          <select id="ra-gv-pick" name="garage_vehicle_id">
            <option value="">-- Enter manually --</option>
            ${o.filter((s) => s.vehicle.category === "bike").map((s) => `<option value="${s.garage_vehicle.id}" data-cat="bike" data-make="${m(s.vehicle.make)}" data-model="${m(s.vehicle.model)}" data-year="${s.vehicle.year}">${m(s.vehicle.year)} ${m(s.vehicle.make)} ${m(s.vehicle.model)}</option>`).join("")}
          </select>
        </div>
        <input type="hidden" id="ra-cat" name="vehicle_category" value="bike"/>
        <div class="field"><label>Category</label><input value="Motorcycle (2-Wheeler)" disabled/></div>
        <div class="field"><label>Year</label><input id="ra-year" name="year" type="number" value="2022" required/></div>
        <div class="field"><label>Make</label><input id="ra-make" name="make" required placeholder="e.g. KTM, Royal Enfield"/></div>
        <div class="field"><label>Model</label><input id="ra-model" name="model" required placeholder="e.g. 390 Duke, Classic 350"/></div>
        <div class="field"><label>Part Name</label><input name="part_name" required placeholder="e.g. Front Brake Pad Set"/></div>
        <div class="field"><label>Part Category</label><input name="part_category" required value="Brakes"/></div>
        <div class="field"><label>OEM Number (optional)</label><input name="oem_number"/></div>
        <div class="field"><label>Condition Preference</label><select name="condition_pref"><option value="any">Any</option><option value="new_oem">New OEM</option><option value="new_aftermarket">New Aftermarket</option><option value="refurbished">Refurbished</option><option value="used">Used</option></select></div>
        <div class="field"><label>Quantity</label><input name="quantity" type="number" min="1" value="1" required/></div>
        <div class="field"><label>Max Budget (₹, optional)</label><input name="budget_max" type="number" min="100"/></div>
        <div class="field"><label>Location</label><input name="location" required value="${m(me.user.city || "Pune")}"/></div>
        <div class="field"><label>Expiry (hours)</label><input name="expires_in_hours" type="number" min="1" max="720" value="72"/></div>
        <div class="field full"><label>Notes</label><textarea name="notes"></textarea></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Post Part Request</button></div>
      </form>
    `, (s) => {
      s.querySelector("#ra-gv-pick").addEventListener("change", (u) => {
        const h = u.target.selectedOptions[0];
        h && h.value && (s.querySelector("#ra-cat").value = h.dataset.cat, s.querySelector("#ra-make").value = h.dataset.make, s.querySelector("#ra-model").value = h.dataset.model, s.querySelector("#ra-year").value = h.dataset.year);
      }), s.querySelector("#new-req-form").addEventListener("submit", async (u) => {
        u.preventDefault();
        const h = new FormData(u.target);
        try {
          await K("/api/reverse-auction/requests", {
            method: "POST",
            body: {
              garage_vehicle_id: h.get("garage_vehicle_id") ? Number(h.get("garage_vehicle_id")) : null,
              vehicle_category: h.get("vehicle_category"),
              make: h.get("make"),
              model: h.get("model"),
              year: Number(h.get("year")),
              part_name: h.get("part_name"),
              part_category: h.get("part_category"),
              oem_number: h.get("oem_number") || null,
              condition_pref: h.get("condition_pref"),
              quantity: Number(h.get("quantity")),
              budget_max: h.get("budget_max") ? Number(h.get("budget_max")) : null,
              location: h.get("location"),
              expires_in_hours: Number(h.get("expires_in_hours")),
              notes: h.get("notes") || null
            }
          }), bt(), k = "mine", F("Part request posted!", "success"), f();
        } catch (g) {
          F(g.message, "error");
        }
      });
    });
  }), await f();
}
function Ed(l = "") {
  const p = String(l || "").match(/(\d+(?:\.\d+)?)\s*cc/i);
  return p ? Number(p[1]) : null;
}
function om(l) {
  if (!l.length) return "";
  const p = Math.max(...l.map((u) => Number(u.asking_price) || 1), 1), o = Math.max(...l.map((u) => Number(u.vehicle.odometer_km) || 1), 1), k = 54, f = l.length * k + 34, s = l.map((u, h) => {
    const g = u.vehicle, b = h * k + 22, v = Math.max(12, Math.round(Number(u.asking_price) / p * 230)), S = Math.max(12, Math.round(Number(g.odometer_km) / o * 230));
    return `
        <text x="6" y="${b + 12}" font-size="11.5" font-weight="700" fill="#ffffff">${m(g.make)} ${m(g.model)}</text>
        <rect x="175" y="${b}" width="${v}" height="12" rx="2" fill="#ff5a00"/>
        <text x="${182 + v}" y="${b + 10}" font-size="10.5" fill="#ffb185">${m(_e(u.asking_price))}</text>
        <rect x="175" y="${b + 17}" width="${S}" height="10" rx="2" fill="#4be398"/>
        <text x="${182 + S}" y="${b + 26}" font-size="10.5" fill="#adb4c2">${m(It(g.odometer_km))}</text>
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
      <svg viewBox="0 0 540 ${f}" width="100%" role="img" aria-label="Motorcycle price and odometer visual comparison">${s}</svg>
    </div>`;
}
async function cm(l) {
  var h;
  l.innerHTML = `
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
  const p = document.getElementById("compare-root");
  let o = [], k = !1;
  try {
    o = (await K("/api/listings?category=bike&page_size=60")).items || [];
  } catch (g) {
    p.innerHTML = `<div class="alert alert-danger">${m(g.message)}</div>`;
    return;
  }
  if (!o.length) {
    p.innerHTML = Wt(
      "No motorcycles available to compare",
      "Publish or approve a bike listing first.",
      '<a href="/bikes" data-link class="btn btn-primary btn-sm">Go to Motorcycles</a>'
    );
    return;
  }
  const s = (new URLSearchParams(window.location.search).get("ids") || "").split(",").map((g) => Number(g.trim())).filter((g) => o.some((b) => b.id === g));
  if (s.length)
    qn(s);
  else {
    const g = en().filter((b) => o.some((v) => v.id === b));
    if (g.length >= 2)
      qn(g);
    else if (o.length >= 2) {
      const b = g.length === 1 ? [g[0], o.find((v) => v.id !== g[0]).id] : [o[0].id, o[1].id];
      qn(b);
    } else o.length === 1 && qn([o[0].id]);
  }
  const u = async () => {
    var X;
    const g = en().filter(($) => o.some((A) => A.id === $)), b = [g[0] || "", g[1] || "", g[2] || ""], S = (await Promise.all(
      g.map(
        ($) => K(`/api/listings/${$}`).then((A) => A.listing).catch(() => o.find((A) => A.id === $))
      )
    )).filter(Boolean), _ = S.length ? Math.min(...S.map(($) => Number($.asking_price))) : null, R = S.length ? Math.min(...S.map(($) => Number($.vehicle.odometer_km))) : null, D = S.length ? Math.max(...S.map(($) => Number($.vehicle.year))) : null, z = S.map(($) => Ed($.vehicle.engine_spec)).filter(($) => $ !== null), re = z.length ? Math.max(...z) : null, ge = S.length ? Math.max(...S.map(($) => {
      var A;
      return Number(((A = $.completeness) == null ? void 0 : A.completeness_score) || 0);
    })) : null, Z = (/* @__PURE__ */ new Date()).getFullYear(), j = [
      {
        label: "Asking Price",
        values: S.map(($) => {
          const A = S.length > 1 && Number($.asking_price) === _;
          return `<strong>${_e($.asking_price)}</strong>${A ? '<span class="cmp-winner">Lowest Price</span>' : ""}`;
        }),
        raw: S.map(($) => String($.asking_price))
      },
      {
        label: "Negotiability",
        values: S.map(($) => $.negotiable ? "Negotiable" : "Fixed price"),
        raw: S.map(($) => String(!!$.negotiable))
      },
      {
        label: "Model Year",
        values: S.map(($) => {
          const A = S.length > 1 && Number($.vehicle.year) === D;
          return `${m($.vehicle.year)}${A ? '<span class="cmp-winner">Newest</span>' : ""}`;
        }),
        raw: S.map(($) => String($.vehicle.year))
      },
      {
        label: "Odometer",
        values: S.map(($) => {
          const A = S.length > 1 && Number($.vehicle.odometer_km) === R;
          return `${It($.vehicle.odometer_km)}${A ? '<span class="cmp-winner">Lowest Km</span>' : ""}`;
        }),
        raw: S.map(($) => String($.vehicle.odometer_km))
      },
      {
        label: "Avg. Annual Usage",
        values: S.map(($) => {
          const A = Math.max(1, Z - Number($.vehicle.year));
          return `${It(Math.round(Number($.vehicle.odometer_km) / A))} / yr`;
        }),
        raw: S.map(($) => String(Math.round(Number($.vehicle.odometer_km) / Math.max(1, Z - Number($.vehicle.year)))))
      },
      {
        label: "Engine / Displacement",
        values: S.map(($) => {
          const A = Ed($.vehicle.engine_spec), le = S.length > 1 && A !== null && re !== null && A === re && new Set(z).size > 1;
          return `${m($.vehicle.engine_spec || "Not specified")}${le ? '<span class="cmp-winner">Largest CC</span>' : ""}`;
        }),
        raw: S.map(($) => String($.vehicle.engine_spec || ""))
      },
      {
        label: "Fuel & Gearbox",
        values: S.map(($) => `${m($.vehicle.fuel_type)} · ${m($.vehicle.transmission)}`),
        raw: S.map(($) => `${$.vehicle.fuel_type}|${$.vehicle.transmission}`)
      },
      {
        label: "Color Finish",
        values: S.map(($) => m($.vehicle.color || "Not specified")),
        raw: S.map(($) => String($.vehicle.color || ""))
      },
      {
        label: "Location",
        values: S.map(($) => `${m($.vehicle.city || "India")}${$.vehicle.state ? `, ${m($.vehicle.state)}` : ""}`),
        raw: S.map(($) => `${$.vehicle.city}|${$.vehicle.state}`)
      },
      {
        label: "Approved PPI Verdict",
        values: S.map(
          ($) => $.approved_inspection ? `${He(`PPI ${$.approved_inspection.recommendation}`, $.approved_inspection.recommendation === "BUY" ? "success" : "warn", "✓")} <div class="small-text muted" style="margin-top:4px;">${m($.approved_inspection.report_date)}</div>` : '<span class="muted">No approved PPI yet</span>'
        ),
        raw: S.map(($) => {
          var A;
          return ((A = $.approved_inspection) == null ? void 0 : A.recommendation) || "none";
        })
      },
      {
        label: "Listing Completeness",
        values: S.map(($) => {
          var Ie;
          const A = (Ie = $.completeness) == null ? void 0 : Ie.completeness_score;
          if (A == null) return "—";
          const le = S.length > 1 && Number(A) === ge && new Set(S.map((Ke) => {
            var tt;
            return (tt = Ke.completeness) == null ? void 0 : tt.completeness_score;
          })).size > 1;
          return `${A} / 100${le ? '<span class="cmp-winner">Most Complete</span>' : ""}`;
        }),
        raw: S.map(($) => {
          var A;
          return String(((A = $.completeness) == null ? void 0 : A.completeness_score) ?? "");
        })
      },
      {
        label: "Document Review",
        values: S.map(
          ($) => He($.document_review_state.replaceAll("_", " "), $.document_review_state === "reviewed" ? "success" : "warn", "•")
        ),
        raw: S.map(($) => $.document_review_state)
      },
      {
        label: "Seller & Trust Badges",
        values: S.map(($) => {
          var A, le, Ie;
          return `
          <div><strong>${m(((A = $.seller) == null ? void 0 : A.display_name) || "Seller")}</strong> <span class="small-text muted">(${m((((le = $.seller) == null ? void 0 : le.seller_type) || "").replaceAll("_", " "))})</span></div>
          <div class="flex-row" style="margin-top:6px;">${ru(((Ie = $.seller) == null ? void 0 : Ie.verified_badges) || [])}</div>
        `;
        }),
        raw: S.map(($) => {
          var A, le;
          return `${(A = $.seller) == null ? void 0 : A.display_name}|${(((le = $.seller) == null ? void 0 : le.verified_badges) || []).join(",")}`;
        })
      },
      {
        label: "Lifecycle Actions",
        values: S.map(($) => `
          <div class="flex-row">
            <a href="/listings/${$.id}" data-link class="btn btn-primary btn-sm">Inspect →</a>
            <a href="/parts?vehicle_category=bike&make=${encodeURIComponent($.vehicle.make)}&model=${encodeURIComponent($.vehicle.model)}&year=${$.vehicle.year}" data-link class="btn btn-secondary btn-sm">Parts</a>
          </div>
        `),
        raw: S.map(($) => String($.id)),
        alwaysShow: !0
      }
    ], ne = k ? j.filter(($) => $.alwaysShow || new Set($.raw).size > 1) : j;
    p.innerHTML = `
      <div class="card section-block">
        <div class="flex-between" style="margin-bottom:14px;">
          <div>
            <h2 class="h3">Select Up to 3 Motorcycles</h2>
            <p class="small-text muted" style="margin:0;">Pick any approved bikes below or click <strong>+ Compare</strong> on any listing card.</p>
          </div>
          <label class="flex-row small-text" style="cursor:pointer;">
            <input type="checkbox" id="cmp-diff-toggle" ${k ? "checked" : ""} style="width:auto;" />
            <span>Highlight Differences Only</span>
          </label>
        </div>

        <div class="compare-slot-bar">
          ${[0, 1, 2].map(
      ($) => `
            <div class="field">
              <label for="cmp-slot-${$}">Motorcycle Slot ${$ + 1}${$ === 2 ? " (Optional)" : ""}</label>
              <select id="cmp-slot-${$}" class="cmp-slot-select" data-slot="${$}">
                <option value="">— None —</option>
                ${o.map(
        (A) => `
                  <option value="${A.id}" ${Number(b[$]) === A.id ? "selected" : ""}>
                    ${m(A.vehicle.year)} ${m(A.vehicle.make)} ${m(A.vehicle.model)} (${_e(A.asking_price)})
                  </option>`
      ).join("")}
              </select>
            </div>`
    ).join("")}
        </div>
      </div>

      ${S.length === 0 ? Wt("No motorcycles selected", "Choose 2 or 3 motorcycles from the slots above to compare specs side-by-side.") : `
        <div class="compare-matrix-wrap section-block">
          <table class="compare-table">
            <thead>
              <tr>
                <th class="cmp-metric-col">Specification</th>
                ${S.map(($) => {
      var Ie, Ke;
      const A = $.vehicle;
      return `
                      <th class="compare-bike-head">
                        <div class="compare-bike-photo">${(Ke = (Ie = $.gallery) == null ? void 0 : Ie[0]) != null && Ke.url ? `<img src="${m($.gallery[0].url)}" alt="${m(A.year + " " + A.make + " " + A.model)}" />` : Er()}</div>
                        <div class="flex-between" style="align-items:flex-start;">
                          <div>
                            <div class="small-text" style="color:var(--accent);font-weight:800;letter-spacing:0.12em;text-transform:uppercase;">${m(A.make)} · ${m(A.year)}</div>
                            <a href="/listings/${$.id}" data-link style="font-size:17px;font-weight:800;color:#ffffff;text-transform:uppercase;">${m(A.model)}</a>
                            <div class="small-text muted">${m(A.variant || "")}</div>
                          </div>
                          <button type="button" class="btn btn-ghost btn-sm cmp-remove-btn" data-id="${$.id}" title="Remove from comparison">✕</button>
                        </div>
                      </th>`;
    }).join("")}
              </tr>
            </thead>
            <tbody>
              ${ne.map(($) => `
                    <tr class="${new Set($.raw).size > 1 ? "cmp-row-diff" : ""}">
                      <td class="cmp-metric-col">${m($.label)}</td>
                      ${$.values.map((le) => `<td class="tabular">${le}</td>`).join("")}
                    </tr>`).join("")}
            </tbody>
          </table>
        </div>

        ${om(S)}
      `}
    `, (X = document.getElementById("cmp-diff-toggle")) == null || X.addEventListener("change", ($) => {
      k = $.target.checked, u();
    }), p.querySelectorAll(".cmp-slot-select").forEach(($) => {
      $.addEventListener("change", () => {
        const A = [];
        p.querySelectorAll(".cmp-slot-select").forEach((le) => {
          const Ie = Number(le.value);
          Ie && !A.includes(Ie) && A.push(Ie);
        }), qn(A), u();
      });
    }), p.querySelectorAll(".cmp-remove-btn").forEach(($) => {
      $.addEventListener("click", () => {
        const A = Number($.dataset.id);
        qn(en().filter((le) => le !== A)), u();
      });
    });
  };
  (h = document.getElementById("cmp-clear-btn")) == null || h.addEventListener("click", () => {
    rm(), u();
  }), await u();
}
async function dm(l) {
  if (!pt("individual_seller", "dealer", "admin")) {
    l.innerHTML = Ya("individual_seller, dealer, or admin");
    return;
  }
  l.innerHTML = `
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
  const p = async () => {
    const o = document.getElementById("seller-listings-root");
    try {
      const k = await K("/api/listings/mine");
      if (!k.items.length) {
        o.innerHTML = '<div class="state-box"><p>No listings submitted yet. Click "+ Submit Vehicle Listing" above.</p></div>';
        return;
      }
      o.innerHTML = `
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID &amp; Vehicle</th><th>Price</th><th>Listing State</th><th>Doc Review</th><th>Actions</th></tr></thead>
            <tbody>
              ${k.items.map(
        (f) => `
                <tr>
                  <td><a href="/listings/${f.id}" data-link><strong>#${f.id} ${m(f.vehicle.year)} ${m(f.vehicle.make)} ${m(f.vehicle.model)}</strong></a></td>
                  <td class="tabular">${_e(f.asking_price)}</td>
                  <td>${ot(f.listing_state)}</td>
                  <td>${ot(f.document_review_state)}</td>
                  <td class="flex-row">
                    ${f.listing_state === "approved" ? `<button type="button" class="btn btn-secondary btn-sm mod-own-btn" data-id="${f.id}" data-state="paused">Pause</button>` : ""}
                    ${f.listing_state === "paused" || f.listing_state === "rejected" ? `<button type="button" class="btn btn-secondary btn-sm mod-own-btn" data-id="${f.id}" data-state="pending_review">Resubmit</button>` : ""}
                    ${f.listing_state !== "sold" && f.listing_state !== "rejected" ? `<button type="button" class="btn btn-ghost btn-sm mod-own-btn" data-id="${f.id}" data-state="sold">Mark Sold</button>` : ""}
                  </td>
                </tr>`
      ).join("")}
            </tbody>
          </table>
        </div>`, o.querySelectorAll(".mod-own-btn").forEach((f) => {
        f.addEventListener("click", async () => {
          try {
            await K(`/api/listings/${f.dataset.id}/moderate`, {
              method: "PATCH",
              body: { listing_state: f.dataset.state }
            }), F(`Listing updated to ${f.dataset.state}.`, "success"), p();
          } catch (s) {
            F(s.message, "error");
          }
        });
      });
    } catch (k) {
      o.innerHTML = `<div class="alert alert-danger">${m(k.message)}</div>`;
    }
  };
  document.getElementById("btn-new-listing").addEventListener("click", () => {
    St("Submit Motorcycle Listing (Requires Admin Review)", `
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
        <div class="field"><label>City</label><input name="city" value="${m(me.user.city || "Pune")}" required/></div>
        <div class="field"><label>State</label><input name="state" value="${m(me.user.state || "Maharashtra")}" required/></div>
        <div class="field"><label>Masked Reg Prefix</label><input name="reg_prefix_masked" placeholder="e.g. MH-12-XX"/></div>
        <div class="field full"><label>Description</label><textarea name="description" required minlength="10" placeholder="Service history, ownership count, tyre condition..."></textarea></div>
        <div class="field"><label>Public Photo (JPG/PNG/WEBP)</label><input id="lst-photo" type="file" accept="image/jpeg,image/png,image/webp"/></div>
        <div class="field"><label>Private RC/Ownership Doc (Never Public)</label><input id="lst-priv" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Submit Listing</button></div>
      </form>
    `, (o) => {
      o.querySelector("#create-listing-form").addEventListener("submit", async (k) => {
        k.preventDefault();
        const f = new FormData(k.target);
        try {
          const s = [], u = [], h = o.querySelector("#lst-photo").files[0], g = o.querySelector("#lst-priv").files[0];
          h && s.push((await Mr(h, "public_listing", "listing")).file.id), g && u.push((await Mr(g, "private_doc", "listing")).file.id);
          const b = await K("/api/listings", {
            method: "POST",
            body: {
              category: f.get("category"),
              year: Number(f.get("year")),
              make: f.get("make"),
              model: f.get("model"),
              variant: f.get("variant") || null,
              odometer_km: Number(f.get("odometer_km")),
              fuel_type: f.get("fuel_type"),
              transmission: f.get("transmission"),
              asking_price: Number(f.get("asking_price")),
              city: f.get("city"),
              state: f.get("state"),
              reg_prefix_masked: f.get("reg_prefix_masked") || null,
              description: f.get("description"),
              gallery_file_ids: s,
              private_doc_file_ids: u
            }
          });
          bt(), F(`Listing #${b.listing.id} submitted (${b.listing.listing_state})!`, "success"), p();
        } catch (s) {
          F(s.message, "error");
        }
      });
    });
  }), await p();
}
async function um(l) {
  if (!pt("parts_seller", "admin")) {
    l.innerHTML = Ya("parts_seller or admin");
    return;
  }
  l.innerHTML = `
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
      <div class="field"><label>Seller Location</label><input name="location" required value="${m(me.user.city || "Pune")}"/></div>
      <div class="field" style="justify-content:center;"><label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="is_safety_critical" style="width:auto;"/> Safety-Critical Part</label></div>
      <div class="field full"><button type="submit" class="btn btn-primary">Publish Spare Part Listing</button></div>
    </form>
  `, document.getElementById("add-part-listing-form").addEventListener("submit", async (p) => {
    p.preventDefault();
    const o = new FormData(p.target);
    try {
      await K("/api/parts/listings", {
        method: "POST",
        body: {
          name: o.get("name"),
          category: o.get("category"),
          system_zone: o.get("system_zone"),
          brand: o.get("brand"),
          oem_number: o.get("oem_number") || null,
          condition: o.get("condition"),
          vehicle_category: o.get("vehicle_category"),
          fitment_make: o.get("fitment_make"),
          fitment_model: o.get("fitment_model"),
          fitment_confidence: o.get("fitment_confidence"),
          year_from: Number(o.get("year_from")),
          year_to: Number(o.get("year_to")),
          price: Number(o.get("price")),
          stock_qty: Number(o.get("stock_qty")),
          warranty_terms: o.get("warranty_terms"),
          return_terms: o.get("return_terms"),
          location: o.get("location"),
          is_safety_critical: o.get("is_safety_critical") === "on"
        }
      }), F("Part listing published!", "success"), p.target.reset();
    } catch (k) {
      F(k.message, "error");
    }
  });
}
async function pm(l) {
  if (!pt("inspector", "garage_partner", "admin")) {
    l.innerHTML = Ya("inspector, garage_partner, or admin");
    return;
  }
  let p;
  try {
    p = await K("/api/inspections/bookings?scope=assigned");
  } catch (k) {
    l.innerHTML = `<div class="alert alert-danger">${m(k.message)}</div>`;
    return;
  }
  l.innerHTML = `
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
          ${p.bookings.map(
    (k) => `
            <tr>
              <td>#${k.id}</td>
              <td>${m(k.year)} ${m(k.make)} ${m(k.model)}</td>
              <td>${m(k.location)}</td>
              <td>${ot(k.acceptance_state || "assigned")}</td>
              <td>${ot(k.status)}</td>
              <td><a href="/inspections?booking=${k.id}" data-link class="btn btn-secondary btn-sm">Open Checklist</a></td>
            </tr>`
  ).join("") || '<tr><td colspan="6" class="muted">No assignments currently queued for your account.</td></tr>'}
        </tbody>
      </table>
    </div>
    ${pt("garage_partner", "admin") ? `
      <form id="pv-service-form" class="card form-grid">
        <h2 class="h2 full">Log Provider-Verified Service Record (For Customer Garage Vehicle)</h2>
        <div class="field"><label>Garage Vehicle ID</label><input name="garage_vehicle_id" type="number" min="1" required/></div>
        <div class="field"><label>Date</label><input name="service_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
        <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="30000"/></div>
        <div class="field"><label>Workshop Name</label><input name="workshop_name" required value="${m(me.profiles.garage_partner ? me.profiles.garage_partner.workshop_name : me.user.full_name)}"/></div>
        <div class="field"><label>Total Cost (₹)</label><input name="total_cost" type="number" min="0" required value="3200"/></div>
        <div class="field full"><label>Verified Work Performed</label><textarea name="work_performed" required></textarea></div>
        <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Record Provider-Verified Service</button></div>
      </form>` : ""}
  `;
  const o = document.getElementById("pv-service-form");
  o && o.addEventListener("submit", async (k) => {
    k.preventDefault();
    const f = new FormData(k.target);
    try {
      await K(`/api/garage/vehicles/${f.get("garage_vehicle_id")}/services/provider-verified`, {
        method: "POST",
        body: {
          service_date: f.get("service_date"),
          odometer_km: Number(f.get("odometer_km")),
          workshop_name: f.get("workshop_name"),
          work_performed: f.get("work_performed"),
          total_cost: Number(f.get("total_cost"))
        }
      }), F("Provider-verified service record saved!", "success"), k.target.reset();
    } catch (s) {
      F(s.message, "error");
    }
  });
}
async function mm(l) {
  if (!pt("admin")) {
    l.innerHTML = Ya("admin");
    return;
  }
  let p = "listings";
  l.innerHTML = `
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
  const o = async () => {
    try {
      const f = (await K("/api/admin/overview")).overview;
      document.getElementById("admin-kpis").innerHTML = `
        <div class="kpi-card"><div class="kpi-label">Total Users</div><div class="kpi-value">${f.total_users}</div></div>
        <div class="kpi-card"><div class="kpi-label">Pending Listings</div><div class="kpi-value">${f.listings_by_state.pending_review || 0}</div></div>
        <div class="kpi-card"><div class="kpi-label">Pending Verifications</div><div class="kpi-value">${f.pending_verifications}</div></div>
        <div class="kpi-card"><div class="kpi-label">Simulated Orders</div><div class="kpi-value">${f.simulated_orders_count} (${_e(f.simulated_gross_volume)})</div></div>
        <div class="kpi-card"><div class="kpi-label">Open Complaints</div><div class="kpi-value">${f.open_complaints}</div></div>
      `;
    } catch (f) {
      document.getElementById("admin-kpis").innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${m(f.message)}</div>`;
    }
  }, k = async () => {
    const f = document.getElementById("admin-tab-body");
    f.innerHTML = '<div class="spinner"></div>';
    try {
      if (p === "listings") {
        const s = await K("/api/admin/listings");
        f.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Listing</th><th>Seller</th><th>Price</th><th>State</th><th>Docs</th><th>Actions</th></tr></thead>
              <tbody>
                ${s.items.map(
          (u) => `
                  <tr>
                    <td><a href="/listings/${u.id}" data-link>#${u.id} ${m(u.vehicle.year)} ${m(u.vehicle.make)} ${m(u.vehicle.model)}</a></td>
                    <td>${m(u.seller.display_name)}</td>
                    <td class="tabular">${_e(u.asking_price)}</td>
                    <td>${ot(u.listing_state)}</td>
                    <td>${ot(u.document_review_state)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-lst-btn" data-id="${u.id}" data-state="approved" data-doc="reviewed">Approve + Docs Reviewed</button>
                      <button type="button" class="btn btn-danger btn-sm adm-lst-btn" data-id="${u.id}" data-state="rejected" data-doc="flagged">Reject</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-lst-btn" data-id="${u.id}" data-state="paused">Pause</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, f.querySelectorAll(".adm-lst-btn").forEach((u) => {
          u.addEventListener("click", async () => {
            try {
              await K(`/api/listings/${u.dataset.id}/moderate`, {
                method: "PATCH",
                body: {
                  listing_state: u.dataset.state,
                  document_review_state: u.dataset.doc || null,
                  review_notes: `Admin set state=${u.dataset.state}`
                }
              }), F(`Listing #${u.dataset.id} -> ${u.dataset.state}`, "success"), await o(), k();
            } catch (h) {
              F(h.message, "error");
            }
          });
        });
      } else if (p === "inspections") {
        const [s, u] = await Promise.all([
          K("/api/inspections/bookings?scope=all"),
          K("/api/inspections/workforce")
        ]), h = [
          ...u.inspectors.map((g) => ({ id: g.id, type: "inspector", label: `[Inspector] ${g.full_name} (${g.city || "Any"})` })),
          ...u.garage_partners.map((g) => ({ id: g.id, type: "garage_partner", label: `[Garage] ${g.workshop_name} (${g.city || "Any"})` }))
        ];
        f.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Booking</th><th>Vehicle &amp; Customer</th><th>Status</th><th>Assign Inspector / Partner</th><th>Report Review</th></tr></thead>
              <tbody>
                ${s.bookings.map(
          (g) => `
                  <tr>
                    <td><a href="/inspections?booking=${g.id}" data-link>#${g.id}</a></td>
                    <td>${m(g.year)} ${m(g.make)} ${m(g.model)}<div class="small-text muted">${m(g.customer_name)} • ${m(g.location)}</div></td>
                    <td>${ot(g.status)}</td>
                    <td>
                      <div class="flex-row">
                        <select class="wf-select" data-bid="${g.id}">
                          ${h.map((b) => `<option value="${b.id}:${b.type}">${m(b.label)}</option>`).join("")}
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
          </div>`, f.querySelectorAll(".adm-assign-btn").forEach((g) => {
          g.addEventListener("click", async () => {
            const b = f.querySelector(`.wf-select[data-bid="${g.dataset.bid}"]`);
            if (!b || !b.value) {
              F("No inspector or garage partner available to assign.", "error");
              return;
            }
            const [v, S] = b.value.split(":");
            try {
              await K(`/api/inspections/bookings/${g.dataset.bid}/assign`, {
                method: "POST",
                body: { assignee_user_id: Number(v), assignee_type: S }
              }), F(`Booking #${g.dataset.bid} assigned!`, "success"), k();
            } catch (_) {
              F(_.message, "error");
            }
          });
        }), f.querySelectorAll(".adm-rev-btn").forEach((g) => {
          g.addEventListener("click", async () => {
            try {
              await K(`/api/inspections/bookings/${g.dataset.bid}/review`, {
                method: "POST",
                body: { review_status: g.dataset.status, review_notes: `Admin review decision: ${g.dataset.status}` }
              }), F(`Report #${g.dataset.bid} marked ${g.dataset.status}!`, "success"), k();
            } catch (b) {
              F(b.message, "error");
            }
          });
        });
      } else if (p === "verifications") {
        const s = await K("/api/admin/verifications");
        f.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Badge Type</th><th>Evidence</th><th>Status</th><th>Decision</th></tr></thead>
              <tbody>
                ${s.verifications.map(
          (u) => `
                  <tr>
                    <td><strong>${m(u.user_name)}</strong><div class="small-text muted">${m(u.user_email)}</div></td>
                    <td>${He(u.badge_type.replaceAll("_", " "), "info", "•")}</td>
                    <td class="small-text">${m(u.evidence_note || "")} ${u.evidence_url ? `<a href="${m(u.evidence_url)}" target="_blank">[File]</a>` : ""}</td>
                    <td>${ot(u.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-ver-btn" data-id="${u.id}" data-status="approved">Approve</button>
                      <button type="button" class="btn btn-danger btn-sm adm-ver-btn" data-id="${u.id}" data-status="rejected">Reject</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, f.querySelectorAll(".adm-ver-btn").forEach((u) => {
          u.addEventListener("click", async () => {
            try {
              await K(`/api/admin/verifications/${u.dataset.id}`, {
                method: "PATCH",
                body: { status: u.dataset.status, review_notes: `Reviewed by admin (${u.dataset.status})` }
              }), F("Verification decision saved!", "success"), await o(), k();
            } catch (h) {
              F(h.message, "error");
            }
          });
        });
      } else if (p === "users") {
        const s = await K("/api/admin/users");
        f.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Roles</th><th>Verified Badges</th><th>Manage Roles</th></tr></thead>
              <tbody>
                ${s.users.map(
          (u) => `
                  <tr>
                    <td><strong>${m(u.full_name)}</strong><div class="small-text muted">${m(u.email)}</div></td>
                    <td>${u.roles.map((h) => He(h, "info", "•")).join(" ")}</td>
                    <td>${u.verified_badges.map((h) => He(h, "success", "✓")).join(" ") || "—"}</td>
                    <td>
                      <button type="button" class="btn btn-secondary btn-sm adm-role-btn" data-uid="${u.id}" data-roles="${m(u.roles.join(","))}" data-active="${u.is_active}">Edit Roles</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, f.querySelectorAll(".adm-role-btn").forEach((u) => {
          u.addEventListener("click", () => {
            const h = u.dataset.roles.split(","), g = ["customer", "individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin"];
            St(`Manage Roles for User #${u.dataset.uid}`, `
              <form id="adm-role-form" class="stack">
                ${g.map(
              (b) => `<label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="roles" value="${b}" ${h.includes(b) ? "checked" : ""} style="width:auto;"/> ${b}</label>`
            ).join("")}
                <label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="is_active" ${u.dataset.active === "true" ? "checked" : ""} style="width:auto;"/> Account Active</label>
                <button type="submit" class="btn btn-primary btn-sm">Save Roles</button>
              </form>
            `, (b) => {
              b.querySelector("#adm-role-form").addEventListener("submit", async (v) => {
                v.preventDefault();
                const S = Array.from(b.querySelectorAll('input[name="roles"]:checked')).map((R) => R.value), _ = b.querySelector('input[name="is_active"]').checked;
                try {
                  await K(`/api/admin/users/${u.dataset.uid}/roles`, {
                    method: "PATCH",
                    body: { roles: S, is_active: _ }
                  }), bt(), F("User roles updated!", "success"), k();
                } catch (R) {
                  F(R.message, "error");
                }
              });
            });
          });
        });
      } else if (p === "complaints") {
        const s = await K("/api/admin/complaints");
        f.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>ID &amp; Target</th><th>Reporter</th><th>Reason &amp; Details</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${s.complaints.map(
          (u) => `
                  <tr>
                    <td>#${u.id} (${m(u.target_type)} #${u.target_id})</td>
                    <td>${m(u.reporter_name)}</td>
                    <td><strong>${m(u.reason)}</strong><div class="small-text muted">${m(u.details)}</div></td>
                    <td>${ot(u.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-comp-btn" data-id="${u.id}" data-status="resolved">Resolve</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-comp-btn" data-id="${u.id}" data-status="dismissed">Dismiss</button>
                    </td>
                  </tr>`
        ).join("") || '<tr><td colspan="5" class="muted">No complaints filed.</td></tr>'}
              </tbody>
            </table>
          </div>`, f.querySelectorAll(".adm-comp-btn").forEach((u) => {
          u.addEventListener("click", async () => {
            try {
              await K(`/api/admin/complaints/${u.dataset.id}`, {
                method: "PATCH",
                body: { status: u.dataset.status, resolution_notes: `Admin marked ${u.dataset.status}` }
              }), F("Complaint updated!", "success"), await o(), k();
            } catch (h) {
              F(h.message, "error");
            }
          });
        });
      } else if (p === "settings") {
        const [s, u] = await Promise.all([K("/api/admin/settings"), K("/api/orders?scope=all")]), h = Object.fromEntries(s.settings.map((g) => [g.key, g.value]));
        f.innerHTML = `
          <form id="adm-settings-form" class="card form-grid section-block">
            <h2 class="h3 full">Configurable Prototype Pricing &amp; Commission Rates</h2>
            <div class="field"><label>Platform Title</label><input name="platform_title" value="${m(h.platform_title || "")}" /></div>
            <div class="field"><label>Bike PPI Fee (₹)</label><input name="inspection_fee_bike" type="number" value="${m(h.inspection_fee_bike || 699)}" /></div>
            <div class="field"><label>Parts Commission Rate (0-0.5)</label><input name="parts_commission_rate" type="number" step="0.01" value="${m(h.parts_commission_rate || 0.05)}" /></div>
            <div class="field"><label>Inspection Commission Rate (0-0.5)</label><input name="inspection_commission_rate" type="number" step="0.01" value="${m(h.inspection_commission_rate || 0.15)}" /></div>
            <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Save Configuration</button></div>
          </form>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Simulated Order</th><th>Gross</th><th>Commission</th><th>Settlement</th><th>Action</th></tr></thead>
              <tbody>
                ${u.orders.map(
          (g) => `
                  <tr>
                    <td>#${g.id} • ${m(g.item_summary)}</td>
                    <td class="tabular">${_e(g.total_amount)}</td>
                    <td class="tabular">${_e(g.commission_amount)} (${Math.round(g.commission_rate * 100)}%)</td>
                    <td>${g.commission_record ? ot(g.commission_record.settlement_status) : "—"}</td>
                    <td>${g.commission_record && g.commission_record.settlement_status === "simulated_pending" ? `<button type="button" class="btn btn-secondary btn-sm adm-settle-btn" data-cid="${g.commission_record.id}">Mark Simulated Settled</button>` : "—"}</td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, f.querySelector("#adm-settings-form").addEventListener("submit", async (g) => {
          g.preventDefault();
          const b = new FormData(g.target);
          try {
            await K("/api/admin/settings", {
              method: "PUT",
              body: {
                platform_title: b.get("platform_title"),
                inspection_fee_bike: Number(b.get("inspection_fee_bike")),
                parts_commission_rate: Number(b.get("parts_commission_rate")),
                inspection_commission_rate: Number(b.get("inspection_commission_rate"))
              }
            }), await ur(), F("Platform settings updated!", "success");
          } catch (v) {
            F(v.message, "error");
          }
        }), f.querySelectorAll(".adm-settle-btn").forEach((g) => {
          g.addEventListener("click", async () => {
            try {
              await K(`/api/admin/commissions/${g.dataset.cid}/settle`, { method: "POST" }), F("Simulated settlement recorded!", "success"), k();
            } catch (b) {
              F(b.message, "error");
            }
          });
        });
      } else if (p === "audit") {
        const s = await K("/api/admin/audit-logs");
        f.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Target</th><th>Metadata</th></tr></thead>
              <tbody>
                ${s.audit_logs.map(
          (u) => `
                  <tr>
                    <td class="small-text">${pn(u.created_at)}</td>
                    <td>${m(u.actor_name || "System")} (${m(u.actor_role || "")})</td>
                    <td><code>${m(u.action)}</code></td>
                    <td>${m(u.target_type)} ${u.target_id ? `#${u.target_id}` : ""}</td>
                    <td class="small-text muted">${m(JSON.stringify(u.metadata))}</td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`;
      }
    } catch (s) {
      f.innerHTML = `<div class="alert alert-danger">${m(s.message)}</div>`;
    }
  };
  l.querySelectorAll(".tab-btn").forEach((f) => {
    f.addEventListener("click", () => {
      l.querySelectorAll(".tab-btn").forEach((s) => s.classList.remove("active")), f.classList.add("active"), p = f.dataset.tab, k();
    });
  }), await o(), await k();
}
async function fm(l) {
  if (!me.user) {
    l.innerHTML = Wt(
      "Sign in to access My Garage",
      "Manage your motorcycles, service records, maintenance reminders, fuel/repair expenses, RC/Insurance/PUC documents, and shareable resale summaries.",
      '<a href="/account" data-link class="btn btn-primary">Sign In / Register</a>'
    );
    return;
  }
  l.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Ownership &amp; Maintenance</span>
        <h1 class="h1" style="margin-top:10px;">My Bike Garage</h1>
        <p class="muted">Complete motorcycle ownership dashboard: bike health, service history, parts replacements, reminders, expenses &amp; documents.</p>
      </div>
      <button type="button" id="btn-add-garage-vehicle" class="btn btn-primary">+ Add Motorcycle to Garage</button>
    </div>
    <div id="garage-root"><div class="state-box"><div class="spinner"></div><p>Loading your vehicles...</p></div></div>
  `;
  let p = null;
  const o = async () => {
    const k = document.getElementById("garage-root");
    try {
      const f = await K("/api/garage/vehicles");
      if (!f.vehicles.length) {
        k.innerHTML = Wt("Your garage is empty", "Add an existing motorcycle you own (or add any bike from the marketplace).");
        return;
      }
      (!p || !f.vehicles.some((v) => v.garage_vehicle.id === p)) && (p = f.vehicles[0].garage_vehicle.id);
      const s = f.vehicles.find((v) => v.garage_vehicle.id === p), u = s.garage_vehicle, h = s.vehicle, g = s.ownership_cost, b = s.health_summary;
      k.innerHTML = `
        <div class="flex-row section-block">
          ${f.vehicles.map((v) => {
        const S = v.garage_vehicle, _ = v.vehicle;
        return `<button type="button" class="btn ${S.id === p ? "btn-primary" : "btn-secondary"} btn-sm garage-tab" data-id="${S.id}">
                ${m(S.nickname || `${_.year} ${_.make} ${_.model}`)}
              </button>`;
      }).join("")}
        </div>

        <div class="card section-block">
          <div class="flex-between">
            <div>
              <h2 class="h2">${m(h.year)} ${m(h.make)} ${m(h.model)} ${m(h.variant || "")}</h2>
              <p class="small-text muted tabular">
                Odometer: ${It(u.current_odometer)} • ${m(h.fuel_type)} • ${m(h.transmission)} • Source: ${m(u.acquired_source)}
              </p>
            </div>
            <div class="flex-row">
              ${ot(b.status)}
              <a href="/parts?garage_vehicle_id=${u.id}" data-link class="btn btn-primary btn-sm">⚙ Find Compatible Parts</a>
              <button type="button" id="btn-share-summary" class="btn btn-secondary btn-sm">🔗 ${u.share_enabled ? "Resale Share Link" : "Enable Resale Summary"}</button>
            </div>
          </div>

          <div class="kpi-grid" style="margin-top:14px;">
            <div class="kpi-card">
              <div class="kpi-label">Total Ownership Cost</div>
              <div class="kpi-value">${_e(g.total_cost_of_ownership)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Services &amp; Parts</div>
              <div class="kpi-value">${_e(g.service_total + g.standalone_replacement_total)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Expenses Logged</div>
              <div class="kpi-value">${_e(g.expense_total)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Reminders &amp; Doc Alerts</div>
              <div class="kpi-value">${b.overdue_reminders + b.due_soon_reminders + b.expiring_or_expired_docs}</div>
            </div>
          </div>
          ${u.share_enabled && u.share_token ? `
            <div class="alert alert-info small-text" style="margin-top:12px;">
              <strong>Sanitized Resale Summary Link Active:</strong>
              <a href="/garage/shared/${m(u.share_token)}" data-link>/garage/shared/${m(u.share_token)}</a>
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
            ${s.services.length ? `
              <div class="stack">
                ${s.services.map(
        (v) => `
                  <div style="border-top:1px solid var(--border);padding-top:8px;">
                    <div class="flex-between">
                      <strong>${pn(v.service_date)} • ${m(v.workshop_name)}</strong>
                      <span>${He(v.record_source === "provider_verified" ? "Provider Verified" : "User Entered", v.record_source === "provider_verified" ? "success" : "info", v.record_source === "provider_verified" ? "✓" : "✎")}</span>
                    </div>
                    <div class="small-text">${m(v.work_performed)}</div>
                    <div class="small-text muted tabular">${It(v.odometer_km)} • Cost: ${_e(v.total_cost)}</div>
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
              ${s.reminders.map(
        (v) => `
                <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                  <div>
                    <strong>${m(v.title)}</strong>
                    <div class="small-text muted">
                      ${v.due_date ? `Due: ${pn(v.due_date)}` : ""}
                      ${v.due_odometer ? `• ${It(v.due_odometer)}` : ""}
                      (${m(v.source)})
                    </div>
                  </div>
                  <div class="flex-row">
                    ${ot(v.computed_status)}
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
            ${am(g.expense_by_category)}
            <div class="stack" style="margin-top:10px;">
              ${s.expenses.slice(0, 5).map(
        (v) => `
                <div class="flex-between small-text" style="border-top:1px solid var(--border);padding-top:6px;">
                  <span>${pn(v.expense_date)} • <strong>${m(v.category)}</strong> — ${m(v.description || "")}</span>
                  <strong class="tabular">${_e(v.amount)}</strong>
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
            ${s.documents.length ? `
              <div class="stack">
                ${s.documents.map(
        (v) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                    <div>
                      <strong>[${m(v.doc_type.toUpperCase())}] ${m(v.title)}</strong>
                      <div class="small-text muted">Ref: ${m(v.doc_number_masked || "—")} • Expiry: ${pn(v.expiry_date)}</div>
                    </div>
                    <div class="flex-row">
                      ${ot(v.expiry_status)}
                      ${v.file_url ? `<a href="${m(v.file_url)}" target="_blank" class="btn btn-ghost btn-sm">Open</a>` : ""}
                    </div>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No documents stored yet.</p>'}

            <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;"/>
            <div class="card-header">
              <h3 class="h3">Parts Replacement Tracker</h3>
              <button type="button" id="btn-add-replacement" class="btn btn-secondary btn-sm">+ Log Part</button>
            </div>
            ${s.replacements.length ? `
              <div class="stack small-text">
                ${s.replacements.map(
        (v) => `
                  <div class="flex-between">
                    <span>${pn(v.replaced_date)} • <strong>${m(v.part_name)}</strong> (${m(v.part_type)})</span>
                    <span>${_e(v.cost)}</span>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No part replacements tracked yet.</p>'}
          </div>
        </div>
      `, k.querySelectorAll(".garage-tab").forEach((v) => {
        v.addEventListener("click", () => {
          p = Number(v.dataset.id), o();
        });
      }), k.querySelectorAll(".complete-rem-btn").forEach((v) => {
        v.addEventListener("click", async () => {
          try {
            await K(`/api/garage/reminders/${v.dataset.id}`, {
              method: "PATCH",
              body: { status: "completed" }
            }), F("Reminder marked completed!", "success"), o();
          } catch (S) {
            F(S.message, "error");
          }
        });
      }), document.getElementById("btn-share-summary").addEventListener("click", async () => {
        try {
          const v = await K(`/api/garage/vehicles/${u.id}/share?enabled=${!u.share_enabled}`, { method: "POST" });
          F(v.share_enabled ? "Resale summary sharing enabled." : "Sharing disabled.", "success"), o();
        } catch (v) {
          F(v.message, "error");
        }
      }), document.getElementById("btn-add-service").addEventListener("click", () => {
        St("Log Service Record", `
          <form id="g-svc-form" class="form-grid">
            <div class="field"><label>Date</label><input name="service_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${u.current_odometer}"/></div>
            <div class="field"><label>Workshop Name</label><input name="workshop_name" required placeholder="e.g. Authorized Service / Local Garage"/></div>
            <div class="field"><label>Total Cost (₹)</label><input name="total_cost" type="number" required min="0" value="4500"/></div>
            <div class="field full"><label>Work Performed</label><textarea name="work_performed" required placeholder="Engine oil change, filter replacement, brake cleaning"></textarea></div>
            <div class="field"><label>Replaced Part Name (optional)</label><input name="replaced_part_name" placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Part Type</label><select name="replaced_part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Service Entry</button></div>
          </form>
        `, (v) => {
          v.querySelector("#g-svc-form").addEventListener("submit", async (S) => {
            S.preventDefault();
            const _ = new FormData(S.target);
            try {
              await K(`/api/garage/vehicles/${u.id}/services`, {
                method: "POST",
                body: {
                  service_date: _.get("service_date"),
                  odometer_km: Number(_.get("odometer_km")),
                  workshop_name: _.get("workshop_name"),
                  work_performed: _.get("work_performed"),
                  total_cost: Number(_.get("total_cost")),
                  replaced_part_name: _.get("replaced_part_name") || null,
                  replaced_part_type: _.get("replaced_part_type")
                }
              }), bt(), F("Service entry saved!", "success"), o();
            } catch (R) {
              F(R.message, "error");
            }
          });
        });
      }), document.getElementById("btn-add-expense").addEventListener("click", () => {
        St("Log Vehicle Expense", `
          <form id="g-exp-form" class="form-grid">
            <div class="field"><label>Date</label><input name="expense_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Category</label><select name="category"><option value="fuel">Fuel</option><option value="repair">Repair</option><option value="maintenance">Maintenance</option><option value="insurance">Insurance</option><option value="accessory">Accessory</option><option value="tax_fee">Tax / Fee</option></select></div>
            <div class="field"><label>Amount (₹)</label><input name="amount" type="number" required min="1" value="2000"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" value="${u.current_odometer}"/></div>
            <div class="field full"><label>Description</label><input name="description" placeholder="e.g. Full tank petrol / Insurance renewal"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Expense</button></div>
          </form>
        `, (v) => {
          v.querySelector("#g-exp-form").addEventListener("submit", async (S) => {
            S.preventDefault();
            const _ = new FormData(S.target);
            try {
              await K(`/api/garage/vehicles/${u.id}/expenses`, {
                method: "POST",
                body: {
                  expense_date: _.get("expense_date"),
                  category: _.get("category"),
                  amount: Number(_.get("amount")),
                  odometer_km: _.get("odometer_km") ? Number(_.get("odometer_km")) : null,
                  description: _.get("description") || null
                }
              }), bt(), F("Expense logged!", "success"), o();
            } catch (R) {
              F(R.message, "error");
            }
          });
        });
      }), document.getElementById("btn-add-reminder").addEventListener("click", () => {
        St("Add Maintenance Reminder", `
          <form id="g-rem-form" class="form-grid">
            <div class="field full"><label>Title</label><input name="title" required placeholder="e.g. Coolant Flush & Belt Check"/></div>
            <div class="field"><label>Category</label><input name="category" required value="maintenance"/></div>
            <div class="field"><label>Due Date</label><input name="due_date" type="date"/></div>
            <div class="field"><label>Due Odometer (km)</label><input name="due_odometer" type="number" value="${u.current_odometer + 5e3}"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Create Reminder</button></div>
          </form>
        `, (v) => {
          v.querySelector("#g-rem-form").addEventListener("submit", async (S) => {
            S.preventDefault();
            const _ = new FormData(S.target);
            try {
              await K(`/api/garage/vehicles/${u.id}/reminders`, {
                method: "POST",
                body: {
                  title: _.get("title"),
                  category: _.get("category"),
                  due_date: _.get("due_date") || null,
                  due_odometer: _.get("due_odometer") ? Number(_.get("due_odometer")) : null
                }
              }), bt(), F("Reminder added!", "success"), o();
            } catch (R) {
              F(R.message, "error");
            }
          });
        });
      }), document.getElementById("btn-add-doc").addEventListener("click", () => {
        St("Upload Private Vehicle Document", `
          <form id="g-doc-form" class="form-grid">
            <div class="field"><label>Document Type</label><select name="doc_type"><option value="rc">RC</option><option value="insurance">Insurance</option><option value="puc">PUC</option><option value="service_bill">Service Bill</option><option value="warranty">Warranty</option></select></div>
            <div class="field"><label>Title</label><input name="title" required placeholder="e.g. Comprehensive Motor Policy"/></div>
            <div class="field"><label>Masked Ref #</label><input name="doc_number_masked" placeholder="e.g. POL-****-9921"/></div>
            <div class="field"><label>Expiry Date</label><input name="expiry_date" type="date"/></div>
            <div class="field full"><label>Attachment (PDF/JPG/PNG, strictly private)</label><input id="doc-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Document</button></div>
          </form>
        `, (v) => {
          v.querySelector("#g-doc-form").addEventListener("submit", async (S) => {
            S.preventDefault();
            const _ = new FormData(S.target), R = v.querySelector("#doc-file-input");
            try {
              let D = null;
              R.files && R.files[0] && (D = (await Mr(R.files[0], "garage_doc", "garage_vehicle", u.id)).file.id), await K(`/api/garage/vehicles/${u.id}/documents`, {
                method: "POST",
                body: {
                  doc_type: _.get("doc_type"),
                  title: _.get("title"),
                  doc_number_masked: _.get("doc_number_masked") || null,
                  expiry_date: _.get("expiry_date") || null,
                  file_id: D
                }
              }), bt(), F("Private document saved!", "success"), o();
            } catch (D) {
              F(D.message, "error");
            }
          });
        });
      }), document.getElementById("btn-add-replacement").addEventListener("click", () => {
        St("Log Replaced Part", `
          <form id="g-rep-form" class="form-grid">
            <div class="field"><label>Part Name</label><input name="part_name" required placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Brand</label><input name="brand" placeholder="e.g. Bosch, OEM"/></div>
            <div class="field"><label>Part Type</label><select name="part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field"><label>Date</label><input name="replaced_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${u.current_odometer}"/></div>
            <div class="field"><label>Cost (₹)</label><input name="cost" type="number" required min="0" value="1800"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Replacement</button></div>
          </form>
        `, (v) => {
          v.querySelector("#g-rep-form").addEventListener("submit", async (S) => {
            S.preventDefault();
            const _ = new FormData(S.target);
            try {
              await K(`/api/garage/vehicles/${u.id}/replacements`, {
                method: "POST",
                body: {
                  part_name: _.get("part_name"),
                  brand: _.get("brand") || null,
                  part_type: _.get("part_type"),
                  replaced_date: _.get("replaced_date"),
                  odometer_km: Number(_.get("odometer_km")),
                  cost: Number(_.get("cost"))
                }
              }), bt(), F("Replacement logged!", "success"), o();
            } catch (R) {
              F(R.message, "error");
            }
          });
        });
      });
    } catch (f) {
      k.innerHTML = `<div class="alert alert-danger">${m(f.message)}</div>`;
    }
  };
  document.getElementById("btn-add-garage-vehicle").addEventListener("click", () => {
    St("Add Motorcycle to My Garage", `
      <form id="add-gv-form" class="form-grid">
        <input type="hidden" name="category" value="bike" />
        <div class="field"><label>Category</label><input value="Motorcycle (2-Wheeler)" disabled/></div>
        <div class="field"><label>Year</label><input name="year" type="number" min="1980" max="2027" value="2022" required/></div>
        <div class="field"><label>Make</label><input name="make" required placeholder="e.g. KTM, Royal Enfield"/></div>
        <div class="field"><label>Model</label><input name="model" required placeholder="e.g. 390 Duke, Classic 350"/></div>
        <div class="field"><label>Variant</label><input name="variant" placeholder="e.g. BS6 Quickshifter+"/></div>
        <div class="field"><label>Current Odometer (km)</label><input name="current_odometer" type="number" min="0" value="8500" required/></div>
        <div class="field"><label>Fuel</label><input name="fuel_type" value="Petrol" required/></div>
        <div class="field"><label>Transmission</label><input name="transmission" value="Manual" required/></div>
        <div class="field"><label>Purchase Price (₹, optional)</label><input name="purchase_price" type="number" min="0"/></div>
        <div class="field"><label>Nickname (optional)</label><input name="nickname" placeholder="e.g. Daily Commuter"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Add Vehicle &amp; Generate Smart Reminders</button></div>
      </form>
    `, (k) => {
      k.querySelector("#add-gv-form").addEventListener("submit", async (f) => {
        f.preventDefault();
        const s = new FormData(f.target);
        try {
          p = (await K("/api/garage/vehicles", {
            method: "POST",
            body: {
              category: s.get("category"),
              year: Number(s.get("year")),
              make: s.get("make"),
              model: s.get("model"),
              variant: s.get("variant") || null,
              current_odometer: Number(s.get("current_odometer")),
              fuel_type: s.get("fuel_type"),
              transmission: s.get("transmission"),
              purchase_price: s.get("purchase_price") ? Number(s.get("purchase_price")) : null,
              nickname: s.get("nickname") || null
            }
          })).garage_vehicle.id, bt(), F("Vehicle added with smart maintenance reminders!", "success"), o();
        } catch (u) {
          F(u.message, "error");
        }
      });
    });
  }), await o();
}
async function vm(l, p) {
  l.innerHTML = '<div class="state-box"><div class="spinner"></div><p>Loading shared resale summary...</p></div>';
  try {
    const o = await K(`/api/garage/shared/${encodeURIComponent(p)}`), k = o.vehicle;
    l.innerHTML = `
      <div class="section-block">
        <h1 class="h1">Resale-Preparation Service Summary</h1>
        <p class="alert alert-info small-text">${m(o.privacy_notice)}</p>
      </div>
      <div class="card section-block">
        <h2 class="h2">${m(k.year)} ${m(k.make)} ${m(k.model)} ${m(k.variant || "")} (${m(k.category.toUpperCase())})</h2>
        <p class="muted">Current Odometer: ${It(o.current_odometer)} • Fuel: ${m(k.fuel_type)} • Transmission: ${m(k.transmission)}</p>
      </div>
      <div class="grid grid-2">
        <div class="card">
          <h3 class="h3">Recorded Service History (${o.services.length})</h3>
          ${o.services.map(
      (f) => `
            <div style="border-top:1px solid var(--border);padding:8px 0;">
              <div class="flex-between">
                <strong>${pn(f.service_date)} • ${m(f.workshop_name)}</strong>
                ${He(f.record_source === "provider_verified" ? "Provider Verified" : "User Entered", f.record_source === "provider_verified" ? "success" : "info", "•")}
              </div>
              <div class="small-text">${m(f.work_performed)} (${It(f.odometer_km)})</div>
            </div>`
    ).join("") || '<p class="small-text muted">No services logged.</p>'}
        </div>
        <div class="card">
          <h3 class="h3">Parts Replaced (${o.replacements.length})</h3>
          ${o.replacements.map(
      (f) => `
            <div style="border-top:1px solid var(--border);padding:8px 0;" class="small-text">
              <strong>${m(f.part_name)}</strong> (${m(f.part_type)}) — ${pn(f.replaced_date)} at ${It(f.odometer_km)}
            </div>`
    ).join("") || '<p class="small-text muted">No part replacements logged.</p>'}
        </div>
      </div>
    `;
  } catch (o) {
    l.innerHTML = `<div class="alert alert-danger">${m(o.message)}</div>`;
  }
}
const Md = /* @__PURE__ */ new WeakMap();
function iu(l, p) {
  if (!l) return null;
  let o = Md.get(l);
  return o || (o = Jd.createRoot(l), Md.set(l, o)), o.render(p), o;
}
const Ld = typeof window > "u" ? he.useEffect : he.useLayoutEffect, hm = 0.25, gm = 0.8, ym = 6, Nd = 4e3, Pd = 0.7, jd = 0.45, Rd = Math.sqrt(Math.PI) / 2, ft = (l, p, o) => Math.min(o, Math.max(p, l)), Al = (l) => typeof l == "number" ? `${l}px` : l ?? void 0, Td = (l) => {
  const p = Math.abs(l), o = 1 / (1 + 0.3275911 * p), k = 1 - ((((1.061405429 * o - 1.453152027) * o + 1.421413741) * o - 0.284496736) * o + 0.254829592) * o * Math.exp(-p * p);
  return l < 0 ? -k : k;
}, Id = (l) => l < 0.5 ? 4 * l * l * l : 1 - Math.pow(-2 * l + 2, 3) / 2, bm = (l) => 1 - Math.pow(1 - l, 3), Ad = (l) => l * l * l * (l * (l * 6 - 15) + 10), km = (l, p) => {
  const o = ft(l, 0, 0.5) * 100;
  if (o <= 0) return;
  const k = [];
  for (let f = 0; f <= 12; f++)
    k.push(`rgba(0,0,0,${Ad(f / 12).toFixed(4)}) ${(o * f / 12).toFixed(3)}%`);
  for (let f = 12; f >= 0; f--)
    k.push(`rgba(0,0,0,${Ad(f / 12).toFixed(4)}) ${(100 - o * f / 12).toFixed(3)}%`);
  return `linear-gradient(${p ? "to bottom" : "to right"}, ${k.join(", ")})`;
}, _m = (l, p) => {
  const o = l * Math.PI / 180, k = p * Math.PI / 180, f = Math.cos(o), s = Math.sin(o), u = Math.cos(k), h = Math.sin(k);
  return [u, 0, h, s * h, f, -s * u, -f * h, s, f * u];
}, Dl = (l, p, o, k) => {
  const f = l[8] * p - l[2] * o - l[5] * k;
  if (f <= 1e-6) return null;
  const s = l[8] * p / f;
  if (s <= 0) return null;
  const u = s * o, h = s * k, g = p * (1 - s);
  return [l[0] * u + l[3] * h + l[6] * g, l[1] * u + l[4] * h + l[7] * g];
}, Dd = (l, p, o, k) => {
  const f = p / (p - (l[6] * o + l[7] * k));
  return [(l[0] * o + l[1] * k) * f, (l[3] * o + l[4] * k) * f];
}, wm = (l, p, o, k) => {
  var ee;
  const f = typeof window.matchMedia == "function" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null, s = {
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
    introDone: !o.current.intro,
    itemMode: !1,
    active: null,
    raf: 0,
    last: 0,
    reduced: !!(f != null && f.matches),
    destroyed: !1
  }, u = () => {
    const M = [];
    Array.from(p.children).forEach((I, x) => {
      Array.from(I.children).forEach((B, te) => {
        M.push({
          el: B,
          copy: x,
          index: te,
          content: B.children[0] || null,
          tip: B.children[1] || null,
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
    }), s.items = M, s.active = null;
  }, h = () => {
    for (const M of s.items)
      M.el.style.transform = "", M.el.style.opacity = "", M.el.style.visibility = "", M.el.style.zIndex = "", M.content && (M.content.style.transform = ""), M.tip && (M.tip.style.transform = ""), M.t = M.o = M.v = M.z = M.s = M.p = "";
  }, g = () => {
    const M = o.current, I = s.length, x = s.period, B = s.crossMax, te = s.sizeMax, we = ft(M.bend, -1, 1), Y = {
      mode: M.layout,
      shift: 0,
      uMin: -I / 2 - te,
      uMax: I / 2 + te,
      lead: 0,
      focus: ft(M.focus, 0, 1) * 0.9,
      focusSigma: Math.max(40, I * 0.18),
      magnify: ft(M.magnify, 0, 1),
      magSigma: Math.max(B * 1.4, s.pitch * 1.1),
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
    let Se = M.scaleOnHover ? B * 0.1 : 0;
    const Me = (1 + Y.focus) * (1 + Y.magnify) - 1;
    if (Y.mode === "wave")
      Y.amp = we * (B * 0.6 + I * 0.035), Y.k = 2 * Math.PI / Math.max(1, I / 1.25), Se += Math.abs(Y.amp) + Me * B / 2 + B * 0.08;
    else if (Y.mode === "arc" && Math.abs(we) > 5e-3) {
      const xe = Math.abs(we) * (Math.PI / 4), Be = I / 2 / Math.sin(xe), Ye = Be * (1 - Math.cos(xe));
      Y.R = Be, Y.sign = Math.sign(we), Y.shift = Ye / 2, Y.limit = Math.PI * 0.6;
      const dt = Be * Math.min(Math.PI / 2, Math.asin(Math.min(1, (I / 2 + te) / Be))) + te;
      Y.uMin = -dt, Y.uMax = dt, Se += Ye / 2 + te / 2 * Math.sin(xe) + Me * B / 2;
    } else if (Y.mode === "orbit") {
      const xe = Math.max(40, I * 0.43 - te * 0.2), Be = Math.max(1, Math.round(2 * Math.PI * xe / x)), Ye = Math.sign(we) * Math.atan2(Math.abs(we) * Math.max(B * 2, xe * 0.36), xe), dt = xe * 5, Ae = dt / (dt - xe * Math.cos(Ye)), at = dt / (dt + xe * Math.cos(Ye)), Fe = xe * Math.sin(Ye) * Ae, Je = -xe * Math.sin(Ye) * at, ht = (1 + Me) * (M.scaleOnHover ? 1.2 : 1), $t = Math.min(Fe - B * Ae * ht / 2, Je - B * at / 2), Ct = Math.max(Fe + B * Ae * ht / 2, Je + B * at / 2);
      Y.R = xe, Y.C = Be * x, Y.alpha = Ye, Y.depth = dt, Y.pf = Ae, Y.shift = ($t + Ct) / 2, Y.uMin = -Y.C / 2, Y.uMax = Y.C / 2, Se = Math.max(0, (Ct - $t) / 2 - B / 2);
    } else
      Se += Me * B / 2;
    M.labels === "hover" && (Se += M.vertical ? s.tipMax : B * 0.2 + Math.max(11, B * 0.26) * 1.3);
    const je = ft(M.tiltX, -60, 60), Re = ft(M.tiltY, -60, 60);
    if (Math.abs(je) > 0.01 || Math.abs(Re) > 0.01) {
      Y.tilted = !0, Y.tiltX = je, Y.tiltY = Re, Y.m = _m(je, Re), Y.persp = Math.max(I, 480) * 1.3;
      const xe = I / 2 + te, Be = (Fe) => {
        const Je = M.vertical ? Dl(Y.m, Y.persp, 0, Fe) : Dl(Y.m, Y.persp, Fe, 0);
        return Je ? ft(M.vertical ? Je[1] : Je[0], -I * 4, I * 4) : Math.sign(Fe) * I * 4;
      }, Ye = Be(-xe), dt = Be(xe);
      Y.uMin = Math.min(Y.uMin, Ye, dt) - te, Y.uMax = Math.max(Y.uMax, Ye, dt) + te;
      const Ae = B / 2 + Se;
      let at = Ae;
      for (const Fe of [Ye, dt, 0])
        for (const Je of [-Ae, Ae]) {
          const ht = M.vertical ? Dd(Y.m, Y.persp, Je, Fe) : Dd(Y.m, Y.persp, Fe, Je);
          at = Math.max(at, Math.abs(M.vertical ? ht[0] : ht[1]));
        }
      Se = at - B / 2;
    }
    const ct = M.links ? 2 : 0;
    Y.lead = (Math.max(0, Math.ceil((-Y.uMin - I / 2) / x)) + ct) * x;
    const vt = Math.max(2, Math.ceil((Y.uMax + I / 2 + Y.lead) / x) + 2 + (ct ? 1 : 0)), Le = Math.min(vt - 1, Math.floor((Y.lead + I / 2) / x));
    s.geo = Y, l.style.setProperty("--logoloop-pad", `${Math.ceil(Se)}px`), l.style.perspective = Y.tilted ? `${Y.persp}px` : "", p.style.transformOrigin = Y.tilted ? M.vertical ? `50% ${I / 2}px` : `${I / 2}px 50%` : "", (vt !== s.layout.copies || Le !== s.layout.primary) && (s.layout = { copies: vt, primary: Le }, k(s.layout));
  }, b = () => {
    var Le;
    const M = o.current, I = p.children;
    if (!I.length || !s.items.length) {
      s.period = 0;
      return;
    }
    if (M.vertical) {
      const xe = ((Le = l.parentElement) == null ? void 0 : Le.clientHeight) ?? 0;
      xe > 0 && l.style.height !== `${Math.ceil(xe)}px` && (l.style.height = `${Math.ceil(xe)}px`);
    } else l.style.height && (l.style.height = "");
    p.style.transform = "none", h();
    const x = l.getBoundingClientRect(), B = l.offsetWidth && x.width / l.offsetWidth || 1, te = p.getBoundingClientRect(), we = M.vertical ? te.top : te.left;
    let Y = 0, Se = 0, Me = 0;
    for (const xe of s.items) {
      const Be = xe.el.getBoundingClientRect();
      xe.center = ((M.vertical ? Be.top + Be.height / 2 : Be.left + Be.width / 2) - we) / B, xe.size = (M.vertical ? Be.height : Be.width) / B, xe.cross = (M.vertical ? Be.width : Be.height) / B, Y = Math.max(Y, xe.cross), Se = Math.max(Se, xe.size), xe.tip && xe.copy === 0 && (Me = Math.max(Me, xe.tip.offsetWidth));
    }
    const je = I[0].getBoundingClientRect(), Re = I[1] ? I[1].getBoundingClientRect() : null;
    s.period = (Re ? M.vertical ? Re.top - je.top : Re.left - je.left : M.vertical ? je.height : je.width) / B;
    const ct = getComputedStyle(l);
    s.box = [l.offsetWidth, l.offsetHeight], s.length = M.vertical ? l.clientHeight - parseFloat(ct.paddingTop) - parseFloat(ct.paddingBottom) : l.clientWidth - parseFloat(ct.paddingLeft) - parseFloat(ct.paddingRight), s.crossMax = Y, s.sizeMax = Se, s.tipMax = Me + Y * 0.25;
    const vt = s.items.filter((xe) => xe.copy === 0);
    s.pitch = vt.length ? s.period / vt.length : s.period, s.snaps = vt.map((xe) => xe.center), s.itemMode = !1, !(s.period <= 0) && g();
  }, v = () => {
    const M = s.geo;
    if (!s.pointer || !M) return null;
    const I = o.current;
    let x = s.pointer[0] - s.box[0] / 2, B = s.pointer[1] - s.box[1] / 2;
    if (M.tilted) {
      const we = Dl(M.m, M.persp, x, B);
      if (!we) return null;
      x = we[0], B = we[1];
    }
    const te = I.vertical ? B : x;
    return M.mode === "arc" && M.R ? M.R * Math.asin(ft(te / M.R, -1, 1)) : M.mode === "orbit" ? Math.asin(ft(te / (M.R * M.pf), -1, 1)) : te;
  }, S = (M, I) => {
    var we;
    const x = s.period, B = s.length / 2 + (((we = s.geo) == null ? void 0 : we.lead) ?? 0);
    let te = null;
    for (const Y of s.snaps) {
      const Se = Y - B, Me = I > 0 ? Se + x * Math.ceil((M + 0.5 - Se) / x) : Se + x * Math.floor((M - 0.5 - Se) / x);
      (te === null || (I > 0 ? Me < te : Me > te)) && (te = Me);
    }
    return te ?? M;
  }, _ = (M) => {
    var we;
    const I = s.period, x = s.length / 2 + (((we = s.geo) == null ? void 0 : we.lead) ?? 0);
    let B = M, te = 1 / 0;
    for (const Y of s.snaps) {
      const Se = Y - x, Me = Se + I * Math.round((M - Se) / I);
      Math.abs(Me - M) < te && (te = Math.abs(Me - M), B = Me);
    }
    return B;
  }, R = (M, I) => {
    s.move = { from: s.offset, delta: M - s.offset, t: 0, dur: I };
  }, D = (M) => {
    const I = s.pitch / Math.max(1, Math.abs(M)), x = ft(I * 0.55, 0.35, 0.9);
    return { move: x, hold: Math.max(0.35, I - x) };
  }, z = (M, I, x, B, te) => {
    M[I] !== B && (M[I] = B, te.style[x] = B);
  }, re = (M) => {
    var dt;
    const I = o.current, x = s.geo, B = s.length, te = B / 2, we = -s.offset - x.lead, Y = I.vertical ? `translate3d(0px, ${we.toFixed(2)}px, 0px)` : `translate3d(${we.toFixed(2)}px, 0px, 0px)`;
    p.style.transform = x.tilted ? `rotateX(${x.tiltX}deg) rotateY(${x.tiltY}deg) ${Y}` : Y;
    const Se = s.introStart >= 0, Me = Se ? (M - s.introStart) / 1e3 : 0, je = x.mode === "orbit" ? ft(I.focus, 0, 1) * 0.9 : x.focus, Re = x.magnify * s.mag, ct = Re > 0 && s.mag > 0.5 && x.mode !== "orbit", vt = I.focus > 0 || I.step || ct, Le = x.mode !== "line" || je > 0 || Re > 5e-4 || Se;
    if (!Le && s.itemMode && h(), s.itemMode = Le, !Le && !vt) {
      s.active && (s.active.el.removeAttribute("data-active"), s.active = null);
      return;
    }
    let xe = null, Be = 1 / 0;
    for (const Ae of s.items) {
      const at = we + Ae.center - te;
      let Fe = at, Je = 0, ht = 0, $t = 1, Ct = 1, Qt = "", tn = !1, wn = Math.abs(at);
      if (x.mode === "orbit")
        if (at < -x.C / 2 || at >= x.C / 2)
          tn = !0;
        else {
          const ze = 2 * Math.PI * at / x.C, Gt = x.R * Math.cos(ze), Qe = x.depth / (x.depth - Gt * Math.cos(x.alpha));
          if (Fe = x.R * Math.sin(ze) * Qe, Je = Gt * Math.sin(x.alpha) * Qe - x.shift, $t = Qe, je > 0 && ($t *= 1 + je * Math.exp(-((ze / 0.55) ** 2))), Re > 0) {
            const G = x.magSigma * 2 * Math.PI / x.C;
            $t *= 1 + Re * Math.max(0, Math.cos(ze)) * Math.exp(-(((ze - s.magU) / G) ** 2));
          }
          const xn = (Math.cos(ze) + 1) / 2;
          Ct = 0.25 + 0.75 * xn * xn, Qt = String(Math.round(xn * 1e3)), wn = Math.cos(ze) > 0 ? Math.abs(ze) * x.R : 1 / 0;
        }
      else {
        let ze = at;
        if (je > 0) {
          const Qe = ze / x.focusSigma;
          $t *= 1 + je * Math.exp(-Qe * Qe), Ct *= 1 - 0.45 * je * (1 - Math.exp(-((at / (x.focusSigma * 1.8)) ** 2))), ze += je * x.focusSigma * Rd * Td(Qe);
        }
        const Gt = Math.abs(ze - s.magU);
        if (Re > 0) {
          const Qe = (ze - s.magU) / x.magSigma;
          $t *= 1 + Re * Math.exp(-Qe * Qe), ze += Re * x.magSigma * Rd * Td(Qe);
        }
        if (Fe = ze, x.mode === "wave")
          Je = x.amp * Math.sin(x.k * ze), ht = Math.atan(x.amp * x.k * Math.cos(x.k * ze)) * 90 / Math.PI;
        else if (x.mode === "arc" && x.R) {
          const Qe = ze / x.R;
          Math.abs(Qe) > x.limit && (tn = !0), Fe = x.R * Math.sin(Qe), Je = x.sign * (x.R * (1 - Math.cos(Qe)) - x.shift), ht = x.sign * Qe * 180 / Math.PI;
        }
        wn = ct ? Gt : Math.abs(Fe);
      }
      if (Se && !tn) {
        const ze = ft((Fe + te) / Math.max(1, B), 0, 1), Gt = bm(ft((Me - ze * jd) / Pd, 0, 1));
        Ct *= Gt, Je += (1 - Gt) * 14;
      }
      if (vt && !tn && wn < Be && (Be = wn, xe = Ae), !Le) continue;
      const Hn = Fe - at, Un = tn ? "" : `${I.vertical ? `translate3d(${Je.toFixed(2)}px, ${Hn.toFixed(2)}px, 0px)` : `translate3d(${Hn.toFixed(2)}px, ${Je.toFixed(2)}px, 0px)`}${ht ? ` rotate(${(I.vertical ? -ht : ht).toFixed(2)}deg)` : ""}`;
      if (z(Ae, "t", "transform", Un, Ae.el), z(Ae, "o", "opacity", tn ? "0" : Ct > 0.999 ? "" : Ct.toFixed(3), Ae.el), z(Ae, "v", "visibility", tn ? "hidden" : "", Ae.el), z(Ae, "z", "zIndex", Qt, Ae.el), Ae.content && z(Ae, "s", "transform", Math.abs($t - 1) < 5e-4 ? "" : `scale(${$t.toFixed(4)})`, Ae.content), Ae.tip) {
        const ze = ($t - 1) * Ae.cross / 2;
        z(
          Ae,
          "p",
          "transform",
          Math.abs(ze) < 0.05 ? "" : I.vertical ? `translateX(${ze.toFixed(2)}px)` : `translateY(${ze.toFixed(2)}px)`,
          Ae.tip
        );
      }
    }
    const Ye = xe && Be < Math.max(xe.size, s.pitch) / 2 + 1 ? xe : null;
    Ye !== s.active && ((dt = s.active) == null || dt.el.removeAttribute("data-active"), Ye == null || Ye.el.setAttribute("data-active", ""), s.active = Ye);
  }, ge = (M) => {
    var ct, vt;
    if (s.raf = 0, s.destroyed || !s.geo || s.period <= 0) return;
    const I = o.current, x = s.last ? ft((M - s.last) / 1e3, 0, 0.1) : 0;
    s.last = M;
    const B = s.period;
    let te = !1;
    s.introStart === -1 && !s.introDone && s.visible && (I.intro && !s.reduced ? s.introStart = M : s.introDone = !0, l.removeAttribute("data-intro")), s.introStart >= 0 && ((M - s.introStart) / 1e3 >= Pd + jd ? (s.introStart = -2, s.introDone = !0) : te = !0);
    const we = Math.sign(I.speed) || 1, Y = s.focused || s.hovered && I.hoverValue !== void 0, Se = s.focused ? 0 : I.hoverValue ?? 0;
    let Me = s.reduced ? 0 : Y ? Se * we * I.dirSign : I.speed * I.dirSign;
    if (I.scrollBoost > 0 && !s.reduced && (s.scrollVel *= Math.exp(-x / 0.18), Math.abs(s.scrollVel) > 1 && (te = !0), Me += ft(s.scrollVel * I.scrollBoost, -3e3, 3e3) * we * I.dirSign), (ct = s.drag) != null && ct.active)
      te = !0;
    else if (s.seek)
      s.seek.t = Math.min(1, s.seek.t + x / s.seek.dur), s.offset = s.seek.from + s.seek.delta * Id(s.seek.t), s.velocity = 0, s.seek.t >= 1 && (s.seek = null), te = !0;
    else if (s.move)
      s.move.t = Math.min(1, s.move.t + x / s.move.dur), s.offset = s.move.from + s.move.delta * Id(s.move.t), s.velocity = 0, te = !0, s.move.t >= 1 && (s.move = null, s.hold = D(Y ? Se : I.speed).hold);
    else if (I.step && !s.reduced) {
      const Le = Y ? Se : I.speed;
      if (s.velocity = 0, Le && (te = !0, s.hold -= x, s.hold <= 0)) {
        const xe = Math.sign(Le) * I.dirSign;
        R(S(s.offset, xe), D(Le).move);
      }
    } else {
      const Le = s.glide ? gm : hm;
      s.velocity += (Me - s.velocity) * (1 - Math.exp(-x / Le)), s.glide && Math.abs(s.velocity - Me) < 2 && (s.glide = !1), Math.abs(s.velocity - Me) < 0.01 && (s.velocity = Me), s.offset += s.velocity * x, (s.velocity !== 0 || Me !== 0) && (te = !0);
    }
    if (!s.focused && !s.seek && !((vt = s.drag) != null && vt.active)) {
      const Le = (s.offset % B + B) % B;
      s.move && (s.move.from += Le - s.offset), s.offset = Le;
    }
    const je = I.magnify > 0 && s.pointerInside && !s.reduced ? 1 : 0;
    s.mag !== je && (s.mag += (je - s.mag) * (1 - Math.exp(-x / (je ? 0.12 : 0.25))), Math.abs(je - s.mag) < 2e-3 && (s.mag = je), te = !0);
    const Re = s.mag > 0 ? v() : null;
    if (Re !== null) {
      s.magReady || (s.magU = Re, s.magReady = !0);
      const Le = s.magU + (Re - s.magU) * (1 - Math.exp(-x / 0.06));
      Math.abs(Le - Re) > 0.05 && (te = !0), s.magU = Math.abs(Le - Re) > 0.05 ? Le : Re;
    } else s.mag === 0 && (s.magReady = !1);
    re(M), te && s.visible && !s.destroyed && (s.raf = requestAnimationFrame(ge));
  }, Z = () => {
    s.raf || s.destroyed || !s.visible || (s.last = 0, s.raf = requestAnimationFrame(ge));
  }, j = (M) => {
    const I = l.getBoundingClientRect(), x = l.offsetWidth && I.width / l.offsetWidth || 1;
    return [(M.clientX - I.left) / x, (M.clientY - I.top) / x];
  }, ne = () => {
    const M = s.geo;
    if (!M) return 1;
    if (M.mode === "orbit") return M.C / (2 * Math.PI * M.R * M.pf);
    const I = v();
    if (I === null || M.focus <= 0) return 1;
    const x = I / M.focusSigma;
    return 1 / (1 + M.focus * Math.exp(-x * x));
  }, X = (M) => {
    s.hovered = !0, M.pointerType !== "touch" && (s.pointerInside = !0, s.pointer = j(M)), Z();
  }, $ = () => {
    s.hovered = !1, s.pointerInside = !1, Z();
  }, A = (M) => {
    if (s.pressedAt = performance.now(), !o.current.draggable || M.pointerType === "mouse" && M.button !== 0) return;
    const [I, x] = j(M);
    M.pointerType !== "touch" && (s.pointer = [I, x]), s.drag = { id: M.pointerId, x: I, y: x, active: !1, samples: [], scale: ne(), anchor: 0, offset: 0 };
  }, le = (M) => {
    const I = o.current;
    M.pointerType !== "touch" && (s.pointer = j(M), s.pointerInside = !0);
    const x = s.drag;
    if (x && M.pointerId === x.id) {
      const [B, te] = j(M), we = I.vertical ? te - x.y : B - x.x, Y = I.vertical ? B - x.x : te - x.y;
      if (!x.active) {
        if (Math.abs(we) < ym) return Z();
        if (Math.abs(Y) > Math.abs(we))
          return s.drag = null, Z();
        x.active = !0, x.anchor = we, x.offset = s.offset, s.move = null, s.seek = null, s.glide = !1, s.velocity = 0;
        try {
          l.setPointerCapture(M.pointerId);
        } catch {
        }
        l.setAttribute("data-dragging", "");
      }
      const Se = x.offset - (we - x.anchor) * x.scale, Me = s.period || 1;
      s.offset = (Se % Me + Me) % Me, x.offset += s.offset - Se;
      const je = performance.now();
      for (x.samples.push([je, we]); x.samples.length > 2 && je - x.samples[0][0] > 100; ) x.samples.shift();
    }
    Z();
  }, Ie = (M, I) => {
    const x = s.drag;
    if (!x || M.pointerId !== x.id || (s.drag = null, !x.active)) return;
    l.removeAttribute("data-dragging");
    try {
      l.releasePointerCapture(M.pointerId);
    } catch {
    }
    const B = o.current, te = performance.now();
    s.suppressUntil = te + 400;
    let we = 0;
    const Y = x.samples;
    if (!I && Y.length > 1) {
      const [Se, Me] = Y[0], [je, Re] = Y[Y.length - 1];
      je > Se && te - je < 80 && (we = ft(-(Re - Me) / (je - Se) * 1e3 * x.scale, -Nd, Nd));
    }
    if (B.step && !s.reduced) {
      const Se = _(s.offset + we * 0.35);
      R(Se, ft(0.3 + Math.abs(Se - s.offset) / 1800, 0.3, 0.8)), s.velocity = 0;
    } else
      s.velocity = we, s.glide = Math.abs(we) > 30;
    Z();
  }, Ke = (M) => Ie(M, !1), tt = (M) => Ie(M, !0), nt = (M) => {
    performance.now() < s.suppressUntil && (M.preventDefault(), M.stopPropagation(), s.suppressUntil = 0);
  }, ye = (M) => {
    o.current.draggable && M.preventDefault();
  }, ve = (M) => {
    const I = M.target;
    if (performance.now() - s.pressedAt < 800) return;
    s.focused = !0;
    const x = s.items.find((B) => B.el.contains(I));
    if (x && s.geo) {
      const B = -s.offset - s.geo.lead + x.center - s.length / 2, te = s.geo.mode === "orbit" ? 1 : Math.max(0, s.length / 2 - x.size);
      Math.abs(B) > te && (s.move = null, s.seek = { from: s.offset, delta: B, t: 0, dur: ft(0.35 + Math.abs(B) / 2e3, 0.35, 0.8) });
    }
    Z();
  }, fe = (M) => {
    l.contains(M.relatedTarget) || (s.focused = !1, Z());
  }, Pe = () => {
    (l.scrollLeft || l.scrollTop) && (l.scrollLeft = 0, l.scrollTop = 0);
  }, Ee = () => {
    const M = performance.now(), I = window.scrollY;
    if (s.scrollT && M > s.scrollT) {
      const x = (I - s.scrollY) / (M - s.scrollT) * 1e3;
      s.scrollVel += (ft(x, -6e3, 6e3) - s.scrollVel) * 0.5;
    }
    s.scrollY = I, s.scrollT = M, o.current.scrollBoost > 0 && Z();
  }, O = () => {
    s.reduced = !!(f != null && f.matches), Z();
  };
  l.addEventListener("pointerenter", X), l.addEventListener("pointerleave", $), l.addEventListener("pointerdown", A), l.addEventListener("pointermove", le), l.addEventListener("pointerup", Ke), l.addEventListener("pointercancel", tt), l.addEventListener("lostpointercapture", tt), l.addEventListener("click", nt, !0), l.addEventListener("dragstart", ye), l.addEventListener("focusin", ve), l.addEventListener("focusout", fe), l.addEventListener("scroll", Pe), window.addEventListener("scroll", Ee, { passive: !0 }), (ee = f == null ? void 0 : f.addEventListener) == null || ee.call(f, "change", O);
  let Q = null;
  const U = /* @__PURE__ */ new Set(), E = () => {
    if (u(), b(), Q) {
      const M = p.children[0];
      for (const I of [l, M])
        I && !U.has(I) && (Q.observe(I), U.add(I));
    }
    s.last = 0, s.raf && cancelAnimationFrame(s.raf), s.raf = 0, s.geo && s.period > 0 && ge(performance.now());
  };
  typeof ResizeObserver < "u" ? Q = new ResizeObserver(() => {
    b(), s.geo && s.period > 0 && re(performance.now()), Z();
  }) : window.addEventListener("resize", E);
  let L = null;
  typeof IntersectionObserver < "u" && (L = new IntersectionObserver(
    (M) => {
      const I = M[M.length - 1];
      s.visible = I.isIntersecting, s.visible && Z();
    },
    { threshold: 0.1 }
  ), L.observe(l));
  const se = () => {
    document.hidden || Z();
  };
  return document.addEventListener("visibilitychange", se), { refresh: E, wake: Z, destroy: () => {
    var M;
    s.destroyed = !0, s.raf && cancelAnimationFrame(s.raf), l.removeEventListener("pointerenter", X), l.removeEventListener("pointerleave", $), l.removeEventListener("pointerdown", A), l.removeEventListener("pointermove", le), l.removeEventListener("pointerup", Ke), l.removeEventListener("pointercancel", tt), l.removeEventListener("lostpointercapture", tt), l.removeEventListener("click", nt, !0), l.removeEventListener("dragstart", ye), l.removeEventListener("focusin", ve), l.removeEventListener("focusout", fe), l.removeEventListener("scroll", Pe), window.removeEventListener("scroll", Ee), window.removeEventListener("resize", E), document.removeEventListener("visibilitychange", se), (M = f == null ? void 0 : f.removeEventListener) == null || M.call(f, "change", O), Q == null || Q.disconnect(), L == null || L.disconnect();
  }, state: s };
}, au = he.memo(
  ({
    logos: l,
    speed: p = 120,
    direction: o = "left",
    width: k = "100%",
    logoHeight: f = 28,
    gap: s = 32,
    pauseOnHover: u,
    hoverSpeed: h,
    fadeOut: g = !0,
    fadeOutWidth: b = 0.12,
    scaleOnHover: v = !1,
    layout: S = "line",
    bend: _ = 0.5,
    focus: R = 0,
    magnify: D = 0,
    tiltX: z = 0,
    tiltY: re = 0,
    step: ge = !1,
    muted: Z = 0,
    labels: j = "none",
    draggable: ne = !0,
    scrollBoost: X = 0,
    intro: $ = !0,
    renderItem: A,
    ariaLabel: le = "Partner logos",
    className: Ie,
    style: Ke
  }) => {
    const tt = he.useRef(null), nt = he.useRef(null), ye = he.useRef(null), [{ copies: ve, primary: fe }, Pe] = he.useState({ copies: 3, primary: 1 }), [Ee] = he.useState($), O = o === "up" || o === "down", Q = he.useRef(null);
    Q.current = {
      speed: p,
      dirSign: (O ? o === "up" : o !== "right") ? 1 : -1,
      hoverValue: h !== void 0 ? h : u === !1 ? void 0 : 0,
      vertical: O,
      layout: S,
      bend: _,
      focus: R,
      magnify: D,
      tiltX: z,
      tiltY: re,
      step: ge,
      draggable: ne,
      scrollBoost: X,
      intro: $,
      scaleOnHover: v,
      labels: j,
      links: l.some((ee) => ee.href)
    }, Ld(() => {
      const ee = wm(tt.current, nt.current, Q, Pe);
      return ye.current = ee, () => {
        ee.destroy(), ye.current = null;
      };
    }, []), Ld(() => {
      var ee;
      (ee = ye.current) == null || ee.refresh();
    }, [
      ve,
      fe,
      l,
      O,
      f,
      s,
      j,
      S,
      _,
      R,
      D,
      z,
      re,
      v
    ]), he.useEffect(() => {
      var ee;
      (ee = ye.current) == null || ee.wake();
    });
    const U = he.useMemo(
      () => Array.from({ length: ve }, (ee, M) => {
        const I = M === fe;
        return /* @__PURE__ */ d.jsx("ul", { className: "logoloop__list", role: "list", "aria-hidden": I ? void 0 : !0, children: l.map((x, B) => {
          const te = `${M}-${B}`, we = "node" in x, Y = A ? A(x, te) : we ? /* @__PURE__ */ d.jsx("span", { className: "logoloop__node", "aria-hidden": !!x.href && !x.ariaLabel, children: x.node }) : /* @__PURE__ */ d.jsx(
            "img",
            {
              src: x.src,
              srcSet: x.srcSet,
              sizes: x.sizes,
              width: x.width,
              height: x.height,
              alt: x.alt ?? "",
              title: x.title,
              loading: "eager",
              decoding: "async",
              draggable: !1,
              onLoad: () => {
                var Re;
                return (Re = ye.current) == null ? void 0 : Re.refresh();
              }
            }
          ), Se = (j === "inline" || j === "below") && x.title ? x.title : null, Me = /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
            Y,
            Se && /* @__PURE__ */ d.jsx("span", { className: "logoloop__label", "aria-hidden": !we && !!x.alt, children: Se })
          ] }), je = we ? x.ariaLabel ?? x.title : x.alt ?? x.title;
          return /* @__PURE__ */ d.jsxs(
            "li",
            {
              className: "logoloop__item",
              role: "listitem",
              "data-color": x.hoverColor ? "" : void 0,
              style: x.hoverColor ? { "--logoloop-item-color": x.hoverColor } : void 0,
              children: [
                x.href ? /* @__PURE__ */ d.jsx(
                  "a",
                  {
                    className: "logoloop__content",
                    href: x.href,
                    "data-link": x.spa ? "" : void 0,
                    "aria-label": je || "logo link",
                    target: x.spa ? void 0 : "_blank",
                    rel: x.spa ? void 0 : "noreferrer noopener",
                    draggable: !1,
                    tabIndex: I ? void 0 : -1,
                    children: Me
                  }
                ) : /* @__PURE__ */ d.jsx("div", { className: "logoloop__content", children: Me }),
                j === "hover" && x.title && /* @__PURE__ */ d.jsx("span", { className: "logoloop__tip", "aria-hidden": "true", children: x.title })
              ]
            },
            te
          );
        }) }, M);
      }),
      [ve, fe, l, A, j]
    ), E = g ? km(b, O) : void 0, L = ft(Z, 0, 1), se = {
      width: O ? Al(k) === "100%" ? void 0 : Al(k) : Al(k) ?? "100%",
      "--logoloop-gap": `${s}px`,
      "--logoloop-logoHeight": `${f}px`,
      ...L > 0 && {
        "--logoloop-gray": Math.min(1, L * 2).toFixed(3),
        "--logoloop-dim": (1 - L * 0.6).toFixed(3)
      },
      ...E && { WebkitMaskImage: E, maskImage: E },
      ...Ke
    }, J = [
      "logoloop",
      O ? "logoloop--vertical" : "logoloop--horizontal",
      v && "logoloop--scale-hover",
      Ie
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ d.jsx(
      "div",
      {
        ref: tt,
        className: J,
        style: se,
        role: "region",
        "aria-label": le,
        "data-intro": Ee ? "" : void 0,
        "data-draggable": ne ? "" : void 0,
        "data-muted": L > 0 ? "" : void 0,
        "data-labels": j !== "none" ? j : void 0,
        children: /* @__PURE__ */ d.jsx("div", { className: "logoloop__track", ref: nt, children: U })
      }
    );
  }
);
au.displayName = "LogoLoop";
const xm = [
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
function Sm() {
  return /* @__PURE__ */ d.jsxs("div", { className: "brand-loop-strip", "aria-label": "Featured motorcycle marques", children: [
    /* @__PURE__ */ d.jsxs("div", { className: "brand-loop-header", children: [
      /* @__PURE__ */ d.jsxs("span", { className: "eyebrow-label", children: [
        /* @__PURE__ */ d.jsx("span", { className: "status-dot" }),
        "Marques & Engineering Partners"
      ] }),
      /* @__PURE__ */ d.jsx("span", { className: "small-text muted", children: "Select any brand to filter verified motorcycles" })
    ] }),
    /* @__PURE__ */ d.jsx(
      au,
      {
        logos: xm,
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
function $m(l) {
  const p = String(l.make || "").toUpperCase(), o = String(l.model || "").toUpperCase();
  return p.includes("KTM") || o.includes("DUKE") ? "DUKE" : o.includes("TRIPLE") ? "TRIPLE" : o.includes("CLASSIC") ? "CLASSIC" : o.includes("R15") ? "RACING" : o.split(/\s+/)[0] || "MOTO";
}
function Cm(l) {
  if (!l.length) return [];
  const p = l.find((k) => String(k.vehicle.make).toLowerCase().includes("ktm")), o = l.filter((k) => !p || k.id !== p.id);
  return (p ? [p, ...o] : o).slice(0, 4);
}
async function Em(l) {
  var tt, nt;
  const p = me.publicSettings.platform_title || "AutoSphere Moto";
  l.innerHTML = `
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
          <p class="moto-hero-model-line">AUTOSPHERE MOTORCYCLES</p>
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
          <p>Browse inspected motorcycles across naked streetfighters, supersports, and classic cruisers. Select up to 3 bikes to compare side-by-side.</p>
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
          <p>${m(p)} connects external bike evaluation, 12-section PPI inspections, My Bike Garage, and Reverse Auction spare parts.</p>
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
  let o = [], k = [], f = 0, s = "all", u = "";
  const h = document.getElementById("hero-kicker"), g = document.getElementById("hero-bgword"), b = document.getElementById("hero-bike-stage"), v = document.getElementById("hero-caption"), S = document.getElementById("hero-step-list"), _ = document.getElementById("hero-fab-link"), R = document.getElementById("hero-rail-compare"), D = document.getElementById("hero-rail-fav"), z = document.getElementById("home-bikes-grid"), re = document.getElementById("lineup-count"), ge = document.getElementById("hs-q"), Z = document.getElementById("hs-clear-btn"), j = document.getElementById("home-cmp-btn"), ne = document.getElementById("home-quick-compare"), X = () => {
    const ye = en().length;
    if (j && (j.textContent = `Compare Bikes (${ye}) →`), k[f]) {
      const ve = k[f].id, fe = en().includes(ve);
      R && (R.classList.toggle("active", fe), R.setAttribute("aria-pressed", String(fe)), R.textContent = fe ? "✓" : "+");
      const Pe = document.getElementById("hero-inline-compare");
      Pe && (Pe.textContent = fe ? "✓ In Comparison" : "+ Compare");
    }
  }, $ = () => {
    if (!l.isConnected) {
      window.removeEventListener("autosphere:compare-change", $);
      return;
    }
    X();
  };
  window.addEventListener("autosphere:compare-change", $);
  const A = (ye) => {
    var U, E, L;
    if (!k.length) return;
    f = (ye + k.length) % k.length;
    const ve = k[f], fe = ve.vehicle, Pe = (E = (U = ve.gallery) == null ? void 0 : U[0]) == null ? void 0 : E.url;
    h.textContent = fe.make.toUpperCase(), g.textContent = $m(fe), b.innerHTML = Pe ? `<img src="${m(Pe)}" alt="${m(fe.year + " " + fe.make + " " + fe.model)}" />` : Er(), b.classList.add("is-3d"), b.style.setProperty("--hero-rotate-y", "0deg"), b.style.setProperty("--hero-rotate-x", "0deg"), b.onpointermove = (se) => {
      if (se.pointerType === "touch") return;
      const J = b.getBoundingClientRect(), ee = ((se.clientX - J.left) / J.width - 0.5) * 2, M = ((se.clientY - J.top) / J.height - 0.5) * 2;
      b.style.setProperty("--hero-rotate-y", `${ee * 8}deg`), b.style.setProperty("--hero-rotate-x", `${M * -5}deg`);
    }, b.onpointerleave = () => {
      b.style.setProperty("--hero-rotate-y", "0deg"), b.style.setProperty("--hero-rotate-x", "0deg");
    }, b.ondblclick = () => {
      b.style.setProperty("--hero-rotate-y", "0deg"), b.style.setProperty("--hero-rotate-x", "0deg");
    };
    const Ee = () => {
      window.appNavigate && window.appNavigate(`/listings/${ve.id}`);
    };
    b.onclick = Ee, b.setAttribute("role", "button"), b.setAttribute("tabindex", "0"), b.setAttribute("aria-label", `Inspect ${fe.year} ${fe.make} ${fe.model}`), b.onkeydown = (se) => {
      (se.key === "Enter" || se.key === " ") && (se.preventDefault(), Ee());
    };
    const O = en().includes(ve.id), Q = zl().includes(ve.id);
    v.innerHTML = `
      <p class="moto-hero-model-line">${m(`${fe.make} ${fe.model}`.toUpperCase())}</p>
      <div class="moto-hero-sub-meta">
        <span class="moto-hero-price">${_e(ve.asking_price)} · ${m(fe.year)} · ${It(fe.odometer_km)}</span>
        ${ve.approved_inspection ? He(`PPI ${ve.approved_inspection.recommendation}`, "success", "✓") : ""}
        <a href="/listings/${ve.id}" data-link class="btn btn-primary btn-sm">Inspect Bike →</a>
        <button type="button" id="hero-inline-compare" class="btn btn-secondary btn-sm">${O ? "✓ In Comparison" : "+ Compare"}</button>
      </div>
    `, (L = document.getElementById("hero-inline-compare")) == null || L.addEventListener("click", () => {
      const se = Ga(ve.id);
      if (se.limitHit) {
        F(`Compare up to ${ei} motorcycles at once.`, "error");
        return;
      }
      Ka(document), X(), document.getElementById("hero-inline-compare").textContent = se.selected ? "✓ In Comparison" : "+ Compare";
    }), _ && _.setAttribute("href", `/listings/${ve.id}`), R && (R.classList.toggle("active", O), R.setAttribute("aria-pressed", String(O)), R.textContent = O ? "✓" : "+"), D && (D.classList.toggle("active", Q), D.setAttribute("aria-pressed", String(Q))), S.querySelectorAll(".hero-step-num").forEach((se, J) => {
      const ee = J === f;
      se.classList.toggle("active", ee), se.setAttribute("aria-selected", String(ee));
    });
  };
  R == null || R.addEventListener("click", () => {
    const ye = k[f];
    if (!ye) return;
    if (Ga(ye.id).limitHit) {
      F(`Compare up to ${ei} motorcycles at once.`, "error");
      return;
    }
    Ka(document), X();
  }), D == null || D.addEventListener("click", () => {
    const ye = k[f];
    if (!ye) return;
    const ve = nu(ye.id);
    D.classList.toggle("active", ve), D.setAttribute("aria-pressed", String(ve)), F(ve ? "Saved motorcycle to favorites." : "Removed from favorites.", "info");
  }), (tt = document.getElementById("hero-prev-btn")) == null || tt.addEventListener("click", () => A(f - 1)), (nt = document.getElementById("hero-next-btn")) == null || nt.addEventListener("click", () => A(f + 1));
  const le = () => {
    const ye = !!(u.trim() || s !== "all");
    Z.hidden = !ye;
    const ve = u.trim().toLowerCase(), fe = o.filter((Pe) => {
      var O;
      const Ee = Pe.vehicle;
      return !(s === "ppi" && !Pe.approved_inspection || s === "under_250k" && Number(Pe.asking_price) > 25e4 || ve && !`${Ee.year} ${Ee.make} ${Ee.model} ${Ee.variant || ""} ${Ee.city || ""} ${Ee.engine_spec || ""} ${((O = Pe.seller) == null ? void 0 : O.display_name) || ""}`.toLowerCase().includes(ve));
    });
    if (re && (re.textContent = `${fe.length} motorcycle${fe.length === 1 ? "" : "s"}`), !fe.length) {
      z.innerHTML = `<div style="grid-column:1/-1;">${Wt(
        "No matching motorcycles",
        "Try resetting filters or evaluate an external motorcycle directly.",
        '<a href="/vehicle-want" data-link class="btn btn-primary btn-sm">Evaluate External Bike →</a>'
      )}</div>`;
      return;
    }
    z.innerHTML = fe.map((Pe) => ql(Pe, { highlightQuery: u.trim() })).join(""), Ul(z), Hl(z);
  };
  ge.addEventListener("input", (ye) => {
    u = ye.target.value, le();
  }), l.querySelectorAll("[data-chip]").forEach((ye) => {
    ye.addEventListener("click", () => {
      s = ye.dataset.chip, l.querySelectorAll("[data-chip]").forEach((ve) => {
        ve.setAttribute("aria-pressed", ve.dataset.chip === s ? "true" : "false");
      }), le();
    });
  }), Z.addEventListener("click", () => {
    u = "", s = "all", ge.value = "", l.querySelectorAll("[data-chip]").forEach((ye) => {
      ye.setAttribute("aria-pressed", ye.dataset.chip === "all" ? "true" : "false");
    }), le();
  });
  const Ie = () => {
    if (o.length < 2) {
      ne.innerHTML = Wt(
        "Need at least 2 motorcycles for comparison",
        "Seed demo listings or add a second motorcycle listing to compare specs side-by-side."
      );
      return;
    }
    let ye = o[0].id, ve = o[1].id;
    const fe = o.find((O) => String(O.vehicle.make).toLowerCase().includes("ktm")), Pe = o.find((O) => String(O.vehicle.make).toLowerCase().includes("triumph"));
    fe && Pe && (ye = fe.id, ve = Pe.id);
    const Ee = () => {
      var L, se, J, ee, M, I;
      const O = o.find((x) => x.id === Number(ye)) || o[0], Q = o.find((x) => x.id === Number(ve)) || o[1], U = Math.min(Number(O.asking_price), Number(Q.asking_price)), E = Math.min(Number(O.vehicle.odometer_km), Number(Q.vehicle.odometer_km));
      ne.innerHTML = `
        <div class="grid grid-2" style="margin-bottom:18px;">
          <div class="field">
            <label for="qc-bike-a">Motorcycle A</label>
            <select id="qc-bike-a">
              ${o.map((x) => `<option value="${x.id}" ${x.id === O.id ? "selected" : ""}>${m(x.vehicle.year)} ${m(x.vehicle.make)} ${m(x.vehicle.model)} (${_e(x.asking_price)})</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="qc-bike-b">Motorcycle B</label>
            <select id="qc-bike-b">
              ${o.map((x) => `<option value="${x.id}" ${x.id === Q.id ? "selected" : ""}>${m(x.vehicle.year)} ${m(x.vehicle.make)} ${m(x.vehicle.model)} (${_e(x.asking_price)})</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="compare-matrix-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th class="cmp-metric-col">Metric</th>
                <th class="compare-bike-head">
                  <div class="compare-bike-photo">${(se = (L = O.gallery) == null ? void 0 : L[0]) != null && se.url ? `<img src="${m(O.gallery[0].url)}" alt="${m(O.vehicle.model)}" />` : Er()}</div>
                  <strong>${m(O.vehicle.make)} ${m(O.vehicle.model)}</strong>
                </th>
                <th class="compare-bike-head">
                  <div class="compare-bike-photo">${(ee = (J = Q.gallery) == null ? void 0 : J[0]) != null && ee.url ? `<img src="${m(Q.gallery[0].url)}" alt="${m(Q.vehicle.model)}" />` : Er()}</div>
                  <strong>${m(Q.vehicle.make)} ${m(Q.vehicle.model)}</strong>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Asking Price</td>
                <td class="tabular"><strong>${_e(O.asking_price)}</strong>${Number(O.asking_price) === U ? '<span class="cmp-winner">Lower</span>' : ""}</td>
                <td class="tabular"><strong>${_e(Q.asking_price)}</strong>${Number(Q.asking_price) === U ? '<span class="cmp-winner">Lower</span>' : ""}</td>
              </tr>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Year &amp; Odometer</td>
                <td class="tabular">${m(O.vehicle.year)} · ${It(O.vehicle.odometer_km)}${Number(O.vehicle.odometer_km) === E ? '<span class="cmp-winner">Less Km</span>' : ""}</td>
                <td class="tabular">${m(Q.vehicle.year)} · ${It(Q.vehicle.odometer_km)}${Number(Q.vehicle.odometer_km) === E ? '<span class="cmp-winner">Less Km</span>' : ""}</td>
              </tr>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Engine / Spec</td>
                <td>${m(O.vehicle.engine_spec || O.vehicle.fuel_type)}</td>
                <td>${m(Q.vehicle.engine_spec || Q.vehicle.fuel_type)}</td>
              </tr>
              <tr>
                <td class="cmp-metric-col">PPI Status</td>
                <td>${O.approved_inspection ? He(`PPI ${O.approved_inspection.recommendation}`, "success", "✓") : '<span class="muted">Not inspected</span>'}</td>
                <td>${Q.approved_inspection ? He(`PPI ${Q.approved_inspection.recommendation}`, "success", "✓") : '<span class="muted">Not inspected</span>'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="flex-between" style="margin-top:16px;">
          <span class="small-text muted">Need 3 motorcycles, completeness scores, and difference highlighting?</span>
          <a href="/compare?ids=${O.id},${Q.id}" data-link class="btn btn-primary btn-sm">Open Full Comparison Matrix →</a>
        </div>
      `, (M = document.getElementById("qc-bike-a")) == null || M.addEventListener("change", (x) => {
        ye = Number(x.target.value), Ee();
      }), (I = document.getElementById("qc-bike-b")) == null || I.addEventListener("change", (x) => {
        ve = Number(x.target.value), Ee();
      });
    };
    Ee();
  }, Ke = document.getElementById("home-brand-loop-host");
  Ke && iu(Ke, Xd.createElement(Sm));
  try {
    if (o = (await K("/api/listings?category=bike&page_size=60")).items || [], !o.length) {
      h.textContent = "AUTOSPHERE", g.textContent = "MOTO", b.innerHTML = Er(), z.innerHTML = `<div style="grid-column:1/-1;">${Wt(
        "No approved motorcycles yet",
        "Sign in as a seller or admin to publish verified motorcycle listings.",
        '<a href="/account" data-link class="btn btn-primary btn-sm">Account &amp; Sign In →</a>'
      )}</div>`, ne.innerHTML = Wt("No motorcycles loaded", "Add verified listings to compare motorcycles.");
      return;
    }
    k = Cm(o), S.innerHTML = k.map(
      (ve, fe) => `
        <button
          type="button"
          class="hero-step-num${fe === 0 ? " active" : ""}"
          data-hero-idx="${fe}"
          role="tab"
          aria-selected="${fe === 0 ? "true" : "false"}"
          title="${m(ve.vehicle.make + " " + ve.vehicle.model)}"
        >0${fe + 1}</button>`
    ).join(""), S.querySelectorAll("[data-hero-idx]").forEach((ve) => {
      ve.addEventListener("click", () => A(Number(ve.dataset.heroIdx)));
    }), A(0), le(), Ie(), X();
  } catch (ye) {
    z.innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${m(ye.message)}</div>`;
  }
}
async function Mm(l) {
  if (!me.user) {
    l.innerHTML = Wt(
      "Sign in to manage Pre-Purchase Inspections (PPI/PDI)",
      "Customers, inspectors, garage partners, and admins can track inspection bookings, 12-section checklists, evidence, and PDF reports.",
      '<a href="/account" data-link class="btn btn-primary">Sign In</a>'
    );
    return;
  }
  const p = new URLSearchParams(window.location.search);
  let o = p.get("booking") ? Number(p.get("booking")) : null, k = 0;
  const f = pt("inspector", "garage_partner", "admin");
  l.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Verified Diagnostics &amp; Evidence</span>
        <h1 class="h1" style="margin-top:10px;">Pre-Purchase Inspections (PPI / PDI)</h1>
        <p class="muted">12-section component checklist, photo evidence, repair estimates, and admin-reviewed BUY / NEGOTIATE / AVOID reports.</p>
      </div>
      <div class="flex-row">
        <button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="mine">My Bookings</button>
        ${f ? '<button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="assigned">Assigned to Me</button>' : ""}
        ${pt("admin") ? '<button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="all">All Bookings (Admin)</button>' : ""}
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
  let s = pt("inspector", "garage_partner") && !pt("admin") ? "assigned" : "mine";
  const u = () => {
    l.querySelectorAll(".scope-tab").forEach((b) => {
      const v = b.dataset.scope === s;
      b.classList.toggle("btn-primary", v), b.classList.toggle("btn-secondary", !v), b.setAttribute("aria-pressed", String(v));
    }), l.querySelectorAll(".insp-item-btn").forEach((b) => {
      const v = Number(b.dataset.id) === Number(o);
      b.classList.toggle("active", v), b.setAttribute("aria-pressed", String(v)), v ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current");
    });
  }, h = async (b = !1) => {
    const v = document.getElementById("insp-list"), S = document.getElementById("insp-detail");
    u();
    try {
      const _ = await K(`/api/inspections/bookings?scope=${s}`);
      if (!_.bookings.length) {
        o = null, v.innerHTML = `<p class="small-text muted">No bookings in '${m(s)}' view. Book a PPI from any motorcycle listing or Evaluate a Bike.</p>`, !b && S && (delete S.dataset.loaded, S.classList.remove("is-loading"), S.innerHTML = '<p class="muted">No inspection bookings found in this view.</p>');
        return;
      }
      (!o || !_.bookings.some((R) => Number(R.id) === Number(o))) && (b || (o = Number(_.bookings[0].id))), v.innerHTML = _.bookings.map(
        (R) => `
          <button type="button" class="insp-item-btn${Number(R.id) === Number(o) ? " active" : ""}" data-id="${R.id}" aria-pressed="${Number(R.id) === Number(o) ? "true" : "false"}">
            <div class="flex-between">
              <strong>#${R.id} • ${m(R.year)} ${m(R.make)} ${m(R.model)}</strong>
              ${ot(R.status)}
            </div>
            <div class="small-text muted">${m(R.location)} • Preferred: ${pn(R.preferred_date)}</div>
            <div class="small-text muted">Fee: ${_e(R.fee_amount)} (${m(R.payment_status)})</div>
          </button>`
      ).join(""), v.querySelectorAll(".insp-item-btn").forEach((R) => {
        R.addEventListener("click", () => g(R.dataset.id));
      }), u(), !b && o && await g(o);
    } catch (_) {
      v.innerHTML = `<div class="alert alert-danger">${m(_.message)}</div>`;
    }
  }, g = async (b) => {
    const v = document.getElementById("insp-detail");
    o = Number(b), u();
    const S = ++k;
    v.dataset.loaded === "1" ? v.classList.add("is-loading") : v.innerHTML = '<div class="spinner"></div>';
    try {
      const _ = await K(`/api/inspections/bookings/${b}`);
      if (S !== k) return;
      v.classList.remove("is-loading"), v.dataset.loaded = "1";
      const R = _.booking, D = _.vehicle, z = _.assignments[0] || null, re = pt("admin") || z && z.assignee_user_id === me.user.id && (z.assignee_type !== "garage_partner" || z.acceptance_state === "accepted"), ge = z && z.assignee_user_id === me.user.id && z.acceptance_state === "pending", Z = _.report ? `
          <div class="alert ${_.report.recommendation === "BUY" ? "alert-success" : _.report.recommendation === "AVOID" ? "alert-danger" : "alert-warn"}">
            <div class="flex-between">
              <div>
                <strong>Recommendation: ${m(_.report.recommendation)}</strong> (Report v${_.report.version} • ${m(_.report.report_date)})
              </div>
              ${ot(_.report.review_status)}
            </div>
            <p style="margin-top:6px;">${m(_.report.recommendation_reasons)}</p>
            <p class="small-text">
              <strong>Estimated Repair Band:</strong> ${_e(_.report.repair_total_low)} – ${_e(_.report.repair_total_high)}<br/>
              <strong>Assumptions:</strong> ${m(_.report.repair_assumptions)}
            </p>
            ${_.report.market_val_low !== null ? `
              <p class="small-text">
                <strong>Market Range:</strong> ${_e(_.report.market_val_low)} – ${_e(_.report.market_val_high)}
                | <strong>Negotiation Band:</strong> ${_e(_.report.negotiation_low)} – ${_e(_.report.negotiation_high)}<br/>
                <em>Basis: ${m(_.report.valuation_basis)}</em>
              </p>` : `<p class="small-text"><em>${m(_.report.valuation_basis || "Market valuation omitted due to sparse comparables.")}</em></p>`}
            <p class="small-text"><strong>Limitations:</strong> ${m(_.report.limitations)}</p>
            <a href="/api/inspections/bookings/${R.id}/report.pdf" target="_blank" class="btn btn-secondary btn-sm">⬇ Download PDF Report</a>
          </div>` : `<div class="alert alert-info small-text">
             ${_.pending_report_count > 0 ? "An inspection report was submitted and is awaiting admin review/approval." : "No formal report submitted yet."}
           </div>`;
      v.innerHTML = `
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <h2 class="h2">Booking #${R.id} — ${m(D.year)} ${m(D.make)} ${m(D.model)}</h2>
            <p class="small-text muted">${It(D.odometer_km)} • ${m(R.location)} • Customer: ${m(_.customer.full_name)}</p>
          </div>
          ${ot(R.status)}
        </div>

        ${z ? `
          <div class="alert alert-info small-text" style="margin-bottom:10px;">
            <strong>Assigned To:</strong> ${m(z.assignee_name)} (${m(z.assignee_type)}) —
            Acceptance: ${ot(z.acceptance_state)}
            ${ge ? `
              <div class="flex-row" style="margin-top:8px;">
                <button type="button" class="btn btn-success btn-sm" id="btn-accept-assign">Accept Assignment</button>
                <button type="button" class="btn btn-danger btn-sm" id="btn-reject-assign">Reject Assignment</button>
              </div>` : ""}
          </div>` : '<div class="alert alert-warn small-text" style="margin-bottom:10px;">Awaiting admin assignment to an inspector or garage partner.</div>'}

        ${Z}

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
        (j) => `
                  <tr data-key="${m(j.item_key)}">
                    <td><strong>${m(j.item_label)}</strong><div class="small-text muted">${m(j.section.replaceAll("_", " "))}</div></td>
                    <td>
                      <select class="ck-state" ${re ? "" : "disabled"}>
                        <option value="not_tested" ${j.state === "not_tested" ? "selected" : ""}>not_tested</option>
                        <option value="not_checked" ${j.state === "not_checked" ? "selected" : ""}>not_checked</option>
                        <option value="not_applicable" ${j.state === "not_applicable" ? "selected" : ""}>not_applicable</option>
                        <option value="checked" ${j.state === "checked" ? "selected" : ""}>checked</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-cond" ${re ? "" : "disabled"}>
                        <option value="na" ${j.condition_rating === "na" ? "selected" : ""}>na</option>
                        <option value="good" ${j.condition_rating === "good" ? "selected" : ""}>good</option>
                        <option value="fair" ${j.condition_rating === "fair" ? "selected" : ""}>fair</option>
                        <option value="attention" ${j.condition_rating === "attention" ? "selected" : ""}>attention</option>
                        <option value="critical" ${j.condition_rating === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-sev" ${re ? "" : "disabled"}>
                        <option value="none" ${j.severity === "none" ? "selected" : ""}>none</option>
                        <option value="minor" ${j.severity === "minor" ? "selected" : ""}>minor</option>
                        <option value="moderate" ${j.severity === "moderate" ? "selected" : ""}>moderate</option>
                        <option value="major" ${j.severity === "major" ? "selected" : ""}>major</option>
                        <option value="critical" ${j.severity === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td style="min-width:130px;">
                      <input type="number" class="ck-low" value="${j.repair_est_low}" min="0" placeholder="Min" style="width:60px;" ${re ? "" : "disabled"} />
                      <input type="number" class="ck-high" value="${j.repair_est_high}" min="0" placeholder="Max" style="width:60px;" ${re ? "" : "disabled"} />
                    </td>
                    <td style="min-width:160px;">
                      <input type="text" class="ck-defect" value="${m(j.defect_description || j.remarks || "")}" placeholder="Findings / remarks" ${re ? "" : "disabled"} />
                    </td>
                  </tr>`
      ).join("")}
              </tbody>
            </table>
          </div>
          ${re ? '<button type="submit" class="btn btn-primary btn-sm" style="align-self:flex-start;">Save Checklist Progress</button>' : ""}
        </form>

        <div class="section-block" style="margin-top:16px;">
          <h3 class="h3">Photo Evidence (${_.evidence.length})</h3>
          <div class="grid grid-3" style="margin-bottom:10px;">
            ${_.evidence.map(
        (j) => `
              <div class="card" style="padding:8px;">
                <img src="${m(j.url)}" alt="${m(j.caption)}" style="width:100%;height:110px;object-fit:cover;border-radius:6px;" />
                <div class="small-text" style="margin-top:4px;">${m(j.caption)}</div>
              </div>`
      ).join("") || '<p class="small-text muted">No evidence uploaded yet.</p>'}
          </div>
          ${re ? `
            <form id="evidence-form" class="flex-row">
              <input type="file" id="ev-file" accept="image/jpeg,image/png,image/webp" required />
              <input type="text" id="ev-caption" placeholder="Caption linked to finding" required style="padding:6px 10px;border:1px solid var(--border-strong);border-radius:6px;" />
              <button type="submit" class="btn btn-secondary btn-sm">Upload Evidence</button>
            </form>` : ""}
        </div>

        ${re ? `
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
      `, ge && (v.querySelector("#btn-accept-assign").addEventListener("click", async () => {
        try {
          await K(`/api/inspections/bookings/${R.id}/respond`, {
            method: "POST",
            body: { acceptance_state: "accepted", response_note: "Accepted by partner" }
          }), F("Assignment accepted!", "success"), await g(R.id), h(!0);
        } catch (j) {
          F(j.message, "error");
        }
      }), v.querySelector("#btn-reject-assign").addEventListener("click", async () => {
        try {
          await K(`/api/inspections/bookings/${R.id}/respond`, {
            method: "POST",
            body: { acceptance_state: "rejected", response_note: "Unavailable for slot" }
          }), F("Assignment rejected.", "info"), await g(R.id), h(!0);
        } catch (j) {
          F(j.message, "error");
        }
      })), re && (v.querySelector("#checklist-form").addEventListener("submit", async (j) => {
        j.preventDefault();
        const ne = [];
        v.querySelectorAll("tbody tr[data-key]").forEach((X) => {
          ne.push({
            item_key: X.dataset.key,
            state: X.querySelector(".ck-state").value,
            condition_rating: X.querySelector(".ck-cond").value,
            severity: X.querySelector(".ck-sev").value,
            repair_est_low: Number(X.querySelector(".ck-low").value || 0),
            repair_est_high: Number(X.querySelector(".ck-high").value || 0),
            defect_description: X.querySelector(".ck-defect").value || null
          });
        });
        try {
          await K(`/api/inspections/bookings/${R.id}/checklist`, { method: "PUT", body: { items: ne } }), F("Checklist saved! (Untested items remain strictly marked not passed.)", "success"), await g(R.id), h(!0);
        } catch (X) {
          F(X.message, "error");
        }
      }), v.querySelector("#evidence-form").addEventListener("submit", async (j) => {
        j.preventDefault();
        const ne = v.querySelector("#ev-file").files[0], X = v.querySelector("#ev-caption").value;
        try {
          const $ = await Mr(ne, "inspection_evidence", "inspection_booking", R.id);
          await K(`/api/inspections/bookings/${R.id}/evidence`, {
            method: "POST",
            body: { file_id: $.file.id, caption: X }
          }), F("Evidence photo uploaded!", "success"), await g(R.id);
        } catch ($) {
          F($.message, "error");
        }
      }), v.querySelector("#submit-report-form").addEventListener("submit", async (j) => {
        j.preventDefault();
        const ne = new FormData(j.target);
        try {
          await K(`/api/inspections/bookings/${R.id}/report`, {
            method: "POST",
            body: {
              recommendation: ne.get("recommendation"),
              recommendation_reasons: ne.get("recommendation_reasons"),
              repair_assumptions: ne.get("repair_assumptions")
            }
          }), F("Report submitted for admin approval!", "success"), await g(R.id), h(!0);
        } catch (X) {
          F(X.message, "error");
        }
      }));
    } catch (_) {
      if (S !== k) return;
      v.classList.remove("is-loading"), delete v.dataset.loaded, v.innerHTML = `<div class="alert alert-danger">${m(_.message)}</div>`;
    }
  };
  l.querySelectorAll(".scope-tab").forEach((b) => {
    b.addEventListener("click", () => {
      s = b.dataset.scope, o = null, h();
    });
  }), await h();
}
const Lm = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none"
}, un = he.forwardRef(({ color: l = "currentColor", size: p = 24, strokeWidth: o, absoluteStrokeWidth: k = !1, className: f = "", altIcon: s, showAlt: u = !1, icon: h, primaryColor: g, secondaryColor: b, disableSecondaryOpacity: v = !1, ...S }, _) => {
  const R = o !== void 0 ? k ? Number(o) * 24 / Number(p) : o : void 0, D = R !== void 0 ? {
    strokeWidth: R,
    stroke: "currentColor"
  } : {}, z = {
    ref: _,
    ...Lm,
    width: p,
    height: p,
    color: g || l,
    className: f,
    ...D,
    ...S
  }, ge = [...u && s ? s : h].sort(([, Z], [, j]) => {
    const ne = Z.opacity !== void 0;
    return j.opacity !== void 0 ? 1 : ne ? -1 : 0;
  }).map(([Z, j]) => {
    const ne = j.opacity !== void 0, X = ne && !v ? j.opacity : void 0, $ = b ? {
      ...j.stroke !== void 0 ? {
        stroke: ne ? b : g || l
      } : {
        fill: ne ? b : g || l
      }
    } : {};
    return he.createElement(Z, {
      ...j,
      ...D,
      ...$,
      opacity: X,
      key: j.key
    });
  });
  return he.createElement("svg", z, ge);
});
un.displayName = "HugeiconsIcon";
const Nm = [
  ["path", { d: "M18.9905 19H19M18.9905 19C18.3678 19.6175 17.2393 19.4637 16.4479 19.4637C15.4765 19.4637 15.0087 19.6537 14.3154 20.347C13.7251 20.9374 12.9337 22 12 22C11.0663 22 10.2749 20.9374 9.68457 20.347C8.99128 19.6537 8.52349 19.4637 7.55206 19.4637C6.76068 19.4637 5.63218 19.6175 5.00949 19C4.38181 18.3776 4.53628 17.2444 4.53628 16.4479C4.53628 15.4414 4.31616 14.9786 3.59938 14.2618C2.53314 13.1956 2.00002 12.6624 2 12C2.00001 11.3375 2.53312 10.8044 3.59935 9.73817C4.2392 9.09832 4.53628 8.46428 4.53628 7.55206C4.53628 6.76065 4.38249 5.63214 5 5.00944C5.62243 4.38178 6.7556 4.53626 7.55208 4.53626C8.46427 4.53626 9.09832 4.2392 9.73815 3.59937C10.8044 2.53312 11.3375 2 12 2C12.6625 2 13.1956 2.53312 14.2618 3.59937C14.9015 4.23907 15.5355 4.53626 16.4479 4.53626C17.2393 4.53626 18.3679 4.38247 18.9906 5C19.6182 5.62243 19.4637 6.75559 19.4637 7.55206C19.4637 8.55858 19.6839 9.02137 20.4006 9.73817C21.4669 10.8044 22 11.3375 22 12C22 12.6624 21.4669 13.1956 20.4006 14.2618C19.6838 14.9786 19.4637 15.4414 19.4637 16.4479C19.4637 17.2444 19.6182 18.3776 18.9905 19Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M9 12.8929C9 12.8929 10.2 13.5447 10.8 14.5C10.8 14.5 12.6 10.75 15 9.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Pm = [
  ["path", { d: "M13.5 13L17 9M14 15C14 16.1046 13.1046 17 12 17C10.8954 17 10 16.1046 10 15C10 13.8954 10.8954 13 12 13C13.1046 13 14 13.8954 14 15Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M6 12C6 8.68629 8.68629 6 12 6C13.0929 6 14.1175 6.29218 15 6.80269", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M2.50006 12.0001C2.50006 7.52172 2.50006 5.28255 3.8913 3.8913C5.28255 2.50006 7.52172 2.50006 12.0001 2.50006C16.4784 2.50006 18.7176 2.50006 20.1088 3.8913C21.5001 5.28255 21.5001 7.52172 21.5001 12.0001C21.5001 16.4784 21.5001 18.7176 20.1088 20.1088C18.7176 21.5001 16.4784 21.5001 12.0001 21.5001C7.52172 21.5001 5.28255 21.5001 3.8913 20.1088C2.50006 18.7176 2.50006 16.4784 2.50006 12.0001Z", stroke: "currentColor", strokeWidth: "1.5", key: "2" }]
], jm = [
  ["circle", { cx: "15", cy: "12", r: "3", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M9 21C10.6569 21 12 19.6569 12 18V15H9C7.34315 15 6 16.3431 6 18C6 19.6569 7.34315 21 9 21Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 9V15H9C7.34315 15 6 13.6569 6 12C6 10.3431 7.34315 9 9 9H12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M12 3V9H9C7.34315 9 6 7.65685 6 6C6 4.34315 7.34315 3 9 3H12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M12 3V9H15C16.6569 9 18 7.65685 18 6C18 4.34315 16.6569 3 15 3H12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }]
], Rm = [
  ["path", { d: "M9.72727 2C6.46607 2 4.83546 2 3.70307 2.79784C3.37862 3.02643 3.09058 3.29752 2.8477 3.60289C2 4.66867 2 6.20336 2 9.27273V11.8182C2 14.7814 2 16.2629 2.46894 17.4462C3.22281 19.3486 4.81714 20.8491 6.83836 21.5586C8.09563 22 9.66981 22 12.8182 22C14.6173 22 15.5168 22 16.2352 21.7478C17.3902 21.3424 18.3012 20.4849 18.732 19.3979C19 18.7217 19 17.8751 19 16.1818V15.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M15 7.5C15 7.5 15.5 7.5 16 8.5C16 8.5 17.5882 6 19 5.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M22 7C22 9.76142 19.7614 12 17 12C14.2386 12 12 9.76142 12 7C12 4.23858 14.2386 2 17 2C19.7614 2 22 4.23858 22 7Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M2 12C2 13.8409 3.49238 15.3333 5.33333 15.3333C5.99912 15.3333 6.78404 15.2167 7.43137 15.3901C8.00652 15.5442 8.45576 15.9935 8.60988 16.5686C8.78333 17.216 8.66667 18.0009 8.66667 18.6667C8.66667 20.5076 10.1591 22 12 22", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], Tm = [
  ["path", { d: "M7.42857 3.36201C11.3996 0.664089 17.136 2.12432 19.2301 6.41803M10.8571 21.9236C15.5839 22.5822 20 18.8952 20 14.2103V10.3333M7.42857 20.6058C5.35602 19.1977 4 16.8583 4 14.2103V9.75757C4 8.57285 4.27144 7.44988 4.75704 6.44444", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M16 13.8C16 16.1196 14.2091 18 12 18C9.79086 18 8 16.1196 8 13.8V10.2C8 9.55584 8.13811 8.94555 8.38493 8.4M12 6C14.2091 6 16 7.8804 16 10.2", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 10.5L12 13.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], Im = [
  ["path", { d: "M7 19H13C15.8284 19 17.2426 19 18.1213 18.1213C19 17.2426 19 15.8284 19 13V10M19 10C19.7002 10 21.0085 11.9943 21.5 12.5M19 10C18.2998 10 16.9915 11.9943 16.5 12.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M5 7L5 17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["circle", { cx: "5", cy: "5", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "2" }],
  ["circle", { cx: "19", cy: "5", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "3" }],
  ["circle", { cx: "5", cy: "19", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "4" }]
], Am = [
  ["path", { d: "M10 20.5675C6.57143 21.7248 3.71429 20.5675 2 17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M10 22V18.7579C10 18.1596 10.1839 17.6396 10.4804 17.1699C10.6838 16.8476 10.5445 16.3904 10.1771 16.2894C7.13394 15.4528 5 14.1077 5 9.64606C5 8.48611 5.38005 7.39556 6.04811 6.4464C6.21437 6.21018 6.29749 6.09208 6.31748 5.9851C6.33746 5.87813 6.30272 5.73852 6.23322 5.45932C5.95038 4.32292 5.96871 3.11619 6.39322 2.02823C6.39322 2.02823 7.27042 1.74242 9.26698 2.98969C9.72282 3.27447 9.95075 3.41686 10.1515 3.44871C10.3522 3.48056 10.6206 3.41384 11.1573 3.28041C11.8913 3.09795 12.6476 3 13.5 3C14.3524 3 15.1087 3.09795 15.8427 3.28041C16.3794 3.41384 16.6478 3.48056 16.8485 3.44871C17.0493 3.41686 17.2772 3.27447 17.733 2.98969C19.7296 1.74242 20.6068 2.02823 20.6068 2.02823C21.0313 3.11619 21.0496 4.32292 20.7668 5.45932C20.6973 5.73852 20.6625 5.87813 20.6825 5.9851C20.7025 6.09207 20.7856 6.21019 20.9519 6.4464C21.6199 7.39556 22 8.48611 22 9.64606C22 14.1077 19.8661 15.4528 16.8229 16.2894C16.4555 16.3904 16.3162 16.8476 16.5196 17.1699C16.8161 17.6396 17 18.1596 17 18.7579V22", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Dm = [
  ["path", { d: "M15.5 14.5C18.8137 14.5 21.5 11.8137 21.5 8.5C21.5 5.18629 18.8137 2.5 15.5 2.5C12.1863 2.5 9.5 5.18629 9.5 8.5C9.5 9.38041 9.68962 10.2165 10.0303 10.9697L2.5 18.5V21.5H5.5V19.5H7.5V17.5H9.5L13.0303 13.9697C13.7835 14.3104 14.6196 14.5 15.5 14.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M17.5 6.5L16.5 7.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Om = [
  ["path", { d: "M2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M8.42857 10L13.5196 16.3964C13.716 16.6432 13.9002 16.8767 14.2159 16.9639C14.3466 17 14.4882 17 14.7714 17C15.0515 17 15.1915 17 15.2984 16.9455C15.5894 16.7973 15.5714 16.4841 15.5714 16.2V13.4286M8.42857 10V7M8.42857 10V17M8.42857 7H9.53035C10.0067 7 10.2448 7 10.4514 7.10018C10.6581 7.20035 10.8056 7.38733 11.1006 7.76128L15.5714 13.4286M8.42857 7H7M8.42857 17H7M8.42857 17H10M15.5714 7V13.4286M15.5714 7H14M15.5714 7H17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Bm = [
  ["path", { d: "M15.5 12C15.5 13.933 13.933 15.5 12 15.5C10.067 15.5 8.5 13.933 8.5 12C8.5 10.067 10.067 8.5 12 8.5C13.933 8.5 15.5 10.067 15.5 12Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M21.011 14.0965C21.5329 13.9558 21.7939 13.8854 21.8969 13.7508C22 13.6163 22 13.3998 22 12.9669V11.0332C22 10.6003 22 10.3838 21.8969 10.2493C21.7938 10.1147 21.5329 10.0443 21.011 9.90358C19.0606 9.37759 17.8399 7.33851 18.3433 5.40087C18.4817 4.86799 18.5509 4.60156 18.4848 4.44529C18.4187 4.28902 18.2291 4.18134 17.8497 3.96596L16.125 2.98673C15.7528 2.77539 15.5667 2.66972 15.3997 2.69222C15.2326 2.71472 15.0442 2.90273 14.6672 3.27873C13.208 4.73448 10.7936 4.73442 9.33434 3.27864C8.95743 2.90263 8.76898 2.71463 8.60193 2.69212C8.43489 2.66962 8.24877 2.77529 7.87653 2.98663L6.15184 3.96587C5.77253 4.18123 5.58287 4.28891 5.51678 4.44515C5.45068 4.6014 5.51987 4.86787 5.65825 5.4008C6.16137 7.3385 4.93972 9.37763 2.98902 9.9036C2.46712 10.0443 2.20617 10.1147 2.10308 10.2492C2 10.3838 2 10.6003 2 11.0332V12.9669C2 13.3998 2 13.6163 2.10308 13.7508C2.20615 13.8854 2.46711 13.9558 2.98902 14.0965C4.9394 14.6225 6.16008 16.6616 5.65672 18.5992C5.51829 19.1321 5.44907 19.3985 5.51516 19.5548C5.58126 19.7111 5.77092 19.8188 6.15025 20.0341L7.87495 21.0134C8.24721 21.2247 8.43334 21.3304 8.6004 21.3079C8.76746 21.2854 8.95588 21.0973 9.33271 20.7213C10.7927 19.2644 13.2088 19.2643 14.6689 20.7212C15.0457 21.0973 15.2341 21.2853 15.4012 21.3078C15.5682 21.3303 15.7544 21.2246 16.1266 21.0133L17.8513 20.034C18.2307 19.8187 18.4204 19.711 18.4864 19.5547C18.5525 19.3984 18.4833 19.132 18.3448 18.5991C17.8412 16.6616 19.0609 14.6226 21.011 14.0965Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }]
], Fm = [
  ["path", { d: "M18.7088 3.49534C16.8165 2.55382 14.5009 2 12 2C9.4991 2 7.1835 2.55382 5.29116 3.49534C4.36318 3.95706 3.89919 4.18792 3.4496 4.91378C3 5.63965 3 6.34248 3 7.74814V11.2371C3 16.9205 7.54236 20.0804 10.173 21.4338C10.9067 21.8113 11.2735 22 12 22C12.7265 22 13.0933 21.8113 13.8269 21.4338C16.4576 20.0804 21 16.9205 21 11.2371L21 7.74814C21 6.34249 21 5.63966 20.5504 4.91378C20.1008 4.18791 19.6368 3.95706 18.7088 3.49534Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], zm = [
  ["path", { d: "M13 9.25V3.75C13 2.7835 13.7835 2 14.75 2C15.7165 2 16.5 2.7835 16.5 3.75V9.25C16.5 10.2165 15.7165 11 14.75 11C13.7835 11 13 10.2165 13 9.25Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7.5 20.25V14.75C7.5 13.7835 8.2835 13 9.25 13C10.2165 13 11 13.7835 11 14.75V20.25C11 21.2165 10.2165 22 9.25 22C8.2835 22 7.5 21.2165 7.5 20.25Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M14.75 13L20.25 13C21.2165 13 22 13.7835 22 14.75C22 15.7165 21.2165 16.5 20.25 16.5L14.75 16.5C13.7835 16.5 13 15.7165 13 14.75C13 13.7835 13.7835 13 14.75 13Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M3.75 7.5L9.25 7.5C10.2165 7.5 11 8.2835 11 9.25C11 10.2165 10.2165 11 9.25 11L3.75 11C2.7835 11 2 10.2165 2 9.25C2 8.2835 2.7835 7.5 3.75 7.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M7 3.75C7 4.7165 7.7835 5.5 8.75 5.5H10.5V3.75C10.5 2.7835 9.7165 2 8.75 2C7.7835 2 7 2.7835 7 3.75Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M17 20.25C17 19.2835 16.2165 18.5 15.25 18.5H13.5V20.25C13.5 21.2165 14.2835 22 15.25 22C16.2165 22 17 21.2165 17 20.25Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }],
  ["path", { d: "M20.25 7C19.2835 7 18.5 7.7835 18.5 8.75L18.5 10.5H20.25C21.2165 10.5 22 9.7165 22 8.75C22 7.7835 21.2165 7 20.25 7Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "6" }],
  ["path", { d: "M3.75 17C4.7165 17 5.5 16.2165 5.5 15.25V13.5L3.75 13.5C2.7835 13.5 2 14.2835 2 15.25C2 16.2165 2.7835 17 3.75 17Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "7" }]
], qm = [
  ["path", { d: "M15 2L15.5387 4.39157C15.9957 6.42015 17.5798 8.00431 19.6084 8.46127L22 9L19.6084 9.53873C17.5798 9.99569 15.9957 11.5798 15.5387 13.6084L15 16L14.4613 13.6084C14.0043 11.5798 12.4202 9.99569 10.3916 9.53873L8 9L10.3916 8.46127C12.4201 8.00431 14.0043 6.42015 14.4613 4.39158L15 2Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7 12L7.38481 13.7083C7.71121 15.1572 8.84275 16.2888 10.2917 16.6152L12 17L10.2917 17.3848C8.84275 17.7112 7.71121 18.8427 7.38481 20.2917L7 22L6.61519 20.2917C6.28879 18.8427 5.15725 17.7112 3.70827 17.3848L2 17L3.70827 16.6152C5.15725 16.2888 6.28879 15.1573 6.61519 13.7083L7 12Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], Hm = [
  ["path", { d: "M5 14L8.5 17.5L19 6.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], Um = [
  ["path", { d: "M3.74416 16.1113L8.66248 12.5982C9.18807 12.2228 9.5 11.6167 9.5 10.9708V7.5C9.5 4.73858 11.7386 2.5 14.5 2.5H18L14.9811 6.81268C14.7029 7.2102 14.7501 7.75013 15.0932 8.09325L15.9068 8.90675C16.2499 9.24987 16.7898 9.29714 17.1873 9.01888L21.5 6V9.5C21.5 12.2614 19.2614 14.5 16.5 14.5H13.0292C12.3833 14.5 11.7772 14.8119 11.4018 15.3375L7.88869 20.2558C7.33099 21.0366 6.43055 21.5 5.47105 21.5C3.83018 21.5 2.5 20.1698 2.5 18.529C2.5 17.5695 2.96338 16.669 3.74416 16.1113Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], Bl = typeof window > "u" ? he.useEffect : he.useLayoutEffect, Vm = {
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
}, Od = { dark: [255, 90, 0], light: [24, 24, 27] }, Wm = 150, Qm = 200, Bd = 80, Fd = 5, zd = 5, Gm = [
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
], pr = (l, p, o) => Math.min(o, Math.max(p, l)), xt = (l) => l, qd = (l) => {
  if (!l) return null;
  const p = String(l).trim(), o = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(p);
  if (o) {
    const f = o[1].length === 3 ? o[1].replace(/./g, (s) => s + s) : o[1];
    return [0, 2, 4].map((s) => parseInt(f.slice(s, s + 2), 16));
  }
  const k = p.match(/[\d.]+/g);
  return k && k.length >= 3 && /^(rgba?\(|[\d.\s,]+$)/i.test(p) ? k.slice(0, 3).map((f) => pr(Math.round(parseFloat(f)), 0, 255)) : null;
}, Km = (l) => {
  const [p, o, k] = l.map((f) => f / 255);
  return 0.2126 * p + 0.7152 * o + 0.0722 * k > 0.55 ? "#121016" : "#ffffff";
}, jn = [3.1, 3.8, 3.5, 4.9, 4.4, 5.8, 5.3, 6.9, 6.5, 8.2, 9.4, 12.4], Ym = (l, p, o) => {
  const s = Math.min(...l) * 0.7, u = Math.max(...l), h = l.map((D, z) => [
    z / (l.length - 1) * p,
    6 + (1 - (D - s) / (u - s)) * (o - 6 - 2)
  ]), g = h.length, b = [];
  for (let D = 0; D < g - 1; D++)
    b.push((h[D + 1][1] - h[D][1]) / (h[D + 1][0] - h[D][0]));
  const v = h.map((D, z) => z === 0 ? b[0] : z === g - 1 ? b[g - 2] : b[z - 1] * b[z] > 0 ? (b[z - 1] + b[z]) / 2 : 0);
  for (let D = 0; D < g - 1; D++) {
    if (b[D] === 0) {
      v[D] = 0, v[D + 1] = 0;
      continue;
    }
    const z = v[D] / b[D], re = v[D + 1] / b[D], ge = z * z + re * re;
    if (ge > 9) {
      const Z = 3 / Math.sqrt(ge);
      v[D] = Z * z * b[D], v[D + 1] = Z * re * b[D];
    }
  }
  let S = `M${h[0][0].toFixed(2)},${h[0][1].toFixed(2)}`;
  const _ = [];
  for (let D = 0; D < g - 1; D++) {
    const [z, re] = h[D], [ge, Z] = h[D + 1], j = (ge - z) / 3, ne = [z + j, re + v[D] * j], X = [ge - j, Z - v[D + 1] * j];
    S += ` C${ne[0].toFixed(2)},${ne[1].toFixed(2)} ${X[0].toFixed(2)},${X[1].toFixed(2)} ${ge.toFixed(2)},${Z.toFixed(2)}`;
    for (let $ = 0; $ < 12; $++) {
      const A = $ / 12, le = 1 - A;
      _.push([
        le * le * le * z + 3 * le * le * A * ne[0] + 3 * le * A * A * X[0] + A * A * A * ge,
        le * le * le * re + 3 * le * le * A * ne[1] + 3 * le * A * A * X[1] + A * A * A * Z
      ]);
    }
  }
  _.push(h[g - 1]);
  const R = `${S} L${p.toFixed(2)},${o.toFixed(2)} L0,${o.toFixed(2)} Z`;
  return { line: S, area: R, samples: _ };
}, Zm = (l, p) => {
  let o = 1;
  for (; o < l.length - 1 && l[o][0] < p; ) o++;
  const [k, f] = l[o - 1], [s, u] = l[o], h = s === k ? 0 : pr((p - k) / (s - k), 0, 1);
  return f + (u - f) * h;
}, Xm = () => {
  const l = he.useRef(null), p = he.useRef(null), o = he.useRef(null), k = he.useRef(null), f = he.useRef(null), s = he.useRef(null), [u, h] = he.useState(null);
  Bl(() => {
    const S = p.current;
    if (!S) return;
    const _ = () => {
      const D = { width: S.clientWidth, height: S.clientHeight };
      h(
        (z) => z && z.width === D.width && z.height === D.height ? z : D
      );
    };
    _();
    const R = new ResizeObserver(_);
    return R.observe(S), () => R.disconnect();
  }, []);
  const g = he.useMemo(
    () => u && u.width > 4 && u.height > 4 ? Ym(jn, u.width, u.height) : null,
    [u]
  ), b = (S) => {
    const _ = p.current, R = l.current, D = o.current, z = k.current, re = f.current, ge = s.current;
    if (!g || !_ || !R || !D || !z || !re || !ge) return;
    const Z = _.getBoundingClientRect(), j = pr(S.clientX - Z.left, 0, Z.width), ne = Zm(g.samples, j), X = j / Math.max(1, Z.width) * (jn.length - 1), $ = Math.floor(X), A = Math.min(jn.length - 1, $ + 1), le = jn[$] + (jn[A] - jn[$]) * (X - $);
    R.dataset.scrub = "", D.style.transform = `translateX(${j.toFixed(1)}px)`, z.style.transform = `translateY(${ne.toFixed(1)}px)`, re.textContent = `${le.toFixed(1)}k`, ge.textContent = `Mo ${Math.round(X) + 1}`;
  }, v = () => {
    l.current && delete l.current.dataset.scrub, f.current && (f.current.textContent = `${jn[jn.length - 1].toFixed(1)}k`), s.current && (s.current.textContent = "Verified");
  };
  return /* @__PURE__ */ d.jsxs(
    "div",
    {
      ref: l,
      className: "magic-bento__chart",
      onPointerMove: b,
      onPointerDown: b,
      onPointerLeave: v,
      children: [
        /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__figure", children: [
          /* @__PURE__ */ d.jsxs("span", { ref: f, className: "magic-bento__figure-value", children: [
            jn[jn.length - 1].toFixed(1),
            "k"
          ] }),
          /* @__PURE__ */ d.jsx("span", { ref: s, className: "magic-bento__figure-note", children: "Verified" })
        ] }),
        /* @__PURE__ */ d.jsxs("div", { ref: p, className: "magic-bento__plot", children: [
          g && u && /* @__PURE__ */ d.jsxs("svg", { viewBox: `0 0 ${u.width} ${u.height}`, "aria-hidden": "true", children: [
            /* @__PURE__ */ d.jsx("path", { className: "magic-bento__chart-area", d: g.area }),
            /* @__PURE__ */ d.jsx("path", { className: "magic-bento__chart-line", d: g.line, pathLength: "1" })
          ] }),
          /* @__PURE__ */ d.jsx("span", { ref: o, className: "magic-bento__scrub", children: /* @__PURE__ */ d.jsx("span", { ref: k, className: "magic-bento__scrub-dot" }) })
        ] })
      ]
    }
  );
}, Hd = [42, 58, 49, 71, 63, 88, 76], Jm = () => /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__bars", children: [
  /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__figure", children: [
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__figure-value", children: "12-Point" }),
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__figure-note", children: "PPI Matrix" })
  ] }),
  /* @__PURE__ */ d.jsx("div", { className: "magic-bento__bars-plot", children: Hd.map((l, p) => /* @__PURE__ */ d.jsx(
    "span",
    {
      className: "magic-bento__bar",
      "data-peak": l === Math.max(...Hd) ? "" : void 0,
      style: xt({ "--h": l / 100, "--i": p })
    },
    p
  )) })
] }), Ud = /* @__PURE__ */ d.jsx("svg", { width: "16", height: "18", viewBox: "0 0 16 18", "aria-hidden": "true", children: /* @__PURE__ */ d.jsx(
  "path",
  {
    d: "M2.2 1.6 13.4 9.9c.5.4.3 1.2-.4 1.3l-4.6.6-2.2 4.2c-.3.6-1.2.5-1.4-.1L1.2 2.4c-.2-.6.5-1.1 1-.8Z",
    strokeWidth: "1.2",
    strokeLinejoin: "round"
  }
) }), ef = () => /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__collab magic-bento__well", children: [
  /* @__PURE__ */ d.jsx("span", { className: "magic-bento__doc-title", children: "Inspection Dossier" }),
  /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__lines", children: [
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__line", style: xt({ "--w": "92%" }) }),
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__line", style: xt({ "--w": "78%" }) }),
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__line", style: xt({ "--w": "86%" }) }),
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__line", style: xt({ "--w": "44%" }) }),
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__line magic-bento__line--gap", style: xt({ "--w": "88%" }) }),
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__line", style: xt({ "--w": "70%" }), children: /* @__PURE__ */ d.jsx("span", { className: "magic-bento__selection", style: xt({ "--from": "18%", "--span": "58%" }), children: /* @__PURE__ */ d.jsx("span", { className: "magic-bento__caret" }) }) }),
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__line", style: xt({ "--w": "82%" }) })
  ] }),
  /* @__PURE__ */ d.jsxs(
    "span",
    {
      className: "magic-bento__cursor magic-bento__cursor--primary",
      style: xt({ "--x": "58%", "--y": "52%", "--i": 0, "--path": "magic-bento-path-a" }),
      children: [
        Ud,
        /* @__PURE__ */ d.jsx("span", { className: "magic-bento__cursor-name", children: "Inspector" })
      ]
    }
  ),
  /* @__PURE__ */ d.jsxs(
    "span",
    {
      className: "magic-bento__cursor magic-bento__cursor--secondary",
      style: xt({ "--x": "30%", "--y": "24%", "--i": 1, "--path": "magic-bento-path-b" }),
      children: [
        Ud,
        /* @__PURE__ */ d.jsx("span", { className: "magic-bento__cursor-name", children: "Admin" })
      ]
    }
  )
] }), Vd = [
  { label: "Engine & Idle", time: "OK" },
  { label: "Brakes & Forks", time: "OK" },
  { label: "Docs & Chassis", time: "OK" },
  { label: "Report Signoff", time: "LIVE" }
], tf = () => /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__flow", style: xt({ "--n": Vd.length }), children: [
  /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__flow-trigger magic-bento__tile", children: [
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__flow-glyph", children: /* @__PURE__ */ d.jsx(un, { icon: Im, size: 15, strokeWidth: 1.8 }) }),
    /* @__PURE__ */ d.jsxs("span", { className: "magic-bento__flow-copy", children: [
      /* @__PURE__ */ d.jsx("span", { className: "magic-bento__flow-name", children: "PPI Verification Pipeline" }),
      /* @__PURE__ */ d.jsx("span", { className: "magic-bento__flow-meta magic-bento__flow-hash", children: "12-section audit" })
    ] })
  ] }),
  /* @__PURE__ */ d.jsxs("ol", { className: "magic-bento__steps magic-bento__well", children: [
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__rail", "aria-hidden": "true", children: /* @__PURE__ */ d.jsx("span", { className: "magic-bento__rail-fill" }) }),
    Vd.map((l, p) => /* @__PURE__ */ d.jsxs("li", { className: "magic-bento__step", style: xt({ "--i": p }), children: [
      /* @__PURE__ */ d.jsxs("span", { className: "magic-bento__status", children: [
        /* @__PURE__ */ d.jsx("span", { className: "magic-bento__pending" }),
        /* @__PURE__ */ d.jsx("span", { className: "magic-bento__spinner" }),
        /* @__PURE__ */ d.jsx("span", { className: "magic-bento__done", children: /* @__PURE__ */ d.jsx(un, { icon: Hm, size: 11, strokeWidth: 2.6 }) })
      ] }),
      l.label,
      /* @__PURE__ */ d.jsx("span", { className: "magic-bento__step-time", children: l.time })
    ] }, l.label))
  ] })
] }), Ol = [
  { icon: zm, x: "17%", y: "24%" },
  { icon: Am, x: "83%", y: "24%" },
  { icon: jm, x: "17%", y: "78%" },
  { icon: Om, x: "83%", y: "78%" }
], nf = () => /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__hub", children: [
  /* @__PURE__ */ d.jsx("svg", { className: "magic-bento__hub-links", viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", children: Ol.map((l) => /* @__PURE__ */ d.jsx("line", { x1: parseFloat(l.x), y1: parseFloat(l.y), x2: "50", y2: "51", pathLength: "1" }, l.x + l.y)) }),
  Ol.map((l, p) => /* @__PURE__ */ d.jsx(
    "span",
    {
      className: "magic-bento__packet",
      style: xt({ "--x": l.x, "--y": l.y, "--i": p })
    },
    `packet-${p}`
  )),
  Ol.map((l, p) => /* @__PURE__ */ d.jsx(
    "span",
    {
      className: "magic-bento__hub-node magic-bento__tile",
      style: xt({ "--x": l.x, "--y": l.y, "--s": "26px", "--i": p + 1 }),
      children: /* @__PURE__ */ d.jsx(un, { icon: l.icon, size: 14, strokeWidth: 1.8 })
    },
    l.x + l.y
  )),
  /* @__PURE__ */ d.jsx(
    "span",
    {
      className: "magic-bento__hub-node magic-bento__tile",
      style: xt({ "--x": "50%", "--y": "51%", "--s": "34px", "--i": 0 }),
      children: /* @__PURE__ */ d.jsx(un, { icon: qm, size: 17, strokeWidth: 1.8 })
    }
  )
] }), rf = [
  { icon: Dm, label: "ID Check" },
  { icon: Tm, label: "RC Docs" }
], af = () => /* @__PURE__ */ d.jsx("div", { className: "magic-bento__shield", children: rf.map((l, p) => /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__setting magic-bento__tile", children: [
  /* @__PURE__ */ d.jsx(un, { icon: l.icon, size: 14, strokeWidth: 1.8 }),
  /* @__PURE__ */ d.jsx("span", { className: "magic-bento__setting-label", children: l.label }),
  /* @__PURE__ */ d.jsx("span", { className: "magic-bento__switch", style: xt({ "--i": p }) })
] }, l.label)) }), sf = {
  analytics: Xm,
  dashboard: Jm,
  collaboration: ef,
  automation: tf,
  integration: nf,
  security: af
}, Wd = /* @__PURE__ */ new Set([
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
]), lf = /* @__PURE__ */ new Set([
  "magic-bento-wait",
  "magic-bento-run",
  "magic-bento-check",
  "magic-bento-rail",
  "magic-bento-fade"
]), Qd = (l) => {
  var o, k;
  const p = (k = (o = l.effect) == null ? void 0 : o.getTiming) == null ? void 0 : k.call(o);
  return p ? p.iterations !== 1 / 0 : !1;
}, Gd = (l) => l.animationName || "", of = ({
  items: l = Gm,
  columns: p = 4,
  rowHeight: o = 200,
  gap: k = 12,
  radius: f = 20,
  theme: s = "dark",
  glowColor: u = "255, 90, 0",
  textAutoHide: h = !0,
  enableBorderGlow: g = !0,
  enableSpotlight: b = !0,
  spotlightRadius: v = 300,
  enableStars: S = !1,
  particleCount: _ = 24,
  enableTilt: R = !1,
  enableMagnetism: D = !1,
  clickEffect: z = !0,
  intro: re = !0,
  disableAnimations: ge = !1,
  onItemClick: Z,
  className: j = "",
  style: ne
}) => {
  const X = he.useRef(null), $ = he.useRef([]), A = he.useRef([]), le = he.useRef([]), Ie = he.useRef(null), [Ke, tt] = he.useState(Math.max(1, Math.round(p))), nt = s === "light" ? "light" : "dark", ye = qd(u) ?? Od[nt], ve = {
    items: l,
    columns: Math.max(1, Math.round(p)),
    gap: Math.max(0, k),
    enableBorderGlow: g,
    enableSpotlight: b,
    spotlightRadius: Math.max(40, v),
    enableStars: S,
    particleCount: pr(Math.round(_), 0, 120),
    enableTilt: R,
    enableMagnetism: D,
    clickEffect: z,
    intro: re,
    disableAnimations: ge,
    onItemClick: Z,
    glow: ye
  }, fe = he.useRef(ve);
  fe.current = ve, Bl(() => {
    const U = X.current;
    if (!U) return;
    const E = window.matchMedia("(prefers-reduced-motion: reduce)").matches, L = !fe.current.disableAnimations && !E, se = L && fe.current.intro;
    L ? U.dataset.motion = "" : delete U.dataset.motion, se ? U.dataset.intro = "" : delete U.dataset.intro;
    const J = { x: -1e5, y: -1e5, inside: !1, down: -1 }, ee = { x: -1e5, y: -1e5, near: 0, ready: !1 }, M = [], I = { x: 0, y: 0, t: -1, duration: 1.1, reach: 800 };
    let x = [], B = null, te = !0, we = 0, Y = 0, Se = !0, Me = !se, je = 0, Re = 0;
    const ct = [], vt = (G) => (M[G] || (M[G] = {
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
    }), M[G]), Le = (G, ie, Ce, De) => {
      ie.written[Ce] !== De && (ie.written[Ce] = De, G.style.setProperty(Ce, De));
    }, xe = () => {
      te = !1, B = U.getBoundingClientRect(), x = $.current.map((ie) => ie ? ie.getBoundingClientRect() : null);
      const G = Math.min(window.devicePixelRatio || 1, 2);
      le.current.forEach((ie, Ce) => {
        const De = x[Ce];
        if (!ie || !De) return;
        const st = Math.max(1, Math.round(De.width * G)), Kt = Math.max(1, Math.round(De.height * G));
        (ie.width !== st || ie.height !== Kt) && (ie.width = st, ie.height = Kt);
      });
    }, Be = (G, ie) => {
      const Ce = fe.current.particleCount, De = vt(G);
      return De.particles && De.particles.length === Ce || (De.particles = Array.from({ length: Ce }, () => ({
        x: Math.random() * ie.width,
        y: Math.random() * ie.height,
        vx: (Math.random() - 0.5) * 6,
        vy: -4 - Math.random() * 10,
        size: 0.6 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        rate: 1.2 + Math.random() * 2.4
      }))), De.particles;
    }, Ye = (G, ie, Ce, De, st, Kt, Sn) => {
      const mn = le.current[G];
      if (!mn) return;
      const Ot = mn.getContext("2d");
      if (!Ot) return;
      const Vn = mn.width / Math.max(1, ie.width);
      if (Ot.setTransform(1, 0, 0, 1, 0, 0), Ot.clearRect(0, 0, mn.width, mn.height), Ce.stars < 4e-3) return;
      const nn = fe.current, Ue = Be(G, ie), Nt = nn.spotlightRadius * 0.75, [Et, de, $n] = nn.glow;
      Ot.setTransform(Vn, 0, 0, Vn, 0, 0);
      for (const Ve of Ue) {
        Ve.x += Ve.vx * Kt, Ve.y += Ve.vy * Kt, Ve.y < -4 && (Ve.y = ie.height + 4, Ve.x = Math.random() * ie.width), Ve.x < -4 && (Ve.x = ie.width + 4), Ve.x > ie.width + 4 && (Ve.x = -4);
        const rn = Math.hypot(Ve.x - De, Ve.y - st) / Nt;
        if (rn >= 1) continue;
        const mr = 1 - rn * rn * (3 - 2 * rn), fn = 0.55 + 0.45 * Math.sin(Sn * 1e-3 * Ve.rate + Ve.phase), Rn = Ce.stars * mr * fn;
        Rn < 0.01 || (Ot.fillStyle = `rgba(${Et}, ${de}, ${$n}, ${Rn.toFixed(3)})`, Ot.beginPath(), Ot.arc(Ve.x, Ve.y, Ve.size, 0, Math.PI * 2), Ot.fill());
      }
    }, dt = (G, ie) => {
      if (!(!L || !G.getAnimations))
        for (const Ce of G.getAnimations({ subtree: !0 })) {
          if (!ie.has(Gd(Ce)) || !Qd(Ce)) continue;
          const De = Ce.effect instanceof KeyframeEffect ? Ce.effect.target : null;
          De instanceof Element && De.classList.contains("magic-bento__cursor") || (Ce.currentTime = 0, Ce.play());
        }
    }, Ae = (G, ie, Ce) => {
      !L || !B || (I.x = G, I.y = ie, I.t = 0, I.duration = Ce, I.reach = Math.max(
        Math.hypot(G - B.left, ie - B.top),
        Math.hypot(G - B.right, ie - B.top),
        Math.hypot(G - B.left, ie - B.bottom),
        Math.hypot(G - B.right, ie - B.bottom)
      ) + 140);
    }, at = (G) => {
      we = 0;
      const ie = Math.min(0.05, (G - Y) / 1e3 || 0);
      Y = G, te && xe();
      const Ce = fe.current, De = A.current;
      let st = !1;
      const Kt = Ce.spotlightRadius * 0.5, Sn = J.inside && B && J.x > B.left - Kt && J.x < B.right + Kt && J.y > B.top - Kt && J.y < B.bottom + Kt ? 1 : 0;
      !ee.ready && Sn && (ee.x = J.x, ee.y = J.y, ee.ready = !0);
      const mn = 1 - Math.exp(-ie / 0.05);
      ee.x += (J.x - ee.x) * mn, ee.y += (J.y - ee.y) * mn;
      const Ot = 1 - Math.exp(-ie / (Sn > ee.near ? 0.12 : 0.4));
      ee.near += (Sn - ee.near) * Ot, Math.abs(Sn - ee.near) < 2e-3 ? ee.near = Sn : st = !0, Math.abs(J.x - ee.x) + Math.abs(J.y - ee.y) > 0.3 && (st = !0);
      let Vn = 0, nn = 0;
      if (I.t >= 0) {
        I.t += ie;
        const Ue = Math.min(1, I.t / I.duration);
        Vn = I.reach * (1 - Math.pow(1 - Ue, 2.2)), nn = Math.pow(1 - Ue, 1.3), Ue >= 1 ? (I.t = -1, nn = 0) : st = !0;
      }
      De.forEach((Ue, Nt) => {
        const Et = x[Nt];
        if (!Ue || !Et) return;
        const de = vt(Nt), $n = ee.x - Et.left, Ve = ee.y - Et.top, rn = J.x - Et.left, mr = J.y - Et.top, fn = J.inside && Me && rn >= 0 && mr >= 0 && rn <= Et.width && mr <= Et.height;
        fn !== de.active && (de.active = fn, fn ? (Ue.dataset.active = "", G - (ct[Nt] || -1e9) > 3200 && Ue.querySelector(".magic-bento__steps") && (ct[Nt] = G, dt(Ue, lf))) : delete Ue.dataset.active);
        const Rn = fn && Ce.enableSpotlight ? 1 : 0;
        de.hot += (Rn - de.hot) * (1 - Math.exp(-ie / (Rn > de.hot ? 0.14 : 0.32))), Math.abs(Rn - de.hot) < 2e-3 ? de.hot = Rn : st = !0;
        const Cn = pr(rn / Math.max(1, Et.width), 0, 1) - 0.5, ti = pr(mr / Math.max(1, Et.height), 0, 1) - 0.5, ni = fn && Ce.enableTilt && L, Bi = fn && Ce.enableMagnetism && L, Lr = [
          ni ? -ti * 2 * Fd : 0,
          ni ? Cn * 2 * Fd : 0,
          Bi ? Cn * 2 * zd : 0,
          Bi ? ti * 2 * zd : 0
        ], Fi = [
          ["rx", "vrx"],
          ["ry", "vry"],
          ["tx", "vtx"],
          ["ty", "vty"]
        ], Nr = Math.max(1, Math.ceil(ie / (1 / 240))), fr = ie / Nr;
        Fi.forEach(([Bt, We], ii) => {
          for (let Pr = 0; Pr < Nr; Pr++)
            de[We] += (170 * (Lr[ii] - de[Bt]) - 20 * de[We]) * fr, de[Bt] += de[We] * fr;
          Math.abs(Lr[ii] - de[Bt]) < 2e-3 && Math.abs(de[We]) < 0.01 ? (de[Bt] = Lr[ii], de[We] = 0) : st = !0;
        });
        const ri = J.down === Nt && Ce.clickEffect && L ? 0.985 : 1;
        for (let Bt = 0; Bt < Nr; Bt++)
          de.vpress += (420 * (ri - de.press) - 28 * de.vpress) * fr, de.press += de.vpress * fr;
        if (Math.abs(ri - de.press) < 2e-4 && Math.abs(de.vpress) < 1e-3 ? (de.press = ri, de.vpress = 0) : st = !0, Le(Ue, de, "--mb-x", `${$n.toFixed(1)}px`), Le(Ue, de, "--mb-y", `${Ve.toFixed(1)}px`), Le(Ue, de, "--mb-near", (Ce.enableBorderGlow ? ee.near : 0).toFixed(3)), Le(Ue, de, "--mb-hot", de.hot.toFixed(3)), Le(Ue, de, "--mb-rx", `${de.rx.toFixed(3)}deg`), Le(Ue, de, "--mb-ry", `${de.ry.toFixed(3)}deg`), Le(Ue, de, "--mb-tx", `${de.tx.toFixed(2)}px`), Le(Ue, de, "--mb-ty", `${de.ty.toFixed(2)}px`), Le(Ue, de, "--mb-press", de.press.toFixed(4)), Le(Ue, de, "--mb-wx", `${(I.x - Et.left).toFixed(1)}px`), Le(Ue, de, "--mb-wy", `${(I.y - Et.top).toFixed(1)}px`), Le(Ue, de, "--mb-wr", `${Vn.toFixed(1)}px`), Le(Ue, de, "--mb-wa", nn.toFixed(3)), Ce.enableStars && le.current[Nt]) {
          const Bt = fn && L ? 1 : 0;
          de.stars += (Bt - de.stars) * (1 - Math.exp(-ie / (Bt ? 0.3 : 0.5))), de.stars < 4e-3 && !Bt && (de.stars = 0), de.stars > 0 || Bt ? (Ye(Nt, Et, de, $n, Ve, ie, G), de.drawn = !0, st = !0) : de.drawn && (Ye(Nt, Et, de, $n, Ve, ie, G), de.drawn = !1);
        }
      }), st && Se && (we = requestAnimationFrame(at));
    }, Fe = () => {
      we || !Se || (Y = performance.now(), we = requestAnimationFrame(at));
    }, Je = (G) => {
      if (!(G instanceof Element)) return -1;
      const ie = G.closest(".magic-bento__card");
      return ie instanceof HTMLElement ? A.current.indexOf(ie) : -1;
    }, ht = (G) => {
      J.x = G.clientX, J.y = G.clientY, J.inside = !0, Fe();
    }, $t = (G) => {
      G.relatedTarget || (J.inside = !1, J.down = -1, Fe());
    }, Ct = (G) => {
      J.x = G.clientX, J.y = G.clientY, J.inside = !0, J.down = Je(G.target), Fe();
    }, Qt = () => {
      J.down < 0 || (J.down = -1, Fe());
    }, tn = (G, ie, Ce) => {
      const De = fe.current, st = A.current[G];
      st && (De.clickEffect && (te && xe(), Ae(ie, Ce, 1.1), dt(st, Wd), ct[G] = performance.now()), Fe());
    }, wn = (G) => {
      const ie = Je(G.target), Ce = A.current[ie];
      if (Ce)
        if (G.detail === 0) {
          const De = Ce.getBoundingClientRect();
          tn(ie, De.left + De.width / 2, De.top + De.height / 2);
        } else tn(ie, G.clientX, G.clientY);
    }, Hn = (G) => {
      if (G.key !== "Enter" && G.key !== " ") return;
      const ie = A.current[Je(G.target)];
      !ie || G.target !== ie || ie.tagName === "A" || (G.preventDefault(), ie.click());
    }, Un = () => {
      te = !0, Fe();
    }, ze = new ResizeObserver(() => {
      const G = fe.current, ie = U.clientWidth, Ce = (st) => (ie - G.gap * (st - 1)) / st, De = Ce(G.columns) >= Wm ? G.columns : G.columns >= 2 && Ce(2) >= Qm ? 2 : 1;
      tt(De), te = !0, Fe();
    });
    ze.observe(U);
    const Gt = () => {
      Me = !0;
      let G = 0;
      $.current.forEach((ie) => {
        ie && (ie.style.setProperty("--mb-delay", `${G++ * Bd}ms`), ie.dataset.state = "in");
      }), te && xe(), Re = window.setTimeout(() => {
        B && Ae(B.left, B.top, 1.7), Fe();
      }, 260), je = window.setTimeout(
        () => {
          $.current.forEach((ie) => ie == null ? void 0 : ie.style.setProperty("--mb-delay", "0ms"));
        },
        G * Bd + 2600
      ), Fe();
    };
    let Qe = null;
    if (se && typeof IntersectionObserver < "u")
      Qe = new IntersectionObserver(
        (G, ie) => {
          G.some((Ce) => Ce.isIntersecting) && (ie.disconnect(), Gt());
        },
        { threshold: 0.15 }
      ), Qe.observe(U);
    else if ($.current.forEach((G) => {
      G && (G.style.setProperty("--mb-delay", "0ms"), G.dataset.state = "in");
    }), L)
      for (const G of U.getAnimations ? U.getAnimations({ subtree: !0 }) : [])
        Wd.has(Gd(G)) && Qd(G) && G.finish();
    const xn = new IntersectionObserver((G) => {
      Se = G.some((ie) => ie.isIntersecting), Se && (te = !0, Fe());
    });
    return xn.observe(U), window.addEventListener("pointermove", ht, { passive: !0 }), window.addEventListener("pointerdown", Ct, { passive: !0 }), window.addEventListener("pointerup", Qt, { passive: !0 }), window.addEventListener("pointercancel", Qt, { passive: !0 }), window.addEventListener("scroll", Un, { passive: !0, capture: !0 }), window.addEventListener("resize", Un, { passive: !0 }), document.addEventListener("pointerout", $t), U.addEventListener("click", wn), U.addEventListener("keydown", Hn), Ie.current = {
      sync: () => {
        $.current.forEach((G) => {
          !G || !Me && se || G.dataset.state !== "in" && (G.style.setProperty("--mb-delay", "0ms"), G.dataset.state = "in");
        }), te = !0, Fe();
      }
    }, () => {
      cancelAnimationFrame(we), window.clearTimeout(je), window.clearTimeout(Re), Qe == null || Qe.disconnect(), xn.disconnect(), ze.disconnect(), window.removeEventListener("pointermove", ht), window.removeEventListener("pointerdown", Ct), window.removeEventListener("pointerup", Qt), window.removeEventListener("pointercancel", Qt), window.removeEventListener("scroll", Un, { capture: !0 }), window.removeEventListener("resize", Un), document.removeEventListener("pointerout", $t), U.removeEventListener("click", wn), U.removeEventListener("keydown", Hn), Ie.current = null;
    };
  }, []), Bl(() => {
    var U;
    (U = Ie.current) == null || U.sync();
  }, [l, Ke, o, k, f, S, b, g]);
  const Pe = Od[nt], Ee = qd(u) ?? Pe, O = Math.max(0, f), Q = Math.max(1, Ke);
  return $.current.length = l.length, A.current.length = l.length, le.current.length = l.length, /* @__PURE__ */ d.jsx(
    "div",
    {
      ref: X,
      className: `magic-bento ${j}`.trim(),
      "data-autohide": h ? "" : void 0,
      "data-motion": ge ? void 0 : "",
      "data-intro": re && !ge ? "" : void 0,
      style: {
        ...xt({
          ...Vm[nt],
          "--mb-glow-rgb": ye.join(", "),
          "--mb-accent-rgb": Ee.join(", "),
          "--mb-accent-ink": Km(Ee),
          "--mb-radius": `${O}px`,
          "--mb-inner-radius": `${Math.round(pr(O * 0.5, 6, 12))}px`,
          "--mb-pad": `${Math.round(pr(O * 0.85, 14, 20))}px`,
          "--mb-spot-size": `${Math.max(40, v)}px`,
          "--mb-border-size": `${Math.round(Math.max(40, v) * 0.75)}px`
        }),
        gridTemplateColumns: `repeat(${Q}, minmax(0, 1fr))`,
        gridAutoRows: Q === 1 ? `minmax(${o}px, auto)` : `${o}px`,
        gap: `${Math.max(0, k)}px`,
        ...ne
      },
      children: l.map((U, E) => {
        const L = U ?? {}, se = typeof L.visual == "string" ? sf[L.visual] : null, J = se ? /* @__PURE__ */ d.jsx(se, {}) : typeof L.visual == "string" ? null : L.visual, ee = !!(L.href || L.onClick || Z), M = (B) => {
          var te;
          (te = L.onClick) == null || te.call(L, B), Z == null || Z(L, E);
        }, I = {
          ref: (B) => {
            A.current[E] = B;
          },
          className: "magic-bento__card",
          "data-clickable": ee ? "" : void 0,
          "data-image": L.image ? "" : void 0,
          onClick: ee ? M : void 0
        }, x = /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
          L.image && /* @__PURE__ */ d.jsx("img", { className: "magic-bento__image", src: L.image, alt: "", draggable: !1 }),
          L.image && /* @__PURE__ */ d.jsx("span", { className: "magic-bento__scrim" }),
          b && /* @__PURE__ */ d.jsx("span", { className: "magic-bento__light" }),
          S && /* @__PURE__ */ d.jsx(
            "canvas",
            {
              ref: (B) => {
                le.current[E] = B;
              },
              className: "magic-bento__stars",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ d.jsx("div", { className: "magic-bento__content", children: L.content ?? /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
            (L.icon || L.label) && /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__header", children: [
              L.icon && /* @__PURE__ */ d.jsx("span", { className: "magic-bento__icon", children: L.icon }),
              L.label && /* @__PURE__ */ d.jsx("span", { className: "magic-bento__label", children: L.label })
            ] }),
            J && /* @__PURE__ */ d.jsx("div", { className: "magic-bento__visual", "aria-hidden": "true", children: J }),
            (L.title || L.description) && /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__text", children: [
              L.title && /* @__PURE__ */ d.jsx("h3", { className: "magic-bento__title", children: L.title }),
              L.description && /* @__PURE__ */ d.jsx("p", { className: "magic-bento__description", children: L.description })
            ] })
          ] }) }),
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__rim" }),
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__border" })
        ] });
        return /* @__PURE__ */ d.jsx(
          "div",
          {
            ref: (B) => {
              $.current[E] = B;
            },
            className: "magic-bento__cell",
            style: {
              gridColumn: `span ${Math.min(Q, Math.max(1, Math.round(L.colSpan ?? 1)))}`,
              gridRow: `span ${Math.max(1, Math.round(L.rowSpan ?? 1))}`
            },
            children: L.href ? /* @__PURE__ */ d.jsx("a", { ...I, href: L.href, "data-link": L.spa ? "" : void 0, target: L.target, rel: L.rel, children: x }) : /* @__PURE__ */ d.jsx(
              "div",
              {
                ...I,
                role: ee ? "button" : void 0,
                tabIndex: ee ? 0 : void 0,
                "aria-label": ee ? L.title : void 0,
                children: x
              }
            )
          },
          L.id ?? E
        );
      })
    }
  );
};
function Kd(l) {
  return l == null || Number.isNaN(Number(l)) ? "—" : "₹" + Number(l).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}
function cf(l) {
  return l == null ? "—" : Number(l).toLocaleString("en-IN") + " km";
}
function df(l) {
  return l ? String(l).slice(0, 10) : "—";
}
function uf({
  item: l,
  fee: p,
  isInCompare: o,
  onBookPpi: k,
  onToggleCompare: f,
  onChatSeller: s,
  onAddToGarage: u,
  onReportListing: h,
  onNavigate: g
}) {
  var re, ge;
  const b = l.vehicle || {}, v = l.gallery || [], S = l.seller || {}, _ = l.completeness || { completeness_score: 0, factors: [], disclaimer: "" }, R = S.verified_badges || [], D = l.approved_inspection, z = [
    {
      id: "specs-overview",
      colSpan: 2,
      rowSpan: 2,
      content: /* @__PURE__ */ d.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ d.jsx(un, { icon: Bm, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__label", children: "01 · Specifications & History" })
        ] }),
        /* @__PURE__ */ d.jsx("p", { className: "mb-bike-lead", children: l.description }),
        /* @__PURE__ */ d.jsxs("dl", { className: "mb-bike-dl", children: [
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("dt", { children: "Make & Model" }),
            /* @__PURE__ */ d.jsxs("dd", { children: [
              b.make,
              " ",
              b.model,
              " ",
              b.variant || ""
            ] })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("dt", { children: "Engine / Displacement" }),
            /* @__PURE__ */ d.jsx("dd", { children: b.engine_spec || "Not specified" })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("dt", { children: "Fuel & Gearbox" }),
            /* @__PURE__ */ d.jsxs("dd", { children: [
              b.fuel_type,
              " · ",
              b.transmission
            ] })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("dt", { children: "Model Year & Odometer" }),
            /* @__PURE__ */ d.jsxs("dd", { children: [
              b.year,
              " · ",
              cf(b.odometer_km)
            ] })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("dt", { children: "Exterior Finish" }),
            /* @__PURE__ */ d.jsx("dd", { children: b.color || "Studio Edition" })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("dt", { children: "Masked Reg Prefix" }),
            /* @__PURE__ */ d.jsx("dd", { children: b.reg_prefix_masked || "Hidden / Private" })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("dt", { children: "Location" }),
            /* @__PURE__ */ d.jsxs("dd", { children: [
              b.city || "India",
              b.state ? `, ${b.state}` : ""
            ] })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("dt", { children: "Listed Date" }),
            /* @__PURE__ */ d.jsx("dd", { children: df(l.created_at) })
          ] })
        ] }),
        v.length > 1 && /* @__PURE__ */ d.jsx("div", { className: "mb-bike-thumbs", children: v.slice(1, 4).map((Z) => /* @__PURE__ */ d.jsx("img", { src: Z.url, alt: Z.original_name || "Vehicle gallery", loading: "lazy" }, Z.id)) })
      ] })
    },
    {
      id: "pricing-action",
      colSpan: 2,
      rowSpan: 1,
      content: /* @__PURE__ */ d.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ d.jsx(un, { icon: Pm, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__label", children: "02 · Pricing & Quick Actions" })
        ] }),
        /* @__PURE__ */ d.jsxs("div", { className: "mb-bike-price-row", children: [
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("div", { className: "mb-bike-price", children: Kd(l.asking_price) }),
            /* @__PURE__ */ d.jsxs("div", { className: "small-text muted", children: [
              l.negotiable ? "Negotiable asking price" : "Fixed asking price",
              " · ",
              l.listing_state.toUpperCase()
            ] })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { className: "flex-row", children: [
            /* @__PURE__ */ d.jsxs("button", { type: "button", className: "btn btn-primary btn-sm", onClick: k, children: [
              "Book PPI (",
              Kd(p),
              ")"
            ] }),
            /* @__PURE__ */ d.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: f, children: o ? "✓ In Comparison" : "+ Compare Bike" }),
            /* @__PURE__ */ d.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: s, children: "Message Seller" })
          ] })
        ] })
      ] })
    },
    {
      id: "ppi-report",
      colSpan: 1,
      rowSpan: 1,
      icon: /* @__PURE__ */ d.jsx(un, { icon: Nm, size: 16, strokeWidth: 1.8 }),
      label: "03 · PPI Status",
      title: D ? `Approved PPI: ${D.recommendation}` : "PPI Pending / On Demand",
      description: D ? `Report v${D.version} (${D.report_date}). Untested items never count as passed.` : "Book a 12-section visual & mechanical PPI before committing.",
      visual: D ? void 0 : "automation",
      href: D ? `/inspections?booking=${D.booking_id}` : void 0,
      spa: !!D,
      onClick: D ? void 0 : k
    },
    {
      id: "completeness",
      colSpan: 1,
      rowSpan: 1,
      icon: /* @__PURE__ */ d.jsx(un, { icon: Rm, size: 16, strokeWidth: 1.8 }),
      label: "04 · Transparency",
      title: `Completeness: ${_.completeness_score} / 100`,
      description: _.disclaimer || "Reflects listing disclosure completeness, not mechanical condition.",
      visual: "dashboard"
    },
    {
      id: "seller-trust",
      colSpan: 2,
      rowSpan: 1,
      content: /* @__PURE__ */ d.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ d.jsx(un, { icon: Fm, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__label", children: "05 · Seller Trust & Verified Records" })
        ] }),
        /* @__PURE__ */ d.jsxs("div", { className: "flex-between", style: { gap: 12, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("strong", { style: { fontSize: 16, color: "#fff" }, children: S.display_name || "Seller" }),
            /* @__PURE__ */ d.jsxs("div", { className: "small-text muted", children: [
              (S.seller_type || "").replaceAll("_", " "),
              " · ",
              S.city || "India",
              " ·",
              " ",
              (re = S.reputation) != null && re.rating_avg ? `${S.reputation.rating_avg} / 5 (${S.reputation.review_count} reviews)` : "No ratings yet"
            ] })
          ] }),
          /* @__PURE__ */ d.jsx("div", { className: "flex-row", children: R.length > 0 ? R.map((Z) => /* @__PURE__ */ d.jsxs("span", { className: "badge badge-accent", children: [
            "✓ ",
            Z.replaceAll("_", " ")
          ] }, Z)) : /* @__PURE__ */ d.jsx("span", { className: "badge badge-warn", children: "○ No verified badges yet" }) })
        ] }),
        ((ge = _.factors) == null ? void 0 : ge.length) > 0 && /* @__PURE__ */ d.jsx("div", { className: "mb-bike-factors", children: _.factors.slice(0, 4).map((Z) => /* @__PURE__ */ d.jsxs("span", { className: "badge badge-info", children: [
          "• ",
          Z
        ] }, Z)) })
      ] })
    },
    {
      id: "lifecycle-tools",
      colSpan: 2,
      rowSpan: 1,
      content: /* @__PURE__ */ d.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ d.jsx(un, { icon: Um, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__label", children: "06 · Lifecycle & Ownership Tools" })
        ] }),
        /* @__PURE__ */ d.jsx("p", { className: "small-text muted", style: { margin: "2px 0 8px" }, children: "Carry this motorcycle into My Garage for service & document alerts, browse fitment-matched spare parts, or flag listing discrepancies." }),
        /* @__PURE__ */ d.jsxs("div", { className: "flex-row", children: [
          /* @__PURE__ */ d.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: u, children: "+ Add to My Garage" }),
          /* @__PURE__ */ d.jsx(
            "a",
            {
              href: `/parts?vehicle_category=bike&make=${encodeURIComponent(b.make || "")}&model=${encodeURIComponent(b.model || "")}&year=${b.year || ""}`,
              "data-link": !0,
              className: "btn btn-secondary btn-sm",
              onClick: (Z) => {
                g && (Z.preventDefault(), g(`/parts?vehicle_category=bike&make=${encodeURIComponent(b.make || "")}&model=${encodeURIComponent(b.model || "")}&year=${b.year || ""}`));
              },
              children: "Compatible Parts"
            }
          ),
          /* @__PURE__ */ d.jsx(
            "a",
            {
              href: `/compare?ids=${l.id}`,
              "data-link": !0,
              className: "btn btn-secondary btn-sm",
              onClick: (Z) => {
                g && (Z.preventDefault(), g(`/compare?ids=${l.id}`));
              },
              children: "Compare Matrix"
            }
          ),
          /* @__PURE__ */ d.jsx("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: h, children: "Report Listing" })
        ] })
      ] })
    }
  ];
  return /* @__PURE__ */ d.jsx(
    of,
    {
      items: z,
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
async function pf(l) {
  const p = "bike", o = "Motorcycles & Touring", k = new URLSearchParams(window.location.search);
  l.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Verified Marketplace · 2-Wheelers</span>
        <h1 class="h1" style="margin-top:10px;">${m(o)}</h1>
        <p class="muted">Filter motorcycles by make, model, budget, year, kilometres, fuel, transmission, and city. Add up to 3 bikes to compare side-by-side.</p>
      </div>
      <div class="flex-row">
        <a href="/compare" data-link class="btn btn-primary">Compare Bikes (${en().length}) →</a>
        <a href="/vehicle-want" data-link class="btn btn-secondary">Found a bike elsewhere? Evaluate it</a>
      </div>
    </div>

    <form id="market-filter-form" class="card section-block">
      <div class="form-grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));">
        <div class="field">
          <label for="f-q">Keyword</label>
          <input id="f-q" name="q" value="${m(k.get("q") || "")}" placeholder="e.g. KTM, Triumph, Classic 350" />
        </div>
        <div class="field">
          <label for="f-make">Make</label>
          <input id="f-make" name="make" value="${m(k.get("make") || "")}" placeholder="e.g. KTM, Royal Enfield, Yamaha" />
        </div>
        <div class="field">
          <label for="f-min-price">Min Price (₹)</label>
          <input id="f-min-price" name="min_price" type="number" min="0" value="${m(k.get("min_price") || "")}" />
        </div>
        <div class="field">
          <label for="f-max-price">Max Price (₹)</label>
          <input id="f-max-price" name="max_price" type="number" min="0" value="${m(k.get("max_price") || "")}" />
        </div>
        <div class="field">
          <label for="f-min-year">Min Year</label>
          <input id="f-min-year" name="min_year" type="number" min="1980" max="2027" value="${m(k.get("min_year") || "")}" />
        </div>
        <div class="field">
          <label for="f-max-km">Max Km</label>
          <input id="f-max-km" name="max_km" type="number" min="0" value="${m(k.get("max_km") || "")}" />
        </div>
        <div class="field">
          <label for="f-fuel">Fuel</label>
          <select id="f-fuel" name="fuel_type">
            <option value="">Any Fuel</option>
            ${["Petrol", "Diesel", "CNG", "Electric", "Hybrid"].map((u) => `<option value="${u}" ${k.get("fuel_type") === u ? "selected" : ""}>${u}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="f-trans">Transmission</label>
          <select id="f-trans" name="transmission">
            <option value="">Any</option>
            ${["Manual", "Automatic", "CVT", "AMT"].map((u) => `<option value="${u}" ${k.get("transmission") === u ? "selected" : ""}>${u}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="f-location">City / State</label>
          <input id="f-location" name="location" value="${m(k.get("location") || "")}" placeholder="e.g. Pune, Bengaluru" />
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
      <div class="state-box"><div class="spinner"></div><p>Loading ${m(p)}s...</p></div>
    </div>
  `;
  const f = document.getElementById("market-filter-form"), s = async () => {
    const u = document.getElementById("market-results"), h = new FormData(f), g = new URLSearchParams({ category: p, page_size: "60" });
    for (const [b, v] of h.entries())
      String(v).trim() && g.set(b, String(v).trim());
    try {
      const b = await K(`/api/listings?${g.toString()}`);
      if (!b.items.length) {
        u.innerHTML = `<div style="grid-column:1/-1;">${Wt("No matching vehicles found", "Try broadening your price, year, or location filters.")}</div>`;
        return;
      }
      const v = String(h.get("q") || "").trim();
      u.innerHTML = b.items.map((S) => ql(S, { highlightQuery: v })).join(""), Ul(u), Hl(u);
    } catch (b) {
      u.innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${m(b.message)}</div>`;
    }
  };
  f.addEventListener("submit", (u) => {
    u.preventDefault(), s();
  }), document.getElementById("reset-filters-btn").addEventListener("click", () => {
    f.reset(), s();
  }), await s();
}
async function mf(l, p) {
  var k;
  l.innerHTML = '<div class="state-box"><div class="spinner"></div><p>Loading vehicle showcase...</p></div>';
  try {
    let Z = function(j) {
      ge && iu(
        ge,
        Xd.createElement(uf, {
          item: s,
          fee: h,
          isInCompare: j,
          onBookPpi: R,
          onToggleCompare: _,
          onChatSeller: D,
          onAddToGarage: z,
          onReportListing: re,
          onNavigate: (ne) => {
            var X;
            return (X = window.appNavigate) == null ? void 0 : X.call(window, ne);
          }
        })
      );
    };
    var o = Z;
    const s = (await K(`/api/listings/${p}`)).listing, u = s.vehicle, h = me.publicSettings.inspection_fee_bike, g = s.gallery && s.gallery.length ? `<img src="${m(s.gallery[0].url)}" alt="${m(u.year + " " + u.make + " " + u.model)}" />` : Er(), b = en().includes(Number(s.id)), v = s.gallery && s.gallery.length > 1 ? `<div class="grid grid-2" style="margin-top:16px;">${s.gallery.slice(1).map((j) => `<img src="${m(j.url)}" alt="Additional vehicle view" style="width:100%;max-height:200px;object-fit:contain;border-radius:10px;background:var(--bg-deep);padding:8px;border:1px solid var(--border);" />`).join("")}</div>` : "", S = (((k = s.seller) == null ? void 0 : k.display_name) || "AS").split(" ").filter(Boolean).slice(0, 2).map((j) => j[0].toUpperCase()).join("") || "AS";
    l.innerHTML = `
      <section class="top-surface" aria-label="Vehicle Showroom Stage">
        <div class="showcase-inner">
          <div class="flex-between">
            <nav class="breadcrumb-line" aria-label="Breadcrumb">
              <a href="/" data-link>Home</a>
              <span>/</span>
              <a href="/bikes" data-link>Motorcycles</a>
              <span>/</span>
              <span>${m(u.year)} ${m(u.make)} ${m(u.model)}</span>
            </nav>
            <div class="flex-row">
              ${s.is_demo ? He("DEMO DATA", "demo", "◈") : ""}
              ${He(s.listing_state, "info", "•")}
              ${He(`Docs: ${s.document_review_state.replaceAll("_", " ")}`, s.document_review_state === "reviewed" ? "success" : "warn", "✓")}
            </div>
          </div>

          <div class="poster-heading">
            <span class="eyebrow-label" style="justify-content:center;margin-bottom:10px;">
              <span class="status-dot"></span> ${m(u.city || "India")}${u.state ? `, ${m(u.state)}` : ""} · ${m(u.color || "Studio Edition")}
            </span>
            <small>${m(u.make)} · ${m(u.year)}</small>
            <h1>${m(u.model)} ${m(u.variant || "")}</h1>
          </div>

          <div class="photo-stage-box" id="detail-model-stage">
            ${g}
          </div>
        </div>

        <div class="spec-strip">
          <div class="spec-strip-cell spec-strip-price">
            <span class="label">${s.negotiable ? "Asking Price (Negotiable)" : "Fixed Asking Price"}</span>
            <span class="spec-value">${_e(s.asking_price)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Year</span>
            <span class="spec-value">${m(u.year)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Odometer</span>
            <span class="spec-value">${It(u.odometer_km)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Fuel</span>
            <span class="spec-value">${m(u.fuel_type)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Transmission</span>
            <span class="spec-value">${m(u.transmission)}</span>
          </div>
          <div class="spec-strip-actions">
            <button type="button" id="btn-book-ppi" class="btn btn-accent btn-sm">Book PPI (${_e(h)})</button>
            <button type="button" id="btn-toggle-compare" class="btn btn-secondary btn-sm">${b ? "✓ In Comparison" : "+ Compare Bike"}</button>
            <button type="button" id="btn-chat-seller" class="btn btn-secondary btn-sm">Message Seller</button>
          </div>
        </div>
      </section>

      <section id="detail-magic-bento" class="section-block" aria-label="Technical Details, Inspection, and Seller Trust"></section>
    `;
    const _ = () => {
      const j = Ga(s.id);
      if (j.limitHit)
        return F("Compare up to 3 motorcycles at once. Remove one from the comparison bar first.", "error"), j;
      const ne = document.getElementById("btn-toggle-compare");
      return ne && (ne.textContent = j.selected ? "✓ In Comparison" : "+ Compare Bike"), Z(j.selected), j;
    }, R = () => {
      if (!me.user) {
        F("Please sign in first to book an inspection.", "error"), window.appNavigate("/account");
        return;
      }
      St("Book Pre-Purchase Inspection (PPI/PDI)", `
        <div class="alert alert-demo" style="margin-bottom:14px;">
          <strong>Simulated Academic Checkout:</strong> Standard fee ${_e(h)} (Comprehensive 1.4x). No real money is charged.
        </div>
        <form id="ppi-book-form" class="form-grid">
          <div class="field">
            <label for="ppi-pkg">Inspection Package</label>
            <select id="ppi-pkg" name="package_type">
              <option value="ppi_standard">PPI Standard (${_e(h)})</option>
              <option value="ppi_comprehensive">PPI Comprehensive (${_e(Math.round(h * 1.4))})</option>
            </select>
          </div>
          <div class="field">
            <label for="ppi-date">Preferred Date</label>
            <input id="ppi-date" name="preferred_date" type="date" required value="${new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10)}" />
          </div>
          <div class="field full">
            <label for="ppi-loc">Inspection Location</label>
            <input id="ppi-loc" name="location" required value="${m((u.city || "") + (u.state ? ", " + u.state : ""))}" />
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
      `, (j) => {
        j.querySelector("#ppi-book-form").addEventListener("submit", async (ne) => {
          ne.preventDefault();
          const X = new FormData(ne.target);
          try {
            const $ = await K("/api/inspections/bookings", {
              method: "POST",
              body: {
                listing_id: s.id,
                package_type: X.get("package_type"),
                preferred_date: X.get("preferred_date"),
                location: X.get("location"),
                payment_method: X.get("payment_method"),
                notes: X.get("notes") || null
              }
            });
            bt(), F(`Simulated PPI Booking #${$.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${$.booking.id}`);
          } catch ($) {
            F($.message, "error");
          }
        });
      });
    }, D = async () => {
      if (!me.user) {
        F("Please sign in to message the seller.", "error"), window.appNavigate("/account");
        return;
      }
      if (me.user.id === s.seller_id) {
        F("This is your own listing.", "info");
        return;
      }
      try {
        const j = await K("/api/conversations", {
          method: "POST",
          body: {
            context_type: "listing",
            context_id: s.id,
            recipient_user_id: s.seller_id,
            initial_message: `Hi, I am interested in your ${u.year} ${u.make} ${u.model} (Listing #${s.id}).`
          }
        });
        window.appNavigate(`/messages?conv=${j.conversation.id}`);
      } catch (j) {
        F(j.message, "error");
      }
    }, z = async () => {
      if (!me.user) {
        F("Sign in to add vehicles to My Garage.", "error"), window.appNavigate("/account");
        return;
      }
      try {
        await K("/api/garage/vehicles", {
          method: "POST",
          body: { listing_id: s.id, current_odometer: u.odometer_km, purchase_price: s.asking_price }
        }), F("Added to My Garage with smart maintenance reminders!", "success"), window.appNavigate("/garage");
      } catch (j) {
        F(j.message, "error");
      }
    }, re = () => {
      if (!me.user) {
        F("Sign in to report a listing.", "error");
        return;
      }
      St("Report Listing", `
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
      `, (j) => {
        j.querySelector("#report-listing-form").addEventListener("submit", async (ne) => {
          ne.preventDefault();
          const X = new FormData(ne.target);
          try {
            await K("/api/complaints", {
              method: "POST",
              body: { target_type: "listing", target_id: s.id, reason: X.get("reason"), details: X.get("details") }
            }), bt(), F("Complaint submitted for admin moderation.", "success");
          } catch ($) {
            F($.message, "error");
          }
        });
      });
    }, ge = document.getElementById("detail-magic-bento");
    Z(b), document.getElementById("btn-toggle-compare").addEventListener("click", _), document.getElementById("btn-book-ppi").addEventListener("click", R), document.getElementById("btn-chat-seller").addEventListener("click", D);
  } catch (f) {
    l.innerHTML = `<div class="alert alert-danger">${m(f.message)}</div>`;
  }
}
async function ff(l) {
  if (!me.user) {
    l.innerHTML = Wt(
      "Sign in to access Messages",
      "Chat safely with sellers, inspectors, and parts suppliers, attach files, or launch a simulated masked call without revealing phone numbers.",
      '<a href="/account" data-link class="btn btn-primary">Sign In</a>'
    );
    return;
  }
  const p = new URLSearchParams(window.location.search);
  let o = p.get("conv") ? Number(p.get("conv")) : null;
  l.innerHTML = `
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
  const k = async () => {
    const s = document.getElementById("conv-list");
    try {
      const u = await K("/api/conversations");
      if (!u.conversations.length) {
        s.innerHTML = '<p class="small-text muted">No conversations yet. Start one from any vehicle listing.</p>';
        return;
      }
      o || (o = u.conversations[0].id), s.innerHTML = u.conversations.map((h) => {
        const g = h.participant_a_id === me.user.id ? h.participant_b_name : h.participant_a_name;
        return `
            <button type="button" class="card conv-btn" data-id="${h.id}" style="text-align:left;padding:10px;cursor:pointer;border-color:${h.id === o ? "var(--primary)" : "var(--border)"};">
              <div class="flex-between">
                <strong>${m(g)}</strong>
                ${ot(h.status)}
              </div>
              <div class="small-text muted">${m(h.context_type)} ${h.context_id ? `#${h.context_id}` : ""}</div>
              <div class="small-text muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${m(h.last_message || "")}</div>
            </button>`;
      }).join(""), s.querySelectorAll(".conv-btn").forEach((h) => {
        h.addEventListener("click", () => {
          o = Number(h.dataset.id), f(o);
        });
      }), await f(o);
    } catch (u) {
      s.innerHTML = `<div class="alert alert-danger">${m(u.message)}</div>`;
    }
  }, f = async (s) => {
    const u = document.getElementById("conv-thread");
    u.innerHTML = '<div class="spinner"></div>';
    try {
      const h = await K(`/api/conversations/${s}`), g = h.conversation, b = g.participant_a_id === me.user.id ? g.participant_b : g.participant_a, v = g.status === "blocked";
      u.innerHTML = `
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <h2 class="h2">${m(b ? b.full_name : "Participant")}</h2>
            <span class="small-text muted">Context: ${m(g.context_type)} ${g.context_id ? `#${g.context_id}` : ""}</span>
          </div>
          <div class="flex-row">
            <button type="button" id="btn-sim-call" class="btn btn-secondary btn-sm" ${v ? "disabled" : ""}>📞 Simulated Masked Call</button>
            <button type="button" id="btn-block-conv" class="btn btn-ghost btn-sm">${v ? "Unblock" : "Block"}</button>
            <button type="button" id="btn-report-conv" class="btn btn-ghost btn-sm">⚑ Report</button>
          </div>
        </div>

        <div class="chat-messages">
          ${h.messages.map((_) => `
              <div class="msg-bubble ${_.is_simulated_call_event ? "call-event" : _.sender_id === me.user.id ? "mine" : ""}">
                <div class="small-text muted"><strong>${m(_.sender_name)}</strong> • ${pn(_.created_at)}</div>
                <div>${m(_.body)}</div>
                ${_.attachment_url ? `<div class="small-text" style="margin-top:4px;"><a href="${m(_.attachment_url)}" target="_blank">📎 ${m(_.attachment_name || "Attachment")}</a></div>` : ""}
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
      const S = u.querySelector("#msg-send-form");
      S && S.addEventListener("submit", async (_) => {
        _.preventDefault();
        const R = u.querySelector("#msg-body").value, D = u.querySelector("#msg-file");
        try {
          let z = null;
          D.files && D.files[0] && (z = (await Mr(D.files[0], "chat_attachment", "conversation", s)).file.id), await K(`/api/conversations/${s}/messages`, {
            method: "POST",
            body: { body: R, attachment_file_id: z }
          }), f(s);
        } catch (z) {
          F(z.message, "error");
        }
      }), u.querySelector("#btn-sim-call").addEventListener("click", async () => {
        try {
          const R = (await K(`/api/conversations/${s}/simulate-call`, { method: "POST" })).simulated_call;
          St("Simulated Masked Call (Academic Demo)", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED CALL ONLY:</strong> ${m(R.disclaimer)}
            </div>
            <p><strong>Session Reference:</strong> <code>${m(R.session_ref)}</code></p>
            <p><strong>Simulated Masked Bridge:</strong> <code>${m(R.masked_bridge_number)}</code></p>
            <p><strong>Status:</strong> ${m(R.status)}</p>
          `), f(s);
        } catch (_) {
          F(_.message, "error");
        }
      }), u.querySelector("#btn-block-conv").addEventListener("click", async () => {
        try {
          await K(`/api/conversations/${s}/block?block=${!v}`, { method: "POST" }), F(v ? "Conversation unblocked." : "Conversation blocked.", "info"), k();
        } catch (_) {
          F(_.message, "error");
        }
      }), u.querySelector("#btn-report-conv").addEventListener("click", () => {
        St("Report Conversation", `
          <form id="rep-conv-form" class="form-grid">
            <div class="field full"><label>Reason</label><input name="reason" required placeholder="e.g. Spam or abusive message"/></div>
            <div class="field full"><label>Details</label><textarea name="details" required></textarea></div>
            <div class="field full"><button type="submit" class="btn btn-danger">Submit Report</button></div>
          </form>
        `, (_) => {
          _.querySelector("#rep-conv-form").addEventListener("submit", async (R) => {
            R.preventDefault();
            const D = new FormData(R.target);
            try {
              await K("/api/complaints", {
                method: "POST",
                body: { target_type: "conversation", target_id: s, reason: D.get("reason"), details: D.get("details") }
              }), bt(), F("Report submitted for admin review.", "success");
            } catch (z) {
              F(z.message, "error");
            }
          });
        });
      });
    } catch (h) {
      u.innerHTML = `<div class="alert alert-danger">${m(h.message)}</div>`;
    }
  };
  await k();
}
async function vf(l) {
  const p = new URLSearchParams(window.location.search);
  let o = p.get("system_zone") || "", k = [];
  if (me.user)
    try {
      k = (await K("/api/garage/vehicles")).vehicles || [];
    } catch {
      k = [];
    }
  l.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Motorcycle Compatibility &amp; OEM Fitment</span>
        <h1 class="h1" style="margin-top:10px;">Motorcycle Parts Finder</h1>
        <p class="muted">Auto-filter from My Garage, compare OEM vs Aftermarket vs Used prices, inspect 2-wheeler system zones, or check assistive image cues.</p>
      </div>
      <a href="/reverse-auction" data-link class="btn btn-primary">Can't find it? Post Reverse Auction Request</a>
    </div>

    <div class="grid grid-2 section-block" style="grid-template-columns:1.2fr 1fr;align-items:start;">
      <form id="parts-filter-form" class="card form-grid">
        <input type="hidden" id="p-cat" name="vehicle_category" value="bike" />
        <div class="field full">
          <label for="p-gv">Auto-Filter by My Garage Motorcycle</label>
          <select id="p-gv" name="garage_vehicle_id">
            <option value="">-- Optional: Select from My Garage --</option>
            ${k.filter((u) => u.vehicle.category === "bike").map(
    (u) => `<option value="${u.garage_vehicle.id}" ${String(u.garage_vehicle.id) === p.get("garage_vehicle_id") ? "selected" : ""}>
                  ${m(u.vehicle.year)} ${m(u.vehicle.make)} ${m(u.vehicle.model)}
                </option>`
  ).join("")}
          </select>
        </div>
        <div class="field"><label>Category</label><input value="Motorcycle (2-Wheeler)" disabled /></div>
        <div class="field"><label for="p-make">Make</label><input id="p-make" name="make" value="${m(p.get("make") || "")}" placeholder="e.g. KTM, Royal Enfield" /></div>
        <div class="field"><label for="p-model">Model</label><input id="p-model" name="model" value="${m(p.get("model") || "")}" placeholder="e.g. 390 Duke, Classic 350" /></div>
        <div class="field"><label for="p-year">Year</label><input id="p-year" name="year" type="number" value="${m(p.get("year") || "")}" placeholder="e.g. 2022" /></div>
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
          <button type="button" id="btn-parts-reset" class="btn btn-ghost btn-sm">Reset Filters</button>
          <button type="button" id="btn-img-identify" class="btn btn-secondary btn-sm">📷 Assistive Part-Image Helper</button>
        </div>
      </form>

      <div id="parts-diagram-host"></div>
    </div>

    <div id="parts-results" class="stack">
      <div class="state-box"><div class="spinner"></div><p>Searching spare parts...</p></div>
    </div>
  `;
  const f = () => {
    const u = document.getElementById("parts-diagram-host");
    u.innerHTML = im("bike", o), u.querySelectorAll("[data-zone]").forEach((h) => {
      const g = () => {
        o = h.dataset.zone, f(), s();
      };
      h.addEventListener("click", g), h.addEventListener("keydown", (b) => {
        (b.key === "Enter" || b.key === " ") && (b.preventDefault(), g());
      });
    });
  }, s = async () => {
    const u = document.getElementById("parts-results"), h = new FormData(document.getElementById("parts-filter-form")), g = new URLSearchParams();
    for (const [b, v] of h.entries())
      String(v).trim() && g.set(b, String(v).trim());
    o && g.set("system_zone", o);
    try {
      const b = await K(`/api/parts?${g.toString()}`);
      if (!b.parts.length) {
        u.innerHTML = Wt(
          "No matching parts found",
          "Try clearing filters or post a Reverse Auction request so parts sellers can quote you directly.",
          '<a href="/reverse-auction" data-link class="btn btn-primary btn-sm">Post Reverse Auction Request</a>'
        );
        return;
      }
      u.innerHTML = b.parts.map((v) => {
        const S = v.fitment_status === "confirmed_fit" ? He("Confirmed fit", "accent", "✓") : He("Possible match — verify before purchase", "warn", "?");
        return `
          <article class="card">
            <div class="flex-between">
              <div>
                <h2 class="h2">${m(v.name)} <span class="small-text muted">(${m(v.brand)})</span></h2>
                <div class="flex-row">
                  ${S}
                  ${He(v.system_zone.replaceAll("_", " "), "info", "⚙")}
                  ${v.oem_number ? `<span class="mono-tag">OEM: ${m(v.oem_number)}</span>` : ""}
                  ${v.is_safety_critical ? He("Safety-Critical Component", "danger", "!") : ""}
                </div>
              </div>
              <div style="text-align:right;">
                ${v.min_price !== null ? `<div class="price-tag">${_e(v.min_price)}${v.max_price > v.min_price ? " – " + _e(v.max_price) : ""}</div>` : ""}
                <button type="button" class="btn btn-ghost btn-sm alert-part-btn" data-part-id="${v.id}">🔔 Availability Alert</button>
              </div>
            </div>

            <p class="small-text muted" style="margin-top:8px;">${m(v.fitment_reason)} ${m(v.description || "")}</p>
            ${v.safety_warning ? `<div class="alert alert-danger small-text" style="margin:8px 0;">${m(v.safety_warning)}</div>` : ""}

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
          (_) => `
                      <tr>
                        <td><strong>${m(_.seller_name)}</strong><div class="small-text muted">${m(_.location)}</div></td>
                        <td>${He(_.condition.replaceAll("_", " "), _.condition === "new_oem" ? "success" : "info", "•")}</td>
                        <td class="tabular"><strong>${_e(_.price)}</strong></td>
                        <td>${_.stock_qty}</td>
                        <td class="small-text">${m(_.warranty_terms)}<div class="muted">${m(_.return_terms)}</div></td>
                        <td>
                          <button type="button" class="btn btn-primary btn-sm buy-part-btn" data-listing-id="${_.id}" data-part-name="${m(v.name)}" data-price="${_.price}">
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
                <strong>Alternative / Related Parts in ${m(v.system_zone)}:</strong>
                ${v.alternatives.map((_) => `${m(_.name)} (${m(_.brand)})`).join(" • ")}
              </div>` : ""}
          </article>`;
      }).join(""), u.querySelectorAll(".alert-part-btn").forEach((v) => {
        v.addEventListener("click", async () => {
          var S;
          if (!me.user) {
            F("Sign in to enable availability alerts.", "error");
            return;
          }
          try {
            const _ = (S = document.getElementById("p-gv")) == null ? void 0 : S.value, R = _ ? `?garage_vehicle_id=${encodeURIComponent(_)}` : "";
            await K(`/api/parts/${v.dataset.partId}/alerts${R}`, { method: "POST" }), F("Availability alert enabled!", "success");
          } catch (_) {
            F(_.message, "error");
          }
        });
      }), u.querySelectorAll(".buy-part-btn").forEach((v) => {
        v.addEventListener("click", () => {
          if (!me.user) {
            F("Please sign in to place a simulated parts order.", "error"), window.appNavigate("/account");
            return;
          }
          St("Confirm Simulated Part Order", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>Academic Prototype Notice:</strong> This creates a simulated demo order only. No real charge occurs.
            </div>
            <p>Item: <strong>${m(v.dataset.partName)}</strong> — Unit Price: <strong>${_e(v.dataset.price)}</strong></p>
            <form id="sim-part-order-form" class="form-grid">
              <div class="field"><label>Quantity</label><input name="quantity" type="number" min="1" max="10" value="1" required/></div>
              <div class="field"><label>Simulated Method</label><select name="payment_method"><option value="simulated_upi">Simulated UPI</option><option value="simulated_card">Simulated Card</option><option value="direct_agreed">Direct Offline Agreed</option></select></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Confirm Simulated Order</button></div>
            </form>
          `, (S) => {
            S.querySelector("#sim-part-order-form").addEventListener("submit", async (_) => {
              _.preventDefault();
              const R = new FormData(_.target);
              try {
                const D = await K("/api/parts/orders", {
                  method: "POST",
                  body: {
                    part_listing_id: Number(v.dataset.listingId),
                    quantity: Number(R.get("quantity")),
                    payment_method: R.get("payment_method"),
                    confirm_simulated_order: !0
                  }
                });
                bt(), F(`Simulated Order #${D.order.id} created!`, "success"), s();
              } catch (D) {
                F(D.message, "error");
              }
            });
          });
        });
      });
    } catch (b) {
      u.innerHTML = `<div class="alert alert-danger">${m(b.message)}</div>`;
    }
  };
  document.getElementById("parts-filter-form").addEventListener("submit", (u) => {
    u.preventDefault(), s();
  }), document.getElementById("btn-parts-reset").addEventListener("click", () => {
    document.getElementById("parts-filter-form").reset(), o = "", f(), s();
  }), document.getElementById("p-cat").addEventListener("change", f), document.getElementById("p-gv").addEventListener("change", s), document.getElementById("btn-img-identify").addEventListener("click", () => {
    if (!me.user) {
      F("Sign in to use the assistive part-image helper.", "error");
      return;
    }
    St("Assistive Part-Image Identification Helper", `
      <div class="alert alert-warn small-text" style="margin-bottom:10px;">
        <strong>Limitation:</strong> Image-based recognition provides assistive category cues only. An image alone NEVER confirms vehicle fitment.
      </div>
      <form id="part-img-form" class="form-grid">
        <div class="field full"><label>Upload Part Photo (JPEG/PNG/WEBP)</label><input id="pi-file" type="file" accept="image/jpeg,image/png,image/webp" required/></div>
        <div class="field full"><label>Optional Hint (text/label on box)</label><input id="pi-hint" placeholder="e.g. brake pad, oil filter"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Analyze Image Cues</button></div>
      </form>
      <div id="pi-out" style="margin-top:12px;"></div>
    `, (u) => {
      u.querySelector("#part-img-form").addEventListener("submit", async (h) => {
        h.preventDefault();
        const g = new FormData();
        g.append("file", u.querySelector("#pi-file").files[0]), g.append("hint_text", u.querySelector("#pi-hint").value || "");
        try {
          const b = await K("/api/parts/identify-image", { method: "POST", body: g });
          u.querySelector("#pi-out").innerHTML = `
            <div class="alert alert-info small-text">
              <strong>${m(b.fitment_label)}</strong><br/>
              ${b.suggestions.map((v) => `• <strong>${m(v.suggested_category)}</strong>: ${m(v.label)} (${m(v.confidence_note)})`).join("<br/>")}
              <hr style="border:none;border-top:1px solid var(--border);margin:8px 0;"/>
              ${m(b.disclaimer)}
            </div>`;
        } catch (b) {
          F(b.message, "error");
        }
      });
    });
  }), f(), await s();
}
async function hf(l) {
  l.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> External Motorcycle Evaluation</span>
        <h1 class="h1" style="margin-top:10px;">Evaluate a Bike</h1>
        <p class="muted">
          Found a motorcycle offline or on another portal? Enter its details to get an <strong>indicative estimate range</strong>
          (not a certified valuation), view comparable platform bikes, or book an independent PPI/PDI inspection.
        </p>
      </div>
    </div>

    <div class="grid grid-2 section-block">
      <form id="vehicle-want-form" class="card form-grid">
        <h2 class="h2 full">External Motorcycle Details</h2>
        <input type="hidden" id="vw-cat" name="category" value="bike" />
        <div class="field">
          <label>Category</label>
          <input value="Motorcycle (2-Wheeler)" disabled />
        </div>
        <div class="field">
          <label for="vw-year">Year</label>
          <input id="vw-year" name="year" type="number" min="1980" max="2027" value="2021" required />
        </div>
        <div class="field">
          <label for="vw-make">Make</label>
          <input id="vw-make" name="make" required placeholder="e.g. KTM, Royal Enfield, Yamaha" />
        </div>
        <div class="field">
          <label for="vw-model">Model</label>
          <input id="vw-model" name="model" required placeholder="e.g. 390 Duke, Classic 350, R15" />
        </div>
        <div class="field">
          <label for="vw-variant">Variant (optional)</label>
          <input id="vw-variant" name="variant" placeholder="e.g. Quickshifter+, Signals" />
        </div>
        <div class="field">
          <label for="vw-km">Odometer (km)</label>
          <input id="vw-km" name="odometer_km" type="number" min="0" value="12000" required />
        </div>
        <div class="field">
          <label for="vw-price">Seller Asking Price (₹)</label>
          <input id="vw-price" name="asking_price" type="number" min="1000" value="220000" required />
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
  const p = document.getElementById("vw-consent"), o = document.getElementById("vw-contact-wrap");
  p.addEventListener("change", () => {
    o.classList.toggle("hidden", !p.checked);
  }), await (async () => {
    if (me.user)
      try {
        const f = await K("/api/vehicle-want"), s = document.getElementById("vw-history-list");
        if (!f.requests.length) {
          s.textContent = "No evaluations submitted yet.";
          return;
        }
        s.innerHTML = f.requests.slice(0, 5).map(
          (u) => `
          <div style="border-top:1px solid var(--border);padding:8px 0;">
            <strong>${m(u.year)} ${m(u.make)} ${m(u.model)}</strong> — Asking ${_e(u.asking_price)}<br/>
            Indicative: ${_e(u.estimate_low)} – ${_e(u.estimate_high)} (${pn(u.estimate_date)})
            ${He(u.status, "info", "•")}
          </div>`
        ).join("");
      } catch {
      }
  })(), document.getElementById("vehicle-want-form").addEventListener("submit", async (f) => {
    if (f.preventDefault(), !me.user) {
      F("Please sign in first to evaluate and save your request.", "error"), window.appNavigate("/account");
      return;
    }
    const s = new FormData(f.target);
    let u = null;
    const h = document.getElementById("vw-photo");
    try {
      h.files && h.files[0] && (u = (await Mr(h.files[0], "private_doc", "vehicle_request")).file.id);
      const g = await K("/api/vehicle-want", {
        method: "POST",
        body: {
          category: s.get("category"),
          make: s.get("make"),
          model: s.get("model"),
          variant: s.get("variant") || null,
          year: Number(s.get("year")),
          odometer_km: Number(s.get("odometer_km")),
          asking_price: Number(s.get("asking_price")),
          location: s.get("location"),
          notes: s.get("notes") || null,
          seller_contact_consent: p.checked,
          seller_contact_note: s.get("seller_contact_note") || null,
          photo_file_id: u
        }
      }), b = g.valuation, v = g.request, S = document.getElementById("vw-result-panel"), _ = me.publicSettings.inspection_fee_bike;
      S.innerHTML = `
        <div class="card">
          <div class="flex-between">
            <h2 class="h2">Indicative Valuation Result</h2>
            ${He(`Confidence: ${b.confidence}`, b.confidence === "medium" ? "info" : "warn", "◐")}
          </div>
          <div class="price-tag" style="font-size:1.5rem;margin:6px 0;">
            ${_e(b.estimate_low)} – ${_e(b.estimate_high)}
          </div>
          <p class="small-text muted">Estimate Date: ${m(b.estimate_date)} • Asking Price: ${_e(v.asking_price)} (${It(v.odometer_km)})</p>
          ${b.asking_assessment ? `<p class="alert alert-info">${m(b.asking_assessment)}</p>` : ""}
          <p class="small-text"><strong>Data Basis:</strong> ${m(b.data_basis)}</p>
          <p class="small-text"><strong>Missing / Unverified Factors:</strong></p>
          <ul class="small-text muted" style="padding-left:18px;">
            ${b.missing_info.map((R) => `<li>${m(R)}</li>`).join("")}
          </ul>
          <div class="alert alert-warn small-text">${m(b.limitations)}</div>
          <div class="flex-row" style="margin-top:12px;">
            <button type="button" id="vw-book-ppi-btn" class="btn btn-primary">🔍 Request PPI/PDI Inspection (${_e(_)})</button>
            <a href="/bikes?make=${encodeURIComponent(v.make)}" data-link class="btn btn-secondary">Browse Similar Bikes</a>
          </div>
        </div>
        ${g.similar_listings.length ? `
          <div class="card">
            <h3 class="h3">Similar Platform Motorcycles</h3>
            <div id="vw-similar-grid" class="other-grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr));padding-top:14px;">${g.similar_listings.map(ql).join("")}</div>
          </div>` : ""}
      `, Ul(document.getElementById("vw-similar-grid")), Hl(document.getElementById("vw-similar-grid")), document.getElementById("vw-book-ppi-btn").addEventListener("click", async () => {
        try {
          const R = await K("/api/inspections/bookings", {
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
          F(`Simulated PPI Booking #${R.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${R.booking.id}`);
        } catch (R) {
          F(R.message, "error");
        }
      });
    } catch (g) {
      F(g.message, "error");
    }
  });
}
function gf(l) {
  const p = l.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  return p ? { h: parseFloat(p[1]), s: parseFloat(p[2]), l: parseFloat(p[3]) } : { h: 40, s: 80, l: 80 };
}
function yf(l, p) {
  const { h: o, s: k, l: f } = gf(l), s = `${o}deg ${k}% ${f}%`, u = [100, 60, 50, 40, 30, 20, 10], h = ["", "-60", "-50", "-40", "-30", "-20", "-10"], g = {};
  for (let b = 0; b < u.length; b++)
    g[`--glow-color${h[b]}`] = `hsl(${s} / ${Math.min(u[b] * p, 100)}%)`;
  return g;
}
const bf = ["80% 55%", "69% 34%", "8% 6%", "41% 38%", "86% 85%", "82% 18%", "51% 4%"], kf = ["--gradient-one", "--gradient-two", "--gradient-three", "--gradient-four", "--gradient-five", "--gradient-six", "--gradient-seven"], _f = [0, 1, 2, 0, 1, 2, 1];
function wf(l) {
  const p = {};
  for (let o = 0; o < 7; o++) {
    const k = l[Math.min(_f[o], l.length - 1)];
    p[kf[o]] = `radial-gradient(at ${bf[o]}, ${k} 0px, transparent 50%)`;
  }
  return p["--gradient-base"] = `linear-gradient(${l[0]} 0 100%)`, p;
}
function xf(l, p = {}) {
  if (!l || l.dataset.bgWired === "1") return;
  const {
    edgeSensitivity: o = 25,
    glowColor: k = "24 100 58",
    backgroundColor: f = "#181a1f",
    borderRadius: s = 10,
    glowRadius: u = 26,
    glowIntensity: h = 0.85,
    coneSpread: g = 25,
    colors: b = ["#ff5a00", "#ff8c42", "#38bdf8"],
    fillOpacity: v = 0.35
  } = p;
  l.dataset.bgWired = "1", l.classList.add("border-glow-card", "border-glow-surface");
  const S = {
    "--card-bg": f,
    "--edge-sensitivity": o,
    "--border-radius": `${s}px`,
    "--glow-padding": `${u}px`,
    "--cone-spread": g,
    "--fill-opacity": v,
    ...yf(k, h),
    ...wf(b)
  };
  for (const [_, R] of Object.entries(S))
    l.style.getPropertyValue(_) || l.style.setProperty(_, String(R));
  if (!l.querySelector(":scope > .edge-light")) {
    const _ = document.createElement("span");
    _.className = "edge-light", _.setAttribute("aria-hidden", "true"), l.prepend(_);
  }
  l.addEventListener("pointermove", (_) => {
    const R = l.getBoundingClientRect();
    if (!R.width || !R.height) return;
    const D = _.clientX - R.left, z = _.clientY - R.top, re = R.width / 2, ge = R.height / 2, Z = D - re, j = z - ge, ne = Z !== 0 ? re / Math.abs(Z) : 1 / 0, X = j !== 0 ? ge / Math.abs(j) : 1 / 0, $ = Math.min(Math.max(1 / Math.min(ne, X), 0), 1);
    let A = 0;
    (Z !== 0 || j !== 0) && (A = Math.atan2(j, Z) * (180 / Math.PI) + 90, A < 0 && (A += 360)), l.style.setProperty("--edge-proximity", `${($ * 100).toFixed(3)}`), l.style.setProperty("--cursor-angle", `${A.toFixed(3)}deg`);
  });
}
const Yd = [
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
function Sf(l, p, o) {
  return p === "/" || p === "" ? Em(l) : p === "/bikes" || p === "/cars" ? pf(l) : p === "/compare" ? cm(l) : /^\/listings\/\d+$/.test(p) ? mf(l, p.split("/")[2]) : p === "/vehicle-want" ? hf(l) : p === "/inspections" ? Mm(l) : p === "/garage" ? fm(l) : p.startsWith("/garage/shared/") ? vm(l, p.replace("/garage/shared/", "")) : p === "/parts" ? vf(l) : p === "/reverse-auction" ? lm(l) : p === "/messages" ? ff(l) : p === "/account" ? Qa(l, o) : p === "/dashboard/seller" ? dm(l) : p === "/dashboard/parts-seller" ? um(l) : p === "/dashboard/inspector" ? pm(l) : p === "/dashboard/admin" ? mm(l) : (l.innerHTML = `
    <div class="state-box">
      <h1 class="h2">Page Not Found</h1>
      <p class="muted">The requested route <code></code> does not exist.</p>
      <a href="/" data-link class="btn btn-primary btn-sm">Return Home</a>
    </div>`, l.querySelector("code").textContent = p, Promise.resolve());
}
function $f({ className: l = "brand-emblem" }) {
  return /* @__PURE__ */ d.jsxs("svg", { className: l, viewBox: "0 0 48 44", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ d.jsx(
      "path",
      {
        d: "M24 3 41 11.5v11.5c0 9.6-7 15.8-17 18C14 38.8 7 32.6 7 23V11.5L24 3Z",
        stroke: "currentColor",
        strokeWidth: "2.5",
        strokeLinejoin: "round"
      }
    ),
    /* @__PURE__ */ d.jsx("path", { d: "M15 26.5 24 12l9 14.5h-4.6L24 19l-4.4 7.5H15Z", fill: "currentColor" }),
    /* @__PURE__ */ d.jsx("path", { d: "M18.5 30.5h11", stroke: "currentColor", strokeWidth: "2.6", strokeLinecap: "round" })
  ] });
}
function Zd() {
  return /* @__PURE__ */ d.jsxs("span", { className: "brand-lockup", children: [
    /* @__PURE__ */ d.jsx($f, {}),
    /* @__PURE__ */ d.jsxs("span", { className: "brand", children: [
      "AUTO",
      /* @__PURE__ */ d.jsx("span", { children: "MOTO" })
    ] })
  ] });
}
function Cf() {
  const [l, p] = he.useState(!1), [o, k] = he.useState(""), [f, s] = he.useState([]), [u, h] = he.useState(!1), g = he.useRef(null), b = he.useRef(null);
  return he.useEffect(() => {
    const v = (_) => {
      g.current && !g.current.contains(_.target) && p(!1);
    }, S = (_) => {
      var R;
      _.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes((R = document.activeElement) == null ? void 0 : R.tagName) ? (_.preventDefault(), p(!0), setTimeout(() => {
        var D;
        return (D = b.current) == null ? void 0 : D.focus();
      }, 20)) : _.key === "Escape" && p(!1);
    };
    return document.addEventListener("click", v), document.addEventListener("keydown", S), () => {
      document.removeEventListener("click", v), document.removeEventListener("keydown", S);
    };
  }, []), he.useEffect(() => {
    if (!l) return;
    let v = !1;
    h(!0);
    const S = o.trim() ? `?category=bike&q=${encodeURIComponent(o.trim())}&page_size=6` : "?category=bike&page_size=6";
    return K(`/api/listings${S}`).then((_) => {
      v || s(_.items || []);
    }).catch(() => {
      v || s([]);
    }).finally(() => {
      v || h(!1);
    }), () => {
      v = !0;
    };
  }, [l, o]), /* @__PURE__ */ d.jsxs("div", { className: `nav-rech${l ? " open" : ""}`, ref: g, role: "search", children: [
    /* @__PURE__ */ d.jsx(
      "button",
      {
        type: "button",
        className: "header-icon-btn",
        "aria-expanded": l,
        "aria-label": "Quick search motorcycles",
        title: "Search motorcycles (/)",
        onClick: () => {
          p((v) => !v), setTimeout(() => {
            var v;
            return (v = b.current) == null ? void 0 : v.focus();
          }, 20);
        },
        children: /* @__PURE__ */ d.jsxs("svg", { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: [
          /* @__PURE__ */ d.jsx("circle", { cx: "11", cy: "11", r: "7" }),
          /* @__PURE__ */ d.jsx("path", { d: "m20 20-3.5-3.5" })
        ] })
      }
    ),
    l && /* @__PURE__ */ d.jsxs("div", { className: "nr-panel", role: "region", "aria-label": "Quick search results", children: [
      /* @__PURE__ */ d.jsxs("label", { className: "nr-q", children: [
        /* @__PURE__ */ d.jsxs("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: [
          /* @__PURE__ */ d.jsx("circle", { cx: "11", cy: "11", r: "7" }),
          /* @__PURE__ */ d.jsx("path", { d: "m20 20-3.5-3.5" })
        ] }),
        /* @__PURE__ */ d.jsx(
          "input",
          {
            ref: b,
            type: "search",
            value: o,
            onChange: (v) => k(v.target.value),
            placeholder: "Search KTM, Triumph, Classic 350, R15, Pune…",
            autoComplete: "off"
          }
        ),
        /* @__PURE__ */ d.jsx("kbd", { className: "nr-kbd", children: "ESC" })
      ] }),
      /* @__PURE__ */ d.jsx("div", { className: "nr-results", children: u ? /* @__PURE__ */ d.jsx("div", { className: "small-text muted", style: { padding: "12px 8px" }, children: "Searching motorcycles…" }) : f.length === 0 ? /* @__PURE__ */ d.jsxs("div", { className: "small-text muted", style: { padding: "12px 8px" }, children: [
        "No approved motorcycles match “",
        o,
        "”. Try ",
        /* @__PURE__ */ d.jsx("a", { href: "/vehicle-want", "data-link": !0, onClick: () => p(!1), children: "Evaluate Bike" }),
        "."
      ] }) : f.map((v) => {
        var R, D;
        const S = v.vehicle, _ = (D = (R = v.gallery) == null ? void 0 : R[0]) == null ? void 0 : D.url;
        return /* @__PURE__ */ d.jsxs(
          "a",
          {
            href: `/listings/${v.id}`,
            "data-link": !0,
            className: "nr-res",
            onClick: () => p(!1),
            children: [
              _ ? /* @__PURE__ */ d.jsx("img", { src: _, alt: `${S.year} ${S.make} ${S.model}` }) : /* @__PURE__ */ d.jsx("span", { className: "garage-round", style: { width: 48, height: 32, borderRadius: 4, fontSize: 10 }, children: "BIKE" }),
              /* @__PURE__ */ d.jsxs("div", { className: "nr-res-txt", children: [
                /* @__PURE__ */ d.jsxs("strong", { children: [
                  S.year,
                  " ",
                  S.make,
                  " ",
                  S.model,
                  " ",
                  S.variant || ""
                ] }),
                /* @__PURE__ */ d.jsxs("small", { children: [
                  _e(v.asking_price),
                  " · ",
                  S.city,
                  " · ",
                  S.engine_spec || S.fuel_type
                ] })
              ] })
            ]
          },
          v.id
        );
      }) }),
      /* @__PURE__ */ d.jsxs("div", { className: "nr-foot", children: [
        /* @__PURE__ */ d.jsxs("span", { children: [
          f.length,
          " motorcycle",
          f.length === 1 ? "" : "s"
        ] }),
        /* @__PURE__ */ d.jsxs("div", { className: "flex-row", children: [
          /* @__PURE__ */ d.jsx("a", { href: "/bikes", "data-link": !0, onClick: () => p(!1), children: "All Bikes" }),
          /* @__PURE__ */ d.jsx("a", { href: "/compare", "data-link": !0, onClick: () => p(!1), children: "Compare Bikes" }),
          /* @__PURE__ */ d.jsx("a", { href: "/parts", "data-link": !0, onClick: () => p(!1), children: "Parts Finder" })
        ] })
      ] })
    ] })
  ] });
}
function Ef() {
  const l = [];
  return pt("individual_seller", "dealer", "admin") && l.push(["/dashboard/seller", "Seller Workspace"]), pt("parts_seller", "admin") && l.push(["/dashboard/parts-seller", "Parts Seller Workspace"]), pt("inspector", "garage_partner", "admin") && l.push(["/dashboard/inspector", "Inspector / Partner"]), pt("admin") && l.push(["/dashboard/admin", "Admin Dashboard"]), l.length ? /* @__PURE__ */ d.jsx("div", { className: "role-bar", children: /* @__PURE__ */ d.jsxs("div", { className: "role-bar-inner", children: [
    /* @__PURE__ */ d.jsx("strong", { children: "Workspaces" }),
    l.map(([p, o]) => /* @__PURE__ */ d.jsx("a", { href: p, "data-link": !0, className: "btn btn-ghost btn-sm", children: o }, p))
  ] }) }) : null;
}
function Mf() {
  const l = he.useRef(null), [p, o] = he.useState(
    () => window.location.pathname + window.location.search
  ), [k, f] = he.useState(!1), [s, u] = he.useState(!1), [h, g] = he.useState(!1), [b, v] = he.useState(() => en()), [, S] = he.useState(0), _ = p.split("?")[0], R = _ === "/" || _ === "", D = me.publicSettings.platform_title || "AutoSphere Moto", z = he.useCallback(() => {
    S((j) => j + 1);
  }, []);
  he.useEffect(() => {
    document.documentElement.dataset.theme = "obsidian", document.body.classList.add("theme-obsidian"), document.body.classList.remove("theme-workspace", "theme-showroom");
  }, []), he.useEffect(() => {
    const j = (ne) => {
      var X;
      v(((X = ne.detail) == null ? void 0 : X.ids) || en());
    };
    return window.addEventListener("autosphere:compare-change", j), window.addEventListener("storage", j), () => {
      window.removeEventListener("autosphere:compare-change", j), window.removeEventListener("storage", j);
    };
  }, []);
  const re = he.useCallback((j) => {
    window.history.pushState({}, "", j), o(window.location.pathname + window.location.search), f(!1), u(!1), window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  he.useEffect(() => {
    window.appNavigate = re;
    const j = () => o(window.location.pathname + window.location.search), ne = ($) => {
      const A = $.target;
      if (!A.closest(".site-header") && !A.closest("#mega-menu") && u(!1), $.defaultPrevented || $.button !== 0 || $.metaKey || $.ctrlKey || $.shiftKey || $.altKey) return;
      const le = $.target.closest("a[data-link]");
      !le || le.target === "_blank" || ($.preventDefault(), re(le.getAttribute("href")));
    }, X = ($) => {
      $.key === "Escape" && (bt(), u(!1), f(!1));
    };
    return window.addEventListener("popstate", j), document.addEventListener("click", ne), document.addEventListener("keydown", X), ur().then(() => g(!0)), () => {
      window.removeEventListener("popstate", j), document.removeEventListener("click", ne), document.removeEventListener("keydown", X), delete window.appNavigate;
    };
  }, [re]), he.useEffect(() => {
    const j = l.current;
    if (!j) return;
    const ne = [
      ".card",
      ".other-card",
      ".spec-card",
      ".kpi-card",
      ".diagram-box",
      ".state-box",
      ".top-surface",
      ".compare-matrix-wrap",
      ".brand-loop-strip",
      ".table-wrap"
    ].join(", "), X = () => {
      j.querySelectorAll(ne).forEach((A) => {
        if (A.closest("#hero-bike-stage") || A.classList.contains("magic-bento__card")) return;
        const le = A.classList.contains("kpi-card") || A.classList.contains("other-card");
        xf(A, {
          borderRadius: A.classList.contains("top-surface") || A.classList.contains("brand-loop-strip") ? 12 : 10,
          glowRadius: le ? 22 : 28,
          glowIntensity: 0.85,
          edgeSensitivity: 24
        });
      });
    };
    X();
    const $ = new MutationObserver(X);
    return $.observe(j, { childList: !0, subtree: !0 }), () => $.disconnect();
  }, [p, h]), he.useEffect(() => {
    if (!h || !l.current) return;
    const j = l.current;
    j.innerHTML = '<div class="state-box" style="margin:32px auto;max-width:520px;"><div class="spinner" aria-hidden="true"></div><p>Loading platform workspace...</p></div>';
    let ne = !0;
    return Promise.resolve().then(() => Sf(j, _, z)).catch((X) => {
      if (!ne) return;
      const $ = document.createElement("div");
      $.className = "alert alert-danger", $.textContent = X.message || "Unable to load this page.", j.replaceChildren($);
    }), () => {
      ne = !1;
    };
  }, [p, _, h, z]);
  const ge = me.user ? me.user.full_name.split(" ")[0] : "Sign in", Z = pt("individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin");
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    /* @__PURE__ */ d.jsx("a", { href: "#main-content", className: "skip-link", children: "Skip to main content" }),
    /* @__PURE__ */ d.jsxs("header", { className: `site-header${s ? " mega-open" : ""}`, children: [
      /* @__PURE__ */ d.jsxs("div", { className: "site-header-bar", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "header-left", children: [
          /* @__PURE__ */ d.jsx("a", { href: "/", "data-link": !0, "aria-label": "AutoSphere Moto Home", onClick: () => u(!1), children: /* @__PURE__ */ d.jsx(Zd, {}) }),
          /* @__PURE__ */ d.jsx("span", { className: "header-moto-tag", children: "Motorcycles" })
        ] }),
        /* @__PURE__ */ d.jsxs("nav", { className: "primary-nav", "aria-label": "Primary navigation", children: [
          Yd.map(({ href: j, label: ne }) => {
            const X = j === "/" ? R : j === "/bikes" ? _ === "/bikes" || _ === "/cars" : _.startsWith(j);
            return /* @__PURE__ */ d.jsxs("a", { href: j, "data-link": !0, className: `nav-link${X ? " active" : ""}`, children: [
              /* @__PURE__ */ d.jsx("span", { children: ne }),
              j === "/compare" && b.length > 0 && /* @__PURE__ */ d.jsx("span", { className: "nav-compare-pill", children: b.length })
            ] }, j);
          }),
          /* @__PURE__ */ d.jsxs(
            "button",
            {
              type: "button",
              className: "mega-trigger",
              "aria-expanded": s,
              "aria-controls": "mega-menu",
              onClick: () => u((j) => !j),
              children: [
                /* @__PURE__ */ d.jsx("span", { children: "More" }),
                /* @__PURE__ */ d.jsx("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ d.jsx("path", { d: "m6 9 6 6 6-6" }) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ d.jsxs("div", { className: "header-right", children: [
          /* @__PURE__ */ d.jsxs("div", { className: "header-icon-group", children: [
            /* @__PURE__ */ d.jsx(Cf, {}),
            /* @__PURE__ */ d.jsx("span", { className: "header-vsep", "aria-hidden": "true" }),
            /* @__PURE__ */ d.jsxs(
              "a",
              {
                href: "/account",
                "data-link": !0,
                className: "header-icon-btn",
                "aria-label": me.user ? `Account: ${me.user.full_name}` : "Sign in or Register",
                title: me.user ? me.user.full_name : "Sign in",
                children: [
                  /* @__PURE__ */ d.jsxs("svg", { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                    /* @__PURE__ */ d.jsx("path", { d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" }),
                    /* @__PURE__ */ d.jsx("circle", { cx: "12", cy: "7", r: "4" })
                  ] }),
                  /* @__PURE__ */ d.jsx("span", { className: "header-user-tag", children: ge }),
                  me.unreadNotifications > 0 && /* @__PURE__ */ d.jsx("span", { className: "header-notif-badge", children: me.unreadNotifications })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ d.jsxs(
            "button",
            {
              type: "button",
              className: "mobile-nav-toggle",
              "aria-expanded": k,
              "aria-controls": "mobile-nav",
              onClick: () => f((j) => !j),
              children: [
                /* @__PURE__ */ d.jsx("span", { children: k ? "Close" : "Menu" }),
                /* @__PURE__ */ d.jsx("svg", { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: k ? /* @__PURE__ */ d.jsx("path", { d: "M18 6 6 18M6 6l12 12" }) : /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
                  /* @__PURE__ */ d.jsx("path", { d: "M4 7h16" }),
                  /* @__PURE__ */ d.jsx("path", { d: "M4 12h16" }),
                  /* @__PURE__ */ d.jsx("path", { d: "M4 17h16" })
                ] }) })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ d.jsx(Ef, {})
    ] }),
    s && /* @__PURE__ */ d.jsx("div", { className: "mega-menu", id: "mega-menu", children: /* @__PURE__ */ d.jsxs("div", { className: "mega-inner", children: [
      /* @__PURE__ */ d.jsxs("div", { className: "mega-col", children: [
        /* @__PURE__ */ d.jsx("span", { className: "mega-label", children: "Motorcycles" }),
        /* @__PURE__ */ d.jsx("a", { href: "/", "data-link": !0, className: R ? "active" : "", children: "Showroom Hero" }),
        /* @__PURE__ */ d.jsx("a", { href: "/bikes", "data-link": !0, className: _ === "/bikes" ? "active" : "", children: "All Motorcycles" }),
        /* @__PURE__ */ d.jsx("a", { href: "/compare", "data-link": !0, className: _ === "/compare" ? "active" : "", children: "Compare Motorcycles" }),
        /* @__PURE__ */ d.jsx("a", { href: "/vehicle-want", "data-link": !0, className: _ === "/vehicle-want" ? "active" : "", children: "Evaluate External Bike" })
      ] }),
      /* @__PURE__ */ d.jsxs("div", { className: "mega-col", children: [
        /* @__PURE__ */ d.jsx("span", { className: "mega-label", children: "Inspect & Own" }),
        /* @__PURE__ */ d.jsx("a", { href: "/inspections", "data-link": !0, className: _ === "/inspections" ? "active" : "", children: "PPI / PDI Inspections" }),
        /* @__PURE__ */ d.jsx("a", { href: "/garage", "data-link": !0, className: _ === "/garage" ? "active" : "", children: "My Bike Garage" }),
        /* @__PURE__ */ d.jsx("a", { href: "/parts", "data-link": !0, className: _ === "/parts" ? "active" : "", children: "Motorcycle Parts Finder" }),
        /* @__PURE__ */ d.jsx("a", { href: "/reverse-auction", "data-link": !0, className: _ === "/reverse-auction" ? "active" : "", children: "Reverse Auction Quotes" })
      ] }),
      /* @__PURE__ */ d.jsxs("div", { className: "mega-col", children: [
        /* @__PURE__ */ d.jsx("span", { className: "mega-label", children: "Account & Trust" }),
        /* @__PURE__ */ d.jsx("a", { href: "/messages", "data-link": !0, className: _ === "/messages" ? "active" : "", children: "Messages & Masked Call" }),
        /* @__PURE__ */ d.jsx("a", { href: "/account", "data-link": !0, className: _ === "/account" ? "active" : "", children: "Account & Verification" }),
        pt("individual_seller", "dealer", "admin") && /* @__PURE__ */ d.jsx("a", { href: "/dashboard/seller", "data-link": !0, children: "Seller Workspace" }),
        pt("parts_seller", "admin") && /* @__PURE__ */ d.jsx("a", { href: "/dashboard/parts-seller", "data-link": !0, children: "Parts Seller Workspace" }),
        pt("inspector", "garage_partner", "admin") && /* @__PURE__ */ d.jsx("a", { href: "/dashboard/inspector", "data-link": !0, children: "Inspector / Partner" }),
        pt("admin") && /* @__PURE__ */ d.jsx("a", { href: "/dashboard/admin", "data-link": !0, children: "Admin Dashboard" })
      ] }),
      /* @__PURE__ */ d.jsxs("a", { href: "/compare", "data-link": !0, className: "mega-feature", children: [
        /* @__PURE__ */ d.jsxs("div", { children: [
          /* @__PURE__ */ d.jsx("small", { children: "Motorcycle Lifecycle · ₹0 Local Mode" }),
          /* @__PURE__ */ d.jsx("strong", { children: "Discover → Compare → Inspect → Own → Maintain → Resell" }),
          /* @__PURE__ */ d.jsx("p", { children: "Compare motorcycles side-by-side across price, engine cc, odometer, 12-section PPI checklists, and verified seller trust badges." })
        ] }),
        /* @__PURE__ */ d.jsx("span", { className: "btn btn-primary btn-sm", style: { alignSelf: "flex-start" }, children: "Compare Motorcycles →" })
      ] })
    ] }) }),
    k && /* @__PURE__ */ d.jsxs("nav", { id: "mobile-nav", className: "mobile-nav", "aria-label": "Mobile navigation", children: [
      Yd.map(({ href: j, label: ne }) => /* @__PURE__ */ d.jsxs("a", { href: j, "data-link": !0, children: [
        ne,
        j === "/compare" && b.length > 0 ? ` (${b.length})` : ""
      ] }, j)),
      /* @__PURE__ */ d.jsxs("a", { href: "/account", "data-link": !0, children: [
        "Account (",
        ge,
        ")"
      ] })
    ] }),
    /* @__PURE__ */ d.jsx(
      "main",
      {
        id: "main-content",
        ref: l,
        className: `${R ? "is-home " : ""}container main-shell${Z ? " has-role-bar" : ""}`,
        tabIndex: "-1",
        children: !h && /* @__PURE__ */ d.jsxs("div", { className: "state-box", style: { margin: "40px auto", maxWidth: 520 }, children: [
          /* @__PURE__ */ d.jsx("div", { className: "spinner", "aria-hidden": "true" }),
          /* @__PURE__ */ d.jsx("p", { children: "Loading platform workspace..." })
        ] })
      },
      p
    ),
    /* @__PURE__ */ d.jsxs("footer", { className: "alpine-footer", children: [
      /* @__PURE__ */ d.jsx("div", { className: "footer-horizon", "aria-hidden": "true", children: /* @__PURE__ */ d.jsxs("svg", { viewBox: "0 0 1440 320", preserveAspectRatio: "none", children: [
        /* @__PURE__ */ d.jsx("defs", { children: /* @__PURE__ */ d.jsxs("radialGradient", { id: "footer-glow", cx: "50%", cy: "100%", r: "75%", children: [
          /* @__PURE__ */ d.jsx("stop", { offset: "0%", stopColor: "rgba(255, 90, 0, 0.14)" }),
          /* @__PURE__ */ d.jsx("stop", { offset: "60%", stopColor: "rgba(255, 90, 0, 0.04)" }),
          /* @__PURE__ */ d.jsx("stop", { offset: "100%", stopColor: "transparent" })
        ] }) }),
        /* @__PURE__ */ d.jsx("rect", { width: "1440", height: "320", fill: "url(#footer-glow)" })
      ] }) }),
      /* @__PURE__ */ d.jsxs("div", { className: "footer-80k", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "f-brand", children: [
          /* @__PURE__ */ d.jsx("a", { href: "/", "data-link": !0, "aria-label": "AutoSphere Moto Home", children: /* @__PURE__ */ d.jsx(Zd, {}) }),
          /* @__PURE__ */ d.jsx("p", { children: "Unified motorcycle marketplace, side-by-side comparison & ownership lifecycle platform. Discover → Compare → Inspect → Own → Maintain → Resell." })
        ] }),
        /* @__PURE__ */ d.jsxs("div", { className: "f-cols", children: [
          /* @__PURE__ */ d.jsxs("nav", { className: "f-col", "aria-label": "Motorcycles", children: [
            /* @__PURE__ */ d.jsx("span", { className: "f-title", children: "Motorcycles" }),
            /* @__PURE__ */ d.jsxs("ul", { children: [
              /* @__PURE__ */ d.jsx("li", { children: /* @__PURE__ */ d.jsx("a", { href: "/", "data-link": !0, children: "Showroom Hero" }) }),
              /* @__PURE__ */ d.jsx("li", { children: /* @__PURE__ */ d.jsx("a", { href: "/bikes", "data-link": !0, children: "All Motorcycles" }) }),
              /* @__PURE__ */ d.jsx("li", { children: /* @__PURE__ */ d.jsx("a", { href: "/compare", "data-link": !0, children: "Compare Motorcycles" }) }),
              /* @__PURE__ */ d.jsx("li", { children: /* @__PURE__ */ d.jsx("a", { href: "/vehicle-want", "data-link": !0, children: "Evaluate External Bike" }) })
            ] })
          ] }),
          /* @__PURE__ */ d.jsxs("nav", { className: "f-col", "aria-label": "Lifecycle Tools", children: [
            /* @__PURE__ */ d.jsx("span", { className: "f-title", children: "Lifecycle & Parts" }),
            /* @__PURE__ */ d.jsxs("ul", { children: [
              /* @__PURE__ */ d.jsx("li", { children: /* @__PURE__ */ d.jsx("a", { href: "/inspections", "data-link": !0, children: "PPI / PDI Reports" }) }),
              /* @__PURE__ */ d.jsx("li", { children: /* @__PURE__ */ d.jsx("a", { href: "/garage", "data-link": !0, children: "My Bike Garage" }) }),
              /* @__PURE__ */ d.jsx("li", { children: /* @__PURE__ */ d.jsx("a", { href: "/parts", "data-link": !0, children: "Motorcycle Parts Finder" }) }),
              /* @__PURE__ */ d.jsx("li", { children: /* @__PURE__ */ d.jsx("a", { href: "/reverse-auction", "data-link": !0, children: "Reverse Auction" }) })
            ] })
          ] }),
          /* @__PURE__ */ d.jsxs("nav", { className: "f-col", "aria-label": "Platform", children: [
            /* @__PURE__ */ d.jsx("span", { className: "f-title", children: "Account & Trust" }),
            /* @__PURE__ */ d.jsxs("ul", { children: [
              /* @__PURE__ */ d.jsx("li", { children: /* @__PURE__ */ d.jsx("a", { href: "/messages", "data-link": !0, children: "Messages & Masked Call" }) }),
              /* @__PURE__ */ d.jsx("li", { children: /* @__PURE__ */ d.jsx("a", { href: "/account", "data-link": !0, children: "Account & Demo Sign-In" }) }),
              /* @__PURE__ */ d.jsx("li", { children: /* @__PURE__ */ d.jsx("a", { href: "/docs", target: "_blank", rel: "noreferrer", children: "OpenAPI Docs" }) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ d.jsxs("div", { className: "f-bottom", children: [
          /* @__PURE__ */ d.jsxs("span", { children: [
            D,
            " · ₹0 Academic Prototype — Simulated payments, masked calls & demo motorcycle inventory only."
          ] }),
          /* @__PURE__ */ d.jsxs("span", { className: "f-legal", children: [
            /* @__PURE__ */ d.jsx("span", { children: "Indicative valuations are not certified appraisals" }),
            /* @__PURE__ */ d.jsx("span", { children: "Untested PPI items never imply passed" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ d.jsx("div", { id: "toast-region", className: "toast-region", "aria-live": "polite", "aria-atomic": "true" }),
    /* @__PURE__ */ d.jsx(
      "div",
      {
        id: "modal-root",
        className: "modal-backdrop hidden",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "modal-title",
        onClick: (j) => {
          j.target === j.currentTarget && bt();
        },
        children: /* @__PURE__ */ d.jsxs("div", { className: "modal-panel", children: [
          /* @__PURE__ */ d.jsxs("div", { className: "modal-header", children: [
            /* @__PURE__ */ d.jsx("h2", { id: "modal-title", className: "h3", children: "Dialog" }),
            /* @__PURE__ */ d.jsx("button", { id: "modal-close-btn", type: "button", className: "btn btn-ghost btn-sm", "aria-label": "Close dialog", onClick: bt, children: "Close" })
          ] }),
          /* @__PURE__ */ d.jsx("div", { id: "modal-body", className: "modal-body" })
        ] })
      }
    )
  ] });
}
Jd.createRoot(document.getElementById("root")).render(/* @__PURE__ */ d.jsx(Mf, {}));
