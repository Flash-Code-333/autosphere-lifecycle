function dm(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var Al = { exports: {} }, za = {}, Dl = { exports: {} }, Re = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Cd;
function um() {
  if (Cd) return Re;
  Cd = 1;
  var i = Symbol.for("react.element"), d = Symbol.for("react.portal"), l = Symbol.for("react.fragment"), f = Symbol.for("react.strict_mode"), m = Symbol.for("react.profiler"), o = Symbol.for("react.provider"), v = Symbol.for("react.context"), x = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), b = Symbol.for("react.memo"), h = Symbol.for("react.lazy"), A = Symbol.iterator;
  function _(S) {
    return S === null || typeof S != "object" ? null : (S = A && S[A] || S["@@iterator"], typeof S == "function" ? S : null);
  }
  var y = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, D = Object.assign, q = {};
  function K(S, R, $e) {
    this.props = S, this.context = R, this.refs = q, this.updater = $e || y;
  }
  K.prototype.isReactComponent = {}, K.prototype.setState = function(S, R) {
    if (typeof S != "object" && typeof S != "function" && S != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, S, R, "setState");
  }, K.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function ae() {
  }
  ae.prototype = K.prototype;
  function $(S, R, $e) {
    this.props = S, this.context = R, this.refs = q, this.updater = $e || y;
  }
  var I = $.prototype = new ae();
  I.constructor = $, D(I, K.prototype), I.isPureReactComponent = !0;
  var w = Array.isArray, T = Object.prototype.hasOwnProperty, M = { current: null }, L = { key: !0, ref: !0, __self: !0, __source: !0 };
  function O(S, R, $e) {
    var pe, ue = {}, P = null, z = null;
    if (R != null) for (pe in R.ref !== void 0 && (z = R.ref), R.key !== void 0 && (P = "" + R.key), R) T.call(R, pe) && !L.hasOwnProperty(pe) && (ue[pe] = R[pe]);
    var N = arguments.length - 2;
    if (N === 1) ue.children = $e;
    else if (1 < N) {
      for (var Y = Array(N), ce = 0; ce < N; ce++) Y[ce] = arguments[ce + 2];
      ue.children = Y;
    }
    if (S && S.defaultProps) for (pe in N = S.defaultProps, N) ue[pe] === void 0 && (ue[pe] = N[pe]);
    return { $$typeof: i, type: S, key: P, ref: z, props: ue, _owner: M.current };
  }
  function ee(S, R) {
    return { $$typeof: i, type: S.type, key: R, ref: S.ref, props: S.props, _owner: S._owner };
  }
  function H(S) {
    return typeof S == "object" && S !== null && S.$$typeof === i;
  }
  function E(S) {
    var R = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function($e) {
      return R[$e];
    });
  }
  var Q = /\/+/g;
  function V(S, R) {
    return typeof S == "object" && S !== null && S.key != null ? E("" + S.key) : R.toString(36);
  }
  function te(S, R, $e, pe, ue) {
    var P = typeof S;
    (P === "undefined" || P === "boolean") && (S = null);
    var z = !1;
    if (S === null) z = !0;
    else switch (P) {
      case "string":
      case "number":
        z = !0;
        break;
      case "object":
        switch (S.$$typeof) {
          case i:
          case d:
            z = !0;
        }
    }
    if (z) return z = S, ue = ue(z), S = pe === "" ? "." + V(z, 0) : pe, w(ue) ? ($e = "", S != null && ($e = S.replace(Q, "$&/") + "/"), te(ue, R, $e, "", function(ce) {
      return ce;
    })) : ue != null && (H(ue) && (ue = ee(ue, $e + (!ue.key || z && z.key === ue.key ? "" : ("" + ue.key).replace(Q, "$&/") + "/") + S)), R.push(ue)), 1;
    if (z = 0, pe = pe === "" ? "." : pe + ":", w(S)) for (var N = 0; N < S.length; N++) {
      P = S[N];
      var Y = pe + V(P, N);
      z += te(P, R, $e, Y, ue);
    }
    else if (Y = _(S), typeof Y == "function") for (S = Y.call(S), N = 0; !(P = S.next()).done; ) P = P.value, Y = pe + V(P, N++), z += te(P, R, $e, Y, ue);
    else if (P === "object") throw R = String(S), Error("Objects are not valid as a React child (found: " + (R === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : R) + "). If you meant to render a collection of children, use an array instead.");
    return z;
  }
  function Ce(S, R, $e) {
    if (S == null) return S;
    var pe = [], ue = 0;
    return te(S, pe, "", "", function(P) {
      return R.call($e, P, ue++);
    }), pe;
  }
  function ge(S) {
    if (S._status === -1) {
      var R = S._result;
      R = R(), R.then(function($e) {
        (S._status === 0 || S._status === -1) && (S._status = 1, S._result = $e);
      }, function($e) {
        (S._status === 0 || S._status === -1) && (S._status = 2, S._result = $e);
      }), S._status === -1 && (S._status = 0, S._result = R);
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var de = { current: null }, W = { transition: null }, oe = { ReactCurrentDispatcher: de, ReactCurrentBatchConfig: W, ReactCurrentOwner: M };
  function Z() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Re.Children = { map: Ce, forEach: function(S, R, $e) {
    Ce(S, function() {
      R.apply(this, arguments);
    }, $e);
  }, count: function(S) {
    var R = 0;
    return Ce(S, function() {
      R++;
    }), R;
  }, toArray: function(S) {
    return Ce(S, function(R) {
      return R;
    }) || [];
  }, only: function(S) {
    if (!H(S)) throw Error("React.Children.only expected to receive a single React element child.");
    return S;
  } }, Re.Component = K, Re.Fragment = l, Re.Profiler = m, Re.PureComponent = $, Re.StrictMode = f, Re.Suspense = g, Re.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = oe, Re.act = Z, Re.cloneElement = function(S, R, $e) {
    if (S == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + S + ".");
    var pe = D({}, S.props), ue = S.key, P = S.ref, z = S._owner;
    if (R != null) {
      if (R.ref !== void 0 && (P = R.ref, z = M.current), R.key !== void 0 && (ue = "" + R.key), S.type && S.type.defaultProps) var N = S.type.defaultProps;
      for (Y in R) T.call(R, Y) && !L.hasOwnProperty(Y) && (pe[Y] = R[Y] === void 0 && N !== void 0 ? N[Y] : R[Y]);
    }
    var Y = arguments.length - 2;
    if (Y === 1) pe.children = $e;
    else if (1 < Y) {
      N = Array(Y);
      for (var ce = 0; ce < Y; ce++) N[ce] = arguments[ce + 2];
      pe.children = N;
    }
    return { $$typeof: i, type: S.type, key: ue, ref: P, props: pe, _owner: z };
  }, Re.createContext = function(S) {
    return S = { $$typeof: v, _currentValue: S, _currentValue2: S, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, S.Provider = { $$typeof: o, _context: S }, S.Consumer = S;
  }, Re.createElement = O, Re.createFactory = function(S) {
    var R = O.bind(null, S);
    return R.type = S, R;
  }, Re.createRef = function() {
    return { current: null };
  }, Re.forwardRef = function(S) {
    return { $$typeof: x, render: S };
  }, Re.isValidElement = H, Re.lazy = function(S) {
    return { $$typeof: h, _payload: { _status: -1, _result: S }, _init: ge };
  }, Re.memo = function(S, R) {
    return { $$typeof: b, type: S, compare: R === void 0 ? null : R };
  }, Re.startTransition = function(S) {
    var R = W.transition;
    W.transition = {};
    try {
      S();
    } finally {
      W.transition = R;
    }
  }, Re.unstable_act = Z, Re.useCallback = function(S, R) {
    return de.current.useCallback(S, R);
  }, Re.useContext = function(S) {
    return de.current.useContext(S);
  }, Re.useDebugValue = function() {
  }, Re.useDeferredValue = function(S) {
    return de.current.useDeferredValue(S);
  }, Re.useEffect = function(S, R) {
    return de.current.useEffect(S, R);
  }, Re.useId = function() {
    return de.current.useId();
  }, Re.useImperativeHandle = function(S, R, $e) {
    return de.current.useImperativeHandle(S, R, $e);
  }, Re.useInsertionEffect = function(S, R) {
    return de.current.useInsertionEffect(S, R);
  }, Re.useLayoutEffect = function(S, R) {
    return de.current.useLayoutEffect(S, R);
  }, Re.useMemo = function(S, R) {
    return de.current.useMemo(S, R);
  }, Re.useReducer = function(S, R, $e) {
    return de.current.useReducer(S, R, $e);
  }, Re.useRef = function(S) {
    return de.current.useRef(S);
  }, Re.useState = function(S) {
    return de.current.useState(S);
  }, Re.useSyncExternalStore = function(S, R, $e) {
    return de.current.useSyncExternalStore(S, R, $e);
  }, Re.useTransition = function() {
    return de.current.useTransition();
  }, Re.version = "18.3.1", Re;
}
var Ed;
function Ql() {
  return Ed || (Ed = 1, Dl.exports = um()), Dl.exports;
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
var Md;
function pm() {
  if (Md) return za;
  Md = 1;
  var i = Ql(), d = Symbol.for("react.element"), l = Symbol.for("react.fragment"), f = Object.prototype.hasOwnProperty, m = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, o = { key: !0, ref: !0, __self: !0, __source: !0 };
  function v(x, g, b) {
    var h, A = {}, _ = null, y = null;
    b !== void 0 && (_ = "" + b), g.key !== void 0 && (_ = "" + g.key), g.ref !== void 0 && (y = g.ref);
    for (h in g) f.call(g, h) && !o.hasOwnProperty(h) && (A[h] = g[h]);
    if (x && x.defaultProps) for (h in g = x.defaultProps, g) A[h] === void 0 && (A[h] = g[h]);
    return { $$typeof: d, type: x, key: _, ref: y, props: A, _owner: m.current };
  }
  return za.Fragment = l, za.jsx = v, za.jsxs = v, za;
}
var Ld;
function mm() {
  return Ld || (Ld = 1, Al.exports = pm()), Al.exports;
}
var p = mm(), Se = Ql();
const pu = /* @__PURE__ */ dm(Se);
var Zi = {}, Bl = { exports: {} }, Gt = {}, Ol = { exports: {} }, Fl = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Pd;
function fm() {
  return Pd || (Pd = 1, (function(i) {
    function d(W, oe) {
      var Z = W.length;
      W.push(oe);
      e: for (; 0 < Z; ) {
        var S = Z - 1 >>> 1, R = W[S];
        if (0 < m(R, oe)) W[S] = oe, W[Z] = R, Z = S;
        else break e;
      }
    }
    function l(W) {
      return W.length === 0 ? null : W[0];
    }
    function f(W) {
      if (W.length === 0) return null;
      var oe = W[0], Z = W.pop();
      if (Z !== oe) {
        W[0] = Z;
        e: for (var S = 0, R = W.length, $e = R >>> 1; S < $e; ) {
          var pe = 2 * (S + 1) - 1, ue = W[pe], P = pe + 1, z = W[P];
          if (0 > m(ue, Z)) P < R && 0 > m(z, ue) ? (W[S] = z, W[P] = Z, S = P) : (W[S] = ue, W[pe] = Z, S = pe);
          else if (P < R && 0 > m(z, Z)) W[S] = z, W[P] = Z, S = P;
          else break e;
        }
      }
      return oe;
    }
    function m(W, oe) {
      var Z = W.sortIndex - oe.sortIndex;
      return Z !== 0 ? Z : W.id - oe.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var o = performance;
      i.unstable_now = function() {
        return o.now();
      };
    } else {
      var v = Date, x = v.now();
      i.unstable_now = function() {
        return v.now() - x;
      };
    }
    var g = [], b = [], h = 1, A = null, _ = 3, y = !1, D = !1, q = !1, K = typeof setTimeout == "function" ? setTimeout : null, ae = typeof clearTimeout == "function" ? clearTimeout : null, $ = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function I(W) {
      for (var oe = l(b); oe !== null; ) {
        if (oe.callback === null) f(b);
        else if (oe.startTime <= W) f(b), oe.sortIndex = oe.expirationTime, d(g, oe);
        else break;
        oe = l(b);
      }
    }
    function w(W) {
      if (q = !1, I(W), !D) if (l(g) !== null) D = !0, ge(T);
      else {
        var oe = l(b);
        oe !== null && de(w, oe.startTime - W);
      }
    }
    function T(W, oe) {
      D = !1, q && (q = !1, ae(O), O = -1), y = !0;
      var Z = _;
      try {
        for (I(oe), A = l(g); A !== null && (!(A.expirationTime > oe) || W && !E()); ) {
          var S = A.callback;
          if (typeof S == "function") {
            A.callback = null, _ = A.priorityLevel;
            var R = S(A.expirationTime <= oe);
            oe = i.unstable_now(), typeof R == "function" ? A.callback = R : A === l(g) && f(g), I(oe);
          } else f(g);
          A = l(g);
        }
        if (A !== null) var $e = !0;
        else {
          var pe = l(b);
          pe !== null && de(w, pe.startTime - oe), $e = !1;
        }
        return $e;
      } finally {
        A = null, _ = Z, y = !1;
      }
    }
    var M = !1, L = null, O = -1, ee = 5, H = -1;
    function E() {
      return !(i.unstable_now() - H < ee);
    }
    function Q() {
      if (L !== null) {
        var W = i.unstable_now();
        H = W;
        var oe = !0;
        try {
          oe = L(!0, W);
        } finally {
          oe ? V() : (M = !1, L = null);
        }
      } else M = !1;
    }
    var V;
    if (typeof $ == "function") V = function() {
      $(Q);
    };
    else if (typeof MessageChannel < "u") {
      var te = new MessageChannel(), Ce = te.port2;
      te.port1.onmessage = Q, V = function() {
        Ce.postMessage(null);
      };
    } else V = function() {
      K(Q, 0);
    };
    function ge(W) {
      L = W, M || (M = !0, V());
    }
    function de(W, oe) {
      O = K(function() {
        W(i.unstable_now());
      }, oe);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(W) {
      W.callback = null;
    }, i.unstable_continueExecution = function() {
      D || y || (D = !0, ge(T));
    }, i.unstable_forceFrameRate = function(W) {
      0 > W || 125 < W ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ee = 0 < W ? Math.floor(1e3 / W) : 5;
    }, i.unstable_getCurrentPriorityLevel = function() {
      return _;
    }, i.unstable_getFirstCallbackNode = function() {
      return l(g);
    }, i.unstable_next = function(W) {
      switch (_) {
        case 1:
        case 2:
        case 3:
          var oe = 3;
          break;
        default:
          oe = _;
      }
      var Z = _;
      _ = oe;
      try {
        return W();
      } finally {
        _ = Z;
      }
    }, i.unstable_pauseExecution = function() {
    }, i.unstable_requestPaint = function() {
    }, i.unstable_runWithPriority = function(W, oe) {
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
      var Z = _;
      _ = W;
      try {
        return oe();
      } finally {
        _ = Z;
      }
    }, i.unstable_scheduleCallback = function(W, oe, Z) {
      var S = i.unstable_now();
      switch (typeof Z == "object" && Z !== null ? (Z = Z.delay, Z = typeof Z == "number" && 0 < Z ? S + Z : S) : Z = S, W) {
        case 1:
          var R = -1;
          break;
        case 2:
          R = 250;
          break;
        case 5:
          R = 1073741823;
          break;
        case 4:
          R = 1e4;
          break;
        default:
          R = 5e3;
      }
      return R = Z + R, W = { id: h++, callback: oe, priorityLevel: W, startTime: Z, expirationTime: R, sortIndex: -1 }, Z > S ? (W.sortIndex = Z, d(b, W), l(g) === null && W === l(b) && (q ? (ae(O), O = -1) : q = !0, de(w, Z - S))) : (W.sortIndex = R, d(g, W), D || y || (D = !0, ge(T))), W;
    }, i.unstable_shouldYield = E, i.unstable_wrapCallback = function(W) {
      var oe = _;
      return function() {
        var Z = _;
        _ = oe;
        try {
          return W.apply(this, arguments);
        } finally {
          _ = Z;
        }
      };
    };
  })(Fl)), Fl;
}
var Nd;
function vm() {
  return Nd || (Nd = 1, Ol.exports = fm()), Ol.exports;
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
var jd;
function hm() {
  if (jd) return Gt;
  jd = 1;
  var i = Ql(), d = vm();
  function l(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var f = /* @__PURE__ */ new Set(), m = {};
  function o(e, t) {
    v(e, t), v(e + "Capture", t);
  }
  function v(e, t) {
    for (m[e] = t, e = 0; e < t.length; e++) f.add(t[e]);
  }
  var x = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), g = Object.prototype.hasOwnProperty, b = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, h = {}, A = {};
  function _(e) {
    return g.call(A, e) ? !0 : g.call(h, e) ? !1 : b.test(e) ? A[e] = !0 : (h[e] = !0, !1);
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
  function D(e, t, n, r) {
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
  function q(e, t, n, r, a, s, u) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = a, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = s, this.removeEmptyString = u;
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
  var ae = /[\-:]([a-z])/g;
  function $(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      ae,
      $
    );
    K[t] = new q(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(ae, $);
    K[t] = new q(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(ae, $);
    K[t] = new q(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    K[e] = new q(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), K.xlinkHref = new q("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    K[e] = new q(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function I(e, t, n, r) {
    var a = K.hasOwnProperty(t) ? K[t] : null;
    (a !== null ? a.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (D(t, n, a, r) && (n = null), r || a === null ? _(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : a.mustUseProperty ? e[a.propertyName] = n === null ? a.type === 3 ? !1 : "" : n : (t = a.attributeName, r = a.attributeNamespace, n === null ? e.removeAttribute(t) : (a = a.type, n = a === 3 || a === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var w = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, T = Symbol.for("react.element"), M = Symbol.for("react.portal"), L = Symbol.for("react.fragment"), O = Symbol.for("react.strict_mode"), ee = Symbol.for("react.profiler"), H = Symbol.for("react.provider"), E = Symbol.for("react.context"), Q = Symbol.for("react.forward_ref"), V = Symbol.for("react.suspense"), te = Symbol.for("react.suspense_list"), Ce = Symbol.for("react.memo"), ge = Symbol.for("react.lazy"), de = Symbol.for("react.offscreen"), W = Symbol.iterator;
  function oe(e) {
    return e === null || typeof e != "object" ? null : (e = W && e[W] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Z = Object.assign, S;
  function R(e) {
    if (S === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      S = t && t[1] || "";
    }
    return `
` + S + e;
  }
  var $e = !1;
  function pe(e, t) {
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
        } catch (U) {
          var r = U;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (U) {
          r = U;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (U) {
          r = U;
        }
        e();
      }
    } catch (U) {
      if (U && r && typeof U.stack == "string") {
        for (var a = U.stack.split(`
`), s = r.stack.split(`
`), u = a.length - 1, k = s.length - 1; 1 <= u && 0 <= k && a[u] !== s[k]; ) k--;
        for (; 1 <= u && 0 <= k; u--, k--) if (a[u] !== s[k]) {
          if (u !== 1 || k !== 1)
            do
              if (u--, k--, 0 > k || a[u] !== s[k]) {
                var C = `
` + a[u].replace(" at new ", " at ");
                return e.displayName && C.includes("<anonymous>") && (C = C.replace("<anonymous>", e.displayName)), C;
              }
            while (1 <= u && 0 <= k);
          break;
        }
      }
    } finally {
      $e = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? R(e) : "";
  }
  function ue(e) {
    switch (e.tag) {
      case 5:
        return R(e.type);
      case 16:
        return R("Lazy");
      case 13:
        return R("Suspense");
      case 19:
        return R("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = pe(e.type, !1), e;
      case 11:
        return e = pe(e.type.render, !1), e;
      case 1:
        return e = pe(e.type, !0), e;
      default:
        return "";
    }
  }
  function P(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case L:
        return "Fragment";
      case M:
        return "Portal";
      case ee:
        return "Profiler";
      case O:
        return "StrictMode";
      case V:
        return "Suspense";
      case te:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case E:
        return (e.displayName || "Context") + ".Consumer";
      case H:
        return (e._context.displayName || "Context") + ".Provider";
      case Q:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Ce:
        return t = e.displayName || null, t !== null ? t : P(e.type) || "Memo";
      case ge:
        t = e._payload, e = e._init;
        try {
          return P(e(t));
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
        return P(t);
      case 8:
        return t === O ? "StrictMode" : "Mode";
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
  function N(e) {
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
  function Y(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function ce(e) {
    var t = Y(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var a = n.get, s = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return a.call(this);
      }, set: function(u) {
        r = "" + u, s.call(this, u);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(u) {
        r = "" + u;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function Ee(e) {
    e._valueTracker || (e._valueTracker = ce(e));
  }
  function le(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = Y(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function ve(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Te(e, t) {
    var n = t.checked;
    return Z({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Ae(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = N(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function De(e, t) {
    t = t.checked, t != null && I(e, "checked", t, !1);
  }
  function pt(e, t) {
    De(e, t);
    var n = N(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Ie(e, t.type, n) : t.hasOwnProperty("defaultValue") && Ie(e, t.type, N(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function gt(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Ie(e, t, n) {
    (t !== "number" || ve(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Pe = Array.isArray;
  function He(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var a = 0; a < n.length; a++) t["$" + n[a]] = !0;
      for (n = 0; n < e.length; n++) a = t.hasOwnProperty("$" + e[n].value), e[n].selected !== a && (e[n].selected = a), a && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + N(n), t = null, a = 0; a < e.length; a++) {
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
    return Z({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function mt(e, t) {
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
    e._wrapperState = { initialValue: N(n) };
  }
  function Oe(e, t) {
    var n = N(t.value), r = N(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function lt(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Ue(e) {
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
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Ue(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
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
  }, rn = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Kt).forEach(function(e) {
    rn.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Kt[t] = Kt[e];
    });
  });
  function Sn(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Kt.hasOwnProperty(e) && Kt[e] ? ("" + t).trim() : t + "px";
  }
  function Wn(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, a = Sn(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, a) : e[n] = a;
    }
  }
  var Gn = Z({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Ve(e, t) {
    if (t) {
      if (Gn[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(l(137, e));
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
  var se = null, me = null, je = null;
  function Fe(e) {
    if (e = Ea(e)) {
      if (typeof se != "function") throw Error(l(280));
      var t = e.stateNode;
      t && (t = pi(t), se(e.stateNode, e.type, t));
    }
  }
  function ot(e) {
    me ? je ? je.push(e) : je = [e] : me = e;
  }
  function Yt() {
    if (me) {
      var e = me, t = je;
      if (je = me = null, Fe(e), t) for (e = 0; e < t.length; e++) Fe(t[e]);
    }
  }
  function En(e, t) {
    return e(t);
  }
  function hn() {
  }
  var Ft = !1;
  function Kn(e, t, n) {
    if (Ft) return e(t, n);
    Ft = !0;
    try {
      return En(e, t, n);
    } finally {
      Ft = !1, (me !== null || je !== null) && (hn(), Yt());
    }
  }
  function an(e, t) {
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
  if (x) try {
    var jt = {};
    Object.defineProperty(jt, "passive", { get: function() {
      Ge = !0;
    } }), window.addEventListener("test", jt, jt), window.removeEventListener("test", jt, jt);
  } catch {
    Ge = !1;
  }
  function Mt(e, t, n, r, a, s, u, k, C) {
    var U = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, U);
    } catch (ne) {
      this.onError(ne);
    }
  }
  var _e = !1, Mn = null, Qe = !1, sn = null, gr = { onError: function(e) {
    _e = !0, Mn = e;
  } };
  function gn(e, t, n, r, a, s, u, k, C) {
    _e = !1, Mn = null, Mt.apply(gr, arguments);
  }
  function An(e, t, n, r, a, s, u, k, C) {
    if (gn.apply(this, arguments), _e) {
      if (_e) {
        var U = Mn;
        _e = !1, Mn = null;
      } else throw Error(l(198));
      Qe || (Qe = !0, sn = U);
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
        for (var u = !1, k = a.child; k; ) {
          if (k === n) {
            u = !0, n = a, r = s;
            break;
          }
          if (k === r) {
            u = !0, r = a, n = s;
            break;
          }
          k = k.sibling;
        }
        if (!u) {
          for (k = s.child; k; ) {
            if (k === n) {
              u = !0, n = s, r = a;
              break;
            }
            if (k === r) {
              u = !0, r = s, n = a;
              break;
            }
            k = k.sibling;
          }
          if (!u) throw Error(l(189));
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
  var Tr = d.unstable_scheduleCallback, yr = d.unstable_cancelCallback, la = d.unstable_shouldYield, qt = d.unstable_requestPaint, Ye = d.unstable_now, oa = d.unstable_getCurrentPriorityLevel, Ir = d.unstable_ImmediatePriority, eo = d.unstable_UserBlockingPriority, Wa = d.unstable_NormalPriority, $u = d.unstable_LowPriority, to = d.unstable_IdlePriority, Ga = null, Pn = null;
  function Su(e) {
    if (Pn && typeof Pn.onCommitFiberRoot == "function") try {
      Pn.onCommitFiberRoot(Ga, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var yn = Math.clz32 ? Math.clz32 : Mu, Cu = Math.log, Eu = Math.LN2;
  function Mu(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Cu(e) / Eu | 0) | 0;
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
    var r = 0, a = e.suspendedLanes, s = e.pingedLanes, u = n & 268435455;
    if (u !== 0) {
      var k = u & ~a;
      k !== 0 ? r = ca(k) : (s &= u, s !== 0 && (r = ca(s)));
    } else u = n & ~a, u !== 0 ? r = ca(u) : s !== 0 && (r = ca(s));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & a) === 0 && (a = r & -r, s = t & -t, a >= s || a === 16 && (s & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - yn(t), a = 1 << n, r |= e[n], t &= ~a;
    return r;
  }
  function Lu(e, t) {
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
  function Pu(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, a = e.expirationTimes, s = e.pendingLanes; 0 < s; ) {
      var u = 31 - yn(s), k = 1 << u, C = a[u];
      C === -1 ? ((k & n) === 0 || (k & r) !== 0) && (a[u] = Lu(k, t)) : C <= t && (e.expiredLanes |= k), s &= ~k;
    }
  }
  function rs(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function no() {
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
  function Nu(e, t) {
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
  function ro(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var ao, ss, io, so, lo, ls = !1, Za = [], Qn = null, Yn = null, Zn = null, ua = /* @__PURE__ */ new Map(), pa = /* @__PURE__ */ new Map(), Xn = [], ju = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function oo(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Qn = null;
        break;
      case "dragenter":
      case "dragleave":
        Yn = null;
        break;
      case "mouseover":
      case "mouseout":
        Zn = null;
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
  function Tu(e, t, n, r, a) {
    switch (t) {
      case "focusin":
        return Qn = ma(Qn, e, t, n, r, a), !0;
      case "dragenter":
        return Yn = ma(Yn, e, t, n, r, a), !0;
      case "mouseover":
        return Zn = ma(Zn, e, t, n, r, a), !0;
      case "pointerover":
        var s = a.pointerId;
        return ua.set(s, ma(ua.get(s) || null, e, t, n, r, a)), !0;
      case "gotpointercapture":
        return s = a.pointerId, pa.set(s, ma(pa.get(s) || null, e, t, n, r, a)), !0;
    }
    return !1;
  }
  function co(e) {
    var t = br(e.target);
    if (t !== null) {
      var n = Ln(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = ia(n), t !== null) {
            e.blockedOn = t, lo(e.priority, function() {
              io(n);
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
  function uo(e, t, n) {
    Xa(e) && n.delete(t);
  }
  function Iu() {
    ls = !1, Qn !== null && Xa(Qn) && (Qn = null), Yn !== null && Xa(Yn) && (Yn = null), Zn !== null && Xa(Zn) && (Zn = null), ua.forEach(uo), pa.forEach(uo);
  }
  function fa(e, t) {
    e.blockedOn === t && (e.blockedOn = null, ls || (ls = !0, d.unstable_scheduleCallback(d.unstable_NormalPriority, Iu)));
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
    for (Qn !== null && fa(Qn, e), Yn !== null && fa(Yn, e), Zn !== null && fa(Zn, e), ua.forEach(t), pa.forEach(t), n = 0; n < Xn.length; n++) r = Xn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Xn.length && (n = Xn[0], n.blockedOn === null); ) co(n), n.blockedOn === null && Xn.shift();
  }
  var Rr = w.ReactCurrentBatchConfig, Ja = !0;
  function Ru(e, t, n, r) {
    var a = We, s = Rr.transition;
    Rr.transition = null;
    try {
      We = 1, os(e, t, n, r);
    } finally {
      We = a, Rr.transition = s;
    }
  }
  function Au(e, t, n, r) {
    var a = We, s = Rr.transition;
    Rr.transition = null;
    try {
      We = 4, os(e, t, n, r);
    } finally {
      We = a, Rr.transition = s;
    }
  }
  function os(e, t, n, r) {
    if (Ja) {
      var a = cs(e, t, n, r);
      if (a === null) Cs(e, t, r, ei, n), oo(e, r);
      else if (Tu(a, e, t, n, r)) r.stopPropagation();
      else if (oo(e, r), t & 4 && -1 < ju.indexOf(e)) {
        for (; a !== null; ) {
          var s = Ea(a);
          if (s !== null && ao(s), s = cs(e, t, n, r), s === null && Cs(e, t, r, ei, n), s === a) break;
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
  function po(e) {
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
          case Ir:
            return 1;
          case eo:
            return 4;
          case Wa:
          case $u:
            return 16;
          case to:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Jn = null, ds = null, ti = null;
  function mo() {
    if (ti) return ti;
    var e, t = ds, n = t.length, r, a = "value" in Jn ? Jn.value : Jn.textContent, s = a.length;
    for (e = 0; e < n && t[e] === a[e]; e++) ;
    var u = n - e;
    for (r = 1; r <= u && t[n - r] === a[s - r]; r++) ;
    return ti = a.slice(e, 1 < r ? 1 - r : void 0);
  }
  function ni(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ri() {
    return !0;
  }
  function fo() {
    return !1;
  }
  function Zt(e) {
    function t(n, r, a, s, u) {
      this._reactName = n, this._targetInst = a, this.type = r, this.nativeEvent = s, this.target = u, this.currentTarget = null;
      for (var k in e) e.hasOwnProperty(k) && (n = e[k], this[k] = n ? n(s) : s[k]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? ri : fo, this.isPropagationStopped = fo, this;
    }
    return Z(t.prototype, { preventDefault: function() {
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
  }, defaultPrevented: 0, isTrusted: 0 }, us = Zt(Ar), ha = Z({}, Ar, { view: 0, detail: 0 }), Du = Zt(ha), ps, ms, ga, ai = Z({}, ha, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: vs, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== ga && (ga && e.type === "mousemove" ? (ps = e.screenX - ga.screenX, ms = e.screenY - ga.screenY) : ms = ps = 0, ga = e), ps);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : ms;
  } }), vo = Zt(ai), Bu = Z({}, ai, { dataTransfer: 0 }), Ou = Zt(Bu), Fu = Z({}, ha, { relatedTarget: 0 }), fs = Zt(Fu), qu = Z({}, Ar, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), zu = Zt(qu), Hu = Z({}, Ar, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Uu = Zt(Hu), Vu = Z({}, Ar, { data: 0 }), ho = Zt(Vu), Wu = {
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
  }, Gu = {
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
  }, Ku = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Qu(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Ku[e]) ? !!t[e] : !1;
  }
  function vs() {
    return Qu;
  }
  var Yu = Z({}, ha, { key: function(e) {
    if (e.key) {
      var t = Wu[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = ni(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Gu[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: vs, charCode: function(e) {
    return e.type === "keypress" ? ni(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? ni(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Zu = Zt(Yu), Xu = Z({}, ai, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), go = Zt(Xu), Ju = Z({}, ha, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: vs }), ep = Zt(Ju), tp = Z({}, Ar, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), np = Zt(tp), rp = Z({}, ai, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), ap = Zt(rp), ip = [9, 13, 27, 32], hs = x && "CompositionEvent" in window, ya = null;
  x && "documentMode" in document && (ya = document.documentMode);
  var sp = x && "TextEvent" in window && !ya, yo = x && (!hs || ya && 8 < ya && 11 >= ya), bo = " ", ko = !1;
  function _o(e, t) {
    switch (e) {
      case "keyup":
        return ip.indexOf(t.keyCode) !== -1;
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
  function xo(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Dr = !1;
  function lp(e, t) {
    switch (e) {
      case "compositionend":
        return xo(t);
      case "keypress":
        return t.which !== 32 ? null : (ko = !0, bo);
      case "textInput":
        return e = t.data, e === bo && ko ? null : e;
      default:
        return null;
    }
  }
  function op(e, t) {
    if (Dr) return e === "compositionend" || !hs && _o(e, t) ? (e = mo(), ti = ds = Jn = null, Dr = !1, e) : null;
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
        return yo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var cp = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function wo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!cp[e.type] : t === "textarea";
  }
  function $o(e, t, n, r) {
    ot(r), t = ci(t, "onChange"), 0 < t.length && (n = new us("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var ba = null, ka = null;
  function dp(e) {
    zo(e, 0);
  }
  function ii(e) {
    var t = zr(e);
    if (le(t)) return e;
  }
  function up(e, t) {
    if (e === "change") return t;
  }
  var So = !1;
  if (x) {
    var gs;
    if (x) {
      var ys = "oninput" in document;
      if (!ys) {
        var Co = document.createElement("div");
        Co.setAttribute("oninput", "return;"), ys = typeof Co.oninput == "function";
      }
      gs = ys;
    } else gs = !1;
    So = gs && (!document.documentMode || 9 < document.documentMode);
  }
  function Eo() {
    ba && (ba.detachEvent("onpropertychange", Mo), ka = ba = null);
  }
  function Mo(e) {
    if (e.propertyName === "value" && ii(ka)) {
      var t = [];
      $o(t, ka, e, Cn(e)), Kn(dp, t);
    }
  }
  function pp(e, t, n) {
    e === "focusin" ? (Eo(), ba = t, ka = n, ba.attachEvent("onpropertychange", Mo)) : e === "focusout" && Eo();
  }
  function mp(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return ii(ka);
  }
  function fp(e, t) {
    if (e === "click") return ii(t);
  }
  function vp(e, t) {
    if (e === "input" || e === "change") return ii(t);
  }
  function hp(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var bn = typeof Object.is == "function" ? Object.is : hp;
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
  function Lo(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Po(e, t) {
    var n = Lo(e);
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
      n = Lo(n);
    }
  }
  function No(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? No(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function jo() {
    for (var e = window, t = ve(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = ve(e.document);
    }
    return t;
  }
  function bs(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function gp(e) {
    var t = jo(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && No(n.ownerDocument.documentElement, n)) {
      if (r !== null && bs(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var a = n.textContent.length, s = Math.min(r.start, a);
          r = r.end === void 0 ? s : Math.min(r.end, a), !e.extend && s > r && (a = r, r = s, s = a), a = Po(n, s);
          var u = Po(
            n,
            r
          );
          a && u && (e.rangeCount !== 1 || e.anchorNode !== a.node || e.anchorOffset !== a.offset || e.focusNode !== u.node || e.focusOffset !== u.offset) && (t = t.createRange(), t.setStart(a.node, a.offset), e.removeAllRanges(), s > r ? (e.addRange(t), e.extend(u.node, u.offset)) : (t.setEnd(u.node, u.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var yp = x && "documentMode" in document && 11 >= document.documentMode, Br = null, ks = null, xa = null, _s = !1;
  function To(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    _s || Br == null || Br !== ve(r) || (r = Br, "selectionStart" in r && bs(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), xa && _a(xa, r) || (xa = r, r = ci(ks, "onSelect"), 0 < r.length && (t = new us("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Br)));
  }
  function si(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Or = { animationend: si("Animation", "AnimationEnd"), animationiteration: si("Animation", "AnimationIteration"), animationstart: si("Animation", "AnimationStart"), transitionend: si("Transition", "TransitionEnd") }, xs = {}, Io = {};
  x && (Io = document.createElement("div").style, "AnimationEvent" in window || (delete Or.animationend.animation, delete Or.animationiteration.animation, delete Or.animationstart.animation), "TransitionEvent" in window || delete Or.transitionend.transition);
  function li(e) {
    if (xs[e]) return xs[e];
    if (!Or[e]) return e;
    var t = Or[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Io) return xs[e] = t[n];
    return e;
  }
  var Ro = li("animationend"), Ao = li("animationiteration"), Do = li("animationstart"), Bo = li("transitionend"), Oo = /* @__PURE__ */ new Map(), Fo = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function er(e, t) {
    Oo.set(e, t), o(t, [e]);
  }
  for (var ws = 0; ws < Fo.length; ws++) {
    var $s = Fo[ws], bp = $s.toLowerCase(), kp = $s[0].toUpperCase() + $s.slice(1);
    er(bp, "on" + kp);
  }
  er(Ro, "onAnimationEnd"), er(Ao, "onAnimationIteration"), er(Do, "onAnimationStart"), er("dblclick", "onDoubleClick"), er("focusin", "onFocus"), er("focusout", "onBlur"), er(Bo, "onTransitionEnd"), v("onMouseEnter", ["mouseout", "mouseover"]), v("onMouseLeave", ["mouseout", "mouseover"]), v("onPointerEnter", ["pointerout", "pointerover"]), v("onPointerLeave", ["pointerout", "pointerover"]), o("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), o("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), o("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), o("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), o("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), o("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var wa = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), _p = new Set("cancel close invalid load scroll toggle".split(" ").concat(wa));
  function qo(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, An(r, t, void 0, e), e.currentTarget = null;
  }
  function zo(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], a = r.event;
      r = r.listeners;
      e: {
        var s = void 0;
        if (t) for (var u = r.length - 1; 0 <= u; u--) {
          var k = r[u], C = k.instance, U = k.currentTarget;
          if (k = k.listener, C !== s && a.isPropagationStopped()) break e;
          qo(a, k, U), s = C;
        }
        else for (u = 0; u < r.length; u++) {
          if (k = r[u], C = k.instance, U = k.currentTarget, k = k.listener, C !== s && a.isPropagationStopped()) break e;
          qo(a, k, U), s = C;
        }
      }
    }
    if (Qe) throw e = sn, Qe = !1, sn = null, e;
  }
  function et(e, t) {
    var n = t[js];
    n === void 0 && (n = t[js] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Ho(t, e, 2, !1), n.add(r));
  }
  function Ss(e, t, n) {
    var r = 0;
    t && (r |= 4), Ho(n, e, r, t);
  }
  var oi = "_reactListening" + Math.random().toString(36).slice(2);
  function $a(e) {
    if (!e[oi]) {
      e[oi] = !0, f.forEach(function(n) {
        n !== "selectionchange" && (_p.has(n) || Ss(n, !1, e), Ss(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[oi] || (t[oi] = !0, Ss("selectionchange", !1, t));
    }
  }
  function Ho(e, t, n, r) {
    switch (po(t)) {
      case 1:
        var a = Ru;
        break;
      case 4:
        a = Au;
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
      var u = r.tag;
      if (u === 3 || u === 4) {
        var k = r.stateNode.containerInfo;
        if (k === a || k.nodeType === 8 && k.parentNode === a) break;
        if (u === 4) for (u = r.return; u !== null; ) {
          var C = u.tag;
          if ((C === 3 || C === 4) && (C = u.stateNode.containerInfo, C === a || C.nodeType === 8 && C.parentNode === a)) return;
          u = u.return;
        }
        for (; k !== null; ) {
          if (u = br(k), u === null) return;
          if (C = u.tag, C === 5 || C === 6) {
            r = s = u;
            continue e;
          }
          k = k.parentNode;
        }
      }
      r = r.return;
    }
    Kn(function() {
      var U = s, ne = Cn(n), re = [];
      e: {
        var X = Oo.get(e);
        if (X !== void 0) {
          var ye = us, ke = e;
          switch (e) {
            case "keypress":
              if (ni(n) === 0) break e;
            case "keydown":
            case "keyup":
              ye = Zu;
              break;
            case "focusin":
              ke = "focus", ye = fs;
              break;
            case "focusout":
              ke = "blur", ye = fs;
              break;
            case "beforeblur":
            case "afterblur":
              ye = fs;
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
              ye = vo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ye = Ou;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ye = ep;
              break;
            case Ro:
            case Ao:
            case Do:
              ye = zu;
              break;
            case Bo:
              ye = np;
              break;
            case "scroll":
              ye = Du;
              break;
            case "wheel":
              ye = ap;
              break;
            case "copy":
            case "cut":
            case "paste":
              ye = Uu;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ye = go;
          }
          var xe = (t & 4) !== 0, ft = !xe && e === "scroll", B = xe ? X !== null ? X + "Capture" : null : X;
          xe = [];
          for (var j = U, F; j !== null; ) {
            F = j;
            var ie = F.stateNode;
            if (F.tag === 5 && ie !== null && (F = ie, B !== null && (ie = an(j, B), ie != null && xe.push(Sa(j, ie, F)))), ft) break;
            j = j.return;
          }
          0 < xe.length && (X = new ye(X, ke, null, n, ne), re.push({ event: X, listeners: xe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (X = e === "mouseover" || e === "pointerover", ye = e === "mouseout" || e === "pointerout", X && n !== Ze && (ke = n.relatedTarget || n.fromElement) && (br(ke) || ke[Dn])) break e;
          if ((ye || X) && (X = ne.window === ne ? ne : (X = ne.ownerDocument) ? X.defaultView || X.parentWindow : window, ye ? (ke = n.relatedTarget || n.toElement, ye = U, ke = ke ? br(ke) : null, ke !== null && (ft = Ln(ke), ke !== ft || ke.tag !== 5 && ke.tag !== 6) && (ke = null)) : (ye = null, ke = U), ye !== ke)) {
            if (xe = vo, ie = "onMouseLeave", B = "onMouseEnter", j = "mouse", (e === "pointerout" || e === "pointerover") && (xe = go, ie = "onPointerLeave", B = "onPointerEnter", j = "pointer"), ft = ye == null ? X : zr(ye), F = ke == null ? X : zr(ke), X = new xe(ie, j + "leave", ye, n, ne), X.target = ft, X.relatedTarget = F, ie = null, br(ne) === U && (xe = new xe(B, j + "enter", ke, n, ne), xe.target = F, xe.relatedTarget = ft, ie = xe), ft = ie, ye && ke) t: {
              for (xe = ye, B = ke, j = 0, F = xe; F; F = Fr(F)) j++;
              for (F = 0, ie = B; ie; ie = Fr(ie)) F++;
              for (; 0 < j - F; ) xe = Fr(xe), j--;
              for (; 0 < F - j; ) B = Fr(B), F--;
              for (; j--; ) {
                if (xe === B || B !== null && xe === B.alternate) break t;
                xe = Fr(xe), B = Fr(B);
              }
              xe = null;
            }
            else xe = null;
            ye !== null && Uo(re, X, ye, xe, !1), ke !== null && ft !== null && Uo(re, ft, ke, xe, !0);
          }
        }
        e: {
          if (X = U ? zr(U) : window, ye = X.nodeName && X.nodeName.toLowerCase(), ye === "select" || ye === "input" && X.type === "file") var we = up;
          else if (wo(X)) if (So) we = vp;
          else {
            we = mp;
            var Me = pp;
          }
          else (ye = X.nodeName) && ye.toLowerCase() === "input" && (X.type === "checkbox" || X.type === "radio") && (we = fp);
          if (we && (we = we(e, U))) {
            $o(re, we, n, ne);
            break e;
          }
          Me && Me(e, X, U), e === "focusout" && (Me = X._wrapperState) && Me.controlled && X.type === "number" && Ie(X, "number", X.value);
        }
        switch (Me = U ? zr(U) : window, e) {
          case "focusin":
            (wo(Me) || Me.contentEditable === "true") && (Br = Me, ks = U, xa = null);
            break;
          case "focusout":
            xa = ks = Br = null;
            break;
          case "mousedown":
            _s = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            _s = !1, To(re, n, ne);
            break;
          case "selectionchange":
            if (yp) break;
          case "keydown":
          case "keyup":
            To(re, n, ne);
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
        else Dr ? _o(e, n) && (Ne = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ne = "onCompositionStart");
        Ne && (yo && n.locale !== "ko" && (Dr || Ne !== "onCompositionStart" ? Ne === "onCompositionEnd" && Dr && (Le = mo()) : (Jn = ne, ds = "value" in Jn ? Jn.value : Jn.textContent, Dr = !0)), Me = ci(U, Ne), 0 < Me.length && (Ne = new ho(Ne, e, null, n, ne), re.push({ event: Ne, listeners: Me }), Le ? Ne.data = Le : (Le = xo(n), Le !== null && (Ne.data = Le)))), (Le = sp ? lp(e, n) : op(e, n)) && (U = ci(U, "onBeforeInput"), 0 < U.length && (ne = new ho("onBeforeInput", "beforeinput", null, n, ne), re.push({ event: ne, listeners: U }), ne.data = Le));
      }
      zo(re, t);
    });
  }
  function Sa(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function ci(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var a = e, s = a.stateNode;
      a.tag === 5 && s !== null && (a = s, s = an(e, n), s != null && r.unshift(Sa(e, s, a)), s = an(e, t), s != null && r.push(Sa(e, s, a))), e = e.return;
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
  function Uo(e, t, n, r, a) {
    for (var s = t._reactName, u = []; n !== null && n !== r; ) {
      var k = n, C = k.alternate, U = k.stateNode;
      if (C !== null && C === r) break;
      k.tag === 5 && U !== null && (k = U, a ? (C = an(n, s), C != null && u.unshift(Sa(n, C, k))) : a || (C = an(n, s), C != null && u.push(Sa(n, C, k)))), n = n.return;
    }
    u.length !== 0 && e.push({ event: t, listeners: u });
  }
  var xp = /\r\n?/g, wp = /\u0000|\uFFFD/g;
  function Vo(e) {
    return (typeof e == "string" ? e : "" + e).replace(xp, `
`).replace(wp, "");
  }
  function di(e, t, n) {
    if (t = Vo(t), Vo(e) !== t && n) throw Error(l(425));
  }
  function ui() {
  }
  var Es = null, Ms = null;
  function Ls(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Ps = typeof setTimeout == "function" ? setTimeout : void 0, $p = typeof clearTimeout == "function" ? clearTimeout : void 0, Wo = typeof Promise == "function" ? Promise : void 0, Sp = typeof queueMicrotask == "function" ? queueMicrotask : typeof Wo < "u" ? function(e) {
    return Wo.resolve(null).then(e).catch(Cp);
  } : Ps;
  function Cp(e) {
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
  function tr(e) {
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
  function Go(e) {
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
  var qr = Math.random().toString(36).slice(2), Nn = "__reactFiber$" + qr, Ca = "__reactProps$" + qr, Dn = "__reactContainer$" + qr, js = "__reactEvents$" + qr, Ep = "__reactListeners$" + qr, Mp = "__reactHandles$" + qr;
  function br(e) {
    var t = e[Nn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Dn] || n[Nn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Go(e); e !== null; ) {
          if (n = e[Nn]) return n;
          e = Go(e);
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
  function nr(e) {
    return { current: e };
  }
  function tt(e) {
    0 > Hr || (e.current = Ts[Hr], Ts[Hr] = null, Hr--);
  }
  function Xe(e, t) {
    Hr++, Ts[Hr] = e.current, e.current = t;
  }
  var rr = {}, Tt = nr(rr), zt = nr(!1), kr = rr;
  function Ur(e, t) {
    var n = e.type.contextTypes;
    if (!n) return rr;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var a = {}, s;
    for (s in n) a[s] = t[s];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = a), a;
  }
  function Ht(e) {
    return e = e.childContextTypes, e != null;
  }
  function mi() {
    tt(zt), tt(Tt);
  }
  function Ko(e, t, n) {
    if (Tt.current !== rr) throw Error(l(168));
    Xe(Tt, t), Xe(zt, n);
  }
  function Qo(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var a in r) if (!(a in t)) throw Error(l(108, z(e) || "Unknown", a));
    return Z({}, n, r);
  }
  function fi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || rr, kr = Tt.current, Xe(Tt, e), Xe(zt, zt.current), !0;
  }
  function Yo(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(l(169));
    n ? (e = Qo(e, t, kr), r.__reactInternalMemoizedMergedChildContext = e, tt(zt), tt(Tt), Xe(Tt, e)) : tt(zt), Xe(zt, n);
  }
  var Bn = null, vi = !1, Is = !1;
  function Zo(e) {
    Bn === null ? Bn = [e] : Bn.push(e);
  }
  function Lp(e) {
    vi = !0, Zo(e);
  }
  function ar() {
    if (!Is && Bn !== null) {
      Is = !0;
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
        throw Bn !== null && (Bn = Bn.slice(e + 1)), Tr(Ir, ar), a;
      } finally {
        We = t, Is = !1;
      }
    }
    return null;
  }
  var Vr = [], Wr = 0, hi = null, gi = 0, ln = [], on = 0, _r = null, On = 1, Fn = "";
  function xr(e, t) {
    Vr[Wr++] = gi, Vr[Wr++] = hi, hi = e, gi = t;
  }
  function Xo(e, t, n) {
    ln[on++] = On, ln[on++] = Fn, ln[on++] = _r, _r = e;
    var r = On;
    e = Fn;
    var a = 32 - yn(r) - 1;
    r &= ~(1 << a), n += 1;
    var s = 32 - yn(t) + a;
    if (30 < s) {
      var u = a - a % 5;
      s = (r & (1 << u) - 1).toString(32), r >>= u, a -= u, On = 1 << 32 - yn(t) + a | n << a | r, Fn = s + e;
    } else On = 1 << s | n << a | r, Fn = e;
  }
  function Rs(e) {
    e.return !== null && (xr(e, 1), Xo(e, 1, 0));
  }
  function As(e) {
    for (; e === hi; ) hi = Vr[--Wr], Vr[Wr] = null, gi = Vr[--Wr], Vr[Wr] = null;
    for (; e === _r; ) _r = ln[--on], ln[on] = null, Fn = ln[--on], ln[on] = null, On = ln[--on], ln[on] = null;
  }
  var Xt = null, Jt = null, rt = !1, kn = null;
  function Jo(e, t) {
    var n = pn(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function ec(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Xt = e, Jt = tr(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Xt = e, Jt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = _r !== null ? { id: On, overflow: Fn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = pn(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Xt = e, Jt = null, !0) : !1;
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
        if (!ec(e, t)) {
          if (Ds(e)) throw Error(l(418));
          t = tr(n.nextSibling);
          var r = Xt;
          t && ec(e, t) ? Jo(r, n) : (e.flags = e.flags & -4097 | 2, rt = !1, Xt = e);
        }
      } else {
        if (Ds(e)) throw Error(l(418));
        e.flags = e.flags & -4097 | 2, rt = !1, Xt = e;
      }
    }
  }
  function tc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Xt = e;
  }
  function yi(e) {
    if (e !== Xt) return !1;
    if (!rt) return tc(e), rt = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ls(e.type, e.memoizedProps)), t && (t = Jt)) {
      if (Ds(e)) throw nc(), Error(l(418));
      for (; t; ) Jo(e, t), t = tr(t.nextSibling);
    }
    if (tc(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Jt = tr(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Jt = null;
      }
    } else Jt = Xt ? tr(e.stateNode.nextSibling) : null;
    return !0;
  }
  function nc() {
    for (var e = Jt; e; ) e = tr(e.nextSibling);
  }
  function Gr() {
    Jt = Xt = null, rt = !1;
  }
  function Os(e) {
    kn === null ? kn = [e] : kn.push(e);
  }
  var Pp = w.ReactCurrentBatchConfig;
  function Ma(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(l(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(l(147, e));
        var a = r, s = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === s ? t.ref : (t = function(u) {
          var k = a.refs;
          u === null ? delete k[s] : k[s] = u;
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
  function rc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function ac(e) {
    function t(B, j) {
      if (e) {
        var F = B.deletions;
        F === null ? (B.deletions = [j], B.flags |= 16) : F.push(j);
      }
    }
    function n(B, j) {
      if (!e) return null;
      for (; j !== null; ) t(B, j), j = j.sibling;
      return null;
    }
    function r(B, j) {
      for (B = /* @__PURE__ */ new Map(); j !== null; ) j.key !== null ? B.set(j.key, j) : B.set(j.index, j), j = j.sibling;
      return B;
    }
    function a(B, j) {
      return B = pr(B, j), B.index = 0, B.sibling = null, B;
    }
    function s(B, j, F) {
      return B.index = F, e ? (F = B.alternate, F !== null ? (F = F.index, F < j ? (B.flags |= 2, j) : F) : (B.flags |= 2, j)) : (B.flags |= 1048576, j);
    }
    function u(B) {
      return e && B.alternate === null && (B.flags |= 2), B;
    }
    function k(B, j, F, ie) {
      return j === null || j.tag !== 6 ? (j = Pl(F, B.mode, ie), j.return = B, j) : (j = a(j, F), j.return = B, j);
    }
    function C(B, j, F, ie) {
      var we = F.type;
      return we === L ? ne(B, j, F.props.children, ie, F.key) : j !== null && (j.elementType === we || typeof we == "object" && we !== null && we.$$typeof === ge && rc(we) === j.type) ? (ie = a(j, F.props), ie.ref = Ma(B, j, F), ie.return = B, ie) : (ie = Hi(F.type, F.key, F.props, null, B.mode, ie), ie.ref = Ma(B, j, F), ie.return = B, ie);
    }
    function U(B, j, F, ie) {
      return j === null || j.tag !== 4 || j.stateNode.containerInfo !== F.containerInfo || j.stateNode.implementation !== F.implementation ? (j = Nl(F, B.mode, ie), j.return = B, j) : (j = a(j, F.children || []), j.return = B, j);
    }
    function ne(B, j, F, ie, we) {
      return j === null || j.tag !== 7 ? (j = Pr(F, B.mode, ie, we), j.return = B, j) : (j = a(j, F), j.return = B, j);
    }
    function re(B, j, F) {
      if (typeof j == "string" && j !== "" || typeof j == "number") return j = Pl("" + j, B.mode, F), j.return = B, j;
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case T:
            return F = Hi(j.type, j.key, j.props, null, B.mode, F), F.ref = Ma(B, null, j), F.return = B, F;
          case M:
            return j = Nl(j, B.mode, F), j.return = B, j;
          case ge:
            var ie = j._init;
            return re(B, ie(j._payload), F);
        }
        if (Pe(j) || oe(j)) return j = Pr(j, B.mode, F, null), j.return = B, j;
        bi(B, j);
      }
      return null;
    }
    function X(B, j, F, ie) {
      var we = j !== null ? j.key : null;
      if (typeof F == "string" && F !== "" || typeof F == "number") return we !== null ? null : k(B, j, "" + F, ie);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case T:
            return F.key === we ? C(B, j, F, ie) : null;
          case M:
            return F.key === we ? U(B, j, F, ie) : null;
          case ge:
            return we = F._init, X(
              B,
              j,
              we(F._payload),
              ie
            );
        }
        if (Pe(F) || oe(F)) return we !== null ? null : ne(B, j, F, ie, null);
        bi(B, F);
      }
      return null;
    }
    function ye(B, j, F, ie, we) {
      if (typeof ie == "string" && ie !== "" || typeof ie == "number") return B = B.get(F) || null, k(j, B, "" + ie, we);
      if (typeof ie == "object" && ie !== null) {
        switch (ie.$$typeof) {
          case T:
            return B = B.get(ie.key === null ? F : ie.key) || null, C(j, B, ie, we);
          case M:
            return B = B.get(ie.key === null ? F : ie.key) || null, U(j, B, ie, we);
          case ge:
            var Me = ie._init;
            return ye(B, j, F, Me(ie._payload), we);
        }
        if (Pe(ie) || oe(ie)) return B = B.get(F) || null, ne(j, B, ie, we, null);
        bi(j, ie);
      }
      return null;
    }
    function ke(B, j, F, ie) {
      for (var we = null, Me = null, Le = j, Ne = j = 0, wt = null; Le !== null && Ne < F.length; Ne++) {
        Le.index > Ne ? (wt = Le, Le = null) : wt = Le.sibling;
        var qe = X(B, Le, F[Ne], ie);
        if (qe === null) {
          Le === null && (Le = wt);
          break;
        }
        e && Le && qe.alternate === null && t(B, Le), j = s(qe, j, Ne), Me === null ? we = qe : Me.sibling = qe, Me = qe, Le = wt;
      }
      if (Ne === F.length) return n(B, Le), rt && xr(B, Ne), we;
      if (Le === null) {
        for (; Ne < F.length; Ne++) Le = re(B, F[Ne], ie), Le !== null && (j = s(Le, j, Ne), Me === null ? we = Le : Me.sibling = Le, Me = Le);
        return rt && xr(B, Ne), we;
      }
      for (Le = r(B, Le); Ne < F.length; Ne++) wt = ye(Le, B, Ne, F[Ne], ie), wt !== null && (e && wt.alternate !== null && Le.delete(wt.key === null ? Ne : wt.key), j = s(wt, j, Ne), Me === null ? we = wt : Me.sibling = wt, Me = wt);
      return e && Le.forEach(function(mr) {
        return t(B, mr);
      }), rt && xr(B, Ne), we;
    }
    function xe(B, j, F, ie) {
      var we = oe(F);
      if (typeof we != "function") throw Error(l(150));
      if (F = we.call(F), F == null) throw Error(l(151));
      for (var Me = we = null, Le = j, Ne = j = 0, wt = null, qe = F.next(); Le !== null && !qe.done; Ne++, qe = F.next()) {
        Le.index > Ne ? (wt = Le, Le = null) : wt = Le.sibling;
        var mr = X(B, Le, qe.value, ie);
        if (mr === null) {
          Le === null && (Le = wt);
          break;
        }
        e && Le && mr.alternate === null && t(B, Le), j = s(mr, j, Ne), Me === null ? we = mr : Me.sibling = mr, Me = mr, Le = wt;
      }
      if (qe.done) return n(
        B,
        Le
      ), rt && xr(B, Ne), we;
      if (Le === null) {
        for (; !qe.done; Ne++, qe = F.next()) qe = re(B, qe.value, ie), qe !== null && (j = s(qe, j, Ne), Me === null ? we = qe : Me.sibling = qe, Me = qe);
        return rt && xr(B, Ne), we;
      }
      for (Le = r(B, Le); !qe.done; Ne++, qe = F.next()) qe = ye(Le, B, Ne, qe.value, ie), qe !== null && (e && qe.alternate !== null && Le.delete(qe.key === null ? Ne : qe.key), j = s(qe, j, Ne), Me === null ? we = qe : Me.sibling = qe, Me = qe);
      return e && Le.forEach(function(cm) {
        return t(B, cm);
      }), rt && xr(B, Ne), we;
    }
    function ft(B, j, F, ie) {
      if (typeof F == "object" && F !== null && F.type === L && F.key === null && (F = F.props.children), typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case T:
            e: {
              for (var we = F.key, Me = j; Me !== null; ) {
                if (Me.key === we) {
                  if (we = F.type, we === L) {
                    if (Me.tag === 7) {
                      n(B, Me.sibling), j = a(Me, F.props.children), j.return = B, B = j;
                      break e;
                    }
                  } else if (Me.elementType === we || typeof we == "object" && we !== null && we.$$typeof === ge && rc(we) === Me.type) {
                    n(B, Me.sibling), j = a(Me, F.props), j.ref = Ma(B, Me, F), j.return = B, B = j;
                    break e;
                  }
                  n(B, Me);
                  break;
                } else t(B, Me);
                Me = Me.sibling;
              }
              F.type === L ? (j = Pr(F.props.children, B.mode, ie, F.key), j.return = B, B = j) : (ie = Hi(F.type, F.key, F.props, null, B.mode, ie), ie.ref = Ma(B, j, F), ie.return = B, B = ie);
            }
            return u(B);
          case M:
            e: {
              for (Me = F.key; j !== null; ) {
                if (j.key === Me) if (j.tag === 4 && j.stateNode.containerInfo === F.containerInfo && j.stateNode.implementation === F.implementation) {
                  n(B, j.sibling), j = a(j, F.children || []), j.return = B, B = j;
                  break e;
                } else {
                  n(B, j);
                  break;
                }
                else t(B, j);
                j = j.sibling;
              }
              j = Nl(F, B.mode, ie), j.return = B, B = j;
            }
            return u(B);
          case ge:
            return Me = F._init, ft(B, j, Me(F._payload), ie);
        }
        if (Pe(F)) return ke(B, j, F, ie);
        if (oe(F)) return xe(B, j, F, ie);
        bi(B, F);
      }
      return typeof F == "string" && F !== "" || typeof F == "number" ? (F = "" + F, j !== null && j.tag === 6 ? (n(B, j.sibling), j = a(j, F), j.return = B, B = j) : (n(B, j), j = Pl(F, B.mode, ie), j.return = B, B = j), u(B)) : n(B, j);
    }
    return ft;
  }
  var Kr = ac(!0), ic = ac(!1), ki = nr(null), _i = null, Qr = null, Fs = null;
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
    _i = e, Fs = Qr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Ut = !0), e.firstContext = null);
  }
  function cn(e) {
    var t = e._currentValue;
    if (Fs !== e) if (e = { context: e, memoizedValue: t, next: null }, Qr === null) {
      if (_i === null) throw Error(l(308));
      Qr = e, _i.dependencies = { lanes: 0, firstContext: e };
    } else Qr = Qr.next = e;
    return t;
  }
  var wr = null;
  function Us(e) {
    wr === null ? wr = [e] : wr.push(e);
  }
  function sc(e, t, n, r) {
    var a = t.interleaved;
    return a === null ? (n.next = n, Us(t)) : (n.next = a.next, a.next = n), t.interleaved = n, qn(e, r);
  }
  function qn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var ir = !1;
  function Vs(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function lc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function zn(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function sr(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (Be & 2) !== 0) {
      var a = r.pending;
      return a === null ? t.next = t : (t.next = a.next, a.next = t), r.pending = t, qn(e, n);
    }
    return a = r.interleaved, a === null ? (t.next = t, Us(r)) : (t.next = a.next, a.next = t), r.interleaved = t, qn(e, n);
  }
  function xi(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, is(e, n);
    }
  }
  function oc(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var a = null, s = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var u = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          s === null ? a = s = u : s = s.next = u, n = n.next;
        } while (n !== null);
        s === null ? a = s = t : s = s.next = t;
      } else a = s = t;
      n = { baseState: r.baseState, firstBaseUpdate: a, lastBaseUpdate: s, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function wi(e, t, n, r) {
    var a = e.updateQueue;
    ir = !1;
    var s = a.firstBaseUpdate, u = a.lastBaseUpdate, k = a.shared.pending;
    if (k !== null) {
      a.shared.pending = null;
      var C = k, U = C.next;
      C.next = null, u === null ? s = U : u.next = U, u = C;
      var ne = e.alternate;
      ne !== null && (ne = ne.updateQueue, k = ne.lastBaseUpdate, k !== u && (k === null ? ne.firstBaseUpdate = U : k.next = U, ne.lastBaseUpdate = C));
    }
    if (s !== null) {
      var re = a.baseState;
      u = 0, ne = U = C = null, k = s;
      do {
        var X = k.lane, ye = k.eventTime;
        if ((r & X) === X) {
          ne !== null && (ne = ne.next = {
            eventTime: ye,
            lane: 0,
            tag: k.tag,
            payload: k.payload,
            callback: k.callback,
            next: null
          });
          e: {
            var ke = e, xe = k;
            switch (X = t, ye = n, xe.tag) {
              case 1:
                if (ke = xe.payload, typeof ke == "function") {
                  re = ke.call(ye, re, X);
                  break e;
                }
                re = ke;
                break e;
              case 3:
                ke.flags = ke.flags & -65537 | 128;
              case 0:
                if (ke = xe.payload, X = typeof ke == "function" ? ke.call(ye, re, X) : ke, X == null) break e;
                re = Z({}, re, X);
                break e;
              case 2:
                ir = !0;
            }
          }
          k.callback !== null && k.lane !== 0 && (e.flags |= 64, X = a.effects, X === null ? a.effects = [k] : X.push(k));
        } else ye = { eventTime: ye, lane: X, tag: k.tag, payload: k.payload, callback: k.callback, next: null }, ne === null ? (U = ne = ye, C = re) : ne = ne.next = ye, u |= X;
        if (k = k.next, k === null) {
          if (k = a.shared.pending, k === null) break;
          X = k, k = X.next, X.next = null, a.lastBaseUpdate = X, a.shared.pending = null;
        }
      } while (!0);
      if (ne === null && (C = re), a.baseState = C, a.firstBaseUpdate = U, a.lastBaseUpdate = ne, t = a.shared.interleaved, t !== null) {
        a = t;
        do
          u |= a.lane, a = a.next;
        while (a !== t);
      } else s === null && (a.shared.lanes = 0);
      Cr |= u, e.lanes = u, e.memoizedState = re;
    }
  }
  function cc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], a = r.callback;
      if (a !== null) {
        if (r.callback = null, r = n, typeof a != "function") throw Error(l(191, a));
        a.call(r);
      }
    }
  }
  var La = {}, jn = nr(La), Pa = nr(La), Na = nr(La);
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
  function dc(e) {
    $r(Na.current);
    var t = $r(jn.current), n = nt(t, e.type);
    t !== n && (Xe(Pa, e), Xe(jn, n));
  }
  function Gs(e) {
    Pa.current === e && (tt(jn), tt(Pa));
  }
  var it = nr(0);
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
  var Si = w.ReactCurrentDispatcher, Ys = w.ReactCurrentBatchConfig, Sr = 0, st = null, bt = null, _t = null, Ci = !1, ja = !1, Ta = 0, Np = 0;
  function It() {
    throw Error(l(321));
  }
  function Zs(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!bn(e[n], t[n])) return !1;
    return !0;
  }
  function Xs(e, t, n, r, a, s) {
    if (Sr = s, st = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Si.current = e === null || e.memoizedState === null ? Rp : Ap, e = n(r, a), ja) {
      s = 0;
      do {
        if (ja = !1, Ta = 0, 25 <= s) throw Error(l(301));
        s += 1, _t = bt = null, t.updateQueue = null, Si.current = Dp, e = n(r, a);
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
  function dn() {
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
  function Ia(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function el(e) {
    var t = dn(), n = t.queue;
    if (n === null) throw Error(l(311));
    n.lastRenderedReducer = e;
    var r = bt, a = r.baseQueue, s = n.pending;
    if (s !== null) {
      if (a !== null) {
        var u = a.next;
        a.next = s.next, s.next = u;
      }
      r.baseQueue = a = s, n.pending = null;
    }
    if (a !== null) {
      s = a.next, r = r.baseState;
      var k = u = null, C = null, U = s;
      do {
        var ne = U.lane;
        if ((Sr & ne) === ne) C !== null && (C = C.next = { lane: 0, action: U.action, hasEagerState: U.hasEagerState, eagerState: U.eagerState, next: null }), r = U.hasEagerState ? U.eagerState : e(r, U.action);
        else {
          var re = {
            lane: ne,
            action: U.action,
            hasEagerState: U.hasEagerState,
            eagerState: U.eagerState,
            next: null
          };
          C === null ? (k = C = re, u = r) : C = C.next = re, st.lanes |= ne, Cr |= ne;
        }
        U = U.next;
      } while (U !== null && U !== s);
      C === null ? u = r : C.next = k, bn(r, t.memoizedState) || (Ut = !0), t.memoizedState = r, t.baseState = u, t.baseQueue = C, n.lastRenderedState = r;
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
    var t = dn(), n = t.queue;
    if (n === null) throw Error(l(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, a = n.pending, s = t.memoizedState;
    if (a !== null) {
      n.pending = null;
      var u = a = a.next;
      do
        s = e(s, u.action), u = u.next;
      while (u !== a);
      bn(s, t.memoizedState) || (Ut = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), n.lastRenderedState = s;
    }
    return [s, r];
  }
  function uc() {
  }
  function pc(e, t) {
    var n = st, r = dn(), a = t(), s = !bn(r.memoizedState, a);
    if (s && (r.memoizedState = a, Ut = !0), r = r.queue, nl(vc.bind(null, n, r, e), [e]), r.getSnapshot !== t || s || _t !== null && _t.memoizedState.tag & 1) {
      if (n.flags |= 2048, Ra(9, fc.bind(null, n, r, a, t), void 0, null), xt === null) throw Error(l(349));
      (Sr & 30) !== 0 || mc(n, t, a);
    }
    return a;
  }
  function mc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = st.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, st.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function fc(e, t, n, r) {
    t.value = n, t.getSnapshot = r, hc(t) && gc(e);
  }
  function vc(e, t, n) {
    return n(function() {
      hc(t) && gc(e);
    });
  }
  function hc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !bn(e, n);
    } catch {
      return !0;
    }
  }
  function gc(e) {
    var t = qn(e, 1);
    t !== null && $n(t, e, 1, -1);
  }
  function yc(e) {
    var t = Tn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ia, lastRenderedState: e }, t.queue = e, e = e.dispatch = Ip.bind(null, st, e), [t.memoizedState, e];
  }
  function Ra(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = st.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, st.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function bc() {
    return dn().memoizedState;
  }
  function Ei(e, t, n, r) {
    var a = Tn();
    st.flags |= e, a.memoizedState = Ra(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function Mi(e, t, n, r) {
    var a = dn();
    r = r === void 0 ? null : r;
    var s = void 0;
    if (bt !== null) {
      var u = bt.memoizedState;
      if (s = u.destroy, r !== null && Zs(r, u.deps)) {
        a.memoizedState = Ra(t, n, s, r);
        return;
      }
    }
    st.flags |= e, a.memoizedState = Ra(1 | t, n, s, r);
  }
  function kc(e, t) {
    return Ei(8390656, 8, e, t);
  }
  function nl(e, t) {
    return Mi(2048, 8, e, t);
  }
  function _c(e, t) {
    return Mi(4, 2, e, t);
  }
  function xc(e, t) {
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
  function $c(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Mi(4, 4, wc.bind(null, t, e), n);
  }
  function rl() {
  }
  function Sc(e, t) {
    var n = dn();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Zs(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Cc(e, t) {
    var n = dn();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Zs(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Ec(e, t, n) {
    return (Sr & 21) === 0 ? (e.baseState && (e.baseState = !1, Ut = !0), e.memoizedState = n) : (bn(n, t) || (n = no(), st.lanes |= n, Cr |= n, e.baseState = !0), t);
  }
  function jp(e, t) {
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
  function Mc() {
    return dn().memoizedState;
  }
  function Tp(e, t, n) {
    var r = dr(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Lc(e)) Pc(t, n);
    else if (n = sc(e, t, n, r), n !== null) {
      var a = Bt();
      $n(n, e, r, a), Nc(n, t, r);
    }
  }
  function Ip(e, t, n) {
    var r = dr(e), a = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Lc(e)) Pc(t, a);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null)) try {
        var u = t.lastRenderedState, k = s(u, n);
        if (a.hasEagerState = !0, a.eagerState = k, bn(k, u)) {
          var C = t.interleaved;
          C === null ? (a.next = a, Us(t)) : (a.next = C.next, C.next = a), t.interleaved = a;
          return;
        }
      } catch {
      } finally {
      }
      n = sc(e, t, a, r), n !== null && (a = Bt(), $n(n, e, r, a), Nc(n, t, r));
    }
  }
  function Lc(e) {
    var t = e.alternate;
    return e === st || t !== null && t === st;
  }
  function Pc(e, t) {
    ja = Ci = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Nc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, is(e, n);
    }
  }
  var Li = { readContext: cn, useCallback: It, useContext: It, useEffect: It, useImperativeHandle: It, useInsertionEffect: It, useLayoutEffect: It, useMemo: It, useReducer: It, useRef: It, useState: It, useDebugValue: It, useDeferredValue: It, useTransition: It, useMutableSource: It, useSyncExternalStore: It, useId: It, unstable_isNewReconciler: !1 }, Rp = { readContext: cn, useCallback: function(e, t) {
    return Tn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: cn, useEffect: kc, useImperativeHandle: function(e, t, n) {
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
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Tp.bind(null, st, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Tn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: yc, useDebugValue: rl, useDeferredValue: function(e) {
    return Tn().memoizedState = e;
  }, useTransition: function() {
    var e = yc(!1), t = e[0];
    return e = jp.bind(null, e[1]), Tn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = st, a = Tn();
    if (rt) {
      if (n === void 0) throw Error(l(407));
      n = n();
    } else {
      if (n = t(), xt === null) throw Error(l(349));
      (Sr & 30) !== 0 || mc(r, t, n);
    }
    a.memoizedState = n;
    var s = { value: n, getSnapshot: t };
    return a.queue = s, kc(vc.bind(
      null,
      r,
      s,
      e
    ), [e]), r.flags |= 2048, Ra(9, fc.bind(null, r, s, n, t), void 0, null), n;
  }, useId: function() {
    var e = Tn(), t = xt.identifierPrefix;
    if (rt) {
      var n = Fn, r = On;
      n = (r & ~(1 << 32 - yn(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Ta++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Np++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Ap = {
    readContext: cn,
    useCallback: Sc,
    useContext: cn,
    useEffect: nl,
    useImperativeHandle: $c,
    useInsertionEffect: _c,
    useLayoutEffect: xc,
    useMemo: Cc,
    useReducer: el,
    useRef: bc,
    useState: function() {
      return el(Ia);
    },
    useDebugValue: rl,
    useDeferredValue: function(e) {
      var t = dn();
      return Ec(t, bt.memoizedState, e);
    },
    useTransition: function() {
      var e = el(Ia)[0], t = dn().memoizedState;
      return [e, t];
    },
    useMutableSource: uc,
    useSyncExternalStore: pc,
    useId: Mc,
    unstable_isNewReconciler: !1
  }, Dp = { readContext: cn, useCallback: Sc, useContext: cn, useEffect: nl, useImperativeHandle: $c, useInsertionEffect: _c, useLayoutEffect: xc, useMemo: Cc, useReducer: tl, useRef: bc, useState: function() {
    return tl(Ia);
  }, useDebugValue: rl, useDeferredValue: function(e) {
    var t = dn();
    return bt === null ? t.memoizedState = e : Ec(t, bt.memoizedState, e);
  }, useTransition: function() {
    var e = tl(Ia)[0], t = dn().memoizedState;
    return [e, t];
  }, useMutableSource: uc, useSyncExternalStore: pc, useId: Mc, unstable_isNewReconciler: !1 };
  function _n(e, t) {
    if (e && e.defaultProps) {
      t = Z({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function al(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : Z({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Pi = { isMounted: function(e) {
    return (e = e._reactInternals) ? Ln(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = Bt(), a = dr(e), s = zn(r, a);
    s.payload = t, n != null && (s.callback = n), t = sr(e, s, a), t !== null && ($n(t, e, a, r), xi(t, e, a));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Bt(), a = dr(e), s = zn(r, a);
    s.tag = 1, s.payload = t, n != null && (s.callback = n), t = sr(e, s, a), t !== null && ($n(t, e, a, r), xi(t, e, a));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Bt(), r = dr(e), a = zn(n, r);
    a.tag = 2, t != null && (a.callback = t), t = sr(e, a, r), t !== null && ($n(t, e, r, n), xi(t, e, r));
  } };
  function jc(e, t, n, r, a, s, u) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, s, u) : t.prototype && t.prototype.isPureReactComponent ? !_a(n, r) || !_a(a, s) : !0;
  }
  function Tc(e, t, n) {
    var r = !1, a = rr, s = t.contextType;
    return typeof s == "object" && s !== null ? s = cn(s) : (a = Ht(t) ? kr : Tt.current, r = t.contextTypes, s = (r = r != null) ? Ur(e, a) : rr), t = new t(n, s), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Pi, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = a, e.__reactInternalMemoizedMaskedChildContext = s), t;
  }
  function Ic(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Pi.enqueueReplaceState(t, t.state, null);
  }
  function il(e, t, n, r) {
    var a = e.stateNode;
    a.props = n, a.state = e.memoizedState, a.refs = {}, Vs(e);
    var s = t.contextType;
    typeof s == "object" && s !== null ? a.context = cn(s) : (s = Ht(t) ? kr : Tt.current, a.context = Ur(e, s)), a.state = e.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (al(e, t, s, n), a.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (t = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), t !== a.state && Pi.enqueueReplaceState(a, a.state, null), wi(e, n, a, r), a.state = e.memoizedState), typeof a.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Xr(e, t) {
    try {
      var n = "", r = t;
      do
        n += ue(r), r = r.return;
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
  var Bp = typeof WeakMap == "function" ? WeakMap : Map;
  function Rc(e, t, n) {
    n = zn(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Di || (Di = !0, xl = r), ll(e, t);
    }, n;
  }
  function Ac(e, t, n) {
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
      ll(e, t), typeof r != "function" && (or === null ? or = /* @__PURE__ */ new Set([this]) : or.add(this));
      var u = t.stack;
      this.componentDidCatch(t.value, { componentStack: u !== null ? u : "" });
    }), n;
  }
  function Dc(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Bp();
      var a = /* @__PURE__ */ new Set();
      r.set(t, a);
    } else a = r.get(t), a === void 0 && (a = /* @__PURE__ */ new Set(), r.set(t, a));
    a.has(n) || (a.add(n), e = Xp.bind(null, e, t, n), t.then(e, e));
  }
  function Bc(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Oc(e, t, n, r, a) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = zn(-1, 1), t.tag = 2, sr(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = a, e);
  }
  var Op = w.ReactCurrentOwner, Ut = !1;
  function Dt(e, t, n, r) {
    t.child = e === null ? ic(t, null, n, r) : Kr(t, e.child, n, r);
  }
  function Fc(e, t, n, r, a) {
    n = n.render;
    var s = t.ref;
    return Yr(t, a), r = Xs(e, t, n, r, s, a), n = Js(), e !== null && !Ut ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, Hn(e, t, a)) : (rt && n && Rs(t), t.flags |= 1, Dt(e, t, r, a), t.child);
  }
  function qc(e, t, n, r, a) {
    if (e === null) {
      var s = n.type;
      return typeof s == "function" && !Ll(s) && s.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = s, zc(e, t, s, r, a)) : (e = Hi(n.type, null, r, t, t.mode, a), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, (e.lanes & a) === 0) {
      var u = s.memoizedProps;
      if (n = n.compare, n = n !== null ? n : _a, n(u, r) && e.ref === t.ref) return Hn(e, t, a);
    }
    return t.flags |= 1, e = pr(s, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function zc(e, t, n, r, a) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (_a(s, r) && e.ref === t.ref) if (Ut = !1, t.pendingProps = r = s, (e.lanes & a) !== 0) (e.flags & 131072) !== 0 && (Ut = !0);
      else return t.lanes = e.lanes, Hn(e, t, a);
    }
    return ol(e, t, n, r, a);
  }
  function Hc(e, t, n) {
    var r = t.pendingProps, a = r.children, s = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Xe(ea, en), en |= n;
    else {
      if ((n & 1073741824) === 0) return e = s !== null ? s.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Xe(ea, en), en |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = s !== null ? s.baseLanes : n, Xe(ea, en), en |= r;
    }
    else s !== null ? (r = s.baseLanes | n, t.memoizedState = null) : r = n, Xe(ea, en), en |= r;
    return Dt(e, t, a, n), t.child;
  }
  function Uc(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function ol(e, t, n, r, a) {
    var s = Ht(n) ? kr : Tt.current;
    return s = Ur(t, s), Yr(t, a), n = Xs(e, t, n, r, s, a), r = Js(), e !== null && !Ut ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, Hn(e, t, a)) : (rt && r && Rs(t), t.flags |= 1, Dt(e, t, n, a), t.child);
  }
  function Vc(e, t, n, r, a) {
    if (Ht(n)) {
      var s = !0;
      fi(t);
    } else s = !1;
    if (Yr(t, a), t.stateNode === null) ji(e, t), Tc(t, n, r), il(t, n, r, a), r = !0;
    else if (e === null) {
      var u = t.stateNode, k = t.memoizedProps;
      u.props = k;
      var C = u.context, U = n.contextType;
      typeof U == "object" && U !== null ? U = cn(U) : (U = Ht(n) ? kr : Tt.current, U = Ur(t, U));
      var ne = n.getDerivedStateFromProps, re = typeof ne == "function" || typeof u.getSnapshotBeforeUpdate == "function";
      re || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (k !== r || C !== U) && Ic(t, u, r, U), ir = !1;
      var X = t.memoizedState;
      u.state = X, wi(t, r, u, a), C = t.memoizedState, k !== r || X !== C || zt.current || ir ? (typeof ne == "function" && (al(t, n, ne, r), C = t.memoizedState), (k = ir || jc(t, n, k, r, X, C, U)) ? (re || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = C), u.props = r, u.state = C, u.context = U, r = k) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      u = t.stateNode, lc(e, t), k = t.memoizedProps, U = t.type === t.elementType ? k : _n(t.type, k), u.props = U, re = t.pendingProps, X = u.context, C = n.contextType, typeof C == "object" && C !== null ? C = cn(C) : (C = Ht(n) ? kr : Tt.current, C = Ur(t, C));
      var ye = n.getDerivedStateFromProps;
      (ne = typeof ye == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (k !== re || X !== C) && Ic(t, u, r, C), ir = !1, X = t.memoizedState, u.state = X, wi(t, r, u, a);
      var ke = t.memoizedState;
      k !== re || X !== ke || zt.current || ir ? (typeof ye == "function" && (al(t, n, ye, r), ke = t.memoizedState), (U = ir || jc(t, n, U, r, X, ke, C) || !1) ? (ne || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(r, ke, C), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(r, ke, C)), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || k === e.memoizedProps && X === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || k === e.memoizedProps && X === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = ke), u.props = r, u.state = ke, u.context = C, r = U) : (typeof u.componentDidUpdate != "function" || k === e.memoizedProps && X === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || k === e.memoizedProps && X === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return cl(e, t, n, r, s, a);
  }
  function cl(e, t, n, r, a, s) {
    Uc(e, t);
    var u = (t.flags & 128) !== 0;
    if (!r && !u) return a && Yo(t, n, !1), Hn(e, t, s);
    r = t.stateNode, Op.current = t;
    var k = u && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && u ? (t.child = Kr(t, e.child, null, s), t.child = Kr(t, null, k, s)) : Dt(e, t, k, s), t.memoizedState = r.state, a && Yo(t, n, !0), t.child;
  }
  function Wc(e) {
    var t = e.stateNode;
    t.pendingContext ? Ko(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ko(e, t.context, !1), Ws(e, t.containerInfo);
  }
  function Gc(e, t, n, r, a) {
    return Gr(), Os(a), t.flags |= 256, Dt(e, t, n, r), t.child;
  }
  var dl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function ul(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Kc(e, t, n) {
    var r = t.pendingProps, a = it.current, s = !1, u = (t.flags & 128) !== 0, k;
    if ((k = u) || (k = e !== null && e.memoizedState === null ? !1 : (a & 2) !== 0), k ? (s = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (a |= 1), Xe(it, a & 1), e === null)
      return Bs(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (u = r.children, e = r.fallback, s ? (r = t.mode, s = t.child, u = { mode: "hidden", children: u }, (r & 1) === 0 && s !== null ? (s.childLanes = 0, s.pendingProps = u) : s = Ui(u, r, 0, null), e = Pr(e, r, n, null), s.return = t, e.return = t, s.sibling = e, t.child = s, t.child.memoizedState = ul(n), t.memoizedState = dl, e) : pl(t, u));
    if (a = e.memoizedState, a !== null && (k = a.dehydrated, k !== null)) return Fp(e, t, u, r, k, a, n);
    if (s) {
      s = r.fallback, u = t.mode, a = e.child, k = a.sibling;
      var C = { mode: "hidden", children: r.children };
      return (u & 1) === 0 && t.child !== a ? (r = t.child, r.childLanes = 0, r.pendingProps = C, t.deletions = null) : (r = pr(a, C), r.subtreeFlags = a.subtreeFlags & 14680064), k !== null ? s = pr(k, s) : (s = Pr(s, u, n, null), s.flags |= 2), s.return = t, r.return = t, r.sibling = s, t.child = r, r = s, s = t.child, u = e.child.memoizedState, u = u === null ? ul(n) : { baseLanes: u.baseLanes | n, cachePool: null, transitions: u.transitions }, s.memoizedState = u, s.childLanes = e.childLanes & ~n, t.memoizedState = dl, r;
    }
    return s = e.child, e = s.sibling, r = pr(s, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function pl(e, t) {
    return t = Ui({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Ni(e, t, n, r) {
    return r !== null && Os(r), Kr(t, e.child, null, n), e = pl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Fp(e, t, n, r, a, s, u) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = sl(Error(l(422))), Ni(e, t, u, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (s = r.fallback, a = t.mode, r = Ui({ mode: "visible", children: r.children }, a, 0, null), s = Pr(s, a, u, null), s.flags |= 2, r.return = t, s.return = t, r.sibling = s, t.child = r, (t.mode & 1) !== 0 && Kr(t, e.child, null, u), t.child.memoizedState = ul(u), t.memoizedState = dl, s);
    if ((t.mode & 1) === 0) return Ni(e, t, u, null);
    if (a.data === "$!") {
      if (r = a.nextSibling && a.nextSibling.dataset, r) var k = r.dgst;
      return r = k, s = Error(l(419)), r = sl(s, r, void 0), Ni(e, t, u, r);
    }
    if (k = (u & e.childLanes) !== 0, Ut || k) {
      if (r = xt, r !== null) {
        switch (u & -u) {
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
        a = (a & (r.suspendedLanes | u)) !== 0 ? 0 : a, a !== 0 && a !== s.retryLane && (s.retryLane = a, qn(e, a), $n(r, e, a, -1));
      }
      return Ml(), r = sl(Error(l(421))), Ni(e, t, u, r);
    }
    return a.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Jp.bind(null, e), a._reactRetry = t, null) : (e = s.treeContext, Jt = tr(a.nextSibling), Xt = t, rt = !0, kn = null, e !== null && (ln[on++] = On, ln[on++] = Fn, ln[on++] = _r, On = e.id, Fn = e.overflow, _r = t), t = pl(t, r.children), t.flags |= 4096, t);
  }
  function Qc(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Hs(e.return, t, n);
  }
  function ml(e, t, n, r, a) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: a } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = r, s.tail = n, s.tailMode = a);
  }
  function Yc(e, t, n) {
    var r = t.pendingProps, a = r.revealOrder, s = r.tail;
    if (Dt(e, t, r.children, n), r = it.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Qc(e, n, t);
        else if (e.tag === 19) Qc(e, n, t);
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
      for (e = t.child, n = pr(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = pr(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function qp(e, t, n) {
    switch (t.tag) {
      case 3:
        Wc(t), Gr();
        break;
      case 5:
        dc(t);
        break;
      case 1:
        Ht(t.type) && fi(t);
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
          return r.dehydrated !== null ? (Xe(it, it.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Kc(e, t, n) : (Xe(it, it.current & 1), e = Hn(e, t, n), e !== null ? e.sibling : null);
        Xe(it, it.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Yc(e, t, n);
          t.flags |= 128;
        }
        if (a = t.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), Xe(it, it.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Hc(e, t, n);
    }
    return Hn(e, t, n);
  }
  var Zc, fl, Xc, Jc;
  Zc = function(e, t) {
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
  }, Xc = function(e, t, n, r) {
    var a = e.memoizedProps;
    if (a !== r) {
      e = t.stateNode, $r(jn.current);
      var s = null;
      switch (n) {
        case "input":
          a = Te(e, a), r = Te(e, r), s = [];
          break;
        case "select":
          a = Z({}, a, { value: void 0 }), r = Z({}, r, { value: void 0 }), s = [];
          break;
        case "textarea":
          a = Je(e, a), r = Je(e, r), s = [];
          break;
        default:
          typeof a.onClick != "function" && typeof r.onClick == "function" && (e.onclick = ui);
      }
      Ve(n, r);
      var u;
      n = null;
      for (U in a) if (!r.hasOwnProperty(U) && a.hasOwnProperty(U) && a[U] != null) if (U === "style") {
        var k = a[U];
        for (u in k) k.hasOwnProperty(u) && (n || (n = {}), n[u] = "");
      } else U !== "dangerouslySetInnerHTML" && U !== "children" && U !== "suppressContentEditableWarning" && U !== "suppressHydrationWarning" && U !== "autoFocus" && (m.hasOwnProperty(U) ? s || (s = []) : (s = s || []).push(U, null));
      for (U in r) {
        var C = r[U];
        if (k = a != null ? a[U] : void 0, r.hasOwnProperty(U) && C !== k && (C != null || k != null)) if (U === "style") if (k) {
          for (u in k) !k.hasOwnProperty(u) || C && C.hasOwnProperty(u) || (n || (n = {}), n[u] = "");
          for (u in C) C.hasOwnProperty(u) && k[u] !== C[u] && (n || (n = {}), n[u] = C[u]);
        } else n || (s || (s = []), s.push(
          U,
          n
        )), n = C;
        else U === "dangerouslySetInnerHTML" ? (C = C ? C.__html : void 0, k = k ? k.__html : void 0, C != null && k !== C && (s = s || []).push(U, C)) : U === "children" ? typeof C != "string" && typeof C != "number" || (s = s || []).push(U, "" + C) : U !== "suppressContentEditableWarning" && U !== "suppressHydrationWarning" && (m.hasOwnProperty(U) ? (C != null && U === "onScroll" && et("scroll", e), s || k === C || (s = [])) : (s = s || []).push(U, C));
      }
      n && (s = s || []).push("style", n);
      var U = s;
      (t.updateQueue = U) && (t.flags |= 4);
    }
  }, Jc = function(e, t, n, r) {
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
  function Rt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var a = e.child; a !== null; ) n |= a.lanes | a.childLanes, r |= a.subtreeFlags & 14680064, r |= a.flags & 14680064, a.return = e, a = a.sibling;
    else for (a = e.child; a !== null; ) n |= a.lanes | a.childLanes, r |= a.subtreeFlags, r |= a.flags, a.return = e, a = a.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function zp(e, t, n) {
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
        return Rt(t), null;
      case 1:
        return Ht(t.type) && mi(), Rt(t), null;
      case 3:
        return r = t.stateNode, Zr(), tt(zt), tt(Tt), Qs(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (yi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, kn !== null && (Sl(kn), kn = null))), fl(e, t), Rt(t), null;
      case 5:
        Gs(t);
        var a = $r(Na.current);
        if (n = t.type, e !== null && t.stateNode != null) Xc(e, t, n, r, a), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(l(166));
            return Rt(t), null;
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
                for (a = 0; a < wa.length; a++) et(wa[a], r);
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
                mt(r, s), et("invalid", r);
            }
            Ve(n, s), a = null;
            for (var u in s) if (s.hasOwnProperty(u)) {
              var k = s[u];
              u === "children" ? typeof k == "string" ? r.textContent !== k && (s.suppressHydrationWarning !== !0 && di(r.textContent, k, e), a = ["children", k]) : typeof k == "number" && r.textContent !== "" + k && (s.suppressHydrationWarning !== !0 && di(
                r.textContent,
                k,
                e
              ), a = ["children", "" + k]) : m.hasOwnProperty(u) && k != null && u === "onScroll" && et("scroll", r);
            }
            switch (n) {
              case "input":
                Ee(r), gt(r, s, !0);
                break;
              case "textarea":
                Ee(r), lt(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof s.onClick == "function" && (r.onclick = ui);
            }
            r = a, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            u = a.nodeType === 9 ? a : a.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Ue(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = u.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = u.createElement(n, { is: r.is }) : (e = u.createElement(n), n === "select" && (u = e, r.multiple ? u.multiple = !0 : r.size && (u.size = r.size))) : e = u.createElementNS(e, n), e[Nn] = t, e[Ca] = r, Zc(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (u = Qt(n, r), n) {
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
                  for (a = 0; a < wa.length; a++) et(wa[a], e);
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
                  e._wrapperState = { wasMultiple: !!r.multiple }, a = Z({}, r, { value: void 0 }), et("invalid", e);
                  break;
                case "textarea":
                  mt(e, r), a = Je(e, r), et("invalid", e);
                  break;
                default:
                  a = r;
              }
              Ve(n, a), k = a;
              for (s in k) if (k.hasOwnProperty(s)) {
                var C = k[s];
                s === "style" ? Wn(e, C) : s === "dangerouslySetInnerHTML" ? (C = C ? C.__html : void 0, C != null && Ct(e, C)) : s === "children" ? typeof C == "string" ? (n !== "textarea" || C !== "") && Et(e, C) : typeof C == "number" && Et(e, "" + C) : s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && s !== "autoFocus" && (m.hasOwnProperty(s) ? C != null && s === "onScroll" && et("scroll", e) : C != null && I(e, s, C, u));
              }
              switch (n) {
                case "input":
                  Ee(e), gt(e, r, !1);
                  break;
                case "textarea":
                  Ee(e), lt(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + N(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, s = r.value, s != null ? He(e, !!r.multiple, s, !1) : r.defaultValue != null && He(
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
        return Rt(t), null;
      case 6:
        if (e && t.stateNode != null) Jc(e, t, e.memoizedProps, r);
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
        return Rt(t), null;
      case 13:
        if (tt(it), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (rt && Jt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) nc(), Gr(), t.flags |= 98560, s = !1;
          else if (s = yi(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(l(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(l(317));
              s[Nn] = t;
            } else Gr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Rt(t), s = !1;
          } else kn !== null && (Sl(kn), kn = null), s = !0;
          if (!s) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (it.current & 1) !== 0 ? kt === 0 && (kt = 3) : Ml())), t.updateQueue !== null && (t.flags |= 4), Rt(t), null);
      case 4:
        return Zr(), fl(e, t), e === null && $a(t.stateNode.containerInfo), Rt(t), null;
      case 10:
        return zs(t.type._context), Rt(t), null;
      case 17:
        return Ht(t.type) && mi(), Rt(t), null;
      case 19:
        if (tt(it), s = t.memoizedState, s === null) return Rt(t), null;
        if (r = (t.flags & 128) !== 0, u = s.rendering, u === null) if (r) Aa(s, !1);
        else {
          if (kt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (u = $i(e), u !== null) {
              for (t.flags |= 128, Aa(s, !1), r = u.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) s = n, e = r, s.flags &= 14680066, u = s.alternate, u === null ? (s.childLanes = 0, s.lanes = e, s.child = null, s.subtreeFlags = 0, s.memoizedProps = null, s.memoizedState = null, s.updateQueue = null, s.dependencies = null, s.stateNode = null) : (s.childLanes = u.childLanes, s.lanes = u.lanes, s.child = u.child, s.subtreeFlags = 0, s.deletions = null, s.memoizedProps = u.memoizedProps, s.memoizedState = u.memoizedState, s.updateQueue = u.updateQueue, s.type = u.type, e = u.dependencies, s.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Xe(it, it.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          s.tail !== null && Ye() > ta && (t.flags |= 128, r = !0, Aa(s, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = $i(u), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Aa(s, !0), s.tail === null && s.tailMode === "hidden" && !u.alternate && !rt) return Rt(t), null;
          } else 2 * Ye() - s.renderingStartTime > ta && n !== 1073741824 && (t.flags |= 128, r = !0, Aa(s, !1), t.lanes = 4194304);
          s.isBackwards ? (u.sibling = t.child, t.child = u) : (n = s.last, n !== null ? n.sibling = u : t.child = u, s.last = u);
        }
        return s.tail !== null ? (t = s.tail, s.rendering = t, s.tail = t.sibling, s.renderingStartTime = Ye(), t.sibling = null, n = it.current, Xe(it, r ? n & 1 | 2 : n & 1), t) : (Rt(t), null);
      case 22:
      case 23:
        return El(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (en & 1073741824) !== 0 && (Rt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Rt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(l(156, t.tag));
  }
  function Hp(e, t) {
    switch (As(t), t.tag) {
      case 1:
        return Ht(t.type) && mi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Zr(), tt(zt), tt(Tt), Qs(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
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
  var Ti = !1, At = !1, Up = typeof WeakSet == "function" ? WeakSet : Set, be = null;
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
  var ed = !1;
  function Vp(e, t) {
    if (Es = Ja, e = jo(), bs(e)) {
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
          var u = 0, k = -1, C = -1, U = 0, ne = 0, re = e, X = null;
          t: for (; ; ) {
            for (var ye; re !== n || a !== 0 && re.nodeType !== 3 || (k = u + a), re !== s || r !== 0 && re.nodeType !== 3 || (C = u + r), re.nodeType === 3 && (u += re.nodeValue.length), (ye = re.firstChild) !== null; )
              X = re, re = ye;
            for (; ; ) {
              if (re === e) break t;
              if (X === n && ++U === a && (k = u), X === s && ++ne === r && (C = u), (ye = re.nextSibling) !== null) break;
              re = X, X = re.parentNode;
            }
            re = ye;
          }
          n = k === -1 || C === -1 ? null : { start: k, end: C };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Ms = { focusedElem: e, selectionRange: n }, Ja = !1, be = t; be !== null; ) if (t = be, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, be = e;
    else for (; be !== null; ) {
      t = be;
      try {
        var ke = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (ke !== null) {
              var xe = ke.memoizedProps, ft = ke.memoizedState, B = t.stateNode, j = B.getSnapshotBeforeUpdate(t.elementType === t.type ? xe : _n(t.type, xe), ft);
              B.__reactInternalSnapshotBeforeUpdate = j;
            }
            break;
          case 3:
            var F = t.stateNode.containerInfo;
            F.nodeType === 1 ? F.textContent = "" : F.nodeType === 9 && F.documentElement && F.removeChild(F.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(l(163));
        }
      } catch (ie) {
        ct(t, t.return, ie);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, be = e;
        break;
      }
      be = t.return;
    }
    return ke = ed, ed = !1, ke;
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
  function Ii(e, t) {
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
  function td(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, td(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Nn], delete t[Ca], delete t[js], delete t[Ep], delete t[Mp])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function nd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function rd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || nd(e.return)) return null;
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
  var Lt = null, xn = !1;
  function lr(e, t, n) {
    for (n = n.child; n !== null; ) ad(e, t, n), n = n.sibling;
  }
  function ad(e, t, n) {
    if (Pn && typeof Pn.onCommitFiberUnmount == "function") try {
      Pn.onCommitFiberUnmount(Ga, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        At || Jr(n, t);
      case 6:
        var r = Lt, a = xn;
        Lt = null, lr(e, t, n), Lt = r, xn = a, Lt !== null && (xn ? (e = Lt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Lt.removeChild(n.stateNode));
        break;
      case 18:
        Lt !== null && (xn ? (e = Lt, n = n.stateNode, e.nodeType === 8 ? Ns(e.parentNode, n) : e.nodeType === 1 && Ns(e, n), va(e)) : Ns(Lt, n.stateNode));
        break;
      case 4:
        r = Lt, a = xn, Lt = n.stateNode.containerInfo, xn = !0, lr(e, t, n), Lt = r, xn = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!At && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          a = r = r.next;
          do {
            var s = a, u = s.destroy;
            s = s.tag, u !== void 0 && ((s & 2) !== 0 || (s & 4) !== 0) && vl(n, t, u), a = a.next;
          } while (a !== r);
        }
        lr(e, t, n);
        break;
      case 1:
        if (!At && (Jr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (k) {
          ct(n, t, k);
        }
        lr(e, t, n);
        break;
      case 21:
        lr(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (At = (r = At) || n.memoizedState !== null, lr(e, t, n), At = r) : lr(e, t, n);
        break;
      default:
        lr(e, t, n);
    }
  }
  function id(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Up()), t.forEach(function(r) {
        var a = em.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(a, a));
      });
    }
  }
  function wn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var a = n[r];
      try {
        var s = e, u = t, k = u;
        e: for (; k !== null; ) {
          switch (k.tag) {
            case 5:
              Lt = k.stateNode, xn = !1;
              break e;
            case 3:
              Lt = k.stateNode.containerInfo, xn = !0;
              break e;
            case 4:
              Lt = k.stateNode.containerInfo, xn = !0;
              break e;
          }
          k = k.return;
        }
        if (Lt === null) throw Error(l(160));
        ad(s, u, a), Lt = null, xn = !1;
        var C = a.alternate;
        C !== null && (C.return = null), a.return = null;
      } catch (U) {
        ct(a, t, U);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) sd(t, e), t = t.sibling;
  }
  function sd(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (wn(t, e), In(e), r & 4) {
          try {
            Da(3, e, e.return), Ii(3, e);
          } catch (xe) {
            ct(e, e.return, xe);
          }
          try {
            Da(5, e, e.return);
          } catch (xe) {
            ct(e, e.return, xe);
          }
        }
        break;
      case 1:
        wn(t, e), In(e), r & 512 && n !== null && Jr(n, n.return);
        break;
      case 5:
        if (wn(t, e), In(e), r & 512 && n !== null && Jr(n, n.return), e.flags & 32) {
          var a = e.stateNode;
          try {
            Et(a, "");
          } catch (xe) {
            ct(e, e.return, xe);
          }
        }
        if (r & 4 && (a = e.stateNode, a != null)) {
          var s = e.memoizedProps, u = n !== null ? n.memoizedProps : s, k = e.type, C = e.updateQueue;
          if (e.updateQueue = null, C !== null) try {
            k === "input" && s.type === "radio" && s.name != null && De(a, s), Qt(k, u);
            var U = Qt(k, s);
            for (u = 0; u < C.length; u += 2) {
              var ne = C[u], re = C[u + 1];
              ne === "style" ? Wn(a, re) : ne === "dangerouslySetInnerHTML" ? Ct(a, re) : ne === "children" ? Et(a, re) : I(a, ne, re, U);
            }
            switch (k) {
              case "input":
                pt(a, s);
                break;
              case "textarea":
                Oe(a, s);
                break;
              case "select":
                var X = a._wrapperState.wasMultiple;
                a._wrapperState.wasMultiple = !!s.multiple;
                var ye = s.value;
                ye != null ? He(a, !!s.multiple, ye, !1) : X !== !!s.multiple && (s.defaultValue != null ? He(
                  a,
                  !!s.multiple,
                  s.defaultValue,
                  !0
                ) : He(a, !!s.multiple, s.multiple ? [] : "", !1));
            }
            a[Ca] = s;
          } catch (xe) {
            ct(e, e.return, xe);
          }
        }
        break;
      case 6:
        if (wn(t, e), In(e), r & 4) {
          if (e.stateNode === null) throw Error(l(162));
          a = e.stateNode, s = e.memoizedProps;
          try {
            a.nodeValue = s;
          } catch (xe) {
            ct(e, e.return, xe);
          }
        }
        break;
      case 3:
        if (wn(t, e), In(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          va(t.containerInfo);
        } catch (xe) {
          ct(e, e.return, xe);
        }
        break;
      case 4:
        wn(t, e), In(e);
        break;
      case 13:
        wn(t, e), In(e), a = e.child, a.flags & 8192 && (s = a.memoizedState !== null, a.stateNode.isHidden = s, !s || a.alternate !== null && a.alternate.memoizedState !== null || (_l = Ye())), r & 4 && id(e);
        break;
      case 22:
        if (ne = n !== null && n.memoizedState !== null, e.mode & 1 ? (At = (U = At) || ne, wn(t, e), At = U) : wn(t, e), In(e), r & 8192) {
          if (U = e.memoizedState !== null, (e.stateNode.isHidden = U) && !ne && (e.mode & 1) !== 0) for (be = e, ne = e.child; ne !== null; ) {
            for (re = be = ne; be !== null; ) {
              switch (X = be, ye = X.child, X.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Da(4, X, X.return);
                  break;
                case 1:
                  Jr(X, X.return);
                  var ke = X.stateNode;
                  if (typeof ke.componentWillUnmount == "function") {
                    r = X, n = X.return;
                    try {
                      t = r, ke.props = t.memoizedProps, ke.state = t.memoizedState, ke.componentWillUnmount();
                    } catch (xe) {
                      ct(r, n, xe);
                    }
                  }
                  break;
                case 5:
                  Jr(X, X.return);
                  break;
                case 22:
                  if (X.memoizedState !== null) {
                    cd(re);
                    continue;
                  }
              }
              ye !== null ? (ye.return = X, be = ye) : cd(re);
            }
            ne = ne.sibling;
          }
          e: for (ne = null, re = e; ; ) {
            if (re.tag === 5) {
              if (ne === null) {
                ne = re;
                try {
                  a = re.stateNode, U ? (s = a.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none") : (k = re.stateNode, C = re.memoizedProps.style, u = C != null && C.hasOwnProperty("display") ? C.display : null, k.style.display = Sn("display", u));
                } catch (xe) {
                  ct(e, e.return, xe);
                }
              }
            } else if (re.tag === 6) {
              if (ne === null) try {
                re.stateNode.nodeValue = U ? "" : re.memoizedProps;
              } catch (xe) {
                ct(e, e.return, xe);
              }
            } else if ((re.tag !== 22 && re.tag !== 23 || re.memoizedState === null || re === e) && re.child !== null) {
              re.child.return = re, re = re.child;
              continue;
            }
            if (re === e) break e;
            for (; re.sibling === null; ) {
              if (re.return === null || re.return === e) break e;
              ne === re && (ne = null), re = re.return;
            }
            ne === re && (ne = null), re.sibling.return = re.return, re = re.sibling;
          }
        }
        break;
      case 19:
        wn(t, e), In(e), r & 4 && id(e);
        break;
      case 21:
        break;
      default:
        wn(
          t,
          e
        ), In(e);
    }
  }
  function In(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (nd(n)) {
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
            var s = rd(e);
            yl(e, s, a);
            break;
          case 3:
          case 4:
            var u = r.stateNode.containerInfo, k = rd(e);
            gl(e, k, u);
            break;
          default:
            throw Error(l(161));
        }
      } catch (C) {
        ct(e, e.return, C);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Wp(e, t, n) {
    be = e, ld(e);
  }
  function ld(e, t, n) {
    for (var r = (e.mode & 1) !== 0; be !== null; ) {
      var a = be, s = a.child;
      if (a.tag === 22 && r) {
        var u = a.memoizedState !== null || Ti;
        if (!u) {
          var k = a.alternate, C = k !== null && k.memoizedState !== null || At;
          k = Ti;
          var U = At;
          if (Ti = u, (At = C) && !U) for (be = a; be !== null; ) u = be, C = u.child, u.tag === 22 && u.memoizedState !== null ? dd(a) : C !== null ? (C.return = u, be = C) : dd(a);
          for (; s !== null; ) be = s, ld(s), s = s.sibling;
          be = a, Ti = k, At = U;
        }
        od(e);
      } else (a.subtreeFlags & 8772) !== 0 && s !== null ? (s.return = a, be = s) : od(e);
    }
  }
  function od(e) {
    for (; be !== null; ) {
      var t = be;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              At || Ii(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !At) if (n === null) r.componentDidMount();
              else {
                var a = t.elementType === t.type ? n.memoizedProps : _n(t.type, n.memoizedProps);
                r.componentDidUpdate(a, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var s = t.updateQueue;
              s !== null && cc(t, s, r);
              break;
            case 3:
              var u = t.updateQueue;
              if (u !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                cc(t, u, n);
              }
              break;
            case 5:
              var k = t.stateNode;
              if (n === null && t.flags & 4) {
                n = k;
                var C = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    C.autoFocus && n.focus();
                    break;
                  case "img":
                    C.src && (n.src = C.src);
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
                var U = t.alternate;
                if (U !== null) {
                  var ne = U.memoizedState;
                  if (ne !== null) {
                    var re = ne.dehydrated;
                    re !== null && va(re);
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
        } catch (X) {
          ct(t, t.return, X);
        }
      }
      if (t === e) {
        be = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, be = n;
        break;
      }
      be = t.return;
    }
  }
  function cd(e) {
    for (; be !== null; ) {
      var t = be;
      if (t === e) {
        be = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, be = n;
        break;
      }
      be = t.return;
    }
  }
  function dd(e) {
    for (; be !== null; ) {
      var t = be;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Ii(4, t);
            } catch (C) {
              ct(t, n, C);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var a = t.return;
              try {
                r.componentDidMount();
              } catch (C) {
                ct(t, a, C);
              }
            }
            var s = t.return;
            try {
              hl(t);
            } catch (C) {
              ct(t, s, C);
            }
            break;
          case 5:
            var u = t.return;
            try {
              hl(t);
            } catch (C) {
              ct(t, u, C);
            }
        }
      } catch (C) {
        ct(t, t.return, C);
      }
      if (t === e) {
        be = null;
        break;
      }
      var k = t.sibling;
      if (k !== null) {
        k.return = t.return, be = k;
        break;
      }
      be = t.return;
    }
  }
  var Gp = Math.ceil, Ri = w.ReactCurrentDispatcher, bl = w.ReactCurrentOwner, un = w.ReactCurrentBatchConfig, Be = 0, xt = null, vt = null, Pt = 0, en = 0, ea = nr(0), kt = 0, Ba = null, Cr = 0, Ai = 0, kl = 0, Oa = null, Vt = null, _l = 0, ta = 1 / 0, Un = null, Di = !1, xl = null, or = null, Bi = !1, cr = null, Oi = 0, Fa = 0, wl = null, Fi = -1, qi = 0;
  function Bt() {
    return (Be & 6) !== 0 ? Ye() : Fi !== -1 ? Fi : Fi = Ye();
  }
  function dr(e) {
    return (e.mode & 1) === 0 ? 1 : (Be & 2) !== 0 && Pt !== 0 ? Pt & -Pt : Pp.transition !== null ? (qi === 0 && (qi = no()), qi) : (e = We, e !== 0 || (e = window.event, e = e === void 0 ? 16 : po(e.type)), e);
  }
  function $n(e, t, n, r) {
    if (50 < Fa) throw Fa = 0, wl = null, Error(l(185));
    da(e, n, r), ((Be & 2) === 0 || e !== xt) && (e === xt && ((Be & 2) === 0 && (Ai |= n), kt === 4 && ur(e, Pt)), Wt(e, r), n === 1 && Be === 0 && (t.mode & 1) === 0 && (ta = Ye() + 500, vi && ar()));
  }
  function Wt(e, t) {
    var n = e.callbackNode;
    Pu(e, t);
    var r = Ya(e, e === xt ? Pt : 0);
    if (r === 0) n !== null && yr(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && yr(n), t === 1) e.tag === 0 ? Lp(pd.bind(null, e)) : Zo(pd.bind(null, e)), Sp(function() {
        (Be & 6) === 0 && ar();
      }), n = null;
      else {
        switch (ro(r)) {
          case 1:
            n = Ir;
            break;
          case 4:
            n = eo;
            break;
          case 16:
            n = Wa;
            break;
          case 536870912:
            n = to;
            break;
          default:
            n = Wa;
        }
        n = kd(n, ud.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function ud(e, t) {
    if (Fi = -1, qi = 0, (Be & 6) !== 0) throw Error(l(327));
    var n = e.callbackNode;
    if (na() && e.callbackNode !== n) return null;
    var r = Ya(e, e === xt ? Pt : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = zi(e, r);
    else {
      t = r;
      var a = Be;
      Be |= 2;
      var s = fd();
      (xt !== e || Pt !== t) && (Un = null, ta = Ye() + 500, Mr(e, t));
      do
        try {
          Yp();
          break;
        } catch (k) {
          md(e, k);
        }
      while (!0);
      qs(), Ri.current = s, Be = a, vt !== null ? t = 0 : (xt = null, Pt = 0, t = kt);
    }
    if (t !== 0) {
      if (t === 2 && (a = rs(e), a !== 0 && (r = a, t = $l(e, a))), t === 1) throw n = Ba, Mr(e, 0), ur(e, r), Wt(e, Ye()), n;
      if (t === 6) ur(e, r);
      else {
        if (a = e.current.alternate, (r & 30) === 0 && !Kp(a) && (t = zi(e, r), t === 2 && (s = rs(e), s !== 0 && (r = s, t = $l(e, s))), t === 1)) throw n = Ba, Mr(e, 0), ur(e, r), Wt(e, Ye()), n;
        switch (e.finishedWork = a, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(l(345));
          case 2:
            Lr(e, Vt, Un);
            break;
          case 3:
            if (ur(e, r), (r & 130023424) === r && (t = _l + 500 - Ye(), 10 < t)) {
              if (Ya(e, 0) !== 0) break;
              if (a = e.suspendedLanes, (a & r) !== r) {
                Bt(), e.pingedLanes |= e.suspendedLanes & a;
                break;
              }
              e.timeoutHandle = Ps(Lr.bind(null, e, Vt, Un), t);
              break;
            }
            Lr(e, Vt, Un);
            break;
          case 4:
            if (ur(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, a = -1; 0 < r; ) {
              var u = 31 - yn(r);
              s = 1 << u, u = t[u], u > a && (a = u), r &= ~s;
            }
            if (r = a, r = Ye() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Gp(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Ps(Lr.bind(null, e, Vt, Un), r);
              break;
            }
            Lr(e, Vt, Un);
            break;
          case 5:
            Lr(e, Vt, Un);
            break;
          default:
            throw Error(l(329));
        }
      }
    }
    return Wt(e, Ye()), e.callbackNode === n ? ud.bind(null, e) : null;
  }
  function $l(e, t) {
    var n = Oa;
    return e.current.memoizedState.isDehydrated && (Mr(e, t).flags |= 256), e = zi(e, t), e !== 2 && (t = Vt, Vt = n, t !== null && Sl(t)), e;
  }
  function Sl(e) {
    Vt === null ? Vt = e : Vt.push.apply(Vt, e);
  }
  function Kp(e) {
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
  function ur(e, t) {
    for (t &= ~kl, t &= ~Ai, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - yn(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function pd(e) {
    if ((Be & 6) !== 0) throw Error(l(327));
    na();
    var t = Ya(e, 0);
    if ((t & 1) === 0) return Wt(e, Ye()), null;
    var n = zi(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = rs(e);
      r !== 0 && (t = r, n = $l(e, r));
    }
    if (n === 1) throw n = Ba, Mr(e, 0), ur(e, t), Wt(e, Ye()), n;
    if (n === 6) throw Error(l(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Lr(e, Vt, Un), Wt(e, Ye()), null;
  }
  function Cl(e, t) {
    var n = Be;
    Be |= 1;
    try {
      return e(t);
    } finally {
      Be = n, Be === 0 && (ta = Ye() + 500, vi && ar());
    }
  }
  function Er(e) {
    cr !== null && cr.tag === 0 && (Be & 6) === 0 && na();
    var t = Be;
    Be |= 1;
    var n = un.transition, r = We;
    try {
      if (un.transition = null, We = 1, e) return e();
    } finally {
      We = r, un.transition = n, Be = t, (Be & 6) === 0 && ar();
    }
  }
  function El() {
    en = ea.current, tt(ea);
  }
  function Mr(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, $p(n)), vt !== null) for (n = vt.return; n !== null; ) {
      var r = n;
      switch (As(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && mi();
          break;
        case 3:
          Zr(), tt(zt), tt(Tt), Qs();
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
    if (xt = e, vt = e = pr(e.current, null), Pt = en = t, kt = 0, Ba = null, kl = Ai = Cr = 0, Vt = Oa = null, wr !== null) {
      for (t = 0; t < wr.length; t++) if (n = wr[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var a = r.next, s = n.pending;
        if (s !== null) {
          var u = s.next;
          s.next = a, r.next = u;
        }
        n.pending = r;
      }
      wr = null;
    }
    return e;
  }
  function md(e, t) {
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
          var s = e, u = n.return, k = n, C = t;
          if (t = Pt, k.flags |= 32768, C !== null && typeof C == "object" && typeof C.then == "function") {
            var U = C, ne = k, re = ne.tag;
            if ((ne.mode & 1) === 0 && (re === 0 || re === 11 || re === 15)) {
              var X = ne.alternate;
              X ? (ne.updateQueue = X.updateQueue, ne.memoizedState = X.memoizedState, ne.lanes = X.lanes) : (ne.updateQueue = null, ne.memoizedState = null);
            }
            var ye = Bc(u);
            if (ye !== null) {
              ye.flags &= -257, Oc(ye, u, k, s, t), ye.mode & 1 && Dc(s, U, t), t = ye, C = U;
              var ke = t.updateQueue;
              if (ke === null) {
                var xe = /* @__PURE__ */ new Set();
                xe.add(C), t.updateQueue = xe;
              } else ke.add(C);
              break e;
            } else {
              if ((t & 1) === 0) {
                Dc(s, U, t), Ml();
                break e;
              }
              C = Error(l(426));
            }
          } else if (rt && k.mode & 1) {
            var ft = Bc(u);
            if (ft !== null) {
              (ft.flags & 65536) === 0 && (ft.flags |= 256), Oc(ft, u, k, s, t), Os(Xr(C, k));
              break e;
            }
          }
          s = C = Xr(C, k), kt !== 4 && (kt = 2), Oa === null ? Oa = [s] : Oa.push(s), s = u;
          do {
            switch (s.tag) {
              case 3:
                s.flags |= 65536, t &= -t, s.lanes |= t;
                var B = Rc(s, C, t);
                oc(s, B);
                break e;
              case 1:
                k = C;
                var j = s.type, F = s.stateNode;
                if ((s.flags & 128) === 0 && (typeof j.getDerivedStateFromError == "function" || F !== null && typeof F.componentDidCatch == "function" && (or === null || !or.has(F)))) {
                  s.flags |= 65536, t &= -t, s.lanes |= t;
                  var ie = Ac(s, k, t);
                  oc(s, ie);
                  break e;
                }
            }
            s = s.return;
          } while (s !== null);
        }
        hd(n);
      } catch (we) {
        t = we, vt === n && n !== null && (vt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function fd() {
    var e = Ri.current;
    return Ri.current = Li, e === null ? Li : e;
  }
  function Ml() {
    (kt === 0 || kt === 3 || kt === 2) && (kt = 4), xt === null || (Cr & 268435455) === 0 && (Ai & 268435455) === 0 || ur(xt, Pt);
  }
  function zi(e, t) {
    var n = Be;
    Be |= 2;
    var r = fd();
    (xt !== e || Pt !== t) && (Un = null, Mr(e, t));
    do
      try {
        Qp();
        break;
      } catch (a) {
        md(e, a);
      }
    while (!0);
    if (qs(), Be = n, Ri.current = r, vt !== null) throw Error(l(261));
    return xt = null, Pt = 0, kt;
  }
  function Qp() {
    for (; vt !== null; ) vd(vt);
  }
  function Yp() {
    for (; vt !== null && !la(); ) vd(vt);
  }
  function vd(e) {
    var t = bd(e.alternate, e, en);
    e.memoizedProps = e.pendingProps, t === null ? hd(e) : vt = t, bl.current = null;
  }
  function hd(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = zp(n, t, en), n !== null) {
          vt = n;
          return;
        }
      } else {
        if (n = Hp(n, t), n !== null) {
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
    var r = We, a = un.transition;
    try {
      un.transition = null, We = 1, Zp(e, t, n, r);
    } finally {
      un.transition = a, We = r;
    }
    return null;
  }
  function Zp(e, t, n, r) {
    do
      na();
    while (cr !== null);
    if ((Be & 6) !== 0) throw Error(l(327));
    n = e.finishedWork;
    var a = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(l(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var s = n.lanes | n.childLanes;
    if (Nu(e, s), e === xt && (vt = xt = null, Pt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Bi || (Bi = !0, kd(Wa, function() {
      return na(), null;
    })), s = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || s) {
      s = un.transition, un.transition = null;
      var u = We;
      We = 1;
      var k = Be;
      Be |= 4, bl.current = null, Vp(e, n), sd(n, e), gp(Ms), Ja = !!Es, Ms = Es = null, e.current = n, Wp(n), qt(), Be = k, We = u, un.transition = s;
    } else e.current = n;
    if (Bi && (Bi = !1, cr = e, Oi = a), s = e.pendingLanes, s === 0 && (or = null), Su(n.stateNode), Wt(e, Ye()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) a = t[n], r(a.value, { componentStack: a.stack, digest: a.digest });
    if (Di) throw Di = !1, e = xl, xl = null, e;
    return (Oi & 1) !== 0 && e.tag !== 0 && na(), s = e.pendingLanes, (s & 1) !== 0 ? e === wl ? Fa++ : (Fa = 0, wl = e) : Fa = 0, ar(), null;
  }
  function na() {
    if (cr !== null) {
      var e = ro(Oi), t = un.transition, n = We;
      try {
        if (un.transition = null, We = 16 > e ? 16 : e, cr === null) var r = !1;
        else {
          if (e = cr, cr = null, Oi = 0, (Be & 6) !== 0) throw Error(l(331));
          var a = Be;
          for (Be |= 4, be = e.current; be !== null; ) {
            var s = be, u = s.child;
            if ((be.flags & 16) !== 0) {
              var k = s.deletions;
              if (k !== null) {
                for (var C = 0; C < k.length; C++) {
                  var U = k[C];
                  for (be = U; be !== null; ) {
                    var ne = be;
                    switch (ne.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Da(8, ne, s);
                    }
                    var re = ne.child;
                    if (re !== null) re.return = ne, be = re;
                    else for (; be !== null; ) {
                      ne = be;
                      var X = ne.sibling, ye = ne.return;
                      if (td(ne), ne === U) {
                        be = null;
                        break;
                      }
                      if (X !== null) {
                        X.return = ye, be = X;
                        break;
                      }
                      be = ye;
                    }
                  }
                }
                var ke = s.alternate;
                if (ke !== null) {
                  var xe = ke.child;
                  if (xe !== null) {
                    ke.child = null;
                    do {
                      var ft = xe.sibling;
                      xe.sibling = null, xe = ft;
                    } while (xe !== null);
                  }
                }
                be = s;
              }
            }
            if ((s.subtreeFlags & 2064) !== 0 && u !== null) u.return = s, be = u;
            else e: for (; be !== null; ) {
              if (s = be, (s.flags & 2048) !== 0) switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  Da(9, s, s.return);
              }
              var B = s.sibling;
              if (B !== null) {
                B.return = s.return, be = B;
                break e;
              }
              be = s.return;
            }
          }
          var j = e.current;
          for (be = j; be !== null; ) {
            u = be;
            var F = u.child;
            if ((u.subtreeFlags & 2064) !== 0 && F !== null) F.return = u, be = F;
            else e: for (u = j; be !== null; ) {
              if (k = be, (k.flags & 2048) !== 0) try {
                switch (k.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Ii(9, k);
                }
              } catch (we) {
                ct(k, k.return, we);
              }
              if (k === u) {
                be = null;
                break e;
              }
              var ie = k.sibling;
              if (ie !== null) {
                ie.return = k.return, be = ie;
                break e;
              }
              be = k.return;
            }
          }
          if (Be = a, ar(), Pn && typeof Pn.onPostCommitFiberRoot == "function") try {
            Pn.onPostCommitFiberRoot(Ga, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        We = n, un.transition = t;
      }
    }
    return !1;
  }
  function gd(e, t, n) {
    t = Xr(n, t), t = Rc(e, t, 1), e = sr(e, t, 1), t = Bt(), e !== null && (da(e, 1, t), Wt(e, t));
  }
  function ct(e, t, n) {
    if (e.tag === 3) gd(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        gd(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (or === null || !or.has(r))) {
          e = Xr(n, e), e = Ac(t, e, 1), t = sr(t, e, 1), e = Bt(), t !== null && (da(t, 1, e), Wt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Xp(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Bt(), e.pingedLanes |= e.suspendedLanes & n, xt === e && (Pt & n) === n && (kt === 4 || kt === 3 && (Pt & 130023424) === Pt && 500 > Ye() - _l ? Mr(e, 0) : kl |= n), Wt(e, t);
  }
  function yd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Qa, Qa <<= 1, (Qa & 130023424) === 0 && (Qa = 4194304)));
    var n = Bt();
    e = qn(e, t), e !== null && (da(e, t, n), Wt(e, n));
  }
  function Jp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), yd(e, n);
  }
  function em(e, t) {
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
    r !== null && r.delete(t), yd(e, n);
  }
  var bd;
  bd = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || zt.current) Ut = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Ut = !1, qp(e, t, n);
      Ut = (e.flags & 131072) !== 0;
    }
    else Ut = !1, rt && (t.flags & 1048576) !== 0 && Xo(t, gi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        ji(e, t), e = t.pendingProps;
        var a = Ur(t, Tt.current);
        Yr(t, n), a = Xs(null, t, r, e, a, n);
        var s = Js();
        return t.flags |= 1, typeof a == "object" && a !== null && typeof a.render == "function" && a.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ht(r) ? (s = !0, fi(t)) : s = !1, t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, Vs(t), a.updater = Pi, t.stateNode = a, a._reactInternals = t, il(t, r, e, n), t = cl(null, t, r, !0, s, n)) : (t.tag = 0, rt && s && Rs(t), Dt(null, t, a, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (ji(e, t), e = t.pendingProps, a = r._init, r = a(r._payload), t.type = r, a = t.tag = nm(r), e = _n(r, e), a) {
            case 0:
              t = ol(null, t, r, e, n);
              break e;
            case 1:
              t = Vc(null, t, r, e, n);
              break e;
            case 11:
              t = Fc(null, t, r, e, n);
              break e;
            case 14:
              t = qc(null, t, r, _n(r.type, e), n);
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
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : _n(r, a), Vc(e, t, r, a, n);
      case 3:
        e: {
          if (Wc(t), e === null) throw Error(l(387));
          r = t.pendingProps, s = t.memoizedState, a = s.element, lc(e, t), wi(t, r, null, n);
          var u = t.memoizedState;
          if (r = u.element, s.isDehydrated) if (s = { element: r, isDehydrated: !1, cache: u.cache, pendingSuspenseBoundaries: u.pendingSuspenseBoundaries, transitions: u.transitions }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
            a = Xr(Error(l(423)), t), t = Gc(e, t, r, n, a);
            break e;
          } else if (r !== a) {
            a = Xr(Error(l(424)), t), t = Gc(e, t, r, n, a);
            break e;
          } else for (Jt = tr(t.stateNode.containerInfo.firstChild), Xt = t, rt = !0, kn = null, n = ic(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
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
        return dc(t), e === null && Bs(t), r = t.type, a = t.pendingProps, s = e !== null ? e.memoizedProps : null, u = a.children, Ls(r, a) ? u = null : s !== null && Ls(r, s) && (t.flags |= 32), Uc(e, t), Dt(e, t, u, n), t.child;
      case 6:
        return e === null && Bs(t), null;
      case 13:
        return Kc(e, t, n);
      case 4:
        return Ws(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Kr(t, null, r, n) : Dt(e, t, r, n), t.child;
      case 11:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : _n(r, a), Fc(e, t, r, a, n);
      case 7:
        return Dt(e, t, t.pendingProps, n), t.child;
      case 8:
        return Dt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Dt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, a = t.pendingProps, s = t.memoizedProps, u = a.value, Xe(ki, r._currentValue), r._currentValue = u, s !== null) if (bn(s.value, u)) {
            if (s.children === a.children && !zt.current) {
              t = Hn(e, t, n);
              break e;
            }
          } else for (s = t.child, s !== null && (s.return = t); s !== null; ) {
            var k = s.dependencies;
            if (k !== null) {
              u = s.child;
              for (var C = k.firstContext; C !== null; ) {
                if (C.context === r) {
                  if (s.tag === 1) {
                    C = zn(-1, n & -n), C.tag = 2;
                    var U = s.updateQueue;
                    if (U !== null) {
                      U = U.shared;
                      var ne = U.pending;
                      ne === null ? C.next = C : (C.next = ne.next, ne.next = C), U.pending = C;
                    }
                  }
                  s.lanes |= n, C = s.alternate, C !== null && (C.lanes |= n), Hs(
                    s.return,
                    n,
                    t
                  ), k.lanes |= n;
                  break;
                }
                C = C.next;
              }
            } else if (s.tag === 10) u = s.type === t.type ? null : s.child;
            else if (s.tag === 18) {
              if (u = s.return, u === null) throw Error(l(341));
              u.lanes |= n, k = u.alternate, k !== null && (k.lanes |= n), Hs(u, n, t), u = s.sibling;
            } else u = s.child;
            if (u !== null) u.return = s;
            else for (u = s; u !== null; ) {
              if (u === t) {
                u = null;
                break;
              }
              if (s = u.sibling, s !== null) {
                s.return = u.return, u = s;
                break;
              }
              u = u.return;
            }
            s = u;
          }
          Dt(e, t, a.children, n), t = t.child;
        }
        return t;
      case 9:
        return a = t.type, r = t.pendingProps.children, Yr(t, n), a = cn(a), r = r(a), t.flags |= 1, Dt(e, t, r, n), t.child;
      case 14:
        return r = t.type, a = _n(r, t.pendingProps), a = _n(r.type, a), qc(e, t, r, a, n);
      case 15:
        return zc(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : _n(r, a), ji(e, t), t.tag = 1, Ht(r) ? (e = !0, fi(t)) : e = !1, Yr(t, n), Tc(t, r, a), il(t, r, a, n), cl(null, t, r, !0, e, n);
      case 19:
        return Yc(e, t, n);
      case 22:
        return Hc(e, t, n);
    }
    throw Error(l(156, t.tag));
  };
  function kd(e, t) {
    return Tr(e, t);
  }
  function tm(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function pn(e, t, n, r) {
    return new tm(e, t, n, r);
  }
  function Ll(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function nm(e) {
    if (typeof e == "function") return Ll(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Q) return 11;
      if (e === Ce) return 14;
    }
    return 2;
  }
  function pr(e, t) {
    var n = e.alternate;
    return n === null ? (n = pn(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Hi(e, t, n, r, a, s) {
    var u = 2;
    if (r = e, typeof e == "function") Ll(e) && (u = 1);
    else if (typeof e == "string") u = 5;
    else e: switch (e) {
      case L:
        return Pr(n.children, a, s, t);
      case O:
        u = 8, a |= 8;
        break;
      case ee:
        return e = pn(12, n, t, a | 2), e.elementType = ee, e.lanes = s, e;
      case V:
        return e = pn(13, n, t, a), e.elementType = V, e.lanes = s, e;
      case te:
        return e = pn(19, n, t, a), e.elementType = te, e.lanes = s, e;
      case de:
        return Ui(n, a, s, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case H:
            u = 10;
            break e;
          case E:
            u = 9;
            break e;
          case Q:
            u = 11;
            break e;
          case Ce:
            u = 14;
            break e;
          case ge:
            u = 16, r = null;
            break e;
        }
        throw Error(l(130, e == null ? e : typeof e, ""));
    }
    return t = pn(u, n, t, a), t.elementType = e, t.type = r, t.lanes = s, t;
  }
  function Pr(e, t, n, r) {
    return e = pn(7, e, r, t), e.lanes = n, e;
  }
  function Ui(e, t, n, r) {
    return e = pn(22, e, r, t), e.elementType = de, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Pl(e, t, n) {
    return e = pn(6, e, null, t), e.lanes = n, e;
  }
  function Nl(e, t, n) {
    return t = pn(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function rm(e, t, n, r, a) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = as(0), this.expirationTimes = as(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = as(0), this.identifierPrefix = r, this.onRecoverableError = a, this.mutableSourceEagerHydrationData = null;
  }
  function jl(e, t, n, r, a, s, u, k, C) {
    return e = new rm(e, t, n, k, C), t === 1 ? (t = 1, s === !0 && (t |= 8)) : t = 0, s = pn(3, null, null, t), e.current = s, s.stateNode = e, s.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Vs(s), e;
  }
  function am(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: M, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function _d(e) {
    if (!e) return rr;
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
            if (Ht(t.type)) {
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
      if (Ht(n)) return Qo(e, n, t);
    }
    return t;
  }
  function xd(e, t, n, r, a, s, u, k, C) {
    return e = jl(n, r, !0, e, a, s, u, k, C), e.context = _d(null), n = e.current, r = Bt(), a = dr(n), s = zn(r, a), s.callback = t ?? null, sr(n, s, a), e.current.lanes = a, da(e, a, r), Wt(e, r), e;
  }
  function Vi(e, t, n, r) {
    var a = t.current, s = Bt(), u = dr(a);
    return n = _d(n), t.context === null ? t.context = n : t.pendingContext = n, t = zn(s, u), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = sr(a, t, u), e !== null && ($n(e, a, u, s), xi(e, a, u)), u;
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
  function im() {
    return null;
  }
  var $d = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Il(e) {
    this._internalRoot = e;
  }
  Gi.prototype.render = Il.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(l(409));
    Vi(e, t, null, null);
  }, Gi.prototype.unmount = Il.prototype.unmount = function() {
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
      var t = so();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Xn.length && t !== 0 && t < Xn[n].priority; n++) ;
      Xn.splice(n, 0, e), n === 0 && co(e);
    }
  };
  function Rl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Ki(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Sd() {
  }
  function sm(e, t, n, r, a) {
    if (a) {
      if (typeof r == "function") {
        var s = r;
        r = function() {
          var U = Wi(u);
          s.call(U);
        };
      }
      var u = xd(t, r, e, 0, null, !1, !1, "", Sd);
      return e._reactRootContainer = u, e[Dn] = u.current, $a(e.nodeType === 8 ? e.parentNode : e), Er(), u;
    }
    for (; a = e.lastChild; ) e.removeChild(a);
    if (typeof r == "function") {
      var k = r;
      r = function() {
        var U = Wi(C);
        k.call(U);
      };
    }
    var C = jl(e, 0, !1, null, null, !1, !1, "", Sd);
    return e._reactRootContainer = C, e[Dn] = C.current, $a(e.nodeType === 8 ? e.parentNode : e), Er(function() {
      Vi(t, C, n, r);
    }), C;
  }
  function Qi(e, t, n, r, a) {
    var s = n._reactRootContainer;
    if (s) {
      var u = s;
      if (typeof a == "function") {
        var k = a;
        a = function() {
          var C = Wi(u);
          k.call(C);
        };
      }
      Vi(t, u, e, a);
    } else u = sm(n, t, e, a, r);
    return Wi(u);
  }
  ao = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = ca(t.pendingLanes);
          n !== 0 && (is(t, n | 1), Wt(t, Ye()), (Be & 6) === 0 && (ta = Ye() + 500, ar()));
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
  }, io = function(e) {
    if (e.tag === 13) {
      var t = dr(e), n = qn(e, t);
      if (n !== null) {
        var r = Bt();
        $n(n, e, t, r);
      }
      Tl(e, t);
    }
  }, so = function() {
    return We;
  }, lo = function(e, t) {
    var n = We;
    try {
      return We = e, t();
    } finally {
      We = n;
    }
  }, se = function(e, t, n) {
    switch (t) {
      case "input":
        if (pt(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var a = pi(r);
              if (!a) throw Error(l(90));
              le(r), pt(r, a);
            }
          }
        }
        break;
      case "textarea":
        Oe(e, n);
        break;
      case "select":
        t = n.value, t != null && He(e, !!n.multiple, t, !1);
    }
  }, En = Cl, hn = Er;
  var lm = { usingClientEntryPoint: !1, Events: [Ea, zr, pi, ot, Yt, Cl] }, qa = { findFiberByHostInstance: br, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, om = { bundleType: qa.bundleType, version: qa.version, rendererPackageName: qa.rendererPackageName, rendererConfig: qa.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: w.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = jr(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: qa.findFiberByHostInstance || im, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Yi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Yi.isDisabled && Yi.supportsFiber) try {
      Ga = Yi.inject(om), Pn = Yi;
    } catch {
    }
  }
  return Gt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = lm, Gt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Rl(t)) throw Error(l(200));
    return am(e, t, null, n);
  }, Gt.createRoot = function(e, t) {
    if (!Rl(e)) throw Error(l(299));
    var n = !1, r = "", a = $d;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (a = t.onRecoverableError)), t = jl(e, 1, !1, null, null, n, !1, r, a), e[Dn] = t.current, $a(e.nodeType === 8 ? e.parentNode : e), new Il(t);
  }, Gt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(l(188)) : (e = Object.keys(e).join(","), Error(l(268, e)));
    return e = jr(t), e = e === null ? null : e.stateNode, e;
  }, Gt.flushSync = function(e) {
    return Er(e);
  }, Gt.hydrate = function(e, t, n) {
    if (!Ki(t)) throw Error(l(200));
    return Qi(null, e, t, !0, n);
  }, Gt.hydrateRoot = function(e, t, n) {
    if (!Rl(e)) throw Error(l(405));
    var r = n != null && n.hydratedSources || null, a = !1, s = "", u = $d;
    if (n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onRecoverableError !== void 0 && (u = n.onRecoverableError)), t = xd(t, null, e, 1, n ?? null, a, !1, s, u), e[Dn] = t.current, $a(e), r) for (e = 0; e < r.length; e++) n = r[e], a = n._getVersion, a = a(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, a] : t.mutableSourceEagerHydrationData.push(
      n,
      a
    );
    return new Gi(t);
  }, Gt.render = function(e, t, n) {
    if (!Ki(t)) throw Error(l(200));
    return Qi(null, e, t, !1, n);
  }, Gt.unmountComponentAtNode = function(e) {
    if (!Ki(e)) throw Error(l(40));
    return e._reactRootContainer ? (Er(function() {
      Qi(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Dn] = null;
      });
    }), !0) : !1;
  }, Gt.unstable_batchedUpdates = Cl, Gt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Ki(n)) throw Error(l(200));
    if (e == null || e._reactInternals === void 0) throw Error(l(38));
    return Qi(e, t, n, !1, r);
  }, Gt.version = "18.3.1-next-f1338f8080-20240426", Gt;
}
var Td;
function gm() {
  if (Td) return Bl.exports;
  Td = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (d) {
        console.error(d);
      }
  }
  return i(), Bl.exports = hm(), Bl.exports;
}
var Id;
function ym() {
  if (Id) return Zi;
  Id = 1;
  var i = gm();
  return Zi.createRoot = i.createRoot, Zi.hydrateRoot = i.hydrateRoot, Zi;
}
var mu = ym();
const fe = {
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
}, bm = 3e4, Rd = /* @__PURE__ */ new Map(), ql = /* @__PURE__ */ new Map();
function km(i, d) {
  return d !== "GET" ? !1 : i.startsWith("/api/catalog/") || i.startsWith("/api/bikes/") || i === "/api/listings" || i.startsWith("/api/listings?") || /^\/api\/listings\/\d+$/.test(i);
}
async function J(i, d = {}) {
  const l = {
    credentials: "same-origin",
    headers: {},
    ...d
  }, f = String(l.method || "GET").toUpperCase(), m = km(i, f);
  if (m) {
    const v = Rd.get(i);
    if (v && Date.now() - v.ts < bm)
      return v.data;
    const x = ql.get(i);
    if (x) return x;
  }
  l.body && !(l.body instanceof FormData) && (l.headers["Content-Type"] = "application/json", typeof l.body != "string" && (l.body = JSON.stringify(l.body)));
  const o = (async () => {
    const v = await fetch(i, l), x = v.headers.get("content-type") || "";
    let g = null;
    if (x.includes("application/json") ? g = await v.json() : v.ok || (g = { detail: await v.text() }), !v.ok) {
      const b = _m(g, v.status), h = new Error(b);
      throw h.status = v.status, h.data = g, h;
    }
    return m && Rd.set(i, { ts: Date.now(), data: g }), g;
  })();
  return m && (ql.set(i, o), o.finally(() => ql.delete(i))), o;
}
function _m(i, d) {
  return i ? typeof i.detail == "string" ? i.detail : Array.isArray(i.detail) ? i.detail.map((l) => {
    const f = Array.isArray(l.loc) ? l.loc.slice(1).join(".") : "";
    return f ? `${f}: ${l.msg}` : l.msg;
  }).join(" | ") : `Request failed (HTTP ${d})` : `Request failed (HTTP ${d})`;
}
async function Vn(i, d, l = null, f = null) {
  const m = new FormData();
  return m.append("file", i), m.append("visibility", d), l && m.append("access_scope_type", l), f && m.append("access_scope_id", String(f)), J("/api/files/upload", { method: "POST", body: m });
}
async function fr() {
  try {
    const i = await J("/api/orders/settings/public");
    fe.publicSettings = i;
  } catch {
  }
  try {
    const i = await J("/api/auth/me");
    fe.user = i.user, fe.profiles = i.profiles || {}, fe.verifications = i.verifications || [], fe.unreadNotifications = i.unread_notifications || 0;
  } catch {
    fe.user = null, fe.profiles = {}, fe.verifications = [], fe.unreadNotifications = 0;
  }
}
function St(...i) {
  return !fe.user || !Array.isArray(fe.user.roles) ? !1 : i.some((d) => fe.user.roles.includes(d));
}
const xm = {
  identity_verified: "Identity verified",
  vehicle_documents_reviewed: "Vehicle documents reviewed",
  ownership_evidence_reviewed: "Ownership evidence reviewed",
  business_verified: "Business verified",
  address_reviewed: "Address reviewed",
  authorized_dealer: "Authorized dealer"
}, fu = "autosphere_favorites_v1", vu = "autosphere_bike_compare_v1", aa = 3;
function Yl() {
  try {
    const i = localStorage.getItem(fu), d = i ? JSON.parse(i) : [];
    return Array.isArray(d) ? d.map(Number) : [];
  } catch {
    return [];
  }
}
function hu(i) {
  const d = Number(i), l = new Set(Yl());
  let f = !1;
  l.has(d) ? l.delete(d) : (l.add(d), f = !0);
  try {
    localStorage.setItem(fu, JSON.stringify([...l]));
  } catch {
  }
  return f;
}
function vn() {
  try {
    const i = localStorage.getItem(vu), d = i ? JSON.parse(i) : [];
    return Array.isArray(d) ? [...new Set(d.map(Number).filter((l) => Number.isFinite(l) && l > 0))].slice(0, aa) : [];
  } catch {
    return [];
  }
}
function vr(i) {
  const d = [...new Set(i.map(Number).filter((l) => Number.isFinite(l) && l > 0))].slice(0, aa);
  try {
    localStorage.setItem(vu, JSON.stringify(d));
  } catch {
  }
  return window.dispatchEvent(new CustomEvent("autosphere:compare-change", { detail: { ids: d } })), d;
}
function Ji(i) {
  const d = Number(i), l = vn();
  return l.includes(d) ? { selected: !1, limitHit: !1, ids: vr(l.filter((o) => o !== d)) } : l.length >= aa ? { selected: !1, limitHit: !0, ids: l } : { selected: !0, limitHit: !1, ids: vr([...l, d]) };
}
function wm() {
  return vr([]);
}
function c(i) {
  return i == null ? "" : String(i).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function zl(i, d = "") {
  const l = String(i ?? ""), f = String(d || "").trim();
  if (!f) return c(l);
  const m = l.toLowerCase().indexOf(f.toLowerCase());
  if (m === -1) return c(l);
  const o = l.slice(0, m), v = l.slice(m, m + f.length), x = l.slice(m + f.length);
  return `${c(o)}<mark class="hs-mark">${c(v)}</mark>${c(x)}`;
}
function he(i) {
  return i == null || Number.isNaN(Number(i)) ? "—" : "₹" + Number(i).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}
function Nt(i) {
  return i == null ? "—" : Number(i).toLocaleString("en-IN") + " km";
}
function fn(i) {
  return i ? String(i).slice(0, 10) : "—";
}
function ze(i, d = "info", l = "•") {
  return `<span class="badge badge-${c(d)}"><span aria-hidden="true">${c(l)}</span> ${c(i)}</span>`;
}
function ut(i) {
  const d = String(i || "").toLowerCase();
  return d === "confirmed_fit" ? ze(d.replaceAll("_", " "), "accent", "✓") : ["approved", "completed", "confirmed_simulated", "simulated_paid", "simulated_settled", "buy", "good", "valid", "accepted", "resolved"].includes(d) ? ze(d.replaceAll("_", " "), "success", "✓") : ["pending_review", "pending", "due_soon", "negotiate", "fair", "attention", "possible_match", "quoted", "countered", "in_progress", "assigned", "partner_accepted", "scheduled", "submitted", "reopened"].includes(d) ? ze(d.replaceAll("_", " "), "warn", "◐") : ["rejected", "avoid", "overdue", "expired", "expiring_soon", "critical", "cancelled", "partner_rejected", "blocked", "revoked", "attention_required", "revision_required"].includes(d) ? ze(d.replaceAll("_", " "), "danger", "!") : ze(d.replaceAll("_", " "), "info", "•");
}
function gu(i = []) {
  return !i || i.length === 0 ? ze("No verified badges yet", "warn", "○") : i.map((d) => ze(xm[d] || d.replaceAll("_", " "), "accent", "✓")).join(" ");
}
function Nr() {
  return `
    <svg width="160" height="86" viewBox="0 0 120 72" fill="none" aria-hidden="true">
      <circle cx="28" cy="50" r="14" stroke="var(--muted)" stroke-width="3.2"/>
      <circle cx="92" cy="50" r="14" stroke="var(--muted)" stroke-width="3.2"/>
      <path d="M28 50L48 28H72L92 50M54 28L46 18H36M72 28L78 18H88" stroke="var(--accent)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
}
function Zl(i, d = {}) {
  var y, D, q;
  const { highlightQuery: l = "", extraClass: f = "" } = d, m = i.vehicle, o = i.gallery && i.gallery.length ? `<img src="${c(i.gallery[0].url)}" alt="${c(m.year + " " + m.make + " " + m.model)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.closest('.other-photo').dataset.imgError='1';this.outerHTML='<div class=&quot;img-fallback&quot; style=&quot;display:flex;align-items:center;justify-content:center;width:100%;height:100%;color:var(--muted);font-size:12px;&quot;>Image unavailable</div>';" />` : Nr(), x = Yl().includes(Number(i.id)), g = vn().includes(Number(i.id)), b = ((y = i.seller) == null ? void 0 : y.verified_badges) || [], h = b.length ? `${b.length} verified check${b.length > 1 ? "s" : ""}` : ((D = i.seller) == null ? void 0 : D.seller_type) === "dealer" ? "Dealer listing" : "Private owner", A = i.approved_inspection ? `<span class="badge-360 is-ppi" title="Approved PPI Report">✓ PPI ${c(i.approved_inspection.recommendation)}</span>` : "", _ = i.is_demo ? '<span class="badge-360 is-demo">DEMO</span>' : "";
  return `
    <article class="other-card ${c(f)}" data-listing-id="${i.id}">
      <div class="other-photo">${o}</div>
      <div class="other-body essai-carte">
        <div class="essai-tete">
          <div class="essai-titre">
            <h3>
              <a class="card-link" href="/listings/${i.id}" data-link>
                ${zl(`${m.make} ${m.model}`, l)}
              </a>
            </h3>
            <p class="essai-lieu">
              <span>${zl(m.city || "India", l)}${m.variant ? ` · ${zl(m.variant, l)}` : ""}</span>
              ${A}
              ${_}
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
              aria-pressed="${x ? "true" : "false"}"
              title="${x ? "Saved" : "Save motorcycle"}"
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
            <div><dd>${c(h)}</dd><dt>Verification</dt></div>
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
  const d = vn();
  i.querySelectorAll("[data-compare-id]").forEach((l) => {
    const f = d.includes(Number(l.dataset.compareId));
    l.setAttribute("aria-pressed", f ? "true" : "false"), l.textContent = f ? "✓ Compare" : "+ Compare", l.title = f ? "Remove from comparison" : "Add motorcycle to comparison";
  });
}
function Xl(i) {
  i && (es(i), i.querySelectorAll("[data-compare-id]").forEach((d) => {
    d.addEventListener("click", (l) => {
      if (l.preventDefault(), l.stopPropagation(), Ji(d.dataset.compareId).limitHit) {
        G(`Compare up to ${aa} motorcycles at once. Remove one first.`, "error");
        return;
      }
      es(document);
    });
  }));
}
function Jl(i) {
  i && i.querySelectorAll("[data-fav-id]").forEach((d) => {
    d.addEventListener("click", (l) => {
      l.preventDefault(), l.stopPropagation();
      const f = hu(d.dataset.favId);
      d.setAttribute("aria-pressed", f ? "true" : "false"), d.title = f ? "Saved" : "Save motorcycle", G(f ? "Added to saved motorcycles." : "Removed from saved motorcycles.", "info");
    });
  });
}
function $m(i = "bike", d = "") {
  const l = [
    { id: "engine", label: "Engine", x: 65, y: 55, w: 72, h: 42 },
    { id: "filters_fluids", label: "Filters & Fluids", x: 148, y: 55, w: 86, h: 42 },
    { id: "transmission", label: "Chain & Gearbox", x: 245, y: 55, w: 94, h: 42 },
    { id: "brakes", label: "Brakes", x: 65, y: 112, w: 78, h: 42 },
    { id: "suspension", label: "Suspension", x: 155, y: 112, w: 86, h: 42 },
    { id: "electrical", label: "Electrical", x: 252, y: 112, w: 78, h: 42 },
    { id: "body", label: "Fairing & Body", x: 344, y: 82, w: 92, h: 46 }
  ], f = "Interactive Motorcycle System Explorer", m = l.map((o) => {
    const v = d === o.id;
    return `
        <g class="diagram-zone ${v ? "active" : ""}" data-zone="${o.id}" tabindex="0" role="button" aria-label="Filter ${o.label} parts">
          <rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" rx="5"
                fill="${v ? "var(--accent)" : "var(--surface)"}"
                stroke="${v ? "var(--accent)" : "var(--border-strong)"}" stroke-width="${v ? "2" : "1.2"}"/>
          <text x="${o.x + o.w / 2}" y="${o.y + o.h / 2 + 4}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${v ? "#ffffff" : "var(--ink)"}">${o.label}</text>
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
function Sm(i = {}) {
  const d = Object.entries(i);
  if (!d.length)
    return '<p class="small-text muted">No expense records logged yet to chart.</p>';
  const l = Math.max(...d.map(([, o]) => Number(o)), 1), f = d.map(([o, v], x) => {
    const g = x * 32 + 12, b = Math.max(10, Math.round(Number(v) / l * 210));
    return `
        <text x="4" y="${g + 14}" font-size="11" fill="var(--muted)" font-weight="500">${c(o.toUpperCase())}</text>
        <rect x="108" y="${g}" width="${b}" height="18" rx="3" fill="var(--accent)"/>
        <text x="${116 + b}" y="${g + 13}" font-size="11" fill="var(--ink)" font-weight="500">${c(he(v))}</text>`;
  }).join("");
  return `<svg viewBox="0 0 420 ${d.length * 32 + 18}" width="100%" role="img" aria-label="Ownership expense breakdown chart">${f}</svg>`;
}
function G(i, d = "info") {
  const l = document.getElementById("toast-region");
  if (!l) return;
  const f = document.createElement("div");
  f.className = `toast ${d}`, f.textContent = i, l.appendChild(f), setTimeout(() => {
    f.remove();
  }, 4200);
}
let Ha = null;
function dt(i, d, l = null) {
  const f = document.getElementById("modal-root"), m = document.getElementById("modal-title"), o = document.getElementById("modal-body");
  !f || !m || !o || (f.classList.contains("hidden") && document.activeElement instanceof HTMLElement && (Ha = document.activeElement), m.textContent = i, o.innerHTML = d, f.classList.remove("hidden"), l && l(o), requestAnimationFrame(() => {
    const v = o.querySelector("input:not([type='hidden']):not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), a[href]") || document.getElementById("modal-close-btn");
    v == null || v.focus({ preventScroll: !0 });
  }));
}
function at() {
  const i = document.getElementById("modal-root");
  i && i.classList.add("hidden"), Ha && Ha.isConnected && Ha.focus({ preventScroll: !0 }), Ha = null;
}
function Ot(i, d, l = "") {
  return `
    <div class="state-box">
      <h3 class="h3">${c(i)}</h3>
      <p class="muted">${c(d)}</p>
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
function nn() {
  const i = `${window.location.pathname}${window.location.search}`;
  return i && i !== "/account" ? `/account?next=${encodeURIComponent(i)}` : "/account";
}
async function Ke(i, d) {
  const l = (i == null ? void 0 : i.tagName) === "FORM" ? i.querySelector('button[type="submit"], input[type="submit"]') : i;
  if (l != null && l.disabled) return;
  const f = l ? l.textContent : "";
  l && (l.disabled = !0, l.dataset.origLabel = f, l.textContent && (l.textContent = "Working…"));
  try {
    return await d();
  } finally {
    l && (l.disabled = !1, l.textContent = l.dataset.origLabel ?? f);
  }
}
function Ad() {
  const i = new URLSearchParams(window.location.search).get("next") || "";
  return i.startsWith("/") && !i.startsWith("//") && i !== "/account" ? i : "/account";
}
function Dd(i) {
  try {
    const d = JSON.parse(i || "[]");
    return Array.isArray(d) ? d : [];
  } catch {
    return [];
  }
}
async function Xi(i, d) {
  if (!fe.user) {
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
          ${fe.publicSettings.enable_demo_role_hint ? `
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
        const h = document.getElementById("login-email"), A = document.getElementById("login-pass");
        h && (h.value = b.dataset.u), A == null || A.focus();
      });
    });
    const x = document.getElementById("login-form");
    x.addEventListener("submit", (b) => {
      b.preventDefault(), Ke(x, async () => {
        const h = new FormData(x);
        try {
          await J("/api/auth/login", {
            method: "POST",
            body: { email: h.get("email"), password: h.get("password") }
          }), await fr(), d(), G("Signed in successfully!", "success"), window.appNavigate(Ad());
        } catch (A) {
          G(A.message, "error");
        }
      });
    });
    const g = document.getElementById("register-form");
    g.addEventListener("submit", (b) => {
      b.preventDefault(), Ke(g, async () => {
        const h = new FormData(g);
        try {
          await J("/api/auth/register", {
            method: "POST",
            body: {
              full_name: h.get("full_name"),
              email: h.get("email"),
              password: h.get("password"),
              role: h.get("role"),
              city: h.get("city") || null,
              state: h.get("state") || null,
              phone: h.get("phone") || null
            }
          }), await fr(), d(), G("Account created and signed in!", "success"), window.appNavigate(Ad());
        } catch (A) {
          G(A.message, "error");
        }
      });
    });
    return;
  }
  const l = fe.user, f = fe.profiles.garage_partner, m = fe.profiles.dealer;
  let o = [], v = [];
  try {
    const [x, g] = await Promise.all([
      J("/api/orders"),
      J("/api/auth/notifications")
    ]);
    o = x.orders || [], v = g.notifications || [];
  } catch {
  }
  i.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Member Profile &amp; Trust</span>
        <h1 class="h1" style="margin-top:10px;">${c(l.full_name)}</h1>
        <p class="muted">${c(l.email)} • Roles: ${l.roles.map((x) => ze(x, "info", "•")).join(" ")}</p>
        <div class="flex-row" style="margin-top:10px;">${gu(l.verified_badges)}</div>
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
          <div class="field"><label>Capabilities (comma-separated)</label><input name="capabilities" value="${c(Dd(f.capabilities_json).join(", "))}" /></div>
          <div class="field"><label>Service Areas (comma-separated)</label><input name="service_areas" value="${c(Dd(f.service_areas_json).join(", "))}" /></div>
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
          ${fe.verifications.map((x) => `<div class="small-text">${c(x.badge_type)} — ${ut(x.status)} ${x.review_notes ? `(${c(x.review_notes)})` : ""}</div>`).join("") || '<p class="small-text muted">None submitted yet.</p>'}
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
    (x) => `
                  <tr>
                    <td>#${x.id} • ${c(x.item_summary)}</td>
                    <td>${c(x.order_type)}</td>
                    <td class="tabular">${he(x.total_amount)}</td>
                    <td>${ut(x.order_status)}</td>
                    <td class="mono-tag">${c(x.payment_record ? x.payment_record.simulated_ref : "—")}</td>
                  </tr>`
  ).join("")}
              </tbody>
            </table>
          </div>` : '<p class="small-text muted">No orders recorded yet.</p>'}
      </div>

      <div class="card">
        <h2 class="h3">Notifications (${fe.unreadNotifications} unread)</h2>
        ${v.length ? `
          <div class="stack">
            ${v.slice(0, 10).map(
    (x) => `
              <div class="flex-between" style="border-top:1px solid var(--border);padding-top:6px;">
                <div>
                  <strong>${c(x.title)}</strong>
                  <div class="small-text muted">${c(x.body)} • ${fn(x.created_at)}</div>
                </div>
                ${x.is_read ? '<span class="small-text muted">Read</span>' : `<button type="button" class="btn btn-ghost btn-sm mark-read-btn" data-id="${x.id}">Mark Read</button>`}
              </div>`
  ).join("")}
          </div>` : '<p class="small-text muted">No notifications.</p>'}
      </div>
    </div>
  `, document.getElementById("btn-logout").addEventListener("click", async () => {
    try {
      await J("/api/auth/logout", { method: "POST" }), await fr(), d(), G("Signed out.", "info"), window.appNavigate("/");
    } catch (x) {
      G(x.message, "error");
    }
  }), document.getElementById("profile-form").addEventListener("submit", async (x) => {
    x.preventDefault();
    const g = new FormData(x.target), b = {
      full_name: g.get("full_name"),
      city: g.get("city") || null,
      state: g.get("state") || null,
      phone: g.get("phone") || null,
      business_name: g.get("business_name") || null,
      gstin_ref: g.get("gstin_ref") || null,
      workshop_name: g.get("workshop_name") || null,
      availability_status: g.get("availability_status") || null,
      capabilities: g.get("capabilities") ? String(g.get("capabilities")).split(",").map((h) => h.trim()).filter(Boolean) : null,
      service_areas: g.get("service_areas") ? String(g.get("service_areas")).split(",").map((h) => h.trim()).filter(Boolean) : null
    };
    try {
      await J("/api/auth/profile", { method: "PUT", body: b }), await fr(), d(), G("Profile updated!", "success"), Xi(i, d);
    } catch (h) {
      G(h.message, "error");
    }
  }), document.getElementById("verif-form").addEventListener("submit", async (x) => {
    x.preventDefault();
    const g = new FormData(x.target), b = document.getElementById("verif-file");
    try {
      let h = null;
      b.files && b.files[0] && (h = (await Vn(b.files[0], "private_doc", "verification")).file.id), await J("/api/auth/verifications", {
        method: "POST",
        body: { badge_type: g.get("badge_type"), evidence_note: g.get("evidence_note"), evidence_file_id: h }
      }), await fr(), G("Verification submitted for admin review!", "success"), Xi(i, d);
    } catch (h) {
      G(h.message, "error");
    }
  }), i.querySelectorAll(".mark-read-btn").forEach((x) => {
    x.addEventListener("click", async () => {
      try {
        await J(`/api/auth/notifications/${x.dataset.id}/read`, { method: "POST" }), await fr(), d(), Xi(i, d);
      } catch (g) {
        G(g.message, "error");
      }
    });
  });
}
function Cm(i) {
  if (i.status === "accepted") return "Order Confirmed";
  if (i.status === "cancelled") return "Cancelled";
  if (i.status === "expired") return "Expired";
  const d = new Date(i.expires_at).getTime() - Date.now();
  if (d <= 0) return "Expired";
  const l = Math.floor(d / 36e5), f = Math.floor(d % 36e5 / 6e4);
  return `${l}h ${f}m remaining`;
}
async function Em(i) {
  if (!fe.user) {
    i.innerHTML = Ot(
      "Sign in to use Reverse Auction (Buyer Request / Seller Quotation)",
      "Post a spare-part requirement for your motorcycle, receive competing quotations from parts sellers, counteroffer, and create a clearly labelled simulated order.",
      `<a href="${c(nn())}" data-link class="btn btn-primary">Sign In</a>`
    );
    return;
  }
  const d = new URLSearchParams(window.location.search), l = St("parts_seller", "admin"), f = St("admin");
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
  const v = () => {
    i.querySelectorAll(".ra-scope").forEach((b) => {
      const h = b.dataset.scope === o;
      b.classList.toggle("btn-primary", h), b.classList.toggle("btn-secondary", !h), b.setAttribute("aria-pressed", String(h));
    });
  }, x = (b = {}) => {
    dt(
      "Post Reverse Auction Part Request",
      `
      <form id="new-req-form" class="form-grid">
        <div class="field full">
          <label>Auto-fill from My Garage (optional)</label>
          <select id="ra-gv-pick" name="garage_vehicle_id">
            <option value="">-- Enter manually --</option>
            ${m.filter((h) => h.vehicle.category === "bike").map(
        (h) => `<option value="${h.garage_vehicle.id}" ${String(h.garage_vehicle.id) === String(b.garage_vehicle_id || "") ? "selected" : ""} data-cat="bike" data-make="${c(h.vehicle.make)}" data-model="${c(h.vehicle.model)}" data-year="${h.vehicle.year}">${c(h.vehicle.year)} ${c(h.vehicle.make)} ${c(h.vehicle.model)}</option>`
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
        <div class="field"><label>Location</label><input name="location" required value="${c(fe.user.city || "Pune")}"/></div>
        <div class="field"><label>Expiry (hours)</label><input name="expires_in_hours" type="number" min="1" max="720" value="72"/></div>
        <div class="field full"><label>Notes</label><textarea name="notes" placeholder="Specify brand preference, OEM code, or urgent delivery needs"></textarea></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Post Part Request</button></div>
      </form>
      `,
      (h) => {
        const A = h.querySelector("#ra-gv-pick"), _ = () => {
          const D = A.selectedOptions[0];
          D && D.value && (h.querySelector("#ra-cat").value = D.dataset.cat, h.querySelector("#ra-make").value = D.dataset.make, h.querySelector("#ra-model").value = D.dataset.model, h.querySelector("#ra-year").value = D.dataset.year);
        };
        A.addEventListener("change", _), A.value && _();
        const y = h.querySelector("#new-req-form");
        y.addEventListener("submit", (D) => {
          D.preventDefault(), Ke(y, async () => {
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
    var h;
    v();
    const b = document.getElementById("ra-list");
    try {
      const A = await J(`/api/reverse-auction/requests?scope=${o}`);
      if (!A.requests.length) {
        b.innerHTML = Ot(
          "No part requests in this view",
          o === "mine" ? "Post a spare-part request or check Matching Open Requests if you sell parts." : "No matching open requests right now.",
          '<button type="button" id="ra-empty-post" class="btn btn-primary btn-sm">+ Post Part Request</button>'
        ), (h = b.querySelector("#ra-empty-post")) == null || h.addEventListener("click", () => x());
        return;
      }
      b.innerHTML = A.requests.map((_) => {
        const y = _.buyer_id === fe.user.id, D = ["open", "quoted", "reopened"].includes(_.status), q = l && !y && D, K = (y || f) && ["open", "quoted", "expired"].includes(_.status), ae = (y || f) && D;
        return `
          <article class="card">
            <div class="flex-between">
              <div>
                <h2 class="h2">#${_.id} • ${c(_.part_name)} (Qty: ${_.quantity})</h2>
                <p class="small-text muted">
                  Vehicle: ${c(_.year)} ${c(_.make)} ${c(_.model)} ${c(_.variant || "")} (${c(_.vehicle_category)})
                  ${_.oem_number ? `• OEM: <code>${c(_.oem_number)}</code>` : ""}
                  • Condition Pref: ${c(_.condition_pref)} • Location: ${c(_.location)}
                  • Buyer: ${c(_.buyer_name)}
                </p>
              </div>
              <div style="text-align:right;">
                ${ut(_.status)}
                <div class="small-text muted" style="margin-top:4px;">⏱ ${c(Cm(_))}</div>
                ${_.budget_max ? `<div class="small-text">Target Budget: ${he(_.budget_max)}</div>` : ""}
              </div>
            </div>
            ${_.notes ? `<p class="small-text">${c(_.notes)}</p>` : ""}

            <div class="flex-row" style="margin:8px 0;">
              ${q ? `<button type="button" class="btn btn-primary btn-sm quote-btn" data-req-id="${_.id}">Submit Seller Quotation</button>` : ""}
              ${K ? `<button type="button" class="btn btn-secondary btn-sm reopen-btn" data-req-id="${_.id}">↻ Reopen Request (+72h)</button>` : ""}
              ${ae ? `<button type="button" class="btn btn-ghost btn-sm cancel-req-btn" data-req-id="${_.id}">✕ Cancel Request</button>` : ""}
              ${y ? "" : `<button type="button" class="btn btn-ghost btn-sm chat-ra-btn" data-req-id="${_.id}" data-user-id="${_.buyer_id}" data-part="${c(_.part_name)}">💬 Message Buyer</button>`}
            </div>

            ${_.quotations.length ? `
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
                    ${_.quotations.map(($) => {
          var H;
          const I = D && !["accepted", "rejected", "withdrawn"].includes($.status), w = $.seller_id === fe.user.id, T = I && (y || w || f), M = I && (y || f), L = I && (w || f), O = (H = $.counter_offers) != null && H.length ? $.counter_offers[$.counter_offers.length - 1] : null, ee = I && O && O.status === "pending" && (O.sender_role === "buyer" && (w || f) || O.sender_role === "seller" && (y || f));
          return `
                        <tr>
                          <td>
                            <strong>${c($.seller_name)}</strong>
                            <div class="small-text muted">${c($.seller_city || "")} • ★ ${Number($.seller_rating || 0).toFixed(1)} (${$.seller_completed_orders} orders)</div>
                          </td>
                          <td>
                            ${ze($.fitment_label, $.fitment_confidence === "confirmed_fit" ? "accent" : "warn", "•")}
                            <div class="small-text muted">${c($.condition.replaceAll("_", " "))}</div>
                          </td>
                          <td class="tabular">
                            Unit: ${he($.effective_unit_price)} × ${_.quantity}<br/>
                            Delivery: ${he($.delivery_fee)}<br/>
                            <strong>Total: ${he($.effective_total)}</strong>
                          </td>
                          <td class="small-text">${c($.warranty_terms)}<div class="muted">${$.delivery_days} day(s)</div></td>
                          <td>
                            ${ut($.status)}
                            ${$.counter_offers.map((E) => `<div class="small-text muted">${c(E.sender_role)}: ${he(E.proposed_price)} (${c(E.status)})${E.message ? ` — “${c(E.message)}”` : ""}</div>`).join("")}
                          </td>
                          <td>
                            <div class="stack" style="gap:6px;">
                              ${ee ? `
                                <button type="button" class="btn btn-success btn-sm co-resp-btn" data-quote-id="${$.id}" data-action="accepted">✓ Accept Counter (${he(O.proposed_price)})</button>
                                <button type="button" class="btn btn-danger btn-sm co-resp-btn" data-quote-id="${$.id}" data-action="rejected">✕ Decline Counter</button>
                              ` : ""}
                              ${T ? `<button type="button" class="btn btn-secondary btn-sm counter-btn" data-quote-id="${$.id}" data-unit="${$.effective_unit_price}">Counteroffer</button>` : ""}
                              ${M ? `<button type="button" class="btn btn-primary btn-sm accept-btn" data-quote-id="${$.id}" data-unit="${$.effective_unit_price}" data-qty="${_.quantity}" data-deliv="${$.delivery_fee}" data-total="${$.effective_total}">Accept (Simulated Order)</button>` : ""}
                              ${L ? `<button type="button" class="btn btn-ghost btn-sm withdraw-btn" data-quote-id="${$.id}">Withdraw Quote</button>` : ""}
                              ${y && !w ? `<button type="button" class="btn btn-ghost btn-sm chat-ra-btn" data-req-id="${_.id}" data-user-id="${$.seller_id}" data-part="${c(_.part_name)}">💬 Message Seller</button>` : ""}
                            </div>
                          </td>
                        </tr>`;
        }).join("")}
                  </tbody>
                </table>
              </div>` : '<p class="small-text muted">No quotations submitted yet.</p>'}
          </article>`;
      }).join(""), b.querySelectorAll(".reopen-btn").forEach((_) => {
        _.addEventListener("click", async () => {
          try {
            await J(`/api/reverse-auction/requests/${_.dataset.reqId}/reopen`, { method: "POST" }), G("Request reopened for 72 hours!", "success"), g();
          } catch (y) {
            G(y.message, "error");
          }
        });
      }), b.querySelectorAll(".cancel-req-btn").forEach((_) => {
        _.addEventListener("click", async () => {
          try {
            await J(`/api/reverse-auction/requests/${_.dataset.reqId}/cancel`, { method: "POST" }), G("Part request cancelled.", "info"), g();
          } catch (y) {
            G(y.message, "error");
          }
        });
      }), b.querySelectorAll(".withdraw-btn").forEach((_) => {
        _.addEventListener("click", async () => {
          try {
            await J(`/api/reverse-auction/quotations/${_.dataset.quoteId}/withdraw`, { method: "POST" }), G("Quotation withdrawn.", "info"), g();
          } catch (y) {
            G(y.message, "error");
          }
        });
      }), b.querySelectorAll(".co-resp-btn").forEach((_) => {
        _.addEventListener("click", async () => {
          try {
            await J(`/api/reverse-auction/quotations/${_.dataset.quoteId}/counter/respond`, {
              method: "POST",
              body: { action: _.dataset.action }
            }), G(`Counteroffer ${_.dataset.action}!`, _.dataset.action === "accepted" ? "success" : "info"), g();
          } catch (y) {
            G(y.message, "error");
          }
        });
      }), b.querySelectorAll(".chat-ra-btn").forEach((_) => {
        _.addEventListener("click", async () => {
          try {
            const y = await J("/api/conversations", {
              method: "POST",
              body: {
                context_type: "part_request",
                context_id: Number(_.dataset.reqId),
                recipient_user_id: Number(_.dataset.userId),
                initial_message: `Regarding Reverse Auction Request #${_.dataset.reqId} (${_.dataset.part})`
              }
            });
            window.appNavigate(`/messages?conv=${y.conversation.id}`);
          } catch (y) {
            G(y.message, "error");
          }
        });
      }), b.querySelectorAll(".quote-btn").forEach((_) => {
        _.addEventListener("click", () => {
          dt(`Submit Quotation for Request #${_.dataset.reqId}`, `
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
            const D = y.querySelector("#quote-form");
            D.addEventListener("submit", (q) => {
              q.preventDefault(), Ke(D, async () => {
                const K = new FormData(D);
                try {
                  await J(`/api/reverse-auction/requests/${_.dataset.reqId}/quotations`, {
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
                } catch (ae) {
                  G(ae.message, "error");
                }
              });
            });
          });
        });
      }), b.querySelectorAll(".counter-btn").forEach((_) => {
        _.addEventListener("click", () => {
          dt("Submit Counteroffer", `
            <form id="counter-form" class="form-grid">
              <div class="field full"><label>Proposed Unit Price (₹)</label><input name="proposed_price" type="number" min="1" required value="${c(_.dataset.unit)}"/></div>
              <div class="field full"><label>Message</label><input name="message" placeholder="e.g. Can you match this price with 2-day shipping?"/></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Send Counteroffer</button></div>
            </form>
          `, (y) => {
            const D = y.querySelector("#counter-form");
            D.addEventListener("submit", (q) => {
              q.preventDefault(), Ke(D, async () => {
                const K = new FormData(D);
                try {
                  await J(`/api/reverse-auction/quotations/${_.dataset.quoteId}/counter`, {
                    method: "POST",
                    body: { proposed_price: Number(K.get("proposed_price")), message: K.get("message") || null }
                  }), at(), G("Counteroffer sent!", "success"), g();
                } catch (ae) {
                  G(ae.message, "error");
                }
              });
            });
          });
        });
      }), b.querySelectorAll(".accept-btn").forEach((_) => {
        _.addEventListener("click", () => {
          dt("Confirm Simulated Order Acceptance", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED ORDER CONFIRMATION:</strong><br/>
              Unit Price: ${he(_.dataset.unit)} × ${c(_.dataset.qty)} + Delivery ${he(_.dataset.deliv)} = <strong>${he(_.dataset.total)}</strong>.<br/>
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
            const D = y.querySelector("#accept-quote-form");
            D.addEventListener("submit", (q) => {
              q.preventDefault(), Ke(D, async () => {
                var ae;
                const K = new FormData(D);
                try {
                  const $ = await J(`/api/reverse-auction/quotations/${_.dataset.quoteId}/accept`, {
                    method: "POST",
                    body: { confirm_simulated_order: !0, payment_method: K.get("payment_method") }
                  });
                  at(), G(`Simulated Order #${$.order.id} created! Ref: ${((ae = $.order.simulated_payment) == null ? void 0 : ae.simulated_ref) || ""}`, "success"), g();
                } catch ($) {
                  G($.message, "error");
                }
              });
            });
          });
        });
      });
    } catch (A) {
      b.innerHTML = `<div class="alert alert-danger">${c(A.message)}</div>`;
    }
  };
  i.querySelectorAll(".ra-scope").forEach((b) => {
    b.addEventListener("click", () => {
      o = b.dataset.scope, g();
    });
  }), document.getElementById("btn-new-part-req").addEventListener("click", () => x()), await g(), d.get("new") === "1" && x({
    make: d.get("make") || "",
    model: d.get("model") || "",
    year: d.get("year") || "2024",
    part_name: d.get("part_name") || "",
    oem_number: d.get("oem_number") || "",
    garage_vehicle_id: d.get("garage_vehicle_id") || ""
  });
}
function Bd(i = "") {
  const d = String(i || "").match(/(\d+(?:\.\d+)?)\s*cc/i);
  return d ? Number(d[1]) : null;
}
function Mm(i) {
  if (!i.length) return "";
  const d = Math.max(...i.map((v) => Number(v.asking_price) || 1), 1), l = Math.max(...i.map((v) => Number(v.vehicle.odometer_km) || 1), 1), f = 54, m = i.length * f + 34, o = i.map((v, x) => {
    const g = v.vehicle, b = x * f + 22, h = Math.max(12, Math.round(Number(v.asking_price) / d * 230)), A = Math.max(12, Math.round(Number(g.odometer_km) / l * 230));
    return `
        <text x="6" y="${b + 12}" font-size="11.5" font-weight="700" fill="#ffffff">${c(g.make)} ${c(g.model)}</text>
        <rect x="175" y="${b}" width="${h}" height="12" rx="2" fill="#ff5a00"/>
        <text x="${182 + h}" y="${b + 10}" font-size="10.5" fill="#ffb185">${c(he(v.asking_price))}</text>
        <rect x="175" y="${b + 17}" width="${A}" height="10" rx="2" fill="#4be398"/>
        <text x="${182 + A}" y="${b + 26}" font-size="10.5" fill="#adb4c2">${c(Nt(g.odometer_km))}</text>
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
async function Lm(i) {
  var x;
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
  const d = document.getElementById("compare-root");
  let l = [], f = !1;
  try {
    l = (await J("/api/listings?category=bike&page_size=60")).items || [];
  } catch (g) {
    d.innerHTML = `<div class="alert alert-danger">${c(g.message)}</div>`;
    return;
  }
  if (!l.length) {
    d.innerHTML = Ot(
      "No motorcycles available to compare",
      "Publish or approve a bike listing first.",
      '<a href="/bikes" data-link class="btn btn-primary btn-sm">Go to Motorcycles</a>'
    );
    return;
  }
  const o = (new URLSearchParams(window.location.search).get("ids") || "").split(",").map((g) => Number(g.trim())).filter((g) => l.some((b) => b.id === g));
  o.length ? vr(o) : vr([]);
  const v = () => {
    var H;
    const g = vn().filter((E) => l.some((Q) => Q.id === E)), b = [g[0] || "", g[1] || "", g[2] || ""], h = g.map((E) => l.find((Q) => Q.id === E)).filter(Boolean), A = h.map((E) => Number(E.asking_price)), _ = h.map((E) => Number(E.vehicle.odometer_km)), y = h.map((E) => Number(E.vehicle.year)), D = h.length ? Math.min(...A) : null, q = h.length ? Math.min(..._) : null, K = h.length ? Math.max(...y) : null, ae = new Set(A).size > 1, $ = new Set(_).size > 1, I = new Set(y).size > 1, w = h.map((E) => Bd(E.vehicle.engine_spec)).filter((E) => E !== null), T = w.length ? Math.max(...w) : null, M = h.length ? Math.max(...h.map((E) => {
      var Q;
      return Number(((Q = E.completeness) == null ? void 0 : Q.completeness_score) || 0);
    })) : null, L = (/* @__PURE__ */ new Date()).getFullYear(), O = [
      {
        label: "Asking Price",
        values: h.map((E) => {
          const Q = ae && Number(E.asking_price) === D;
          return `<strong>${he(E.asking_price)}</strong>${Q ? '<span class="cmp-winner">Lowest Price</span>' : ""}`;
        }),
        raw: h.map((E) => String(E.asking_price))
      },
      {
        label: "Negotiability",
        values: h.map((E) => E.negotiable ? "Negotiable" : "Fixed price"),
        raw: h.map((E) => String(!!E.negotiable))
      },
      {
        label: "Model Year",
        values: h.map((E) => {
          const Q = I && Number(E.vehicle.year) === K;
          return `${c(E.vehicle.year)}${Q ? '<span class="cmp-winner">Newest</span>' : ""}`;
        }),
        raw: h.map((E) => String(E.vehicle.year))
      },
      {
        label: "Odometer",
        values: h.map((E) => {
          const Q = $ && Number(E.vehicle.odometer_km) === q;
          return `${Nt(E.vehicle.odometer_km)}${Q ? '<span class="cmp-winner">Lowest Km</span>' : ""}`;
        }),
        raw: h.map((E) => String(E.vehicle.odometer_km))
      },
      {
        label: "Avg. Annual Usage",
        values: h.map((E) => {
          const Q = Math.max(1, L - Number(E.vehicle.year));
          return `${Nt(Math.round(Number(E.vehicle.odometer_km) / Q))} / yr`;
        }),
        raw: h.map((E) => String(Math.round(Number(E.vehicle.odometer_km) / Math.max(1, L - Number(E.vehicle.year)))))
      },
      {
        label: "Engine / Displacement",
        values: h.map((E) => {
          const Q = Bd(E.vehicle.engine_spec), V = h.length > 1 && Q !== null && T !== null && Q === T && new Set(w).size > 1;
          return `${c(E.vehicle.engine_spec || "Not specified")}${V ? '<span class="cmp-winner">Largest CC</span>' : ""}`;
        }),
        raw: h.map((E) => String(E.vehicle.engine_spec || ""))
      },
      {
        label: "Fuel & Gearbox",
        values: h.map((E) => `${c(E.vehicle.fuel_type)} · ${c(E.vehicle.transmission)}`),
        raw: h.map((E) => `${E.vehicle.fuel_type}|${E.vehicle.transmission}`)
      },
      {
        label: "Color Finish",
        values: h.map((E) => c(E.vehicle.color || "Not specified")),
        raw: h.map((E) => String(E.vehicle.color || ""))
      },
      {
        label: "Location",
        values: h.map((E) => `${c(E.vehicle.city || "India")}${E.vehicle.state ? `, ${c(E.vehicle.state)}` : ""}`),
        raw: h.map((E) => `${E.vehicle.city}|${E.vehicle.state}`)
      },
      {
        label: "Approved PPI Verdict",
        values: h.map(
          (E) => E.approved_inspection ? `${ze(`PPI ${E.approved_inspection.recommendation}`, E.approved_inspection.recommendation === "BUY" ? "success" : "warn", "✓")} <div class="small-text muted" style="margin-top:4px;">${c(E.approved_inspection.report_date)}</div>` : '<span class="muted">No approved PPI yet</span>'
        ),
        raw: h.map((E) => {
          var Q;
          return ((Q = E.approved_inspection) == null ? void 0 : Q.recommendation) || "none";
        })
      },
      {
        label: "Listing Completeness",
        values: h.map((E) => {
          var te;
          const Q = (te = E.completeness) == null ? void 0 : te.completeness_score;
          if (Q == null) return "—";
          const V = h.length > 1 && Number(Q) === M && new Set(h.map((Ce) => {
            var ge;
            return (ge = Ce.completeness) == null ? void 0 : ge.completeness_score;
          })).size > 1;
          return `${Q} / 100${V ? '<span class="cmp-winner">Most Complete</span>' : ""}`;
        }),
        raw: h.map((E) => {
          var Q;
          return String(((Q = E.completeness) == null ? void 0 : Q.completeness_score) ?? "");
        })
      },
      {
        label: "Document Review",
        values: h.map(
          (E) => ze(E.document_review_state.replaceAll("_", " "), E.document_review_state === "reviewed" ? "success" : "warn", "•")
        ),
        raw: h.map((E) => E.document_review_state)
      },
      {
        label: "Seller & Trust Badges",
        values: h.map((E) => {
          var Q, V, te;
          return `
          <div><strong>${c(((Q = E.seller) == null ? void 0 : Q.display_name) || "Seller")}</strong> <span class="small-text muted">(${c((((V = E.seller) == null ? void 0 : V.seller_type) || "").replaceAll("_", " "))})</span></div>
          <div class="flex-row" style="margin-top:6px;">${gu(((te = E.seller) == null ? void 0 : te.verified_badges) || [])}</div>
        `;
        }),
        raw: h.map((E) => {
          var Q, V;
          return `${(Q = E.seller) == null ? void 0 : Q.display_name}|${(((V = E.seller) == null ? void 0 : V.verified_badges) || []).join(",")}`;
        })
      },
      {
        label: "Lifecycle Actions",
        values: h.map((E) => `
          <div class="flex-row">
            <a href="/listings/${E.id}" data-link class="btn btn-primary btn-sm">Inspect →</a>
            <a href="/parts?vehicle_category=bike&make=${encodeURIComponent(E.vehicle.make)}&model=${encodeURIComponent(E.vehicle.model)}&year=${E.vehicle.year}" data-link class="btn btn-secondary btn-sm">Parts</a>
          </div>
        `),
        raw: h.map((E) => String(E.id)),
        alwaysShow: !0
      }
    ], ee = f ? O.filter((E) => E.alwaysShow || new Set(E.raw).size > 1) : O;
    d.innerHTML = `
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
      (E) => {
        const Q = Number(b[E]) || 0, V = new Set(
          b.map((te, Ce) => Ce === E ? 0 : Number(te)).filter((te) => te > 0)
        );
        return `
            <div class="field">
              <div class="flex-between" style="margin-bottom:4px;">
                <label for="cmp-slot-${E}" style="margin:0;">Motorcycle Slot ${E + 1}${E === 2 ? " (Optional)" : ""}</label>
                ${Q ? `<button type="button" class="btn btn-ghost btn-sm cmp-slot-clear" data-slot="${E}" style="padding:2px 6px;font-size:11px;">Clear</button>` : ""}
              </div>
              <select id="cmp-slot-${E}" class="cmp-slot-select" data-slot="${E}">
                <option value="">— Select motorcycle —</option>
                ${l.map(
          (te) => `
                  <option value="${te.id}" ${Q === te.id ? "selected" : ""} ${V.has(te.id) ? "disabled" : ""}>
                    ${c(te.vehicle.year)} ${c(te.vehicle.make)} ${c(te.vehicle.model)} (${he(te.asking_price)})${V.has(te.id) ? " — already selected" : ""}
                  </option>`
        ).join("")}
              </select>
            </div>`;
      }
    ).join("")}
        </div>
      </div>

      ${h.length < 2 ? Ot(
      h.length === 0 ? "Select two motorcycles to compare." : "Select one more motorcycle to compare.",
      h.length === 0 ? "Choose two different motorcycles from the dropdowns above to view their side-by-side specification comparison." : "Pick a second motorcycle in another slot to display the full comparison matrix."
    ) : `
        <div class="compare-matrix-wrap section-block">
          <table class="compare-table">
            <thead>
              <tr>
                <th class="cmp-metric-col">Specification</th>
                ${h.map((E) => {
      var te, Ce;
      const Q = E.vehicle;
      return `
                      <th class="compare-bike-head">
                        <div class="compare-bike-photo">${(Ce = (te = E.gallery) == null ? void 0 : te[0]) != null && Ce.url ? `<img src="${c(E.gallery[0].url)}" alt="${c(Q.year + " " + Q.make + " " + Q.model)}" loading="lazy" decoding="async" />` : Nr()}</div>
                        <div class="flex-between" style="align-items:flex-start;">
                          <div>
                            <div class="small-text" style="color:var(--accent);font-weight:800;letter-spacing:0.12em;text-transform:uppercase;">${c(Q.make)} · ${c(Q.year)}</div>
                            <a href="/listings/${E.id}" data-link style="font-size:17px;font-weight:800;color:#ffffff;text-transform:uppercase;">${c(Q.model)}</a>
                            <div class="small-text muted">${c(Q.variant || "")}</div>
                          </div>
                          <button type="button" class="btn btn-ghost btn-sm cmp-remove-btn" data-id="${E.id}" title="Remove from comparison">✕</button>
                        </div>
                      </th>`;
    }).join("")}
              </tr>
            </thead>
            <tbody>
              ${ee.map((E) => `
                    <tr class="${new Set(E.raw).size > 1 ? "cmp-row-diff" : ""}">
                      <td class="cmp-metric-col">${c(E.label)}</td>
                      ${E.values.map((V) => `<td class="tabular">${V}</td>`).join("")}
                    </tr>`).join("")}
            </tbody>
          </table>
        </div>

        ${Mm(h)}
      `}
    `, (H = document.getElementById("cmp-diff-toggle")) == null || H.addEventListener("change", (E) => {
      f = E.target.checked, v();
    }), d.querySelectorAll(".cmp-slot-select").forEach((E) => {
      E.addEventListener("change", () => {
        const Q = [];
        d.querySelectorAll(".cmp-slot-select").forEach((V) => {
          const te = Number(V.value);
          te && !Q.includes(te) && Q.push(te);
        }), vr(Q), v();
      });
    }), d.querySelectorAll(".cmp-slot-clear").forEach((E) => {
      E.addEventListener("click", () => {
        const Q = Number(E.dataset.slot), V = d.querySelector(`.cmp-slot-select[data-slot="${Q}"]`);
        V && (V.value = "");
        const te = [];
        d.querySelectorAll(".cmp-slot-select").forEach((Ce) => {
          const ge = Number(Ce.value);
          ge && !te.includes(ge) && te.push(ge);
        }), vr(te), v();
      });
    }), d.querySelectorAll(".cmp-remove-btn").forEach((E) => {
      E.addEventListener("click", () => {
        const Q = Number(E.dataset.id);
        vr(vn().filter((V) => V !== Q)), v();
      });
    });
  };
  (x = document.getElementById("cmp-clear-btn")) == null || x.addEventListener("click", () => {
    wm(), v();
  }), v();
}
async function Pm(i) {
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
  const d = async () => {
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
                  <td>${ut(m.listing_state)}</td>
                  <td>${ut(m.document_review_state)}</td>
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
            }), G(`Listing updated to ${m.dataset.state}.`, "success"), d();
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
    dt("Submit Motorcycle Listing (Requires Admin Review)", `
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
        <div class="field"><label>City</label><input name="city" value="${c(fe.user.city || "Pune")}" required/></div>
        <div class="field"><label>State</label><input name="state" value="${c(fe.user.state || "Maharashtra")}" required/></div>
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
            const o = [], v = [], x = l.querySelector("#lst-photo").files[0], g = l.querySelector("#lst-priv").files[0];
            x && o.push((await Vn(x, "public_listing", "listing")).file.id), g && v.push((await Vn(g, "private_doc", "listing")).file.id);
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
                private_doc_file_ids: v
              }
            });
            at(), G(`Listing #${b.listing.id} submitted (${b.listing.listing_state})!`, "success"), d();
          } catch (o) {
            G(o.message, "error");
          }
        });
      });
    });
  }), await d();
}
async function Nm(i) {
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
      <div class="field"><label>Seller Location</label><input name="location" required value="${c(fe.user.city || "Pune")}"/></div>
      <div class="field" style="justify-content:center;"><label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="is_safety_critical" style="width:auto;"/> Safety-Critical Part</label></div>
      <div class="field full"><button type="submit" class="btn btn-primary">Publish Spare Part Listing</button></div>
    </form>
  `, document.getElementById("add-part-listing-form").addEventListener("submit", async (d) => {
    d.preventDefault(), await Ke(d.target, async () => {
      const l = new FormData(d.target);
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
        }), G("Part listing published!", "success"), d.target.reset();
      } catch (f) {
        G(f.message, "error");
      }
    });
  });
}
async function jm(i) {
  if (!St("inspector", "garage_partner", "admin")) {
    i.innerHTML = ns("inspector, garage_partner, or admin");
    return;
  }
  let d;
  try {
    d = await J("/api/inspections/bookings?scope=assigned");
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
          ${d.bookings.map(
    (f) => `
            <tr>
              <td>#${f.id}</td>
              <td>${c(f.year)} ${c(f.make)} ${c(f.model)}</td>
              <td>${c(f.location)}</td>
              <td>${ut(f.acceptance_state || "assigned")}</td>
              <td>${ut(f.status)}</td>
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
        <div class="field"><label>Workshop Name</label><input name="workshop_name" required value="${c(fe.profiles.garage_partner ? fe.profiles.garage_partner.workshop_name : fe.user.full_name)}"/></div>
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
async function Tm(i) {
  if (!St("admin")) {
    i.innerHTML = ns("admin");
    return;
  }
  let d = "listings";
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
      if (d === "listings") {
        const o = await J("/api/admin/listings");
        m.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Listing</th><th>Seller</th><th>Price</th><th>State</th><th>Docs</th><th>Actions</th></tr></thead>
              <tbody>
                ${o.items.map(
          (v) => `
                  <tr>
                    <td><a href="/listings/${v.id}" data-link>#${v.id} ${c(v.vehicle.year)} ${c(v.vehicle.make)} ${c(v.vehicle.model)}</a></td>
                    <td>${c(v.seller.display_name)}</td>
                    <td class="tabular">${he(v.asking_price)}</td>
                    <td>${ut(v.listing_state)}</td>
                    <td>${ut(v.document_review_state)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-lst-btn" data-id="${v.id}" data-state="approved" data-doc="reviewed">Approve + Docs Reviewed</button>
                      <button type="button" class="btn btn-danger btn-sm adm-lst-btn" data-id="${v.id}" data-state="rejected" data-doc="flagged">Reject</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-lst-btn" data-id="${v.id}" data-state="paused">Pause</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, m.querySelectorAll(".adm-lst-btn").forEach((v) => {
          v.addEventListener("click", async () => {
            try {
              await J(`/api/listings/${v.dataset.id}/moderate`, {
                method: "PATCH",
                body: {
                  listing_state: v.dataset.state,
                  document_review_state: v.dataset.doc || null,
                  review_notes: `Admin set state=${v.dataset.state}`
                }
              }), G(`Listing #${v.dataset.id} -> ${v.dataset.state}`, "success"), await l(), f();
            } catch (x) {
              G(x.message, "error");
            }
          });
        });
      } else if (d === "inspections") {
        const [o, v] = await Promise.all([
          J("/api/inspections/bookings?scope=all"),
          J("/api/inspections/workforce")
        ]), x = [
          ...v.inspectors.map((g) => ({ id: g.id, type: "inspector", label: `[Inspector] ${g.full_name} (${g.city || "Any"})` })),
          ...v.garage_partners.map((g) => ({ id: g.id, type: "garage_partner", label: `[Garage] ${g.workshop_name} (${g.city || "Any"})` }))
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
                    <td>${ut(g.status)}</td>
                    <td>
                      <div class="flex-row">
                        <select class="wf-select" data-bid="${g.id}" aria-label="Select assignee for booking #${g.id}">
                          ${x.map((b) => {
            const h = Number(g.assignee_user_id) === Number(b.id) && g.assignee_type === b.type;
            return `<option value="${b.id}:${b.type}" ${h ? "selected" : ""}>${c(b.label)}</option>`;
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
              const [h, A] = b.value.split(":");
              try {
                await J(`/api/inspections/bookings/${g.dataset.bid}/assign`, {
                  method: "POST",
                  body: { assignee_user_id: Number(h), assignee_type: A }
                }), G(`Booking #${g.dataset.bid} assigned!`, "success"), f();
              } catch (_) {
                G(_.message, "error");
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
      } else if (d === "verifications") {
        const o = await J("/api/admin/verifications");
        m.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Badge Type</th><th>Evidence</th><th>Status</th><th>Decision</th></tr></thead>
              <tbody>
                ${o.verifications.map(
          (v) => `
                  <tr>
                    <td><strong>${c(v.user_name)}</strong><div class="small-text muted">${c(v.user_email)}</div></td>
                    <td>${ze(v.badge_type.replaceAll("_", " "), "info", "•")}</td>
                    <td class="small-text">${c(v.evidence_note || "")} ${v.evidence_url ? `<a href="${c(v.evidence_url)}" target="_blank">[File]</a>` : ""}</td>
                    <td>${ut(v.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-ver-btn" data-id="${v.id}" data-status="approved">Approve</button>
                      <button type="button" class="btn btn-danger btn-sm adm-ver-btn" data-id="${v.id}" data-status="rejected">Reject</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, m.querySelectorAll(".adm-ver-btn").forEach((v) => {
          v.addEventListener("click", async () => {
            try {
              await J(`/api/admin/verifications/${v.dataset.id}`, {
                method: "PATCH",
                body: { status: v.dataset.status, review_notes: `Reviewed by admin (${v.dataset.status})` }
              }), G("Verification decision saved!", "success"), await l(), f();
            } catch (x) {
              G(x.message, "error");
            }
          });
        });
      } else if (d === "users") {
        const o = await J("/api/admin/users");
        m.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Roles</th><th>Verified Badges</th><th>Manage Roles</th></tr></thead>
              <tbody>
                ${o.users.map(
          (v) => `
                  <tr>
                    <td><strong>${c(v.full_name)}</strong><div class="small-text muted">${c(v.email)}</div></td>
                    <td>${v.roles.map((x) => ze(x, "info", "•")).join(" ")}</td>
                    <td>${v.verified_badges.map((x) => ze(x, "success", "✓")).join(" ") || "—"}</td>
                    <td>
                      <button type="button" class="btn btn-secondary btn-sm adm-role-btn" data-uid="${v.id}" data-roles="${c(v.roles.join(","))}" data-active="${v.is_active}">Edit Roles</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, m.querySelectorAll(".adm-role-btn").forEach((v) => {
          v.addEventListener("click", () => {
            const x = v.dataset.roles.split(","), g = ["customer", "individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin"];
            dt(`Manage Roles for User #${v.dataset.uid}`, `
              <form id="adm-role-form" class="stack">
                ${g.map(
              (b) => `<label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="roles" value="${b}" ${x.includes(b) ? "checked" : ""} style="width:auto;"/> ${b}</label>`
            ).join("")}
                <label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="is_active" ${v.dataset.active === "true" ? "checked" : ""} style="width:auto;"/> Account Active</label>
                <button type="submit" class="btn btn-primary btn-sm">Save Roles</button>
              </form>
            `, (b) => {
              b.querySelector("#adm-role-form").addEventListener("submit", async (h) => {
                h.preventDefault(), await Ke(h.target, async () => {
                  const A = Array.from(b.querySelectorAll('input[name="roles"]:checked')).map((y) => y.value), _ = b.querySelector('input[name="is_active"]').checked;
                  try {
                    await J(`/api/admin/users/${v.dataset.uid}/roles`, {
                      method: "PATCH",
                      body: { roles: A, is_active: _ }
                    }), at(), G("User roles updated!", "success"), f();
                  } catch (y) {
                    G(y.message, "error");
                  }
                });
              });
            });
          });
        });
      } else if (d === "complaints") {
        const o = await J("/api/admin/complaints");
        m.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>ID &amp; Target</th><th>Reporter</th><th>Reason &amp; Details</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${o.complaints.map(
          (v) => `
                  <tr>
                    <td>#${v.id} (${c(v.target_type)} #${v.target_id})</td>
                    <td>${c(v.reporter_name)}</td>
                    <td><strong>${c(v.reason)}</strong><div class="small-text muted">${c(v.details)}</div></td>
                    <td>${ut(v.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-comp-btn" data-id="${v.id}" data-status="resolved">Resolve</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-comp-btn" data-id="${v.id}" data-status="dismissed">Dismiss</button>
                    </td>
                  </tr>`
        ).join("") || '<tr><td colspan="5" class="muted">No complaints filed.</td></tr>'}
              </tbody>
            </table>
          </div>`, m.querySelectorAll(".adm-comp-btn").forEach((v) => {
          v.addEventListener("click", async () => {
            try {
              await J(`/api/admin/complaints/${v.dataset.id}`, {
                method: "PATCH",
                body: { status: v.dataset.status, resolution_notes: `Admin marked ${v.dataset.status}` }
              }), G("Complaint updated!", "success"), await l(), f();
            } catch (x) {
              G(x.message, "error");
            }
          });
        });
      } else if (d === "settings") {
        const [o, v] = await Promise.all([J("/api/admin/settings"), J("/api/orders?scope=all")]), x = Object.fromEntries(o.settings.map((g) => [g.key, g.value]));
        m.innerHTML = `
          <form id="adm-settings-form" class="card form-grid section-block">
            <h2 class="h3 full">Configurable Prototype Pricing &amp; Commission Rates</h2>
            <div class="field"><label>Platform Title</label><input name="platform_title" value="${c(x.platform_title || "")}" /></div>
            <div class="field"><label>Bike PPI Fee (₹)</label><input name="inspection_fee_bike" type="number" value="${c(x.inspection_fee_bike || 699)}" /></div>
            <div class="field"><label>Parts Commission Rate (0-0.5)</label><input name="parts_commission_rate" type="number" step="0.01" value="${c(x.parts_commission_rate || 0.05)}" /></div>
            <div class="field"><label>Inspection Commission Rate (0-0.5)</label><input name="inspection_commission_rate" type="number" step="0.01" value="${c(x.inspection_commission_rate || 0.15)}" /></div>
            <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Save Configuration</button></div>
          </form>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Simulated Order</th><th>Gross</th><th>Commission</th><th>Settlement</th><th>Action</th></tr></thead>
              <tbody>
                ${v.orders.map(
          (g) => `
                  <tr>
                    <td>#${g.id} • ${c(g.item_summary)}</td>
                    <td class="tabular">${he(g.total_amount)}</td>
                    <td class="tabular">${he(g.commission_amount)} (${Math.round(g.commission_rate * 100)}%)</td>
                    <td>${g.commission_record ? ut(g.commission_record.settlement_status) : "—"}</td>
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
              }), await fr(), G("Platform settings updated!", "success");
            } catch (h) {
              G(h.message, "error");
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
      } else if (d === "audit") {
        const o = await J("/api/admin/audit-logs");
        m.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Target</th><th>Metadata</th></tr></thead>
              <tbody>
                ${o.audit_logs.map(
          (v) => `
                  <tr>
                    <td class="small-text">${fn(v.created_at)}</td>
                    <td>${c(v.actor_name || "System")} (${c(v.actor_role || "")})</td>
                    <td><code>${c(v.action)}</code></td>
                    <td>${c(v.target_type)} ${v.target_id ? `#${v.target_id}` : ""}</td>
                    <td class="small-text muted">${c(JSON.stringify(v.metadata))}</td>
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
      i.querySelectorAll(".tab-btn").forEach((o) => o.classList.remove("active")), m.classList.add("active"), d = m.dataset.tab, f();
    });
  }), await l(), await f();
}
const Im = Array.from({ length: 22 }, (i, d) => 2026 - d), Rm = [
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
], Am = [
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
], Dm = [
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
], Bm = [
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
function Om() {
  const i = (d) => new Date(Date.now() - d * 864e5).toISOString().slice(0, 10);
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
function tn(i, d, l = d) {
  if (!i) return;
  const f = String(d ?? "");
  if (f && !Array.from(i.options).some((m) => m.value === f)) {
    const m = document.createElement("option");
    m.value = f, m.textContent = l || f, i.appendChild(m);
  }
  i.value = f;
}
async function Fm(i) {
  if (!fe.user) {
    i.innerHTML = Ot(
      "Sign in to access My Garage",
      "Manage your motorcycles, service records, maintenance reminders, fuel/repair expenses, RC/Insurance/PUC documents, and shareable resale summaries.",
      `<a href="${c(nn())}" data-link class="btn btn-primary">Sign In / Register</a>`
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
  let d = null, l = !1;
  const f = async () => {
    var A, _;
    let o = [];
    try {
      o = (await J("/api/listings?category=bike&page_size=100")).items || [];
    } catch {
      o = [];
    }
    const v = [
      ...o.map((y) => ({
        make: y.vehicle.make,
        model: y.vehicle.model,
        variant: y.vehicle.variant || "",
        engine_spec: y.vehicle.engine_spec || "",
        fuel_type: y.vehicle.fuel_type || "Petrol",
        transmission: y.vehicle.transmission || "Manual",
        city: y.vehicle.city || ""
      })),
      ...Bm
    ], x = [
      .../* @__PURE__ */ new Set([
        ...Dm,
        ...v.map((y) => y.city).filter(Boolean),
        ...(A = fe.user) != null && A.city ? [fe.user.city] : []
      ])
    ].sort((y, D) => y.localeCompare(D)), g = x.includes((_ = fe.user) == null ? void 0 : _.city) ? fe.user.city : "Pune", b = [...new Set(v.map((y) => y.engine_spec).filter(Boolean))].sort((y, D) => y.localeCompare(D)), h = Om();
    dt(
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
            ${Im.map((y) => `<option value="${y}" ${y === 2023 ? "selected" : ""}>${y}</option>`).join("")}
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
            ${Rm.map((y) => `<option value="${y.value}" ${y.value === 4500 ? "selected" : ""}>${c(y.label)}</option>`).join("")}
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
            ${x.map((y) => `<option value="${c(y)}" ${y === g ? "selected" : ""}>${c(y)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-price">Purchase Price (₹, optional)</label>
          <select id="gv-price" name="purchase_price">
            <option value="">-- Optional: Select Purchase Price --</option>
            ${Am.map((y, D) => {
        const q = D === 0 ? `Under ₹1,00,000 (~${he(y)})` : he(y);
        return `<option value="${y}">${c(q)}</option>`;
      }).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-pdate">Purchase Date (optional)</label>
          <select id="gv-pdate" name="purchase_date">
            <option value="">-- Optional: Select Purchase Date --</option>
            ${h.map((y) => `<option value="${c(y.value)}">${c(y.label)}</option>`).join("")}
          </select>
        </div>
        <div class="field full"><label for="gv-nick">Nickname (optional)</label><input id="gv-nick" name="nickname" placeholder="e.g. Weekend Canyon Bike" /></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Add Motorcycle &amp; Generate Smart Reminders</button></div>
      </form>
      `,
      (y) => {
        const D = y.querySelector("#gv-import-listing"), q = y.querySelector("#gv-make"), K = y.querySelector("#gv-model"), ae = y.querySelector("#gv-variant"), $ = y.querySelector("#gv-engine"), I = y.querySelector("#gv-year"), w = y.querySelector("#gv-odo"), T = y.querySelector("#gv-fuel"), M = y.querySelector("#gv-trans"), L = y.querySelector("#gv-city"), O = y.querySelector("#gv-price"), ee = () => {
          const V = q.value, te = K.value, Ce = v.filter((W) => W.make === V && W.model === te), ge = [...new Set(Ce.map((W) => W.variant).filter(Boolean))].sort((W, oe) => W.localeCompare(oe));
          ae.innerHTML = [
            '<option value="">-- Any / Standard Variant --</option>',
            ...ge.map((W) => `<option value="${c(W)}">${c(W)}</option>`)
          ].join(""), ge.length && (ae.value = ge[0]);
          const de = Ce[0];
          de != null && de.engine_spec && tn($, de.engine_spec), de != null && de.fuel_type && tn(T, de.fuel_type), de != null && de.transmission && tn(M, de.transmission);
        }, H = () => {
          const V = q.value, te = [...new Set(v.filter((Ce) => Ce.make === V).map((Ce) => Ce.model))].sort((Ce, ge) => Ce.localeCompare(ge));
          K.innerHTML = te.map((Ce) => `<option value="${c(Ce)}">${c(Ce)}</option>`).join(""), V === "KTM" && te.includes("390 Duke") ? K.value = "390 Duke" : te.length && (K.value = te[0]), ee();
        }, E = [...new Set(v.map((V) => V.make))].sort((V, te) => V.localeCompare(te));
        q.innerHTML = E.map((V) => `<option value="${c(V)}">${c(V)}</option>`).join(""), q.value = E.includes("KTM") ? "KTM" : E[0] || "", H(), q.addEventListener("change", () => {
          D && (D.value = ""), H();
        }), K.addEventListener("change", () => {
          D && (D.value = ""), ee();
        }), [ae, $, I, T, M, L].forEach((V) => {
          V.addEventListener("change", () => {
            D && (D.value = "");
          });
        }), D && D.addEventListener("change", () => {
          const V = D.selectedOptions[0];
          !V || !V.value || (tn(q, V.dataset.make || ""), H(), tn(K, V.dataset.model || ""), ee(), V.dataset.variant && tn(ae, V.dataset.variant), V.dataset.year && tn(I, V.dataset.year), V.dataset.odo && tn(w, V.dataset.odo, `${Number(V.dataset.odo).toLocaleString("en-IN")} km (Listing Odometer)`), V.dataset.fuel && tn(T, V.dataset.fuel), V.dataset.trans && tn(M, V.dataset.trans), V.dataset.engine && tn($, V.dataset.engine), V.dataset.price && tn(O, V.dataset.price, `${he(V.dataset.price)} (Listing Price)`), V.dataset.city && tn(L, V.dataset.city));
        });
        const Q = y.querySelector("#add-gv-form");
        Q.addEventListener("submit", (V) => {
          V.preventDefault(), Ke(Q, async () => {
            const te = new FormData(Q), Ce = te.get("listing_id");
            try {
              d = (await J("/api/garage/vehicles", {
                method: "POST",
                body: Ce ? {
                  listing_id: Number(Ce),
                  current_odometer: Number(te.get("current_odometer")),
                  purchase_price: te.get("purchase_price") ? Number(te.get("purchase_price")) : null,
                  purchase_date: te.get("purchase_date") || null,
                  nickname: te.get("nickname") || null
                } : {
                  category: te.get("category"),
                  year: Number(te.get("year")),
                  make: te.get("make"),
                  model: te.get("model"),
                  variant: te.get("variant") || null,
                  engine_spec: te.get("engine_spec") || null,
                  current_odometer: Number(te.get("current_odometer")),
                  fuel_type: te.get("fuel_type"),
                  transmission: te.get("transmission"),
                  city: te.get("city") || null,
                  purchase_price: te.get("purchase_price") ? Number(te.get("purchase_price")) : null,
                  purchase_date: te.get("purchase_date") || null,
                  nickname: te.get("nickname") || null
                }
              })).garage_vehicle.id, at(), G("Motorcycle added with smart maintenance reminders!", "success"), m();
            } catch (ge) {
              G(ge.message, "error");
            }
          });
        });
      }
    );
  }, m = async () => {
    var v, x, g;
    const o = document.getElementById("garage-root");
    try {
      const b = await J("/api/garage/vehicles");
      if (!b.vehicles.length) {
        o.innerHTML = Ot(
          "Your garage is empty",
          "Add a motorcycle you own or import any platform bike to track services, reminders, expenses, and documents.",
          '<button type="button" id="btn-empty-add-gv" class="btn btn-primary btn-sm">+ Add Motorcycle to Garage</button>'
        ), (v = o.querySelector("#btn-empty-add-gv")) == null || v.addEventListener("click", f);
        return;
      }
      (!d || !b.vehicles.some(($) => $.garage_vehicle.id === d)) && (d = b.vehicles[0].garage_vehicle.id);
      const h = b.vehicles.find(($) => $.garage_vehicle.id === d), A = h.garage_vehicle, _ = h.vehicle, y = h.ownership_cost, D = h.health_summary, q = A.share_token ? `${window.location.origin}/garage/shared/${A.share_token}` : "", K = l ? h.expenses : h.expenses.slice(0, 5), ae = fe.publicSettings.inspection_fee_bike || 699;
      o.innerHTML = `
        <div class="flex-row section-block">
          ${b.vehicles.map(($) => {
        const I = $.garage_vehicle, w = $.vehicle;
        return `<button type="button" class="btn ${I.id === d ? "btn-primary" : "btn-secondary"} btn-sm garage-tab" data-id="${I.id}">
                ${c(I.nickname || `${w.year} ${w.make} ${w.model}`)}
              </button>`;
      }).join("")}
        </div>

        <div class="card section-block">
          <div class="flex-between">
            <div>
              <h2 class="h2">${c(_.year)} ${c(_.make)} ${c(_.model)} ${c(_.variant || "")}</h2>
              <p class="small-text muted tabular">
                Odometer: ${Nt(A.current_odometer)} • ${c(_.fuel_type)} • ${c(_.transmission)}
                ${_.engine_spec ? ` • ${c(_.engine_spec)}` : ""}
                • Source: ${c(A.acquired_source)}
              </p>
              ${A.notes ? `<p class="small-text muted" style="margin:4px 0 0;">${c(A.notes)}</p>` : ""}
            </div>
            <div class="flex-row">
              ${ut(D.status)}
              <a href="/parts?garage_vehicle_id=${A.id}" data-link class="btn btn-primary btn-sm">⚙ Compatible Parts</a>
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
              <div class="kpi-value">${D.overdue_reminders + D.due_soon_reminders + D.expiring_or_expired_docs}</div>
            </div>
          </div>

          <div class="alert ${A.share_enabled ? "alert-info" : ""} small-text flex-between" style="margin-top:14px;">
            ${A.share_enabled && A.share_token ? `
              <div>
                <strong>Sanitized Resale Summary Active:</strong>
                <a href="/garage/shared/${c(A.share_token)}" data-link>/garage/shared/${c(A.share_token)}</a>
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
            ${h.services.length ? `
              <div class="stack">
                ${h.services.map(
        ($) => `
                  <div style="border-top:1px solid var(--border);padding-top:8px;">
                    <div class="flex-between">
                      <strong>${fn($.service_date)} • ${c($.workshop_name)}</strong>
                      <div class="flex-row">
                        ${ze($.record_source === "provider_verified" ? "Provider Verified" : "User Entered", $.record_source === "provider_verified" ? "success" : "info", $.record_source === "provider_verified" ? "✓" : "✎")}
                        <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="services" data-id="${$.id}" title="Delete service record">✕</button>
                      </div>
                    </div>
                    <div class="small-text">${c($.work_performed)}</div>
                    <div class="small-text muted tabular">
                      ${Nt($.odometer_km)} • Cost: ${he($.total_cost)}
                      ${$.attachment_url ? ` • <a href="${c($.attachment_url)}" target="_blank">📎 Bill</a>` : ""}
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
            ${h.reminders.length ? `
              <div class="stack">
                ${h.reminders.map(
        ($) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                    <div>
                      <strong>${c($.title)}</strong>
                      <div class="small-text muted">
                        ${$.due_date ? `Due: ${fn($.due_date)}` : ""}
                        ${$.due_odometer ? `• ${Nt($.due_odometer)}` : ""}
                        (${c($.source)})
                      </div>
                    </div>
                    <div class="flex-row">
                      ${ut($.computed_status)}
                      ${$.computed_status !== "completed" ? `<button type="button" class="btn btn-ghost btn-sm toggle-rem-btn" data-id="${$.id}" data-next="completed">Done</button>` : `<button type="button" class="btn btn-ghost btn-sm toggle-rem-btn" data-id="${$.id}" data-next="upcoming">Reopen</button>`}
                      <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="reminders" data-id="${$.id}" title="Delete reminder">✕</button>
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
            ${Sm(y.expense_by_category)}
            <div class="stack" style="margin-top:10px;">
              ${K.map(
        ($) => `
                <div class="flex-between small-text" style="border-top:1px solid var(--border);padding-top:6px;">
                  <span>
                    ${fn($.expense_date)} • <strong>${c($.category)}</strong>
                    ${$.description ? ` — ${c($.description)}` : ""}
                    ${$.attachment_url ? ` <a href="${c($.attachment_url)}" target="_blank">[Receipt]</a>` : ""}
                  </span>
                  <div class="flex-row">
                    <strong class="tabular">${he($.amount)}</strong>
                    <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="expenses" data-id="${$.id}" title="Delete expense">✕</button>
                  </div>
                </div>`
      ).join("")}
            </div>
            ${h.expenses.length > 5 ? `
              <button type="button" id="btn-toggle-expenses" class="btn btn-ghost btn-sm" style="margin-top:8px;">
                ${l ? "Show Recent 5" : `Show All ${h.expenses.length} Expenses`}
              </button>` : ""}
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="h3">Documents &amp; Expiry Manager (Access-Controlled)</h3>
              <button type="button" id="btn-add-doc" class="btn btn-secondary btn-sm">+ Add Document</button>
            </div>
            <p class="small-text muted">RC, Insurance, PUC &amp; bills stay strictly private to your account.</p>
            ${h.documents.length ? `
              <div class="stack">
                ${h.documents.map(
        ($) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                    <div>
                      <strong>[${c($.doc_type.toUpperCase())}] ${c($.title)}</strong>
                      <div class="small-text muted">Ref: ${c($.doc_number_masked || "—")} • Expiry: ${fn($.expiry_date)}</div>
                    </div>
                    <div class="flex-row">
                      ${ut($.expiry_status)}
                      ${$.file_url ? `<a href="${c($.file_url)}" target="_blank" class="btn btn-ghost btn-sm">Open</a>` : ""}
                      <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="documents" data-id="${$.id}" title="Delete document">✕</button>
                    </div>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No documents stored yet.</p>'}

            <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;"/>
            <div class="card-header">
              <h3 class="h3">Parts Replacement Tracker</h3>
              <button type="button" id="btn-add-replacement" class="btn btn-secondary btn-sm">+ Log Part</button>
            </div>
            ${h.replacements.length ? `
              <div class="stack small-text">
                ${h.replacements.map(
        ($) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:6px;">
                    <span>
                      ${fn($.replaced_date)} • <strong>${c($.part_name)}</strong> (${c($.part_type)})
                      ${$.brand ? ` • ${c($.brand)}` : ""}
                    </span>
                    <div class="flex-row">
                      <span class="tabular">${he($.cost)}</span>
                      <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="replacements" data-id="${$.id}" title="Delete replacement">✕</button>
                    </div>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No part replacements tracked yet.</p>'}
          </div>
        </div>
      `, o.querySelectorAll(".garage-tab").forEach(($) => {
        $.addEventListener("click", () => {
          d = Number($.dataset.id), l = !1, m();
        });
      }), (x = document.getElementById("btn-toggle-expenses")) == null || x.addEventListener("click", () => {
        l = !l, m();
      }), o.querySelectorAll(".toggle-rem-btn").forEach(($) => {
        $.addEventListener("click", async () => {
          try {
            await J(`/api/garage/reminders/${$.dataset.id}`, {
              method: "PATCH",
              body: { status: $.dataset.next }
            }), G(`Reminder marked ${$.dataset.next}!`, "success"), m();
          } catch (I) {
            G(I.message, "error");
          }
        });
      }), o.querySelectorAll(".del-rec-btn").forEach(($) => {
        $.addEventListener("click", async () => {
          try {
            await J(`/api/garage/${$.dataset.kind}/${$.dataset.id}`, { method: "DELETE" }), G("Record deleted.", "info"), m();
          } catch (I) {
            G(I.message, "error");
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
          const $ = await J(`/api/garage/vehicles/${A.id}/share?enabled=${!A.share_enabled}`, { method: "POST" });
          G($.share_enabled ? "Resale summary sharing enabled." : "Sharing disabled.", "success"), m();
        } catch ($) {
          G($.message, "error");
        }
      }), document.getElementById("btn-book-gv-ppi").addEventListener("click", () => {
        dt(
          "Book Garage Diagnostic Inspection (PPI / PDI)",
          `
          <div class="alert alert-demo small-text" style="margin-bottom:12px;">
            <strong>Simulated Checkout:</strong> Standard fee ${he(ae)} (Comprehensive ${he(Math.round(ae * 1.4))}).
          </div>
          <form id="gv-ppi-form" class="form-grid">
            <div class="field">
              <label>Package</label>
              <select name="package_type">
                <option value="ppi_standard">PPI Standard (${he(ae)})</option>
                <option value="ppi_comprehensive">PPI Comprehensive (${he(Math.round(ae * 1.4))})</option>
              </select>
            </div>
            <div class="field"><label>Preferred Date</label><input name="preferred_date" type="date" required value="${new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10)}" /></div>
            <div class="field full"><label>Inspection Location</label><input name="location" required value="${c(_.city || fe.user.city || "Pune")}" /></div>
            <div class="field"><label>Payment Method</label><select name="payment_method"><option value="simulated_upi">Simulated UPI</option><option value="simulated_card">Simulated Card</option><option value="simulated_netbanking">Simulated Netbanking</option></select></div>
            <div class="field full"><label>Focus Notes</label><textarea name="notes" placeholder="e.g. Pre-resale full health certification"></textarea></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Confirm Simulated Booking</button></div>
          </form>
          `,
          ($) => {
            const I = $.querySelector("#gv-ppi-form");
            I.addEventListener("submit", (w) => {
              w.preventDefault(), Ke(I, async () => {
                const T = new FormData(I);
                try {
                  const M = await J("/api/inspections/bookings", {
                    method: "POST",
                    body: {
                      garage_vehicle_id: A.id,
                      package_type: T.get("package_type"),
                      preferred_date: T.get("preferred_date"),
                      location: T.get("location"),
                      payment_method: T.get("payment_method"),
                      notes: T.get("notes") || null
                    }
                  });
                  at(), G(`Inspection Booking #${M.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${M.booking.id}`);
                } catch (M) {
                  G(M.message, "error");
                }
              });
            });
          }
        );
      }), document.getElementById("btn-edit-gv").addEventListener("click", () => {
        dt(
          "Edit Garage Motorcycle",
          `
          <form id="g-edit-form" class="form-grid">
            <div class="field"><label>Nickname</label><input name="nickname" value="${c(A.nickname || "")}" /></div>
            <div class="field"><label>Current Odometer (km)</label><input name="current_odometer" type="number" min="0" required value="${A.current_odometer}" /></div>
            <div class="field"><label>Purchase Price (₹)</label><input name="purchase_price" type="number" min="0" value="${A.purchase_price ?? ""}" /></div>
            <div class="field"><label>Purchase Date</label><input name="purchase_date" type="date" value="${c(A.purchase_date || "")}" /></div>
            <div class="field"><label>Color</label><input name="color" value="${c(_.color || "")}" /></div>
            <div class="field"><label>City</label><input name="city" value="${c(_.city || "")}" /></div>
            <div class="field full"><label>Notes</label><textarea name="notes">${c(A.notes || "")}</textarea></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Changes</button></div>
          </form>
          `,
          ($) => {
            const I = $.querySelector("#g-edit-form");
            I.addEventListener("submit", (w) => {
              w.preventDefault(), Ke(I, async () => {
                const T = new FormData(I);
                try {
                  await J(`/api/garage/vehicles/${A.id}`, {
                    method: "PATCH",
                    body: {
                      nickname: T.get("nickname") || null,
                      current_odometer: Number(T.get("current_odometer")),
                      purchase_price: T.get("purchase_price") ? Number(T.get("purchase_price")) : null,
                      purchase_date: T.get("purchase_date") || null,
                      color: T.get("color") || null,
                      city: T.get("city") || null,
                      notes: T.get("notes") || null
                    }
                  }), at(), G("Garage vehicle updated!", "success"), m();
                } catch (M) {
                  G(M.message, "error");
                }
              });
            });
          }
        );
      }), document.getElementById("btn-del-gv").addEventListener("click", () => {
        dt(
          "Remove Motorcycle from Garage",
          `
          <p>Are you sure you want to remove <strong>${c(_.year)} ${c(_.make)} ${c(_.model)}</strong> and all its associated service, reminder, expense, and document entries from My Garage?</p>
          <div class="flex-row" style="margin-top:16px;">
            <button type="button" id="confirm-del-gv" class="btn btn-danger btn-sm">Yes, Remove Vehicle</button>
            <button type="button" id="cancel-del-gv" class="btn btn-ghost btn-sm">Cancel</button>
          </div>
          `,
          ($) => {
            $.querySelector("#cancel-del-gv").addEventListener("click", at), $.querySelector("#confirm-del-gv").addEventListener("click", async () => {
              try {
                await J(`/api/garage/vehicles/${A.id}`, { method: "DELETE" }), d = null, at(), G("Vehicle removed from garage.", "info"), m();
              } catch (I) {
                G(I.message, "error");
              }
            });
          }
        );
      }), document.getElementById("btn-add-service").addEventListener("click", () => {
        dt("Log Service Record", `
          <form id="g-svc-form" class="form-grid">
            <div class="field"><label>Date</label><input name="service_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${A.current_odometer}"/></div>
            <div class="field"><label>Workshop Name</label><input name="workshop_name" required placeholder="e.g. Authorized Service / Local Garage"/></div>
            <div class="field"><label>Total Cost (₹)</label><input name="total_cost" type="number" required min="0" value="3500"/></div>
            <div class="field full"><label>Work Performed</label><textarea name="work_performed" required placeholder="Engine oil change, filter replacement, chain tension & brake cleaning"></textarea></div>
            <div class="field"><label>Replaced Part Name (optional)</label><input name="replaced_part_name" placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Part Type</label><select name="replaced_part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field full"><label>Service Bill Attachment (optional, private)</label><input id="svc-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Service Entry</button></div>
          </form>
        `, ($) => {
          const I = $.querySelector("#g-svc-form");
          I.addEventListener("submit", (w) => {
            w.preventDefault(), Ke(I, async () => {
              const T = new FormData(I), M = $.querySelector("#svc-file-input");
              try {
                let L = null;
                M.files && M.files[0] && (L = (await Vn(M.files[0], "garage_doc", "garage_vehicle", A.id)).file.id), await J(`/api/garage/vehicles/${A.id}/services`, {
                  method: "POST",
                  body: {
                    service_date: T.get("service_date"),
                    odometer_km: Number(T.get("odometer_km")),
                    workshop_name: T.get("workshop_name"),
                    work_performed: T.get("work_performed"),
                    total_cost: Number(T.get("total_cost")),
                    replaced_part_name: T.get("replaced_part_name") || null,
                    replaced_part_type: T.get("replaced_part_type"),
                    attachment_file_id: L
                  }
                }), at(), G("Service entry saved!", "success"), m();
              } catch (L) {
                G(L.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-expense").addEventListener("click", () => {
        dt("Log Vehicle Expense", `
          <form id="g-exp-form" class="form-grid">
            <div class="field"><label>Date</label><input name="expense_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Category</label><select name="category"><option value="fuel">Fuel</option><option value="repair">Repair</option><option value="maintenance">Maintenance</option><option value="insurance">Insurance</option><option value="accessory">Accessory</option><option value="tax_fee">Tax / Fee</option></select></div>
            <div class="field"><label>Amount (₹)</label><input name="amount" type="number" required min="1" value="1500"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" value="${A.current_odometer}"/></div>
            <div class="field full"><label>Description</label><input name="description" placeholder="e.g. Full tank petrol / Insurance renewal"/></div>
            <div class="field full"><label>Receipt Attachment (optional, private)</label><input id="exp-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Expense</button></div>
          </form>
        `, ($) => {
          const I = $.querySelector("#g-exp-form");
          I.addEventListener("submit", (w) => {
            w.preventDefault(), Ke(I, async () => {
              const T = new FormData(I), M = $.querySelector("#exp-file-input");
              try {
                let L = null;
                M.files && M.files[0] && (L = (await Vn(M.files[0], "garage_doc", "garage_vehicle", A.id)).file.id), await J(`/api/garage/vehicles/${A.id}/expenses`, {
                  method: "POST",
                  body: {
                    expense_date: T.get("expense_date"),
                    category: T.get("category"),
                    amount: Number(T.get("amount")),
                    odometer_km: T.get("odometer_km") ? Number(T.get("odometer_km")) : null,
                    description: T.get("description") || null,
                    attachment_file_id: L
                  }
                }), at(), G("Expense logged!", "success"), m();
              } catch (L) {
                G(L.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-reminder").addEventListener("click", () => {
        dt("Add Maintenance Reminder", `
          <form id="g-rem-form" class="form-grid">
            <div class="field full"><label>Title</label><input name="title" required placeholder="e.g. Coolant Flush &amp; Chain Tension Check"/></div>
            <div class="field"><label>Category</label><input name="category" required value="maintenance"/></div>
            <div class="field"><label>Due Date</label><input name="due_date" type="date"/></div>
            <div class="field"><label>Due Odometer (km)</label><input name="due_odometer" type="number" value="${A.current_odometer + 3500}"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Create Reminder</button></div>
          </form>
        `, ($) => {
          const I = $.querySelector("#g-rem-form");
          I.addEventListener("submit", (w) => {
            w.preventDefault(), Ke(I, async () => {
              const T = new FormData(I);
              try {
                await J(`/api/garage/vehicles/${A.id}/reminders`, {
                  method: "POST",
                  body: {
                    title: T.get("title"),
                    category: T.get("category"),
                    due_date: T.get("due_date") || null,
                    due_odometer: T.get("due_odometer") ? Number(T.get("due_odometer")) : null
                  }
                }), at(), G("Reminder added!", "success"), m();
              } catch (M) {
                G(M.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-doc").addEventListener("click", () => {
        dt("Upload Private Vehicle Document", `
          <form id="g-doc-form" class="form-grid">
            <div class="field"><label>Document Type</label><select name="doc_type"><option value="rc">RC</option><option value="insurance">Insurance</option><option value="puc">PUC</option><option value="service_bill">Service Bill</option><option value="warranty">Warranty</option></select></div>
            <div class="field"><label>Title</label><input name="title" required placeholder="e.g. Comprehensive Motor Policy"/></div>
            <div class="field"><label>Masked Ref #</label><input name="doc_number_masked" placeholder="e.g. POL-****-9921"/></div>
            <div class="field"><label>Expiry Date</label><input name="expiry_date" type="date"/></div>
            <div class="field full"><label>Attachment (PDF/JPG/PNG, strictly private)</label><input id="doc-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Document</button></div>
          </form>
        `, ($) => {
          const I = $.querySelector("#g-doc-form");
          I.addEventListener("submit", (w) => {
            w.preventDefault(), Ke(I, async () => {
              const T = new FormData(I), M = $.querySelector("#doc-file-input");
              try {
                let L = null;
                M.files && M.files[0] && (L = (await Vn(M.files[0], "garage_doc", "garage_vehicle", A.id)).file.id), await J(`/api/garage/vehicles/${A.id}/documents`, {
                  method: "POST",
                  body: {
                    doc_type: T.get("doc_type"),
                    title: T.get("title"),
                    doc_number_masked: T.get("doc_number_masked") || null,
                    expiry_date: T.get("expiry_date") || null,
                    file_id: L
                  }
                }), at(), G("Private document saved!", "success"), m();
              } catch (L) {
                G(L.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-replacement").addEventListener("click", () => {
        dt("Log Replaced Part", `
          <form id="g-rep-form" class="form-grid">
            <div class="field"><label>Part Name</label><input name="part_name" required placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Brand</label><input name="brand" placeholder="e.g. Brembo, OEM"/></div>
            <div class="field"><label>Part Type</label><select name="part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field"><label>Date</label><input name="replaced_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${A.current_odometer}"/></div>
            <div class="field"><label>Cost (₹)</label><input name="cost" type="number" required min="0" value="1800"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Replacement</button></div>
          </form>
        `, ($) => {
          const I = $.querySelector("#g-rep-form");
          I.addEventListener("submit", (w) => {
            w.preventDefault(), Ke(I, async () => {
              const T = new FormData(I);
              try {
                await J(`/api/garage/vehicles/${A.id}/replacements`, {
                  method: "POST",
                  body: {
                    part_name: T.get("part_name"),
                    brand: T.get("brand") || null,
                    part_type: T.get("part_type"),
                    replaced_date: T.get("replaced_date"),
                    odometer_km: Number(T.get("odometer_km")),
                    cost: Number(T.get("cost"))
                  }
                }), at(), G("Replacement logged!", "success"), m();
              } catch (M) {
                G(M.message, "error");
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
async function qm(i, d) {
  i.innerHTML = '<div class="state-box"><div class="spinner"></div><p>Loading shared resale summary...</p></div>';
  try {
    const l = await J(`/api/garage/shared/${encodeURIComponent(d)}`), f = l.vehicle;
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
                <strong>${fn(m.service_date)} • ${c(m.workshop_name)}</strong>
                ${ze(m.record_source === "provider_verified" ? "Provider Verified" : "User Entered", m.record_source === "provider_verified" ? "success" : "info", "•")}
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
              <strong>${c(m.part_name)}</strong> (${c(m.part_type)}) — ${fn(m.replaced_date)} at ${Nt(m.odometer_km)}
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
function yu(i, d) {
  if (!i) return null;
  let l = ts.get(i);
  return l || (l = mu.createRoot(i), ts.set(i, l)), l.render(d), l;
}
function zm(i) {
  if (i)
    for (const [d, l] of ts.entries())
      (!d.isConnected || i.contains(d)) && (l.unmount(), ts.delete(d));
}
const Od = typeof window > "u" ? Se.useEffect : Se.useLayoutEffect, Hm = 0.25, Um = 0.8, Vm = 6, Fd = 4e3, qd = 0.7, zd = 0.45, Hd = Math.sqrt(Math.PI) / 2, ht = (i, d, l) => Math.min(l, Math.max(d, i)), Hl = (i) => typeof i == "number" ? `${i}px` : i ?? void 0, Ud = (i) => {
  const d = Math.abs(i), l = 1 / (1 + 0.3275911 * d), f = 1 - ((((1.061405429 * l - 1.453152027) * l + 1.421413741) * l - 0.284496736) * l + 0.254829592) * l * Math.exp(-d * d);
  return i < 0 ? -f : f;
}, Vd = (i) => i < 0.5 ? 4 * i * i * i : 1 - Math.pow(-2 * i + 2, 3) / 2, Wm = (i) => 1 - Math.pow(1 - i, 3), Wd = (i) => i * i * i * (i * (i * 6 - 15) + 10), Gm = (i, d) => {
  const l = ht(i, 0, 0.5) * 100;
  if (l <= 0) return;
  const f = [];
  for (let m = 0; m <= 12; m++)
    f.push(`rgba(0,0,0,${Wd(m / 12).toFixed(4)}) ${(l * m / 12).toFixed(3)}%`);
  for (let m = 12; m >= 0; m--)
    f.push(`rgba(0,0,0,${Wd(m / 12).toFixed(4)}) ${(100 - l * m / 12).toFixed(3)}%`);
  return `linear-gradient(${d ? "to bottom" : "to right"}, ${f.join(", ")})`;
}, Km = (i, d) => {
  const l = i * Math.PI / 180, f = d * Math.PI / 180, m = Math.cos(l), o = Math.sin(l), v = Math.cos(f), x = Math.sin(f);
  return [v, 0, x, o * x, m, -o * v, -m * x, o, m * v];
}, Ul = (i, d, l, f) => {
  const m = i[8] * d - i[2] * l - i[5] * f;
  if (m <= 1e-6) return null;
  const o = i[8] * d / m;
  if (o <= 0) return null;
  const v = o * l, x = o * f, g = d * (1 - o);
  return [i[0] * v + i[3] * x + i[6] * g, i[1] * v + i[4] * x + i[7] * g];
}, Gd = (i, d, l, f) => {
  const m = d / (d - (i[6] * l + i[7] * f));
  return [(i[0] * l + i[1] * f) * m, (i[3] * l + i[4] * f) * m];
}, Qm = (i, d, l, f) => {
  var ue;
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
  }, v = () => {
    const P = [];
    Array.from(d.children).forEach((z, N) => {
      Array.from(z.children).forEach((Y, ce) => {
        P.push({
          el: Y,
          copy: N,
          index: ce,
          content: Y.children[0] || null,
          tip: Y.children[1] || null,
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
    }), o.items = P, o.active = null;
  }, x = () => {
    for (const P of o.items)
      P.el.style.transform = "", P.el.style.opacity = "", P.el.style.visibility = "", P.el.style.zIndex = "", P.content && (P.content.style.transform = ""), P.tip && (P.tip.style.transform = ""), P.t = P.o = P.v = P.z = P.s = P.p = "";
  }, g = () => {
    const P = l.current, z = o.length, N = o.period, Y = o.crossMax, ce = o.sizeMax, Ee = ht(P.bend, -1, 1), le = {
      mode: P.layout,
      shift: 0,
      uMin: -z / 2 - ce,
      uMax: z / 2 + ce,
      lead: 0,
      focus: ht(P.focus, 0, 1) * 0.9,
      focusSigma: Math.max(40, z * 0.18),
      magnify: ht(P.magnify, 0, 1),
      magSigma: Math.max(Y * 1.4, o.pitch * 1.1),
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
    let ve = P.scaleOnHover ? Y * 0.1 : 0;
    const Te = (1 + le.focus) * (1 + le.magnify) - 1;
    if (le.mode === "wave")
      le.amp = Ee * (Y * 0.6 + z * 0.035), le.k = 2 * Math.PI / Math.max(1, z / 1.25), ve += Math.abs(le.amp) + Te * Y / 2 + Y * 0.08;
    else if (le.mode === "arc" && Math.abs(Ee) > 5e-3) {
      const Pe = Math.abs(Ee) * (Math.PI / 4), He = z / 2 / Math.sin(Pe), Je = He * (1 - Math.cos(Pe));
      le.R = He, le.sign = Math.sign(Ee), le.shift = Je / 2, le.limit = Math.PI * 0.6;
      const mt = He * Math.min(Math.PI / 2, Math.asin(Math.min(1, (z / 2 + ce) / He))) + ce;
      le.uMin = -mt, le.uMax = mt, ve += Je / 2 + ce / 2 * Math.sin(Pe) + Te * Y / 2;
    } else if (le.mode === "orbit") {
      const Pe = Math.max(40, z * 0.43 - ce * 0.2), He = Math.max(1, Math.round(2 * Math.PI * Pe / N)), Je = Math.sign(Ee) * Math.atan2(Math.abs(Ee) * Math.max(Y * 2, Pe * 0.36), Pe), mt = Pe * 5, Oe = mt / (mt - Pe * Math.cos(Je)), lt = mt / (mt + Pe * Math.cos(Je)), Ue = Pe * Math.sin(Je) * Oe, nt = -Pe * Math.sin(Je) * lt, yt = (1 + Te) * (P.scaleOnHover ? 1.2 : 1), Ct = Math.min(Ue - Y * Oe * yt / 2, nt - Y * lt / 2), Et = Math.max(Ue + Y * Oe * yt / 2, nt + Y * lt / 2);
      le.R = Pe, le.C = He * N, le.alpha = Je, le.depth = mt, le.pf = Oe, le.shift = (Ct + Et) / 2, le.uMin = -le.C / 2, le.uMax = le.C / 2, ve = Math.max(0, (Et - Ct) / 2 - Y / 2);
    } else
      ve += Te * Y / 2;
    P.labels === "hover" && (ve += P.vertical ? o.tipMax : Y * 0.2 + Math.max(11, Y * 0.26) * 1.3);
    const Ae = ht(P.tiltX, -60, 60), De = ht(P.tiltY, -60, 60);
    if (Math.abs(Ae) > 0.01 || Math.abs(De) > 0.01) {
      le.tilted = !0, le.tiltX = Ae, le.tiltY = De, le.m = Km(Ae, De), le.persp = Math.max(z, 480) * 1.3;
      const Pe = z / 2 + ce, He = (Ue) => {
        const nt = P.vertical ? Ul(le.m, le.persp, 0, Ue) : Ul(le.m, le.persp, Ue, 0);
        return nt ? ht(P.vertical ? nt[1] : nt[0], -z * 4, z * 4) : Math.sign(Ue) * z * 4;
      }, Je = He(-Pe), mt = He(Pe);
      le.uMin = Math.min(le.uMin, Je, mt) - ce, le.uMax = Math.max(le.uMax, Je, mt) + ce;
      const Oe = Y / 2 + ve;
      let lt = Oe;
      for (const Ue of [Je, mt, 0])
        for (const nt of [-Oe, Oe]) {
          const yt = P.vertical ? Gd(le.m, le.persp, nt, Ue) : Gd(le.m, le.persp, Ue, nt);
          lt = Math.max(lt, Math.abs(P.vertical ? yt[0] : yt[1]));
        }
      ve = lt - Y / 2;
    }
    const pt = P.links ? 2 : 0;
    le.lead = (Math.max(0, Math.ceil((-le.uMin - z / 2) / N)) + pt) * N;
    const gt = Math.max(2, Math.ceil((le.uMax + z / 2 + le.lead) / N) + 2 + (pt ? 1 : 0)), Ie = Math.min(gt - 1, Math.floor((le.lead + z / 2) / N));
    o.geo = le, i.style.setProperty("--logoloop-pad", `${Math.ceil(ve)}px`), i.style.perspective = le.tilted ? `${le.persp}px` : "", d.style.transformOrigin = le.tilted ? P.vertical ? `50% ${z / 2}px` : `${z / 2}px 50%` : "", (gt !== o.layout.copies || Ie !== o.layout.primary) && (o.layout = { copies: gt, primary: Ie }, f(o.layout));
  }, b = () => {
    var Ie;
    const P = l.current, z = d.children;
    if (!z.length || !o.items.length) {
      o.period = 0;
      return;
    }
    if (P.vertical) {
      const Pe = ((Ie = i.parentElement) == null ? void 0 : Ie.clientHeight) ?? 0;
      Pe > 0 && i.style.height !== `${Math.ceil(Pe)}px` && (i.style.height = `${Math.ceil(Pe)}px`);
    } else i.style.height && (i.style.height = "");
    d.style.transform = "none", x();
    const N = i.getBoundingClientRect(), Y = i.offsetWidth && N.width / i.offsetWidth || 1, ce = d.getBoundingClientRect(), Ee = P.vertical ? ce.top : ce.left;
    let le = 0, ve = 0, Te = 0;
    for (const Pe of o.items) {
      const He = Pe.el.getBoundingClientRect();
      Pe.center = ((P.vertical ? He.top + He.height / 2 : He.left + He.width / 2) - Ee) / Y, Pe.size = (P.vertical ? He.height : He.width) / Y, Pe.cross = (P.vertical ? He.width : He.height) / Y, le = Math.max(le, Pe.cross), ve = Math.max(ve, Pe.size), Pe.tip && Pe.copy === 0 && (Te = Math.max(Te, Pe.tip.offsetWidth));
    }
    const Ae = z[0].getBoundingClientRect(), De = z[1] ? z[1].getBoundingClientRect() : null;
    o.period = (De ? P.vertical ? De.top - Ae.top : De.left - Ae.left : P.vertical ? Ae.height : Ae.width) / Y;
    const pt = getComputedStyle(i);
    o.box = [i.offsetWidth, i.offsetHeight], o.length = P.vertical ? i.clientHeight - parseFloat(pt.paddingTop) - parseFloat(pt.paddingBottom) : i.clientWidth - parseFloat(pt.paddingLeft) - parseFloat(pt.paddingRight), o.crossMax = le, o.sizeMax = ve, o.tipMax = Te + le * 0.25;
    const gt = o.items.filter((Pe) => Pe.copy === 0);
    o.pitch = gt.length ? o.period / gt.length : o.period, o.snaps = gt.map((Pe) => Pe.center), o.itemMode = !1, !(o.period <= 0) && g();
  }, h = () => {
    const P = o.geo;
    if (!o.pointer || !P) return null;
    const z = l.current;
    let N = o.pointer[0] - o.box[0] / 2, Y = o.pointer[1] - o.box[1] / 2;
    if (P.tilted) {
      const Ee = Ul(P.m, P.persp, N, Y);
      if (!Ee) return null;
      N = Ee[0], Y = Ee[1];
    }
    const ce = z.vertical ? Y : N;
    return P.mode === "arc" && P.R ? P.R * Math.asin(ht(ce / P.R, -1, 1)) : P.mode === "orbit" ? Math.asin(ht(ce / (P.R * P.pf), -1, 1)) : ce;
  }, A = (P, z) => {
    var Ee;
    const N = o.period, Y = o.length / 2 + (((Ee = o.geo) == null ? void 0 : Ee.lead) ?? 0);
    let ce = null;
    for (const le of o.snaps) {
      const ve = le - Y, Te = z > 0 ? ve + N * Math.ceil((P + 0.5 - ve) / N) : ve + N * Math.floor((P - 0.5 - ve) / N);
      (ce === null || (z > 0 ? Te < ce : Te > ce)) && (ce = Te);
    }
    return ce ?? P;
  }, _ = (P) => {
    var Ee;
    const z = o.period, N = o.length / 2 + (((Ee = o.geo) == null ? void 0 : Ee.lead) ?? 0);
    let Y = P, ce = 1 / 0;
    for (const le of o.snaps) {
      const ve = le - N, Te = ve + z * Math.round((P - ve) / z);
      Math.abs(Te - P) < ce && (ce = Math.abs(Te - P), Y = Te);
    }
    return Y;
  }, y = (P, z) => {
    o.move = { from: o.offset, delta: P - o.offset, t: 0, dur: z };
  }, D = (P) => {
    const z = o.pitch / Math.max(1, Math.abs(P)), N = ht(z * 0.55, 0.35, 0.9);
    return { move: N, hold: Math.max(0.35, z - N) };
  }, q = (P, z, N, Y, ce) => {
    P[z] !== Y && (P[z] = Y, ce.style[N] = Y);
  }, K = (P) => {
    var mt;
    const z = l.current, N = o.geo, Y = o.length, ce = Y / 2, Ee = -o.offset - N.lead, le = z.vertical ? `translate3d(0px, ${Ee.toFixed(2)}px, 0px)` : `translate3d(${Ee.toFixed(2)}px, 0px, 0px)`;
    d.style.transform = N.tilted ? `rotateX(${N.tiltX}deg) rotateY(${N.tiltY}deg) ${le}` : le;
    const ve = o.introStart >= 0, Te = ve ? (P - o.introStart) / 1e3 : 0, Ae = N.mode === "orbit" ? ht(z.focus, 0, 1) * 0.9 : N.focus, De = N.magnify * o.mag, pt = De > 0 && o.mag > 0.5 && N.mode !== "orbit", gt = z.focus > 0 || z.step || pt, Ie = N.mode !== "line" || Ae > 0 || De > 5e-4 || ve;
    if (!Ie && o.itemMode && x(), o.itemMode = Ie, !Ie && !gt) {
      o.active && (o.active.el.removeAttribute("data-active"), o.active = null);
      return;
    }
    let Pe = null, He = 1 / 0;
    for (const Oe of o.items) {
      const lt = Ee + Oe.center - ce;
      let Ue = lt, nt = 0, yt = 0, Ct = 1, Et = 1, Kt = "", rn = !1, Sn = Math.abs(lt);
      if (N.mode === "orbit")
        if (lt < -N.C / 2 || lt >= N.C / 2)
          rn = !0;
        else {
          const Ve = 2 * Math.PI * lt / N.C, Qt = N.R * Math.cos(Ve), Ze = N.depth / (N.depth - Qt * Math.cos(N.alpha));
          if (Ue = N.R * Math.sin(Ve) * Ze, nt = Qt * Math.sin(N.alpha) * Ze - N.shift, Ct = Ze, Ae > 0 && (Ct *= 1 + Ae * Math.exp(-((Ve / 0.55) ** 2))), De > 0) {
            const se = N.magSigma * 2 * Math.PI / N.C;
            Ct *= 1 + De * Math.max(0, Math.cos(Ve)) * Math.exp(-(((Ve - o.magU) / se) ** 2));
          }
          const Cn = (Math.cos(Ve) + 1) / 2;
          Et = 0.25 + 0.75 * Cn * Cn, Kt = String(Math.round(Cn * 1e3)), Sn = Math.cos(Ve) > 0 ? Math.abs(Ve) * N.R : 1 / 0;
        }
      else {
        let Ve = lt;
        if (Ae > 0) {
          const Ze = Ve / N.focusSigma;
          Ct *= 1 + Ae * Math.exp(-Ze * Ze), Et *= 1 - 0.45 * Ae * (1 - Math.exp(-((lt / (N.focusSigma * 1.8)) ** 2))), Ve += Ae * N.focusSigma * Hd * Ud(Ze);
        }
        const Qt = Math.abs(Ve - o.magU);
        if (De > 0) {
          const Ze = (Ve - o.magU) / N.magSigma;
          Ct *= 1 + De * Math.exp(-Ze * Ze), Ve += De * N.magSigma * Hd * Ud(Ze);
        }
        if (Ue = Ve, N.mode === "wave")
          nt = N.amp * Math.sin(N.k * Ve), yt = Math.atan(N.amp * N.k * Math.cos(N.k * Ve)) * 90 / Math.PI;
        else if (N.mode === "arc" && N.R) {
          const Ze = Ve / N.R;
          Math.abs(Ze) > N.limit && (rn = !0), Ue = N.R * Math.sin(Ze), nt = N.sign * (N.R * (1 - Math.cos(Ze)) - N.shift), yt = N.sign * Ze * 180 / Math.PI;
        }
        Sn = pt ? Qt : Math.abs(Ue);
      }
      if (ve && !rn) {
        const Ve = ht((Ue + ce) / Math.max(1, Y), 0, 1), Qt = Wm(ht((Te - Ve * zd) / qd, 0, 1));
        Et *= Qt, nt += (1 - Qt) * 14;
      }
      if (gt && !rn && Sn < He && (He = Sn, Pe = Oe), !Ie) continue;
      const Wn = Ue - lt, Gn = rn ? "" : `${z.vertical ? `translate3d(${nt.toFixed(2)}px, ${Wn.toFixed(2)}px, 0px)` : `translate3d(${Wn.toFixed(2)}px, ${nt.toFixed(2)}px, 0px)`}${yt ? ` rotate(${(z.vertical ? -yt : yt).toFixed(2)}deg)` : ""}`;
      if (q(Oe, "t", "transform", Gn, Oe.el), q(Oe, "o", "opacity", rn ? "0" : Et > 0.999 ? "" : Et.toFixed(3), Oe.el), q(Oe, "v", "visibility", rn ? "hidden" : "", Oe.el), q(Oe, "z", "zIndex", Kt, Oe.el), Oe.content && q(Oe, "s", "transform", Math.abs(Ct - 1) < 5e-4 ? "" : `scale(${Ct.toFixed(4)})`, Oe.content), Oe.tip) {
        const Ve = (Ct - 1) * Oe.cross / 2;
        q(
          Oe,
          "p",
          "transform",
          Math.abs(Ve) < 0.05 ? "" : z.vertical ? `translateX(${Ve.toFixed(2)}px)` : `translateY(${Ve.toFixed(2)}px)`,
          Oe.tip
        );
      }
    }
    const Je = Pe && He < Math.max(Pe.size, o.pitch) / 2 + 1 ? Pe : null;
    Je !== o.active && ((mt = o.active) == null || mt.el.removeAttribute("data-active"), Je == null || Je.el.setAttribute("data-active", ""), o.active = Je);
  }, ae = (P) => {
    var pt, gt;
    if (o.raf = 0, o.destroyed || !o.geo || o.period <= 0) return;
    const z = l.current, N = o.last ? ht((P - o.last) / 1e3, 0, 0.1) : 0;
    o.last = P;
    const Y = o.period;
    let ce = !1;
    o.introStart === -1 && !o.introDone && o.visible && (z.intro && !o.reduced ? o.introStart = P : o.introDone = !0, i.removeAttribute("data-intro")), o.introStart >= 0 && ((P - o.introStart) / 1e3 >= qd + zd ? (o.introStart = -2, o.introDone = !0) : ce = !0);
    const Ee = Math.sign(z.speed) || 1, le = o.focused || o.hovered && z.hoverValue !== void 0, ve = o.focused ? 0 : z.hoverValue ?? 0;
    let Te = o.reduced ? 0 : le ? ve * Ee * z.dirSign : z.speed * z.dirSign;
    if (z.scrollBoost > 0 && !o.reduced && (o.scrollVel *= Math.exp(-N / 0.18), Math.abs(o.scrollVel) > 1 && (ce = !0), Te += ht(o.scrollVel * z.scrollBoost, -3e3, 3e3) * Ee * z.dirSign), (pt = o.drag) != null && pt.active)
      ce = !0;
    else if (o.seek)
      o.seek.t = Math.min(1, o.seek.t + N / o.seek.dur), o.offset = o.seek.from + o.seek.delta * Vd(o.seek.t), o.velocity = 0, o.seek.t >= 1 && (o.seek = null), ce = !0;
    else if (o.move)
      o.move.t = Math.min(1, o.move.t + N / o.move.dur), o.offset = o.move.from + o.move.delta * Vd(o.move.t), o.velocity = 0, ce = !0, o.move.t >= 1 && (o.move = null, o.hold = D(le ? ve : z.speed).hold);
    else if (z.step && !o.reduced) {
      const Ie = le ? ve : z.speed;
      if (o.velocity = 0, Ie && (ce = !0, o.hold -= N, o.hold <= 0)) {
        const Pe = Math.sign(Ie) * z.dirSign;
        y(A(o.offset, Pe), D(Ie).move);
      }
    } else {
      const Ie = o.glide ? Um : Hm;
      o.velocity += (Te - o.velocity) * (1 - Math.exp(-N / Ie)), o.glide && Math.abs(o.velocity - Te) < 2 && (o.glide = !1), Math.abs(o.velocity - Te) < 0.01 && (o.velocity = Te), o.offset += o.velocity * N, (o.velocity !== 0 || Te !== 0) && (ce = !0);
    }
    if (!o.focused && !o.seek && !((gt = o.drag) != null && gt.active)) {
      const Ie = (o.offset % Y + Y) % Y;
      o.move && (o.move.from += Ie - o.offset), o.offset = Ie;
    }
    const Ae = z.magnify > 0 && o.pointerInside && !o.reduced ? 1 : 0;
    o.mag !== Ae && (o.mag += (Ae - o.mag) * (1 - Math.exp(-N / (Ae ? 0.12 : 0.25))), Math.abs(Ae - o.mag) < 2e-3 && (o.mag = Ae), ce = !0);
    const De = o.mag > 0 ? h() : null;
    if (De !== null) {
      o.magReady || (o.magU = De, o.magReady = !0);
      const Ie = o.magU + (De - o.magU) * (1 - Math.exp(-N / 0.06));
      Math.abs(Ie - De) > 0.05 && (ce = !0), o.magU = Math.abs(Ie - De) > 0.05 ? Ie : De;
    } else o.mag === 0 && (o.magReady = !1);
    K(P), ce && o.visible && !o.destroyed && (o.raf = requestAnimationFrame(ae));
  }, $ = () => {
    o.raf || o.destroyed || !o.visible || (o.last = 0, o.raf = requestAnimationFrame(ae));
  }, I = (P) => {
    const z = i.getBoundingClientRect(), N = i.offsetWidth && z.width / i.offsetWidth || 1;
    return [(P.clientX - z.left) / N, (P.clientY - z.top) / N];
  }, w = () => {
    const P = o.geo;
    if (!P) return 1;
    if (P.mode === "orbit") return P.C / (2 * Math.PI * P.R * P.pf);
    const z = h();
    if (z === null || P.focus <= 0) return 1;
    const N = z / P.focusSigma;
    return 1 / (1 + P.focus * Math.exp(-N * N));
  }, T = (P) => {
    o.hovered = !0, P.pointerType !== "touch" && (o.pointerInside = !0, o.pointer = I(P)), $();
  }, M = () => {
    o.hovered = !1, o.pointerInside = !1, $();
  }, L = (P) => {
    if (o.pressedAt = performance.now(), !l.current.draggable || P.pointerType === "mouse" && P.button !== 0) return;
    const [z, N] = I(P);
    P.pointerType !== "touch" && (o.pointer = [z, N]), o.drag = { id: P.pointerId, x: z, y: N, active: !1, samples: [], scale: w(), anchor: 0, offset: 0 };
  }, O = (P) => {
    const z = l.current;
    P.pointerType !== "touch" && (o.pointer = I(P), o.pointerInside = !0);
    const N = o.drag;
    if (N && P.pointerId === N.id) {
      const [Y, ce] = I(P), Ee = z.vertical ? ce - N.y : Y - N.x, le = z.vertical ? Y - N.x : ce - N.y;
      if (!N.active) {
        if (Math.abs(Ee) < Vm) return $();
        if (Math.abs(le) > Math.abs(Ee))
          return o.drag = null, $();
        N.active = !0, N.anchor = Ee, N.offset = o.offset, o.move = null, o.seek = null, o.glide = !1, o.velocity = 0;
        try {
          i.setPointerCapture(P.pointerId);
        } catch {
        }
        i.setAttribute("data-dragging", "");
      }
      const ve = N.offset - (Ee - N.anchor) * N.scale, Te = o.period || 1;
      o.offset = (ve % Te + Te) % Te, N.offset += o.offset - ve;
      const Ae = performance.now();
      for (N.samples.push([Ae, Ee]); N.samples.length > 2 && Ae - N.samples[0][0] > 100; ) N.samples.shift();
    }
    $();
  }, ee = (P, z) => {
    const N = o.drag;
    if (!N || P.pointerId !== N.id || (o.drag = null, !N.active)) return;
    i.removeAttribute("data-dragging");
    try {
      i.releasePointerCapture(P.pointerId);
    } catch {
    }
    const Y = l.current, ce = performance.now();
    o.suppressUntil = ce + 400;
    let Ee = 0;
    const le = N.samples;
    if (!z && le.length > 1) {
      const [ve, Te] = le[0], [Ae, De] = le[le.length - 1];
      Ae > ve && ce - Ae < 80 && (Ee = ht(-(De - Te) / (Ae - ve) * 1e3 * N.scale, -Fd, Fd));
    }
    if (Y.step && !o.reduced) {
      const ve = _(o.offset + Ee * 0.35);
      y(ve, ht(0.3 + Math.abs(ve - o.offset) / 1800, 0.3, 0.8)), o.velocity = 0;
    } else
      o.velocity = Ee, o.glide = Math.abs(Ee) > 30;
    $();
  }, H = (P) => ee(P, !1), E = (P) => ee(P, !0), Q = (P) => {
    performance.now() < o.suppressUntil && (P.preventDefault(), P.stopPropagation(), o.suppressUntil = 0);
  }, V = (P) => {
    l.current.draggable && P.preventDefault();
  }, te = (P) => {
    const z = P.target;
    if (performance.now() - o.pressedAt < 800) return;
    o.focused = !0;
    const N = o.items.find((Y) => Y.el.contains(z));
    if (N && o.geo) {
      const Y = -o.offset - o.geo.lead + N.center - o.length / 2, ce = o.geo.mode === "orbit" ? 1 : Math.max(0, o.length / 2 - N.size);
      Math.abs(Y) > ce && (o.move = null, o.seek = { from: o.offset, delta: Y, t: 0, dur: ht(0.35 + Math.abs(Y) / 2e3, 0.35, 0.8) });
    }
    $();
  }, Ce = (P) => {
    i.contains(P.relatedTarget) || (o.focused = !1, $());
  }, ge = () => {
    (i.scrollLeft || i.scrollTop) && (i.scrollLeft = 0, i.scrollTop = 0);
  }, de = () => {
    const P = performance.now(), z = window.scrollY;
    if (o.scrollT && P > o.scrollT) {
      const N = (z - o.scrollY) / (P - o.scrollT) * 1e3;
      o.scrollVel += (ht(N, -6e3, 6e3) - o.scrollVel) * 0.5;
    }
    o.scrollY = z, o.scrollT = P, l.current.scrollBoost > 0 && $();
  }, W = () => {
    o.reduced = !!(m != null && m.matches), $();
  };
  i.addEventListener("pointerenter", T), i.addEventListener("pointerleave", M), i.addEventListener("pointerdown", L), i.addEventListener("pointermove", O), i.addEventListener("pointerup", H), i.addEventListener("pointercancel", E), i.addEventListener("lostpointercapture", E), i.addEventListener("click", Q, !0), i.addEventListener("dragstart", V), i.addEventListener("focusin", te), i.addEventListener("focusout", Ce), i.addEventListener("scroll", ge), window.addEventListener("scroll", de, { passive: !0 }), (ue = m == null ? void 0 : m.addEventListener) == null || ue.call(m, "change", W);
  let oe = null;
  const Z = /* @__PURE__ */ new Set(), S = () => {
    if (v(), b(), oe) {
      const P = d.children[0];
      for (const z of [i, P])
        z && !Z.has(z) && (oe.observe(z), Z.add(z));
    }
    o.last = 0, o.raf && cancelAnimationFrame(o.raf), o.raf = 0, o.geo && o.period > 0 && ae(performance.now());
  };
  typeof ResizeObserver < "u" ? oe = new ResizeObserver(() => {
    b(), o.geo && o.period > 0 && K(performance.now()), $();
  }) : window.addEventListener("resize", S);
  let R = null;
  typeof IntersectionObserver < "u" && (R = new IntersectionObserver(
    (P) => {
      const z = P[P.length - 1];
      o.visible = z.isIntersecting, o.visible && $();
    },
    { threshold: 0.1 }
  ), R.observe(i));
  const $e = () => {
    document.hidden || $();
  };
  return document.addEventListener("visibilitychange", $e), { refresh: S, wake: $, destroy: () => {
    var P;
    o.destroyed = !0, o.raf && cancelAnimationFrame(o.raf), i.removeEventListener("pointerenter", T), i.removeEventListener("pointerleave", M), i.removeEventListener("pointerdown", L), i.removeEventListener("pointermove", O), i.removeEventListener("pointerup", H), i.removeEventListener("pointercancel", E), i.removeEventListener("lostpointercapture", E), i.removeEventListener("click", Q, !0), i.removeEventListener("dragstart", V), i.removeEventListener("focusin", te), i.removeEventListener("focusout", Ce), i.removeEventListener("scroll", ge), window.removeEventListener("scroll", de), window.removeEventListener("resize", S), document.removeEventListener("visibilitychange", $e), (P = m == null ? void 0 : m.removeEventListener) == null || P.call(m, "change", W), oe == null || oe.disconnect(), R == null || R.disconnect();
  }, state: o };
}, bu = Se.memo(
  ({
    logos: i,
    speed: d = 120,
    direction: l = "left",
    width: f = "100%",
    logoHeight: m = 28,
    gap: o = 32,
    pauseOnHover: v,
    hoverSpeed: x,
    fadeOut: g = !0,
    fadeOutWidth: b = 0.12,
    scaleOnHover: h = !1,
    layout: A = "line",
    bend: _ = 0.5,
    focus: y = 0,
    magnify: D = 0,
    tiltX: q = 0,
    tiltY: K = 0,
    step: ae = !1,
    muted: $ = 0,
    labels: I = "none",
    draggable: w = !0,
    scrollBoost: T = 0,
    intro: M = !0,
    renderItem: L,
    ariaLabel: O = "Partner logos",
    className: ee,
    style: H
  }) => {
    const E = Se.useRef(null), Q = Se.useRef(null), V = Se.useRef(null), [{ copies: te, primary: Ce }, ge] = Se.useState({ copies: 3, primary: 1 }), [de] = Se.useState(M), W = l === "up" || l === "down", oe = Se.useRef(null);
    oe.current = {
      speed: d,
      dirSign: (W ? l === "up" : l !== "right") ? 1 : -1,
      hoverValue: x !== void 0 ? x : v === !1 ? void 0 : 0,
      vertical: W,
      layout: A,
      bend: _,
      focus: y,
      magnify: D,
      tiltX: q,
      tiltY: K,
      step: ae,
      draggable: w,
      scrollBoost: T,
      intro: M,
      scaleOnHover: h,
      labels: I,
      links: i.some((ue) => ue.href)
    }, Od(() => {
      const ue = Qm(E.current, Q.current, oe, ge);
      return V.current = ue, () => {
        ue.destroy(), V.current = null;
      };
    }, []), Od(() => {
      var ue;
      (ue = V.current) == null || ue.refresh();
    }, [
      te,
      Ce,
      i,
      W,
      m,
      o,
      I,
      A,
      _,
      y,
      D,
      q,
      K,
      h
    ]), Se.useEffect(() => {
      var ue;
      (ue = V.current) == null || ue.wake();
    });
    const Z = Se.useMemo(
      () => Array.from({ length: te }, (ue, P) => {
        const z = P === Ce;
        return /* @__PURE__ */ p.jsx("ul", { className: "logoloop__list", role: "list", "aria-hidden": z ? void 0 : !0, children: i.map((N, Y) => {
          const ce = `${P}-${Y}`, Ee = "node" in N, le = L ? L(N, ce) : Ee ? /* @__PURE__ */ p.jsx("span", { className: "logoloop__node", "aria-hidden": !!N.href && !N.ariaLabel, children: N.node }) : /* @__PURE__ */ p.jsx(
            "img",
            {
              src: N.src,
              srcSet: N.srcSet,
              sizes: N.sizes,
              width: N.width,
              height: N.height,
              alt: N.alt ?? "",
              title: N.title,
              loading: "eager",
              decoding: "async",
              draggable: !1,
              onLoad: () => {
                var De;
                return (De = V.current) == null ? void 0 : De.refresh();
              }
            }
          ), ve = (I === "inline" || I === "below") && N.title ? N.title : null, Te = /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
            le,
            ve && /* @__PURE__ */ p.jsx("span", { className: "logoloop__label", "aria-hidden": !Ee && !!N.alt, children: ve })
          ] }), Ae = Ee ? N.ariaLabel ?? N.title : N.alt ?? N.title;
          return /* @__PURE__ */ p.jsxs(
            "li",
            {
              className: "logoloop__item",
              role: "listitem",
              "data-color": N.hoverColor ? "" : void 0,
              style: N.hoverColor ? { "--logoloop-item-color": N.hoverColor } : void 0,
              children: [
                N.href ? /* @__PURE__ */ p.jsx(
                  "a",
                  {
                    className: "logoloop__content",
                    href: N.href,
                    "data-link": N.spa ? "" : void 0,
                    "aria-label": Ae || "logo link",
                    target: N.spa ? void 0 : "_blank",
                    rel: N.spa ? void 0 : "noreferrer noopener",
                    draggable: !1,
                    tabIndex: z ? void 0 : -1,
                    children: Te
                  }
                ) : /* @__PURE__ */ p.jsx("div", { className: "logoloop__content", children: Te }),
                I === "hover" && N.title && /* @__PURE__ */ p.jsx("span", { className: "logoloop__tip", "aria-hidden": "true", children: N.title })
              ]
            },
            ce
          );
        }) }, P);
      }),
      [te, Ce, i, L, I]
    ), S = g ? Gm(b, W) : void 0, R = ht($, 0, 1), $e = {
      width: W ? Hl(f) === "100%" ? void 0 : Hl(f) : Hl(f) ?? "100%",
      "--logoloop-gap": `${o}px`,
      "--logoloop-logoHeight": `${m}px`,
      ...R > 0 && {
        "--logoloop-gray": Math.min(1, R * 2).toFixed(3),
        "--logoloop-dim": (1 - R * 0.6).toFixed(3)
      },
      ...S && { WebkitMaskImage: S, maskImage: S },
      ...H
    }, pe = [
      "logoloop",
      W ? "logoloop--vertical" : "logoloop--horizontal",
      h && "logoloop--scale-hover",
      ee
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ p.jsx(
      "div",
      {
        ref: E,
        className: pe,
        style: $e,
        role: "region",
        "aria-label": O,
        "data-intro": de ? "" : void 0,
        "data-draggable": w ? "" : void 0,
        "data-muted": R > 0 ? "" : void 0,
        "data-labels": I !== "none" ? I : void 0,
        children: /* @__PURE__ */ p.jsx("div", { className: "logoloop__track", ref: Q, children: Z })
      }
    );
  }
);
bu.displayName = "LogoLoop";
const Ym = [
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
function Zm() {
  return /* @__PURE__ */ p.jsxs("div", { className: "brand-loop-strip", "aria-label": "Featured motorcycle marques", children: [
    /* @__PURE__ */ p.jsxs("div", { className: "brand-loop-header", children: [
      /* @__PURE__ */ p.jsxs("span", { className: "eyebrow-label", children: [
        /* @__PURE__ */ p.jsx("span", { className: "status-dot" }),
        "Marques & Engineering Partners"
      ] }),
      /* @__PURE__ */ p.jsx("span", { className: "small-text muted", children: "Select any brand to filter verified motorcycles" })
    ] }),
    /* @__PURE__ */ p.jsx(
      bu,
      {
        logos: Ym,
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
function Xm(i) {
  const d = String(i.make || "").toUpperCase(), l = String(i.model || "").toUpperCase();
  return d.includes("KTM") || l.includes("DUKE") ? "DUKE" : l.includes("TRIPLE") ? "TRIPLE" : l.includes("CLASSIC") ? "CLASSIC" : l.includes("R15") ? "RACING" : l.split(/\s+/)[0] || "MOTO";
}
const Jm = [
  { make: "ktm", model: "390 duke" },
  { make: "royal enfield", model: "classic 350" },
  { make: "triumph", model: "street triple 765" },
  { make: "yamaha", model: "yzf-r15m" }
];
function Kd(i) {
  if (!i.length) return [];
  const d = [], l = /* @__PURE__ */ new Set();
  for (const f of Jm) {
    const m = i.find((o) => {
      if (l.has(o.id)) return !1;
      const v = String(o.vehicle.make || "").toLowerCase(), x = String(o.vehicle.model || "").toLowerCase();
      return v.includes(f.make) && x.includes(f.model);
    });
    m && (d.push(m), l.add(m.id));
  }
  for (const f of i) {
    if (d.length >= 4) break;
    l.has(f.id) || (d.push(f), l.add(f.id));
  }
  return d.slice(0, 4);
}
async function ef(i) {
  var te, Ce;
  const d = fe.publicSettings.platform_title || "AutoSphere Moto";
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
          <p>Four featured motorcycles from the live catalog — KTM 390 Duke, Royal Enfield Classic 350, Triumph Street Triple 765, and Yamaha YZF-R15M.</p>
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
          <p>${c(d)} connects external bike evaluation, 12-section PPI inspections, My Bike Garage, and Reverse Auction spare parts.</p>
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
  let l = [], f = [], m = 0, o = "all", v = "";
  const x = document.getElementById("hero-kicker"), g = document.getElementById("hero-bgword"), b = document.getElementById("hero-bike-stage"), h = document.getElementById("hero-caption"), A = document.getElementById("hero-step-list"), _ = document.getElementById("hero-fab-link"), y = document.getElementById("hero-rail-compare"), D = document.getElementById("hero-rail-fav"), q = document.getElementById("home-bikes-grid"), K = document.getElementById("home-lineup-more"), ae = document.getElementById("lineup-count"), $ = document.getElementById("hs-q"), I = document.getElementById("hs-clear-btn"), w = document.getElementById("home-cmp-btn"), T = document.getElementById("home-quick-compare"), M = () => {
    const ge = vn().length;
    if (w && (w.textContent = `Compare Bikes (${ge}) →`), f[m]) {
      const de = f[m].id, W = vn().includes(de);
      y && (y.classList.toggle("active", W), y.setAttribute("aria-pressed", String(W)), y.textContent = W ? "✓" : "+");
      const oe = document.getElementById("hero-inline-compare");
      oe && (oe.textContent = W ? "✓ In Comparison" : "+ Compare");
    }
  }, L = () => {
    if (!i.isConnected) {
      window.removeEventListener("autosphere:compare-change", L);
      return;
    }
    M();
  };
  window.addEventListener("autosphere:compare-change", L);
  const O = (ge) => {
    var $e, pe, ue;
    if (!f.length) return;
    m = (ge + f.length) % f.length;
    const de = f[m], W = de.vehicle, oe = (pe = ($e = de.gallery) == null ? void 0 : $e[0]) == null ? void 0 : pe.url;
    x.textContent = W.make.toUpperCase(), g.textContent = Xm(W), b.innerHTML = oe ? `<img src="${c(oe)}" alt="${c(W.year + " " + W.make + " " + W.model)}" fetchpriority="high" decoding="async" style="object-fit:contain;width:100%;height:100%;background:transparent;" />` : Nr(), b.classList.add("is-3d"), b.style.setProperty("--hero-rotate-y", "0deg"), b.style.setProperty("--hero-rotate-x", "0deg"), b.onpointermove = (P) => {
      if (P.pointerType === "touch") return;
      const z = b.getBoundingClientRect(), N = ((P.clientX - z.left) / z.width - 0.5) * 2, Y = ((P.clientY - z.top) / z.height - 0.5) * 2;
      b.style.setProperty("--hero-rotate-y", `${N * 8}deg`), b.style.setProperty("--hero-rotate-x", `${Y * -5}deg`);
    }, b.onpointerleave = () => {
      b.style.setProperty("--hero-rotate-y", "0deg"), b.style.setProperty("--hero-rotate-x", "0deg");
    }, b.ondblclick = () => {
      b.style.setProperty("--hero-rotate-y", "0deg"), b.style.setProperty("--hero-rotate-x", "0deg");
    };
    const Z = () => {
      window.appNavigate && window.appNavigate(`/listings/${de.id}`);
    };
    b.onclick = Z, b.setAttribute("role", "button"), b.setAttribute("tabindex", "0"), b.setAttribute("aria-label", `Inspect ${W.year} ${W.make} ${W.model}`), b.onkeydown = (P) => {
      (P.key === "Enter" || P.key === " ") && (P.preventDefault(), Z());
    };
    const S = vn().includes(de.id), R = Yl().includes(de.id);
    h.innerHTML = `
      <h1 class="moto-hero-model-line">${c(`${W.make} ${W.model}`.toUpperCase())}</h1>
      <div class="moto-hero-sub-meta">
        <span class="moto-hero-price">${he(de.asking_price)} · ${c(W.year)} · ${Nt(W.odometer_km)}</span>
        ${de.approved_inspection ? ze(`PPI ${de.approved_inspection.recommendation}`, "success", "✓") : ""}
        <a href="/listings/${de.id}" data-link class="btn btn-primary btn-sm">Inspect Bike →</a>
        <button type="button" id="hero-inline-compare" class="btn btn-secondary btn-sm">${S ? "✓ In Comparison" : "+ Compare"}</button>
      </div>
    `, (ue = document.getElementById("hero-inline-compare")) == null || ue.addEventListener("click", () => {
      const P = Ji(de.id);
      if (P.limitHit) {
        G(`Compare up to ${aa} motorcycles at once.`, "error");
        return;
      }
      es(document), M(), document.getElementById("hero-inline-compare").textContent = P.selected ? "✓ In Comparison" : "+ Compare";
    }), _ && _.setAttribute("href", `/listings/${de.id}`), y && (y.classList.toggle("active", S), y.setAttribute("aria-pressed", String(S)), y.textContent = S ? "✓" : "+"), D && (D.classList.toggle("active", R), D.setAttribute("aria-pressed", String(R))), A.querySelectorAll(".hero-step-num").forEach((P, z) => {
      const N = z === m;
      P.classList.toggle("active", N), P.setAttribute("aria-selected", String(N));
    });
  };
  y == null || y.addEventListener("click", () => {
    const ge = f[m];
    if (!ge) return;
    if (Ji(ge.id).limitHit) {
      G(`Compare up to ${aa} motorcycles at once.`, "error");
      return;
    }
    es(document), M();
  }), D == null || D.addEventListener("click", () => {
    const ge = f[m];
    if (!ge) return;
    const de = hu(ge.id);
    D.classList.toggle("active", de), D.setAttribute("aria-pressed", String(de)), G(de ? "Saved motorcycle to favorites." : "Removed from favorites.", "info");
  }), (te = document.getElementById("hero-prev-btn")) == null || te.addEventListener("click", () => O(m - 1)), (Ce = document.getElementById("hero-next-btn")) == null || Ce.addEventListener("click", () => O(m + 1));
  const ee = 4, H = () => {
    const ge = !!(v.trim() || o !== "all");
    I.hidden = !ge;
    const de = v.trim().toLowerCase(), W = ge ? l.filter((Z) => {
      var R;
      const S = Z.vehicle;
      return !(o === "ppi" && !Z.approved_inspection || o === "under_250k" && Number(Z.asking_price) > 25e4 || de && !`${S.year} ${S.make} ${S.model} ${S.variant || ""} ${S.city || ""} ${S.engine_spec || ""} ${((R = Z.seller) == null ? void 0 : R.display_name) || ""}`.toLowerCase().includes(de));
    }) : Kd(l), oe = W.slice(0, ee);
    if (ae && (ae.textContent = ge ? W.length > ee ? `Top ${oe.length} of ${W.length} motorcycles` : `${oe.length} motorcycle${oe.length === 1 ? "" : "s"}` : `4 featured of ${l.length} motorcycles`), !oe.length) {
      q.innerHTML = `<div style="grid-column:1/-1;">${Ot(
        "No matching motorcycles",
        "Try resetting filters or evaluate an external motorcycle directly.",
        '<a href="/vehicle-want" data-link class="btn btn-primary btn-sm">Evaluate External Bike →</a>'
      )}</div>`, K && (K.hidden = !0);
      return;
    }
    if (q.innerHTML = oe.map((Z) => Zl(Z, { highlightQuery: v.trim() })).join(""), Jl(q), Xl(q), K)
      if (W.length > ee) {
        const Z = v.trim() ? `/bikes?q=${encodeURIComponent(v.trim())}` : "/bikes";
        K.hidden = !1, K.innerHTML = `
          <span class="small-text muted">Showing the top ${oe.length} flagship matches out of ${W.length} approved motorcycles.</span>
          <a href="${Z}" data-link class="btn btn-secondary btn-sm">Explore All ${W.length} Motorcycles →</a>
        `;
      } else
        K.hidden = !0, K.innerHTML = "";
  };
  let E = null;
  $.addEventListener("input", (ge) => {
    v = ge.target.value, clearTimeout(E), E = setTimeout(H, 60);
  }), i.querySelectorAll("[data-chip]").forEach((ge) => {
    ge.addEventListener("click", () => {
      o = ge.dataset.chip, i.querySelectorAll("[data-chip]").forEach((de) => {
        de.setAttribute("aria-pressed", de.dataset.chip === o ? "true" : "false");
      }), H();
    });
  }), I.addEventListener("click", () => {
    v = "", o = "all", $.value = "", i.querySelectorAll("[data-chip]").forEach((ge) => {
      ge.setAttribute("aria-pressed", ge.dataset.chip === "all" ? "true" : "false");
    }), H();
  });
  const Q = () => {
    if (l.length < 2) {
      T.innerHTML = Ot(
        "Need at least 2 motorcycles for comparison",
        "Seed demo listings or add a second motorcycle listing to compare specs side-by-side."
      );
      return;
    }
    let ge = l[0].id, de = l[1].id;
    const W = l.find((S) => String(S.vehicle.make).toLowerCase().includes("ktm")), oe = l.find((S) => String(S.vehicle.make).toLowerCase().includes("triumph"));
    W && oe && (ge = W.id, de = oe.id);
    const Z = () => {
      var z, N, Y, ce, Ee, le;
      const S = l.find((ve) => ve.id === Number(ge)) || l[0], R = l.find((ve) => ve.id === Number(de)) || l[1] || l[0], $e = Math.min(Number(S.asking_price), Number(R.asking_price)), pe = Math.min(Number(S.vehicle.odometer_km), Number(R.vehicle.odometer_km)), ue = (/* @__PURE__ */ new Set([Number(S.asking_price), Number(R.asking_price)])).size > 1, P = (/* @__PURE__ */ new Set([Number(S.vehicle.odometer_km), Number(R.vehicle.odometer_km)])).size > 1;
      T.innerHTML = `
        <div class="grid grid-2" style="margin-bottom:18px;">
          <div class="field">
            <label for="qc-bike-a">Motorcycle A</label>
            <select id="qc-bike-a">
              ${l.map((ve) => `<option value="${ve.id}" ${ve.id === S.id ? "selected" : ""}>${c(ve.vehicle.year)} ${c(ve.vehicle.make)} ${c(ve.vehicle.model)} (${he(ve.asking_price)})</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="qc-bike-b">Motorcycle B</label>
            <select id="qc-bike-b">
              ${l.map((ve) => `<option value="${ve.id}" ${ve.id === R.id ? "selected" : ""}>${c(ve.vehicle.year)} ${c(ve.vehicle.make)} ${c(ve.vehicle.model)} (${he(ve.asking_price)})</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="compare-matrix-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th class="cmp-metric-col">Metric</th>
                <th class="compare-bike-head">
                  <div class="compare-bike-photo">${(N = (z = S.gallery) == null ? void 0 : z[0]) != null && N.url ? `<img src="${c(S.gallery[0].url)}" alt="${c(S.vehicle.model)}" loading="lazy" decoding="async" />` : Nr()}</div>
                  <strong>${c(S.vehicle.make)} ${c(S.vehicle.model)}</strong>
                </th>
                <th class="compare-bike-head">
                  <div class="compare-bike-photo">${(ce = (Y = R.gallery) == null ? void 0 : Y[0]) != null && ce.url ? `<img src="${c(R.gallery[0].url)}" alt="${c(R.vehicle.model)}" loading="lazy" decoding="async" />` : Nr()}</div>
                  <strong>${c(R.vehicle.make)} ${c(R.vehicle.model)}</strong>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Asking Price</td>
                <td class="tabular"><strong>${he(S.asking_price)}</strong>${ue && Number(S.asking_price) === $e ? '<span class="cmp-winner">Lower</span>' : ""}</td>
                <td class="tabular"><strong>${he(R.asking_price)}</strong>${ue && Number(R.asking_price) === $e ? '<span class="cmp-winner">Lower</span>' : ""}</td>
              </tr>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Year &amp; Odometer</td>
                <td class="tabular">${c(S.vehicle.year)} · ${Nt(S.vehicle.odometer_km)}${P && Number(S.vehicle.odometer_km) === pe ? '<span class="cmp-winner">Less Km</span>' : ""}</td>
                <td class="tabular">${c(R.vehicle.year)} · ${Nt(R.vehicle.odometer_km)}${P && Number(R.vehicle.odometer_km) === pe ? '<span class="cmp-winner">Less Km</span>' : ""}</td>
              </tr>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Engine / Spec</td>
                <td>${c(S.vehicle.engine_spec || S.vehicle.fuel_type)}</td>
                <td>${c(R.vehicle.engine_spec || R.vehicle.fuel_type)}</td>
              </tr>
              <tr>
                <td class="cmp-metric-col">PPI Status</td>
                <td>${S.approved_inspection ? ze(`PPI ${S.approved_inspection.recommendation}`, "success", "✓") : '<span class="muted">Not inspected</span>'}</td>
                <td>${R.approved_inspection ? ze(`PPI ${R.approved_inspection.recommendation}`, "success", "✓") : '<span class="muted">Not inspected</span>'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="flex-between" style="margin-top:16px;">
          <span class="small-text muted">Need 3 motorcycles, completeness scores, and difference highlighting?</span>
          <a href="/compare?ids=${S.id},${R.id}" data-link class="btn btn-primary btn-sm">Open Full Comparison Matrix →</a>
        </div>
      `, (Ee = document.getElementById("qc-bike-a")) == null || Ee.addEventListener("change", (ve) => {
        ge = Number(ve.target.value), Z();
      }), (le = document.getElementById("qc-bike-b")) == null || le.addEventListener("change", (ve) => {
        de = Number(ve.target.value), Z();
      });
    };
    Z();
  }, V = document.getElementById("home-brand-loop-host");
  V && yu(V, pu.createElement(Zm));
  try {
    if (l = (await J("/api/listings?category=bike&page_size=50")).items || [], !l.length) {
      x.textContent = "AUTOSPHERE", g.textContent = "MOTO", b.innerHTML = Nr(), q.innerHTML = `<div style="grid-column:1/-1;">${Ot(
        "No approved motorcycles yet",
        "Sign in as a seller or admin to publish verified motorcycle listings.",
        '<a href="/account" data-link class="btn btn-primary btn-sm">Account &amp; Sign In →</a>'
      )}</div>`, T.innerHTML = Ot("No motorcycles loaded", "Add verified listings to compare motorcycles.");
      return;
    }
    f = Kd(l), A.innerHTML = f.map(
      (de, W) => `
        <button
          type="button"
          class="hero-step-num${W === 0 ? " active" : ""}"
          data-hero-idx="${W}"
          role="tab"
          aria-selected="${W === 0 ? "true" : "false"}"
          title="${c(de.vehicle.make + " " + de.vehicle.model)}"
        >0${W + 1}</button>`
    ).join(""), A.querySelectorAll("[data-hero-idx]").forEach((de) => {
      de.addEventListener("click", () => O(Number(de.dataset.heroIdx)));
    }), O(0), H(), Q(), M();
  } catch (ge) {
    q.innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${c(ge.message)}</div>`;
  }
}
async function tf(i) {
  if (!fe.user) {
    i.innerHTML = Ot(
      "Sign in to manage Pre-Purchase Inspections (PPI/PDI)",
      "Customers, inspectors, garage partners, and admins can track inspection bookings, 12-section checklists, evidence, and PDF reports.",
      `<a href="${c(nn())}" data-link class="btn btn-primary">Sign In</a>`
    );
    return;
  }
  const d = new URLSearchParams(window.location.search);
  let l = d.get("booking") ? Number(d.get("booking")) : null, f = 0;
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
  const v = () => {
    i.querySelectorAll(".scope-tab").forEach((b) => {
      const h = b.dataset.scope === o;
      b.classList.toggle("btn-primary", h), b.classList.toggle("btn-secondary", !h), b.setAttribute("aria-pressed", String(h));
    }), i.querySelectorAll(".insp-item-btn").forEach((b) => {
      const h = Number(b.dataset.id) === Number(l);
      b.classList.toggle("active", h), b.setAttribute("aria-pressed", String(h)), h ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current");
    });
  }, x = async (b = !1) => {
    const h = document.getElementById("insp-list"), A = document.getElementById("insp-detail");
    v();
    try {
      const _ = await J(`/api/inspections/bookings?scope=${o}`);
      if (!_.bookings.length) {
        l = null, h.innerHTML = `<p class="small-text muted">No bookings in '${c(o)}' view. Book a PPI from any motorcycle listing or Evaluate a Bike.</p>`, !b && A && (delete A.dataset.loaded, A.classList.remove("is-loading"), A.innerHTML = '<p class="muted">No inspection bookings found in this view.</p>');
        return;
      }
      (!l || !_.bookings.some((y) => Number(y.id) === Number(l))) && (b || (l = Number(_.bookings[0].id))), h.innerHTML = _.bookings.map(
        (y) => `
          <button type="button" class="insp-item-btn${Number(y.id) === Number(l) ? " active" : ""}" data-id="${y.id}" aria-pressed="${Number(y.id) === Number(l) ? "true" : "false"}">
            <div class="flex-between">
              <strong>#${y.id} • ${c(y.year)} ${c(y.make)} ${c(y.model)}</strong>
              ${ut(y.status)}
            </div>
            <div class="small-text muted">${c(y.location)} • Preferred: ${fn(y.preferred_date)}</div>
            <div class="small-text muted">Fee: ${he(y.fee_amount)} (${c(y.payment_status)})</div>
          </button>`
      ).join(""), h.querySelectorAll(".insp-item-btn").forEach((y) => {
        y.addEventListener("click", () => g(y.dataset.id));
      }), v(), !b && l && await g(l);
    } catch (_) {
      h.innerHTML = `<div class="alert alert-danger">${c(_.message)}</div>`;
    }
  }, g = async (b) => {
    const h = document.getElementById("insp-detail");
    l = Number(b), v();
    const A = ++f;
    h.dataset.loaded === "1" ? h.classList.add("is-loading") : h.innerHTML = '<div class="spinner"></div>';
    try {
      const _ = await J(`/api/inspections/bookings/${b}`);
      if (A !== f) return;
      h.classList.remove("is-loading"), h.dataset.loaded = "1";
      const y = _.booking, D = _.vehicle, q = _.assignments[0] || null, K = St("admin") || q && q.assignee_user_id === fe.user.id && (q.assignee_type !== "garage_partner" || q.acceptance_state === "accepted"), ae = q && q.assignee_user_id === fe.user.id && q.acceptance_state === "pending", $ = _.report ? `
          <div class="alert ${_.report.recommendation === "BUY" ? "alert-success" : _.report.recommendation === "AVOID" ? "alert-danger" : "alert-warn"}">
            <div class="flex-between">
              <div>
                <strong>Recommendation: ${c(_.report.recommendation)}</strong> (Report v${_.report.version} • ${c(_.report.report_date)})
              </div>
              ${ut(_.report.review_status)}
            </div>
            <p style="margin-top:6px;">${c(_.report.recommendation_reasons)}</p>
            <p class="small-text">
              <strong>Estimated Repair Band:</strong> ${he(_.report.repair_total_low)} – ${he(_.report.repair_total_high)}<br/>
              <strong>Assumptions:</strong> ${c(_.report.repair_assumptions)}
            </p>
            ${_.report.market_val_low !== null ? `
              <p class="small-text">
                <strong>Market Range:</strong> ${he(_.report.market_val_low)} – ${he(_.report.market_val_high)}
                | <strong>Negotiation Band:</strong> ${he(_.report.negotiation_low)} – ${he(_.report.negotiation_high)}<br/>
                <em>Basis: ${c(_.report.valuation_basis)}</em>
              </p>` : `<p class="small-text"><em>${c(_.report.valuation_basis || "Market valuation omitted due to sparse comparables.")}</em></p>`}
            <p class="small-text"><strong>Limitations:</strong> ${c(_.report.limitations)}</p>
            <a href="/api/inspections/bookings/${y.id}/report.pdf" target="_blank" class="btn btn-secondary btn-sm">⬇ Download PDF Report</a>
          </div>` : `<div class="alert alert-info small-text">
             ${_.pending_report_count > 0 ? "An inspection report was submitted and is awaiting admin review/approval." : "No formal report submitted yet."}
           </div>`;
      h.innerHTML = `
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <h2 class="h2">Booking #${y.id} — ${c(D.year)} ${c(D.make)} ${c(D.model)}</h2>
            <p class="small-text muted">${Nt(D.odometer_km)} • ${c(y.location)} • Customer: ${c(_.customer.full_name)}</p>
          </div>
          ${ut(y.status)}
        </div>

        ${q ? `
          <div class="alert alert-info small-text" style="margin-bottom:10px;">
            <strong>Assigned To:</strong> ${c(q.assignee_name)} (${c(q.assignee_type)}) —
            Acceptance: ${ut(q.acceptance_state)}
            ${ae ? `
              <div class="flex-row" style="margin-top:8px;">
                <button type="button" class="btn btn-success btn-sm" id="btn-accept-assign">Accept Assignment</button>
                <button type="button" class="btn btn-danger btn-sm" id="btn-reject-assign">Reject Assignment</button>
              </div>` : ""}
          </div>` : '<div class="alert alert-warn small-text" style="margin-bottom:10px;">Awaiting admin assignment to an inspector or garage partner.</div>'}

        ${$}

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
        (I) => `
                  <tr data-key="${c(I.item_key)}">
                    <td><strong>${c(I.item_label)}</strong><div class="small-text muted">${c(I.section.replaceAll("_", " "))}</div></td>
                    <td>
                      <select class="ck-state" ${K ? "" : "disabled"}>
                        <option value="not_tested" ${I.state === "not_tested" ? "selected" : ""}>not_tested</option>
                        <option value="not_checked" ${I.state === "not_checked" ? "selected" : ""}>not_checked</option>
                        <option value="not_applicable" ${I.state === "not_applicable" ? "selected" : ""}>not_applicable</option>
                        <option value="checked" ${I.state === "checked" ? "selected" : ""}>checked</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-cond" ${K ? "" : "disabled"}>
                        <option value="na" ${I.condition_rating === "na" ? "selected" : ""}>na</option>
                        <option value="good" ${I.condition_rating === "good" ? "selected" : ""}>good</option>
                        <option value="fair" ${I.condition_rating === "fair" ? "selected" : ""}>fair</option>
                        <option value="attention" ${I.condition_rating === "attention" ? "selected" : ""}>attention</option>
                        <option value="critical" ${I.condition_rating === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-sev" ${K ? "" : "disabled"}>
                        <option value="none" ${I.severity === "none" ? "selected" : ""}>none</option>
                        <option value="minor" ${I.severity === "minor" ? "selected" : ""}>minor</option>
                        <option value="moderate" ${I.severity === "moderate" ? "selected" : ""}>moderate</option>
                        <option value="major" ${I.severity === "major" ? "selected" : ""}>major</option>
                        <option value="critical" ${I.severity === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td style="min-width:130px;">
                      <input type="number" class="ck-low" value="${I.repair_est_low}" min="0" placeholder="Min" style="width:60px;" ${K ? "" : "disabled"} />
                      <input type="number" class="ck-high" value="${I.repair_est_high}" min="0" placeholder="Max" style="width:60px;" ${K ? "" : "disabled"} />
                    </td>
                    <td style="min-width:160px;">
                      <input type="text" class="ck-defect" value="${c(I.defect_description || I.remarks || "")}" placeholder="Findings / remarks" ${K ? "" : "disabled"} />
                    </td>
                  </tr>`
      ).join("")}
              </tbody>
            </table>
          </div>
          ${K ? '<button type="submit" class="btn btn-primary btn-sm" style="align-self:flex-start;">Save Checklist Progress</button>' : ""}
        </form>

        <div class="section-block" style="margin-top:16px;">
          <h3 class="h3">Photo Evidence (${_.evidence.length})</h3>
          <div class="grid grid-3" style="margin-bottom:10px;">
            ${_.evidence.map(
        (I) => `
              <div class="card" style="padding:8px;">
                <img src="${c(I.url)}" alt="${c(I.caption)}" style="width:100%;height:110px;object-fit:cover;border-radius:6px;" />
                <div class="small-text" style="margin-top:4px;">${c(I.caption)}</div>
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
      `, ae && (h.querySelector("#btn-accept-assign").addEventListener("click", async () => {
        try {
          await J(`/api/inspections/bookings/${y.id}/respond`, {
            method: "POST",
            body: { acceptance_state: "accepted", response_note: "Accepted by partner" }
          }), G("Assignment accepted!", "success"), await g(y.id), x(!0);
        } catch (I) {
          G(I.message, "error");
        }
      }), h.querySelector("#btn-reject-assign").addEventListener("click", async () => {
        try {
          await J(`/api/inspections/bookings/${y.id}/respond`, {
            method: "POST",
            body: { acceptance_state: "rejected", response_note: "Unavailable for slot" }
          }), G("Assignment rejected.", "info"), await g(y.id), x(!0);
        } catch (I) {
          G(I.message, "error");
        }
      })), K && (h.querySelector("#checklist-form").addEventListener("submit", async (I) => {
        I.preventDefault(), await Ke(I.target, async () => {
          const w = [];
          h.querySelectorAll("tbody tr[data-key]").forEach((T) => {
            w.push({
              item_key: T.dataset.key,
              state: T.querySelector(".ck-state").value,
              condition_rating: T.querySelector(".ck-cond").value,
              severity: T.querySelector(".ck-sev").value,
              repair_est_low: Number(T.querySelector(".ck-low").value || 0),
              repair_est_high: Number(T.querySelector(".ck-high").value || 0),
              defect_description: T.querySelector(".ck-defect").value || null
            });
          });
          try {
            await J(`/api/inspections/bookings/${y.id}/checklist`, { method: "PUT", body: { items: w } }), G("Checklist saved! (Untested items remain strictly marked not passed.)", "success"), await g(y.id), x(!0);
          } catch (T) {
            G(T.message, "error");
          }
        });
      }), h.querySelector("#evidence-form").addEventListener("submit", async (I) => {
        I.preventDefault(), await Ke(I.target, async () => {
          const w = h.querySelector("#ev-file").files[0], T = h.querySelector("#ev-caption").value;
          try {
            const M = await Vn(w, "inspection_evidence", "inspection_booking", y.id);
            await J(`/api/inspections/bookings/${y.id}/evidence`, {
              method: "POST",
              body: { file_id: M.file.id, caption: T }
            }), G("Evidence photo uploaded!", "success"), await g(y.id);
          } catch (M) {
            G(M.message, "error");
          }
        });
      }), h.querySelector("#submit-report-form").addEventListener("submit", async (I) => {
        I.preventDefault(), await Ke(I.target, async () => {
          const w = new FormData(I.target);
          try {
            await J(`/api/inspections/bookings/${y.id}/report`, {
              method: "POST",
              body: {
                recommendation: w.get("recommendation"),
                recommendation_reasons: w.get("recommendation_reasons"),
                repair_assumptions: w.get("repair_assumptions")
              }
            }), G("Report submitted for admin approval!", "success"), await g(y.id), x(!0);
          } catch (T) {
            G(T.message, "error");
          }
        });
      }));
    } catch (_) {
      if (A !== f) return;
      h.classList.remove("is-loading"), delete h.dataset.loaded, h.innerHTML = `<div class="alert alert-danger">${c(_.message)}</div>`;
    }
  };
  i.querySelectorAll(".scope-tab").forEach((b) => {
    b.addEventListener("click", () => {
      o = b.dataset.scope, l = null, x();
    });
  }), await x();
}
const nf = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none"
}, mn = Se.forwardRef(({ color: i = "currentColor", size: d = 24, strokeWidth: l, absoluteStrokeWidth: f = !1, className: m = "", altIcon: o, showAlt: v = !1, icon: x, primaryColor: g, secondaryColor: b, disableSecondaryOpacity: h = !1, ...A }, _) => {
  const y = l !== void 0 ? f ? Number(l) * 24 / Number(d) : l : void 0, D = y !== void 0 ? {
    strokeWidth: y,
    stroke: "currentColor"
  } : {}, q = {
    ref: _,
    ...nf,
    width: d,
    height: d,
    color: g || i,
    className: m,
    ...D,
    ...A
  }, ae = [...v && o ? o : x].sort(([, $], [, I]) => {
    const w = $.opacity !== void 0;
    return I.opacity !== void 0 ? 1 : w ? -1 : 0;
  }).map(([$, I]) => {
    const w = I.opacity !== void 0, T = w && !h ? I.opacity : void 0, M = b ? {
      ...I.stroke !== void 0 ? {
        stroke: w ? b : g || i
      } : {
        fill: w ? b : g || i
      }
    } : {};
    return Se.createElement($, {
      ...I,
      ...D,
      ...M,
      opacity: T,
      key: I.key
    });
  });
  return Se.createElement("svg", q, ae);
});
mn.displayName = "HugeiconsIcon";
const rf = [
  ["path", { d: "M18.9905 19H19M18.9905 19C18.3678 19.6175 17.2393 19.4637 16.4479 19.4637C15.4765 19.4637 15.0087 19.6537 14.3154 20.347C13.7251 20.9374 12.9337 22 12 22C11.0663 22 10.2749 20.9374 9.68457 20.347C8.99128 19.6537 8.52349 19.4637 7.55206 19.4637C6.76068 19.4637 5.63218 19.6175 5.00949 19C4.38181 18.3776 4.53628 17.2444 4.53628 16.4479C4.53628 15.4414 4.31616 14.9786 3.59938 14.2618C2.53314 13.1956 2.00002 12.6624 2 12C2.00001 11.3375 2.53312 10.8044 3.59935 9.73817C4.2392 9.09832 4.53628 8.46428 4.53628 7.55206C4.53628 6.76065 4.38249 5.63214 5 5.00944C5.62243 4.38178 6.7556 4.53626 7.55208 4.53626C8.46427 4.53626 9.09832 4.2392 9.73815 3.59937C10.8044 2.53312 11.3375 2 12 2C12.6625 2 13.1956 2.53312 14.2618 3.59937C14.9015 4.23907 15.5355 4.53626 16.4479 4.53626C17.2393 4.53626 18.3679 4.38247 18.9906 5C19.6182 5.62243 19.4637 6.75559 19.4637 7.55206C19.4637 8.55858 19.6839 9.02137 20.4006 9.73817C21.4669 10.8044 22 11.3375 22 12C22 12.6624 21.4669 13.1956 20.4006 14.2618C19.6838 14.9786 19.4637 15.4414 19.4637 16.4479C19.4637 17.2444 19.6182 18.3776 18.9905 19Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M9 12.8929C9 12.8929 10.2 13.5447 10.8 14.5C10.8 14.5 12.6 10.75 15 9.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], af = [
  ["path", { d: "M13.5 13L17 9M14 15C14 16.1046 13.1046 17 12 17C10.8954 17 10 16.1046 10 15C10 13.8954 10.8954 13 12 13C13.1046 13 14 13.8954 14 15Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M6 12C6 8.68629 8.68629 6 12 6C13.0929 6 14.1175 6.29218 15 6.80269", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M2.50006 12.0001C2.50006 7.52172 2.50006 5.28255 3.8913 3.8913C5.28255 2.50006 7.52172 2.50006 12.0001 2.50006C16.4784 2.50006 18.7176 2.50006 20.1088 3.8913C21.5001 5.28255 21.5001 7.52172 21.5001 12.0001C21.5001 16.4784 21.5001 18.7176 20.1088 20.1088C18.7176 21.5001 16.4784 21.5001 12.0001 21.5001C7.52172 21.5001 5.28255 21.5001 3.8913 20.1088C2.50006 18.7176 2.50006 16.4784 2.50006 12.0001Z", stroke: "currentColor", strokeWidth: "1.5", key: "2" }]
], sf = [
  ["circle", { cx: "15", cy: "12", r: "3", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M9 21C10.6569 21 12 19.6569 12 18V15H9C7.34315 15 6 16.3431 6 18C6 19.6569 7.34315 21 9 21Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 9V15H9C7.34315 15 6 13.6569 6 12C6 10.3431 7.34315 9 9 9H12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M12 3V9H9C7.34315 9 6 7.65685 6 6C6 4.34315 7.34315 3 9 3H12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M12 3V9H15C16.6569 9 18 7.65685 18 6C18 4.34315 16.6569 3 15 3H12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }]
], lf = [
  ["path", { d: "M9.72727 2C6.46607 2 4.83546 2 3.70307 2.79784C3.37862 3.02643 3.09058 3.29752 2.8477 3.60289C2 4.66867 2 6.20336 2 9.27273V11.8182C2 14.7814 2 16.2629 2.46894 17.4462C3.22281 19.3486 4.81714 20.8491 6.83836 21.5586C8.09563 22 9.66981 22 12.8182 22C14.6173 22 15.5168 22 16.2352 21.7478C17.3902 21.3424 18.3012 20.4849 18.732 19.3979C19 18.7217 19 17.8751 19 16.1818V15.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M15 7.5C15 7.5 15.5 7.5 16 8.5C16 8.5 17.5882 6 19 5.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M22 7C22 9.76142 19.7614 12 17 12C14.2386 12 12 9.76142 12 7C12 4.23858 14.2386 2 17 2C19.7614 2 22 4.23858 22 7Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M2 12C2 13.8409 3.49238 15.3333 5.33333 15.3333C5.99912 15.3333 6.78404 15.2167 7.43137 15.3901C8.00652 15.5442 8.45576 15.9935 8.60988 16.5686C8.78333 17.216 8.66667 18.0009 8.66667 18.6667C8.66667 20.5076 10.1591 22 12 22", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], of = [
  ["path", { d: "M7.42857 3.36201C11.3996 0.664089 17.136 2.12432 19.2301 6.41803M10.8571 21.9236C15.5839 22.5822 20 18.8952 20 14.2103V10.3333M7.42857 20.6058C5.35602 19.1977 4 16.8583 4 14.2103V9.75757C4 8.57285 4.27144 7.44988 4.75704 6.44444", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M16 13.8C16 16.1196 14.2091 18 12 18C9.79086 18 8 16.1196 8 13.8V10.2C8 9.55584 8.13811 8.94555 8.38493 8.4M12 6C14.2091 6 16 7.8804 16 10.2", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 10.5L12 13.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], cf = [
  ["path", { d: "M7 19H13C15.8284 19 17.2426 19 18.1213 18.1213C19 17.2426 19 15.8284 19 13V10M19 10C19.7002 10 21.0085 11.9943 21.5 12.5M19 10C18.2998 10 16.9915 11.9943 16.5 12.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M5 7L5 17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["circle", { cx: "5", cy: "5", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "2" }],
  ["circle", { cx: "19", cy: "5", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "3" }],
  ["circle", { cx: "5", cy: "19", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "4" }]
], df = [
  ["path", { d: "M10 20.5675C6.57143 21.7248 3.71429 20.5675 2 17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M10 22V18.7579C10 18.1596 10.1839 17.6396 10.4804 17.1699C10.6838 16.8476 10.5445 16.3904 10.1771 16.2894C7.13394 15.4528 5 14.1077 5 9.64606C5 8.48611 5.38005 7.39556 6.04811 6.4464C6.21437 6.21018 6.29749 6.09208 6.31748 5.9851C6.33746 5.87813 6.30272 5.73852 6.23322 5.45932C5.95038 4.32292 5.96871 3.11619 6.39322 2.02823C6.39322 2.02823 7.27042 1.74242 9.26698 2.98969C9.72282 3.27447 9.95075 3.41686 10.1515 3.44871C10.3522 3.48056 10.6206 3.41384 11.1573 3.28041C11.8913 3.09795 12.6476 3 13.5 3C14.3524 3 15.1087 3.09795 15.8427 3.28041C16.3794 3.41384 16.6478 3.48056 16.8485 3.44871C17.0493 3.41686 17.2772 3.27447 17.733 2.98969C19.7296 1.74242 20.6068 2.02823 20.6068 2.02823C21.0313 3.11619 21.0496 4.32292 20.7668 5.45932C20.6973 5.73852 20.6625 5.87813 20.6825 5.9851C20.7025 6.09207 20.7856 6.21019 20.9519 6.4464C21.6199 7.39556 22 8.48611 22 9.64606C22 14.1077 19.8661 15.4528 16.8229 16.2894C16.4555 16.3904 16.3162 16.8476 16.5196 17.1699C16.8161 17.6396 17 18.1596 17 18.7579V22", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], uf = [
  ["path", { d: "M15.5 14.5C18.8137 14.5 21.5 11.8137 21.5 8.5C21.5 5.18629 18.8137 2.5 15.5 2.5C12.1863 2.5 9.5 5.18629 9.5 8.5C9.5 9.38041 9.68962 10.2165 10.0303 10.9697L2.5 18.5V21.5H5.5V19.5H7.5V17.5H9.5L13.0303 13.9697C13.7835 14.3104 14.6196 14.5 15.5 14.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M17.5 6.5L16.5 7.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], pf = [
  ["path", { d: "M2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M8.42857 10L13.5196 16.3964C13.716 16.6432 13.9002 16.8767 14.2159 16.9639C14.3466 17 14.4882 17 14.7714 17C15.0515 17 15.1915 17 15.2984 16.9455C15.5894 16.7973 15.5714 16.4841 15.5714 16.2V13.4286M8.42857 10V7M8.42857 10V17M8.42857 7H9.53035C10.0067 7 10.2448 7 10.4514 7.10018C10.6581 7.20035 10.8056 7.38733 11.1006 7.76128L15.5714 13.4286M8.42857 7H7M8.42857 17H7M8.42857 17H10M15.5714 7V13.4286M15.5714 7H14M15.5714 7H17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], mf = [
  ["path", { d: "M15.5 12C15.5 13.933 13.933 15.5 12 15.5C10.067 15.5 8.5 13.933 8.5 12C8.5 10.067 10.067 8.5 12 8.5C13.933 8.5 15.5 10.067 15.5 12Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M21.011 14.0965C21.5329 13.9558 21.7939 13.8854 21.8969 13.7508C22 13.6163 22 13.3998 22 12.9669V11.0332C22 10.6003 22 10.3838 21.8969 10.2493C21.7938 10.1147 21.5329 10.0443 21.011 9.90358C19.0606 9.37759 17.8399 7.33851 18.3433 5.40087C18.4817 4.86799 18.5509 4.60156 18.4848 4.44529C18.4187 4.28902 18.2291 4.18134 17.8497 3.96596L16.125 2.98673C15.7528 2.77539 15.5667 2.66972 15.3997 2.69222C15.2326 2.71472 15.0442 2.90273 14.6672 3.27873C13.208 4.73448 10.7936 4.73442 9.33434 3.27864C8.95743 2.90263 8.76898 2.71463 8.60193 2.69212C8.43489 2.66962 8.24877 2.77529 7.87653 2.98663L6.15184 3.96587C5.77253 4.18123 5.58287 4.28891 5.51678 4.44515C5.45068 4.6014 5.51987 4.86787 5.65825 5.4008C6.16137 7.3385 4.93972 9.37763 2.98902 9.9036C2.46712 10.0443 2.20617 10.1147 2.10308 10.2492C2 10.3838 2 10.6003 2 11.0332V12.9669C2 13.3998 2 13.6163 2.10308 13.7508C2.20615 13.8854 2.46711 13.9558 2.98902 14.0965C4.9394 14.6225 6.16008 16.6616 5.65672 18.5992C5.51829 19.1321 5.44907 19.3985 5.51516 19.5548C5.58126 19.7111 5.77092 19.8188 6.15025 20.0341L7.87495 21.0134C8.24721 21.2247 8.43334 21.3304 8.6004 21.3079C8.76746 21.2854 8.95588 21.0973 9.33271 20.7213C10.7927 19.2644 13.2088 19.2643 14.6689 20.7212C15.0457 21.0973 15.2341 21.2853 15.4012 21.3078C15.5682 21.3303 15.7544 21.2246 16.1266 21.0133L17.8513 20.034C18.2307 19.8187 18.4204 19.711 18.4864 19.5547C18.5525 19.3984 18.4833 19.132 18.3448 18.5991C17.8412 16.6616 19.0609 14.6226 21.011 14.0965Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }]
], ff = [
  ["path", { d: "M18.7088 3.49534C16.8165 2.55382 14.5009 2 12 2C9.4991 2 7.1835 2.55382 5.29116 3.49534C4.36318 3.95706 3.89919 4.18792 3.4496 4.91378C3 5.63965 3 6.34248 3 7.74814V11.2371C3 16.9205 7.54236 20.0804 10.173 21.4338C10.9067 21.8113 11.2735 22 12 22C12.7265 22 13.0933 21.8113 13.8269 21.4338C16.4576 20.0804 21 16.9205 21 11.2371L21 7.74814C21 6.34249 21 5.63966 20.5504 4.91378C20.1008 4.18791 19.6368 3.95706 18.7088 3.49534Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], vf = [
  ["path", { d: "M13 9.25V3.75C13 2.7835 13.7835 2 14.75 2C15.7165 2 16.5 2.7835 16.5 3.75V9.25C16.5 10.2165 15.7165 11 14.75 11C13.7835 11 13 10.2165 13 9.25Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7.5 20.25V14.75C7.5 13.7835 8.2835 13 9.25 13C10.2165 13 11 13.7835 11 14.75V20.25C11 21.2165 10.2165 22 9.25 22C8.2835 22 7.5 21.2165 7.5 20.25Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M14.75 13L20.25 13C21.2165 13 22 13.7835 22 14.75C22 15.7165 21.2165 16.5 20.25 16.5L14.75 16.5C13.7835 16.5 13 15.7165 13 14.75C13 13.7835 13.7835 13 14.75 13Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M3.75 7.5L9.25 7.5C10.2165 7.5 11 8.2835 11 9.25C11 10.2165 10.2165 11 9.25 11L3.75 11C2.7835 11 2 10.2165 2 9.25C2 8.2835 2.7835 7.5 3.75 7.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M7 3.75C7 4.7165 7.7835 5.5 8.75 5.5H10.5V3.75C10.5 2.7835 9.7165 2 8.75 2C7.7835 2 7 2.7835 7 3.75Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M17 20.25C17 19.2835 16.2165 18.5 15.25 18.5H13.5V20.25C13.5 21.2165 14.2835 22 15.25 22C16.2165 22 17 21.2165 17 20.25Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }],
  ["path", { d: "M20.25 7C19.2835 7 18.5 7.7835 18.5 8.75L18.5 10.5H20.25C21.2165 10.5 22 9.7165 22 8.75C22 7.7835 21.2165 7 20.25 7Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "6" }],
  ["path", { d: "M3.75 17C4.7165 17 5.5 16.2165 5.5 15.25V13.5L3.75 13.5C2.7835 13.5 2 14.2835 2 15.25C2 16.2165 2.7835 17 3.75 17Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "7" }]
], hf = [
  ["path", { d: "M15 2L15.5387 4.39157C15.9957 6.42015 17.5798 8.00431 19.6084 8.46127L22 9L19.6084 9.53873C17.5798 9.99569 15.9957 11.5798 15.5387 13.6084L15 16L14.4613 13.6084C14.0043 11.5798 12.4202 9.99569 10.3916 9.53873L8 9L10.3916 8.46127C12.4201 8.00431 14.0043 6.42015 14.4613 4.39158L15 2Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7 12L7.38481 13.7083C7.71121 15.1572 8.84275 16.2888 10.2917 16.6152L12 17L10.2917 17.3848C8.84275 17.7112 7.71121 18.8427 7.38481 20.2917L7 22L6.61519 20.2917C6.28879 18.8427 5.15725 17.7112 3.70827 17.3848L2 17L3.70827 16.6152C5.15725 16.2888 6.28879 15.1573 6.61519 13.7083L7 12Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], gf = [
  ["path", { d: "M5 14L8.5 17.5L19 6.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], yf = [
  ["path", { d: "M3.74416 16.1113L8.66248 12.5982C9.18807 12.2228 9.5 11.6167 9.5 10.9708V7.5C9.5 4.73858 11.7386 2.5 14.5 2.5H18L14.9811 6.81268C14.7029 7.2102 14.7501 7.75013 15.0932 8.09325L15.9068 8.90675C16.2499 9.24987 16.7898 9.29714 17.1873 9.01888L21.5 6V9.5C21.5 12.2614 19.2614 14.5 16.5 14.5H13.0292C12.3833 14.5 11.7772 14.8119 11.4018 15.3375L7.88869 20.2558C7.33099 21.0366 6.43055 21.5 5.47105 21.5C3.83018 21.5 2.5 20.1698 2.5 18.529C2.5 17.5695 2.96338 16.669 3.74416 16.1113Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], Gl = typeof window > "u" ? Se.useEffect : Se.useLayoutEffect, bf = {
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
}, Qd = { dark: [255, 90, 0], light: [24, 24, 27] }, kf = 150, _f = 200, Yd = 80, Zd = 5, Xd = 5, xf = [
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
], hr = (i, d, l) => Math.min(l, Math.max(d, i)), $t = (i) => i, Jd = (i) => {
  if (!i) return null;
  const d = String(i).trim(), l = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(d);
  if (l) {
    const m = l[1].length === 3 ? l[1].replace(/./g, (o) => o + o) : l[1];
    return [0, 2, 4].map((o) => parseInt(m.slice(o, o + 2), 16));
  }
  const f = d.match(/[\d.]+/g);
  return f && f.length >= 3 && /^(rgba?\(|[\d.\s,]+$)/i.test(d) ? f.slice(0, 3).map((m) => hr(Math.round(parseFloat(m)), 0, 255)) : null;
}, wf = (i) => {
  const [d, l, f] = i.map((m) => m / 255);
  return 0.2126 * d + 0.7152 * l + 0.0722 * f > 0.55 ? "#121016" : "#ffffff";
}, Rn = [3.1, 3.8, 3.5, 4.9, 4.4, 5.8, 5.3, 6.9, 6.5, 8.2, 9.4, 12.4], $f = (i, d, l) => {
  const o = Math.min(...i) * 0.7, v = Math.max(...i), x = i.map((D, q) => [
    q / (i.length - 1) * d,
    6 + (1 - (D - o) / (v - o)) * (l - 6 - 2)
  ]), g = x.length, b = [];
  for (let D = 0; D < g - 1; D++)
    b.push((x[D + 1][1] - x[D][1]) / (x[D + 1][0] - x[D][0]));
  const h = x.map((D, q) => q === 0 ? b[0] : q === g - 1 ? b[g - 2] : b[q - 1] * b[q] > 0 ? (b[q - 1] + b[q]) / 2 : 0);
  for (let D = 0; D < g - 1; D++) {
    if (b[D] === 0) {
      h[D] = 0, h[D + 1] = 0;
      continue;
    }
    const q = h[D] / b[D], K = h[D + 1] / b[D], ae = q * q + K * K;
    if (ae > 9) {
      const $ = 3 / Math.sqrt(ae);
      h[D] = $ * q * b[D], h[D + 1] = $ * K * b[D];
    }
  }
  let A = `M${x[0][0].toFixed(2)},${x[0][1].toFixed(2)}`;
  const _ = [];
  for (let D = 0; D < g - 1; D++) {
    const [q, K] = x[D], [ae, $] = x[D + 1], I = (ae - q) / 3, w = [q + I, K + h[D] * I], T = [ae - I, $ - h[D + 1] * I];
    A += ` C${w[0].toFixed(2)},${w[1].toFixed(2)} ${T[0].toFixed(2)},${T[1].toFixed(2)} ${ae.toFixed(2)},${$.toFixed(2)}`;
    for (let M = 0; M < 12; M++) {
      const L = M / 12, O = 1 - L;
      _.push([
        O * O * O * q + 3 * O * O * L * w[0] + 3 * O * L * L * T[0] + L * L * L * ae,
        O * O * O * K + 3 * O * O * L * w[1] + 3 * O * L * L * T[1] + L * L * L * $
      ]);
    }
  }
  _.push(x[g - 1]);
  const y = `${A} L${d.toFixed(2)},${l.toFixed(2)} L0,${l.toFixed(2)} Z`;
  return { line: A, area: y, samples: _ };
}, Sf = (i, d) => {
  let l = 1;
  for (; l < i.length - 1 && i[l][0] < d; ) l++;
  const [f, m] = i[l - 1], [o, v] = i[l], x = o === f ? 0 : hr((d - f) / (o - f), 0, 1);
  return m + (v - m) * x;
}, Cf = () => {
  const i = Se.useRef(null), d = Se.useRef(null), l = Se.useRef(null), f = Se.useRef(null), m = Se.useRef(null), o = Se.useRef(null), [v, x] = Se.useState(null);
  Gl(() => {
    const A = d.current;
    if (!A) return;
    const _ = () => {
      const D = { width: A.clientWidth, height: A.clientHeight };
      x(
        (q) => q && q.width === D.width && q.height === D.height ? q : D
      );
    };
    _();
    const y = new ResizeObserver(_);
    return y.observe(A), () => y.disconnect();
  }, []);
  const g = Se.useMemo(
    () => v && v.width > 4 && v.height > 4 ? $f(Rn, v.width, v.height) : null,
    [v]
  ), b = (A) => {
    const _ = d.current, y = i.current, D = l.current, q = f.current, K = m.current, ae = o.current;
    if (!g || !_ || !y || !D || !q || !K || !ae) return;
    const $ = _.getBoundingClientRect(), I = hr(A.clientX - $.left, 0, $.width), w = Sf(g.samples, I), T = I / Math.max(1, $.width) * (Rn.length - 1), M = Math.floor(T), L = Math.min(Rn.length - 1, M + 1), O = Rn[M] + (Rn[L] - Rn[M]) * (T - M);
    y.dataset.scrub = "", D.style.transform = `translateX(${I.toFixed(1)}px)`, q.style.transform = `translateY(${w.toFixed(1)}px)`, K.textContent = `${O.toFixed(1)}k`, ae.textContent = `Mo ${Math.round(T) + 1}`;
  }, h = () => {
    i.current && delete i.current.dataset.scrub, m.current && (m.current.textContent = `${Rn[Rn.length - 1].toFixed(1)}k`), o.current && (o.current.textContent = "Verified");
  };
  return /* @__PURE__ */ p.jsxs(
    "div",
    {
      ref: i,
      className: "magic-bento__chart",
      onPointerMove: b,
      onPointerDown: b,
      onPointerLeave: h,
      children: [
        /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__figure", children: [
          /* @__PURE__ */ p.jsxs("span", { ref: m, className: "magic-bento__figure-value", children: [
            Rn[Rn.length - 1].toFixed(1),
            "k"
          ] }),
          /* @__PURE__ */ p.jsx("span", { ref: o, className: "magic-bento__figure-note", children: "Verified" })
        ] }),
        /* @__PURE__ */ p.jsxs("div", { ref: d, className: "magic-bento__plot", children: [
          g && v && /* @__PURE__ */ p.jsxs("svg", { viewBox: `0 0 ${v.width} ${v.height}`, "aria-hidden": "true", children: [
            /* @__PURE__ */ p.jsx("path", { className: "magic-bento__chart-area", d: g.area }),
            /* @__PURE__ */ p.jsx("path", { className: "magic-bento__chart-line", d: g.line, pathLength: "1" })
          ] }),
          /* @__PURE__ */ p.jsx("span", { ref: l, className: "magic-bento__scrub", children: /* @__PURE__ */ p.jsx("span", { ref: f, className: "magic-bento__scrub-dot" }) })
        ] })
      ]
    }
  );
}, eu = [42, 58, 49, 71, 63, 88, 76], Ef = () => /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__bars", children: [
  /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__figure", children: [
    /* @__PURE__ */ p.jsx("span", { className: "magic-bento__figure-value", children: "12-Point" }),
    /* @__PURE__ */ p.jsx("span", { className: "magic-bento__figure-note", children: "PPI Matrix" })
  ] }),
  /* @__PURE__ */ p.jsx("div", { className: "magic-bento__bars-plot", children: eu.map((i, d) => /* @__PURE__ */ p.jsx(
    "span",
    {
      className: "magic-bento__bar",
      "data-peak": i === Math.max(...eu) ? "" : void 0,
      style: $t({ "--h": i / 100, "--i": d })
    },
    d
  )) })
] }), tu = /* @__PURE__ */ p.jsx("svg", { width: "16", height: "18", viewBox: "0 0 16 18", "aria-hidden": "true", children: /* @__PURE__ */ p.jsx(
  "path",
  {
    d: "M2.2 1.6 13.4 9.9c.5.4.3 1.2-.4 1.3l-4.6.6-2.2 4.2c-.3.6-1.2.5-1.4-.1L1.2 2.4c-.2-.6.5-1.1 1-.8Z",
    strokeWidth: "1.2",
    strokeLinejoin: "round"
  }
) }), Mf = () => /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__collab magic-bento__well", children: [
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
        tu,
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
        tu,
        /* @__PURE__ */ p.jsx("span", { className: "magic-bento__cursor-name", children: "Admin" })
      ]
    }
  )
] }), nu = [
  { label: "Engine & Idle", time: "OK" },
  { label: "Brakes & Forks", time: "OK" },
  { label: "Docs & Chassis", time: "OK" },
  { label: "Report Signoff", time: "LIVE" }
], Lf = () => /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__flow", style: $t({ "--n": nu.length }), children: [
  /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__flow-trigger magic-bento__tile", children: [
    /* @__PURE__ */ p.jsx("span", { className: "magic-bento__flow-glyph", children: /* @__PURE__ */ p.jsx(mn, { icon: cf, size: 15, strokeWidth: 1.8 }) }),
    /* @__PURE__ */ p.jsxs("span", { className: "magic-bento__flow-copy", children: [
      /* @__PURE__ */ p.jsx("span", { className: "magic-bento__flow-name", children: "PPI Verification Pipeline" }),
      /* @__PURE__ */ p.jsx("span", { className: "magic-bento__flow-meta magic-bento__flow-hash", children: "12-section audit" })
    ] })
  ] }),
  /* @__PURE__ */ p.jsxs("ol", { className: "magic-bento__steps magic-bento__well", children: [
    /* @__PURE__ */ p.jsx("span", { className: "magic-bento__rail", "aria-hidden": "true", children: /* @__PURE__ */ p.jsx("span", { className: "magic-bento__rail-fill" }) }),
    nu.map((i, d) => /* @__PURE__ */ p.jsxs("li", { className: "magic-bento__step", style: $t({ "--i": d }), children: [
      /* @__PURE__ */ p.jsxs("span", { className: "magic-bento__status", children: [
        /* @__PURE__ */ p.jsx("span", { className: "magic-bento__pending" }),
        /* @__PURE__ */ p.jsx("span", { className: "magic-bento__spinner" }),
        /* @__PURE__ */ p.jsx("span", { className: "magic-bento__done", children: /* @__PURE__ */ p.jsx(mn, { icon: gf, size: 11, strokeWidth: 2.6 }) })
      ] }),
      i.label,
      /* @__PURE__ */ p.jsx("span", { className: "magic-bento__step-time", children: i.time })
    ] }, i.label))
  ] })
] }), Vl = [
  { icon: vf, x: "17%", y: "24%" },
  { icon: df, x: "83%", y: "24%" },
  { icon: sf, x: "17%", y: "78%" },
  { icon: pf, x: "83%", y: "78%" }
], Pf = () => /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__hub", children: [
  /* @__PURE__ */ p.jsx("svg", { className: "magic-bento__hub-links", viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", children: Vl.map((i) => /* @__PURE__ */ p.jsx("line", { x1: parseFloat(i.x), y1: parseFloat(i.y), x2: "50", y2: "51", pathLength: "1" }, i.x + i.y)) }),
  Vl.map((i, d) => /* @__PURE__ */ p.jsx(
    "span",
    {
      className: "magic-bento__packet",
      style: $t({ "--x": i.x, "--y": i.y, "--i": d })
    },
    `packet-${d}`
  )),
  Vl.map((i, d) => /* @__PURE__ */ p.jsx(
    "span",
    {
      className: "magic-bento__hub-node magic-bento__tile",
      style: $t({ "--x": i.x, "--y": i.y, "--s": "26px", "--i": d + 1 }),
      children: /* @__PURE__ */ p.jsx(mn, { icon: i.icon, size: 14, strokeWidth: 1.8 })
    },
    i.x + i.y
  )),
  /* @__PURE__ */ p.jsx(
    "span",
    {
      className: "magic-bento__hub-node magic-bento__tile",
      style: $t({ "--x": "50%", "--y": "51%", "--s": "34px", "--i": 0 }),
      children: /* @__PURE__ */ p.jsx(mn, { icon: hf, size: 17, strokeWidth: 1.8 })
    }
  )
] }), Nf = [
  { icon: uf, label: "ID Check" },
  { icon: of, label: "RC Docs" }
], jf = () => /* @__PURE__ */ p.jsx("div", { className: "magic-bento__shield", children: Nf.map((i, d) => /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__setting magic-bento__tile", children: [
  /* @__PURE__ */ p.jsx(mn, { icon: i.icon, size: 14, strokeWidth: 1.8 }),
  /* @__PURE__ */ p.jsx("span", { className: "magic-bento__setting-label", children: i.label }),
  /* @__PURE__ */ p.jsx("span", { className: "magic-bento__switch", style: $t({ "--i": d }) })
] }, i.label)) }), Tf = {
  analytics: Cf,
  dashboard: Ef,
  collaboration: Mf,
  automation: Lf,
  integration: Pf,
  security: jf
}, ru = /* @__PURE__ */ new Set([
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
]), If = /* @__PURE__ */ new Set([
  "magic-bento-wait",
  "magic-bento-run",
  "magic-bento-check",
  "magic-bento-rail",
  "magic-bento-fade"
]), au = (i) => {
  var l, f;
  const d = (f = (l = i.effect) == null ? void 0 : l.getTiming) == null ? void 0 : f.call(l);
  return d ? d.iterations !== 1 / 0 : !1;
}, iu = (i) => i.animationName || "", Rf = ({
  items: i = xf,
  columns: d = 4,
  rowHeight: l = 200,
  gap: f = 12,
  radius: m = 20,
  theme: o = "dark",
  glowColor: v = "255, 90, 0",
  textAutoHide: x = !0,
  enableBorderGlow: g = !0,
  enableSpotlight: b = !0,
  spotlightRadius: h = 300,
  enableStars: A = !1,
  particleCount: _ = 24,
  enableTilt: y = !1,
  enableMagnetism: D = !1,
  clickEffect: q = !0,
  intro: K = !0,
  disableAnimations: ae = !1,
  onItemClick: $,
  className: I = "",
  style: w
}) => {
  const T = Se.useRef(null), M = Se.useRef([]), L = Se.useRef([]), O = Se.useRef([]), ee = Se.useRef(null), [H, E] = Se.useState(Math.max(1, Math.round(d))), Q = o === "light" ? "light" : "dark", V = Jd(v) ?? Qd[Q], te = {
    items: i,
    columns: Math.max(1, Math.round(d)),
    gap: Math.max(0, f),
    enableBorderGlow: g,
    enableSpotlight: b,
    spotlightRadius: Math.max(40, h),
    enableStars: A,
    particleCount: hr(Math.round(_), 0, 120),
    enableTilt: y,
    enableMagnetism: D,
    clickEffect: q,
    intro: K,
    disableAnimations: ae,
    onItemClick: $,
    glow: V
  }, Ce = Se.useRef(te);
  Ce.current = te, Gl(() => {
    const Z = T.current;
    if (!Z) return;
    const S = window.matchMedia("(prefers-reduced-motion: reduce)").matches, R = !Ce.current.disableAnimations && !S, $e = R && Ce.current.intro;
    R ? Z.dataset.motion = "" : delete Z.dataset.motion, $e ? Z.dataset.intro = "" : delete Z.dataset.intro;
    const pe = { x: -1e5, y: -1e5, inside: !1, down: -1 }, ue = { x: -1e5, y: -1e5, near: 0, ready: !1 }, P = [], z = { x: 0, y: 0, t: -1, duration: 1.1, reach: 800 };
    let N = [], Y = null, ce = !0, Ee = 0, le = 0, ve = !0, Te = !$e, Ae = 0, De = 0;
    const pt = [], gt = (se) => (P[se] || (P[se] = {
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
    }), P[se]), Ie = (se, me, je, Fe) => {
      me.written[je] !== Fe && (me.written[je] = Fe, se.style.setProperty(je, Fe));
    }, Pe = () => {
      ce = !1, Y = Z.getBoundingClientRect(), N = M.current.map((me) => me ? me.getBoundingClientRect() : null);
      const se = Math.min(window.devicePixelRatio || 1, 2);
      O.current.forEach((me, je) => {
        const Fe = N[je];
        if (!me || !Fe) return;
        const ot = Math.max(1, Math.round(Fe.width * se)), Yt = Math.max(1, Math.round(Fe.height * se));
        (me.width !== ot || me.height !== Yt) && (me.width = ot, me.height = Yt);
      });
    }, He = (se, me) => {
      const je = Ce.current.particleCount, Fe = gt(se);
      return Fe.particles && Fe.particles.length === je || (Fe.particles = Array.from({ length: je }, () => ({
        x: Math.random() * me.width,
        y: Math.random() * me.height,
        vx: (Math.random() - 0.5) * 6,
        vy: -4 - Math.random() * 10,
        size: 0.6 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        rate: 1.2 + Math.random() * 2.4
      }))), Fe.particles;
    }, Je = (se, me, je, Fe, ot, Yt, En) => {
      const hn = O.current[se];
      if (!hn) return;
      const Ft = hn.getContext("2d");
      if (!Ft) return;
      const Kn = hn.width / Math.max(1, me.width);
      if (Ft.setTransform(1, 0, 0, 1, 0, 0), Ft.clearRect(0, 0, hn.width, hn.height), je.stars < 4e-3) return;
      const an = Ce.current, Ge = He(se, me), jt = an.spotlightRadius * 0.75, [Mt, _e, Mn] = an.glow;
      Ft.setTransform(Kn, 0, 0, Kn, 0, 0);
      for (const Qe of Ge) {
        Qe.x += Qe.vx * Yt, Qe.y += Qe.vy * Yt, Qe.y < -4 && (Qe.y = me.height + 4, Qe.x = Math.random() * me.width), Qe.x < -4 && (Qe.x = me.width + 4), Qe.x > me.width + 4 && (Qe.x = -4);
        const sn = Math.hypot(Qe.x - Fe, Qe.y - ot) / jt;
        if (sn >= 1) continue;
        const gr = 1 - sn * sn * (3 - 2 * sn), gn = 0.55 + 0.45 * Math.sin(En * 1e-3 * Qe.rate + Qe.phase), An = je.stars * gr * gn;
        An < 0.01 || (Ft.fillStyle = `rgba(${Mt}, ${_e}, ${Mn}, ${An.toFixed(3)})`, Ft.beginPath(), Ft.arc(Qe.x, Qe.y, Qe.size, 0, Math.PI * 2), Ft.fill());
      }
    }, mt = (se, me) => {
      if (!(!R || !se.getAnimations))
        for (const je of se.getAnimations({ subtree: !0 })) {
          if (!me.has(iu(je)) || !au(je)) continue;
          const Fe = je.effect instanceof KeyframeEffect ? je.effect.target : null;
          Fe instanceof Element && Fe.classList.contains("magic-bento__cursor") || (je.currentTime = 0, je.play());
        }
    }, Oe = (se, me, je) => {
      !R || !Y || (z.x = se, z.y = me, z.t = 0, z.duration = je, z.reach = Math.max(
        Math.hypot(se - Y.left, me - Y.top),
        Math.hypot(se - Y.right, me - Y.top),
        Math.hypot(se - Y.left, me - Y.bottom),
        Math.hypot(se - Y.right, me - Y.bottom)
      ) + 140);
    }, lt = (se) => {
      Ee = 0;
      const me = Math.min(0.05, (se - le) / 1e3 || 0);
      le = se, ce && Pe();
      const je = Ce.current, Fe = L.current;
      let ot = !1;
      const Yt = je.spotlightRadius * 0.5, En = pe.inside && Y && pe.x > Y.left - Yt && pe.x < Y.right + Yt && pe.y > Y.top - Yt && pe.y < Y.bottom + Yt ? 1 : 0;
      !ue.ready && En && (ue.x = pe.x, ue.y = pe.y, ue.ready = !0);
      const hn = 1 - Math.exp(-me / 0.05);
      ue.x += (pe.x - ue.x) * hn, ue.y += (pe.y - ue.y) * hn;
      const Ft = 1 - Math.exp(-me / (En > ue.near ? 0.12 : 0.4));
      ue.near += (En - ue.near) * Ft, Math.abs(En - ue.near) < 2e-3 ? ue.near = En : ot = !0, Math.abs(pe.x - ue.x) + Math.abs(pe.y - ue.y) > 0.3 && (ot = !0);
      let Kn = 0, an = 0;
      if (z.t >= 0) {
        z.t += me;
        const Ge = Math.min(1, z.t / z.duration);
        Kn = z.reach * (1 - Math.pow(1 - Ge, 2.2)), an = Math.pow(1 - Ge, 1.3), Ge >= 1 ? (z.t = -1, an = 0) : ot = !0;
      }
      Fe.forEach((Ge, jt) => {
        const Mt = N[jt];
        if (!Ge || !Mt) return;
        const _e = gt(jt), Mn = ue.x - Mt.left, Qe = ue.y - Mt.top, sn = pe.x - Mt.left, gr = pe.y - Mt.top, gn = pe.inside && Te && sn >= 0 && gr >= 0 && sn <= Mt.width && gr <= Mt.height;
        gn !== _e.active && (_e.active = gn, gn ? (Ge.dataset.active = "", se - (pt[jt] || -1e9) > 3200 && Ge.querySelector(".magic-bento__steps") && (pt[jt] = se, mt(Ge, If))) : delete Ge.dataset.active);
        const An = gn && je.enableSpotlight ? 1 : 0;
        _e.hot += (An - _e.hot) * (1 - Math.exp(-me / (An > _e.hot ? 0.14 : 0.32))), Math.abs(An - _e.hot) < 2e-3 ? _e.hot = An : ot = !0;
        const Ln = hr(sn / Math.max(1, Mt.width), 0, 1) - 0.5, ia = hr(gr / Math.max(1, Mt.height), 0, 1) - 0.5, sa = gn && je.enableTilt && R, Ua = gn && je.enableMagnetism && R, jr = [
          sa ? -ia * 2 * Zd : 0,
          sa ? Ln * 2 * Zd : 0,
          Ua ? Ln * 2 * Xd : 0,
          Ua ? ia * 2 * Xd : 0
        ], Va = [
          ["rx", "vrx"],
          ["ry", "vry"],
          ["tx", "vtx"],
          ["ty", "vty"]
        ], Tr = Math.max(1, Math.ceil(me / (1 / 240))), yr = me / Tr;
        Va.forEach(([qt, Ye], oa) => {
          for (let Ir = 0; Ir < Tr; Ir++)
            _e[Ye] += (170 * (jr[oa] - _e[qt]) - 20 * _e[Ye]) * yr, _e[qt] += _e[Ye] * yr;
          Math.abs(jr[oa] - _e[qt]) < 2e-3 && Math.abs(_e[Ye]) < 0.01 ? (_e[qt] = jr[oa], _e[Ye] = 0) : ot = !0;
        });
        const la = pe.down === jt && je.clickEffect && R ? 0.985 : 1;
        for (let qt = 0; qt < Tr; qt++)
          _e.vpress += (420 * (la - _e.press) - 28 * _e.vpress) * yr, _e.press += _e.vpress * yr;
        if (Math.abs(la - _e.press) < 2e-4 && Math.abs(_e.vpress) < 1e-3 ? (_e.press = la, _e.vpress = 0) : ot = !0, Ie(Ge, _e, "--mb-x", `${Mn.toFixed(1)}px`), Ie(Ge, _e, "--mb-y", `${Qe.toFixed(1)}px`), Ie(Ge, _e, "--mb-near", (je.enableBorderGlow ? ue.near : 0).toFixed(3)), Ie(Ge, _e, "--mb-hot", _e.hot.toFixed(3)), Ie(Ge, _e, "--mb-rx", `${_e.rx.toFixed(3)}deg`), Ie(Ge, _e, "--mb-ry", `${_e.ry.toFixed(3)}deg`), Ie(Ge, _e, "--mb-tx", `${_e.tx.toFixed(2)}px`), Ie(Ge, _e, "--mb-ty", `${_e.ty.toFixed(2)}px`), Ie(Ge, _e, "--mb-press", _e.press.toFixed(4)), Ie(Ge, _e, "--mb-wx", `${(z.x - Mt.left).toFixed(1)}px`), Ie(Ge, _e, "--mb-wy", `${(z.y - Mt.top).toFixed(1)}px`), Ie(Ge, _e, "--mb-wr", `${Kn.toFixed(1)}px`), Ie(Ge, _e, "--mb-wa", an.toFixed(3)), je.enableStars && O.current[jt]) {
          const qt = gn && R ? 1 : 0;
          _e.stars += (qt - _e.stars) * (1 - Math.exp(-me / (qt ? 0.3 : 0.5))), _e.stars < 4e-3 && !qt && (_e.stars = 0), _e.stars > 0 || qt ? (Je(jt, Mt, _e, Mn, Qe, me, se), _e.drawn = !0, ot = !0) : _e.drawn && (Je(jt, Mt, _e, Mn, Qe, me, se), _e.drawn = !1);
        }
      }), ot && ve && (Ee = requestAnimationFrame(lt));
    }, Ue = () => {
      Ee || !ve || (le = performance.now(), Ee = requestAnimationFrame(lt));
    }, nt = (se) => {
      if (!(se instanceof Element)) return -1;
      const me = se.closest(".magic-bento__card");
      return me instanceof HTMLElement ? L.current.indexOf(me) : -1;
    }, yt = (se) => {
      pe.x = se.clientX, pe.y = se.clientY, pe.inside = !0, Ue();
    }, Ct = (se) => {
      se.relatedTarget || (pe.inside = !1, pe.down = -1, Ue());
    }, Et = (se) => {
      pe.x = se.clientX, pe.y = se.clientY, pe.inside = !0, pe.down = nt(se.target), Ue();
    }, Kt = () => {
      pe.down < 0 || (pe.down = -1, Ue());
    }, rn = (se, me, je) => {
      const Fe = Ce.current, ot = L.current[se];
      ot && (Fe.clickEffect && (ce && Pe(), Oe(me, je, 1.1), mt(ot, ru), pt[se] = performance.now()), Ue());
    }, Sn = (se) => {
      const me = nt(se.target), je = L.current[me];
      if (je)
        if (se.detail === 0) {
          const Fe = je.getBoundingClientRect();
          rn(me, Fe.left + Fe.width / 2, Fe.top + Fe.height / 2);
        } else rn(me, se.clientX, se.clientY);
    }, Wn = (se) => {
      if (se.key !== "Enter" && se.key !== " ") return;
      const me = L.current[nt(se.target)];
      !me || se.target !== me || me.tagName === "A" || (se.preventDefault(), me.click());
    }, Gn = () => {
      ce = !0, Ue();
    }, Ve = new ResizeObserver(() => {
      const se = Ce.current, me = Z.clientWidth, je = (ot) => (me - se.gap * (ot - 1)) / ot, Fe = je(se.columns) >= kf ? se.columns : se.columns >= 2 && je(2) >= _f ? 2 : 1;
      E(Fe), ce = !0, Ue();
    });
    Ve.observe(Z);
    const Qt = () => {
      Te = !0;
      let se = 0;
      M.current.forEach((me) => {
        me && (me.style.setProperty("--mb-delay", `${se++ * Yd}ms`), me.dataset.state = "in");
      }), ce && Pe(), De = window.setTimeout(() => {
        Y && Oe(Y.left, Y.top, 1.7), Ue();
      }, 260), Ae = window.setTimeout(
        () => {
          M.current.forEach((me) => me == null ? void 0 : me.style.setProperty("--mb-delay", "0ms"));
        },
        se * Yd + 2600
      ), Ue();
    };
    let Ze = null;
    if ($e && typeof IntersectionObserver < "u")
      Ze = new IntersectionObserver(
        (se, me) => {
          se.some((je) => je.isIntersecting) && (me.disconnect(), Qt());
        },
        { threshold: 0.15 }
      ), Ze.observe(Z);
    else if (M.current.forEach((se) => {
      se && (se.style.setProperty("--mb-delay", "0ms"), se.dataset.state = "in");
    }), R)
      for (const se of Z.getAnimations ? Z.getAnimations({ subtree: !0 }) : [])
        ru.has(iu(se)) && au(se) && se.finish();
    const Cn = new IntersectionObserver((se) => {
      ve = se.some((me) => me.isIntersecting), ve && (ce = !0, Ue());
    });
    return Cn.observe(Z), window.addEventListener("pointermove", yt, { passive: !0 }), window.addEventListener("pointerdown", Et, { passive: !0 }), window.addEventListener("pointerup", Kt, { passive: !0 }), window.addEventListener("pointercancel", Kt, { passive: !0 }), window.addEventListener("scroll", Gn, { passive: !0, capture: !0 }), window.addEventListener("resize", Gn, { passive: !0 }), document.addEventListener("pointerout", Ct), Z.addEventListener("click", Sn), Z.addEventListener("keydown", Wn), ee.current = {
      sync: () => {
        M.current.forEach((se) => {
          !se || !Te && $e || se.dataset.state !== "in" && (se.style.setProperty("--mb-delay", "0ms"), se.dataset.state = "in");
        }), ce = !0, Ue();
      }
    }, () => {
      cancelAnimationFrame(Ee), window.clearTimeout(Ae), window.clearTimeout(De), Ze == null || Ze.disconnect(), Cn.disconnect(), Ve.disconnect(), window.removeEventListener("pointermove", yt), window.removeEventListener("pointerdown", Et), window.removeEventListener("pointerup", Kt), window.removeEventListener("pointercancel", Kt), window.removeEventListener("scroll", Gn, { capture: !0 }), window.removeEventListener("resize", Gn), document.removeEventListener("pointerout", Ct), Z.removeEventListener("click", Sn), Z.removeEventListener("keydown", Wn), ee.current = null;
    };
  }, []), Gl(() => {
    var Z;
    (Z = ee.current) == null || Z.sync();
  }, [i, H, l, f, m, A, b, g]);
  const ge = Qd[Q], de = Jd(v) ?? ge, W = Math.max(0, m), oe = Math.max(1, H);
  return M.current.length = i.length, L.current.length = i.length, O.current.length = i.length, /* @__PURE__ */ p.jsx(
    "div",
    {
      ref: T,
      className: `magic-bento ${I}`.trim(),
      "data-autohide": x ? "" : void 0,
      "data-motion": ae ? void 0 : "",
      "data-intro": K && !ae ? "" : void 0,
      style: {
        ...$t({
          ...bf[Q],
          "--mb-glow-rgb": V.join(", "),
          "--mb-accent-rgb": de.join(", "),
          "--mb-accent-ink": wf(de),
          "--mb-radius": `${W}px`,
          "--mb-inner-radius": `${Math.round(hr(W * 0.5, 6, 12))}px`,
          "--mb-pad": `${Math.round(hr(W * 0.85, 14, 20))}px`,
          "--mb-spot-size": `${Math.max(40, h)}px`,
          "--mb-border-size": `${Math.round(Math.max(40, h) * 0.75)}px`
        }),
        gridTemplateColumns: `repeat(${oe}, minmax(0, 1fr))`,
        gridAutoRows: `minmax(${l}px, auto)`,
        gap: `${Math.max(0, f)}px`,
        ...w
      },
      children: i.map((Z, S) => {
        const R = Z ?? {}, $e = typeof R.visual == "string" ? Tf[R.visual] : null, pe = $e ? /* @__PURE__ */ p.jsx($e, {}) : typeof R.visual == "string" ? null : R.visual, ue = !!(R.href || R.onClick || $), P = (Y) => {
          var ce;
          (ce = R.onClick) == null || ce.call(R, Y), $ == null || $(R, S);
        }, z = {
          ref: (Y) => {
            L.current[S] = Y;
          },
          className: "magic-bento__card",
          "data-clickable": ue ? "" : void 0,
          "data-image": R.image ? "" : void 0,
          onClick: ue ? P : void 0
        }, N = /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
          R.image && /* @__PURE__ */ p.jsx("img", { className: "magic-bento__image", src: R.image, alt: "", draggable: !1 }),
          R.image && /* @__PURE__ */ p.jsx("span", { className: "magic-bento__scrim" }),
          b && /* @__PURE__ */ p.jsx("span", { className: "magic-bento__light" }),
          A && /* @__PURE__ */ p.jsx(
            "canvas",
            {
              ref: (Y) => {
                O.current[S] = Y;
              },
              className: "magic-bento__stars",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ p.jsx("div", { className: "magic-bento__content", children: R.content ?? /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
            (R.icon || R.label) && /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__header", children: [
              R.icon && /* @__PURE__ */ p.jsx("span", { className: "magic-bento__icon", children: R.icon }),
              R.label && /* @__PURE__ */ p.jsx("span", { className: "magic-bento__label", children: R.label })
            ] }),
            pe && /* @__PURE__ */ p.jsx("div", { className: "magic-bento__visual", "aria-hidden": "true", children: pe }),
            (R.title || R.description) && /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__text", children: [
              R.title && /* @__PURE__ */ p.jsx("h3", { className: "magic-bento__title", children: R.title }),
              R.description && /* @__PURE__ */ p.jsx("p", { className: "magic-bento__description", children: R.description })
            ] })
          ] }) }),
          /* @__PURE__ */ p.jsx("span", { className: "magic-bento__rim" }),
          /* @__PURE__ */ p.jsx("span", { className: "magic-bento__border" })
        ] });
        return /* @__PURE__ */ p.jsx(
          "div",
          {
            ref: (Y) => {
              M.current[S] = Y;
            },
            className: "magic-bento__cell",
            style: {
              gridColumn: `span ${Math.min(oe, Math.max(1, Math.round(R.colSpan ?? 1)))}`,
              gridRow: `span ${Math.max(1, Math.round(R.rowSpan ?? 1))}`
            },
            children: R.href ? /* @__PURE__ */ p.jsx("a", { ...z, href: R.href, "data-link": R.spa ? "" : void 0, target: R.target, rel: R.rel, children: N }) : /* @__PURE__ */ p.jsx(
              "div",
              {
                ...z,
                role: ue ? "button" : void 0,
                tabIndex: ue ? 0 : void 0,
                "aria-label": ue ? R.title : void 0,
                children: N
              }
            )
          },
          R.id ?? S
        );
      })
    }
  );
};
function su(i) {
  return i == null || Number.isNaN(Number(i)) ? "—" : "₹" + Number(i).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}
function Af(i) {
  return i == null ? "—" : Number(i).toLocaleString("en-IN") + " km";
}
function Df(i) {
  return i ? String(i).slice(0, 10) : "—";
}
function Bf({
  item: i,
  fee: d,
  isInCompare: l,
  onBookPpi: f,
  onToggleCompare: m,
  onChatSeller: o,
  onAddToGarage: v,
  onReportListing: x,
  onNavigate: g
}) {
  var K, ae;
  const b = i.vehicle || {}, h = i.gallery || [], A = i.seller || {}, _ = i.completeness || { completeness_score: 0, factors: [], disclaimer: "" }, y = A.verified_badges || [], D = i.approved_inspection, q = [
    {
      id: "specs-overview",
      colSpan: 2,
      rowSpan: 2,
      content: /* @__PURE__ */ p.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ p.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ p.jsx(mn, { icon: mf, size: 16, strokeWidth: 1.8 }) }),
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
              Af(b.odometer_km)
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
            /* @__PURE__ */ p.jsx("dd", { children: Df(i.created_at) })
          ] })
        ] }),
        h.length > 1 && /* @__PURE__ */ p.jsx("div", { className: "mb-bike-thumbs", children: h.slice(1, 4).map(($) => /* @__PURE__ */ p.jsx("img", { src: $.url, alt: $.original_name || "Vehicle gallery", loading: "lazy" }, $.id)) })
      ] })
    },
    {
      id: "pricing-action",
      colSpan: 2,
      rowSpan: 1,
      content: /* @__PURE__ */ p.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ p.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ p.jsx(mn, { icon: af, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ p.jsx("span", { className: "magic-bento__label", children: "02 · Pricing & Quick Actions" })
        ] }),
        /* @__PURE__ */ p.jsxs("div", { className: "mb-bike-price-row", children: [
          /* @__PURE__ */ p.jsxs("div", { children: [
            /* @__PURE__ */ p.jsx("div", { className: "mb-bike-price", children: su(i.asking_price) }),
            /* @__PURE__ */ p.jsxs("div", { className: "small-text muted", children: [
              i.negotiable ? "Negotiable asking price" : "Fixed asking price",
              " · ",
              i.listing_state.toUpperCase()
            ] })
          ] }),
          /* @__PURE__ */ p.jsxs("div", { className: "flex-row", children: [
            /* @__PURE__ */ p.jsxs("button", { type: "button", className: "btn btn-primary btn-sm", onClick: f, children: [
              "Book PPI (",
              su(d),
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
      icon: /* @__PURE__ */ p.jsx(mn, { icon: rf, size: 16, strokeWidth: 1.8 }),
      label: "03 · PPI Status",
      title: D ? `Approved PPI: ${D.recommendation}` : "PPI Pending / On Demand",
      description: D ? `Report v${D.version} (${D.report_date}). Untested items never count as passed.` : "Book a 12-section visual & mechanical PPI before committing.",
      visual: D ? void 0 : "automation",
      href: D ? `/inspections?booking=${D.booking_id}` : void 0,
      spa: !!D,
      onClick: D ? void 0 : f
    },
    {
      id: "completeness",
      colSpan: 1,
      rowSpan: 1,
      icon: /* @__PURE__ */ p.jsx(mn, { icon: lf, size: 16, strokeWidth: 1.8 }),
      label: "04 · Transparency",
      title: `Completeness: ${_.completeness_score} / 100`,
      description: _.disclaimer || "Reflects listing disclosure completeness, not mechanical condition.",
      visual: "dashboard"
    },
    {
      id: "seller-trust",
      colSpan: 2,
      rowSpan: 1,
      content: /* @__PURE__ */ p.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ p.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ p.jsx(mn, { icon: ff, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ p.jsx("span", { className: "magic-bento__label", children: "05 · Seller Trust & Verified Records" })
        ] }),
        /* @__PURE__ */ p.jsxs("div", { className: "flex-between", style: { gap: 12, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ p.jsxs("div", { children: [
            /* @__PURE__ */ p.jsx("strong", { style: { fontSize: 16, color: "#fff" }, children: A.display_name || "Seller" }),
            /* @__PURE__ */ p.jsxs("div", { className: "small-text muted", children: [
              (A.seller_type || "").replaceAll("_", " "),
              " · ",
              A.city || "India",
              " ·",
              " ",
              (K = A.reputation) != null && K.rating_avg ? `${A.reputation.rating_avg} / 5 (${A.reputation.review_count} reviews)` : "No ratings yet"
            ] })
          ] }),
          /* @__PURE__ */ p.jsx("div", { className: "flex-row", children: y.length > 0 ? y.map(($) => /* @__PURE__ */ p.jsxs("span", { className: "badge badge-accent", children: [
            "✓ ",
            $.replaceAll("_", " ")
          ] }, $)) : /* @__PURE__ */ p.jsx("span", { className: "badge badge-warn", children: "○ No verified badges yet" }) })
        ] }),
        ((ae = _.factors) == null ? void 0 : ae.length) > 0 && /* @__PURE__ */ p.jsx("div", { className: "mb-bike-factors", children: _.factors.slice(0, 4).map(($) => /* @__PURE__ */ p.jsxs("span", { className: "badge badge-info", children: [
          "• ",
          $
        ] }, $)) })
      ] })
    },
    {
      id: "lifecycle-tools",
      colSpan: 2,
      rowSpan: 1,
      content: /* @__PURE__ */ p.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ p.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ p.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ p.jsx(mn, { icon: yf, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ p.jsx("span", { className: "magic-bento__label", children: "06 · Lifecycle & Ownership Tools" })
        ] }),
        /* @__PURE__ */ p.jsx("p", { className: "small-text muted", style: { margin: "2px 0 8px" }, children: "Carry this motorcycle into My Garage for service & document alerts, browse fitment-matched spare parts, or flag listing discrepancies." }),
        /* @__PURE__ */ p.jsxs("div", { className: "flex-row", children: [
          /* @__PURE__ */ p.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: v, children: "+ Add to My Garage" }),
          /* @__PURE__ */ p.jsx(
            "a",
            {
              href: `/parts?vehicle_category=bike&make=${encodeURIComponent(b.make || "")}&model=${encodeURIComponent(b.model || "")}&year=${b.year || ""}`,
              "data-link": !0,
              className: "btn btn-secondary btn-sm",
              onClick: ($) => {
                g && ($.preventDefault(), g(`/parts?vehicle_category=bike&make=${encodeURIComponent(b.make || "")}&model=${encodeURIComponent(b.model || "")}&year=${b.year || ""}`));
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
              onClick: ($) => {
                g && ($.preventDefault(), g(`/compare?ids=${i.id}`));
              },
              children: "Compare Matrix"
            }
          ),
          /* @__PURE__ */ p.jsx("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: x, children: "Report Listing" })
        ] })
      ] })
    }
  ];
  return /* @__PURE__ */ p.jsx(
    Rf,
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
async function Of(i) {
  var b;
  const d = "bike", l = "Motorcycles & Touring", f = new URLSearchParams(window.location.search);
  i.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Verified Marketplace · 2-Wheelers</span>
        <h1 class="h1" style="margin-top:10px;">${c(l)}</h1>
        <p class="muted">Filter motorcycles by make, model, budget, year, kilometres, fuel, transmission, and city. Add up to 3 bikes to compare side-by-side.</p>
      </div>
      <div class="flex-row">
        <a href="/compare" data-link class="btn btn-primary">Compare Bikes (${vn().length}) →</a>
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
            ${["Petrol", "Diesel", "CNG", "Electric", "Hybrid"].map((h) => `<option value="${h}" ${f.get("fuel_type") === h ? "selected" : ""}>${h}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="f-trans">Transmission</label>
          <select id="f-trans" name="transmission">
            <option value="">Any</option>
            ${["Manual", "Automatic", "CVT", "AMT"].map((h) => `<option value="${h}" ${f.get("transmission") === h ? "selected" : ""}>${h}</option>`).join("")}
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
      <div class="state-box"><div class="spinner"></div><p>Loading ${c(d)}s...</p></div>
    </div>
    <div id="market-pagination" class="flex-between" style="margin-top:24px;" hidden></div>
  `;
  const m = document.getElementById("market-filter-form");
  let o = Math.max(1, Number(f.get("page") || 1));
  const v = 24, x = async (h = o) => {
    var $, I;
    o = h;
    const A = document.getElementById("market-results"), _ = document.getElementById("market-count"), y = document.getElementById("market-pagination"), D = new FormData(m), q = new URLSearchParams({ category: d, page: String(o), page_size: String(v) }), K = new URLSearchParams();
    for (const [w, T] of D.entries()) {
      const M = String(T).trim();
      M && (q.set(w, M), (w !== "sort" || M !== "newest") && K.set(w, M));
    }
    o > 1 && K.set("page", String(o));
    const ae = K.toString() ? `${window.location.pathname}?${K.toString()}` : window.location.pathname;
    window.history.replaceState({}, "", ae);
    try {
      const w = await J(`/api/listings?${q.toString()}`), T = Number(w.total || 0), M = Math.max(1, Math.ceil(T / v));
      if (_ && (_.textContent = `${T} motorcycle${T === 1 ? "" : "s"} found`), !w.items.length) {
        A.innerHTML = `<div style="grid-column:1/-1;">${Ot("No matching vehicles found", "Try broadening your price, year, or location filters.")}</div>`, y && (y.hidden = !0);
        return;
      }
      const L = String(D.get("q") || "").trim();
      A.innerHTML = w.items.map((O) => Zl(O, { highlightQuery: L })).join(""), Jl(A), Xl(A), y && (M > 1 ? (y.hidden = !1, y.innerHTML = `
            <span class="small-text muted">Page ${o} of ${M} (${T} total)</span>
            <div class="flex-row">
              <button type="button" id="mkt-prev-btn" class="btn btn-secondary btn-sm" ${o <= 1 ? "disabled" : ""}>← Previous</button>
              <button type="button" id="mkt-next-btn" class="btn btn-secondary btn-sm" ${o >= M ? "disabled" : ""}>Next →</button>
            </div>
          `, ($ = y.querySelector("#mkt-prev-btn")) == null || $.addEventListener("click", () => {
        x(o - 1), window.scrollTo({ top: 0, behavior: "smooth" });
      }), (I = y.querySelector("#mkt-next-btn")) == null || I.addEventListener("click", () => {
        x(o + 1), window.scrollTo({ top: 0, behavior: "smooth" });
      })) : (y.hidden = !0, y.innerHTML = ""));
    } catch (w) {
      A.innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${c(w.message)}</div>`;
    }
  };
  let g = null;
  (b = m.querySelector("#f-q")) == null || b.addEventListener("input", () => {
    clearTimeout(g), g = setTimeout(() => x(1), 180);
  }), m.querySelectorAll("select").forEach((h) => {
    h.addEventListener("change", () => x(1));
  }), m.addEventListener("submit", (h) => {
    h.preventDefault(), x(1);
  }), document.getElementById("reset-filters-btn").addEventListener("click", () => {
    m.reset(), x(1);
  }), await x(o);
}
async function Ff(i, d) {
  var f;
  i.innerHTML = '<div class="state-box"><div class="spinner"></div><p>Loading vehicle showcase...</p></div>';
  try {
    let $ = function(I) {
      ae && yu(
        ae,
        pu.createElement(Bf, {
          item: o,
          fee: x,
          isInCompare: I,
          onBookPpi: y,
          onToggleCompare: _,
          onChatSeller: D,
          onAddToGarage: q,
          onReportListing: K,
          onNavigate: (w) => {
            var T;
            return (T = window.appNavigate) == null ? void 0 : T.call(window, w);
          }
        })
      );
    };
    var l = $;
    const o = (await J(`/api/listings/${d}`)).listing, v = o.vehicle, x = fe.publicSettings.inspection_fee_bike, g = o.gallery && o.gallery.length ? `<img src="${c(o.gallery[0].url)}" alt="${c(v.year + " " + v.make + " " + v.model)}" loading="eager" decoding="async" onerror="this.onerror=null;this.outerHTML='<div class=&quot;img-fallback&quot; style=&quot;display:flex;align-items:center;justify-content:center;width:100%;height:260px;color:var(--muted);&quot;>Image unavailable</div>';" />` : Nr(), b = vn().includes(Number(o.id)), h = o.gallery && o.gallery.length > 1 ? `<div class="grid grid-2" style="margin-top:16px;">${o.gallery.slice(1).map((I) => `<img src="${c(I.url)}" alt="Additional vehicle view" style="width:100%;max-height:200px;object-fit:contain;border-radius:10px;background:var(--bg-deep);padding:8px;border:1px solid var(--border);" />`).join("")}</div>` : "", A = (((f = o.seller) == null ? void 0 : f.display_name) || "AS").split(" ").filter(Boolean).slice(0, 2).map((I) => I[0].toUpperCase()).join("") || "AS";
    i.innerHTML = `
      <section class="top-surface" aria-label="Vehicle Showroom Stage">
        <div class="showcase-inner">
          <div class="flex-between">
            <nav class="breadcrumb-line" aria-label="Breadcrumb">
              <a href="/" data-link>Home</a>
              <span>/</span>
              <a href="/bikes" data-link>Motorcycles</a>
              <span>/</span>
              <span>${c(v.year)} ${c(v.make)} ${c(v.model)}</span>
            </nav>
            <div class="flex-row">
              ${o.is_demo ? ze("DEMO DATA", "demo", "◈") : ""}
              ${ze(o.listing_state, "info", "•")}
              ${ze(`Docs: ${o.document_review_state.replaceAll("_", " ")}`, o.document_review_state === "reviewed" ? "success" : "warn", "✓")}
            </div>
          </div>

          <div class="poster-heading">
            <span class="eyebrow-label" style="justify-content:center;margin-bottom:10px;">
              <span class="status-dot"></span> ${c(v.city || "India")}${v.state ? `, ${c(v.state)}` : ""} · ${c(v.color || "Studio Edition")}
            </span>
            <small>${c(v.make)} · ${c(v.year)}</small>
            <h1>${c(v.model)} ${c(v.variant || "")}</h1>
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
            <span class="spec-value">${c(v.year)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Odometer</span>
            <span class="spec-value">${Nt(v.odometer_km)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Fuel</span>
            <span class="spec-value">${c(v.fuel_type)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Transmission</span>
            <span class="spec-value">${c(v.transmission)}</span>
          </div>
          <div class="spec-strip-actions">
            <button type="button" id="btn-book-ppi" class="btn btn-accent btn-sm">Book PPI (${he(x)})</button>
            <button type="button" id="btn-toggle-compare" class="btn btn-secondary btn-sm">${b ? "✓ In Comparison" : "+ Compare Bike"}</button>
            <button type="button" id="btn-chat-seller" class="btn btn-secondary btn-sm">Message Seller</button>
          </div>
        </div>
      </section>

      <section id="detail-magic-bento" class="section-block" aria-label="Technical Details, Inspection, and Seller Trust"></section>
    `;
    const _ = () => {
      const I = Ji(o.id);
      if (I.limitHit)
        return G("Compare up to 3 motorcycles at once. Remove one from the comparison bar first.", "error"), I;
      const w = document.getElementById("btn-toggle-compare");
      return w && (w.textContent = I.selected ? "✓ In Comparison" : "+ Compare Bike"), $(I.selected), I;
    }, y = () => {
      if (!fe.user) {
        G("Please sign in first to book an inspection.", "error"), window.appNavigate(nn());
        return;
      }
      dt("Book Pre-Purchase Inspection (PPI/PDI)", `
        <div class="alert alert-demo" style="margin-bottom:14px;">
          <strong>Simulated Academic Checkout:</strong> Standard fee ${he(x)} (Comprehensive 1.4x). No real money is charged.
        </div>
        <form id="ppi-book-form" class="form-grid">
          <div class="field">
            <label for="ppi-pkg">Inspection Package</label>
            <select id="ppi-pkg" name="package_type">
              <option value="ppi_standard">PPI Standard (${he(x)})</option>
              <option value="ppi_comprehensive">PPI Comprehensive (${he(Math.round(x * 1.4))})</option>
            </select>
          </div>
          <div class="field">
            <label for="ppi-date">Preferred Date</label>
            <input id="ppi-date" name="preferred_date" type="date" required value="${new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10)}" />
          </div>
          <div class="field full">
            <label for="ppi-loc">Inspection Location</label>
            <input id="ppi-loc" name="location" required value="${c((v.city || "") + (v.state ? ", " + v.state : ""))}" />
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
      `, (I) => {
        I.querySelector("#ppi-book-form").addEventListener("submit", async (w) => {
          w.preventDefault();
          const T = new FormData(w.target);
          try {
            const M = await J("/api/inspections/bookings", {
              method: "POST",
              body: {
                listing_id: o.id,
                package_type: T.get("package_type"),
                preferred_date: T.get("preferred_date"),
                location: T.get("location"),
                payment_method: T.get("payment_method"),
                notes: T.get("notes") || null
              }
            });
            at(), G(`Simulated PPI Booking #${M.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${M.booking.id}`);
          } catch (M) {
            G(M.message, "error");
          }
        });
      });
    }, D = async () => {
      if (!fe.user) {
        G("Please sign in to message the seller.", "error"), window.appNavigate(nn());
        return;
      }
      if (fe.user.id === o.seller_id) {
        G("This is your own listing.", "info");
        return;
      }
      try {
        const I = await J("/api/conversations", {
          method: "POST",
          body: {
            context_type: "listing",
            context_id: o.id,
            recipient_user_id: o.seller_id,
            initial_message: `Hi, I am interested in your ${v.year} ${v.make} ${v.model} (Listing #${o.id}).`
          }
        });
        window.appNavigate(`/messages?conv=${I.conversation.id}`);
      } catch (I) {
        G(I.message, "error");
      }
    }, q = async () => {
      if (!fe.user) {
        G("Sign in to add vehicles to My Garage.", "error"), window.appNavigate(nn());
        return;
      }
      try {
        await J("/api/garage/vehicles", {
          method: "POST",
          body: { listing_id: o.id, current_odometer: v.odometer_km, purchase_price: o.asking_price }
        }), G("Added to My Garage with smart maintenance reminders!", "success"), window.appNavigate("/garage");
      } catch (I) {
        G(I.message, "error");
      }
    }, K = () => {
      if (!fe.user) {
        G("Sign in to report a listing.", "error");
        return;
      }
      dt("Report Listing", `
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
      `, (I) => {
        I.querySelector("#report-listing-form").addEventListener("submit", async (w) => {
          w.preventDefault();
          const T = new FormData(w.target);
          try {
            await J("/api/complaints", {
              method: "POST",
              body: { target_type: "listing", target_id: o.id, reason: T.get("reason"), details: T.get("details") }
            }), at(), G("Complaint submitted for admin moderation.", "success");
          } catch (M) {
            G(M.message, "error");
          }
        });
      });
    }, ae = document.getElementById("detail-magic-bento");
    $(b), document.getElementById("btn-toggle-compare").addEventListener("click", _), document.getElementById("btn-book-ppi").addEventListener("click", y), document.getElementById("btn-chat-seller").addEventListener("click", D);
  } catch (m) {
    i.innerHTML = `<div class="alert alert-danger">${c(m.message)}</div>`;
  }
}
async function qf(i) {
  if (!fe.user) {
    i.innerHTML = Ot(
      "Sign in to access Messages",
      "Chat safely with sellers, inspectors, and parts suppliers, attach files, or launch a simulated masked call without revealing phone numbers.",
      `<a href="${c(nn())}" data-link class="btn btn-primary">Sign In</a>`
    );
    return;
  }
  const d = new URLSearchParams(window.location.search);
  let l = d.get("conv") ? Number(d.get("conv")) : null;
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
      const v = await J("/api/conversations");
      if (!v.conversations.length) {
        o.innerHTML = '<p class="small-text muted">No conversations yet. Start one from any vehicle listing.</p>';
        return;
      }
      l || (l = v.conversations[0].id), o.innerHTML = v.conversations.map((x) => {
        const g = x.participant_a_id === fe.user.id ? x.participant_b_name : x.participant_a_name;
        return `
            <button type="button" class="card conv-btn" data-id="${x.id}" style="text-align:left;padding:10px;cursor:pointer;border-color:${x.id === l ? "var(--primary)" : "var(--border)"};">
              <div class="flex-between">
                <strong>${c(g)}</strong>
                ${ut(x.status)}
              </div>
              <div class="small-text muted">${c(x.context_type)} ${x.context_id ? `#${x.context_id}` : ""}</div>
              <div class="small-text muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c(x.last_message || "")}</div>
            </button>`;
      }).join(""), o.querySelectorAll(".conv-btn").forEach((x) => {
        x.addEventListener("click", () => {
          l = Number(x.dataset.id), m(l);
        });
      }), await m(l);
    } catch (v) {
      o.innerHTML = `<div class="alert alert-danger">${c(v.message)}</div>`;
    }
  }, m = async (o) => {
    const v = document.getElementById("conv-thread");
    v.innerHTML = '<div class="spinner"></div>';
    try {
      const x = await J(`/api/conversations/${o}`), g = x.conversation, b = g.participant_a_id === fe.user.id ? g.participant_b : g.participant_a, h = g.status === "blocked";
      v.innerHTML = `
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <h2 class="h2">${c(b ? b.full_name : "Participant")}</h2>
            <span class="small-text muted">Context: ${c(g.context_type)} ${g.context_id ? `#${g.context_id}` : ""}</span>
          </div>
          <div class="flex-row">
            <button type="button" id="btn-sim-call" class="btn btn-secondary btn-sm" ${h ? "disabled" : ""}>📞 Simulated Masked Call</button>
            <button type="button" id="btn-block-conv" class="btn btn-ghost btn-sm">${h ? "Unblock" : "Block"}</button>
            <button type="button" id="btn-report-conv" class="btn btn-ghost btn-sm">⚑ Report</button>
          </div>
        </div>

        <div class="chat-messages">
          ${x.messages.map((_) => `
              <div class="msg-bubble ${_.is_simulated_call_event ? "call-event" : _.sender_id === fe.user.id ? "mine" : ""}">
                <div class="small-text muted"><strong>${c(_.sender_name)}</strong> • ${fn(_.created_at)}</div>
                <div>${c(_.body)}</div>
                ${_.attachment_url ? `<div class="small-text" style="margin-top:4px;"><a href="${c(_.attachment_url)}" target="_blank">📎 ${c(_.attachment_name || "Attachment")}</a></div>` : ""}
              </div>`).join("") || '<p class="small-text muted">No messages yet.</p>'}
        </div>

        ${h ? '<div class="alert alert-danger small-text" style="margin-top:10px;">This conversation is blocked. Messaging is disabled.</div>' : `
          <form id="msg-send-form" class="stack" style="margin-top:12px;">
            <div class="msg-compose-row">
              <input id="msg-body" name="body" required class="msg-compose-text" aria-label="Message text" placeholder="Type a message..." />
              <input id="msg-file" type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" class="msg-compose-file" aria-label="Attach image or PDF" />
              <button type="submit" class="btn btn-primary btn-sm">Send</button>
            </div>
          </form>`}
      `;
      const A = v.querySelector("#msg-send-form");
      A && A.addEventListener("submit", async (_) => {
        _.preventDefault(), await Ke(A, async () => {
          const y = v.querySelector("#msg-body").value, D = v.querySelector("#msg-file");
          try {
            let q = null;
            D.files && D.files[0] && (q = (await Vn(D.files[0], "chat_attachment", "conversation", o)).file.id), await J(`/api/conversations/${o}/messages`, {
              method: "POST",
              body: { body: y, attachment_file_id: q }
            }), m(o);
          } catch (q) {
            G(q.message, "error");
          }
        });
      }), v.querySelector("#btn-sim-call").addEventListener("click", async () => {
        try {
          const y = (await J(`/api/conversations/${o}/simulate-call`, { method: "POST" })).simulated_call;
          dt("Simulated Masked Call (Academic Demo)", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED CALL ONLY:</strong> ${c(y.disclaimer)}
            </div>
            <p><strong>Session Reference:</strong> <code>${c(y.session_ref)}</code></p>
            <p><strong>Simulated Masked Bridge:</strong> <code>${c(y.masked_bridge_number)}</code></p>
            <p><strong>Status:</strong> ${c(y.status)}</p>
          `), m(o);
        } catch (_) {
          G(_.message, "error");
        }
      }), v.querySelector("#btn-block-conv").addEventListener("click", async () => {
        try {
          await J(`/api/conversations/${o}/block?block=${!h}`, { method: "POST" }), G(h ? "Conversation unblocked." : "Conversation blocked.", "info"), f();
        } catch (_) {
          G(_.message, "error");
        }
      }), v.querySelector("#btn-report-conv").addEventListener("click", () => {
        dt("Report Conversation", `
          <form id="rep-conv-form" class="form-grid">
            <div class="field full"><label>Reason</label><input name="reason" required placeholder="e.g. Spam or abusive message"/></div>
            <div class="field full"><label>Details</label><textarea name="details" required></textarea></div>
            <div class="field full"><button type="submit" class="btn btn-danger">Submit Report</button></div>
          </form>
        `, (_) => {
          _.querySelector("#rep-conv-form").addEventListener("submit", async (y) => {
            y.preventDefault();
            const D = new FormData(y.target);
            try {
              await J("/api/complaints", {
                method: "POST",
                body: { target_type: "conversation", target_id: o, reason: D.get("reason"), details: D.get("details") }
              }), at(), G("Report submitted for admin review.", "success");
            } catch (q) {
              G(q.message, "error");
            }
          });
        });
      });
    } catch (x) {
      v.innerHTML = `<div class="alert alert-danger">${c(x.message)}</div>`;
    }
  };
  await f();
}
const zf = Array.from({ length: 22 }, (i, d) => 2026 - d), Hf = [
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
function ra(i, d, l = d) {
  if (!i) return;
  const f = String(d ?? "");
  if (f && !Array.from(i.options).some((m) => m.value === f)) {
    const m = document.createElement("option");
    m.value = f, m.textContent = l || f, i.appendChild(m);
  }
  i.value = f;
}
async function Uf(i) {
  const d = new URLSearchParams(window.location.search);
  let l = d.get("system_zone") || "", f = [];
  if (fe.user)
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
            ${f.map(
    (w) => `<option value="${w.garage_vehicle.id}" ${String(w.garage_vehicle.id) === d.get("garage_vehicle_id") ? "selected" : ""}>
                  ${c(w.vehicle.year)} ${c(w.vehicle.make)} ${c(w.vehicle.model)}
                </option>`
  ).join("")}
          </select>
        </div>
        <div class="field">
          <label for="p-cat">Category</label>
          <select id="p-cat" name="vehicle_category">
            <option value="" ${d.get("vehicle_category") ? "" : "selected"}>All Vehicles (Bike &amp; Car)</option>
            <option value="bike" ${d.get("vehicle_category") === "bike" ? "selected" : ""}>Motorcycle (2-Wheeler)</option>
            <option value="car" ${d.get("vehicle_category") === "car" ? "selected" : ""}>Car (4-Wheeler)</option>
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
            ${zf.map((w) => `<option value="${w}" ${String(w) === (d.get("year") || "") ? "selected" : ""}>${w}</option>`).join("")}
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
            <option value="new_oem" ${d.get("condition") === "new_oem" ? "selected" : ""}>New OEM</option>
            <option value="new_aftermarket" ${d.get("condition") === "new_aftermarket" ? "selected" : ""}>New Aftermarket</option>
            <option value="refurbished" ${d.get("condition") === "refurbished" ? "selected" : ""}>Refurbished</option>
            <option value="used" ${d.get("condition") === "used" ? "selected" : ""}>Used</option>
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
  const m = document.getElementById("p-make"), o = document.getElementById("p-model"), v = document.getElementById("p-year"), x = document.getElementById("p-oem"), g = document.getElementById("p-q");
  let b = [];
  const h = (w = o.value) => {
    const T = m.value.trim().toLowerCase(), M = [
      ...new Set(
        b.filter((L) => !T || L.make.toLowerCase() === T).map((L) => L.model)
      )
    ].sort((L, O) => L.localeCompare(O));
    o.innerHTML = [
      '<option value="">All Models</option>',
      ...M.map((L) => `<option value="${c(L)}">${c(L)}</option>`)
    ].join(""), ra(o, w || "");
  }, A = (w, T) => {
    const M = [...new Set(b.map((L) => L.make))].sort((L, O) => L.localeCompare(O));
    m.innerHTML = [
      '<option value="">All Makes</option>',
      ...M.map((L) => `<option value="${c(L)}">${c(L)}</option>`)
    ].join(""), ra(m, w || ""), h(T);
  }, _ = (w, T) => {
    const M = [...new Set(w.filter(Boolean))].sort((L, O) => L.localeCompare(O));
    x.innerHTML = [
      '<option value="">All OEM Part Numbers</option>',
      ...M.map((L) => `<option value="${c(L)}">${c(L)}</option>`)
    ].join(""), ra(x, T || "");
  }, y = (w, T) => {
    const M = [...new Set(w.filter(Boolean))].sort((O, ee) => O.localeCompare(ee)), L = [
      '<option value="">All Parts / Keywords</option>',
      '<optgroup label="Common Part Keywords">',
      ...Hf.map((O) => `<option value="${c(O)}">${c(O)}</option>`),
      "</optgroup>",
      '<optgroup label="Catalog Parts">',
      ...M.map((O) => `<option value="${c(O)}">${c(O)}</option>`),
      "</optgroup>"
    ];
    g.innerHTML = L.join(""), ra(g, T || "");
  };
  d.get("year") && ra(v, d.get("year")), A(d.get("make") || "", d.get("model") || ""), _([], d.get("oem_number") || ""), y([], d.get("q") || "");
  const D = async () => {
    const w = document.getElementById("parts-companies-grid"), T = document.getElementById("parts-companies-count");
    if (w)
      try {
        const L = (await J("/api/parts/companies")).companies || [];
        if (T && (T.textContent = `${L.length} active supplier${L.length === 1 ? "" : "s"}`), !L.length) {
          w.innerHTML = Ot("No parts companies found", "Active parts suppliers will appear here once added to the database.");
          return;
        }
        w.innerHTML = L.map(
          (O) => `
        <article class="card" style="padding:14px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;gap:12px;">
            ${O.logo_url ? `<img src="${c(O.logo_url)}" alt="${c(O.company_name)} logo" style="width:58px;height:58px;border-radius:12px;object-fit:contain;background:transparent;flex-shrink:0;"/>` : ""}
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.98rem;line-height:1.25;">${c(O.company_name)}</strong>
              <span class="small-text muted">${c(O.city)}, ${c(O.state)}</span>
            </div>
          </div>
          <p class="small-text" style="margin:0;color:var(--text-secondary);">${c(O.specialization)}</p>
          <p class="small-text muted" style="margin:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${c(O.description)}</p>
          <div class="flex-between" style="margin-top:auto;padding-top:6px;">
            <span class="badge badge-info">${O.product_count || 0} products</span>
            <button type="button" class="btn btn-secondary btn-sm view-company-btn" data-company-id="${O.id}">View Catalog →</button>
          </div>
        </article>`
        ).join(""), w.querySelectorAll(".view-company-btn").forEach((O) => {
          O.addEventListener("click", async () => {
            const ee = O.dataset.companyId;
            dt("Parts Company Catalog", '<div class="state-box"><div class="spinner"></div><p>Loading company products...</p></div>', async (H) => {
              try {
                const E = await J(`/api/parts/companies/${ee}/products`), Q = E.company, V = E.products || [];
                H.innerHTML = `
                <div style="display:flex;gap:14px;align-items:center;margin-bottom:14px;">
                  ${Q.logo_url ? `<img src="${c(Q.logo_url)}" alt="${c(Q.company_name)}" style="width:72px;height:72px;border-radius:14px;object-fit:contain;background:transparent;"/>` : ""}
                  <div>
                    <h3 style="margin:0;">${c(Q.company_name)}</h3>
                    <div class="small-text muted">${c(Q.specialization)} • ${c(Q.city)}, ${c(Q.state)}</div>
                    <div class="small-text muted">${c(Q.address)}</div>
                    <div class="small-text muted">Contact (Demo): ${c(Q.contact_email)} • ${c(Q.contact_phone_masked)}</div>
                  </div>
                </div>
                <p class="small-text" style="margin-bottom:14px;">${c(Q.description)}</p>
                ${V.length ? `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;">
                        ${V.map(
                  (te) => `
                          <div class="card" style="padding:10px;display:flex;flex-direction:column;gap:6px;">
                            ${te.image_url ? `<img src="${c(te.image_url)}" alt="${c(te.name)}" style="width:100%;height:126px;object-fit:contain;background:transparent;border-radius:8px;"/>` : ""}
                            <strong class="small-text">${c(te.name)}</strong>
                            <div class="small-text muted">${c(te.brand)} • ${c(te.category)}</div>
                            <div class="flex-between">
                              <strong>${he(te.price)}</strong>
                              ${ze(te.condition.replaceAll("_", " "), te.condition === "new_oem" ? "success" : "info", "•")}
                            </div>
                            <div class="small-text muted">Stock: ${te.stock_qty} • Fits ${(te.fitments || []).length} model(s)</div>
                          </div>`
                ).join("")}
                      </div>` : '<p class="muted">No active products listed for this supplier.</p>'}
              `;
              } catch (E) {
                H.innerHTML = `<div class="alert alert-danger">${c(E.message)}</div>`;
              }
            });
          });
        });
      } catch (M) {
        T && (T.textContent = "Unavailable"), w.innerHTML = `<div class="alert alert-danger">${c(M.message)}</div>`;
      }
  };
  Promise.allSettled([
    J("/api/bikes/models"),
    J("/api/parts")
  ]).then(([w, T]) => {
    if (!i.isConnected) return;
    const M = [], L = [], O = [];
    w.status === "fulfilled" && (w.value.models || []).forEach((H) => {
      H.brand && H.model && M.push({ make: H.brand, model: H.model });
    }), T.status === "fulfilled" && (T.value.parts || []).forEach((H) => {
      H.name && O.push(H.name), H.oem_number && L.push(H.oem_number), (H.fitments || []).forEach((E) => {
        E.make && E.model && M.push({ make: E.make, model: E.model });
      });
    });
    const ee = /* @__PURE__ */ new Map();
    M.forEach((H) => {
      const E = `${H.make.toLowerCase()}|${H.model.toLowerCase()}`;
      ee.has(E) || ee.set(E, H);
    }), b = [...ee.values()], A(m.value, o.value), _(L, x.value), y(O, g.value);
  });
  const q = () => {
    const w = new FormData(document.getElementById("parts-filter-form")), T = new URLSearchParams({ new: "1" });
    return w.get("make") && T.set("make", String(w.get("make")).trim()), w.get("model") && T.set("model", String(w.get("model")).trim()), w.get("year") && T.set("year", String(w.get("year")).trim()), w.get("q") && T.set("part_name", String(w.get("q")).trim()), w.get("oem_number") && T.set("oem_number", String(w.get("oem_number")).trim()), w.get("garage_vehicle_id") && T.set("garage_vehicle_id", String(w.get("garage_vehicle_id")).trim()), `/reverse-auction?${T.toString()}`;
  }, K = () => {
    const w = document.getElementById("parts-ra-header-cta");
    w && w.setAttribute("href", q());
  }, ae = async () => {
    const w = document.getElementById("parts-alerts-bar");
    if (!(!w || !fe.user))
      try {
        const M = (await J("/api/parts/alerts")).alerts || [];
        if (!M.length) {
          w.hidden = !0, w.innerHTML = "";
          return;
        }
        w.hidden = !1, w.innerHTML = `
        <div class="card" style="padding:14px 18px;">
          <div class="flex-between" style="margin-bottom:8px;">
            <strong class="small-text" style="text-transform:uppercase;letter-spacing:0.1em;">🔔 Your Active Stock Alerts (${M.length})</strong>
            <span class="small-text muted">Click a part to filter or ✕ to mute alert</span>
          </div>
          <div class="flex-row">
            ${M.map(
          (L) => `
              <span class="compare-dock-chip">
                <button type="button" class="btn btn-ghost btn-sm jump-alert-part" data-q="${c(L.part_name)}" style="padding:0 4px;text-transform:none;">
                  ${c(L.part_name)} (${L.active_listings_count} seller${L.active_listings_count === 1 ? "" : "s"})
                </button>
                <button type="button" class="compare-dock-rm remove-alert-chip" data-part-id="${L.part_id}" title="Remove alert">✕</button>
              </span>`
        ).join("")}
          </div>
        </div>
      `, w.querySelectorAll(".jump-alert-part").forEach((L) => {
          L.addEventListener("click", () => {
            ra(g, L.dataset.q), I();
          });
        }), w.querySelectorAll(".remove-alert-chip").forEach((L) => {
          L.addEventListener("click", async () => {
            try {
              await J(`/api/parts/${L.dataset.partId}/alerts`, { method: "DELETE" }), G("Availability alert removed.", "info"), ae(), I();
            } catch (O) {
              G(O.message, "error");
            }
          });
        });
      } catch {
        w.hidden = !0;
      }
  }, $ = () => {
    const w = document.getElementById("parts-diagram-host");
    w.innerHTML = $m("bike", l), w.querySelectorAll("[data-zone]").forEach((T) => {
      const M = () => {
        l = T.dataset.zone, $(), I();
      };
      T.addEventListener("click", M), T.addEventListener("keydown", (L) => {
        (L.key === "Enter" || L.key === " ") && (L.preventDefault(), M());
      });
    });
  }, I = async () => {
    var O;
    const w = document.getElementById("parts-results"), T = document.getElementById("parts-active-banner"), M = new FormData(document.getElementById("parts-filter-form")), L = new URLSearchParams();
    for (const [ee, H] of M.entries())
      String(H).trim() && L.set(ee, String(H).trim());
    l && L.set("system_zone", l), K();
    try {
      const ee = await J(`/api/parts?${L.toString()}`);
      if (ee.target_vehicle || l) {
        const H = ee.target_vehicle;
        T.hidden = !1, T.innerHTML = `
          <div class="alert alert-info flex-between small-text">
            <div>
              ${H ? `<strong>Active Fitment Target:</strong> ${c(H.year)} ${c(H.make)} ${c(H.model)} ${c(H.variant || "")}` : ""}
              ${l ? ` ${H ? "•" : ""} <strong>Zone:</strong> ${c(l.replaceAll("_", " ").toUpperCase())}` : ""}
              <span class="muted"> — Found ${ee.parts.length} matching part${ee.parts.length === 1 ? "" : "s"}.</span>
            </div>
            ${l ? '<button type="button" id="clear-zone-banner" class="btn btn-ghost btn-sm">Clear Zone</button>' : ""}
          </div>
        `, (O = T.querySelector("#clear-zone-banner")) == null || O.addEventListener("click", () => {
          l = "", $(), I();
        });
      } else
        T.hidden = !0, T.innerHTML = "";
      if (!ee.parts.length) {
        w.innerHTML = Ot(
          "No matching parts found",
          "Try clearing filters or post a Reverse Auction request so verified parts sellers can quote you directly.",
          `<a href="${c(q())}" data-link class="btn btn-primary btn-sm">Post Reverse Auction Request →</a>`
        );
        return;
      }
      w.innerHTML = ee.parts.map((H) => {
        const E = H.fitment_status === "confirmed_fit" ? ze("Confirmed fit", "accent", "✓") : ze("Possible match — verify before purchase", "warn", "?"), Q = (H.fitments || []).slice(0, 4).map((V) => `${V.make} ${V.model} (${V.year_from}–${V.year_to})`).join(", ");
        return `
          <article class="card">
            <div class="flex-between" style="gap:16px;align-items:flex-start;">
              <div style="display:flex;gap:14px;align-items:flex-start;min-width:0;">
                ${H.image_url ? `<img src="${c(H.image_url)}" alt="${c(H.name)}" style="width:110px;height:82px;object-fit:contain;background:transparent;border-radius:10px;flex-shrink:0;"/>` : ""}
                <div style="min-width:0;">
                  <h2 class="h2">${c(H.name)} <span class="small-text muted">(${c(H.brand)})</span></h2>
                  <div class="flex-row">
                    ${E}
                    ${ze(H.system_zone.replaceAll("_", " "), "info", "⚙")}
                    ${H.oem_number ? `<span class="mono-tag">OEM: ${c(H.oem_number)}</span>` : ""}
                    ${H.is_safety_critical ? ze("Safety-Critical Component", "danger", "!") : ""}
                  </div>
                </div>
              </div>
              <div style="text-align:right;">
                ${H.min_price !== null ? `<div class="price-tag">${he(H.min_price)}${H.max_price > H.min_price ? " – " + he(H.max_price) : ""}</div>` : '<div class="small-text muted">Out of stock</div>'}
                <button
                  type="button"
                  class="btn ${H.user_alert_active ? "btn-secondary" : "btn-ghost"} btn-sm alert-part-btn"
                  data-part-id="${H.id}"
                  data-active="${H.user_alert_active ? "1" : "0"}"
                >
                  ${H.user_alert_active ? "🔔 Alert Active (Mute)" : "🔔 Availability Alert"}
                </button>
              </div>
            </div>

            <p class="small-text muted" style="margin-top:8px;">
              ${c(H.fitment_reason)} ${c(H.description || "")}
              ${Q ? `<br/><strong>Fits:</strong> ${c(Q)}${H.fitments.length > 4 ? ` +${H.fitments.length - 4} more` : ""}` : ""}
            </p>
            ${H.safety_warning ? `<div class="alert alert-danger small-text" style="margin:8px 0;">${c(H.safety_warning)}</div>` : ""}

            ${H.listings.length ? `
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
                    ${H.listings.map(
          (V) => `
                      <tr>
                        <td>
                          <div style="display:flex;align-items:center;gap:8px;">
                            ${V.company_logo_url ? `<img src="${c(V.company_logo_url)}" alt="${c(V.company_name || V.seller_name)}" style="width:28px;height:28px;border-radius:6px;object-fit:contain;background:transparent;flex-shrink:0;"/>` : ""}
                            <div>
                              <strong>${c(V.company_name || V.seller_name)}</strong>
                              <div class="small-text muted">${c(V.location)}</div>
                            </div>
                          </div>
                        </td>
                        <td>${ze(V.condition.replaceAll("_", " "), V.condition === "new_oem" ? "success" : "info", "•")}</td>
                        <td class="tabular"><strong>${he(V.price)}</strong></td>
                        <td>${V.stock_qty > 0 ? V.stock_qty : '<span class="muted">0</span>'}</td>
                        <td class="small-text">${c(V.warranty_terms)}<div class="muted">${c(V.return_terms)}</div></td>
                        <td>
                          ${V.stock_qty > 0 ? `
                            <button
                              type="button"
                              class="btn btn-primary btn-sm buy-part-btn"
                              data-listing-id="${V.id}"
                              data-part-name="${c(H.name)}"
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

            ${H.alternatives && H.alternatives.length ? `
              <div class="flex-row small-text muted" style="margin-top:10px;">
                <strong>Alternatives in ${c(H.system_zone.replaceAll("_", " "))}:</strong>
                ${H.alternatives.map(
          (V) => `<button type="button" class="btn btn-ghost btn-sm jump-alt-part" data-q="${c(V.name)}" style="padding:2px 8px;text-transform:none;">${c(V.name)} (${c(V.brand)})</button>`
        ).join("")}
              </div>` : ""}
          </article>`;
      }).join(""), w.querySelectorAll(".jump-alt-part").forEach((H) => {
        H.addEventListener("click", () => {
          document.getElementById("p-q").value = H.dataset.q, document.getElementById("p-oem").value = "", I();
        });
      }), w.querySelectorAll(".alert-part-btn").forEach((H) => {
        H.addEventListener("click", async () => {
          var Q;
          if (!fe.user) {
            G("Sign in to enable availability alerts.", "error"), window.appNavigate(nn());
            return;
          }
          const E = H.dataset.active === "1";
          try {
            if (E)
              await J(`/api/parts/${H.dataset.partId}/alerts`, { method: "DELETE" }), G("Availability alert muted.", "info");
            else {
              const V = (Q = document.getElementById("p-gv")) == null ? void 0 : Q.value, te = V ? `?garage_vehicle_id=${encodeURIComponent(V)}` : "";
              await J(`/api/parts/${H.dataset.partId}/alerts${te}`, { method: "POST" }), G("Availability alert enabled!", "success");
            }
            ae(), I();
          } catch (V) {
            G(V.message, "error");
          }
        });
      }), w.querySelectorAll(".buy-part-btn").forEach((H) => {
        H.addEventListener("click", () => {
          if (!fe.user) {
            G("Please sign in to place a simulated parts order.", "error"), window.appNavigate(nn());
            return;
          }
          const E = Number(H.dataset.price), Q = Math.max(1, Number(H.dataset.stock || 1));
          dt("Confirm Simulated Part Order", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>Academic Prototype Notice:</strong> This creates a simulated demo order only. No real charge occurs.
            </div>
            <p>Item: <strong>${c(H.dataset.partName)}</strong> — Unit Price: <strong>${he(E)}</strong> (Stock: ${Q})</p>
            <form id="sim-part-order-form" class="form-grid">
              <div class="field"><label>Quantity</label><input id="spo-qty" name="quantity" type="number" min="1" max="${Q}" value="1" required/></div>
              <div class="field"><label>Simulated Method</label><select name="payment_method"><option value="simulated_upi">Simulated UPI</option><option value="simulated_card">Simulated Card</option><option value="direct_agreed">Direct Offline Agreed</option></select></div>
              <div class="field full"><div class="small-text">Estimated Total: <strong id="spo-total" class="tabular">${he(E)}</strong></div></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Confirm Simulated Order</button></div>
            </form>
          `, (V) => {
            const te = V.querySelector("#spo-qty"), Ce = V.querySelector("#spo-total");
            te.addEventListener("input", () => {
              const de = Math.max(1, Math.min(Q, Number(te.value || 1)));
              Ce.textContent = he(de * E);
            });
            const ge = V.querySelector("#sim-part-order-form");
            ge.addEventListener("submit", (de) => {
              de.preventDefault(), Ke(ge, async () => {
                var oe;
                const W = new FormData(ge);
                try {
                  const Z = await J("/api/parts/orders", {
                    method: "POST",
                    body: {
                      part_listing_id: Number(H.dataset.listingId),
                      quantity: Number(W.get("quantity")),
                      payment_method: W.get("payment_method"),
                      confirm_simulated_order: !0
                    }
                  });
                  at(), G(`Simulated Order #${Z.order.id} created! Ref: ${((oe = Z.order.simulated_payment) == null ? void 0 : oe.simulated_ref) || ""}`, "success"), I();
                } catch (Z) {
                  G(Z.message, "error");
                }
              });
            });
          });
        });
      });
    } catch (ee) {
      w.innerHTML = `<div class="alert alert-danger">${c(ee.message)}</div>`;
    }
  };
  document.getElementById("parts-filter-form").addEventListener("submit", (w) => {
    w.preventDefault(), I();
  }), document.getElementById("btn-parts-reset").addEventListener("click", () => {
    document.getElementById("p-gv").value = "", document.getElementById("p-cat").value = "", m.value = "", h(""), v.value = "", x.value = "", document.getElementById("p-cond").value = "", g.value = "", l = "", $(), I();
  }), document.getElementById("p-gv").addEventListener("change", (w) => {
    w.target.value && (m.value = "", h(""), v.value = ""), I();
  }), m.addEventListener("change", () => {
    m.value && (document.getElementById("p-gv").value = ""), h(""), I();
  }), [o, v].forEach((w) => {
    w.addEventListener("change", () => {
      w.value && (document.getElementById("p-gv").value = ""), I();
    });
  }), [x, document.getElementById("p-cond"), g].forEach((w) => {
    w == null || w.addEventListener("change", () => {
      I();
    });
  }), document.getElementById("btn-img-identify").addEventListener("click", () => {
    if (!fe.user) {
      G("Sign in to use the assistive part-image helper.", "error"), window.appNavigate(nn());
      return;
    }
    dt("Assistive Part-Image Identification Helper", `
      <div class="alert alert-warn small-text" style="margin-bottom:10px;">
        <strong>Limitation:</strong> Image-based recognition provides assistive category cues only. An image alone NEVER confirms vehicle fitment.
      </div>
      <form id="part-img-form" class="form-grid">
        <div class="field full"><label>Upload Part Photo (JPEG/PNG/WEBP)</label><input id="pi-file" type="file" accept="image/jpeg,image/png,image/webp" required/></div>
        <div class="field full"><label>Optional Hint (text/label on box)</label><input id="pi-hint" placeholder="e.g. brake pad, oil filter, chain kit"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Analyze Image Cues</button></div>
      </form>
      <div id="pi-out" style="margin-top:12px;"></div>
    `, (w) => {
      const T = w.querySelector("#part-img-form");
      T.addEventListener("submit", (M) => {
        M.preventDefault(), Ke(T, async () => {
          var O;
          const L = new FormData();
          L.append("file", w.querySelector("#pi-file").files[0]), L.append("hint_text", w.querySelector("#pi-hint").value || "");
          try {
            const ee = await J("/api/parts/identify-image", { method: "POST", body: L });
            w.querySelector("#pi-out").innerHTML = `
              <div class="alert alert-info small-text">
                <strong>${c(ee.fitment_label)}</strong><br/>
                ${ee.suggestions.map((H) => `• <strong>${c(H.suggested_category)}</strong>: ${c(H.label)} (${c(H.confidence_note)})`).join("<br/>")}
                ${(O = ee.candidate_parts) != null && O.length ? `<div style="margin-top:8px;"><strong>Candidate Catalog Parts:</strong> ${ee.candidate_parts.map((H) => `<button type="button" class="btn btn-ghost btn-sm apply-cue-part" data-zone="${c(H.system_zone)}" style="padding:2px 6px;text-transform:none;">${c(H.name)}</button>`).join(" ")}</div>` : ""}
                <hr style="border:none;border-top:1px solid var(--border);margin:8px 0;"/>
                ${c(ee.disclaimer)}
              </div>`, w.querySelectorAll(".apply-cue-part").forEach((H) => {
              H.addEventListener("click", () => {
                l = H.dataset.zone, at(), $(), I();
              });
            });
          } catch (ee) {
            G(ee.message, "error");
          }
        });
      });
    });
  }), $(), await Promise.all([D(), ae(), I()]);
}
const Vf = Array.from({ length: 22 }, (i, d) => 2026 - d), Wf = [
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
], Wl = [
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
], Gf = [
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
], lu = {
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
function Kf(i, d) {
  let l = i[0], f = 1 / 0;
  for (const m of i) {
    const o = Math.abs(m - d);
    o < f && (f = o, l = m);
  }
  return l;
}
function Qf(i, d) {
  var v;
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
          ${m ? ze(`Saved #${f.id}`, "success", "✓") : ze("Guest Preview", "warn", "◐")}
          ${ze(`Confidence: ${l.confidence}`, l.confidence === "medium" ? "info" : "warn", "◐")}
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
    (x) => `
                <tr>
                  <td>${x.listing_id ? `<a href="/listings/${x.listing_id}" data-link><strong>${c(x.make)} ${c(x.model)}</strong></a>` : `${c(x.make)} ${c(x.model)}`}</td>
                  <td class="tabular">${c(x.year)}</td>
                  <td class="tabular">${Nt(x.odometer_km)}</td>
                  <td class="tabular"><strong>${he(x.price)}</strong></td>
                  <td class="small-text muted">${c(String(x.source || "").replaceAll("_", " "))}</td>
                </tr>`
  ).join("")}
            </tbody>
          </table>
        </div>` : ""}

      <p class="small-text"><strong>Missing / Unverified Factors:</strong></p>
      <ul class="small-text muted" style="padding-left:18px;margin-bottom:10px;">
        ${(l.missing_info || []).map((x) => `<li>${c(x)}</li>`).join("")}
      </ul>
      <div class="alert alert-warn small-text">${c(l.limitations)}</div>

      <div style="border-top:1px solid var(--border);margin-top:14px;padding-top:14px;">
        ${m ? `
          <div class="form-grid" style="margin-bottom:10px;">
            <div class="field">
              <label for="vw-ppi-pkg">PPI Package</label>
              <select id="vw-ppi-pkg">
                <option value="ppi_standard">PPI Standard (${he(d)})</option>
                <option value="ppi_comprehensive">PPI Comprehensive (${he(Math.round(d * 1.4))})</option>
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
            <a href="${c(nn())}" data-link class="btn btn-primary btn-sm">Sign In to Save &amp; Book PPI →</a>
            <a href="/bikes?make=${encodeURIComponent(f.make)}" data-link class="btn btn-secondary btn-sm">Browse Similar Bikes</a>
          </div>
        `}
      </div>
    </div>

    ${(v = i.similar_listings) != null && v.length ? `
      <div class="card">
        <h3 class="h3">Similar Platform Motorcycles</h3>
        <div id="vw-similar-grid" class="similar-bikes-grid" style="padding-top:12px;">
          ${i.similar_listings.map(Zl).join("")}
        </div>
      </div>` : ""}
  `;
}
async function Yf(i) {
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
            ${Vf.map((M) => `<option value="${M}" ${M === 2022 ? "selected" : ""}>${M}</option>`).join("")}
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
            ${Wf.map((M) => `<option value="${M.value}" ${M.value === 8500 ? "selected" : ""}>${c(M.label)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="vw-price">Seller Asking Price (₹)</label>
          <select id="vw-price" name="asking_price" required>
            ${Wl.map((M, L) => {
    const O = L === 0 ? `Under ₹1,00,000 (~${he(M)})` : L === Wl.length - 1 ? `${he(M)}+` : he(M);
    return `<option value="${M}" ${M === 245e3 ? "selected" : ""}>${c(O)}</option>`;
  }).join("")}
          </select>
        </div>
        <div class="field">
          <label for="vw-loc">City / Location</label>
          <select id="vw-loc" name="location" required></select>
        </div>
        <div class="field full">
          <label for="vw-photo">Optional Reference Photo (JPEG/PNG/WEBP${fe.user ? "" : " — sign in to attach"})</label>
          <input id="vw-photo" type="file" accept="image/jpeg,image/png,image/webp" ${fe.user ? "" : "disabled"} />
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
            ${fe.user ? "Generate &amp; Save Indicative Estimate" : "Preview Indicative Estimate"}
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
            ${fe.user ? "" : `
              <div class="alert alert-info small-text" style="margin-top:8px;">
                Visitors can preview instant estimates immediately. <a href="${c(nn())}" data-link><strong>Sign in</strong></a> to save evaluations and convert any request into a PPI booking.
              </div>`}
          </div>
        </div>

        <div id="vw-history-box" class="card">
          <div class="flex-between" style="margin-bottom:8px;">
            <h3 class="h3" style="margin:0;">Your Saved Evaluations</h3>
            ${fe.user ? "" : `<a href="${c(nn())}" data-link class="btn btn-ghost btn-sm">Sign In</a>`}
          </div>
          <div id="vw-history-list" class="small-text muted">
            ${fe.user ? "Loading saved evaluations..." : "Sign in to save evaluations and revisit them anytime."}
          </div>
        </div>
      </div>
    </div>
  `;
  const d = document.getElementById("vw-cat"), l = document.getElementById("vw-make"), f = document.getElementById("vw-model"), m = document.getElementById("vw-variant"), o = document.getElementById("vw-price"), v = document.getElementById("vw-loc");
  let x = [], g = !1, b = 0;
  o.addEventListener("change", () => {
    g = !0;
  });
  const h = (M = []) => {
    var H;
    const L = v.value || ((H = fe.user) == null ? void 0 : H.city) || "Pune", O = /* @__PURE__ */ new Set([...Gf, ...M.filter(Boolean)]);
    O.add(L);
    const ee = [...O].sort((E, Q) => E.localeCompare(Q));
    v.innerHTML = ee.map((E) => `<option value="${c(E)}">${c(E)}</option>`).join(""), v.value = O.has(L) ? L : ee[0] || "Pune";
  }, A = () => {
    if (g) return;
    const M = l.value, L = f.value, O = x.find(
      (ee) => ee.make === M && ee.model === L && Number(ee.asking_price) > 0
    );
    O && (o.value = String(Kf(Wl, Number(O.asking_price))));
  }, _ = () => {
    const M = m.value, L = l.value, O = f.value, ee = [
      ...new Set(
        x.filter((H) => H.make === L && H.model === O && H.variant).map((H) => String(H.variant).trim())
      )
    ].sort((H, E) => H.localeCompare(E));
    m.innerHTML = [
      '<option value="">-- Any / Standard Variant --</option>',
      ...ee.map((H) => `<option value="${c(H)}">${c(H)}</option>`)
    ].join(""), m.value = ee.includes(M) ? M : "";
  }, y = () => {
    const M = f.value, L = l.value, O = [
      ...new Set(x.filter((ee) => ee.make === L).map((ee) => ee.model))
    ].sort((ee, H) => ee.localeCompare(H));
    f.innerHTML = O.map((ee) => `<option value="${c(ee)}">${c(ee)}</option>`).join(""), O.includes(M) ? f.value = M : L === "KTM" && O.includes("390 Duke") ? f.value = "390 Duke" : O.length && (f.value = O[0]), _(), A();
  }, D = () => {
    const M = l.value, L = [...new Set(x.map((O) => O.make))].sort((O, ee) => O.localeCompare(ee));
    l.innerHTML = L.map((O) => `<option value="${c(O)}">${c(O)}</option>`).join(""), L.includes(M) ? l.value = M : L.includes("KTM") ? l.value = "KTM" : L.length && (l.value = L[0]), y();
  }, q = async (M) => {
    const L = ++b, O = lu[M] || lu.bike;
    x = [...O], D();
    try {
      const ee = await J(`/api/listings?category=${encodeURIComponent(M)}&page_size=100`);
      if (L !== b || !i.isConnected) return;
      const H = (ee.items || []).map((Q) => ({
        make: Q.vehicle.make,
        model: Q.vehicle.model,
        variant: Q.vehicle.variant || "",
        asking_price: Number(Q.asking_price) || 0,
        city: Q.vehicle.city || ""
      })), E = /* @__PURE__ */ new Map();
      [...H, ...O].forEach((Q) => {
        const V = `${Q.make.toLowerCase()}|${Q.model.toLowerCase()}|${String(Q.variant || "").toLowerCase()}`;
        E.has(V) || E.set(V, Q);
      }), x = [...E.values()], h(H.map((Q) => Q.city)), D();
    } catch {
    }
  };
  h(), q(d.value), d.addEventListener("change", () => {
    g = !1, q(d.value);
  }), l.addEventListener("change", y), f.addEventListener("change", () => {
    _(), A();
  });
  const K = document.getElementById("vw-consent"), ae = document.getElementById("vw-contact-wrap");
  K.addEventListener("change", () => {
    ae.classList.toggle("hidden", !K.checked);
  });
  const $ = (M) => {
    const L = document.getElementById("vw-similar-grid");
    L && (Jl(L), Xl(L));
    const O = document.getElementById("vw-book-ppi-btn");
    O && (M != null && M.id) && O.addEventListener("click", () => {
      Ke(O, async () => {
        var ee, H;
        try {
          const E = ((ee = document.getElementById("vw-ppi-pkg")) == null ? void 0 : ee.value) || "ppi_standard", Q = ((H = document.getElementById("vw-ppi-date")) == null ? void 0 : H.value) || new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10), V = await J("/api/inspections/bookings", {
            method: "POST",
            body: {
              vehicle_request_id: M.id,
              package_type: E,
              preferred_date: Q,
              location: M.location,
              notes: `External vehicle evaluation #${M.id}: ${M.year} ${M.make} ${M.model}`,
              payment_method: "simulated_upi"
            }
          });
          G(`Simulated PPI Booking #${V.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${V.booking.id}`);
        } catch (E) {
          G(E.message, "error");
        }
      });
    });
  }, I = (M) => {
    const L = document.getElementById("vw-result-box"), O = fe.publicSettings.inspection_fee_bike;
    L.innerHTML = Qf(M, O), $(M.request);
  }, w = async () => {
    if (!fe.user) return;
    const M = document.getElementById("vw-history-list");
    try {
      const L = await J("/api/vehicle-want");
      if (!L.requests.length) {
        M.textContent = "No saved evaluations yet. Submit the form to generate one.";
        return;
      }
      M.innerHTML = L.requests.map(
        (O) => `
          <div style="border-top:1px solid var(--border);padding:10px 0;" class="flex-between">
            <div>
              <strong>${c(O.year)} ${c(O.make)} ${c(O.model)}</strong> — Asking ${he(O.asking_price)}
              <div class="small-text muted">
                Indicative: ${he(O.estimate_low)} – ${he(O.estimate_high)} (${fn(O.estimate_date)})
              </div>
              <div style="margin-top:4px;">${ze(O.status.replaceAll("_", " "), O.status === "inspection_requested" ? "success" : "info", "•")}</div>
            </div>
            <div class="flex-row">
              <button type="button" class="btn btn-secondary btn-sm vw-view-btn" data-id="${O.id}">Open</button>
              <button type="button" class="btn btn-ghost btn-sm vw-del-btn" data-id="${O.id}" title="Delete evaluation">✕</button>
            </div>
          </div>`
      ).join(""), M.querySelectorAll(".vw-view-btn").forEach((O) => {
        O.addEventListener("click", async () => {
          try {
            const ee = await J(`/api/vehicle-want/${O.dataset.id}`);
            I(ee);
          } catch (ee) {
            G(ee.message, "error");
          }
        });
      }), M.querySelectorAll(".vw-del-btn").forEach((O) => {
        O.addEventListener("click", async () => {
          try {
            await J(`/api/vehicle-want/${O.dataset.id}`, { method: "DELETE" }), G("Evaluation removed.", "info"), w();
          } catch (ee) {
            G(ee.message, "error");
          }
        });
      });
    } catch {
      M.textContent = "Unable to load evaluation history.";
    }
  };
  await w();
  const T = document.getElementById("vehicle-want-form");
  T.addEventListener("submit", (M) => {
    M.preventDefault(), Ke(T, async () => {
      const L = new FormData(T), O = {
        category: L.get("category"),
        make: L.get("make"),
        model: L.get("model"),
        variant: L.get("variant") || null,
        year: Number(L.get("year")),
        odometer_km: Number(L.get("odometer_km")),
        asking_price: Number(L.get("asking_price")),
        location: L.get("location"),
        notes: L.get("notes") || null,
        seller_contact_consent: K.checked,
        seller_contact_note: L.get("seller_contact_note") || null,
        photo_file_id: null
      };
      try {
        if (!fe.user) {
          const E = await J("/api/vehicle-want/preview", { method: "POST", body: O });
          I(E), G("Indicative valuation preview generated!", "success");
          return;
        }
        const ee = document.getElementById("vw-photo");
        if (ee.files && ee.files[0]) {
          const E = await Vn(ee.files[0], "private_doc", "vehicle_request");
          O.photo_file_id = E.file.id;
        }
        const H = await J("/api/vehicle-want", { method: "POST", body: O });
        I(H), G("Evaluation saved!", "success"), w();
      } catch (ee) {
        G(ee.message, "error");
      }
    });
  });
}
function Zf(i) {
  const d = i.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  return d ? { h: parseFloat(d[1]), s: parseFloat(d[2]), l: parseFloat(d[3]) } : { h: 40, s: 80, l: 80 };
}
function Xf(i, d) {
  const { h: l, s: f, l: m } = Zf(i), o = `${l}deg ${f}% ${m}%`, v = [100, 60, 50, 40, 30, 20, 10], x = ["", "-60", "-50", "-40", "-30", "-20", "-10"], g = {};
  for (let b = 0; b < v.length; b++)
    g[`--glow-color${x[b]}`] = `hsl(${o} / ${Math.min(v[b] * d, 100)}%)`;
  return g;
}
const Jf = ["80% 55%", "69% 34%", "8% 6%", "41% 38%", "86% 85%", "82% 18%", "51% 4%"], ev = ["--gradient-one", "--gradient-two", "--gradient-three", "--gradient-four", "--gradient-five", "--gradient-six", "--gradient-seven"], tv = [0, 1, 2, 0, 1, 2, 1];
function nv(i) {
  const d = {};
  for (let l = 0; l < 7; l++) {
    const f = i[Math.min(tv[l], i.length - 1)];
    d[ev[l]] = `radial-gradient(at ${Jf[l]}, ${f} 0px, transparent 50%)`;
  }
  return d["--gradient-base"] = `linear-gradient(${i[0]} 0 100%)`, d;
}
function rv(i, d = {}) {
  if (!i || i.dataset.bgWired === "1") return;
  const {
    edgeSensitivity: l = 25,
    glowColor: f = "24 100 58",
    backgroundColor: m = "#181a1f",
    borderRadius: o = 10,
    glowRadius: v = 26,
    glowIntensity: x = 0.85,
    coneSpread: g = 25,
    colors: b = ["#ff5a00", "#ff8c42", "#38bdf8"],
    fillOpacity: h = 0.35
  } = d;
  i.dataset.bgWired = "1", i.classList.add("border-glow-card", "border-glow-surface");
  const A = {
    "--card-bg": m,
    "--edge-sensitivity": l,
    "--border-radius": `${o}px`,
    "--glow-padding": `${v}px`,
    "--cone-spread": g,
    "--fill-opacity": h,
    ...Xf(f, x),
    ...nv(b)
  };
  for (const [_, y] of Object.entries(A))
    i.style.getPropertyValue(_) || i.style.setProperty(_, String(y));
  if (!i.querySelector(":scope > .edge-light")) {
    const _ = document.createElement("span");
    _.className = "edge-light", _.setAttribute("aria-hidden", "true"), i.prepend(_);
  }
  i.addEventListener("pointermove", (_) => {
    const y = i.getBoundingClientRect();
    if (!y.width || !y.height) return;
    const D = _.clientX - y.left, q = _.clientY - y.top, K = y.width / 2, ae = y.height / 2, $ = D - K, I = q - ae, w = $ !== 0 ? K / Math.abs($) : 1 / 0, T = I !== 0 ? ae / Math.abs(I) : 1 / 0, M = Math.min(Math.max(1 / Math.min(w, T), 0), 1);
    let L = 0;
    ($ !== 0 || I !== 0) && (L = Math.atan2(I, $) * (180 / Math.PI) + 90, L < 0 && (L += 360)), i.style.setProperty("--edge-proximity", `${(M * 100).toFixed(3)}`), i.style.setProperty("--cursor-angle", `${L.toFixed(3)}deg`);
  });
}
function ku(i, d, l, f) {
  const m = f === "horizontal" ? 0 : 30;
  return Array.from({ length: 6 }, (o, v) => {
    const x = (m + v * 60) * Math.PI / 180;
    return [i + l * Math.cos(x), d + l * Math.sin(x)];
  });
}
function ou(i, d, l, f) {
  return ku(i, d, l, f).map(([m, o]) => `${m},${o}`).join(" ");
}
function _u(i, d) {
  const [l, f] = i[0] < d[0] || i[0] === d[0] && i[1] <= d[1] ? [i, d] : [d, i];
  return `${l[0].toFixed(6)},${l[1].toFixed(6)}|${f[0].toFixed(6)},${f[1].toFixed(6)}`;
}
function av(i, d, l) {
  const f = /* @__PURE__ */ new Set(), m = [];
  for (const [o, v] of i) {
    const x = ku(o, v, d, l);
    for (let g = 0; g < 6; g++) {
      const b = x[g], h = x[(g + 1) % 6], A = _u(b, h);
      f.has(A) || (f.add(A), m.push([b, h]));
    }
  }
  return m;
}
function iv(i) {
  const d = String(i ?? "").trim();
  return d === "" || d === "none" || d === "0";
}
function xu(i, d, l) {
  const f = Math.sqrt(3);
  if (d === "horizontal") {
    const v = 3 * i / 2 + f * l / 2, x = f * i + l;
    return {
      colStep: v,
      rowStep: x,
      tileW: v * 2,
      tileH: x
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
function sv(i, d, l) {
  const { colStep: f, rowStep: m, tileW: o, tileH: v } = xu(i, d, l), x = d === "horizontal" ? [
    [f / 2, m / 2],
    [f * 3 / 2, m]
  ] : [
    [f / 2, m / 2],
    [f, m * 3 / 2]
  ], g = [];
  for (const [b, h] of x)
    g.push([b, h]), h - i < 0 && g.push([b, h + v]), h + i > v && g.push([b, h - v]), b - i < 0 && g.push([b + o, h]), b + i > o && g.push([b - o, h]), h - i < 0 && b - i < 0 && g.push([b + o, h + v]), h - i < 0 && b + i > o && g.push([b - o, h + v]), h + i > v && b - i < 0 && g.push([b + o, h - v]), h + i > v && b + i > o && g.push([b - o, h - v]);
  return { tileW: o, tileH: v, centers: g };
}
function lv(i, d, l, f, m) {
  const { colStep: o, rowStep: v } = xu(l, f, m);
  if (f === "horizontal") {
    const b = i * o + o / 2, h = d * v + v / 2 + (i % 2 !== 0 ? v / 2 : 0);
    return [b, h];
  }
  const x = i * o + o / 2 + (d % 2 !== 0 ? o / 2 : 0), g = d * v + v / 2;
  return [x, g];
}
function wu({
  radius: i = 40,
  gap: d = 0,
  x: l = -1,
  y: f = -1,
  strokeDasharray: m = "0",
  direction: o = "horizontal",
  hexagons: v,
  className: x = "",
  ...g
}) {
  const h = `hex-pattern-${Se.useId().replace(/:/g, "")}`, { tileW: A, tileH: _, centers: y } = sv(i, o, d), D = iv(m), q = D ? null : av(y, i, o);
  return /* @__PURE__ */ p.jsxs(
    "svg",
    {
      "aria-hidden": "true",
      className: `hexagon-pattern ${x}`.trim(),
      ...g,
      children: [
        /* @__PURE__ */ p.jsx("defs", { children: /* @__PURE__ */ p.jsx(
          "pattern",
          {
            id: h,
            width: A,
            height: _,
            patternUnits: "userSpaceOnUse",
            x: l,
            y: f,
            children: D ? y.map(([K, ae], $) => /* @__PURE__ */ p.jsx(
              "polygon",
              {
                className: "hexagon-pattern-cell",
                fill: "none",
                points: ou(K, ae, i, o),
                strokeDasharray: m
              },
              `${$}-${K}-${ae}`
            )) : q == null ? void 0 : q.map(([K, ae]) => /* @__PURE__ */ p.jsx(
              "line",
              {
                className: "hexagon-pattern-cell",
                fill: "none",
                x1: K[0],
                x2: ae[0],
                y1: K[1],
                y2: ae[1],
                strokeDasharray: m
              },
              _u(K, ae)
            ))
          }
        ) }),
        /* @__PURE__ */ p.jsx("rect", { width: "100%", height: "100%", fill: `url(#${h})`, stroke: "none" }),
        v && v.length > 0 && /* @__PURE__ */ p.jsx("svg", { "aria-hidden": "true", className: "hexagon-pattern-highlights", x: l, y: f, children: v.map(([K, ae]) => {
          const [$, I] = lv(K, ae, i, o, d);
          return /* @__PURE__ */ p.jsx(
            "polygon",
            {
              points: ou($, I, i - 1, o),
              strokeWidth: "0"
            },
            `${K}-${ae}`
          );
        }) })
      ]
    }
  );
}
Se.memo(wu);
const cu = [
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
function ov(i, d, l) {
  return d === "/" || d === "" ? ef(i) : d === "/bikes" ? Of(i) : d === "/compare" ? Lm(i) : /^\/listings\/\d+$/.test(d) ? Ff(i, d.split("/")[2]) : d === "/vehicle-want" ? Yf(i) : d === "/inspections" ? tf(i) : d === "/garage" ? Fm(i) : d.startsWith("/garage/shared/") ? qm(i, d.replace("/garage/shared/", "")) : d === "/parts" ? Uf(i) : d === "/reverse-auction" ? Em(i) : d === "/messages" ? qf(i) : d === "/account" ? Xi(i, l) : d === "/dashboard/seller" ? Pm(i) : d === "/dashboard/parts-seller" ? Nm(i) : d === "/dashboard/inspector" ? jm(i) : d === "/dashboard/admin" ? Tm(i) : (i.innerHTML = `
    <div class="state-box">
      <h1 class="h2">Page Not Found</h1>
      <p class="muted">The requested route <code></code> does not exist.</p>
      <a href="/" data-link class="btn btn-primary btn-sm">Return Home</a>
    </div>`, i.querySelector("code").textContent = d, Promise.resolve());
}
function cv({ className: i = "brand-emblem" }) {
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
function du() {
  return /* @__PURE__ */ p.jsxs("span", { className: "brand-lockup", children: [
    /* @__PURE__ */ p.jsx(cv, {}),
    /* @__PURE__ */ p.jsxs("span", { className: "brand", children: [
      "AUTO",
      /* @__PURE__ */ p.jsx("span", { children: "MOTO" })
    ] })
  ] });
}
function dv() {
  const [i, d] = Se.useState(!1), [l, f] = Se.useState(""), [m, o] = Se.useState([]), [v, x] = Se.useState(!1), g = Se.useRef(null), b = Se.useRef(null);
  return Se.useEffect(() => {
    const h = (_) => {
      g.current && !g.current.contains(_.target) && d(!1);
    }, A = (_) => {
      var y;
      _.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes((y = document.activeElement) == null ? void 0 : y.tagName) ? (_.preventDefault(), d(!0), setTimeout(() => {
        var D;
        return (D = b.current) == null ? void 0 : D.focus();
      }, 20)) : _.key === "Escape" && d(!1);
    };
    return document.addEventListener("click", h), document.addEventListener("keydown", A), () => {
      document.removeEventListener("click", h), document.removeEventListener("keydown", A);
    };
  }, []), Se.useEffect(() => {
    if (!i) return;
    let h = !1;
    x(!0);
    const A = setTimeout(() => {
      const _ = l.trim() ? `?category=bike&q=${encodeURIComponent(l.trim())}&page_size=6` : "?category=bike&page_size=6";
      J(`/api/listings${_}`).then((y) => {
        h || o(y.items || []);
      }).catch(() => {
        h || o([]);
      }).finally(() => {
        h || x(!1);
      });
    }, l.trim() ? 160 : 0);
    return () => {
      h = !0, clearTimeout(A);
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
          d((h) => !h), setTimeout(() => {
            var h;
            return (h = b.current) == null ? void 0 : h.focus();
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
            onChange: (h) => f(h.target.value),
            placeholder: "Search KTM, Triumph, Classic 350, R15, Pune…",
            autoComplete: "off"
          }
        ),
        /* @__PURE__ */ p.jsx("kbd", { className: "nr-kbd", children: "ESC" })
      ] }),
      /* @__PURE__ */ p.jsx("div", { className: "nr-results", children: v ? /* @__PURE__ */ p.jsx("div", { className: "small-text muted", style: { padding: "12px 8px" }, children: "Searching motorcycles…" }) : m.length === 0 ? /* @__PURE__ */ p.jsxs("div", { className: "small-text muted", style: { padding: "12px 8px" }, children: [
        "No approved motorcycles match “",
        l,
        "”. Try ",
        /* @__PURE__ */ p.jsx("a", { href: "/vehicle-want", "data-link": !0, onClick: () => d(!1), children: "Evaluate Bike" }),
        "."
      ] }) : m.map((h) => {
        var y, D;
        const A = h.vehicle, _ = (D = (y = h.gallery) == null ? void 0 : y[0]) == null ? void 0 : D.url;
        return /* @__PURE__ */ p.jsxs(
          "a",
          {
            href: `/listings/${h.id}`,
            "data-link": !0,
            className: "nr-res",
            onClick: () => d(!1),
            children: [
              _ ? /* @__PURE__ */ p.jsx("img", { src: _, alt: `${A.year} ${A.make} ${A.model}` }) : /* @__PURE__ */ p.jsx("span", { className: "garage-round", style: { width: 48, height: 32, borderRadius: 4, fontSize: 10 }, children: "BIKE" }),
              /* @__PURE__ */ p.jsxs("div", { className: "nr-res-txt", children: [
                /* @__PURE__ */ p.jsxs("strong", { children: [
                  A.year,
                  " ",
                  A.make,
                  " ",
                  A.model,
                  " ",
                  A.variant || ""
                ] }),
                /* @__PURE__ */ p.jsxs("small", { children: [
                  he(h.asking_price),
                  " · ",
                  A.city,
                  " · ",
                  A.engine_spec || A.fuel_type
                ] })
              ] })
            ]
          },
          h.id
        );
      }) }),
      /* @__PURE__ */ p.jsxs("div", { className: "nr-foot", children: [
        /* @__PURE__ */ p.jsxs("span", { children: [
          m.length,
          " motorcycle",
          m.length === 1 ? "" : "s"
        ] }),
        /* @__PURE__ */ p.jsxs("div", { className: "flex-row", children: [
          /* @__PURE__ */ p.jsx("a", { href: "/bikes", "data-link": !0, onClick: () => d(!1), children: "All Bikes" }),
          /* @__PURE__ */ p.jsx("a", { href: "/compare", "data-link": !0, onClick: () => d(!1), children: "Compare Bikes" }),
          /* @__PURE__ */ p.jsx("a", { href: "/parts", "data-link": !0, onClick: () => d(!1), children: "Parts Finder" })
        ] })
      ] })
    ] })
  ] });
}
function uu(i, d, l) {
  return i === "/" ? l : i === "/bikes" ? d === "/bikes" || d.startsWith("/listings/") : d.startsWith(i);
}
function Kl() {
  const i = [], d = St("admin");
  return !d && St("individual_seller", "dealer") && i.push(["/dashboard/seller", "Seller Workspace"]), !d && St("parts_seller") && i.push(["/dashboard/parts-seller", "Parts Seller Workspace"]), St("inspector", "garage_partner", "admin") && i.push(["/dashboard/inspector", "Inspector / Partner"]), d && i.push(["/dashboard/admin", "Admin Dashboard"]), i;
}
function uv() {
  const i = Kl();
  return i.length ? /* @__PURE__ */ p.jsx("div", { className: "role-bar", children: /* @__PURE__ */ p.jsxs("div", { className: "role-bar-inner", children: [
    /* @__PURE__ */ p.jsx("strong", { children: "Workspaces" }),
    i.map(([d, l]) => /* @__PURE__ */ p.jsx("a", { href: d, "data-link": !0, className: "btn btn-ghost btn-sm", children: l }, d))
  ] }) }) : null;
}
function pv() {
  const i = Se.useRef(null), d = Se.useRef(null), [l, f] = Se.useState(
    () => window.location.pathname + window.location.search
  ), [m, o] = Se.useState(!1), [v, x] = Se.useState(!1), [g, b] = Se.useState(!1), [h, A] = Se.useState(() => vn()), [, _] = Se.useState(0), y = l.split("?")[0], D = y === "/" || y === "", q = fe.publicSettings.platform_title || "AutoSphere Moto", K = Se.useCallback(() => {
    _((w) => w + 1);
  }, []);
  Se.useEffect(() => {
    document.documentElement.dataset.theme = "obsidian", document.body.classList.add("theme-obsidian"), document.body.classList.remove("theme-workspace", "theme-showroom");
  }, []), Se.useEffect(() => {
    const w = (T) => {
      var M;
      A(((M = T.detail) == null ? void 0 : M.ids) || vn());
    };
    return window.addEventListener("autosphere:compare-change", w), window.addEventListener("storage", w), () => {
      window.removeEventListener("autosphere:compare-change", w), window.removeEventListener("storage", w);
    };
  }, []);
  const ae = Se.useCallback((w) => {
    window.history.pushState({}, "", w), f(window.location.pathname + window.location.search), o(!1), x(!1), window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  Se.useEffect(() => {
    window.appNavigate = ae;
    const w = () => f(window.location.pathname + window.location.search), T = (L) => {
      const O = L.target;
      if (!O.closest(".site-header") && !O.closest("#mega-menu") && x(!1), L.defaultPrevented || L.button !== 0 || L.metaKey || L.ctrlKey || L.shiftKey || L.altKey) return;
      const ee = L.target.closest("a[data-link]");
      !ee || ee.target === "_blank" || (L.preventDefault(), ae(ee.getAttribute("href")));
    }, M = (L) => {
      L.key === "Escape" && (at(), x(!1), o(!1));
    };
    return window.addEventListener("popstate", w), document.addEventListener("click", T), document.addEventListener("keydown", M), fr().then(() => b(!0)), () => {
      window.removeEventListener("popstate", w), document.removeEventListener("click", T), document.removeEventListener("keydown", M), delete window.appNavigate;
    };
  }, [ae]), Se.useEffect(() => {
    const w = d.current;
    if (!w) return;
    const T = () => {
      const L = Math.ceil(w.getBoundingClientRect().height);
      L > 0 && document.documentElement.style.setProperty("--header-height", `${L}px`);
    };
    if (T(), typeof ResizeObserver > "u") return;
    const M = new ResizeObserver(T);
    return M.observe(w), () => M.disconnect();
  }, [g, l]), Se.useEffect(() => {
    const w = i.current;
    if (!w) return;
    const T = [
      ".card:not([data-bg-wired='1'])",
      ".other-card:not([data-bg-wired='1'])",
      ".spec-card:not([data-bg-wired='1'])",
      ".kpi-card:not([data-bg-wired='1'])",
      ".diagram-box:not([data-bg-wired='1'])",
      ".top-surface:not([data-bg-wired='1'])",
      ".brand-loop-strip:not([data-bg-wired='1'])"
    ].join(", ");
    let M = 0;
    const L = () => {
      M = 0;
      const H = w.querySelectorAll(T);
      H.length && H.forEach((E) => {
        if (E.closest("#hero-bike-stage") || E.classList.contains("magic-bento__card")) return;
        const Q = E.classList.contains("kpi-card") || E.classList.contains("other-card");
        rv(E, {
          borderRadius: E.classList.contains("top-surface") || E.classList.contains("brand-loop-strip") ? 12 : 10,
          glowRadius: Q ? 22 : 28,
          glowIntensity: 0.85,
          edgeSensitivity: 24
        });
      });
    }, O = (H) => {
      M || H && !H.some((E) => Array.from(E.addedNodes).some((Q) => {
        var V;
        return Q.nodeType === 1 && !((V = Q.classList) != null && V.contains("edge-light"));
      })) || (M = requestAnimationFrame(L));
    };
    L();
    const ee = new MutationObserver(O);
    return ee.observe(w, { childList: !0, subtree: !0 }), () => {
      M && cancelAnimationFrame(M), ee.disconnect();
    };
  }, [g]), Se.useEffect(() => {
    if (!g || !i.current) return;
    const w = i.current;
    zm(w), w.innerHTML = '<div class="state-box" style="margin:32px auto;max-width:520px;"><div class="spinner" aria-hidden="true"></div><p>Loading platform workspace...</p></div>';
    let T = !0;
    return Promise.resolve().then(() => ov(w, y, K)).catch((M) => {
      if (!T) return;
      const L = document.createElement("div");
      L.className = "alert alert-danger", L.textContent = M.message || "Unable to load this page.", w.replaceChildren(L);
    }), () => {
      T = !1;
    };
  }, [l, y, g, K]);
  const $ = fe.user ? fe.user.full_name.split(" ")[0] : "Sign in", I = St("individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin");
  return /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
    /* @__PURE__ */ p.jsx("div", { className: "site-hexagon-bg", "aria-hidden": "true", children: /* @__PURE__ */ p.jsx(
      wu,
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
    /* @__PURE__ */ p.jsxs("header", { ref: d, className: `site-header${v ? " mega-open" : ""}`, children: [
      /* @__PURE__ */ p.jsxs("div", { className: "site-header-bar", children: [
        /* @__PURE__ */ p.jsxs("div", { className: "header-left", children: [
          /* @__PURE__ */ p.jsx("a", { href: "/", "data-link": !0, "aria-label": "AutoSphere Moto Home", onClick: () => x(!1), children: /* @__PURE__ */ p.jsx(du, {}) }),
          /* @__PURE__ */ p.jsx("span", { className: "header-moto-tag", children: "Motorcycles" })
        ] }),
        /* @__PURE__ */ p.jsxs("nav", { className: "primary-nav", "aria-label": "Primary navigation", children: [
          cu.map(({ href: w, label: T }) => {
            const M = uu(w, y, D);
            return /* @__PURE__ */ p.jsxs(
              "a",
              {
                href: w,
                "data-link": !0,
                className: `nav-link${M ? " active" : ""}`,
                "aria-current": M ? "page" : void 0,
                children: [
                  /* @__PURE__ */ p.jsx("span", { children: T }),
                  w === "/compare" && h.length > 0 && /* @__PURE__ */ p.jsx("span", { className: "nav-compare-pill", children: h.length })
                ]
              },
              w
            );
          }),
          /* @__PURE__ */ p.jsxs(
            "button",
            {
              type: "button",
              className: "mega-trigger",
              "aria-expanded": v,
              "aria-controls": "mega-menu",
              onClick: () => x((w) => !w),
              children: [
                /* @__PURE__ */ p.jsx("span", { children: "More" }),
                /* @__PURE__ */ p.jsx("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ p.jsx("path", { d: "m6 9 6 6 6-6" }) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ p.jsxs("div", { className: "header-right", children: [
          /* @__PURE__ */ p.jsxs("div", { className: "header-icon-group", children: [
            /* @__PURE__ */ p.jsx(dv, {}),
            /* @__PURE__ */ p.jsx("span", { className: "header-vsep", "aria-hidden": "true" }),
            /* @__PURE__ */ p.jsxs(
              "a",
              {
                href: "/account",
                "data-link": !0,
                className: "header-icon-btn",
                "aria-label": fe.user ? `Account: ${fe.user.full_name}` : "Sign in or Register",
                title: fe.user ? fe.user.full_name : "Sign in",
                children: [
                  /* @__PURE__ */ p.jsxs("svg", { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                    /* @__PURE__ */ p.jsx("path", { d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" }),
                    /* @__PURE__ */ p.jsx("circle", { cx: "12", cy: "7", r: "4" })
                  ] }),
                  /* @__PURE__ */ p.jsx("span", { className: "header-user-tag", children: $ }),
                  fe.unreadNotifications > 0 && /* @__PURE__ */ p.jsx("span", { className: "header-notif-badge", children: fe.unreadNotifications })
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
              onClick: () => o((w) => !w),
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
      /* @__PURE__ */ p.jsx(uv, {})
    ] }),
    v && /* @__PURE__ */ p.jsx("div", { className: "mega-menu", id: "mega-menu", children: /* @__PURE__ */ p.jsxs("div", { className: "mega-inner", children: [
      /* @__PURE__ */ p.jsxs("div", { className: "mega-col", children: [
        /* @__PURE__ */ p.jsx("span", { className: "mega-label", children: "Motorcycles" }),
        /* @__PURE__ */ p.jsx("a", { href: "/", "data-link": !0, className: D ? "active" : "", children: "Showroom Hero" }),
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
        Kl().map(([w, T]) => /* @__PURE__ */ p.jsx("a", { href: w, "data-link": !0, className: y === w ? "active" : "", children: T }, w))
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
      cu.map(({ href: w, label: T }) => {
        const M = uu(w, y, D);
        return /* @__PURE__ */ p.jsxs(
          "a",
          {
            href: w,
            "data-link": !0,
            className: M ? "active" : "",
            "aria-current": M ? "page" : void 0,
            children: [
              T,
              w === "/compare" && h.length > 0 ? ` (${h.length})` : ""
            ]
          },
          w
        );
      }),
      Kl().map(([w, T]) => /* @__PURE__ */ p.jsx(
        "a",
        {
          href: w,
          "data-link": !0,
          className: `mobile-nav-role${y === w ? " active" : ""}`,
          "aria-current": y === w ? "page" : void 0,
          children: T
        },
        w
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
            $,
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
        className: `${D ? "is-home " : ""}container main-shell${I ? " has-role-bar" : ""}`,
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
          /* @__PURE__ */ p.jsx("a", { href: "/", "data-link": !0, "aria-label": "AutoSphere Moto Home", children: /* @__PURE__ */ p.jsx(du, {}) }),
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
        onClick: (w) => {
          w.target === w.currentTarget && at();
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
mu.createRoot(document.getElementById("root")).render(/* @__PURE__ */ p.jsx(pv, {}));
