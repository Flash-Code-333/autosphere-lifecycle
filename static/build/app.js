function xm(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var Uo = { exports: {} }, za = {}, Wo = { exports: {} }, Ae = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Id;
function $m() {
  if (Id) return Ae;
  Id = 1;
  var i = Symbol.for("react.element"), u = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), m = Symbol.for("react.strict_mode"), f = Symbol.for("react.profiler"), l = Symbol.for("react.provider"), g = Symbol.for("react.context"), I = Symbol.for("react.forward_ref"), k = Symbol.for("react.suspense"), h = Symbol.for("react.memo"), x = Symbol.for("react.lazy"), T = Symbol.iterator;
  function v($) {
    return $ === null || typeof $ != "object" ? null : ($ = T && $[T] || $["@@iterator"], typeof $ == "function" ? $ : null);
  }
  var y = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, N = Object.assign, F = {};
  function q($, A, he) {
    this.props = $, this.context = A, this.refs = F, this.updater = he || y;
  }
  q.prototype.isReactComponent = {}, q.prototype.setState = function($, A) {
    if (typeof $ != "object" && typeof $ != "function" && $ != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, $, A, "setState");
  }, q.prototype.forceUpdate = function($) {
    this.updater.enqueueForceUpdate(this, $, "forceUpdate");
  };
  function J() {
  }
  J.prototype = q.prototype;
  function w($, A, he) {
    this.props = $, this.context = A, this.refs = F, this.updater = he || y;
  }
  var E = w.prototype = new J();
  E.constructor = w, N(E, q.prototype), E.isPureReactComponent = !0;
  var M = Array.isArray, _ = Object.prototype.hasOwnProperty, L = { current: null }, C = { key: !0, ref: !0, __self: !0, __source: !0 };
  function B($, A, he) {
    var pe, ve = {}, O = null, Q = null;
    if (A != null) for (pe in A.ref !== void 0 && (Q = A.ref), A.key !== void 0 && (O = "" + A.key), A) _.call(A, pe) && !C.hasOwnProperty(pe) && (ve[pe] = A[pe]);
    var R = arguments.length - 2;
    if (R === 1) ve.children = he;
    else if (1 < R) {
      for (var ee = Array(R), me = 0; me < R; me++) ee[me] = arguments[me + 2];
      ve.children = ee;
    }
    if ($ && $.defaultProps) for (pe in R = $.defaultProps, R) ve[pe] === void 0 && (ve[pe] = R[pe]);
    return { $$typeof: i, type: $, key: O, ref: Q, props: ve, _owner: L.current };
  }
  function V($, A) {
    return { $$typeof: i, type: $.type, key: A, ref: $.ref, props: $.props, _owner: $._owner };
  }
  function P($) {
    return typeof $ == "object" && $ !== null && $.$$typeof === i;
  }
  function te($) {
    var A = { "=": "=0", ":": "=2" };
    return "$" + $.replace(/[=:]/g, function(he) {
      return A[he];
    });
  }
  var re = /\/+/g;
  function b($, A) {
    return typeof $ == "object" && $ !== null && $.key != null ? te("" + $.key) : A.toString(36);
  }
  function K($, A, he, pe, ve) {
    var O = typeof $;
    (O === "undefined" || O === "boolean") && ($ = null);
    var Q = !1;
    if ($ === null) Q = !0;
    else switch (O) {
      case "string":
      case "number":
        Q = !0;
        break;
      case "object":
        switch ($.$$typeof) {
          case i:
          case u:
            Q = !0;
        }
    }
    if (Q) return Q = $, ve = ve(Q), $ = pe === "" ? "." + b(Q, 0) : pe, M(ve) ? (he = "", $ != null && (he = $.replace(re, "$&/") + "/"), K(ve, A, he, "", function(me) {
      return me;
    })) : ve != null && (P(ve) && (ve = V(ve, he + (!ve.key || Q && Q.key === ve.key ? "" : ("" + ve.key).replace(re, "$&/") + "/") + $)), A.push(ve)), 1;
    if (Q = 0, pe = pe === "" ? "." : pe + ":", M($)) for (var R = 0; R < $.length; R++) {
      O = $[R];
      var ee = pe + b(O, R);
      Q += K(O, A, he, ee, ve);
    }
    else if (ee = v($), typeof ee == "function") for ($ = ee.call($), R = 0; !(O = $.next()).done; ) O = O.value, ee = pe + b(O, R++), Q += K(O, A, he, ee, ve);
    else if (O === "object") throw A = String($), Error("Objects are not valid as a React child (found: " + (A === "[object Object]" ? "object with keys {" + Object.keys($).join(", ") + "}" : A) + "). If you meant to render a collection of children, use an array instead.");
    return Q;
  }
  function z($, A, he) {
    if ($ == null) return $;
    var pe = [], ve = 0;
    return K($, pe, "", "", function(O) {
      return A.call(he, O, ve++);
    }), pe;
  }
  function H($) {
    if ($._status === -1) {
      var A = $._result;
      A = A(), A.then(function(he) {
        ($._status === 0 || $._status === -1) && ($._status = 1, $._result = he);
      }, function(he) {
        ($._status === 0 || $._status === -1) && ($._status = 2, $._result = he);
      }), $._status === -1 && ($._status = 0, $._result = A);
    }
    if ($._status === 1) return $._result.default;
    throw $._result;
  }
  var ne = { current: null }, W = { transition: null }, ae = { ReactCurrentDispatcher: ne, ReactCurrentBatchConfig: W, ReactCurrentOwner: L };
  function Z() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ae.Children = { map: z, forEach: function($, A, he) {
    z($, function() {
      A.apply(this, arguments);
    }, he);
  }, count: function($) {
    var A = 0;
    return z($, function() {
      A++;
    }), A;
  }, toArray: function($) {
    return z($, function(A) {
      return A;
    }) || [];
  }, only: function($) {
    if (!P($)) throw Error("React.Children.only expected to receive a single React element child.");
    return $;
  } }, Ae.Component = q, Ae.Fragment = o, Ae.Profiler = f, Ae.PureComponent = w, Ae.StrictMode = m, Ae.Suspense = k, Ae.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ae, Ae.act = Z, Ae.cloneElement = function($, A, he) {
    if ($ == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + $ + ".");
    var pe = N({}, $.props), ve = $.key, O = $.ref, Q = $._owner;
    if (A != null) {
      if (A.ref !== void 0 && (O = A.ref, Q = L.current), A.key !== void 0 && (ve = "" + A.key), $.type && $.type.defaultProps) var R = $.type.defaultProps;
      for (ee in A) _.call(A, ee) && !C.hasOwnProperty(ee) && (pe[ee] = A[ee] === void 0 && R !== void 0 ? R[ee] : A[ee]);
    }
    var ee = arguments.length - 2;
    if (ee === 1) pe.children = he;
    else if (1 < ee) {
      R = Array(ee);
      for (var me = 0; me < ee; me++) R[me] = arguments[me + 2];
      pe.children = R;
    }
    return { $$typeof: i, type: $.type, key: ve, ref: O, props: pe, _owner: Q };
  }, Ae.createContext = function($) {
    return $ = { $$typeof: g, _currentValue: $, _currentValue2: $, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, $.Provider = { $$typeof: l, _context: $ }, $.Consumer = $;
  }, Ae.createElement = B, Ae.createFactory = function($) {
    var A = B.bind(null, $);
    return A.type = $, A;
  }, Ae.createRef = function() {
    return { current: null };
  }, Ae.forwardRef = function($) {
    return { $$typeof: I, render: $ };
  }, Ae.isValidElement = P, Ae.lazy = function($) {
    return { $$typeof: x, _payload: { _status: -1, _result: $ }, _init: H };
  }, Ae.memo = function($, A) {
    return { $$typeof: h, type: $, compare: A === void 0 ? null : A };
  }, Ae.startTransition = function($) {
    var A = W.transition;
    W.transition = {};
    try {
      $();
    } finally {
      W.transition = A;
    }
  }, Ae.unstable_act = Z, Ae.useCallback = function($, A) {
    return ne.current.useCallback($, A);
  }, Ae.useContext = function($) {
    return ne.current.useContext($);
  }, Ae.useDebugValue = function() {
  }, Ae.useDeferredValue = function($) {
    return ne.current.useDeferredValue($);
  }, Ae.useEffect = function($, A) {
    return ne.current.useEffect($, A);
  }, Ae.useId = function() {
    return ne.current.useId();
  }, Ae.useImperativeHandle = function($, A, he) {
    return ne.current.useImperativeHandle($, A, he);
  }, Ae.useInsertionEffect = function($, A) {
    return ne.current.useInsertionEffect($, A);
  }, Ae.useLayoutEffect = function($, A) {
    return ne.current.useLayoutEffect($, A);
  }, Ae.useMemo = function($, A) {
    return ne.current.useMemo($, A);
  }, Ae.useReducer = function($, A, he) {
    return ne.current.useReducer($, A, he);
  }, Ae.useRef = function($) {
    return ne.current.useRef($);
  }, Ae.useState = function($) {
    return ne.current.useState($);
  }, Ae.useSyncExternalStore = function($, A, he) {
    return ne.current.useSyncExternalStore($, A, he);
  }, Ae.useTransition = function() {
    return ne.current.useTransition();
  }, Ae.version = "18.3.1", Ae;
}
var Ad;
function al() {
  return Ad || (Ad = 1, Wo.exports = $m()), Wo.exports;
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
var Rd;
function Sm() {
  if (Rd) return za;
  Rd = 1;
  var i = al(), u = Symbol.for("react.element"), o = Symbol.for("react.fragment"), m = Object.prototype.hasOwnProperty, f = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, l = { key: !0, ref: !0, __self: !0, __source: !0 };
  function g(I, k, h) {
    var x, T = {}, v = null, y = null;
    h !== void 0 && (v = "" + h), k.key !== void 0 && (v = "" + k.key), k.ref !== void 0 && (y = k.ref);
    for (x in k) m.call(k, x) && !l.hasOwnProperty(x) && (T[x] = k[x]);
    if (I && I.defaultProps) for (x in k = I.defaultProps, k) T[x] === void 0 && (T[x] = k[x]);
    return { $$typeof: u, type: I, key: v, ref: y, props: T, _owner: f.current };
  }
  return za.Fragment = o, za.jsx = g, za.jsxs = g, za;
}
var Od;
function Cm() {
  return Od || (Od = 1, Uo.exports = Sm()), Uo.exports;
}
var d = Cm(), ue = al();
const Wa = /* @__PURE__ */ xm(ue);
var Ji = {}, Vo = { exports: {} }, Kt = {}, Go = { exports: {} }, Ko = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Dd;
function Em() {
  return Dd || (Dd = 1, (function(i) {
    function u(W, ae) {
      var Z = W.length;
      W.push(ae);
      e: for (; 0 < Z; ) {
        var $ = Z - 1 >>> 1, A = W[$];
        if (0 < f(A, ae)) W[$] = ae, W[Z] = A, Z = $;
        else break e;
      }
    }
    function o(W) {
      return W.length === 0 ? null : W[0];
    }
    function m(W) {
      if (W.length === 0) return null;
      var ae = W[0], Z = W.pop();
      if (Z !== ae) {
        W[0] = Z;
        e: for (var $ = 0, A = W.length, he = A >>> 1; $ < he; ) {
          var pe = 2 * ($ + 1) - 1, ve = W[pe], O = pe + 1, Q = W[O];
          if (0 > f(ve, Z)) O < A && 0 > f(Q, ve) ? (W[$] = Q, W[O] = Z, $ = O) : (W[$] = ve, W[pe] = Z, $ = pe);
          else if (O < A && 0 > f(Q, Z)) W[$] = Q, W[O] = Z, $ = O;
          else break e;
        }
      }
      return ae;
    }
    function f(W, ae) {
      var Z = W.sortIndex - ae.sortIndex;
      return Z !== 0 ? Z : W.id - ae.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var l = performance;
      i.unstable_now = function() {
        return l.now();
      };
    } else {
      var g = Date, I = g.now();
      i.unstable_now = function() {
        return g.now() - I;
      };
    }
    var k = [], h = [], x = 1, T = null, v = 3, y = !1, N = !1, F = !1, q = typeof setTimeout == "function" ? setTimeout : null, J = typeof clearTimeout == "function" ? clearTimeout : null, w = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function E(W) {
      for (var ae = o(h); ae !== null; ) {
        if (ae.callback === null) m(h);
        else if (ae.startTime <= W) m(h), ae.sortIndex = ae.expirationTime, u(k, ae);
        else break;
        ae = o(h);
      }
    }
    function M(W) {
      if (F = !1, E(W), !N) if (o(k) !== null) N = !0, H(_);
      else {
        var ae = o(h);
        ae !== null && ne(M, ae.startTime - W);
      }
    }
    function _(W, ae) {
      N = !1, F && (F = !1, J(B), B = -1), y = !0;
      var Z = v;
      try {
        for (E(ae), T = o(k); T !== null && (!(T.expirationTime > ae) || W && !te()); ) {
          var $ = T.callback;
          if (typeof $ == "function") {
            T.callback = null, v = T.priorityLevel;
            var A = $(T.expirationTime <= ae);
            ae = i.unstable_now(), typeof A == "function" ? T.callback = A : T === o(k) && m(k), E(ae);
          } else m(k);
          T = o(k);
        }
        if (T !== null) var he = !0;
        else {
          var pe = o(h);
          pe !== null && ne(M, pe.startTime - ae), he = !1;
        }
        return he;
      } finally {
        T = null, v = Z, y = !1;
      }
    }
    var L = !1, C = null, B = -1, V = 5, P = -1;
    function te() {
      return !(i.unstable_now() - P < V);
    }
    function re() {
      if (C !== null) {
        var W = i.unstable_now();
        P = W;
        var ae = !0;
        try {
          ae = C(!0, W);
        } finally {
          ae ? b() : (L = !1, C = null);
        }
      } else L = !1;
    }
    var b;
    if (typeof w == "function") b = function() {
      w(re);
    };
    else if (typeof MessageChannel < "u") {
      var K = new MessageChannel(), z = K.port2;
      K.port1.onmessage = re, b = function() {
        z.postMessage(null);
      };
    } else b = function() {
      q(re, 0);
    };
    function H(W) {
      C = W, L || (L = !0, b());
    }
    function ne(W, ae) {
      B = q(function() {
        W(i.unstable_now());
      }, ae);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(W) {
      W.callback = null;
    }, i.unstable_continueExecution = function() {
      N || y || (N = !0, H(_));
    }, i.unstable_forceFrameRate = function(W) {
      0 > W || 125 < W ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : V = 0 < W ? Math.floor(1e3 / W) : 5;
    }, i.unstable_getCurrentPriorityLevel = function() {
      return v;
    }, i.unstable_getFirstCallbackNode = function() {
      return o(k);
    }, i.unstable_next = function(W) {
      switch (v) {
        case 1:
        case 2:
        case 3:
          var ae = 3;
          break;
        default:
          ae = v;
      }
      var Z = v;
      v = ae;
      try {
        return W();
      } finally {
        v = Z;
      }
    }, i.unstable_pauseExecution = function() {
    }, i.unstable_requestPaint = function() {
    }, i.unstable_runWithPriority = function(W, ae) {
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
      var Z = v;
      v = W;
      try {
        return ae();
      } finally {
        v = Z;
      }
    }, i.unstable_scheduleCallback = function(W, ae, Z) {
      var $ = i.unstable_now();
      switch (typeof Z == "object" && Z !== null ? (Z = Z.delay, Z = typeof Z == "number" && 0 < Z ? $ + Z : $) : Z = $, W) {
        case 1:
          var A = -1;
          break;
        case 2:
          A = 250;
          break;
        case 5:
          A = 1073741823;
          break;
        case 4:
          A = 1e4;
          break;
        default:
          A = 5e3;
      }
      return A = Z + A, W = { id: x++, callback: ae, priorityLevel: W, startTime: Z, expirationTime: A, sortIndex: -1 }, Z > $ ? (W.sortIndex = Z, u(h, W), o(k) === null && W === o(h) && (F ? (J(B), B = -1) : F = !0, ne(M, Z - $))) : (W.sortIndex = A, u(k, W), N || y || (N = !0, H(_))), W;
    }, i.unstable_shouldYield = te, i.unstable_wrapCallback = function(W) {
      var ae = v;
      return function() {
        var Z = v;
        v = ae;
        try {
          return W.apply(this, arguments);
        } finally {
          v = Z;
        }
      };
    };
  })(Ko)), Ko;
}
var Bd;
function Mm() {
  return Bd || (Bd = 1, Go.exports = Em()), Go.exports;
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
var qd;
function Lm() {
  if (qd) return Kt;
  qd = 1;
  var i = al(), u = Mm();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var m = /* @__PURE__ */ new Set(), f = {};
  function l(e, t) {
    g(e, t), g(e + "Capture", t);
  }
  function g(e, t) {
    for (f[e] = t, e = 0; e < t.length; e++) m.add(t[e]);
  }
  var I = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, h = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, x = {}, T = {};
  function v(e) {
    return k.call(T, e) ? !0 : k.call(x, e) ? !1 : h.test(e) ? T[e] = !0 : (x[e] = !0, !1);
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
  function N(e, t, n, r) {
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
  function F(e, t, n, r, a, s, p) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = a, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = s, this.removeEmptyString = p;
  }
  var q = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    q[e] = new F(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    q[t] = new F(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    q[e] = new F(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    q[e] = new F(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    q[e] = new F(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    q[e] = new F(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    q[e] = new F(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    q[e] = new F(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    q[e] = new F(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var J = /[\-:]([a-z])/g;
  function w(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      J,
      w
    );
    q[t] = new F(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(J, w);
    q[t] = new F(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(J, w);
    q[t] = new F(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    q[e] = new F(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), q.xlinkHref = new F("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    q[e] = new F(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function E(e, t, n, r) {
    var a = q.hasOwnProperty(t) ? q[t] : null;
    (a !== null ? a.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (N(t, n, a, r) && (n = null), r || a === null ? v(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : a.mustUseProperty ? e[a.propertyName] = n === null ? a.type === 3 ? !1 : "" : n : (t = a.attributeName, r = a.attributeNamespace, n === null ? e.removeAttribute(t) : (a = a.type, n = a === 3 || a === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var M = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, _ = Symbol.for("react.element"), L = Symbol.for("react.portal"), C = Symbol.for("react.fragment"), B = Symbol.for("react.strict_mode"), V = Symbol.for("react.profiler"), P = Symbol.for("react.provider"), te = Symbol.for("react.context"), re = Symbol.for("react.forward_ref"), b = Symbol.for("react.suspense"), K = Symbol.for("react.suspense_list"), z = Symbol.for("react.memo"), H = Symbol.for("react.lazy"), ne = Symbol.for("react.offscreen"), W = Symbol.iterator;
  function ae(e) {
    return e === null || typeof e != "object" ? null : (e = W && e[W] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Z = Object.assign, $;
  function A(e) {
    if ($ === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      $ = t && t[1] || "";
    }
    return `
` + $ + e;
  }
  var he = !1;
  function pe(e, t) {
    if (!e || he) return "";
    he = !0;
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
        } catch (Y) {
          var r = Y;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (Y) {
          r = Y;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (Y) {
          r = Y;
        }
        e();
      }
    } catch (Y) {
      if (Y && r && typeof Y.stack == "string") {
        for (var a = Y.stack.split(`
`), s = r.stack.split(`
`), p = a.length - 1, S = s.length - 1; 1 <= p && 0 <= S && a[p] !== s[S]; ) S--;
        for (; 1 <= p && 0 <= S; p--, S--) if (a[p] !== s[S]) {
          if (p !== 1 || S !== 1)
            do
              if (p--, S--, 0 > S || a[p] !== s[S]) {
                var j = `
` + a[p].replace(" at new ", " at ");
                return e.displayName && j.includes("<anonymous>") && (j = j.replace("<anonymous>", e.displayName)), j;
              }
            while (1 <= p && 0 <= S);
          break;
        }
      }
    } finally {
      he = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? A(e) : "";
  }
  function ve(e) {
    switch (e.tag) {
      case 5:
        return A(e.type);
      case 16:
        return A("Lazy");
      case 13:
        return A("Suspense");
      case 19:
        return A("SuspenseList");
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
  function O(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case C:
        return "Fragment";
      case L:
        return "Portal";
      case V:
        return "Profiler";
      case B:
        return "StrictMode";
      case b:
        return "Suspense";
      case K:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case te:
        return (e.displayName || "Context") + ".Consumer";
      case P:
        return (e._context.displayName || "Context") + ".Provider";
      case re:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case z:
        return t = e.displayName || null, t !== null ? t : O(e.type) || "Memo";
      case H:
        t = e._payload, e = e._init;
        try {
          return O(e(t));
        } catch {
        }
    }
    return null;
  }
  function Q(e) {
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
        return O(t);
      case 8:
        return t === B ? "StrictMode" : "Mode";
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
  function R(e) {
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
  function ee(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function me(e) {
    var t = ee(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var a = n.get, s = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return a.call(this);
      }, set: function(p) {
        r = "" + p, s.call(this, p);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(p) {
        r = "" + p;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function Ee(e) {
    e._valueTracker || (e._valueTracker = me(e));
  }
  function fe(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = ee(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function ke(e) {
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
  function Re(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = R(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Oe(e, t) {
    t = t.checked, t != null && E(e, "checked", t, !1);
  }
  function mt(e, t) {
    Oe(e, t);
    var n = R(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Ie(e, t.type, n) : t.hasOwnProperty("defaultValue") && Ie(e, t.type, R(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function yt(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Ie(e, t, n) {
    (t !== "number" || ke(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Pe = Array.isArray;
  function He(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var a = 0; a < n.length; a++) t["$" + n[a]] = !0;
      for (n = 0; n < e.length; n++) a = t.hasOwnProperty("$" + e[n].value), e[n].selected !== a && (e[n].selected = a), a && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + R(n), t = null, a = 0; a < e.length; a++) {
        if (e[a].value === n) {
          e[a].selected = !0, r && (e[a].defaultSelected = !0);
          return;
        }
        t !== null || e[a].disabled || (t = e[a]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function tt(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
    return Z({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function ft(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(o(92));
        if (Pe(n)) {
          if (1 < n.length) throw Error(o(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: R(n) };
  }
  function Be(e, t) {
    var n = R(t.value), r = R(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function dt(e) {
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
  function at(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Ue(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var bt, Et = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, a) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, a);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (bt = bt || document.createElement("div"), bt.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = bt.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Mt(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Zt = {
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
  }, on = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Zt).forEach(function(e) {
    on.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Zt[t] = Zt[e];
    });
  });
  function Sn(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Zt.hasOwnProperty(e) && Zt[e] ? ("" + t).trim() : t + "px";
  }
  function Vn(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, a = Sn(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, a) : e[n] = a;
    }
  }
  var Gn = Z({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function We(e, t) {
    if (t) {
      if (Gn[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(o(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(o(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(o(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(o(62));
    }
  }
  function Xt(e, t) {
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
  var de = null, ye = null, je = null;
  function qe(e) {
    if (e = Ea(e)) {
      if (typeof de != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = fi(t), de(e.stateNode, e.type, t));
    }
  }
  function ut(e) {
    ye ? je ? je.push(e) : je = [e] : ye = e;
  }
  function Jt() {
    if (ye) {
      var e = ye, t = je;
      if (je = ye = null, qe(e), t) for (e = 0; e < t.length; e++) qe(t[e]);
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
      Ft = !1, (ye !== null || je !== null) && (hn(), Jt());
    }
  }
  function ln(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = fi(n);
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
  var Ge = !1;
  if (I) try {
    var Tt = {};
    Object.defineProperty(Tt, "passive", { get: function() {
      Ge = !0;
    } }), window.addEventListener("test", Tt, Tt), window.removeEventListener("test", Tt, Tt);
  } catch {
    Ge = !1;
  }
  function Lt(e, t, n, r, a, s, p, S, j) {
    var Y = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, Y);
    } catch (oe) {
      this.onError(oe);
    }
  }
  var $e = !1, Mn = null, Qe = !1, cn = null, gr = { onError: function(e) {
    $e = !0, Mn = e;
  } };
  function gn(e, t, n, r, a, s, p, S, j) {
    $e = !1, Mn = null, Lt.apply(gr, arguments);
  }
  function Rn(e, t, n, r, a, s, p, S, j) {
    if (gn.apply(this, arguments), $e) {
      if ($e) {
        var Y = Mn;
        $e = !1, Mn = null;
      } else throw Error(o(198));
      Qe || (Qe = !0, cn = Y);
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
    if (Ln(e) !== e) throw Error(o(188));
  }
  function Va(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Ln(e), t === null) throw Error(o(188));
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
        throw Error(o(188));
      }
      if (n.return !== r.return) n = a, r = s;
      else {
        for (var p = !1, S = a.child; S; ) {
          if (S === n) {
            p = !0, n = a, r = s;
            break;
          }
          if (S === r) {
            p = !0, r = a, n = s;
            break;
          }
          S = S.sibling;
        }
        if (!p) {
          for (S = s.child; S; ) {
            if (S === n) {
              p = !0, n = s, r = a;
              break;
            }
            if (S === r) {
              p = !0, r = s, n = a;
              break;
            }
            S = S.sibling;
          }
          if (!p) throw Error(o(189));
        }
      }
      if (n.alternate !== r) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function jr(e) {
    return e = Va(e), e !== null ? Ga(e) : null;
  }
  function Ga(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Ga(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Tr = u.unstable_scheduleCallback, yr = u.unstable_cancelCallback, oa = u.unstable_shouldYield, zt = u.unstable_requestPaint, Ye = u.unstable_now, la = u.unstable_getCurrentPriorityLevel, Ir = u.unstable_ImmediatePriority, cl = u.unstable_UserBlockingPriority, Ka = u.unstable_NormalPriority, Ou = u.unstable_LowPriority, dl = u.unstable_IdlePriority, Qa = null, Pn = null;
  function Du(e) {
    if (Pn && typeof Pn.onCommitFiberRoot == "function") try {
      Pn.onCommitFiberRoot(Qa, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var yn = Math.clz32 ? Math.clz32 : Fu, Bu = Math.log, qu = Math.LN2;
  function Fu(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Bu(e) / qu | 0) | 0;
  }
  var Ya = 64, Za = 4194304;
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
  function Xa(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, a = e.suspendedLanes, s = e.pingedLanes, p = n & 268435455;
    if (p !== 0) {
      var S = p & ~a;
      S !== 0 ? r = ca(S) : (s &= p, s !== 0 && (r = ca(s)));
    } else p = n & ~a, p !== 0 ? r = ca(p) : s !== 0 && (r = ca(s));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & a) === 0 && (a = r & -r, s = t & -t, a >= s || a === 16 && (s & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - yn(t), a = 1 << n, r |= e[n], t &= ~a;
    return r;
  }
  function zu(e, t) {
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
  function Hu(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, a = e.expirationTimes, s = e.pendingLanes; 0 < s; ) {
      var p = 31 - yn(s), S = 1 << p, j = a[p];
      j === -1 ? ((S & n) === 0 || (S & r) !== 0) && (a[p] = zu(S, t)) : j <= t && (e.expiredLanes |= S), s &= ~S;
    }
  }
  function ds(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function ul() {
    var e = Ya;
    return Ya <<= 1, (Ya & 4194240) === 0 && (Ya = 64), e;
  }
  function us(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function da(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - yn(t), e[t] = n;
  }
  function Uu(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var a = 31 - yn(n), s = 1 << a;
      t[a] = 0, r[a] = -1, e[a] = -1, n &= ~s;
    }
  }
  function ps(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - yn(n), a = 1 << r;
      a & t | e[r] & t && (e[r] |= t), n &= ~a;
    }
  }
  var Ve = 0;
  function pl(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var ml, ms, fl, vl, hl, fs = !1, Ja = [], Qn = null, Yn = null, Zn = null, ua = /* @__PURE__ */ new Map(), pa = /* @__PURE__ */ new Map(), Xn = [], Wu = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function gl(e, t) {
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
    return e === null || e.nativeEvent !== s ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: s, targetContainers: [a] }, t !== null && (t = Ea(t), t !== null && ms(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, a !== null && t.indexOf(a) === -1 && t.push(a), e);
  }
  function Vu(e, t, n, r, a) {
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
  function yl(e) {
    var t = br(e.target);
    if (t !== null) {
      var n = Ln(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = ia(n), t !== null) {
            e.blockedOn = t, hl(e.priority, function() {
              fl(n);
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
  function ei(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = hs(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        Ze = r, n.target.dispatchEvent(r), Ze = null;
      } else return t = Ea(n), t !== null && ms(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function bl(e, t, n) {
    ei(e) && n.delete(t);
  }
  function Gu() {
    fs = !1, Qn !== null && ei(Qn) && (Qn = null), Yn !== null && ei(Yn) && (Yn = null), Zn !== null && ei(Zn) && (Zn = null), ua.forEach(bl), pa.forEach(bl);
  }
  function fa(e, t) {
    e.blockedOn === t && (e.blockedOn = null, fs || (fs = !0, u.unstable_scheduleCallback(u.unstable_NormalPriority, Gu)));
  }
  function va(e) {
    function t(a) {
      return fa(a, e);
    }
    if (0 < Ja.length) {
      fa(Ja[0], e);
      for (var n = 1; n < Ja.length; n++) {
        var r = Ja[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Qn !== null && fa(Qn, e), Yn !== null && fa(Yn, e), Zn !== null && fa(Zn, e), ua.forEach(t), pa.forEach(t), n = 0; n < Xn.length; n++) r = Xn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Xn.length && (n = Xn[0], n.blockedOn === null); ) yl(n), n.blockedOn === null && Xn.shift();
  }
  var Ar = M.ReactCurrentBatchConfig, ti = !0;
  function Ku(e, t, n, r) {
    var a = Ve, s = Ar.transition;
    Ar.transition = null;
    try {
      Ve = 1, vs(e, t, n, r);
    } finally {
      Ve = a, Ar.transition = s;
    }
  }
  function Qu(e, t, n, r) {
    var a = Ve, s = Ar.transition;
    Ar.transition = null;
    try {
      Ve = 4, vs(e, t, n, r);
    } finally {
      Ve = a, Ar.transition = s;
    }
  }
  function vs(e, t, n, r) {
    if (ti) {
      var a = hs(e, t, n, r);
      if (a === null) Ts(e, t, r, ni, n), gl(e, r);
      else if (Vu(a, e, t, n, r)) r.stopPropagation();
      else if (gl(e, r), t & 4 && -1 < Wu.indexOf(e)) {
        for (; a !== null; ) {
          var s = Ea(a);
          if (s !== null && ml(s), s = hs(e, t, n, r), s === null && Ts(e, t, r, ni, n), s === a) break;
          a = s;
        }
        a !== null && r.stopPropagation();
      } else Ts(e, t, r, null, n);
    }
  }
  var ni = null;
  function hs(e, t, n, r) {
    if (ni = null, e = Cn(r), e = br(e), e !== null) if (t = Ln(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = ia(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return ni = e, null;
  }
  function kl(e) {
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
        switch (la()) {
          case Ir:
            return 1;
          case cl:
            return 4;
          case Ka:
          case Ou:
            return 16;
          case dl:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Jn = null, gs = null, ri = null;
  function _l() {
    if (ri) return ri;
    var e, t = gs, n = t.length, r, a = "value" in Jn ? Jn.value : Jn.textContent, s = a.length;
    for (e = 0; e < n && t[e] === a[e]; e++) ;
    var p = n - e;
    for (r = 1; r <= p && t[n - r] === a[s - r]; r++) ;
    return ri = a.slice(e, 1 < r ? 1 - r : void 0);
  }
  function ai(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ii() {
    return !0;
  }
  function wl() {
    return !1;
  }
  function en(e) {
    function t(n, r, a, s, p) {
      this._reactName = n, this._targetInst = a, this.type = r, this.nativeEvent = s, this.target = p, this.currentTarget = null;
      for (var S in e) e.hasOwnProperty(S) && (n = e[S], this[S] = n ? n(s) : s[S]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? ii : wl, this.isPropagationStopped = wl, this;
    }
    return Z(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ii);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ii);
    }, persist: function() {
    }, isPersistent: ii }), t;
  }
  var Rr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, ys = en(Rr), ha = Z({}, Rr, { view: 0, detail: 0 }), Yu = en(ha), bs, ks, ga, si = Z({}, ha, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ws, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== ga && (ga && e.type === "mousemove" ? (bs = e.screenX - ga.screenX, ks = e.screenY - ga.screenY) : ks = bs = 0, ga = e), bs);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : ks;
  } }), xl = en(si), Zu = Z({}, si, { dataTransfer: 0 }), Xu = en(Zu), Ju = Z({}, ha, { relatedTarget: 0 }), _s = en(Ju), ep = Z({}, Rr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), tp = en(ep), np = Z({}, Rr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), rp = en(np), ap = Z({}, Rr, { data: 0 }), $l = en(ap), ip = {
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
  }, sp = {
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
  }, op = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function lp(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = op[e]) ? !!t[e] : !1;
  }
  function ws() {
    return lp;
  }
  var cp = Z({}, ha, { key: function(e) {
    if (e.key) {
      var t = ip[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = ai(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? sp[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ws, charCode: function(e) {
    return e.type === "keypress" ? ai(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? ai(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), dp = en(cp), up = Z({}, si, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Sl = en(up), pp = Z({}, ha, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ws }), mp = en(pp), fp = Z({}, Rr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), vp = en(fp), hp = Z({}, si, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), gp = en(hp), yp = [9, 13, 27, 32], xs = I && "CompositionEvent" in window, ya = null;
  I && "documentMode" in document && (ya = document.documentMode);
  var bp = I && "TextEvent" in window && !ya, Cl = I && (!xs || ya && 8 < ya && 11 >= ya), El = " ", Ml = !1;
  function Ll(e, t) {
    switch (e) {
      case "keyup":
        return yp.indexOf(t.keyCode) !== -1;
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
  function Pl(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Or = !1;
  function kp(e, t) {
    switch (e) {
      case "compositionend":
        return Pl(t);
      case "keypress":
        return t.which !== 32 ? null : (Ml = !0, El);
      case "textInput":
        return e = t.data, e === El && Ml ? null : e;
      default:
        return null;
    }
  }
  function _p(e, t) {
    if (Or) return e === "compositionend" || !xs && Ll(e, t) ? (e = _l(), ri = gs = Jn = null, Or = !1, e) : null;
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
        return Cl && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var wp = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Nl(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!wp[e.type] : t === "textarea";
  }
  function jl(e, t, n, r) {
    ut(r), t = ui(t, "onChange"), 0 < t.length && (n = new ys("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var ba = null, ka = null;
  function xp(e) {
    Yl(e, 0);
  }
  function oi(e) {
    var t = zr(e);
    if (fe(t)) return e;
  }
  function $p(e, t) {
    if (e === "change") return t;
  }
  var Tl = !1;
  if (I) {
    var $s;
    if (I) {
      var Ss = "oninput" in document;
      if (!Ss) {
        var Il = document.createElement("div");
        Il.setAttribute("oninput", "return;"), Ss = typeof Il.oninput == "function";
      }
      $s = Ss;
    } else $s = !1;
    Tl = $s && (!document.documentMode || 9 < document.documentMode);
  }
  function Al() {
    ba && (ba.detachEvent("onpropertychange", Rl), ka = ba = null);
  }
  function Rl(e) {
    if (e.propertyName === "value" && oi(ka)) {
      var t = [];
      jl(t, ka, e, Cn(e)), Kn(xp, t);
    }
  }
  function Sp(e, t, n) {
    e === "focusin" ? (Al(), ba = t, ka = n, ba.attachEvent("onpropertychange", Rl)) : e === "focusout" && Al();
  }
  function Cp(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return oi(ka);
  }
  function Ep(e, t) {
    if (e === "click") return oi(t);
  }
  function Mp(e, t) {
    if (e === "input" || e === "change") return oi(t);
  }
  function Lp(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var bn = typeof Object.is == "function" ? Object.is : Lp;
  function _a(e, t) {
    if (bn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var a = n[r];
      if (!k.call(t, a) || !bn(e[a], t[a])) return !1;
    }
    return !0;
  }
  function Ol(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Dl(e, t) {
    var n = Ol(e);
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
      n = Ol(n);
    }
  }
  function Bl(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Bl(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function ql() {
    for (var e = window, t = ke(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = ke(e.document);
    }
    return t;
  }
  function Cs(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Pp(e) {
    var t = ql(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Bl(n.ownerDocument.documentElement, n)) {
      if (r !== null && Cs(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var a = n.textContent.length, s = Math.min(r.start, a);
          r = r.end === void 0 ? s : Math.min(r.end, a), !e.extend && s > r && (a = r, r = s, s = a), a = Dl(n, s);
          var p = Dl(
            n,
            r
          );
          a && p && (e.rangeCount !== 1 || e.anchorNode !== a.node || e.anchorOffset !== a.offset || e.focusNode !== p.node || e.focusOffset !== p.offset) && (t = t.createRange(), t.setStart(a.node, a.offset), e.removeAllRanges(), s > r ? (e.addRange(t), e.extend(p.node, p.offset)) : (t.setEnd(p.node, p.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Np = I && "documentMode" in document && 11 >= document.documentMode, Dr = null, Es = null, wa = null, Ms = !1;
  function Fl(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ms || Dr == null || Dr !== ke(r) || (r = Dr, "selectionStart" in r && Cs(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), wa && _a(wa, r) || (wa = r, r = ui(Es, "onSelect"), 0 < r.length && (t = new ys("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Dr)));
  }
  function li(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Br = { animationend: li("Animation", "AnimationEnd"), animationiteration: li("Animation", "AnimationIteration"), animationstart: li("Animation", "AnimationStart"), transitionend: li("Transition", "TransitionEnd") }, Ls = {}, zl = {};
  I && (zl = document.createElement("div").style, "AnimationEvent" in window || (delete Br.animationend.animation, delete Br.animationiteration.animation, delete Br.animationstart.animation), "TransitionEvent" in window || delete Br.transitionend.transition);
  function ci(e) {
    if (Ls[e]) return Ls[e];
    if (!Br[e]) return e;
    var t = Br[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in zl) return Ls[e] = t[n];
    return e;
  }
  var Hl = ci("animationend"), Ul = ci("animationiteration"), Wl = ci("animationstart"), Vl = ci("transitionend"), Gl = /* @__PURE__ */ new Map(), Kl = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function er(e, t) {
    Gl.set(e, t), l(t, [e]);
  }
  for (var Ps = 0; Ps < Kl.length; Ps++) {
    var Ns = Kl[Ps], jp = Ns.toLowerCase(), Tp = Ns[0].toUpperCase() + Ns.slice(1);
    er(jp, "on" + Tp);
  }
  er(Hl, "onAnimationEnd"), er(Ul, "onAnimationIteration"), er(Wl, "onAnimationStart"), er("dblclick", "onDoubleClick"), er("focusin", "onFocus"), er("focusout", "onBlur"), er(Vl, "onTransitionEnd"), g("onMouseEnter", ["mouseout", "mouseover"]), g("onMouseLeave", ["mouseout", "mouseover"]), g("onPointerEnter", ["pointerout", "pointerover"]), g("onPointerLeave", ["pointerout", "pointerover"]), l("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), l("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), l("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), l("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), l("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), l("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var xa = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Ip = new Set("cancel close invalid load scroll toggle".split(" ").concat(xa));
  function Ql(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Rn(r, t, void 0, e), e.currentTarget = null;
  }
  function Yl(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], a = r.event;
      r = r.listeners;
      e: {
        var s = void 0;
        if (t) for (var p = r.length - 1; 0 <= p; p--) {
          var S = r[p], j = S.instance, Y = S.currentTarget;
          if (S = S.listener, j !== s && a.isPropagationStopped()) break e;
          Ql(a, S, Y), s = j;
        }
        else for (p = 0; p < r.length; p++) {
          if (S = r[p], j = S.instance, Y = S.currentTarget, S = S.listener, j !== s && a.isPropagationStopped()) break e;
          Ql(a, S, Y), s = j;
        }
      }
    }
    if (Qe) throw e = cn, Qe = !1, cn = null, e;
  }
  function nt(e, t) {
    var n = t[Bs];
    n === void 0 && (n = t[Bs] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Zl(t, e, 2, !1), n.add(r));
  }
  function js(e, t, n) {
    var r = 0;
    t && (r |= 4), Zl(n, e, r, t);
  }
  var di = "_reactListening" + Math.random().toString(36).slice(2);
  function $a(e) {
    if (!e[di]) {
      e[di] = !0, m.forEach(function(n) {
        n !== "selectionchange" && (Ip.has(n) || js(n, !1, e), js(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[di] || (t[di] = !0, js("selectionchange", !1, t));
    }
  }
  function Zl(e, t, n, r) {
    switch (kl(t)) {
      case 1:
        var a = Ku;
        break;
      case 4:
        a = Qu;
        break;
      default:
        a = vs;
    }
    n = a.bind(null, t, n, e), a = void 0, !Ge || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (a = !0), r ? a !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: a }) : e.addEventListener(t, n, !0) : a !== void 0 ? e.addEventListener(t, n, { passive: a }) : e.addEventListener(t, n, !1);
  }
  function Ts(e, t, n, r, a) {
    var s = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var p = r.tag;
      if (p === 3 || p === 4) {
        var S = r.stateNode.containerInfo;
        if (S === a || S.nodeType === 8 && S.parentNode === a) break;
        if (p === 4) for (p = r.return; p !== null; ) {
          var j = p.tag;
          if ((j === 3 || j === 4) && (j = p.stateNode.containerInfo, j === a || j.nodeType === 8 && j.parentNode === a)) return;
          p = p.return;
        }
        for (; S !== null; ) {
          if (p = br(S), p === null) return;
          if (j = p.tag, j === 5 || j === 6) {
            r = s = p;
            continue e;
          }
          S = S.parentNode;
        }
      }
      r = r.return;
    }
    Kn(function() {
      var Y = s, oe = Cn(n), le = [];
      e: {
        var se = Gl.get(e);
        if (se !== void 0) {
          var _e = ys, xe = e;
          switch (e) {
            case "keypress":
              if (ai(n) === 0) break e;
            case "keydown":
            case "keyup":
              _e = dp;
              break;
            case "focusin":
              xe = "focus", _e = _s;
              break;
            case "focusout":
              xe = "blur", _e = _s;
              break;
            case "beforeblur":
            case "afterblur":
              _e = _s;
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
              _e = xl;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              _e = Xu;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              _e = mp;
              break;
            case Hl:
            case Ul:
            case Wl:
              _e = tp;
              break;
            case Vl:
              _e = vp;
              break;
            case "scroll":
              _e = Yu;
              break;
            case "wheel":
              _e = gp;
              break;
            case "copy":
            case "cut":
            case "paste":
              _e = rp;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              _e = Sl;
          }
          var Se = (t & 4) !== 0, vt = !Se && e === "scroll", U = Se ? se !== null ? se + "Capture" : null : se;
          Se = [];
          for (var D = Y, G; D !== null; ) {
            G = D;
            var ce = G.stateNode;
            if (G.tag === 5 && ce !== null && (G = ce, U !== null && (ce = ln(D, U), ce != null && Se.push(Sa(D, ce, G)))), vt) break;
            D = D.return;
          }
          0 < Se.length && (se = new _e(se, xe, null, n, oe), le.push({ event: se, listeners: Se }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (se = e === "mouseover" || e === "pointerover", _e = e === "mouseout" || e === "pointerout", se && n !== Ze && (xe = n.relatedTarget || n.fromElement) && (br(xe) || xe[On])) break e;
          if ((_e || se) && (se = oe.window === oe ? oe : (se = oe.ownerDocument) ? se.defaultView || se.parentWindow : window, _e ? (xe = n.relatedTarget || n.toElement, _e = Y, xe = xe ? br(xe) : null, xe !== null && (vt = Ln(xe), xe !== vt || xe.tag !== 5 && xe.tag !== 6) && (xe = null)) : (_e = null, xe = Y), _e !== xe)) {
            if (Se = xl, ce = "onMouseLeave", U = "onMouseEnter", D = "mouse", (e === "pointerout" || e === "pointerover") && (Se = Sl, ce = "onPointerLeave", U = "onPointerEnter", D = "pointer"), vt = _e == null ? se : zr(_e), G = xe == null ? se : zr(xe), se = new Se(ce, D + "leave", _e, n, oe), se.target = vt, se.relatedTarget = G, ce = null, br(oe) === Y && (Se = new Se(U, D + "enter", xe, n, oe), Se.target = G, Se.relatedTarget = vt, ce = Se), vt = ce, _e && xe) t: {
              for (Se = _e, U = xe, D = 0, G = Se; G; G = qr(G)) D++;
              for (G = 0, ce = U; ce; ce = qr(ce)) G++;
              for (; 0 < D - G; ) Se = qr(Se), D--;
              for (; 0 < G - D; ) U = qr(U), G--;
              for (; D--; ) {
                if (Se === U || U !== null && Se === U.alternate) break t;
                Se = qr(Se), U = qr(U);
              }
              Se = null;
            }
            else Se = null;
            _e !== null && Xl(le, se, _e, Se, !1), xe !== null && vt !== null && Xl(le, vt, xe, Se, !0);
          }
        }
        e: {
          if (se = Y ? zr(Y) : window, _e = se.nodeName && se.nodeName.toLowerCase(), _e === "select" || _e === "input" && se.type === "file") var Ce = $p;
          else if (Nl(se)) if (Tl) Ce = Mp;
          else {
            Ce = Cp;
            var Me = Sp;
          }
          else (_e = se.nodeName) && _e.toLowerCase() === "input" && (se.type === "checkbox" || se.type === "radio") && (Ce = Ep);
          if (Ce && (Ce = Ce(e, Y))) {
            jl(le, Ce, n, oe);
            break e;
          }
          Me && Me(e, se, Y), e === "focusout" && (Me = se._wrapperState) && Me.controlled && se.type === "number" && Ie(se, "number", se.value);
        }
        switch (Me = Y ? zr(Y) : window, e) {
          case "focusin":
            (Nl(Me) || Me.contentEditable === "true") && (Dr = Me, Es = Y, wa = null);
            break;
          case "focusout":
            wa = Es = Dr = null;
            break;
          case "mousedown":
            Ms = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ms = !1, Fl(le, n, oe);
            break;
          case "selectionchange":
            if (Np) break;
          case "keydown":
          case "keyup":
            Fl(le, n, oe);
        }
        var Le;
        if (xs) e: {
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
        else Or ? Ll(e, n) && (Ne = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ne = "onCompositionStart");
        Ne && (Cl && n.locale !== "ko" && (Or || Ne !== "onCompositionStart" ? Ne === "onCompositionEnd" && Or && (Le = _l()) : (Jn = oe, gs = "value" in Jn ? Jn.value : Jn.textContent, Or = !0)), Me = ui(Y, Ne), 0 < Me.length && (Ne = new $l(Ne, e, null, n, oe), le.push({ event: Ne, listeners: Me }), Le ? Ne.data = Le : (Le = Pl(n), Le !== null && (Ne.data = Le)))), (Le = bp ? kp(e, n) : _p(e, n)) && (Y = ui(Y, "onBeforeInput"), 0 < Y.length && (oe = new $l("onBeforeInput", "beforeinput", null, n, oe), le.push({ event: oe, listeners: Y }), oe.data = Le));
      }
      Yl(le, t);
    });
  }
  function Sa(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function ui(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var a = e, s = a.stateNode;
      a.tag === 5 && s !== null && (a = s, s = ln(e, n), s != null && r.unshift(Sa(e, s, a)), s = ln(e, t), s != null && r.push(Sa(e, s, a))), e = e.return;
    }
    return r;
  }
  function qr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Xl(e, t, n, r, a) {
    for (var s = t._reactName, p = []; n !== null && n !== r; ) {
      var S = n, j = S.alternate, Y = S.stateNode;
      if (j !== null && j === r) break;
      S.tag === 5 && Y !== null && (S = Y, a ? (j = ln(n, s), j != null && p.unshift(Sa(n, j, S))) : a || (j = ln(n, s), j != null && p.push(Sa(n, j, S)))), n = n.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var Ap = /\r\n?/g, Rp = /\u0000|\uFFFD/g;
  function Jl(e) {
    return (typeof e == "string" ? e : "" + e).replace(Ap, `
`).replace(Rp, "");
  }
  function pi(e, t, n) {
    if (t = Jl(t), Jl(e) !== t && n) throw Error(o(425));
  }
  function mi() {
  }
  var Is = null, As = null;
  function Rs(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Os = typeof setTimeout == "function" ? setTimeout : void 0, Op = typeof clearTimeout == "function" ? clearTimeout : void 0, ec = typeof Promise == "function" ? Promise : void 0, Dp = typeof queueMicrotask == "function" ? queueMicrotask : typeof ec < "u" ? function(e) {
    return ec.resolve(null).then(e).catch(Bp);
  } : Os;
  function Bp(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Ds(e, t) {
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
  function tc(e) {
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
  var Fr = Math.random().toString(36).slice(2), Nn = "__reactFiber$" + Fr, Ca = "__reactProps$" + Fr, On = "__reactContainer$" + Fr, Bs = "__reactEvents$" + Fr, qp = "__reactListeners$" + Fr, Fp = "__reactHandles$" + Fr;
  function br(e) {
    var t = e[Nn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[On] || n[Nn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = tc(e); e !== null; ) {
          if (n = e[Nn]) return n;
          e = tc(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Ea(e) {
    return e = e[Nn] || e[On], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function zr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function fi(e) {
    return e[Ca] || null;
  }
  var qs = [], Hr = -1;
  function nr(e) {
    return { current: e };
  }
  function rt(e) {
    0 > Hr || (e.current = qs[Hr], qs[Hr] = null, Hr--);
  }
  function Xe(e, t) {
    Hr++, qs[Hr] = e.current, e.current = t;
  }
  var rr = {}, It = nr(rr), Ht = nr(!1), kr = rr;
  function Ur(e, t) {
    var n = e.type.contextTypes;
    if (!n) return rr;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var a = {}, s;
    for (s in n) a[s] = t[s];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = a), a;
  }
  function Ut(e) {
    return e = e.childContextTypes, e != null;
  }
  function vi() {
    rt(Ht), rt(It);
  }
  function nc(e, t, n) {
    if (It.current !== rr) throw Error(o(168));
    Xe(It, t), Xe(Ht, n);
  }
  function rc(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var a in r) if (!(a in t)) throw Error(o(108, Q(e) || "Unknown", a));
    return Z({}, n, r);
  }
  function hi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || rr, kr = It.current, Xe(It, e), Xe(Ht, Ht.current), !0;
  }
  function ac(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(o(169));
    n ? (e = rc(e, t, kr), r.__reactInternalMemoizedMergedChildContext = e, rt(Ht), rt(It), Xe(It, e)) : rt(Ht), Xe(Ht, n);
  }
  var Dn = null, gi = !1, Fs = !1;
  function ic(e) {
    Dn === null ? Dn = [e] : Dn.push(e);
  }
  function zp(e) {
    gi = !0, ic(e);
  }
  function ar() {
    if (!Fs && Dn !== null) {
      Fs = !0;
      var e = 0, t = Ve;
      try {
        var n = Dn;
        for (Ve = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        Dn = null, gi = !1;
      } catch (a) {
        throw Dn !== null && (Dn = Dn.slice(e + 1)), Tr(Ir, ar), a;
      } finally {
        Ve = t, Fs = !1;
      }
    }
    return null;
  }
  var Wr = [], Vr = 0, yi = null, bi = 0, dn = [], un = 0, _r = null, Bn = 1, qn = "";
  function wr(e, t) {
    Wr[Vr++] = bi, Wr[Vr++] = yi, yi = e, bi = t;
  }
  function sc(e, t, n) {
    dn[un++] = Bn, dn[un++] = qn, dn[un++] = _r, _r = e;
    var r = Bn;
    e = qn;
    var a = 32 - yn(r) - 1;
    r &= ~(1 << a), n += 1;
    var s = 32 - yn(t) + a;
    if (30 < s) {
      var p = a - a % 5;
      s = (r & (1 << p) - 1).toString(32), r >>= p, a -= p, Bn = 1 << 32 - yn(t) + a | n << a | r, qn = s + e;
    } else Bn = 1 << s | n << a | r, qn = e;
  }
  function zs(e) {
    e.return !== null && (wr(e, 1), sc(e, 1, 0));
  }
  function Hs(e) {
    for (; e === yi; ) yi = Wr[--Vr], Wr[Vr] = null, bi = Wr[--Vr], Wr[Vr] = null;
    for (; e === _r; ) _r = dn[--un], dn[un] = null, qn = dn[--un], dn[un] = null, Bn = dn[--un], dn[un] = null;
  }
  var tn = null, nn = null, it = !1, kn = null;
  function oc(e, t) {
    var n = vn(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function lc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, tn = e, nn = tr(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, tn = e, nn = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = _r !== null ? { id: Bn, overflow: qn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = vn(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, tn = e, nn = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Us(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Ws(e) {
    if (it) {
      var t = nn;
      if (t) {
        var n = t;
        if (!lc(e, t)) {
          if (Us(e)) throw Error(o(418));
          t = tr(n.nextSibling);
          var r = tn;
          t && lc(e, t) ? oc(r, n) : (e.flags = e.flags & -4097 | 2, it = !1, tn = e);
        }
      } else {
        if (Us(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, it = !1, tn = e;
      }
    }
  }
  function cc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    tn = e;
  }
  function ki(e) {
    if (e !== tn) return !1;
    if (!it) return cc(e), it = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Rs(e.type, e.memoizedProps)), t && (t = nn)) {
      if (Us(e)) throw dc(), Error(o(418));
      for (; t; ) oc(e, t), t = tr(t.nextSibling);
    }
    if (cc(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                nn = tr(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        nn = null;
      }
    } else nn = tn ? tr(e.stateNode.nextSibling) : null;
    return !0;
  }
  function dc() {
    for (var e = nn; e; ) e = tr(e.nextSibling);
  }
  function Gr() {
    nn = tn = null, it = !1;
  }
  function Vs(e) {
    kn === null ? kn = [e] : kn.push(e);
  }
  var Hp = M.ReactCurrentBatchConfig;
  function Ma(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(o(147, e));
        var a = r, s = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === s ? t.ref : (t = function(p) {
          var S = a.refs;
          p === null ? delete S[s] : S[s] = p;
        }, t._stringRef = s, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!n._owner) throw Error(o(290, e));
    }
    return e;
  }
  function _i(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function uc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function pc(e) {
    function t(U, D) {
      if (e) {
        var G = U.deletions;
        G === null ? (U.deletions = [D], U.flags |= 16) : G.push(D);
      }
    }
    function n(U, D) {
      if (!e) return null;
      for (; D !== null; ) t(U, D), D = D.sibling;
      return null;
    }
    function r(U, D) {
      for (U = /* @__PURE__ */ new Map(); D !== null; ) D.key !== null ? U.set(D.key, D) : U.set(D.index, D), D = D.sibling;
      return U;
    }
    function a(U, D) {
      return U = pr(U, D), U.index = 0, U.sibling = null, U;
    }
    function s(U, D, G) {
      return U.index = G, e ? (G = U.alternate, G !== null ? (G = G.index, G < D ? (U.flags |= 2, D) : G) : (U.flags |= 2, D)) : (U.flags |= 1048576, D);
    }
    function p(U) {
      return e && U.alternate === null && (U.flags |= 2), U;
    }
    function S(U, D, G, ce) {
      return D === null || D.tag !== 6 ? (D = Do(G, U.mode, ce), D.return = U, D) : (D = a(D, G), D.return = U, D);
    }
    function j(U, D, G, ce) {
      var Ce = G.type;
      return Ce === C ? oe(U, D, G.props.children, ce, G.key) : D !== null && (D.elementType === Ce || typeof Ce == "object" && Ce !== null && Ce.$$typeof === H && uc(Ce) === D.type) ? (ce = a(D, G.props), ce.ref = Ma(U, D, G), ce.return = U, ce) : (ce = Wi(G.type, G.key, G.props, null, U.mode, ce), ce.ref = Ma(U, D, G), ce.return = U, ce);
    }
    function Y(U, D, G, ce) {
      return D === null || D.tag !== 4 || D.stateNode.containerInfo !== G.containerInfo || D.stateNode.implementation !== G.implementation ? (D = Bo(G, U.mode, ce), D.return = U, D) : (D = a(D, G.children || []), D.return = U, D);
    }
    function oe(U, D, G, ce, Ce) {
      return D === null || D.tag !== 7 ? (D = Pr(G, U.mode, ce, Ce), D.return = U, D) : (D = a(D, G), D.return = U, D);
    }
    function le(U, D, G) {
      if (typeof D == "string" && D !== "" || typeof D == "number") return D = Do("" + D, U.mode, G), D.return = U, D;
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case _:
            return G = Wi(D.type, D.key, D.props, null, U.mode, G), G.ref = Ma(U, null, D), G.return = U, G;
          case L:
            return D = Bo(D, U.mode, G), D.return = U, D;
          case H:
            var ce = D._init;
            return le(U, ce(D._payload), G);
        }
        if (Pe(D) || ae(D)) return D = Pr(D, U.mode, G, null), D.return = U, D;
        _i(U, D);
      }
      return null;
    }
    function se(U, D, G, ce) {
      var Ce = D !== null ? D.key : null;
      if (typeof G == "string" && G !== "" || typeof G == "number") return Ce !== null ? null : S(U, D, "" + G, ce);
      if (typeof G == "object" && G !== null) {
        switch (G.$$typeof) {
          case _:
            return G.key === Ce ? j(U, D, G, ce) : null;
          case L:
            return G.key === Ce ? Y(U, D, G, ce) : null;
          case H:
            return Ce = G._init, se(
              U,
              D,
              Ce(G._payload),
              ce
            );
        }
        if (Pe(G) || ae(G)) return Ce !== null ? null : oe(U, D, G, ce, null);
        _i(U, G);
      }
      return null;
    }
    function _e(U, D, G, ce, Ce) {
      if (typeof ce == "string" && ce !== "" || typeof ce == "number") return U = U.get(G) || null, S(D, U, "" + ce, Ce);
      if (typeof ce == "object" && ce !== null) {
        switch (ce.$$typeof) {
          case _:
            return U = U.get(ce.key === null ? G : ce.key) || null, j(D, U, ce, Ce);
          case L:
            return U = U.get(ce.key === null ? G : ce.key) || null, Y(D, U, ce, Ce);
          case H:
            var Me = ce._init;
            return _e(U, D, G, Me(ce._payload), Ce);
        }
        if (Pe(ce) || ae(ce)) return U = U.get(G) || null, oe(D, U, ce, Ce, null);
        _i(D, ce);
      }
      return null;
    }
    function xe(U, D, G, ce) {
      for (var Ce = null, Me = null, Le = D, Ne = D = 0, St = null; Le !== null && Ne < G.length; Ne++) {
        Le.index > Ne ? (St = Le, Le = null) : St = Le.sibling;
        var Fe = se(U, Le, G[Ne], ce);
        if (Fe === null) {
          Le === null && (Le = St);
          break;
        }
        e && Le && Fe.alternate === null && t(U, Le), D = s(Fe, D, Ne), Me === null ? Ce = Fe : Me.sibling = Fe, Me = Fe, Le = St;
      }
      if (Ne === G.length) return n(U, Le), it && wr(U, Ne), Ce;
      if (Le === null) {
        for (; Ne < G.length; Ne++) Le = le(U, G[Ne], ce), Le !== null && (D = s(Le, D, Ne), Me === null ? Ce = Le : Me.sibling = Le, Me = Le);
        return it && wr(U, Ne), Ce;
      }
      for (Le = r(U, Le); Ne < G.length; Ne++) St = _e(Le, U, Ne, G[Ne], ce), St !== null && (e && St.alternate !== null && Le.delete(St.key === null ? Ne : St.key), D = s(St, D, Ne), Me === null ? Ce = St : Me.sibling = St, Me = St);
      return e && Le.forEach(function(mr) {
        return t(U, mr);
      }), it && wr(U, Ne), Ce;
    }
    function Se(U, D, G, ce) {
      var Ce = ae(G);
      if (typeof Ce != "function") throw Error(o(150));
      if (G = Ce.call(G), G == null) throw Error(o(151));
      for (var Me = Ce = null, Le = D, Ne = D = 0, St = null, Fe = G.next(); Le !== null && !Fe.done; Ne++, Fe = G.next()) {
        Le.index > Ne ? (St = Le, Le = null) : St = Le.sibling;
        var mr = se(U, Le, Fe.value, ce);
        if (mr === null) {
          Le === null && (Le = St);
          break;
        }
        e && Le && mr.alternate === null && t(U, Le), D = s(mr, D, Ne), Me === null ? Ce = mr : Me.sibling = mr, Me = mr, Le = St;
      }
      if (Fe.done) return n(
        U,
        Le
      ), it && wr(U, Ne), Ce;
      if (Le === null) {
        for (; !Fe.done; Ne++, Fe = G.next()) Fe = le(U, Fe.value, ce), Fe !== null && (D = s(Fe, D, Ne), Me === null ? Ce = Fe : Me.sibling = Fe, Me = Fe);
        return it && wr(U, Ne), Ce;
      }
      for (Le = r(U, Le); !Fe.done; Ne++, Fe = G.next()) Fe = _e(Le, U, Ne, Fe.value, ce), Fe !== null && (e && Fe.alternate !== null && Le.delete(Fe.key === null ? Ne : Fe.key), D = s(Fe, D, Ne), Me === null ? Ce = Fe : Me.sibling = Fe, Me = Fe);
      return e && Le.forEach(function(wm) {
        return t(U, wm);
      }), it && wr(U, Ne), Ce;
    }
    function vt(U, D, G, ce) {
      if (typeof G == "object" && G !== null && G.type === C && G.key === null && (G = G.props.children), typeof G == "object" && G !== null) {
        switch (G.$$typeof) {
          case _:
            e: {
              for (var Ce = G.key, Me = D; Me !== null; ) {
                if (Me.key === Ce) {
                  if (Ce = G.type, Ce === C) {
                    if (Me.tag === 7) {
                      n(U, Me.sibling), D = a(Me, G.props.children), D.return = U, U = D;
                      break e;
                    }
                  } else if (Me.elementType === Ce || typeof Ce == "object" && Ce !== null && Ce.$$typeof === H && uc(Ce) === Me.type) {
                    n(U, Me.sibling), D = a(Me, G.props), D.ref = Ma(U, Me, G), D.return = U, U = D;
                    break e;
                  }
                  n(U, Me);
                  break;
                } else t(U, Me);
                Me = Me.sibling;
              }
              G.type === C ? (D = Pr(G.props.children, U.mode, ce, G.key), D.return = U, U = D) : (ce = Wi(G.type, G.key, G.props, null, U.mode, ce), ce.ref = Ma(U, D, G), ce.return = U, U = ce);
            }
            return p(U);
          case L:
            e: {
              for (Me = G.key; D !== null; ) {
                if (D.key === Me) if (D.tag === 4 && D.stateNode.containerInfo === G.containerInfo && D.stateNode.implementation === G.implementation) {
                  n(U, D.sibling), D = a(D, G.children || []), D.return = U, U = D;
                  break e;
                } else {
                  n(U, D);
                  break;
                }
                else t(U, D);
                D = D.sibling;
              }
              D = Bo(G, U.mode, ce), D.return = U, U = D;
            }
            return p(U);
          case H:
            return Me = G._init, vt(U, D, Me(G._payload), ce);
        }
        if (Pe(G)) return xe(U, D, G, ce);
        if (ae(G)) return Se(U, D, G, ce);
        _i(U, G);
      }
      return typeof G == "string" && G !== "" || typeof G == "number" ? (G = "" + G, D !== null && D.tag === 6 ? (n(U, D.sibling), D = a(D, G), D.return = U, U = D) : (n(U, D), D = Do(G, U.mode, ce), D.return = U, U = D), p(U)) : n(U, D);
    }
    return vt;
  }
  var Kr = pc(!0), mc = pc(!1), wi = nr(null), xi = null, Qr = null, Gs = null;
  function Ks() {
    Gs = Qr = xi = null;
  }
  function Qs(e) {
    var t = wi.current;
    rt(wi), e._currentValue = t;
  }
  function Ys(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Yr(e, t) {
    xi = e, Gs = Qr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Wt = !0), e.firstContext = null);
  }
  function pn(e) {
    var t = e._currentValue;
    if (Gs !== e) if (e = { context: e, memoizedValue: t, next: null }, Qr === null) {
      if (xi === null) throw Error(o(308));
      Qr = e, xi.dependencies = { lanes: 0, firstContext: e };
    } else Qr = Qr.next = e;
    return t;
  }
  var xr = null;
  function Zs(e) {
    xr === null ? xr = [e] : xr.push(e);
  }
  function fc(e, t, n, r) {
    var a = t.interleaved;
    return a === null ? (n.next = n, Zs(t)) : (n.next = a.next, a.next = n), t.interleaved = n, Fn(e, r);
  }
  function Fn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var ir = !1;
  function Xs(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function vc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function zn(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function sr(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (De & 2) !== 0) {
      var a = r.pending;
      return a === null ? t.next = t : (t.next = a.next, a.next = t), r.pending = t, Fn(e, n);
    }
    return a = r.interleaved, a === null ? (t.next = t, Zs(r)) : (t.next = a.next, a.next = t), r.interleaved = t, Fn(e, n);
  }
  function $i(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, ps(e, n);
    }
  }
  function hc(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var a = null, s = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var p = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          s === null ? a = s = p : s = s.next = p, n = n.next;
        } while (n !== null);
        s === null ? a = s = t : s = s.next = t;
      } else a = s = t;
      n = { baseState: r.baseState, firstBaseUpdate: a, lastBaseUpdate: s, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Si(e, t, n, r) {
    var a = e.updateQueue;
    ir = !1;
    var s = a.firstBaseUpdate, p = a.lastBaseUpdate, S = a.shared.pending;
    if (S !== null) {
      a.shared.pending = null;
      var j = S, Y = j.next;
      j.next = null, p === null ? s = Y : p.next = Y, p = j;
      var oe = e.alternate;
      oe !== null && (oe = oe.updateQueue, S = oe.lastBaseUpdate, S !== p && (S === null ? oe.firstBaseUpdate = Y : S.next = Y, oe.lastBaseUpdate = j));
    }
    if (s !== null) {
      var le = a.baseState;
      p = 0, oe = Y = j = null, S = s;
      do {
        var se = S.lane, _e = S.eventTime;
        if ((r & se) === se) {
          oe !== null && (oe = oe.next = {
            eventTime: _e,
            lane: 0,
            tag: S.tag,
            payload: S.payload,
            callback: S.callback,
            next: null
          });
          e: {
            var xe = e, Se = S;
            switch (se = t, _e = n, Se.tag) {
              case 1:
                if (xe = Se.payload, typeof xe == "function") {
                  le = xe.call(_e, le, se);
                  break e;
                }
                le = xe;
                break e;
              case 3:
                xe.flags = xe.flags & -65537 | 128;
              case 0:
                if (xe = Se.payload, se = typeof xe == "function" ? xe.call(_e, le, se) : xe, se == null) break e;
                le = Z({}, le, se);
                break e;
              case 2:
                ir = !0;
            }
          }
          S.callback !== null && S.lane !== 0 && (e.flags |= 64, se = a.effects, se === null ? a.effects = [S] : se.push(S));
        } else _e = { eventTime: _e, lane: se, tag: S.tag, payload: S.payload, callback: S.callback, next: null }, oe === null ? (Y = oe = _e, j = le) : oe = oe.next = _e, p |= se;
        if (S = S.next, S === null) {
          if (S = a.shared.pending, S === null) break;
          se = S, S = se.next, se.next = null, a.lastBaseUpdate = se, a.shared.pending = null;
        }
      } while (!0);
      if (oe === null && (j = le), a.baseState = j, a.firstBaseUpdate = Y, a.lastBaseUpdate = oe, t = a.shared.interleaved, t !== null) {
        a = t;
        do
          p |= a.lane, a = a.next;
        while (a !== t);
      } else s === null && (a.shared.lanes = 0);
      Cr |= p, e.lanes = p, e.memoizedState = le;
    }
  }
  function gc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], a = r.callback;
      if (a !== null) {
        if (r.callback = null, r = n, typeof a != "function") throw Error(o(191, a));
        a.call(r);
      }
    }
  }
  var La = {}, jn = nr(La), Pa = nr(La), Na = nr(La);
  function $r(e) {
    if (e === La) throw Error(o(174));
    return e;
  }
  function Js(e, t) {
    switch (Xe(Na, t), Xe(Pa, e), Xe(jn, La), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : at(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = at(t, e);
    }
    rt(jn), Xe(jn, t);
  }
  function Zr() {
    rt(jn), rt(Pa), rt(Na);
  }
  function yc(e) {
    $r(Na.current);
    var t = $r(jn.current), n = at(t, e.type);
    t !== n && (Xe(Pa, e), Xe(jn, n));
  }
  function eo(e) {
    Pa.current === e && (rt(jn), rt(Pa));
  }
  var ot = nr(0);
  function Ci(e) {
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
  var to = [];
  function no() {
    for (var e = 0; e < to.length; e++) to[e]._workInProgressVersionPrimary = null;
    to.length = 0;
  }
  var Ei = M.ReactCurrentDispatcher, ro = M.ReactCurrentBatchConfig, Sr = 0, lt = null, kt = null, xt = null, Mi = !1, ja = !1, Ta = 0, Up = 0;
  function At() {
    throw Error(o(321));
  }
  function ao(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!bn(e[n], t[n])) return !1;
    return !0;
  }
  function io(e, t, n, r, a, s) {
    if (Sr = s, lt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Ei.current = e === null || e.memoizedState === null ? Kp : Qp, e = n(r, a), ja) {
      s = 0;
      do {
        if (ja = !1, Ta = 0, 25 <= s) throw Error(o(301));
        s += 1, xt = kt = null, t.updateQueue = null, Ei.current = Yp, e = n(r, a);
      } while (ja);
    }
    if (Ei.current = Ni, t = kt !== null && kt.next !== null, Sr = 0, xt = kt = lt = null, Mi = !1, t) throw Error(o(300));
    return e;
  }
  function so() {
    var e = Ta !== 0;
    return Ta = 0, e;
  }
  function Tn() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return xt === null ? lt.memoizedState = xt = e : xt = xt.next = e, xt;
  }
  function mn() {
    if (kt === null) {
      var e = lt.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = kt.next;
    var t = xt === null ? lt.memoizedState : xt.next;
    if (t !== null) xt = t, kt = e;
    else {
      if (e === null) throw Error(o(310));
      kt = e, e = { memoizedState: kt.memoizedState, baseState: kt.baseState, baseQueue: kt.baseQueue, queue: kt.queue, next: null }, xt === null ? lt.memoizedState = xt = e : xt = xt.next = e;
    }
    return xt;
  }
  function Ia(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function oo(e) {
    var t = mn(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var r = kt, a = r.baseQueue, s = n.pending;
    if (s !== null) {
      if (a !== null) {
        var p = a.next;
        a.next = s.next, s.next = p;
      }
      r.baseQueue = a = s, n.pending = null;
    }
    if (a !== null) {
      s = a.next, r = r.baseState;
      var S = p = null, j = null, Y = s;
      do {
        var oe = Y.lane;
        if ((Sr & oe) === oe) j !== null && (j = j.next = { lane: 0, action: Y.action, hasEagerState: Y.hasEagerState, eagerState: Y.eagerState, next: null }), r = Y.hasEagerState ? Y.eagerState : e(r, Y.action);
        else {
          var le = {
            lane: oe,
            action: Y.action,
            hasEagerState: Y.hasEagerState,
            eagerState: Y.eagerState,
            next: null
          };
          j === null ? (S = j = le, p = r) : j = j.next = le, lt.lanes |= oe, Cr |= oe;
        }
        Y = Y.next;
      } while (Y !== null && Y !== s);
      j === null ? p = r : j.next = S, bn(r, t.memoizedState) || (Wt = !0), t.memoizedState = r, t.baseState = p, t.baseQueue = j, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      a = e;
      do
        s = a.lane, lt.lanes |= s, Cr |= s, a = a.next;
      while (a !== e);
    } else a === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function lo(e) {
    var t = mn(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, a = n.pending, s = t.memoizedState;
    if (a !== null) {
      n.pending = null;
      var p = a = a.next;
      do
        s = e(s, p.action), p = p.next;
      while (p !== a);
      bn(s, t.memoizedState) || (Wt = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), n.lastRenderedState = s;
    }
    return [s, r];
  }
  function bc() {
  }
  function kc(e, t) {
    var n = lt, r = mn(), a = t(), s = !bn(r.memoizedState, a);
    if (s && (r.memoizedState = a, Wt = !0), r = r.queue, co(xc.bind(null, n, r, e), [e]), r.getSnapshot !== t || s || xt !== null && xt.memoizedState.tag & 1) {
      if (n.flags |= 2048, Aa(9, wc.bind(null, n, r, a, t), void 0, null), $t === null) throw Error(o(349));
      (Sr & 30) !== 0 || _c(n, t, a);
    }
    return a;
  }
  function _c(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = lt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, lt.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function wc(e, t, n, r) {
    t.value = n, t.getSnapshot = r, $c(t) && Sc(e);
  }
  function xc(e, t, n) {
    return n(function() {
      $c(t) && Sc(e);
    });
  }
  function $c(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !bn(e, n);
    } catch {
      return !0;
    }
  }
  function Sc(e) {
    var t = Fn(e, 1);
    t !== null && $n(t, e, 1, -1);
  }
  function Cc(e) {
    var t = Tn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ia, lastRenderedState: e }, t.queue = e, e = e.dispatch = Gp.bind(null, lt, e), [t.memoizedState, e];
  }
  function Aa(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = lt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, lt.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Ec() {
    return mn().memoizedState;
  }
  function Li(e, t, n, r) {
    var a = Tn();
    lt.flags |= e, a.memoizedState = Aa(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function Pi(e, t, n, r) {
    var a = mn();
    r = r === void 0 ? null : r;
    var s = void 0;
    if (kt !== null) {
      var p = kt.memoizedState;
      if (s = p.destroy, r !== null && ao(r, p.deps)) {
        a.memoizedState = Aa(t, n, s, r);
        return;
      }
    }
    lt.flags |= e, a.memoizedState = Aa(1 | t, n, s, r);
  }
  function Mc(e, t) {
    return Li(8390656, 8, e, t);
  }
  function co(e, t) {
    return Pi(2048, 8, e, t);
  }
  function Lc(e, t) {
    return Pi(4, 2, e, t);
  }
  function Pc(e, t) {
    return Pi(4, 4, e, t);
  }
  function Nc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function jc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Pi(4, 4, Nc.bind(null, t, e), n);
  }
  function uo() {
  }
  function Tc(e, t) {
    var n = mn();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && ao(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Ic(e, t) {
    var n = mn();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && ao(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Ac(e, t, n) {
    return (Sr & 21) === 0 ? (e.baseState && (e.baseState = !1, Wt = !0), e.memoizedState = n) : (bn(n, t) || (n = ul(), lt.lanes |= n, Cr |= n, e.baseState = !0), t);
  }
  function Wp(e, t) {
    var n = Ve;
    Ve = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = ro.transition;
    ro.transition = {};
    try {
      e(!1), t();
    } finally {
      Ve = n, ro.transition = r;
    }
  }
  function Rc() {
    return mn().memoizedState;
  }
  function Vp(e, t, n) {
    var r = dr(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Oc(e)) Dc(t, n);
    else if (n = fc(e, t, n, r), n !== null) {
      var a = Bt();
      $n(n, e, r, a), Bc(n, t, r);
    }
  }
  function Gp(e, t, n) {
    var r = dr(e), a = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Oc(e)) Dc(t, a);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null)) try {
        var p = t.lastRenderedState, S = s(p, n);
        if (a.hasEagerState = !0, a.eagerState = S, bn(S, p)) {
          var j = t.interleaved;
          j === null ? (a.next = a, Zs(t)) : (a.next = j.next, j.next = a), t.interleaved = a;
          return;
        }
      } catch {
      } finally {
      }
      n = fc(e, t, a, r), n !== null && (a = Bt(), $n(n, e, r, a), Bc(n, t, r));
    }
  }
  function Oc(e) {
    var t = e.alternate;
    return e === lt || t !== null && t === lt;
  }
  function Dc(e, t) {
    ja = Mi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Bc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, ps(e, n);
    }
  }
  var Ni = { readContext: pn, useCallback: At, useContext: At, useEffect: At, useImperativeHandle: At, useInsertionEffect: At, useLayoutEffect: At, useMemo: At, useReducer: At, useRef: At, useState: At, useDebugValue: At, useDeferredValue: At, useTransition: At, useMutableSource: At, useSyncExternalStore: At, useId: At, unstable_isNewReconciler: !1 }, Kp = { readContext: pn, useCallback: function(e, t) {
    return Tn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: pn, useEffect: Mc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Li(
      4194308,
      4,
      Nc.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Li(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Li(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Tn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Tn();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Vp.bind(null, lt, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Tn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Cc, useDebugValue: uo, useDeferredValue: function(e) {
    return Tn().memoizedState = e;
  }, useTransition: function() {
    var e = Cc(!1), t = e[0];
    return e = Wp.bind(null, e[1]), Tn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = lt, a = Tn();
    if (it) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), $t === null) throw Error(o(349));
      (Sr & 30) !== 0 || _c(r, t, n);
    }
    a.memoizedState = n;
    var s = { value: n, getSnapshot: t };
    return a.queue = s, Mc(xc.bind(
      null,
      r,
      s,
      e
    ), [e]), r.flags |= 2048, Aa(9, wc.bind(null, r, s, n, t), void 0, null), n;
  }, useId: function() {
    var e = Tn(), t = $t.identifierPrefix;
    if (it) {
      var n = qn, r = Bn;
      n = (r & ~(1 << 32 - yn(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Ta++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Up++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Qp = {
    readContext: pn,
    useCallback: Tc,
    useContext: pn,
    useEffect: co,
    useImperativeHandle: jc,
    useInsertionEffect: Lc,
    useLayoutEffect: Pc,
    useMemo: Ic,
    useReducer: oo,
    useRef: Ec,
    useState: function() {
      return oo(Ia);
    },
    useDebugValue: uo,
    useDeferredValue: function(e) {
      var t = mn();
      return Ac(t, kt.memoizedState, e);
    },
    useTransition: function() {
      var e = oo(Ia)[0], t = mn().memoizedState;
      return [e, t];
    },
    useMutableSource: bc,
    useSyncExternalStore: kc,
    useId: Rc,
    unstable_isNewReconciler: !1
  }, Yp = { readContext: pn, useCallback: Tc, useContext: pn, useEffect: co, useImperativeHandle: jc, useInsertionEffect: Lc, useLayoutEffect: Pc, useMemo: Ic, useReducer: lo, useRef: Ec, useState: function() {
    return lo(Ia);
  }, useDebugValue: uo, useDeferredValue: function(e) {
    var t = mn();
    return kt === null ? t.memoizedState = e : Ac(t, kt.memoizedState, e);
  }, useTransition: function() {
    var e = lo(Ia)[0], t = mn().memoizedState;
    return [e, t];
  }, useMutableSource: bc, useSyncExternalStore: kc, useId: Rc, unstable_isNewReconciler: !1 };
  function _n(e, t) {
    if (e && e.defaultProps) {
      t = Z({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function po(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : Z({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var ji = { isMounted: function(e) {
    return (e = e._reactInternals) ? Ln(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = Bt(), a = dr(e), s = zn(r, a);
    s.payload = t, n != null && (s.callback = n), t = sr(e, s, a), t !== null && ($n(t, e, a, r), $i(t, e, a));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Bt(), a = dr(e), s = zn(r, a);
    s.tag = 1, s.payload = t, n != null && (s.callback = n), t = sr(e, s, a), t !== null && ($n(t, e, a, r), $i(t, e, a));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Bt(), r = dr(e), a = zn(n, r);
    a.tag = 2, t != null && (a.callback = t), t = sr(e, a, r), t !== null && ($n(t, e, r, n), $i(t, e, r));
  } };
  function qc(e, t, n, r, a, s, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, s, p) : t.prototype && t.prototype.isPureReactComponent ? !_a(n, r) || !_a(a, s) : !0;
  }
  function Fc(e, t, n) {
    var r = !1, a = rr, s = t.contextType;
    return typeof s == "object" && s !== null ? s = pn(s) : (a = Ut(t) ? kr : It.current, r = t.contextTypes, s = (r = r != null) ? Ur(e, a) : rr), t = new t(n, s), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ji, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = a, e.__reactInternalMemoizedMaskedChildContext = s), t;
  }
  function zc(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && ji.enqueueReplaceState(t, t.state, null);
  }
  function mo(e, t, n, r) {
    var a = e.stateNode;
    a.props = n, a.state = e.memoizedState, a.refs = {}, Xs(e);
    var s = t.contextType;
    typeof s == "object" && s !== null ? a.context = pn(s) : (s = Ut(t) ? kr : It.current, a.context = Ur(e, s)), a.state = e.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (po(e, t, s, n), a.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (t = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), t !== a.state && ji.enqueueReplaceState(a, a.state, null), Si(e, n, a, r), a.state = e.memoizedState), typeof a.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Xr(e, t) {
    try {
      var n = "", r = t;
      do
        n += ve(r), r = r.return;
      while (r);
      var a = n;
    } catch (s) {
      a = `
Error generating stack: ` + s.message + `
` + s.stack;
    }
    return { value: e, source: t, stack: a, digest: null };
  }
  function fo(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function vo(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Zp = typeof WeakMap == "function" ? WeakMap : Map;
  function Hc(e, t, n) {
    n = zn(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Bi || (Bi = !0, Po = r), vo(e, t);
    }, n;
  }
  function Uc(e, t, n) {
    n = zn(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var a = t.value;
      n.payload = function() {
        return r(a);
      }, n.callback = function() {
        vo(e, t);
      };
    }
    var s = e.stateNode;
    return s !== null && typeof s.componentDidCatch == "function" && (n.callback = function() {
      vo(e, t), typeof r != "function" && (lr === null ? lr = /* @__PURE__ */ new Set([this]) : lr.add(this));
      var p = t.stack;
      this.componentDidCatch(t.value, { componentStack: p !== null ? p : "" });
    }), n;
  }
  function Wc(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Zp();
      var a = /* @__PURE__ */ new Set();
      r.set(t, a);
    } else a = r.get(t), a === void 0 && (a = /* @__PURE__ */ new Set(), r.set(t, a));
    a.has(n) || (a.add(n), e = um.bind(null, e, t, n), t.then(e, e));
  }
  function Vc(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Gc(e, t, n, r, a) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = zn(-1, 1), t.tag = 2, sr(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = a, e);
  }
  var Xp = M.ReactCurrentOwner, Wt = !1;
  function Dt(e, t, n, r) {
    t.child = e === null ? mc(t, null, n, r) : Kr(t, e.child, n, r);
  }
  function Kc(e, t, n, r, a) {
    n = n.render;
    var s = t.ref;
    return Yr(t, a), r = io(e, t, n, r, s, a), n = so(), e !== null && !Wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, Hn(e, t, a)) : (it && n && zs(t), t.flags |= 1, Dt(e, t, r, a), t.child);
  }
  function Qc(e, t, n, r, a) {
    if (e === null) {
      var s = n.type;
      return typeof s == "function" && !Oo(s) && s.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = s, Yc(e, t, s, r, a)) : (e = Wi(n.type, null, r, t, t.mode, a), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, (e.lanes & a) === 0) {
      var p = s.memoizedProps;
      if (n = n.compare, n = n !== null ? n : _a, n(p, r) && e.ref === t.ref) return Hn(e, t, a);
    }
    return t.flags |= 1, e = pr(s, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Yc(e, t, n, r, a) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (_a(s, r) && e.ref === t.ref) if (Wt = !1, t.pendingProps = r = s, (e.lanes & a) !== 0) (e.flags & 131072) !== 0 && (Wt = !0);
      else return t.lanes = e.lanes, Hn(e, t, a);
    }
    return ho(e, t, n, r, a);
  }
  function Zc(e, t, n) {
    var r = t.pendingProps, a = r.children, s = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Xe(ea, rn), rn |= n;
    else {
      if ((n & 1073741824) === 0) return e = s !== null ? s.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Xe(ea, rn), rn |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = s !== null ? s.baseLanes : n, Xe(ea, rn), rn |= r;
    }
    else s !== null ? (r = s.baseLanes | n, t.memoizedState = null) : r = n, Xe(ea, rn), rn |= r;
    return Dt(e, t, a, n), t.child;
  }
  function Xc(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function ho(e, t, n, r, a) {
    var s = Ut(n) ? kr : It.current;
    return s = Ur(t, s), Yr(t, a), n = io(e, t, n, r, s, a), r = so(), e !== null && !Wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, Hn(e, t, a)) : (it && r && zs(t), t.flags |= 1, Dt(e, t, n, a), t.child);
  }
  function Jc(e, t, n, r, a) {
    if (Ut(n)) {
      var s = !0;
      hi(t);
    } else s = !1;
    if (Yr(t, a), t.stateNode === null) Ii(e, t), Fc(t, n, r), mo(t, n, r, a), r = !0;
    else if (e === null) {
      var p = t.stateNode, S = t.memoizedProps;
      p.props = S;
      var j = p.context, Y = n.contextType;
      typeof Y == "object" && Y !== null ? Y = pn(Y) : (Y = Ut(n) ? kr : It.current, Y = Ur(t, Y));
      var oe = n.getDerivedStateFromProps, le = typeof oe == "function" || typeof p.getSnapshotBeforeUpdate == "function";
      le || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (S !== r || j !== Y) && zc(t, p, r, Y), ir = !1;
      var se = t.memoizedState;
      p.state = se, Si(t, r, p, a), j = t.memoizedState, S !== r || se !== j || Ht.current || ir ? (typeof oe == "function" && (po(t, n, oe, r), j = t.memoizedState), (S = ir || qc(t, n, S, r, se, j, Y)) ? (le || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount()), typeof p.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = j), p.props = r, p.state = j, p.context = Y, r = S) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      p = t.stateNode, vc(e, t), S = t.memoizedProps, Y = t.type === t.elementType ? S : _n(t.type, S), p.props = Y, le = t.pendingProps, se = p.context, j = n.contextType, typeof j == "object" && j !== null ? j = pn(j) : (j = Ut(n) ? kr : It.current, j = Ur(t, j));
      var _e = n.getDerivedStateFromProps;
      (oe = typeof _e == "function" || typeof p.getSnapshotBeforeUpdate == "function") || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (S !== le || se !== j) && zc(t, p, r, j), ir = !1, se = t.memoizedState, p.state = se, Si(t, r, p, a);
      var xe = t.memoizedState;
      S !== le || se !== xe || Ht.current || ir ? (typeof _e == "function" && (po(t, n, _e, r), xe = t.memoizedState), (Y = ir || qc(t, n, Y, r, se, xe, j) || !1) ? (oe || typeof p.UNSAFE_componentWillUpdate != "function" && typeof p.componentWillUpdate != "function" || (typeof p.componentWillUpdate == "function" && p.componentWillUpdate(r, xe, j), typeof p.UNSAFE_componentWillUpdate == "function" && p.UNSAFE_componentWillUpdate(r, xe, j)), typeof p.componentDidUpdate == "function" && (t.flags |= 4), typeof p.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof p.componentDidUpdate != "function" || S === e.memoizedProps && se === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || S === e.memoizedProps && se === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = xe), p.props = r, p.state = xe, p.context = j, r = Y) : (typeof p.componentDidUpdate != "function" || S === e.memoizedProps && se === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || S === e.memoizedProps && se === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return go(e, t, n, r, s, a);
  }
  function go(e, t, n, r, a, s) {
    Xc(e, t);
    var p = (t.flags & 128) !== 0;
    if (!r && !p) return a && ac(t, n, !1), Hn(e, t, s);
    r = t.stateNode, Xp.current = t;
    var S = p && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && p ? (t.child = Kr(t, e.child, null, s), t.child = Kr(t, null, S, s)) : Dt(e, t, S, s), t.memoizedState = r.state, a && ac(t, n, !0), t.child;
  }
  function ed(e) {
    var t = e.stateNode;
    t.pendingContext ? nc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && nc(e, t.context, !1), Js(e, t.containerInfo);
  }
  function td(e, t, n, r, a) {
    return Gr(), Vs(a), t.flags |= 256, Dt(e, t, n, r), t.child;
  }
  var yo = { dehydrated: null, treeContext: null, retryLane: 0 };
  function bo(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function nd(e, t, n) {
    var r = t.pendingProps, a = ot.current, s = !1, p = (t.flags & 128) !== 0, S;
    if ((S = p) || (S = e !== null && e.memoizedState === null ? !1 : (a & 2) !== 0), S ? (s = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (a |= 1), Xe(ot, a & 1), e === null)
      return Ws(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (p = r.children, e = r.fallback, s ? (r = t.mode, s = t.child, p = { mode: "hidden", children: p }, (r & 1) === 0 && s !== null ? (s.childLanes = 0, s.pendingProps = p) : s = Vi(p, r, 0, null), e = Pr(e, r, n, null), s.return = t, e.return = t, s.sibling = e, t.child = s, t.child.memoizedState = bo(n), t.memoizedState = yo, e) : ko(t, p));
    if (a = e.memoizedState, a !== null && (S = a.dehydrated, S !== null)) return Jp(e, t, p, r, S, a, n);
    if (s) {
      s = r.fallback, p = t.mode, a = e.child, S = a.sibling;
      var j = { mode: "hidden", children: r.children };
      return (p & 1) === 0 && t.child !== a ? (r = t.child, r.childLanes = 0, r.pendingProps = j, t.deletions = null) : (r = pr(a, j), r.subtreeFlags = a.subtreeFlags & 14680064), S !== null ? s = pr(S, s) : (s = Pr(s, p, n, null), s.flags |= 2), s.return = t, r.return = t, r.sibling = s, t.child = r, r = s, s = t.child, p = e.child.memoizedState, p = p === null ? bo(n) : { baseLanes: p.baseLanes | n, cachePool: null, transitions: p.transitions }, s.memoizedState = p, s.childLanes = e.childLanes & ~n, t.memoizedState = yo, r;
    }
    return s = e.child, e = s.sibling, r = pr(s, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function ko(e, t) {
    return t = Vi({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Ti(e, t, n, r) {
    return r !== null && Vs(r), Kr(t, e.child, null, n), e = ko(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Jp(e, t, n, r, a, s, p) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = fo(Error(o(422))), Ti(e, t, p, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (s = r.fallback, a = t.mode, r = Vi({ mode: "visible", children: r.children }, a, 0, null), s = Pr(s, a, p, null), s.flags |= 2, r.return = t, s.return = t, r.sibling = s, t.child = r, (t.mode & 1) !== 0 && Kr(t, e.child, null, p), t.child.memoizedState = bo(p), t.memoizedState = yo, s);
    if ((t.mode & 1) === 0) return Ti(e, t, p, null);
    if (a.data === "$!") {
      if (r = a.nextSibling && a.nextSibling.dataset, r) var S = r.dgst;
      return r = S, s = Error(o(419)), r = fo(s, r, void 0), Ti(e, t, p, r);
    }
    if (S = (p & e.childLanes) !== 0, Wt || S) {
      if (r = $t, r !== null) {
        switch (p & -p) {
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
        a = (a & (r.suspendedLanes | p)) !== 0 ? 0 : a, a !== 0 && a !== s.retryLane && (s.retryLane = a, Fn(e, a), $n(r, e, a, -1));
      }
      return Ro(), r = fo(Error(o(421))), Ti(e, t, p, r);
    }
    return a.data === "$?" ? (t.flags |= 128, t.child = e.child, t = pm.bind(null, e), a._reactRetry = t, null) : (e = s.treeContext, nn = tr(a.nextSibling), tn = t, it = !0, kn = null, e !== null && (dn[un++] = Bn, dn[un++] = qn, dn[un++] = _r, Bn = e.id, qn = e.overflow, _r = t), t = ko(t, r.children), t.flags |= 4096, t);
  }
  function rd(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Ys(e.return, t, n);
  }
  function _o(e, t, n, r, a) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: a } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = r, s.tail = n, s.tailMode = a);
  }
  function ad(e, t, n) {
    var r = t.pendingProps, a = r.revealOrder, s = r.tail;
    if (Dt(e, t, r.children, n), r = ot.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && rd(e, n, t);
        else if (e.tag === 19) rd(e, n, t);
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
    if (Xe(ot, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (a) {
      case "forwards":
        for (n = t.child, a = null; n !== null; ) e = n.alternate, e !== null && Ci(e) === null && (a = n), n = n.sibling;
        n = a, n === null ? (a = t.child, t.child = null) : (a = n.sibling, n.sibling = null), _o(t, !1, a, n, s);
        break;
      case "backwards":
        for (n = null, a = t.child, t.child = null; a !== null; ) {
          if (e = a.alternate, e !== null && Ci(e) === null) {
            t.child = a;
            break;
          }
          e = a.sibling, a.sibling = n, n = a, a = e;
        }
        _o(t, !0, n, null, s);
        break;
      case "together":
        _o(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Ii(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Hn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Cr |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = pr(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = pr(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function em(e, t, n) {
    switch (t.tag) {
      case 3:
        ed(t), Gr();
        break;
      case 5:
        yc(t);
        break;
      case 1:
        Ut(t.type) && hi(t);
        break;
      case 4:
        Js(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, a = t.memoizedProps.value;
        Xe(wi, r._currentValue), r._currentValue = a;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (Xe(ot, ot.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? nd(e, t, n) : (Xe(ot, ot.current & 1), e = Hn(e, t, n), e !== null ? e.sibling : null);
        Xe(ot, ot.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return ad(e, t, n);
          t.flags |= 128;
        }
        if (a = t.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), Xe(ot, ot.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Zc(e, t, n);
    }
    return Hn(e, t, n);
  }
  var id, wo, sd, od;
  id = function(e, t) {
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
  }, wo = function() {
  }, sd = function(e, t, n, r) {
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
          a = tt(e, a), r = tt(e, r), s = [];
          break;
        default:
          typeof a.onClick != "function" && typeof r.onClick == "function" && (e.onclick = mi);
      }
      We(n, r);
      var p;
      n = null;
      for (Y in a) if (!r.hasOwnProperty(Y) && a.hasOwnProperty(Y) && a[Y] != null) if (Y === "style") {
        var S = a[Y];
        for (p in S) S.hasOwnProperty(p) && (n || (n = {}), n[p] = "");
      } else Y !== "dangerouslySetInnerHTML" && Y !== "children" && Y !== "suppressContentEditableWarning" && Y !== "suppressHydrationWarning" && Y !== "autoFocus" && (f.hasOwnProperty(Y) ? s || (s = []) : (s = s || []).push(Y, null));
      for (Y in r) {
        var j = r[Y];
        if (S = a != null ? a[Y] : void 0, r.hasOwnProperty(Y) && j !== S && (j != null || S != null)) if (Y === "style") if (S) {
          for (p in S) !S.hasOwnProperty(p) || j && j.hasOwnProperty(p) || (n || (n = {}), n[p] = "");
          for (p in j) j.hasOwnProperty(p) && S[p] !== j[p] && (n || (n = {}), n[p] = j[p]);
        } else n || (s || (s = []), s.push(
          Y,
          n
        )), n = j;
        else Y === "dangerouslySetInnerHTML" ? (j = j ? j.__html : void 0, S = S ? S.__html : void 0, j != null && S !== j && (s = s || []).push(Y, j)) : Y === "children" ? typeof j != "string" && typeof j != "number" || (s = s || []).push(Y, "" + j) : Y !== "suppressContentEditableWarning" && Y !== "suppressHydrationWarning" && (f.hasOwnProperty(Y) ? (j != null && Y === "onScroll" && nt("scroll", e), s || S === j || (s = [])) : (s = s || []).push(Y, j));
      }
      n && (s = s || []).push("style", n);
      var Y = s;
      (t.updateQueue = Y) && (t.flags |= 4);
    }
  }, od = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Ra(e, t) {
    if (!it) switch (e.tailMode) {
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
  function tm(e, t, n) {
    var r = t.pendingProps;
    switch (Hs(t), t.tag) {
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
        return Ut(t.type) && vi(), Rt(t), null;
      case 3:
        return r = t.stateNode, Zr(), rt(Ht), rt(It), no(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (ki(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, kn !== null && (To(kn), kn = null))), wo(e, t), Rt(t), null;
      case 5:
        eo(t);
        var a = $r(Na.current);
        if (n = t.type, e !== null && t.stateNode != null) sd(e, t, n, r, a), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(o(166));
            return Rt(t), null;
          }
          if (e = $r(jn.current), ki(t)) {
            r = t.stateNode, n = t.type;
            var s = t.memoizedProps;
            switch (r[Nn] = t, r[Ca] = s, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                nt("cancel", r), nt("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                nt("load", r);
                break;
              case "video":
              case "audio":
                for (a = 0; a < xa.length; a++) nt(xa[a], r);
                break;
              case "source":
                nt("error", r);
                break;
              case "img":
              case "image":
              case "link":
                nt(
                  "error",
                  r
                ), nt("load", r);
                break;
              case "details":
                nt("toggle", r);
                break;
              case "input":
                Re(r, s), nt("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!s.multiple }, nt("invalid", r);
                break;
              case "textarea":
                ft(r, s), nt("invalid", r);
            }
            We(n, s), a = null;
            for (var p in s) if (s.hasOwnProperty(p)) {
              var S = s[p];
              p === "children" ? typeof S == "string" ? r.textContent !== S && (s.suppressHydrationWarning !== !0 && pi(r.textContent, S, e), a = ["children", S]) : typeof S == "number" && r.textContent !== "" + S && (s.suppressHydrationWarning !== !0 && pi(
                r.textContent,
                S,
                e
              ), a = ["children", "" + S]) : f.hasOwnProperty(p) && S != null && p === "onScroll" && nt("scroll", r);
            }
            switch (n) {
              case "input":
                Ee(r), yt(r, s, !0);
                break;
              case "textarea":
                Ee(r), dt(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof s.onClick == "function" && (r.onclick = mi);
            }
            r = a, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            p = a.nodeType === 9 ? a : a.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Ue(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = p.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = p.createElement(n, { is: r.is }) : (e = p.createElement(n), n === "select" && (p = e, r.multiple ? p.multiple = !0 : r.size && (p.size = r.size))) : e = p.createElementNS(e, n), e[Nn] = t, e[Ca] = r, id(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (p = Xt(n, r), n) {
                case "dialog":
                  nt("cancel", e), nt("close", e), a = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  nt("load", e), a = r;
                  break;
                case "video":
                case "audio":
                  for (a = 0; a < xa.length; a++) nt(xa[a], e);
                  a = r;
                  break;
                case "source":
                  nt("error", e), a = r;
                  break;
                case "img":
                case "image":
                case "link":
                  nt(
                    "error",
                    e
                  ), nt("load", e), a = r;
                  break;
                case "details":
                  nt("toggle", e), a = r;
                  break;
                case "input":
                  Re(e, r), a = Te(e, r), nt("invalid", e);
                  break;
                case "option":
                  a = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, a = Z({}, r, { value: void 0 }), nt("invalid", e);
                  break;
                case "textarea":
                  ft(e, r), a = tt(e, r), nt("invalid", e);
                  break;
                default:
                  a = r;
              }
              We(n, a), S = a;
              for (s in S) if (S.hasOwnProperty(s)) {
                var j = S[s];
                s === "style" ? Vn(e, j) : s === "dangerouslySetInnerHTML" ? (j = j ? j.__html : void 0, j != null && Et(e, j)) : s === "children" ? typeof j == "string" ? (n !== "textarea" || j !== "") && Mt(e, j) : typeof j == "number" && Mt(e, "" + j) : s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && s !== "autoFocus" && (f.hasOwnProperty(s) ? j != null && s === "onScroll" && nt("scroll", e) : j != null && E(e, s, j, p));
              }
              switch (n) {
                case "input":
                  Ee(e), yt(e, r, !1);
                  break;
                case "textarea":
                  Ee(e), dt(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + R(r.value));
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
                  typeof a.onClick == "function" && (e.onclick = mi);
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
        if (e && t.stateNode != null) od(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(o(166));
          if (n = $r(Na.current), $r(jn.current), ki(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Nn] = t, (s = r.nodeValue !== n) && (e = tn, e !== null)) switch (e.tag) {
              case 3:
                pi(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && pi(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            s && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Nn] = t, t.stateNode = r;
        }
        return Rt(t), null;
      case 13:
        if (rt(ot), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (it && nn !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) dc(), Gr(), t.flags |= 98560, s = !1;
          else if (s = ki(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(o(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(o(317));
              s[Nn] = t;
            } else Gr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Rt(t), s = !1;
          } else kn !== null && (To(kn), kn = null), s = !0;
          if (!s) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ot.current & 1) !== 0 ? _t === 0 && (_t = 3) : Ro())), t.updateQueue !== null && (t.flags |= 4), Rt(t), null);
      case 4:
        return Zr(), wo(e, t), e === null && $a(t.stateNode.containerInfo), Rt(t), null;
      case 10:
        return Qs(t.type._context), Rt(t), null;
      case 17:
        return Ut(t.type) && vi(), Rt(t), null;
      case 19:
        if (rt(ot), s = t.memoizedState, s === null) return Rt(t), null;
        if (r = (t.flags & 128) !== 0, p = s.rendering, p === null) if (r) Ra(s, !1);
        else {
          if (_t !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (p = Ci(e), p !== null) {
              for (t.flags |= 128, Ra(s, !1), r = p.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) s = n, e = r, s.flags &= 14680066, p = s.alternate, p === null ? (s.childLanes = 0, s.lanes = e, s.child = null, s.subtreeFlags = 0, s.memoizedProps = null, s.memoizedState = null, s.updateQueue = null, s.dependencies = null, s.stateNode = null) : (s.childLanes = p.childLanes, s.lanes = p.lanes, s.child = p.child, s.subtreeFlags = 0, s.deletions = null, s.memoizedProps = p.memoizedProps, s.memoizedState = p.memoizedState, s.updateQueue = p.updateQueue, s.type = p.type, e = p.dependencies, s.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Xe(ot, ot.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          s.tail !== null && Ye() > ta && (t.flags |= 128, r = !0, Ra(s, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = Ci(p), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Ra(s, !0), s.tail === null && s.tailMode === "hidden" && !p.alternate && !it) return Rt(t), null;
          } else 2 * Ye() - s.renderingStartTime > ta && n !== 1073741824 && (t.flags |= 128, r = !0, Ra(s, !1), t.lanes = 4194304);
          s.isBackwards ? (p.sibling = t.child, t.child = p) : (n = s.last, n !== null ? n.sibling = p : t.child = p, s.last = p);
        }
        return s.tail !== null ? (t = s.tail, s.rendering = t, s.tail = t.sibling, s.renderingStartTime = Ye(), t.sibling = null, n = ot.current, Xe(ot, r ? n & 1 | 2 : n & 1), t) : (Rt(t), null);
      case 22:
      case 23:
        return Ao(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (rn & 1073741824) !== 0 && (Rt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Rt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function nm(e, t) {
    switch (Hs(t), t.tag) {
      case 1:
        return Ut(t.type) && vi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Zr(), rt(Ht), rt(It), no(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return eo(t), null;
      case 13:
        if (rt(ot), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          Gr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return rt(ot), null;
      case 4:
        return Zr(), null;
      case 10:
        return Qs(t.type._context), null;
      case 22:
      case 23:
        return Ao(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Ai = !1, Ot = !1, rm = typeof WeakSet == "function" ? WeakSet : Set, we = null;
  function Jr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      pt(e, t, r);
    }
    else n.current = null;
  }
  function xo(e, t, n) {
    try {
      n();
    } catch (r) {
      pt(e, t, r);
    }
  }
  var ld = !1;
  function am(e, t) {
    if (Is = ti, e = ql(), Cs(e)) {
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
          var p = 0, S = -1, j = -1, Y = 0, oe = 0, le = e, se = null;
          t: for (; ; ) {
            for (var _e; le !== n || a !== 0 && le.nodeType !== 3 || (S = p + a), le !== s || r !== 0 && le.nodeType !== 3 || (j = p + r), le.nodeType === 3 && (p += le.nodeValue.length), (_e = le.firstChild) !== null; )
              se = le, le = _e;
            for (; ; ) {
              if (le === e) break t;
              if (se === n && ++Y === a && (S = p), se === s && ++oe === r && (j = p), (_e = le.nextSibling) !== null) break;
              le = se, se = le.parentNode;
            }
            le = _e;
          }
          n = S === -1 || j === -1 ? null : { start: S, end: j };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (As = { focusedElem: e, selectionRange: n }, ti = !1, we = t; we !== null; ) if (t = we, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, we = e;
    else for (; we !== null; ) {
      t = we;
      try {
        var xe = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (xe !== null) {
              var Se = xe.memoizedProps, vt = xe.memoizedState, U = t.stateNode, D = U.getSnapshotBeforeUpdate(t.elementType === t.type ? Se : _n(t.type, Se), vt);
              U.__reactInternalSnapshotBeforeUpdate = D;
            }
            break;
          case 3:
            var G = t.stateNode.containerInfo;
            G.nodeType === 1 ? G.textContent = "" : G.nodeType === 9 && G.documentElement && G.removeChild(G.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(o(163));
        }
      } catch (ce) {
        pt(t, t.return, ce);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, we = e;
        break;
      }
      we = t.return;
    }
    return xe = ld, ld = !1, xe;
  }
  function Oa(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var a = r = r.next;
      do {
        if ((a.tag & e) === e) {
          var s = a.destroy;
          a.destroy = void 0, s !== void 0 && xo(t, n, s);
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
  function $o(e) {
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
  function cd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, cd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Nn], delete t[Ca], delete t[Bs], delete t[qp], delete t[Fp])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function dd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function ud(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || dd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function So(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = mi));
    else if (r !== 4 && (e = e.child, e !== null)) for (So(e, t, n), e = e.sibling; e !== null; ) So(e, t, n), e = e.sibling;
  }
  function Co(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (Co(e, t, n), e = e.sibling; e !== null; ) Co(e, t, n), e = e.sibling;
  }
  var Pt = null, wn = !1;
  function or(e, t, n) {
    for (n = n.child; n !== null; ) pd(e, t, n), n = n.sibling;
  }
  function pd(e, t, n) {
    if (Pn && typeof Pn.onCommitFiberUnmount == "function") try {
      Pn.onCommitFiberUnmount(Qa, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Ot || Jr(n, t);
      case 6:
        var r = Pt, a = wn;
        Pt = null, or(e, t, n), Pt = r, wn = a, Pt !== null && (wn ? (e = Pt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Pt.removeChild(n.stateNode));
        break;
      case 18:
        Pt !== null && (wn ? (e = Pt, n = n.stateNode, e.nodeType === 8 ? Ds(e.parentNode, n) : e.nodeType === 1 && Ds(e, n), va(e)) : Ds(Pt, n.stateNode));
        break;
      case 4:
        r = Pt, a = wn, Pt = n.stateNode.containerInfo, wn = !0, or(e, t, n), Pt = r, wn = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Ot && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          a = r = r.next;
          do {
            var s = a, p = s.destroy;
            s = s.tag, p !== void 0 && ((s & 2) !== 0 || (s & 4) !== 0) && xo(n, t, p), a = a.next;
          } while (a !== r);
        }
        or(e, t, n);
        break;
      case 1:
        if (!Ot && (Jr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (S) {
          pt(n, t, S);
        }
        or(e, t, n);
        break;
      case 21:
        or(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Ot = (r = Ot) || n.memoizedState !== null, or(e, t, n), Ot = r) : or(e, t, n);
        break;
      default:
        or(e, t, n);
    }
  }
  function md(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new rm()), t.forEach(function(r) {
        var a = mm.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(a, a));
      });
    }
  }
  function xn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var a = n[r];
      try {
        var s = e, p = t, S = p;
        e: for (; S !== null; ) {
          switch (S.tag) {
            case 5:
              Pt = S.stateNode, wn = !1;
              break e;
            case 3:
              Pt = S.stateNode.containerInfo, wn = !0;
              break e;
            case 4:
              Pt = S.stateNode.containerInfo, wn = !0;
              break e;
          }
          S = S.return;
        }
        if (Pt === null) throw Error(o(160));
        pd(s, p, a), Pt = null, wn = !1;
        var j = a.alternate;
        j !== null && (j.return = null), a.return = null;
      } catch (Y) {
        pt(a, t, Y);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) fd(t, e), t = t.sibling;
  }
  function fd(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (xn(t, e), In(e), r & 4) {
          try {
            Oa(3, e, e.return), Ri(3, e);
          } catch (Se) {
            pt(e, e.return, Se);
          }
          try {
            Oa(5, e, e.return);
          } catch (Se) {
            pt(e, e.return, Se);
          }
        }
        break;
      case 1:
        xn(t, e), In(e), r & 512 && n !== null && Jr(n, n.return);
        break;
      case 5:
        if (xn(t, e), In(e), r & 512 && n !== null && Jr(n, n.return), e.flags & 32) {
          var a = e.stateNode;
          try {
            Mt(a, "");
          } catch (Se) {
            pt(e, e.return, Se);
          }
        }
        if (r & 4 && (a = e.stateNode, a != null)) {
          var s = e.memoizedProps, p = n !== null ? n.memoizedProps : s, S = e.type, j = e.updateQueue;
          if (e.updateQueue = null, j !== null) try {
            S === "input" && s.type === "radio" && s.name != null && Oe(a, s), Xt(S, p);
            var Y = Xt(S, s);
            for (p = 0; p < j.length; p += 2) {
              var oe = j[p], le = j[p + 1];
              oe === "style" ? Vn(a, le) : oe === "dangerouslySetInnerHTML" ? Et(a, le) : oe === "children" ? Mt(a, le) : E(a, oe, le, Y);
            }
            switch (S) {
              case "input":
                mt(a, s);
                break;
              case "textarea":
                Be(a, s);
                break;
              case "select":
                var se = a._wrapperState.wasMultiple;
                a._wrapperState.wasMultiple = !!s.multiple;
                var _e = s.value;
                _e != null ? He(a, !!s.multiple, _e, !1) : se !== !!s.multiple && (s.defaultValue != null ? He(
                  a,
                  !!s.multiple,
                  s.defaultValue,
                  !0
                ) : He(a, !!s.multiple, s.multiple ? [] : "", !1));
            }
            a[Ca] = s;
          } catch (Se) {
            pt(e, e.return, Se);
          }
        }
        break;
      case 6:
        if (xn(t, e), In(e), r & 4) {
          if (e.stateNode === null) throw Error(o(162));
          a = e.stateNode, s = e.memoizedProps;
          try {
            a.nodeValue = s;
          } catch (Se) {
            pt(e, e.return, Se);
          }
        }
        break;
      case 3:
        if (xn(t, e), In(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          va(t.containerInfo);
        } catch (Se) {
          pt(e, e.return, Se);
        }
        break;
      case 4:
        xn(t, e), In(e);
        break;
      case 13:
        xn(t, e), In(e), a = e.child, a.flags & 8192 && (s = a.memoizedState !== null, a.stateNode.isHidden = s, !s || a.alternate !== null && a.alternate.memoizedState !== null || (Lo = Ye())), r & 4 && md(e);
        break;
      case 22:
        if (oe = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ot = (Y = Ot) || oe, xn(t, e), Ot = Y) : xn(t, e), In(e), r & 8192) {
          if (Y = e.memoizedState !== null, (e.stateNode.isHidden = Y) && !oe && (e.mode & 1) !== 0) for (we = e, oe = e.child; oe !== null; ) {
            for (le = we = oe; we !== null; ) {
              switch (se = we, _e = se.child, se.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Oa(4, se, se.return);
                  break;
                case 1:
                  Jr(se, se.return);
                  var xe = se.stateNode;
                  if (typeof xe.componentWillUnmount == "function") {
                    r = se, n = se.return;
                    try {
                      t = r, xe.props = t.memoizedProps, xe.state = t.memoizedState, xe.componentWillUnmount();
                    } catch (Se) {
                      pt(r, n, Se);
                    }
                  }
                  break;
                case 5:
                  Jr(se, se.return);
                  break;
                case 22:
                  if (se.memoizedState !== null) {
                    gd(le);
                    continue;
                  }
              }
              _e !== null ? (_e.return = se, we = _e) : gd(le);
            }
            oe = oe.sibling;
          }
          e: for (oe = null, le = e; ; ) {
            if (le.tag === 5) {
              if (oe === null) {
                oe = le;
                try {
                  a = le.stateNode, Y ? (s = a.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none") : (S = le.stateNode, j = le.memoizedProps.style, p = j != null && j.hasOwnProperty("display") ? j.display : null, S.style.display = Sn("display", p));
                } catch (Se) {
                  pt(e, e.return, Se);
                }
              }
            } else if (le.tag === 6) {
              if (oe === null) try {
                le.stateNode.nodeValue = Y ? "" : le.memoizedProps;
              } catch (Se) {
                pt(e, e.return, Se);
              }
            } else if ((le.tag !== 22 && le.tag !== 23 || le.memoizedState === null || le === e) && le.child !== null) {
              le.child.return = le, le = le.child;
              continue;
            }
            if (le === e) break e;
            for (; le.sibling === null; ) {
              if (le.return === null || le.return === e) break e;
              oe === le && (oe = null), le = le.return;
            }
            oe === le && (oe = null), le.sibling.return = le.return, le = le.sibling;
          }
        }
        break;
      case 19:
        xn(t, e), In(e), r & 4 && md(e);
        break;
      case 21:
        break;
      default:
        xn(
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
            if (dd(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(o(160));
        }
        switch (r.tag) {
          case 5:
            var a = r.stateNode;
            r.flags & 32 && (Mt(a, ""), r.flags &= -33);
            var s = ud(e);
            Co(e, s, a);
            break;
          case 3:
          case 4:
            var p = r.stateNode.containerInfo, S = ud(e);
            So(e, S, p);
            break;
          default:
            throw Error(o(161));
        }
      } catch (j) {
        pt(e, e.return, j);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function im(e, t, n) {
    we = e, vd(e);
  }
  function vd(e, t, n) {
    for (var r = (e.mode & 1) !== 0; we !== null; ) {
      var a = we, s = a.child;
      if (a.tag === 22 && r) {
        var p = a.memoizedState !== null || Ai;
        if (!p) {
          var S = a.alternate, j = S !== null && S.memoizedState !== null || Ot;
          S = Ai;
          var Y = Ot;
          if (Ai = p, (Ot = j) && !Y) for (we = a; we !== null; ) p = we, j = p.child, p.tag === 22 && p.memoizedState !== null ? yd(a) : j !== null ? (j.return = p, we = j) : yd(a);
          for (; s !== null; ) we = s, vd(s), s = s.sibling;
          we = a, Ai = S, Ot = Y;
        }
        hd(e);
      } else (a.subtreeFlags & 8772) !== 0 && s !== null ? (s.return = a, we = s) : hd(e);
    }
  }
  function hd(e) {
    for (; we !== null; ) {
      var t = we;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Ot || Ri(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Ot) if (n === null) r.componentDidMount();
              else {
                var a = t.elementType === t.type ? n.memoizedProps : _n(t.type, n.memoizedProps);
                r.componentDidUpdate(a, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var s = t.updateQueue;
              s !== null && gc(t, s, r);
              break;
            case 3:
              var p = t.updateQueue;
              if (p !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                gc(t, p, n);
              }
              break;
            case 5:
              var S = t.stateNode;
              if (n === null && t.flags & 4) {
                n = S;
                var j = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    j.autoFocus && n.focus();
                    break;
                  case "img":
                    j.src && (n.src = j.src);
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
                var Y = t.alternate;
                if (Y !== null) {
                  var oe = Y.memoizedState;
                  if (oe !== null) {
                    var le = oe.dehydrated;
                    le !== null && va(le);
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
          Ot || t.flags & 512 && $o(t);
        } catch (se) {
          pt(t, t.return, se);
        }
      }
      if (t === e) {
        we = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, we = n;
        break;
      }
      we = t.return;
    }
  }
  function gd(e) {
    for (; we !== null; ) {
      var t = we;
      if (t === e) {
        we = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, we = n;
        break;
      }
      we = t.return;
    }
  }
  function yd(e) {
    for (; we !== null; ) {
      var t = we;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Ri(4, t);
            } catch (j) {
              pt(t, n, j);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var a = t.return;
              try {
                r.componentDidMount();
              } catch (j) {
                pt(t, a, j);
              }
            }
            var s = t.return;
            try {
              $o(t);
            } catch (j) {
              pt(t, s, j);
            }
            break;
          case 5:
            var p = t.return;
            try {
              $o(t);
            } catch (j) {
              pt(t, p, j);
            }
        }
      } catch (j) {
        pt(t, t.return, j);
      }
      if (t === e) {
        we = null;
        break;
      }
      var S = t.sibling;
      if (S !== null) {
        S.return = t.return, we = S;
        break;
      }
      we = t.return;
    }
  }
  var sm = Math.ceil, Oi = M.ReactCurrentDispatcher, Eo = M.ReactCurrentOwner, fn = M.ReactCurrentBatchConfig, De = 0, $t = null, ht = null, Nt = 0, rn = 0, ea = nr(0), _t = 0, Da = null, Cr = 0, Di = 0, Mo = 0, Ba = null, Vt = null, Lo = 0, ta = 1 / 0, Un = null, Bi = !1, Po = null, lr = null, qi = !1, cr = null, Fi = 0, qa = 0, No = null, zi = -1, Hi = 0;
  function Bt() {
    return (De & 6) !== 0 ? Ye() : zi !== -1 ? zi : zi = Ye();
  }
  function dr(e) {
    return (e.mode & 1) === 0 ? 1 : (De & 2) !== 0 && Nt !== 0 ? Nt & -Nt : Hp.transition !== null ? (Hi === 0 && (Hi = ul()), Hi) : (e = Ve, e !== 0 || (e = window.event, e = e === void 0 ? 16 : kl(e.type)), e);
  }
  function $n(e, t, n, r) {
    if (50 < qa) throw qa = 0, No = null, Error(o(185));
    da(e, n, r), ((De & 2) === 0 || e !== $t) && (e === $t && ((De & 2) === 0 && (Di |= n), _t === 4 && ur(e, Nt)), Gt(e, r), n === 1 && De === 0 && (t.mode & 1) === 0 && (ta = Ye() + 500, gi && ar()));
  }
  function Gt(e, t) {
    var n = e.callbackNode;
    Hu(e, t);
    var r = Xa(e, e === $t ? Nt : 0);
    if (r === 0) n !== null && yr(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && yr(n), t === 1) e.tag === 0 ? zp(kd.bind(null, e)) : ic(kd.bind(null, e)), Dp(function() {
        (De & 6) === 0 && ar();
      }), n = null;
      else {
        switch (pl(r)) {
          case 1:
            n = Ir;
            break;
          case 4:
            n = cl;
            break;
          case 16:
            n = Ka;
            break;
          case 536870912:
            n = dl;
            break;
          default:
            n = Ka;
        }
        n = Md(n, bd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function bd(e, t) {
    if (zi = -1, Hi = 0, (De & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (na() && e.callbackNode !== n) return null;
    var r = Xa(e, e === $t ? Nt : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Ui(e, r);
    else {
      t = r;
      var a = De;
      De |= 2;
      var s = wd();
      ($t !== e || Nt !== t) && (Un = null, ta = Ye() + 500, Mr(e, t));
      do
        try {
          cm();
          break;
        } catch (S) {
          _d(e, S);
        }
      while (!0);
      Ks(), Oi.current = s, De = a, ht !== null ? t = 0 : ($t = null, Nt = 0, t = _t);
    }
    if (t !== 0) {
      if (t === 2 && (a = ds(e), a !== 0 && (r = a, t = jo(e, a))), t === 1) throw n = Da, Mr(e, 0), ur(e, r), Gt(e, Ye()), n;
      if (t === 6) ur(e, r);
      else {
        if (a = e.current.alternate, (r & 30) === 0 && !om(a) && (t = Ui(e, r), t === 2 && (s = ds(e), s !== 0 && (r = s, t = jo(e, s))), t === 1)) throw n = Da, Mr(e, 0), ur(e, r), Gt(e, Ye()), n;
        switch (e.finishedWork = a, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            Lr(e, Vt, Un);
            break;
          case 3:
            if (ur(e, r), (r & 130023424) === r && (t = Lo + 500 - Ye(), 10 < t)) {
              if (Xa(e, 0) !== 0) break;
              if (a = e.suspendedLanes, (a & r) !== r) {
                Bt(), e.pingedLanes |= e.suspendedLanes & a;
                break;
              }
              e.timeoutHandle = Os(Lr.bind(null, e, Vt, Un), t);
              break;
            }
            Lr(e, Vt, Un);
            break;
          case 4:
            if (ur(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, a = -1; 0 < r; ) {
              var p = 31 - yn(r);
              s = 1 << p, p = t[p], p > a && (a = p), r &= ~s;
            }
            if (r = a, r = Ye() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * sm(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Os(Lr.bind(null, e, Vt, Un), r);
              break;
            }
            Lr(e, Vt, Un);
            break;
          case 5:
            Lr(e, Vt, Un);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return Gt(e, Ye()), e.callbackNode === n ? bd.bind(null, e) : null;
  }
  function jo(e, t) {
    var n = Ba;
    return e.current.memoizedState.isDehydrated && (Mr(e, t).flags |= 256), e = Ui(e, t), e !== 2 && (t = Vt, Vt = n, t !== null && To(t)), e;
  }
  function To(e) {
    Vt === null ? Vt = e : Vt.push.apply(Vt, e);
  }
  function om(e) {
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
    for (t &= ~Mo, t &= ~Di, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - yn(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function kd(e) {
    if ((De & 6) !== 0) throw Error(o(327));
    na();
    var t = Xa(e, 0);
    if ((t & 1) === 0) return Gt(e, Ye()), null;
    var n = Ui(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = ds(e);
      r !== 0 && (t = r, n = jo(e, r));
    }
    if (n === 1) throw n = Da, Mr(e, 0), ur(e, t), Gt(e, Ye()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Lr(e, Vt, Un), Gt(e, Ye()), null;
  }
  function Io(e, t) {
    var n = De;
    De |= 1;
    try {
      return e(t);
    } finally {
      De = n, De === 0 && (ta = Ye() + 500, gi && ar());
    }
  }
  function Er(e) {
    cr !== null && cr.tag === 0 && (De & 6) === 0 && na();
    var t = De;
    De |= 1;
    var n = fn.transition, r = Ve;
    try {
      if (fn.transition = null, Ve = 1, e) return e();
    } finally {
      Ve = r, fn.transition = n, De = t, (De & 6) === 0 && ar();
    }
  }
  function Ao() {
    rn = ea.current, rt(ea);
  }
  function Mr(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Op(n)), ht !== null) for (n = ht.return; n !== null; ) {
      var r = n;
      switch (Hs(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && vi();
          break;
        case 3:
          Zr(), rt(Ht), rt(It), no();
          break;
        case 5:
          eo(r);
          break;
        case 4:
          Zr();
          break;
        case 13:
          rt(ot);
          break;
        case 19:
          rt(ot);
          break;
        case 10:
          Qs(r.type._context);
          break;
        case 22:
        case 23:
          Ao();
      }
      n = n.return;
    }
    if ($t = e, ht = e = pr(e.current, null), Nt = rn = t, _t = 0, Da = null, Mo = Di = Cr = 0, Vt = Ba = null, xr !== null) {
      for (t = 0; t < xr.length; t++) if (n = xr[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var a = r.next, s = n.pending;
        if (s !== null) {
          var p = s.next;
          s.next = a, r.next = p;
        }
        n.pending = r;
      }
      xr = null;
    }
    return e;
  }
  function _d(e, t) {
    do {
      var n = ht;
      try {
        if (Ks(), Ei.current = Ni, Mi) {
          for (var r = lt.memoizedState; r !== null; ) {
            var a = r.queue;
            a !== null && (a.pending = null), r = r.next;
          }
          Mi = !1;
        }
        if (Sr = 0, xt = kt = lt = null, ja = !1, Ta = 0, Eo.current = null, n === null || n.return === null) {
          _t = 1, Da = t, ht = null;
          break;
        }
        e: {
          var s = e, p = n.return, S = n, j = t;
          if (t = Nt, S.flags |= 32768, j !== null && typeof j == "object" && typeof j.then == "function") {
            var Y = j, oe = S, le = oe.tag;
            if ((oe.mode & 1) === 0 && (le === 0 || le === 11 || le === 15)) {
              var se = oe.alternate;
              se ? (oe.updateQueue = se.updateQueue, oe.memoizedState = se.memoizedState, oe.lanes = se.lanes) : (oe.updateQueue = null, oe.memoizedState = null);
            }
            var _e = Vc(p);
            if (_e !== null) {
              _e.flags &= -257, Gc(_e, p, S, s, t), _e.mode & 1 && Wc(s, Y, t), t = _e, j = Y;
              var xe = t.updateQueue;
              if (xe === null) {
                var Se = /* @__PURE__ */ new Set();
                Se.add(j), t.updateQueue = Se;
              } else xe.add(j);
              break e;
            } else {
              if ((t & 1) === 0) {
                Wc(s, Y, t), Ro();
                break e;
              }
              j = Error(o(426));
            }
          } else if (it && S.mode & 1) {
            var vt = Vc(p);
            if (vt !== null) {
              (vt.flags & 65536) === 0 && (vt.flags |= 256), Gc(vt, p, S, s, t), Vs(Xr(j, S));
              break e;
            }
          }
          s = j = Xr(j, S), _t !== 4 && (_t = 2), Ba === null ? Ba = [s] : Ba.push(s), s = p;
          do {
            switch (s.tag) {
              case 3:
                s.flags |= 65536, t &= -t, s.lanes |= t;
                var U = Hc(s, j, t);
                hc(s, U);
                break e;
              case 1:
                S = j;
                var D = s.type, G = s.stateNode;
                if ((s.flags & 128) === 0 && (typeof D.getDerivedStateFromError == "function" || G !== null && typeof G.componentDidCatch == "function" && (lr === null || !lr.has(G)))) {
                  s.flags |= 65536, t &= -t, s.lanes |= t;
                  var ce = Uc(s, S, t);
                  hc(s, ce);
                  break e;
                }
            }
            s = s.return;
          } while (s !== null);
        }
        $d(n);
      } catch (Ce) {
        t = Ce, ht === n && n !== null && (ht = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function wd() {
    var e = Oi.current;
    return Oi.current = Ni, e === null ? Ni : e;
  }
  function Ro() {
    (_t === 0 || _t === 3 || _t === 2) && (_t = 4), $t === null || (Cr & 268435455) === 0 && (Di & 268435455) === 0 || ur($t, Nt);
  }
  function Ui(e, t) {
    var n = De;
    De |= 2;
    var r = wd();
    ($t !== e || Nt !== t) && (Un = null, Mr(e, t));
    do
      try {
        lm();
        break;
      } catch (a) {
        _d(e, a);
      }
    while (!0);
    if (Ks(), De = n, Oi.current = r, ht !== null) throw Error(o(261));
    return $t = null, Nt = 0, _t;
  }
  function lm() {
    for (; ht !== null; ) xd(ht);
  }
  function cm() {
    for (; ht !== null && !oa(); ) xd(ht);
  }
  function xd(e) {
    var t = Ed(e.alternate, e, rn);
    e.memoizedProps = e.pendingProps, t === null ? $d(e) : ht = t, Eo.current = null;
  }
  function $d(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = tm(n, t, rn), n !== null) {
          ht = n;
          return;
        }
      } else {
        if (n = nm(n, t), n !== null) {
          n.flags &= 32767, ht = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          _t = 6, ht = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        ht = t;
        return;
      }
      ht = t = e;
    } while (t !== null);
    _t === 0 && (_t = 5);
  }
  function Lr(e, t, n) {
    var r = Ve, a = fn.transition;
    try {
      fn.transition = null, Ve = 1, dm(e, t, n, r);
    } finally {
      fn.transition = a, Ve = r;
    }
    return null;
  }
  function dm(e, t, n, r) {
    do
      na();
    while (cr !== null);
    if ((De & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var a = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var s = n.lanes | n.childLanes;
    if (Uu(e, s), e === $t && (ht = $t = null, Nt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || qi || (qi = !0, Md(Ka, function() {
      return na(), null;
    })), s = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || s) {
      s = fn.transition, fn.transition = null;
      var p = Ve;
      Ve = 1;
      var S = De;
      De |= 4, Eo.current = null, am(e, n), fd(n, e), Pp(As), ti = !!Is, As = Is = null, e.current = n, im(n), zt(), De = S, Ve = p, fn.transition = s;
    } else e.current = n;
    if (qi && (qi = !1, cr = e, Fi = a), s = e.pendingLanes, s === 0 && (lr = null), Du(n.stateNode), Gt(e, Ye()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) a = t[n], r(a.value, { componentStack: a.stack, digest: a.digest });
    if (Bi) throw Bi = !1, e = Po, Po = null, e;
    return (Fi & 1) !== 0 && e.tag !== 0 && na(), s = e.pendingLanes, (s & 1) !== 0 ? e === No ? qa++ : (qa = 0, No = e) : qa = 0, ar(), null;
  }
  function na() {
    if (cr !== null) {
      var e = pl(Fi), t = fn.transition, n = Ve;
      try {
        if (fn.transition = null, Ve = 16 > e ? 16 : e, cr === null) var r = !1;
        else {
          if (e = cr, cr = null, Fi = 0, (De & 6) !== 0) throw Error(o(331));
          var a = De;
          for (De |= 4, we = e.current; we !== null; ) {
            var s = we, p = s.child;
            if ((we.flags & 16) !== 0) {
              var S = s.deletions;
              if (S !== null) {
                for (var j = 0; j < S.length; j++) {
                  var Y = S[j];
                  for (we = Y; we !== null; ) {
                    var oe = we;
                    switch (oe.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Oa(8, oe, s);
                    }
                    var le = oe.child;
                    if (le !== null) le.return = oe, we = le;
                    else for (; we !== null; ) {
                      oe = we;
                      var se = oe.sibling, _e = oe.return;
                      if (cd(oe), oe === Y) {
                        we = null;
                        break;
                      }
                      if (se !== null) {
                        se.return = _e, we = se;
                        break;
                      }
                      we = _e;
                    }
                  }
                }
                var xe = s.alternate;
                if (xe !== null) {
                  var Se = xe.child;
                  if (Se !== null) {
                    xe.child = null;
                    do {
                      var vt = Se.sibling;
                      Se.sibling = null, Se = vt;
                    } while (Se !== null);
                  }
                }
                we = s;
              }
            }
            if ((s.subtreeFlags & 2064) !== 0 && p !== null) p.return = s, we = p;
            else e: for (; we !== null; ) {
              if (s = we, (s.flags & 2048) !== 0) switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  Oa(9, s, s.return);
              }
              var U = s.sibling;
              if (U !== null) {
                U.return = s.return, we = U;
                break e;
              }
              we = s.return;
            }
          }
          var D = e.current;
          for (we = D; we !== null; ) {
            p = we;
            var G = p.child;
            if ((p.subtreeFlags & 2064) !== 0 && G !== null) G.return = p, we = G;
            else e: for (p = D; we !== null; ) {
              if (S = we, (S.flags & 2048) !== 0) try {
                switch (S.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Ri(9, S);
                }
              } catch (Ce) {
                pt(S, S.return, Ce);
              }
              if (S === p) {
                we = null;
                break e;
              }
              var ce = S.sibling;
              if (ce !== null) {
                ce.return = S.return, we = ce;
                break e;
              }
              we = S.return;
            }
          }
          if (De = a, ar(), Pn && typeof Pn.onPostCommitFiberRoot == "function") try {
            Pn.onPostCommitFiberRoot(Qa, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        Ve = n, fn.transition = t;
      }
    }
    return !1;
  }
  function Sd(e, t, n) {
    t = Xr(n, t), t = Hc(e, t, 1), e = sr(e, t, 1), t = Bt(), e !== null && (da(e, 1, t), Gt(e, t));
  }
  function pt(e, t, n) {
    if (e.tag === 3) Sd(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Sd(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (lr === null || !lr.has(r))) {
          e = Xr(n, e), e = Uc(t, e, 1), t = sr(t, e, 1), e = Bt(), t !== null && (da(t, 1, e), Gt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function um(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Bt(), e.pingedLanes |= e.suspendedLanes & n, $t === e && (Nt & n) === n && (_t === 4 || _t === 3 && (Nt & 130023424) === Nt && 500 > Ye() - Lo ? Mr(e, 0) : Mo |= n), Gt(e, t);
  }
  function Cd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Za, Za <<= 1, (Za & 130023424) === 0 && (Za = 4194304)));
    var n = Bt();
    e = Fn(e, t), e !== null && (da(e, t, n), Gt(e, n));
  }
  function pm(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Cd(e, n);
  }
  function mm(e, t) {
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
        throw Error(o(314));
    }
    r !== null && r.delete(t), Cd(e, n);
  }
  var Ed;
  Ed = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Ht.current) Wt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Wt = !1, em(e, t, n);
      Wt = (e.flags & 131072) !== 0;
    }
    else Wt = !1, it && (t.flags & 1048576) !== 0 && sc(t, bi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Ii(e, t), e = t.pendingProps;
        var a = Ur(t, It.current);
        Yr(t, n), a = io(null, t, r, e, a, n);
        var s = so();
        return t.flags |= 1, typeof a == "object" && a !== null && typeof a.render == "function" && a.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ut(r) ? (s = !0, hi(t)) : s = !1, t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, Xs(t), a.updater = ji, t.stateNode = a, a._reactInternals = t, mo(t, r, e, n), t = go(null, t, r, !0, s, n)) : (t.tag = 0, it && s && zs(t), Dt(null, t, a, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Ii(e, t), e = t.pendingProps, a = r._init, r = a(r._payload), t.type = r, a = t.tag = vm(r), e = _n(r, e), a) {
            case 0:
              t = ho(null, t, r, e, n);
              break e;
            case 1:
              t = Jc(null, t, r, e, n);
              break e;
            case 11:
              t = Kc(null, t, r, e, n);
              break e;
            case 14:
              t = Qc(null, t, r, _n(r.type, e), n);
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
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : _n(r, a), ho(e, t, r, a, n);
      case 1:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : _n(r, a), Jc(e, t, r, a, n);
      case 3:
        e: {
          if (ed(t), e === null) throw Error(o(387));
          r = t.pendingProps, s = t.memoizedState, a = s.element, vc(e, t), Si(t, r, null, n);
          var p = t.memoizedState;
          if (r = p.element, s.isDehydrated) if (s = { element: r, isDehydrated: !1, cache: p.cache, pendingSuspenseBoundaries: p.pendingSuspenseBoundaries, transitions: p.transitions }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
            a = Xr(Error(o(423)), t), t = td(e, t, r, n, a);
            break e;
          } else if (r !== a) {
            a = Xr(Error(o(424)), t), t = td(e, t, r, n, a);
            break e;
          } else for (nn = tr(t.stateNode.containerInfo.firstChild), tn = t, it = !0, kn = null, n = mc(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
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
        return yc(t), e === null && Ws(t), r = t.type, a = t.pendingProps, s = e !== null ? e.memoizedProps : null, p = a.children, Rs(r, a) ? p = null : s !== null && Rs(r, s) && (t.flags |= 32), Xc(e, t), Dt(e, t, p, n), t.child;
      case 6:
        return e === null && Ws(t), null;
      case 13:
        return nd(e, t, n);
      case 4:
        return Js(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Kr(t, null, r, n) : Dt(e, t, r, n), t.child;
      case 11:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : _n(r, a), Kc(e, t, r, a, n);
      case 7:
        return Dt(e, t, t.pendingProps, n), t.child;
      case 8:
        return Dt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Dt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, a = t.pendingProps, s = t.memoizedProps, p = a.value, Xe(wi, r._currentValue), r._currentValue = p, s !== null) if (bn(s.value, p)) {
            if (s.children === a.children && !Ht.current) {
              t = Hn(e, t, n);
              break e;
            }
          } else for (s = t.child, s !== null && (s.return = t); s !== null; ) {
            var S = s.dependencies;
            if (S !== null) {
              p = s.child;
              for (var j = S.firstContext; j !== null; ) {
                if (j.context === r) {
                  if (s.tag === 1) {
                    j = zn(-1, n & -n), j.tag = 2;
                    var Y = s.updateQueue;
                    if (Y !== null) {
                      Y = Y.shared;
                      var oe = Y.pending;
                      oe === null ? j.next = j : (j.next = oe.next, oe.next = j), Y.pending = j;
                    }
                  }
                  s.lanes |= n, j = s.alternate, j !== null && (j.lanes |= n), Ys(
                    s.return,
                    n,
                    t
                  ), S.lanes |= n;
                  break;
                }
                j = j.next;
              }
            } else if (s.tag === 10) p = s.type === t.type ? null : s.child;
            else if (s.tag === 18) {
              if (p = s.return, p === null) throw Error(o(341));
              p.lanes |= n, S = p.alternate, S !== null && (S.lanes |= n), Ys(p, n, t), p = s.sibling;
            } else p = s.child;
            if (p !== null) p.return = s;
            else for (p = s; p !== null; ) {
              if (p === t) {
                p = null;
                break;
              }
              if (s = p.sibling, s !== null) {
                s.return = p.return, p = s;
                break;
              }
              p = p.return;
            }
            s = p;
          }
          Dt(e, t, a.children, n), t = t.child;
        }
        return t;
      case 9:
        return a = t.type, r = t.pendingProps.children, Yr(t, n), a = pn(a), r = r(a), t.flags |= 1, Dt(e, t, r, n), t.child;
      case 14:
        return r = t.type, a = _n(r, t.pendingProps), a = _n(r.type, a), Qc(e, t, r, a, n);
      case 15:
        return Yc(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : _n(r, a), Ii(e, t), t.tag = 1, Ut(r) ? (e = !0, hi(t)) : e = !1, Yr(t, n), Fc(t, r, a), mo(t, r, a, n), go(null, t, r, !0, e, n);
      case 19:
        return ad(e, t, n);
      case 22:
        return Zc(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function Md(e, t) {
    return Tr(e, t);
  }
  function fm(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function vn(e, t, n, r) {
    return new fm(e, t, n, r);
  }
  function Oo(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function vm(e) {
    if (typeof e == "function") return Oo(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === re) return 11;
      if (e === z) return 14;
    }
    return 2;
  }
  function pr(e, t) {
    var n = e.alternate;
    return n === null ? (n = vn(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Wi(e, t, n, r, a, s) {
    var p = 2;
    if (r = e, typeof e == "function") Oo(e) && (p = 1);
    else if (typeof e == "string") p = 5;
    else e: switch (e) {
      case C:
        return Pr(n.children, a, s, t);
      case B:
        p = 8, a |= 8;
        break;
      case V:
        return e = vn(12, n, t, a | 2), e.elementType = V, e.lanes = s, e;
      case b:
        return e = vn(13, n, t, a), e.elementType = b, e.lanes = s, e;
      case K:
        return e = vn(19, n, t, a), e.elementType = K, e.lanes = s, e;
      case ne:
        return Vi(n, a, s, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case P:
            p = 10;
            break e;
          case te:
            p = 9;
            break e;
          case re:
            p = 11;
            break e;
          case z:
            p = 14;
            break e;
          case H:
            p = 16, r = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = vn(p, n, t, a), t.elementType = e, t.type = r, t.lanes = s, t;
  }
  function Pr(e, t, n, r) {
    return e = vn(7, e, r, t), e.lanes = n, e;
  }
  function Vi(e, t, n, r) {
    return e = vn(22, e, r, t), e.elementType = ne, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Do(e, t, n) {
    return e = vn(6, e, null, t), e.lanes = n, e;
  }
  function Bo(e, t, n) {
    return t = vn(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function hm(e, t, n, r, a) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = us(0), this.expirationTimes = us(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = us(0), this.identifierPrefix = r, this.onRecoverableError = a, this.mutableSourceEagerHydrationData = null;
  }
  function qo(e, t, n, r, a, s, p, S, j) {
    return e = new hm(e, t, n, S, j), t === 1 ? (t = 1, s === !0 && (t |= 8)) : t = 0, s = vn(3, null, null, t), e.current = s, s.stateNode = e, s.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Xs(s), e;
  }
  function gm(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: L, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Ld(e) {
    if (!e) return rr;
    e = e._reactInternals;
    e: {
      if (Ln(e) !== e || e.tag !== 1) throw Error(o(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Ut(t.type)) {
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
      if (Ut(n)) return rc(e, n, t);
    }
    return t;
  }
  function Pd(e, t, n, r, a, s, p, S, j) {
    return e = qo(n, r, !0, e, a, s, p, S, j), e.context = Ld(null), n = e.current, r = Bt(), a = dr(n), s = zn(r, a), s.callback = t ?? null, sr(n, s, a), e.current.lanes = a, da(e, a, r), Gt(e, r), e;
  }
  function Gi(e, t, n, r) {
    var a = t.current, s = Bt(), p = dr(a);
    return n = Ld(n), t.context === null ? t.context = n : t.pendingContext = n, t = zn(s, p), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = sr(a, t, p), e !== null && ($n(e, a, p, s), $i(e, a, p)), p;
  }
  function Ki(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Nd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Fo(e, t) {
    Nd(e, t), (e = e.alternate) && Nd(e, t);
  }
  function ym() {
    return null;
  }
  var jd = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function zo(e) {
    this._internalRoot = e;
  }
  Qi.prototype.render = zo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    Gi(e, t, null, null);
  }, Qi.prototype.unmount = zo.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Er(function() {
        Gi(null, e, null, null);
      }), t[On] = null;
    }
  };
  function Qi(e) {
    this._internalRoot = e;
  }
  Qi.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = vl();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Xn.length && t !== 0 && t < Xn[n].priority; n++) ;
      Xn.splice(n, 0, e), n === 0 && yl(e);
    }
  };
  function Ho(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Yi(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Td() {
  }
  function bm(e, t, n, r, a) {
    if (a) {
      if (typeof r == "function") {
        var s = r;
        r = function() {
          var Y = Ki(p);
          s.call(Y);
        };
      }
      var p = Pd(t, r, e, 0, null, !1, !1, "", Td);
      return e._reactRootContainer = p, e[On] = p.current, $a(e.nodeType === 8 ? e.parentNode : e), Er(), p;
    }
    for (; a = e.lastChild; ) e.removeChild(a);
    if (typeof r == "function") {
      var S = r;
      r = function() {
        var Y = Ki(j);
        S.call(Y);
      };
    }
    var j = qo(e, 0, !1, null, null, !1, !1, "", Td);
    return e._reactRootContainer = j, e[On] = j.current, $a(e.nodeType === 8 ? e.parentNode : e), Er(function() {
      Gi(t, j, n, r);
    }), j;
  }
  function Zi(e, t, n, r, a) {
    var s = n._reactRootContainer;
    if (s) {
      var p = s;
      if (typeof a == "function") {
        var S = a;
        a = function() {
          var j = Ki(p);
          S.call(j);
        };
      }
      Gi(t, p, e, a);
    } else p = bm(n, t, e, a, r);
    return Ki(p);
  }
  ml = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = ca(t.pendingLanes);
          n !== 0 && (ps(t, n | 1), Gt(t, Ye()), (De & 6) === 0 && (ta = Ye() + 500, ar()));
        }
        break;
      case 13:
        Er(function() {
          var r = Fn(e, 1);
          if (r !== null) {
            var a = Bt();
            $n(r, e, 1, a);
          }
        }), Fo(e, 1);
    }
  }, ms = function(e) {
    if (e.tag === 13) {
      var t = Fn(e, 134217728);
      if (t !== null) {
        var n = Bt();
        $n(t, e, 134217728, n);
      }
      Fo(e, 134217728);
    }
  }, fl = function(e) {
    if (e.tag === 13) {
      var t = dr(e), n = Fn(e, t);
      if (n !== null) {
        var r = Bt();
        $n(n, e, t, r);
      }
      Fo(e, t);
    }
  }, vl = function() {
    return Ve;
  }, hl = function(e, t) {
    var n = Ve;
    try {
      return Ve = e, t();
    } finally {
      Ve = n;
    }
  }, de = function(e, t, n) {
    switch (t) {
      case "input":
        if (mt(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var a = fi(r);
              if (!a) throw Error(o(90));
              fe(r), mt(r, a);
            }
          }
        }
        break;
      case "textarea":
        Be(e, n);
        break;
      case "select":
        t = n.value, t != null && He(e, !!n.multiple, t, !1);
    }
  }, En = Io, hn = Er;
  var km = { usingClientEntryPoint: !1, Events: [Ea, zr, fi, ut, Jt, Io] }, Fa = { findFiberByHostInstance: br, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, _m = { bundleType: Fa.bundleType, version: Fa.version, rendererPackageName: Fa.rendererPackageName, rendererConfig: Fa.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: M.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = jr(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Fa.findFiberByHostInstance || ym, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Xi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Xi.isDisabled && Xi.supportsFiber) try {
      Qa = Xi.inject(_m), Pn = Xi;
    } catch {
    }
  }
  return Kt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = km, Kt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Ho(t)) throw Error(o(200));
    return gm(e, t, null, n);
  }, Kt.createRoot = function(e, t) {
    if (!Ho(e)) throw Error(o(299));
    var n = !1, r = "", a = jd;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (a = t.onRecoverableError)), t = qo(e, 1, !1, null, null, n, !1, r, a), e[On] = t.current, $a(e.nodeType === 8 ? e.parentNode : e), new zo(t);
  }, Kt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = jr(t), e = e === null ? null : e.stateNode, e;
  }, Kt.flushSync = function(e) {
    return Er(e);
  }, Kt.hydrate = function(e, t, n) {
    if (!Yi(t)) throw Error(o(200));
    return Zi(null, e, t, !0, n);
  }, Kt.hydrateRoot = function(e, t, n) {
    if (!Ho(e)) throw Error(o(405));
    var r = n != null && n.hydratedSources || null, a = !1, s = "", p = jd;
    if (n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onRecoverableError !== void 0 && (p = n.onRecoverableError)), t = Pd(t, null, e, 1, n ?? null, a, !1, s, p), e[On] = t.current, $a(e), r) for (e = 0; e < r.length; e++) n = r[e], a = n._getVersion, a = a(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, a] : t.mutableSourceEagerHydrationData.push(
      n,
      a
    );
    return new Qi(t);
  }, Kt.render = function(e, t, n) {
    if (!Yi(t)) throw Error(o(200));
    return Zi(null, e, t, !1, n);
  }, Kt.unmountComponentAtNode = function(e) {
    if (!Yi(e)) throw Error(o(40));
    return e._reactRootContainer ? (Er(function() {
      Zi(null, null, e, !1, function() {
        e._reactRootContainer = null, e[On] = null;
      });
    }), !0) : !1;
  }, Kt.unstable_batchedUpdates = Io, Kt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Yi(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return Zi(e, t, n, !1, r);
  }, Kt.version = "18.3.1-next-f1338f8080-20240426", Kt;
}
var Fd;
function Pm() {
  if (Fd) return Vo.exports;
  Fd = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (u) {
        console.error(u);
      }
  }
  return i(), Vo.exports = Lm(), Vo.exports;
}
var zd;
function Nm() {
  if (zd) return Ji;
  zd = 1;
  var i = Pm();
  return Ji.createRoot = i.createRoot, Ji.hydrateRoot = i.hydrateRoot, Ji;
}
var wu = Nm();
const ge = {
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
}, Ua = /* @__PURE__ */ new Map(), es = /* @__PURE__ */ new Map(), jm = 3e4;
function Tm(i = "") {
  if (!i) {
    Ua.clear();
    return;
  }
  for (const u of Ua.keys())
    u.startsWith(i) && Ua.delete(u);
}
async function ie(i, u = {}) {
  const o = String(u.method || "GET").toUpperCase(), m = o === "GET" && !u.noCache && i !== "/api/auth/me";
  if (m) {
    const g = Ua.get(i);
    if (g && g.expiresAt > Date.now())
      return g.data;
    if (es.has(i))
      return es.get(i);
  } else o !== "GET" && Tm();
  const f = {
    credentials: "same-origin",
    headers: {},
    ...u
  };
  delete f.noCache, delete f.cacheTtlMs, f.body && !(f.body instanceof FormData) && (f.headers["Content-Type"] = "application/json", typeof f.body != "string" && (f.body = JSON.stringify(f.body)));
  const l = async () => {
    const g = await fetch(i, f), I = g.headers.get("content-type") || "";
    let k = null;
    if (I.includes("application/json") ? k = await g.json() : g.ok || (k = { detail: await g.text() }), !g.ok) {
      const h = Im(k, g.status), x = new Error(h);
      throw x.status = g.status, x.data = k, x;
    }
    if (m) {
      const h = Number(u.cacheTtlMs) || jm;
      Ua.set(i, { data: k, expiresAt: Date.now() + h });
    }
    return k;
  };
  if (m) {
    const g = l().finally(() => es.delete(i));
    return es.set(i, g), g;
  }
  return l();
}
function Im(i, u) {
  return i ? typeof i.detail == "string" ? i.detail : Array.isArray(i.detail) ? i.detail.map((o) => {
    const m = Array.isArray(o.loc) ? o.loc.slice(1).join(".") : "";
    return m ? `${m}: ${o.msg}` : o.msg;
  }).join(" | ") : `Request failed (HTTP ${u})` : `Request failed (HTTP ${u})`;
}
async function Wn(i, u, o = null, m = null) {
  const f = new FormData();
  return f.append("file", i), f.append("visibility", u), o && f.append("access_scope_type", o), m && f.append("access_scope_id", String(m)), ie("/api/files/upload", { method: "POST", body: f });
}
async function fr() {
  const [i, u] = await Promise.allSettled([
    ie("/api/orders/settings/public", { cacheTtlMs: 6e4 }),
    ie("/api/auth/me", { noCache: !0 })
  ]);
  if (i.status === "fulfilled" && i.value && (ge.publicSettings = i.value), u.status === "fulfilled" && u.value) {
    const o = u.value;
    ge.user = o.user, ge.profiles = o.profiles || {}, ge.verifications = o.verifications || [], ge.unreadNotifications = o.unread_notifications || 0;
  } else
    ge.user = null, ge.profiles = {}, ge.verifications = [], ge.unreadNotifications = 0;
}
function wt(...i) {
  return !ge.user || !Array.isArray(ge.user.roles) ? !1 : i.some((u) => ge.user.roles.includes(u));
}
const Am = {
  identity_verified: "Identity verified",
  vehicle_documents_reviewed: "Vehicle documents reviewed",
  ownership_evidence_reviewed: "Ownership evidence reviewed",
  business_verified: "Business verified",
  address_reviewed: "Address reviewed",
  authorized_dealer: "Authorized dealer"
}, xu = "autosphere_favorites_v1", $u = "autosphere_bike_compare_v1", aa = 3;
function il() {
  try {
    const i = localStorage.getItem(xu), u = i ? JSON.parse(i) : [];
    return Array.isArray(u) ? u.map(Number) : [];
  } catch {
    return [];
  }
}
function Su(i) {
  const u = Number(i), o = new Set(il());
  let m = !1;
  o.has(u) ? o.delete(u) : (o.add(u), m = !0);
  try {
    localStorage.setItem(xu, JSON.stringify([...o]));
  } catch {
  }
  return m;
}
function Yt() {
  try {
    const i = localStorage.getItem($u), u = i ? JSON.parse(i) : [];
    return Array.isArray(u) ? [...new Set(u.map(Number).filter((o) => Number.isFinite(o) && o > 0))].slice(0, aa) : [];
  } catch {
    return [];
  }
}
function vr(i) {
  const u = [...new Set(i.map(Number).filter((o) => Number.isFinite(o) && o > 0))].slice(0, aa);
  try {
    localStorage.setItem($u, JSON.stringify(u));
  } catch {
  }
  return window.dispatchEvent(new CustomEvent("autosphere:compare-change", { detail: { ids: u } })), u;
}
function is(i) {
  const u = Number(i), o = Yt();
  return o.includes(u) ? { selected: !1, limitHit: !1, ids: vr(o.filter((l) => l !== u)) } : o.length >= aa ? { selected: !1, limitHit: !0, ids: o } : { selected: !0, limitHit: !1, ids: vr([...o, u]) };
}
function Rm() {
  return vr([]);
}
function c(i) {
  return i == null ? "" : String(i).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function Qo(i, u = "") {
  const o = String(i ?? ""), m = String(u || "").trim();
  if (!m) return c(o);
  const f = o.toLowerCase().indexOf(m.toLowerCase());
  if (f === -1) return c(o);
  const l = o.slice(0, f), g = o.slice(f, f + m.length), I = o.slice(f + m.length);
  return `${c(l)}<mark class="hs-mark">${c(g)}</mark>${c(I)}`;
}
function be(i) {
  return i == null || Number.isNaN(Number(i)) ? "—" : "₹" + Number(i).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}
function jt(i) {
  return i == null ? "—" : Number(i).toLocaleString("en-IN") + " km";
}
function Qt(i) {
  return i ? String(i).slice(0, 10) : "—";
}
function ze(i, u = "info", o = "•") {
  return `<span class="badge badge-${c(u)}"><span aria-hidden="true">${c(o)}</span> ${c(i)}</span>`;
}
function st(i) {
  const u = String(i || "").toLowerCase();
  return u === "confirmed_fit" ? ze(u.replaceAll("_", " "), "accent", "✓") : ["approved", "completed", "confirmed_simulated", "simulated_paid", "simulated_settled", "buy", "good", "valid", "accepted", "resolved"].includes(u) ? ze(u.replaceAll("_", " "), "success", "✓") : ["pending_review", "pending", "due_soon", "negotiate", "fair", "attention", "possible_match", "quoted", "countered", "in_progress", "assigned", "partner_accepted", "scheduled", "submitted", "reopened"].includes(u) ? ze(u.replaceAll("_", " "), "warn", "◐") : ["rejected", "avoid", "overdue", "expired", "expiring_soon", "critical", "cancelled", "partner_rejected", "blocked", "revoked", "attention_required", "revision_required"].includes(u) ? ze(u.replaceAll("_", " "), "danger", "!") : ze(u.replaceAll("_", " "), "info", "•");
}
function Cu(i = []) {
  return !i || i.length === 0 ? ze("No verified badges yet", "warn", "○") : i.map((u) => ze(Am[u] || u.replaceAll("_", " "), "accent", "✓")).join(" ");
}
function Nr() {
  return `
    <svg width="160" height="86" viewBox="0 0 120 72" fill="none" aria-hidden="true">
      <circle cx="28" cy="50" r="14" stroke="var(--muted)" stroke-width="3.2"/>
      <circle cx="92" cy="50" r="14" stroke="var(--muted)" stroke-width="3.2"/>
      <path d="M28 50L48 28H72L92 50M54 28L46 18H36M72 28L78 18H88" stroke="var(--accent)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
}
function sl(i, u = {}) {
  var y, N, F;
  const { highlightQuery: o = "", extraClass: m = "" } = u, f = i.vehicle, l = i.gallery && i.gallery.length ? `<img src="${c(i.gallery[0].url)}" alt="${c(f.year + " " + f.make + " " + f.model)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.closest('.other-photo').dataset.imgError='1';this.outerHTML='<div class=&quot;img-fallback&quot; style=&quot;display:flex;align-items:center;justify-content:center;width:100%;height:100%;color:var(--muted);font-size:12px;&quot;>Image unavailable</div>';" />` : Nr(), I = il().includes(Number(i.id)), k = Yt().includes(Number(i.id)), h = ((y = i.seller) == null ? void 0 : y.verified_badges) || [], x = h.length ? `${h.length} verified check${h.length > 1 ? "s" : ""}` : ((N = i.seller) == null ? void 0 : N.seller_type) === "dealer" ? "Dealer listing" : "Private owner", T = i.approved_inspection ? `<span class="badge-360 is-ppi" title="Approved PPI Report">✓ PPI ${c(i.approved_inspection.recommendation)}</span>` : "", v = i.is_demo ? '<span class="badge-360 is-demo">DEMO</span>' : "";
  return `
    <article class="other-card ${c(m)}" data-listing-id="${i.id}">
      <div class="other-photo">${l}</div>
      <div class="other-body essai-carte">
        <div class="essai-tete">
          <div class="essai-titre">
            <h3>
              <a class="card-link" href="/listings/${i.id}" data-link>
                ${Qo(`${f.make} ${f.model}`, o)}
              </a>
            </h3>
            <p class="essai-lieu">
              <span>${Qo(f.city || "India", o)}${f.variant ? ` · ${Qo(f.variant, o)}` : ""}</span>
              ${T}
              ${v}
            </p>
          </div>
          <div class="card-actions">
            <button
              type="button"
              class="card-act card-compare-btn"
              data-compare-id="${i.id}"
              aria-pressed="${k ? "true" : "false"}"
              title="${k ? "Remove from comparison" : "Add motorcycle to comparison"}"
            >
              ${k ? "✓ Compare" : "+ Compare"}
            </button>
            <button
              type="button"
              class="card-act card-signet"
              data-fav-id="${i.id}"
              aria-label="Save to favorites"
              aria-pressed="${I ? "true" : "false"}"
              title="${I ? "Saved" : "Save motorcycle"}"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3.2l2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6-4.4-4.3 6.1-.9z"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="other-infos">
          <dl>
            <div><dd>${c(f.year)}</dd><dt>Year</dt></div>
            <div><dd>${jt(f.odometer_km)}</dd><dt>Odometer</dt></div>
            <div><dd>${c(f.engine_spec || f.fuel_type)} · ${c(f.transmission)}</dd><dt>Engine</dt></div>
            <div><dd>${c(x)}</dd><dt>Verification</dt></div>
          </dl>

          <div class="essai-pied">
            <div>
              <p class="other-price">${be(i.asking_price)}</p>
              <span class="small-text muted">${i.negotiable ? "Negotiable" : "Fixed price"} · ${c(((F = i.seller) == null ? void 0 : F.display_name) || "Seller")}</span>
            </div>
            <a class="card-contact" href="/listings/${i.id}" data-link>Inspect →</a>
          </div>
        </div>
      </div>
    </article>`;
}
function ss(i = document) {
  const u = Yt();
  i.querySelectorAll("[data-compare-id]").forEach((o) => {
    const m = u.includes(Number(o.dataset.compareId));
    o.setAttribute("aria-pressed", m ? "true" : "false"), o.textContent = m ? "✓ Compare" : "+ Compare", o.title = m ? "Remove from comparison" : "Add motorcycle to comparison";
  });
}
function ol(i) {
  i && (ss(i), i.querySelectorAll("[data-compare-id]").forEach((u) => {
    u.addEventListener("click", (o) => {
      if (o.preventDefault(), o.stopPropagation(), is(u.dataset.compareId).limitHit) {
        X(`Compare up to ${aa} motorcycles at once. Remove one first.`, "error");
        return;
      }
      ss(document);
    });
  }));
}
function ll(i) {
  i && i.querySelectorAll("[data-fav-id]").forEach((u) => {
    u.addEventListener("click", (o) => {
      o.preventDefault(), o.stopPropagation();
      const m = Su(u.dataset.favId);
      u.setAttribute("aria-pressed", m ? "true" : "false"), u.title = m ? "Saved" : "Save motorcycle", X(m ? "Added to saved motorcycles." : "Removed from saved motorcycles.", "info");
    });
  });
}
function Om(i = "bike", u = "") {
  const o = [
    { id: "engine", label: "Engine", x: 65, y: 55, w: 72, h: 42 },
    { id: "filters_fluids", label: "Filters & Fluids", x: 148, y: 55, w: 86, h: 42 },
    { id: "transmission", label: "Chain & Gearbox", x: 245, y: 55, w: 94, h: 42 },
    { id: "brakes", label: "Brakes", x: 65, y: 112, w: 78, h: 42 },
    { id: "suspension", label: "Suspension", x: 155, y: 112, w: 86, h: 42 },
    { id: "electrical", label: "Electrical", x: 252, y: 112, w: 78, h: 42 },
    { id: "body", label: "Fairing & Body", x: 344, y: 82, w: 92, h: 46 }
  ], m = "Interactive Motorcycle System Explorer", f = o.map((l) => {
    const g = u === l.id;
    return `
        <g class="diagram-zone ${g ? "active" : ""}" data-zone="${l.id}" tabindex="0" role="button" aria-label="Filter ${l.label} parts">
          <rect x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" rx="5"
                fill="${g ? "var(--accent)" : "var(--surface)"}"
                stroke="${g ? "var(--accent)" : "var(--border-strong)"}" stroke-width="${g ? "2" : "1.2"}"/>
          <text x="${l.x + l.w / 2}" y="${l.y + l.h / 2 + 4}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${g ? "#ffffff" : "var(--ink)"}">${l.label}</text>
        </g>`;
  }).join("");
  return `
    <div class="diagram-box">
      <div class="flex-between" style="margin-bottom:10px;">
        <strong style="color:var(--heading-ink);">${c(m)}</strong>
        <button type="button" class="btn btn-ghost btn-sm" data-zone="">Clear zone filter</button>
      </div>
      <svg viewBox="0 0 460 180" width="100%" style="max-height:205px;display:block;background:var(--bg);border-radius:6px;border:1px solid var(--border);" role="img" aria-label="${c(m)}">
        <rect x="20" y="25" width="420" height="140" rx="16" fill="var(--surface-alt)" stroke="var(--border-strong)" stroke-dasharray="5 4"/>
        <text x="230" y="42" text-anchor="middle" font-size="10.5" letter-spacing="1.2" fill="var(--muted)">2-WHEELER SYSTEM ZONES (CLICK TO FILTER)</text>
        ${f}
      </svg>
    </div>`;
}
function Dm(i = {}) {
  const u = Object.entries(i);
  if (!u.length)
    return '<p class="small-text muted">No expense records logged yet to chart.</p>';
  const o = Math.max(...u.map(([, l]) => Number(l)), 1), m = u.map(([l, g], I) => {
    const k = I * 32 + 12, h = Math.max(10, Math.round(Number(g) / o * 210));
    return `
        <text x="4" y="${k + 14}" font-size="11" fill="var(--muted)" font-weight="500">${c(l.toUpperCase())}</text>
        <rect x="108" y="${k}" width="${h}" height="18" rx="3" fill="var(--accent)"/>
        <text x="${116 + h}" y="${k + 13}" font-size="11" fill="var(--ink)" font-weight="500">${c(be(g))}</text>`;
  }).join("");
  return `<svg viewBox="0 0 420 ${u.length * 32 + 18}" width="100%" role="img" aria-label="Ownership expense breakdown chart">${m}</svg>`;
}
function X(i, u = "info") {
  const o = document.getElementById("toast-region");
  if (!o) return;
  const m = document.createElement("div");
  m.className = `toast ${u}`, m.textContent = i, o.appendChild(m), setTimeout(() => {
    m.remove();
  }, 4200);
}
let Ha = null;
function ct(i, u, o = null) {
  const m = document.getElementById("modal-root"), f = document.getElementById("modal-title"), l = document.getElementById("modal-body");
  !m || !f || !l || (m.classList.contains("hidden") && document.activeElement instanceof HTMLElement && (Ha = document.activeElement), f.textContent = i, l.innerHTML = u, m.classList.remove("hidden"), o && o(l), requestAnimationFrame(() => {
    const g = l.querySelector("input:not([type='hidden']):not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), a[href]") || document.getElementById("modal-close-btn");
    g == null || g.focus({ preventScroll: !0 });
  }));
}
function et() {
  const i = document.getElementById("modal-root");
  i && i.classList.add("hidden"), Ha && Ha.isConnected && Ha.focus({ preventScroll: !0 }), Ha = null;
}
function qt(i, u, o = "") {
  return `
    <div class="state-box">
      <h3 class="h3">${c(i)}</h3>
      <p class="muted">${c(u)}</p>
      ${o}
    </div>`;
}
function cs(i) {
  return `
    <div class="alert alert-danger">
      <h2 class="h3">Permission Denied</h2>
      <p>Your account does not currently have access to this workspace (requires: <strong>${c(i)}</strong>).</p>
      <a href="/account" data-link class="btn btn-secondary btn-sm">Go to Account</a>
    </div>`;
}
function sn() {
  const i = `${window.location.pathname}${window.location.search}`;
  return i && i !== "/account" ? `/account?next=${encodeURIComponent(i)}` : "/account";
}
async function Ke(i, u) {
  const o = (i == null ? void 0 : i.tagName) === "FORM" ? i.querySelector('button[type="submit"], input[type="submit"]') : i;
  if (o != null && o.disabled) return;
  const m = o ? o.textContent : "";
  o && (o.disabled = !0, o.dataset.origLabel = m, o.textContent && (o.textContent = "Working…"));
  try {
    return await u();
  } finally {
    o && (o.disabled = !1, o.textContent = o.dataset.origLabel ?? m);
  }
}
function Bm(i) {
  const u = i.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  return u ? { h: parseFloat(u[1]), s: parseFloat(u[2]), l: parseFloat(u[3]) } : { h: 40, s: 80, l: 80 };
}
function qm(i, u) {
  const { h: o, s: m, l: f } = Bm(i), l = `${o}deg ${m}% ${f}%`, g = [100, 60, 50, 40, 30, 20, 10], I = ["", "-60", "-50", "-40", "-30", "-20", "-10"], k = {};
  for (let h = 0; h < g.length; h++)
    k[`--glow-color${I[h]}`] = `hsl(${l} / ${Math.min(g[h] * u, 100)}%)`;
  return k;
}
const Fm = ["80% 55%", "69% 34%", "8% 6%", "41% 38%", "86% 85%", "82% 18%", "51% 4%"], zm = ["--gradient-one", "--gradient-two", "--gradient-three", "--gradient-four", "--gradient-five", "--gradient-six", "--gradient-seven"], Hm = [0, 1, 2, 0, 1, 2, 1];
function Um(i) {
  const u = {};
  for (let o = 0; o < 7; o++) {
    const m = i[Math.min(Hm[o], i.length - 1)];
    u[zm[o]] = `radial-gradient(at ${Fm[o]}, ${m} 0px, transparent 50%)`;
  }
  return u["--gradient-base"] = `linear-gradient(${i[0]} 0 100%)`, u;
}
function Wm(i, u = {}) {
  if (!i || i.dataset.bgWired === "1") return;
  const {
    edgeSensitivity: o = 25,
    glowColor: m = "24 100 58",
    backgroundColor: f = "#181a1f",
    borderRadius: l = 10,
    glowRadius: g = 26,
    glowIntensity: I = 0.85,
    coneSpread: k = 25,
    colors: h = ["#ff5a00", "#ff8c42", "#38bdf8"],
    fillOpacity: x = 0.35
  } = u;
  i.dataset.bgWired = "1", i.classList.add("border-glow-card", "border-glow-surface");
  const T = {
    "--card-bg": f,
    "--edge-sensitivity": o,
    "--border-radius": `${l}px`,
    "--glow-padding": `${g}px`,
    "--cone-spread": k,
    "--fill-opacity": x,
    ...qm(m, I),
    ...Um(h)
  };
  for (const [v, y] of Object.entries(T))
    i.style.getPropertyValue(v) || i.style.setProperty(v, String(y));
  if (!i.querySelector(":scope > .edge-light")) {
    const v = document.createElement("span");
    v.className = "edge-light", v.setAttribute("aria-hidden", "true"), i.prepend(v);
  }
  i.addEventListener("pointermove", (v) => {
    const y = i.getBoundingClientRect();
    if (!y.width || !y.height) return;
    const N = v.clientX - y.left, F = v.clientY - y.top, q = y.width / 2, J = y.height / 2, w = N - q, E = F - J, M = w !== 0 ? q / Math.abs(w) : 1 / 0, _ = E !== 0 ? J / Math.abs(E) : 1 / 0, L = Math.min(Math.max(1 / Math.min(M, _), 0), 1);
    let C = 0;
    (w !== 0 || E !== 0) && (C = Math.atan2(E, w) * (180 / Math.PI) + 90, C < 0 && (C += 360)), i.style.setProperty("--edge-proximity", `${(L * 100).toFixed(3)}`), i.style.setProperty("--cursor-angle", `${C.toFixed(3)}deg`);
  });
}
function Eu(i, u, o, m) {
  const f = m === "horizontal" ? 0 : 30;
  return Array.from({ length: 6 }, (l, g) => {
    const I = (f + g * 60) * Math.PI / 180;
    return [i + o * Math.cos(I), u + o * Math.sin(I)];
  });
}
function Hd(i, u, o, m) {
  return Eu(i, u, o, m).map(([f, l]) => `${f},${l}`).join(" ");
}
function Mu(i, u) {
  const [o, m] = i[0] < u[0] || i[0] === u[0] && i[1] <= u[1] ? [i, u] : [u, i];
  return `${o[0].toFixed(6)},${o[1].toFixed(6)}|${m[0].toFixed(6)},${m[1].toFixed(6)}`;
}
function Vm(i, u, o) {
  const m = /* @__PURE__ */ new Set(), f = [];
  for (const [l, g] of i) {
    const I = Eu(l, g, u, o);
    for (let k = 0; k < 6; k++) {
      const h = I[k], x = I[(k + 1) % 6], T = Mu(h, x);
      m.has(T) || (m.add(T), f.push([h, x]));
    }
  }
  return f;
}
function Gm(i) {
  const u = String(i ?? "").trim();
  return u === "" || u === "none" || u === "0";
}
function Lu(i, u, o) {
  const m = Math.sqrt(3);
  if (u === "horizontal") {
    const g = 3 * i / 2 + m * o / 2, I = m * i + o;
    return {
      colStep: g,
      rowStep: I,
      tileW: g * 2,
      tileH: I
    };
  }
  const f = m * i + o, l = 3 * i / 2 + m * o / 2;
  return {
    colStep: f,
    rowStep: l,
    tileW: f,
    tileH: l * 2
  };
}
function Km(i, u, o) {
  const { colStep: m, rowStep: f, tileW: l, tileH: g } = Lu(i, u, o), I = u === "horizontal" ? [
    [m / 2, f / 2],
    [m * 3 / 2, f]
  ] : [
    [m / 2, f / 2],
    [m, f * 3 / 2]
  ], k = [];
  for (const [h, x] of I)
    k.push([h, x]), x - i < 0 && k.push([h, x + g]), x + i > g && k.push([h, x - g]), h - i < 0 && k.push([h + l, x]), h + i > l && k.push([h - l, x]), x - i < 0 && h - i < 0 && k.push([h + l, x + g]), x - i < 0 && h + i > l && k.push([h - l, x + g]), x + i > g && h - i < 0 && k.push([h + l, x - g]), x + i > g && h + i > l && k.push([h - l, x - g]);
  return { tileW: l, tileH: g, centers: k };
}
function Qm(i, u, o, m, f) {
  const { colStep: l, rowStep: g } = Lu(o, m, f);
  if (m === "horizontal") {
    const h = i * l + l / 2, x = u * g + g / 2 + (i % 2 !== 0 ? g / 2 : 0);
    return [h, x];
  }
  const I = i * l + l / 2 + (u % 2 !== 0 ? l / 2 : 0), k = u * g + g / 2;
  return [I, k];
}
function Pu({
  radius: i = 40,
  gap: u = 0,
  x: o = -1,
  y: m = -1,
  strokeDasharray: f = "0",
  direction: l = "horizontal",
  hexagons: g,
  className: I = "",
  ...k
}) {
  const x = `hex-pattern-${ue.useId().replace(/:/g, "")}`, { tileW: T, tileH: v, centers: y } = Km(i, l, u), N = Gm(f), F = N ? null : Vm(y, i, l);
  return /* @__PURE__ */ d.jsxs(
    "svg",
    {
      "aria-hidden": "true",
      className: `hexagon-pattern ${I}`.trim(),
      ...k,
      children: [
        /* @__PURE__ */ d.jsx("defs", { children: /* @__PURE__ */ d.jsx(
          "pattern",
          {
            id: x,
            width: T,
            height: v,
            patternUnits: "userSpaceOnUse",
            x: o,
            y: m,
            children: N ? y.map(([q, J], w) => /* @__PURE__ */ d.jsx(
              "polygon",
              {
                className: "hexagon-pattern-cell",
                fill: "none",
                points: Hd(q, J, i, l),
                strokeDasharray: f
              },
              `${w}-${q}-${J}`
            )) : F == null ? void 0 : F.map(([q, J]) => /* @__PURE__ */ d.jsx(
              "line",
              {
                className: "hexagon-pattern-cell",
                fill: "none",
                x1: q[0],
                x2: J[0],
                y1: q[1],
                y2: J[1],
                strokeDasharray: f
              },
              Mu(q, J)
            ))
          }
        ) }),
        /* @__PURE__ */ d.jsx("rect", { width: "100%", height: "100%", fill: `url(#${x})`, stroke: "none" }),
        g && g.length > 0 && /* @__PURE__ */ d.jsx("svg", { "aria-hidden": "true", className: "hexagon-pattern-highlights", x: o, y: m, children: g.map(([q, J]) => {
          const [w, E] = Qm(q, J, i, l, u);
          return /* @__PURE__ */ d.jsx(
            "polygon",
            {
              points: Hd(w, E, i - 1, l),
              strokeWidth: "0"
            },
            `${q}-${J}`
          );
        }) })
      ]
    }
  );
}
ue.memo(Pu);
const os = /* @__PURE__ */ new Map();
function ls(i, u) {
  if (!i) return null;
  let o = os.get(i);
  return o || (o = wu.createRoot(i), os.set(i, o)), o.render(u), o;
}
function Ym(i) {
  if (i)
    for (const [u, o] of os.entries())
      (!u.isConnected || i.contains(u)) && (o.unmount(), os.delete(u));
}
const Zm = ue.lazy(() => Promise.resolve().then(() => Lf)), Ud = [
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
function Yo(i) {
  return i === "/account" || i === "/garage" || i === "/inspections" || i === "/reverse-auction" || i === "/messages" || i.startsWith("/dashboard/");
}
async function Xm(i, u, o) {
  if (u === "/" || u === "") {
    const { renderHome: m } = await Promise.resolve().then(() => Hf);
    return m(i);
  }
  if (u === "/bikes") {
    const { renderMarketplace: m } = await Promise.resolve().then(() => fu);
    return m(i, "bike");
  }
  if (u === "/compare") {
    const { renderBikeCompare: m } = await Promise.resolve().then(() => fv);
    return m(i);
  }
  if (/^\/listings\/\d+$/.test(u)) {
    const { renderListingDetail: m } = await Promise.resolve().then(() => fu);
    return m(i, u.split("/")[2]);
  }
  if (u === "/vehicle-want") {
    const { renderVehicleWant: m } = await Promise.resolve().then(() => _v);
    return m(i);
  }
  if (u === "/inspections") {
    const { renderInspections: m } = await Promise.resolve().then(() => xv);
    return m(i);
  }
  if (u === "/garage") {
    const { renderGarage: m } = await Promise.resolve().then(() => gu);
    return m(i);
  }
  if (u.startsWith("/garage/shared/")) {
    const { renderSharedGarageSummary: m } = await Promise.resolve().then(() => gu);
    return m(i, u.replace("/garage/shared/", ""));
  }
  if (u === "/parts") {
    const { renderPartsFinder: m } = await Promise.resolve().then(() => Av);
    return m(i);
  }
  if (u === "/reverse-auction") {
    const { renderReverseAuction: m } = await Promise.resolve().then(() => Dv);
    return m(i);
  }
  if (u === "/messages") {
    const { renderMessages: m } = await Promise.resolve().then(() => qv);
    return m(i);
  }
  if (u === "/account") {
    const { renderAccount: m } = await Promise.resolve().then(() => Fv);
    return m(i, o);
  }
  if (u === "/dashboard/seller") {
    const { renderSellerDashboard: m } = await Promise.resolve().then(() => ns);
    return m(i);
  }
  if (u === "/dashboard/parts-seller") {
    const { renderPartsSellerDashboard: m } = await Promise.resolve().then(() => ns);
    return m(i);
  }
  if (u === "/dashboard/inspector") {
    const { renderInspectorDashboard: m } = await Promise.resolve().then(() => ns);
    return m(i);
  }
  if (u === "/dashboard/admin") {
    const { renderAdminDashboard: m } = await Promise.resolve().then(() => ns);
    return m(i);
  }
  return i.innerHTML = `
    <div class="state-box">
      <h1 class="h2">Page Not Found</h1>
      <p class="muted">The requested route <code></code> does not exist.</p>
      <a href="/" data-link class="btn btn-primary btn-sm">Return Home</a>
    </div>`, i.querySelector("code").textContent = u, Promise.resolve();
}
function Jm({ className: i = "brand-emblem" }) {
  return /* @__PURE__ */ d.jsxs("svg", { className: i, viewBox: "0 0 48 44", fill: "none", "aria-hidden": "true", children: [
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
function Wd() {
  return /* @__PURE__ */ d.jsxs("span", { className: "brand-lockup", children: [
    /* @__PURE__ */ d.jsx(Jm, {}),
    /* @__PURE__ */ d.jsxs("span", { className: "brand", children: [
      "AUTO",
      /* @__PURE__ */ d.jsx("span", { children: "MOTO" })
    ] })
  ] });
}
function ef() {
  const [i, u] = ue.useState(!1), [o, m] = ue.useState(""), [f, l] = ue.useState([]), [g, I] = ue.useState(!1), k = ue.useRef(null), h = ue.useRef(null);
  return ue.useEffect(() => {
    const x = (v) => {
      k.current && !k.current.contains(v.target) && u(!1);
    }, T = (v) => {
      var y;
      v.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes((y = document.activeElement) == null ? void 0 : y.tagName) ? (v.preventDefault(), u(!0), setTimeout(() => {
        var N;
        return (N = h.current) == null ? void 0 : N.focus();
      }, 20)) : v.key === "Escape" && u(!1);
    };
    return document.addEventListener("click", x), document.addEventListener("keydown", T), () => {
      document.removeEventListener("click", x), document.removeEventListener("keydown", T);
    };
  }, []), ue.useEffect(() => {
    if (!i) return;
    let x = !1;
    I(!0);
    const T = setTimeout(() => {
      const v = o.trim() ? `?category=bike&q=${encodeURIComponent(o.trim())}&page_size=6` : "?category=bike&page_size=6";
      ie(`/api/listings${v}`).then((y) => {
        x || l(y.items || []);
      }).catch(() => {
        x || l([]);
      }).finally(() => {
        x || I(!1);
      });
    }, o.trim() ? 160 : 0);
    return () => {
      x = !0, clearTimeout(T);
    };
  }, [i, o]), /* @__PURE__ */ d.jsxs("div", { className: `nav-rech${i ? " open" : ""}`, ref: k, role: "search", children: [
    /* @__PURE__ */ d.jsx(
      "button",
      {
        type: "button",
        className: "header-icon-btn",
        "aria-expanded": i,
        "aria-label": "Quick search motorcycles",
        title: "Search motorcycles (/)",
        onClick: () => {
          u((x) => !x), setTimeout(() => {
            var x;
            return (x = h.current) == null ? void 0 : x.focus();
          }, 20);
        },
        children: /* @__PURE__ */ d.jsxs("svg", { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: [
          /* @__PURE__ */ d.jsx("circle", { cx: "11", cy: "11", r: "7" }),
          /* @__PURE__ */ d.jsx("path", { d: "m20 20-3.5-3.5" })
        ] })
      }
    ),
    i && /* @__PURE__ */ d.jsxs("div", { className: "nr-panel", role: "region", "aria-label": "Quick search results", children: [
      /* @__PURE__ */ d.jsxs("label", { className: "nr-q", children: [
        /* @__PURE__ */ d.jsxs("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: [
          /* @__PURE__ */ d.jsx("circle", { cx: "11", cy: "11", r: "7" }),
          /* @__PURE__ */ d.jsx("path", { d: "m20 20-3.5-3.5" })
        ] }),
        /* @__PURE__ */ d.jsx(
          "input",
          {
            ref: h,
            type: "search",
            value: o,
            onChange: (x) => m(x.target.value),
            placeholder: "Search KTM, Triumph, Classic 350, R15, Pune…",
            autoComplete: "off"
          }
        ),
        /* @__PURE__ */ d.jsx("kbd", { className: "nr-kbd", children: "ESC" })
      ] }),
      /* @__PURE__ */ d.jsx("div", { className: "nr-results", children: g ? /* @__PURE__ */ d.jsx("div", { className: "small-text muted", style: { padding: "12px 8px" }, children: "Searching motorcycles…" }) : f.length === 0 ? /* @__PURE__ */ d.jsxs("div", { className: "small-text muted", style: { padding: "12px 8px" }, children: [
        "No approved motorcycles match “",
        o,
        "”. Try ",
        /* @__PURE__ */ d.jsx("a", { href: "/vehicle-want", "data-link": !0, onClick: () => u(!1), children: "Evaluate Bike" }),
        "."
      ] }) : f.map((x) => {
        var y, N;
        const T = x.vehicle, v = (N = (y = x.gallery) == null ? void 0 : y[0]) == null ? void 0 : N.url;
        return /* @__PURE__ */ d.jsxs(
          "a",
          {
            href: `/listings/${x.id}`,
            "data-link": !0,
            className: "nr-res",
            onClick: () => u(!1),
            children: [
              v ? /* @__PURE__ */ d.jsx("img", { src: v, alt: `${T.year} ${T.make} ${T.model}` }) : /* @__PURE__ */ d.jsx("span", { className: "garage-round", style: { width: 48, height: 32, borderRadius: 4, fontSize: 10 }, children: "BIKE" }),
              /* @__PURE__ */ d.jsxs("div", { className: "nr-res-txt", children: [
                /* @__PURE__ */ d.jsxs("strong", { children: [
                  T.year,
                  " ",
                  T.make,
                  " ",
                  T.model,
                  " ",
                  T.variant || ""
                ] }),
                /* @__PURE__ */ d.jsxs("small", { children: [
                  be(x.asking_price),
                  " · ",
                  T.city,
                  " · ",
                  T.engine_spec || T.fuel_type
                ] })
              ] })
            ]
          },
          x.id
        );
      }) }),
      /* @__PURE__ */ d.jsxs("div", { className: "nr-foot", children: [
        /* @__PURE__ */ d.jsxs("span", { children: [
          f.length,
          " motorcycle",
          f.length === 1 ? "" : "s"
        ] }),
        /* @__PURE__ */ d.jsxs("div", { className: "flex-row", children: [
          /* @__PURE__ */ d.jsx("a", { href: "/bikes", "data-link": !0, onClick: () => u(!1), children: "All Bikes" }),
          /* @__PURE__ */ d.jsx("a", { href: "/compare", "data-link": !0, onClick: () => u(!1), children: "Compare Bikes" }),
          /* @__PURE__ */ d.jsx("a", { href: "/parts", "data-link": !0, onClick: () => u(!1), children: "Parts Finder" })
        ] })
      ] })
    ] })
  ] });
}
function Vd(i, u, o) {
  return i === "/" ? o : i === "/bikes" ? u === "/bikes" || u.startsWith("/listings/") : u.startsWith(i);
}
function Nu() {
  const i = [];
  return wt("individual_seller", "dealer") && i.push(["/dashboard/seller", "Seller Workspace"]), wt("parts_seller") && i.push(["/dashboard/parts-seller", "Parts Seller Workspace"]), wt("inspector", "garage_partner", "admin") && i.push(["/dashboard/inspector", "Inspector / Partner"]), wt("admin") && i.push(["/dashboard/admin", "Admin Dashboard"]), i;
}
function tf() {
  const i = Nu();
  return i.length ? /* @__PURE__ */ d.jsx("div", { className: "role-bar", children: /* @__PURE__ */ d.jsxs("div", { className: "role-bar-inner", children: [
    /* @__PURE__ */ d.jsx("strong", { children: "Workspaces" }),
    i.map(([u, o]) => /* @__PURE__ */ d.jsx("a", { href: u, "data-link": !0, className: "btn btn-ghost btn-sm", children: o }, u))
  ] }) }) : null;
}
function nf() {
  const i = ue.useRef(null), u = ue.useRef(null), [o, m] = ue.useState(
    () => window.location.pathname + window.location.search
  ), [f, l] = ue.useState(0), [g, I] = ue.useState(!1), [k, h] = ue.useState(!1), [x, T] = ue.useState(() => Yt()), [, v] = ue.useState(0), y = o.split("?")[0], N = y === "/" || y === "", F = ge.publicSettings.platform_title || "AutoSphere Moto", q = ue.useCallback(() => {
    v((_) => _ + 1);
  }, []);
  ue.useEffect(() => {
    document.documentElement.dataset.theme = "obsidian", document.body.classList.add("theme-obsidian"), document.body.classList.remove("theme-workspace", "theme-showroom");
  }, []), ue.useEffect(() => {
    const _ = (L) => {
      var C;
      T(((C = L.detail) == null ? void 0 : C.ids) || Yt());
    };
    return window.addEventListener("autosphere:compare-change", _), window.addEventListener("storage", _), () => {
      window.removeEventListener("autosphere:compare-change", _), window.removeEventListener("storage", _);
    };
  }, []);
  const J = ue.useCallback((_) => {
    window.history.pushState({}, "", _), m(window.location.pathname + window.location.search), l((L) => L + 1), I(!1), window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  ue.useEffect(() => {
    window.appNavigate = J;
    const _ = () => {
      m(window.location.pathname + window.location.search), l((B) => B + 1);
    }, L = (B) => {
      if (B.defaultPrevented || B.button !== 0 || B.metaKey || B.ctrlKey || B.shiftKey || B.altKey) return;
      const V = B.target.closest("a[data-link]");
      !V || V.target === "_blank" || (B.preventDefault(), J(V.getAttribute("href")));
    }, C = (B) => {
      B.key === "Escape" && (et(), I(!1));
    };
    return window.addEventListener("popstate", _), document.addEventListener("click", L), document.addEventListener("keydown", C), fr().then(() => h(!0)), () => {
      window.removeEventListener("popstate", _), document.removeEventListener("click", L), document.removeEventListener("keydown", C), delete window.appNavigate;
    };
  }, [J]), ue.useEffect(() => {
    const _ = u.current;
    if (!_) return;
    const L = () => {
      const B = Math.ceil(_.getBoundingClientRect().height);
      B > 0 && document.documentElement.style.setProperty("--header-height", `${B}px`);
    };
    if (L(), typeof ResizeObserver > "u") return;
    const C = new ResizeObserver(L);
    return C.observe(_), () => C.disconnect();
  }, [k, o]), ue.useEffect(() => {
    const _ = i.current;
    if (!_) return;
    const L = [
      ".card:not([data-bg-wired='1'])",
      ".other-card:not([data-bg-wired='1'])",
      ".spec-card:not([data-bg-wired='1'])",
      ".kpi-card:not([data-bg-wired='1'])",
      ".diagram-box:not([data-bg-wired='1'])",
      ".top-surface:not([data-bg-wired='1'])",
      ".brand-loop-strip:not([data-bg-wired='1'])"
    ].join(", ");
    let C = 0;
    const B = () => {
      C = 0;
      const te = _.querySelectorAll(L);
      te.length && te.forEach((re) => {
        if (re.closest("#hero-bike-stage") || re.classList.contains("magic-bento__card")) return;
        const b = re.classList.contains("kpi-card") || re.classList.contains("other-card");
        Wm(re, {
          borderRadius: re.classList.contains("top-surface") || re.classList.contains("brand-loop-strip") ? 12 : 10,
          glowRadius: b ? 22 : 28,
          glowIntensity: 0.85,
          edgeSensitivity: 24
        });
      });
    }, V = (te) => {
      C || te && !te.some((re) => Array.from(re.addedNodes).some((b) => {
        var K;
        return b.nodeType === 1 && !((K = b.classList) != null && K.contains("edge-light"));
      })) || (C = requestAnimationFrame(B));
    };
    B();
    const P = new MutationObserver(V);
    return P.observe(_, { childList: !0, subtree: !0 }), () => {
      C && cancelAnimationFrame(C), P.disconnect();
    };
  }, [k]);
  const w = ue.useRef(null);
  ue.useEffect(() => {
    if (!i.current || !k && Yo(y)) return;
    const _ = `${o}|${f}|${Yo(y) ? k : "pub"}`;
    if (w.current === _) return;
    w.current = _;
    const L = i.current;
    Ym(L), L.innerHTML = '<div class="state-box" style="margin:32px auto;max-width:520px;"><div class="spinner" aria-hidden="true"></div><p>Loading platform workspace...</p></div>';
    let C = !0;
    return Promise.resolve().then(() => Xm(L, y, q)).catch((B) => {
      if (!C) return;
      const V = document.createElement("div");
      V.className = "alert alert-danger", V.textContent = B.message || "Unable to load this page.", L.replaceChildren(V);
    }), () => {
      C = !1;
    };
  }, [o, y, f, k, q]);
  const E = ge.user ? ge.user.full_name.split(" ")[0] : "Sign in", M = wt("individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin");
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    /* @__PURE__ */ d.jsx("div", { className: "site-hexagon-bg", "aria-hidden": "true", children: /* @__PURE__ */ d.jsx(
      Pu,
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
    /* @__PURE__ */ d.jsx("a", { href: "#main-content", className: "skip-link", children: "Skip to main content" }),
    /* @__PURE__ */ d.jsxs("header", { ref: u, className: "site-header", children: [
      /* @__PURE__ */ d.jsxs("div", { className: "site-header-bar", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "header-left", children: [
          /* @__PURE__ */ d.jsx("a", { href: "/", "data-link": !0, "aria-label": "AutoSphere Moto Home", children: /* @__PURE__ */ d.jsx(Wd, {}) }),
          /* @__PURE__ */ d.jsx("span", { className: "header-moto-tag", children: "Motorcycles" })
        ] }),
        /* @__PURE__ */ d.jsx("nav", { className: "primary-nav", "aria-label": "Primary navigation", children: Ud.map(({ href: _, label: L }) => {
          const C = Vd(_, y, N);
          return /* @__PURE__ */ d.jsxs(
            "a",
            {
              href: _,
              "data-link": !0,
              className: `nav-link${C ? " active" : ""}`,
              "aria-current": C ? "page" : void 0,
              children: [
                /* @__PURE__ */ d.jsx("span", { children: L }),
                _ === "/compare" && x.length > 0 && /* @__PURE__ */ d.jsx("span", { className: "nav-compare-pill", children: x.length })
              ]
            },
            _
          );
        }) }),
        /* @__PURE__ */ d.jsxs("div", { className: "header-right", children: [
          /* @__PURE__ */ d.jsxs("div", { className: "header-icon-group", children: [
            /* @__PURE__ */ d.jsx(ef, {}),
            /* @__PURE__ */ d.jsx("span", { className: "header-vsep", "aria-hidden": "true" }),
            /* @__PURE__ */ d.jsxs(
              "a",
              {
                href: "/account",
                "data-link": !0,
                className: "header-icon-btn",
                "aria-label": ge.user ? `Account: ${ge.user.full_name}` : "Sign in or Register",
                title: ge.user ? ge.user.full_name : "Sign in",
                children: [
                  /* @__PURE__ */ d.jsxs("svg", { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                    /* @__PURE__ */ d.jsx("path", { d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" }),
                    /* @__PURE__ */ d.jsx("circle", { cx: "12", cy: "7", r: "4" })
                  ] }),
                  /* @__PURE__ */ d.jsx("span", { className: "header-user-tag", children: E }),
                  ge.unreadNotifications > 0 && /* @__PURE__ */ d.jsx("span", { className: "header-notif-badge", children: ge.unreadNotifications })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ d.jsxs(
            "button",
            {
              type: "button",
              className: "mobile-nav-toggle",
              "aria-expanded": g,
              "aria-controls": "mobile-nav",
              onClick: () => I((_) => !_),
              children: [
                /* @__PURE__ */ d.jsx("span", { children: g ? "Close" : "Menu" }),
                /* @__PURE__ */ d.jsx("svg", { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: g ? /* @__PURE__ */ d.jsx("path", { d: "M18 6 6 18M6 6l12 12" }) : /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
                  /* @__PURE__ */ d.jsx("path", { d: "M4 7h16" }),
                  /* @__PURE__ */ d.jsx("path", { d: "M4 12h16" }),
                  /* @__PURE__ */ d.jsx("path", { d: "M4 17h16" })
                ] }) })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ d.jsx(tf, {})
    ] }),
    g && /* @__PURE__ */ d.jsxs("nav", { id: "mobile-nav", className: "mobile-nav", "aria-label": "Mobile navigation", children: [
      Ud.map(({ href: _, label: L }) => {
        const C = Vd(_, y, N);
        return /* @__PURE__ */ d.jsxs(
          "a",
          {
            href: _,
            "data-link": !0,
            className: C ? "active" : "",
            "aria-current": C ? "page" : void 0,
            children: [
              L,
              _ === "/compare" && x.length > 0 ? ` (${x.length})` : ""
            ]
          },
          _
        );
      }),
      Nu().map(([_, L]) => /* @__PURE__ */ d.jsx(
        "a",
        {
          href: _,
          "data-link": !0,
          className: `mobile-nav-role${y === _ ? " active" : ""}`,
          "aria-current": y === _ ? "page" : void 0,
          children: L
        },
        _
      )),
      /* @__PURE__ */ d.jsxs(
        "a",
        {
          href: "/account",
          "data-link": !0,
          className: y === "/account" ? "active" : "",
          "aria-current": y === "/account" ? "page" : void 0,
          children: [
            "Account (",
            E,
            ")"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ d.jsx(
      "main",
      {
        id: "main-content",
        ref: i,
        className: `${N ? "is-home " : ""}container main-shell${M ? " has-role-bar" : ""}`,
        tabIndex: "-1",
        children: !k && Yo(y) && /* @__PURE__ */ d.jsxs("div", { className: "state-box", style: { margin: "40px auto", maxWidth: 520 }, children: [
          /* @__PURE__ */ d.jsx("div", { className: "spinner", "aria-hidden": "true" }),
          /* @__PURE__ */ d.jsx("p", { children: "Loading platform workspace..." })
        ] })
      }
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
          /* @__PURE__ */ d.jsx("a", { href: "/", "data-link": !0, "aria-label": "AutoSphere Moto Home", children: /* @__PURE__ */ d.jsx(Wd, {}) }),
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
            F,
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
    /* @__PURE__ */ d.jsx(ue.Suspense, { fallback: null, children: /* @__PURE__ */ d.jsx(Zm, { user: ge.user }) }),
    /* @__PURE__ */ d.jsx(
      "div",
      {
        id: "modal-root",
        className: "modal-backdrop hidden",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "modal-title",
        onClick: (_) => {
          _.target === _.currentTarget && et();
        },
        children: /* @__PURE__ */ d.jsxs("div", { className: "modal-panel", children: [
          /* @__PURE__ */ d.jsxs("div", { className: "modal-header", children: [
            /* @__PURE__ */ d.jsx("h2", { id: "modal-title", className: "h3", children: "Dialog" }),
            /* @__PURE__ */ d.jsx("button", { id: "modal-close-btn", type: "button", className: "btn btn-ghost btn-sm", "aria-label": "Close dialog", onClick: et, children: "Close" })
          ] }),
          /* @__PURE__ */ d.jsx("div", { id: "modal-body", className: "modal-body" })
        ] })
      }
    )
  ] });
}
wu.createRoot(document.getElementById("root")).render(/* @__PURE__ */ d.jsx(nf, {}));
const rf = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none"
}, Je = ue.forwardRef(({ color: i = "currentColor", size: u = 24, strokeWidth: o, absoluteStrokeWidth: m = !1, className: f = "", altIcon: l, showAlt: g = !1, icon: I, primaryColor: k, secondaryColor: h, disableSecondaryOpacity: x = !1, ...T }, v) => {
  const y = o !== void 0 ? m ? Number(o) * 24 / Number(u) : o : void 0, N = y !== void 0 ? {
    strokeWidth: y,
    stroke: "currentColor"
  } : {}, F = {
    ref: v,
    ...rf,
    width: u,
    height: u,
    color: k || i,
    className: f,
    ...N,
    ...T
  }, J = [...g && l ? l : I].sort(([, w], [, E]) => {
    const M = w.opacity !== void 0;
    return E.opacity !== void 0 ? 1 : M ? -1 : 0;
  }).map(([w, E]) => {
    const M = E.opacity !== void 0, _ = M && !x ? E.opacity : void 0, L = h ? {
      ...E.stroke !== void 0 ? {
        stroke: M ? h : k || i
      } : {
        fill: M ? h : k || i
      }
    } : {};
    return ue.createElement(w, {
      ...E,
      ...N,
      ...L,
      opacity: _,
      key: E.key
    });
  });
  return ue.createElement("svg", F, J);
});
Je.displayName = "HugeiconsIcon";
const af = [
  ["path", { d: "M12.001 4.00101V20.001", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M20.001 12.001L4.00098 12.001", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], sf = [
  ["path", { d: "M9.5 8V14.5C9.5 15.8807 10.6193 17 12 17C13.3807 17 14.5 15.8807 14.5 14.5V6.5C14.5 4.01472 12.4853 2 10 2C7.51472 2 5.5 4.01472 5.5 6.5V15.5C5.5 19.0899 8.41015 22 12 22C15.5899 22 18.5 19.0899 18.5 15.5V6", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], ju = [
  ["path", { d: "M18.9991 19L5 5.00098", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M19 5L5.00092 18.999", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], of = [
  ["path", { d: "M18.9905 19H19M18.9905 19C18.3678 19.6175 17.2393 19.4637 16.4479 19.4637C15.4765 19.4637 15.0087 19.6537 14.3154 20.347C13.7251 20.9374 12.9337 22 12 22C11.0663 22 10.2749 20.9374 9.68457 20.347C8.99128 19.6537 8.52349 19.4637 7.55206 19.4637C6.76068 19.4637 5.63218 19.6175 5.00949 19C4.38181 18.3776 4.53628 17.2444 4.53628 16.4479C4.53628 15.4414 4.31616 14.9786 3.59938 14.2618C2.53314 13.1956 2.00002 12.6624 2 12C2.00001 11.3375 2.53312 10.8044 3.59935 9.73817C4.2392 9.09832 4.53628 8.46428 4.53628 7.55206C4.53628 6.76065 4.38249 5.63214 5 5.00944C5.62243 4.38178 6.7556 4.53626 7.55208 4.53626C8.46427 4.53626 9.09832 4.2392 9.73815 3.59937C10.8044 2.53312 11.3375 2 12 2C12.6625 2 13.1956 2.53312 14.2618 3.59937C14.9015 4.23907 15.5355 4.53626 16.4479 4.53626C17.2393 4.53626 18.3679 4.38247 18.9906 5C19.6182 5.62243 19.4637 6.75559 19.4637 7.55206C19.4637 8.55858 19.6839 9.02137 20.4006 9.73817C21.4669 10.8044 22 11.3375 22 12C22 12.6624 21.4669 13.1956 20.4006 14.2618C19.6838 14.9786 19.4637 15.4414 19.4637 16.4479C19.4637 17.2444 19.6182 18.3776 18.9905 19Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M9 12.8929C9 12.8929 10.2 13.5447 10.8 14.5C10.8 14.5 12.6 10.75 15 9.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], lf = [
  ["path", { d: "M7.5 14.5C7.5 11.2002 7.5 9.55025 8.52513 8.52513C9.55025 7.5 11.2002 7.5 14.5 7.5C17.7998 7.5 19.4497 7.5 20.4749 8.52513C21.5 9.55025 21.5 11.2002 21.5 14.5C21.5 17.7998 21.5 19.4497 20.4749 20.4749C19.4497 21.5 17.7998 21.5 14.5 21.5C11.2002 21.5 9.55025 21.5 8.52513 20.4749C7.5 19.4497 7.5 17.7998 7.5 14.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7.5 16.5C6.10355 16.5 5.40533 16.5 4.84402 16.3036C3.83866 15.9518 3.0482 15.1613 2.69641 14.156C2.5 13.5947 2.5 12.8964 2.5 11.5V9.5C2.5 6.20017 2.5 4.55025 3.52513 3.52513C4.55025 2.5 6.20017 2.5 9.5 2.5H11.5C12.8964 2.5 13.5947 2.5 14.156 2.69641C15.1613 3.0482 15.9518 3.83866 16.3036 4.84402C16.5 5.40533 16.5 6.10355 16.5 7.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], cf = [
  ["path", { d: "M13.5 13L17 9M14 15C14 16.1046 13.1046 17 12 17C10.8954 17 10 16.1046 10 15C10 13.8954 10.8954 13 12 13C13.1046 13 14 13.8954 14 15Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M6 12C6 8.68629 8.68629 6 12 6C13.0929 6 14.1175 6.29218 15 6.80269", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M2.50006 12.0001C2.50006 7.52172 2.50006 5.28255 3.8913 3.8913C5.28255 2.50006 7.52172 2.50006 12.0001 2.50006C16.4784 2.50006 18.7176 2.50006 20.1088 3.8913C21.5001 5.28255 21.5001 7.52172 21.5001 12.0001C21.5001 16.4784 21.5001 18.7176 20.1088 20.1088C18.7176 21.5001 16.4784 21.5001 12.0001 21.5001C7.52172 21.5001 5.28255 21.5001 3.8913 20.1088C2.50006 18.7176 2.50006 16.4784 2.50006 12.0001Z", stroke: "currentColor", strokeWidth: "1.5", key: "2" }]
], df = [
  ["path", { d: "M18.8516 16.3743L19.5 6H4.5L5.14839 16.3743C5.315 19.0401 5.39831 20.373 6.26426 21.1865C7.13021 22 8.46571 22 11.1367 22H12.8633C15.5343 22 16.8698 22 17.7357 21.1865C18.6017 20.373 18.685 19.0401 18.8516 16.3743Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M16 6H21M16 6L15.3778 4.34082C15.0007 3.33524 14.8122 2.83245 14.4402 2.50292C14.3213 2.39765 14.1904 2.3069 14.0501 2.2326C13.6109 2 13.074 2 12 2C10.926 2 10.3891 2 9.9499 2.2326C9.8096 2.3069 9.67865 2.39765 9.55982 2.50292C9.18783 2.83245 8.99928 3.33524 8.62219 4.34082L8 6M16 6H8M3 6H8", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M9.5 11V17M14.5 11V17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], uf = [
  ["circle", { cx: "15", cy: "12", r: "3", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M9 21C10.6569 21 12 19.6569 12 18V15H9C7.34315 15 6 16.3431 6 18C6 19.6569 7.34315 21 9 21Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 9V15H9C7.34315 15 6 13.6569 6 12C6 10.3431 7.34315 9 9 9H12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M12 3V9H9C7.34315 9 6 7.65685 6 6C6 4.34315 7.34315 3 9 3H12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M12 3V9H15C16.6569 9 18 7.65685 18 6C18 4.34315 16.6569 3 15 3H12Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }]
], pf = [
  ["path", { d: "M9.72727 2C6.46607 2 4.83546 2 3.70307 2.79784C3.37862 3.02643 3.09058 3.29752 2.8477 3.60289C2 4.66867 2 6.20336 2 9.27273V11.8182C2 14.7814 2 16.2629 2.46894 17.4462C3.22281 19.3486 4.81714 20.8491 6.83836 21.5586C8.09563 22 9.66981 22 12.8182 22C14.6173 22 15.5168 22 16.2352 21.7478C17.3902 21.3424 18.3012 20.4849 18.732 19.3979C19 18.7217 19 17.8751 19 16.1818V15.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M15 7.5C15 7.5 15.5 7.5 16 8.5C16 8.5 17.5882 6 19 5.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M22 7C22 9.76142 19.7614 12 17 12C14.2386 12 12 9.76142 12 7C12 4.23858 14.2386 2 17 2C19.7614 2 22 4.23858 22 7Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M2 12C2 13.8409 3.49238 15.3333 5.33333 15.3333C5.99912 15.3333 6.78404 15.2167 7.43137 15.3901C8.00652 15.5442 8.45576 15.9935 8.60988 16.5686C8.78333 17.216 8.66667 18.0009 8.66667 18.6667C8.66667 20.5076 10.1591 22 12 22", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], mf = [
  ["path", { d: "M7.42857 3.36201C11.3996 0.664089 17.136 2.12432 19.2301 6.41803M10.8571 21.9236C15.5839 22.5822 20 18.8952 20 14.2103V10.3333M7.42857 20.6058C5.35602 19.1977 4 16.8583 4 14.2103V9.75757C4 8.57285 4.27144 7.44988 4.75704 6.44444", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M16 13.8C16 16.1196 14.2091 18 12 18C9.79086 18 8 16.1196 8 13.8V10.2C8 9.55584 8.13811 8.94555 8.38493 8.4M12 6C14.2091 6 16 7.8804 16 10.2", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 10.5L12 13.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], ff = [
  ["path", { d: "M7 19H13C15.8284 19 17.2426 19 18.1213 18.1213C19 17.2426 19 15.8284 19 13V10M19 10C19.7002 10 21.0085 11.9943 21.5 12.5M19 10C18.2998 10 16.9915 11.9943 16.5 12.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M5 7L5 17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["circle", { cx: "5", cy: "5", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "2" }],
  ["circle", { cx: "19", cy: "5", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "3" }],
  ["circle", { cx: "5", cy: "19", r: "2", stroke: "currentColor", strokeWidth: "1.5", key: "4" }]
], vf = [
  ["path", { d: "M10 20.5675C6.57143 21.7248 3.71429 20.5675 2 17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M10 22V18.7579C10 18.1596 10.1839 17.6396 10.4804 17.1699C10.6838 16.8476 10.5445 16.3904 10.1771 16.2894C7.13394 15.4528 5 14.1077 5 9.64606C5 8.48611 5.38005 7.39556 6.04811 6.4464C6.21437 6.21018 6.29749 6.09208 6.31748 5.9851C6.33746 5.87813 6.30272 5.73852 6.23322 5.45932C5.95038 4.32292 5.96871 3.11619 6.39322 2.02823C6.39322 2.02823 7.27042 1.74242 9.26698 2.98969C9.72282 3.27447 9.95075 3.41686 10.1515 3.44871C10.3522 3.48056 10.6206 3.41384 11.1573 3.28041C11.8913 3.09795 12.6476 3 13.5 3C14.3524 3 15.1087 3.09795 15.8427 3.28041C16.3794 3.41384 16.6478 3.48056 16.8485 3.44871C17.0493 3.41686 17.2772 3.27447 17.733 2.98969C19.7296 1.74242 20.6068 2.02823 20.6068 2.02823C21.0313 3.11619 21.0496 4.32292 20.7668 5.45932C20.6973 5.73852 20.6625 5.87813 20.6825 5.9851C20.7025 6.09207 20.7856 6.21019 20.9519 6.4464C21.6199 7.39556 22 8.48611 22 9.64606C22 14.1077 19.8661 15.4528 16.8229 16.2894C16.4555 16.3904 16.3162 16.8476 16.5196 17.1699C16.8161 17.6396 17 18.1596 17 18.7579V22", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], hf = [
  ["path", { d: "M15.5 14.5C18.8137 14.5 21.5 11.8137 21.5 8.5C21.5 5.18629 18.8137 2.5 15.5 2.5C12.1863 2.5 9.5 5.18629 9.5 8.5C9.5 9.38041 9.68962 10.2165 10.0303 10.9697L2.5 18.5V21.5H5.5V19.5H7.5V17.5H9.5L13.0303 13.9697C13.7835 14.3104 14.6196 14.5 15.5 14.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M17.5 6.5L16.5 7.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], gf = [
  ["path", { d: "M2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M8.42857 10L13.5196 16.3964C13.716 16.6432 13.9002 16.8767 14.2159 16.9639C14.3466 17 14.4882 17 14.7714 17C15.0515 17 15.1915 17 15.2984 16.9455C15.5894 16.7973 15.5714 16.4841 15.5714 16.2V13.4286M8.42857 10V7M8.42857 10V17M8.42857 7H9.53035C10.0067 7 10.2448 7 10.4514 7.10018C10.6581 7.20035 10.8056 7.38733 11.1006 7.76128L15.5714 13.4286M8.42857 7H7M8.42857 17H7M8.42857 17H10M15.5714 7V13.4286M15.5714 7H14M15.5714 7H17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], yf = [
  ["path", { d: "M20.0092 2V5.13219C20.0092 5.42605 19.6418 5.55908 19.4537 5.33333C17.6226 3.2875 14.9617 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], Tu = [
  ["path", { d: "M21.0477 3.05293C18.8697 0.707363 2.48648 6.4532 2.50001 8.551C2.51535 10.9299 8.89809 11.6617 10.6672 12.1581C11.7311 12.4565 12.016 12.7625 12.2613 13.8781C13.3723 18.9305 13.9301 21.4435 15.2014 21.4996C17.2278 21.5892 23.1733 5.342 21.0477 3.05293Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M11.4999 12.5L14.9999 9", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], bf = [
  ["path", { d: "M15.5 12C15.5 13.933 13.933 15.5 12 15.5C10.067 15.5 8.5 13.933 8.5 12C8.5 10.067 10.067 8.5 12 8.5C13.933 8.5 15.5 10.067 15.5 12Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M21.011 14.0965C21.5329 13.9558 21.7939 13.8854 21.8969 13.7508C22 13.6163 22 13.3998 22 12.9669V11.0332C22 10.6003 22 10.3838 21.8969 10.2493C21.7938 10.1147 21.5329 10.0443 21.011 9.90358C19.0606 9.37759 17.8399 7.33851 18.3433 5.40087C18.4817 4.86799 18.5509 4.60156 18.4848 4.44529C18.4187 4.28902 18.2291 4.18134 17.8497 3.96596L16.125 2.98673C15.7528 2.77539 15.5667 2.66972 15.3997 2.69222C15.2326 2.71472 15.0442 2.90273 14.6672 3.27873C13.208 4.73448 10.7936 4.73442 9.33434 3.27864C8.95743 2.90263 8.76898 2.71463 8.60193 2.69212C8.43489 2.66962 8.24877 2.77529 7.87653 2.98663L6.15184 3.96587C5.77253 4.18123 5.58287 4.28891 5.51678 4.44515C5.45068 4.6014 5.51987 4.86787 5.65825 5.4008C6.16137 7.3385 4.93972 9.37763 2.98902 9.9036C2.46712 10.0443 2.20617 10.1147 2.10308 10.2492C2 10.3838 2 10.6003 2 11.0332V12.9669C2 13.3998 2 13.6163 2.10308 13.7508C2.20615 13.8854 2.46711 13.9558 2.98902 14.0965C4.9394 14.6225 6.16008 16.6616 5.65672 18.5992C5.51829 19.1321 5.44907 19.3985 5.51516 19.5548C5.58126 19.7111 5.77092 19.8188 6.15025 20.0341L7.87495 21.0134C8.24721 21.2247 8.43334 21.3304 8.6004 21.3079C8.76746 21.2854 8.95588 21.0973 9.33271 20.7213C10.7927 19.2644 13.2088 19.2643 14.6689 20.7212C15.0457 21.0973 15.2341 21.2853 15.4012 21.3078C15.5682 21.3303 15.7544 21.2246 16.1266 21.0133L17.8513 20.034C18.2307 19.8187 18.4204 19.711 18.4864 19.5547C18.5525 19.3984 18.4833 19.132 18.3448 18.5991C17.8412 16.6616 19.0609 14.6226 21.011 14.0965Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }]
], kf = [
  ["path", { d: "M18.7088 3.49534C16.8165 2.55382 14.5009 2 12 2C9.4991 2 7.1835 2.55382 5.29116 3.49534C4.36318 3.95706 3.89919 4.18792 3.4496 4.91378C3 5.63965 3 6.34248 3 7.74814V11.2371C3 16.9205 7.54236 20.0804 10.173 21.4338C10.9067 21.8113 11.2735 22 12 22C12.7265 22 13.0933 21.8113 13.8269 21.4338C16.4576 20.0804 21 16.9205 21 11.2371L21 7.74814C21 6.34249 21 5.63966 20.5504 4.91378C20.1008 4.18791 19.6368 3.95706 18.7088 3.49534Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], _f = [
  ["path", { d: "M13 9.25V3.75C13 2.7835 13.7835 2 14.75 2C15.7165 2 16.5 2.7835 16.5 3.75V9.25C16.5 10.2165 15.7165 11 14.75 11C13.7835 11 13 10.2165 13 9.25Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7.5 20.25V14.75C7.5 13.7835 8.2835 13 9.25 13C10.2165 13 11 13.7835 11 14.75V20.25C11 21.2165 10.2165 22 9.25 22C8.2835 22 7.5 21.2165 7.5 20.25Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M14.75 13L20.25 13C21.2165 13 22 13.7835 22 14.75C22 15.7165 21.2165 16.5 20.25 16.5L14.75 16.5C13.7835 16.5 13 15.7165 13 14.75C13 13.7835 13.7835 13 14.75 13Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M3.75 7.5L9.25 7.5C10.2165 7.5 11 8.2835 11 9.25C11 10.2165 10.2165 11 9.25 11L3.75 11C2.7835 11 2 10.2165 2 9.25C2 8.2835 2.7835 7.5 3.75 7.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M7 3.75C7 4.7165 7.7835 5.5 8.75 5.5H10.5V3.75C10.5 2.7835 9.7165 2 8.75 2C7.7835 2 7 2.7835 7 3.75Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M17 20.25C17 19.2835 16.2165 18.5 15.25 18.5H13.5V20.25C13.5 21.2165 14.2835 22 15.25 22C16.2165 22 17 21.2165 17 20.25Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }],
  ["path", { d: "M20.25 7C19.2835 7 18.5 7.7835 18.5 8.75L18.5 10.5H20.25C21.2165 10.5 22 9.7165 22 8.75C22 7.7835 21.2165 7 20.25 7Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "6" }],
  ["path", { d: "M3.75 17C4.7165 17 5.5 16.2165 5.5 15.25V13.5L3.75 13.5C2.7835 13.5 2 14.2835 2 15.25C2 16.2165 2.7835 17 3.75 17Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "7" }]
], rs = [
  ["path", { d: "M15 2L15.5387 4.39157C15.9957 6.42015 17.5798 8.00431 19.6084 8.46127L22 9L19.6084 9.53873C17.5798 9.99569 15.9957 11.5798 15.5387 13.6084L15 16L14.4613 13.6084C14.0043 11.5798 12.4202 9.99569 10.3916 9.53873L8 9L10.3916 8.46127C12.4201 8.00431 14.0043 6.42015 14.4613 4.39158L15 2Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7 12L7.38481 13.7083C7.71121 15.1572 8.84275 16.2888 10.2917 16.6152L12 17L10.2917 17.3848C8.84275 17.7112 7.71121 18.8427 7.38481 20.2917L7 22L6.61519 20.2917C6.28879 18.8427 5.15725 17.7112 3.70827 17.3848L2 17L3.70827 16.6152C5.15725 16.2888 6.28879 15.1573 6.61519 13.7083L7 12Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], wf = [
  ["path", { d: "M4 12C4 8.72077 4 7.08116 4.81382 5.91891C5.1149 5.48891 5.48891 5.1149 5.91891 4.81382C7.08116 4 8.72077 4 12 4C15.2792 4 16.9188 4 18.0811 4.81382C18.5111 5.1149 18.8851 5.48891 19.1862 5.91891C20 7.08116 20 8.72077 20 12C20 15.2792 20 16.9188 19.1862 18.0811C18.8851 18.5111 18.5111 18.8851 18.0811 19.1862C16.9188 20 15.2792 20 12 20C8.72077 20 7.08116 20 5.91891 19.1862C5.48891 18.8851 5.1149 18.5111 4.81382 18.0811C4 16.9188 4 15.2792 4 12Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }]
], Iu = [
  ["path", { d: "M5 14L8.5 17.5L19 6.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], xf = [
  ["path", { d: "M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12.0078 10.5082C11.1794 10.5082 10.5078 11.1798 10.5078 12.0082C10.5078 12.8366 11.1794 13.5082 12.0078 13.5082C12.8362 13.5082 13.5078 12.8366 13.5078 12.0082C13.5078 11.1798 12.8362 10.5082 12.0078 10.5082ZM12.0078 10.5082V6.99902M15.0147 15.0198L13.0661 13.0712", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], $f = [
  ["path", { d: "M3.74416 16.1113L8.66248 12.5982C9.18807 12.2228 9.5 11.6167 9.5 10.9708V7.5C9.5 4.73858 11.7386 2.5 14.5 2.5H18L14.9811 6.81268C14.7029 7.2102 14.7501 7.75013 15.0932 8.09325L15.9068 8.90675C16.2499 9.24987 16.7898 9.29714 17.1873 9.01888L21.5 6V9.5C21.5 12.2614 19.2614 14.5 16.5 14.5H13.0292C12.3833 14.5 11.7772 14.8119 11.4018 15.3375L7.88869 20.2558C7.33099 21.0366 6.43055 21.5 5.47105 21.5C3.83018 21.5 2.5 20.1698 2.5 18.529C2.5 17.5695 2.96338 16.669 3.74416 16.1113Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], ts = 4e3, Sf = [
  "What can I do on AutoSphere Moto?",
  "How does the 12-section PPI inspection work?",
  "How do I compare motorcycles side-by-side?",
  "Explain Confirmed fit vs Possible match in Parts Finder"
];
function Cf(i) {
  try {
    return (i ? new Date(i) : /* @__PURE__ */ new Date()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "";
  }
}
function Zo(i) {
  const u = [], o = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\))/g;
  let m = 0, f, l = 0;
  for (; (f = o.exec(i)) !== null; ) {
    f.index > m && u.push(i.slice(m, f.index));
    const g = f[0];
    if (g.startsWith("`") && g.endsWith("`"))
      u.push(
        /* @__PURE__ */ d.jsx("code", { className: "groq-inline-code", children: g.slice(1, -1) }, l++)
      );
    else if (g.startsWith("**") && g.endsWith("**"))
      u.push(/* @__PURE__ */ d.jsx("strong", { children: g.slice(2, -2) }, l++));
    else if (g.startsWith("*") && g.endsWith("*"))
      u.push(/* @__PURE__ */ d.jsx("em", { children: g.slice(1, -1) }, l++));
    else if (g.startsWith("[")) {
      const I = g.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (I) {
        const k = I[2], h = k.startsWith("http");
        u.push(
          /* @__PURE__ */ d.jsx(
            "a",
            {
              href: k,
              target: h ? "_blank" : void 0,
              rel: h ? "noopener noreferrer" : void 0,
              children: I[1]
            },
            l++
          )
        );
      } else
        u.push(g);
    }
    m = f.index + g.length;
  }
  return m < i.length && u.push(i.slice(m)), u;
}
function Ef({ content: i }) {
  const [u, o] = ue.useState(null), m = [], f = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;
  let l = 0, g;
  for (; (g = f.exec(i || "")) !== null; )
    g.index > l && m.push({ type: "text", value: i.slice(l, g.index) }), m.push({ type: "code", lang: g[1] || "text", value: g[2].replace(/\n$/, "") }), l = g.index + g[0].length;
  l < (i || "").length && m.push({ type: "text", value: (i || "").slice(l) });
  const I = async (k, h) => {
    try {
      await navigator.clipboard.writeText(h), o(k), setTimeout(() => o(null), 1400);
    } catch {
    }
  };
  return /* @__PURE__ */ d.jsx("div", { className: "groq-md", children: m.map((k, h) => {
    if (k.type === "code")
      return /* @__PURE__ */ d.jsxs("div", { className: "groq-code-block", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "groq-code-block__head", children: [
          /* @__PURE__ */ d.jsx("span", { children: k.lang }),
          /* @__PURE__ */ d.jsx(
            "button",
            {
              type: "button",
              className: "groq-msg__action",
              onClick: () => I(h, k.value),
              children: u === h ? "Copied" : "Copy"
            }
          )
        ] }),
        /* @__PURE__ */ d.jsx("pre", { children: /* @__PURE__ */ d.jsx("code", { children: k.value }) })
      ] }, h);
    const x = k.value.split(`
`), T = [];
    let v = [], y = null;
    const N = (F) => {
      if (!v.length) return;
      const q = y === "ol" ? "ol" : "ul";
      T.push(
        /* @__PURE__ */ d.jsx(q, { children: v.map((J, w) => /* @__PURE__ */ d.jsx("li", { children: Zo(J) }, w)) }, `list-${F}`)
      ), v = [], y = null;
    };
    return x.forEach((F, q) => {
      const J = F.trim(), w = J.match(/^[-*]\s+(.+)$/), E = J.match(/^\d+\.\s+(.+)$/), M = J.match(/^(#{1,3})\s+(.+)$/);
      w ? (y === "ol" && N(`${h}-${q}`), y = "ul", v.push(w[1])) : E ? (y === "ul" && N(`${h}-${q}`), y = "ol", v.push(E[1])) : (N(`${h}-${q}`), M ? T.push(/* @__PURE__ */ d.jsx("h3", { children: Zo(M[2]) }, `h-${h}-${q}`)) : J && T.push(/* @__PURE__ */ d.jsx("p", { children: Zo(F) }, `p-${h}-${q}`)));
    }), N(`${h}-end`), /* @__PURE__ */ d.jsx(Wa.Fragment, { children: T }, h);
  }) });
}
function Mf({ user: i = null }) {
  const [u, o] = ue.useState(!1), [m, f] = ue.useState({ checked: !1, available: null, model: "" }), [l, g] = ue.useState([]), [I, k] = ue.useState(null), [h, x] = ue.useState(""), [T, v] = ue.useState(!1), [y, N] = ue.useState(null), [F, q] = ue.useState(!1), [J, w] = ue.useState([]), E = ue.useRef(null), M = ue.useRef(null), _ = ue.useRef(null);
  ue.useEffect(() => {
    let z = !0;
    return fetch("/api/chat/status", { credentials: "same-origin" }).then((H) => H.ok ? H.json() : null).then((H) => {
      z && H && f({ checked: !0, available: !!H.available, model: H.model || "" });
    }).catch(() => {
      z && f({ checked: !0, available: !1, model: "" });
    }), () => {
      z = !1;
    };
  }, []), ue.useEffect(() => {
    E.current && (E.current.scrollTop = E.current.scrollHeight);
  }, [l, T, u]), ue.useEffect(() => {
    const z = M.current;
    z && (z.style.height = "auto", z.style.height = `${Math.min(z.scrollHeight, 120)}px`);
  }, [h]), ue.useEffect(() => () => {
    var z;
    (z = _.current) == null || z.abort();
  }, []);
  const L = async () => {
    if (i)
      try {
        const z = await fetch("/api/chat/sessions", { credentials: "same-origin" });
        if (z.ok) {
          const H = await z.json();
          w(H.sessions || []);
        }
      } catch {
      }
  };
  ue.useEffect(() => {
    u && i && F && L();
  }, [u, i, F]);
  const C = () => {
    var z;
    (z = _.current) == null || z.abort(), _.current = null, v(!1);
  }, B = () => {
    var z;
    C(), g([]), k(null), q(!1), (z = M.current) == null || z.focus();
  }, V = async (z) => {
    C();
    try {
      const H = await fetch(`/api/chat/sessions/${encodeURIComponent(z)}`, {
        credentials: "same-origin"
      });
      if (!H.ok) return;
      const ne = await H.json();
      k(ne.session.id), g(
        (ne.messages || []).map((W, ae) => ({
          id: `${ne.session.id}-${ae}`,
          role: W.role,
          content: W.content,
          createdAt: W.created_at
        }))
      ), q(!1);
    } catch {
    }
  }, P = async (z, H) => {
    z.stopPropagation();
    try {
      (await fetch(`/api/chat/sessions/${encodeURIComponent(H)}`, {
        method: "DELETE",
        credentials: "same-origin"
      })).ok && (w((W) => W.filter((ae) => ae.id !== H)), I === H && B());
    } catch {
    }
  }, te = async (z, H) => {
    var W;
    const ne = new AbortController();
    _.current = ne, v(!0);
    try {
      const ae = await fetch("/api/chat", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        signal: ne.signal,
        body: JSON.stringify({
          conversationId: I,
          stream: !0,
          messages: z.map((he) => ({ role: he.role, content: he.content }))
        })
      });
      if (!ae.ok) {
        let he = "Failed to get response.";
        try {
          const pe = await ae.json();
          pe != null && pe.detail && (he = typeof pe.detail == "string" ? pe.detail : JSON.stringify(pe.detail));
        } catch {
        }
        throw new Error(he);
      }
      const Z = (W = ae.body) == null ? void 0 : W.getReader();
      if (!Z) throw new Error("Streaming is unavailable in this browser.");
      const $ = new TextDecoder();
      let A = "";
      for (; ; ) {
        const { done: he, value: pe } = await Z.read();
        if (he) break;
        A += $.decode(pe, { stream: !0 });
        const ve = A.split(`
`);
        A = ve.pop() || "";
        for (const O of ve) {
          const Q = O.trim();
          if (!Q.startsWith("data:")) continue;
          const R = Q.slice(5).trim();
          if (!R) continue;
          let ee;
          try {
            ee = JSON.parse(R);
          } catch {
            continue;
          }
          if (ee.error)
            throw new Error(ee.error);
          ee.delta && g(
            (me) => me.map((Ee) => Ee.id === H ? { ...Ee, content: Ee.content + ee.delta } : Ee)
          ), ee.done && ee.conversationId && k(ee.conversationId);
        }
      }
    } catch (ae) {
      (ae == null ? void 0 : ae.name) === "AbortError" ? g(
        (Z) => Z.map(
          ($) => $.id === H && !$.content.trim() ? { ...$, content: "_Generation stopped._" } : $
        )
      ) : g(
        (Z) => Z.map(
          ($) => $.id === H ? { ...$, content: (ae == null ? void 0 : ae.message) || "Something went wrong.", isError: !0 } : $
        )
      );
    } finally {
      _.current = null, v(!1);
    }
  }, re = async (z = null) => {
    if (T) return;
    const H = (z !== null ? z : h).trim();
    if (!H || H.length > ts) return;
    const ne = (/* @__PURE__ */ new Date()).toISOString(), W = { id: `u-${Date.now()}`, role: "user", content: H, createdAt: ne }, ae = `a-${Date.now() + 1}`, Z = { id: ae, role: "assistant", content: "", createdAt: ne }, $ = [...l.filter((A) => !A.isError), W];
    g((A) => [...A.filter((he) => !he.isError), W, Z]), z === null && x(""), await te($, ae);
  }, b = async () => {
    if (T || !l.length) return;
    const z = l.filter(($) => !$.isError), H = [...z].reverse().findIndex(($) => $.role === "user");
    if (H === -1) return;
    const ne = z.length - 1 - H, W = z.slice(0, ne + 1), ae = `a-${Date.now()}`, Z = { id: ae, role: "assistant", content: "", createdAt: (/* @__PURE__ */ new Date()).toISOString() };
    g([...W, Z]), await te(W, ae);
  }, K = async (z, H) => {
    try {
      await navigator.clipboard.writeText(H), N(z), setTimeout(() => N(null), 1400);
    } catch {
    }
  };
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    /* @__PURE__ */ d.jsxs(
      "button",
      {
        type: "button",
        className: "groq-fab",
        "aria-label": u ? "Close AutoSphere AI assistant" : "Open AutoSphere AI assistant",
        "aria-expanded": u,
        onClick: () => o((z) => !z),
        children: [
          /* @__PURE__ */ d.jsx(Je, { icon: rs, size: 18, strokeWidth: 2 }),
          /* @__PURE__ */ d.jsx("span", { children: "AutoSphere AI" }),
          m.checked && m.available && /* @__PURE__ */ d.jsx("span", { className: "groq-fab__dot", "aria-hidden": "true" })
        ]
      }
    ),
    u && /* @__PURE__ */ d.jsxs("section", { className: "groq-window", role: "dialog", "aria-label": "AutoSphere AI Assistant", children: [
      /* @__PURE__ */ d.jsxs("header", { className: "groq-header", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "groq-header__brand", children: [
          /* @__PURE__ */ d.jsx("span", { className: "groq-header__icon", "aria-hidden": "true", children: /* @__PURE__ */ d.jsx(Je, { icon: rs, size: 17, strokeWidth: 2 }) }),
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("h2", { className: "groq-header__title", children: "AutoSphere AI" }),
            /* @__PURE__ */ d.jsxs("div", { className: "groq-header__status", children: [
              m.checked && /* @__PURE__ */ d.jsx(
                "span",
                {
                  className: `groq-status-dot ${m.available ? "is-online" : "is-offline"}`,
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ d.jsx("span", { children: m.checked ? m.available ? `Online · ${m.model || "Groq"}` : "Unavailable" : "Connecting..." })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ d.jsxs("div", { className: "groq-header__actions", children: [
          i && /* @__PURE__ */ d.jsx(
            "button",
            {
              type: "button",
              className: "groq-icon-btn",
              title: "Chat history",
              "aria-label": "Toggle chat history",
              onClick: () => q((z) => !z),
              children: /* @__PURE__ */ d.jsx(Je, { icon: xf, size: 16, strokeWidth: 1.9 })
            }
          ),
          /* @__PURE__ */ d.jsx(
            "button",
            {
              type: "button",
              className: "groq-icon-btn",
              title: "New conversation",
              "aria-label": "Start new conversation",
              onClick: B,
              children: /* @__PURE__ */ d.jsx(Je, { icon: af, size: 16, strokeWidth: 2 })
            }
          ),
          /* @__PURE__ */ d.jsx(
            "button",
            {
              type: "button",
              className: "groq-icon-btn",
              title: "Close",
              "aria-label": "Close assistant",
              onClick: () => o(!1),
              children: /* @__PURE__ */ d.jsx(Je, { icon: ju, size: 16, strokeWidth: 2 })
            }
          )
        ] })
      ] }),
      F && i && /* @__PURE__ */ d.jsx("div", { className: "groq-history-drawer", "aria-label": "Saved chat sessions", children: J.length ? J.map((z) => /* @__PURE__ */ d.jsxs(
        "div",
        {
          className: `groq-history-item ${z.id === I ? "is-active" : ""}`,
          role: "button",
          tabIndex: 0,
          onClick: () => V(z.id),
          onKeyDown: (H) => {
            H.key === "Enter" && V(z.id);
          },
          children: [
            /* @__PURE__ */ d.jsx("span", { className: "groq-history-title", children: z.title }),
            /* @__PURE__ */ d.jsx(
              "button",
              {
                type: "button",
                className: "groq-icon-btn",
                "aria-label": "Delete chat session",
                onClick: (H) => P(H, z.id),
                children: /* @__PURE__ */ d.jsx(Je, { icon: df, size: 13, strokeWidth: 1.9 })
              }
            )
          ]
        },
        z.id
      )) : /* @__PURE__ */ d.jsx("div", { className: "small-text muted", style: { padding: "8px 10px" }, children: "No saved AI chats yet." }) }),
      /* @__PURE__ */ d.jsx("div", { ref: E, className: "groq-messages", children: l.length ? l.map((z, H) => {
        const ne = z.role === "assistant" && H === l.length - 1;
        return /* @__PURE__ */ d.jsxs(
          "div",
          {
            className: `groq-msg is-${z.role} ${z.isError ? "is-error" : ""}`,
            children: [
              /* @__PURE__ */ d.jsx("div", { className: "groq-msg__bubble", children: z.role === "user" ? z.content : !z.content && T ? /* @__PURE__ */ d.jsxs("div", { className: "groq-typing", "aria-label": "AI is typing", children: [
                /* @__PURE__ */ d.jsx("span", {}),
                /* @__PURE__ */ d.jsx("span", {}),
                /* @__PURE__ */ d.jsx("span", {})
              ] }) : /* @__PURE__ */ d.jsx(Ef, { content: z.content }) }),
              /* @__PURE__ */ d.jsxs("div", { className: "groq-msg__meta", children: [
                /* @__PURE__ */ d.jsx("span", { children: Cf(z.createdAt) }),
                z.role === "assistant" && z.content && !z.isError && /* @__PURE__ */ d.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "groq-msg__action",
                    onClick: () => K(z.id, z.content),
                    children: [
                      /* @__PURE__ */ d.jsx(
                        Je,
                        {
                          icon: y === z.id ? Iu : lf,
                          size: 12,
                          strokeWidth: 2
                        }
                      ),
                      /* @__PURE__ */ d.jsx("span", { children: y === z.id ? "Copied" : "Copy" })
                    ]
                  }
                ),
                ne && !T && /* @__PURE__ */ d.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "groq-msg__action",
                    onClick: b,
                    children: [
                      /* @__PURE__ */ d.jsx(Je, { icon: yf, size: 12, strokeWidth: 2 }),
                      /* @__PURE__ */ d.jsx("span", { children: z.isError ? "Retry" : "Regenerate" })
                    ]
                  }
                )
              ] })
            ]
          },
          z.id
        );
      }) : /* @__PURE__ */ d.jsxs("div", { className: "groq-welcome", children: [
        /* @__PURE__ */ d.jsx("div", { className: "groq-welcome__badge", "aria-hidden": "true", children: /* @__PURE__ */ d.jsx(Je, { icon: rs, size: 20, strokeWidth: 1.9 }) }),
        /* @__PURE__ */ d.jsx("h3", { className: "groq-welcome__title", children: "How can I help with your ride?" }),
        /* @__PURE__ */ d.jsx("p", { className: "groq-welcome__sub", children: "Ask about motorcycles, PPI inspections, My Garage, spare parts fitment, or navigating AutoSphere Moto." }),
        /* @__PURE__ */ d.jsx("div", { className: "groq-suggestions", children: Sf.map((z) => /* @__PURE__ */ d.jsx(
          "button",
          {
            type: "button",
            className: "groq-suggestion-btn",
            onClick: () => re(z),
            children: z
          },
          z
        )) })
      ] }) }),
      /* @__PURE__ */ d.jsx("div", { className: "groq-input-wrap", children: /* @__PURE__ */ d.jsxs("div", { className: "groq-input-box", children: [
        /* @__PURE__ */ d.jsx(
          "textarea",
          {
            ref: M,
            className: "groq-textarea",
            rows: 1,
            maxLength: ts,
            value: h,
            placeholder: "Ask AutoSphere AI... (Enter to send)",
            "aria-label": "Message AutoSphere AI",
            onChange: (z) => x(z.target.value),
            onKeyDown: (z) => {
              z.key === "Enter" && !z.shiftKey && (z.preventDefault(), re());
            }
          }
        ),
        /* @__PURE__ */ d.jsxs("div", { className: "groq-input-footer", children: [
          /* @__PURE__ */ d.jsxs("span", { className: "groq-char-count", children: [
            h.length,
            "/",
            ts
          ] }),
          T ? /* @__PURE__ */ d.jsxs(
            "button",
            {
              type: "button",
              className: "groq-send-btn is-stop",
              onClick: C,
              children: [
                /* @__PURE__ */ d.jsx(Je, { icon: wf, size: 13, strokeWidth: 2 }),
                /* @__PURE__ */ d.jsx("span", { children: "Stop" })
              ]
            }
          ) : /* @__PURE__ */ d.jsxs(
            "button",
            {
              type: "button",
              className: "groq-send-btn",
              disabled: !h.trim() || h.length > ts,
              onClick: () => re(),
              children: [
                /* @__PURE__ */ d.jsx("span", { children: "Send" }),
                /* @__PURE__ */ d.jsx(Je, { icon: Tu, size: 13, strokeWidth: 2 })
              ]
            }
          )
        ] })
      ] }) })
    ] })
  ] });
}
const Lf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mf
}, Symbol.toStringTag, { value: "Module" })), Gd = typeof window > "u" ? ue.useEffect : ue.useLayoutEffect, Pf = 0.25, Nf = 0.8, jf = 6, Kd = 4e3, Qd = 0.7, Yd = 0.45, Zd = Math.sqrt(Math.PI) / 2, gt = (i, u, o) => Math.min(o, Math.max(u, i)), Xo = (i) => typeof i == "number" ? `${i}px` : i ?? void 0, Xd = (i) => {
  const u = Math.abs(i), o = 1 / (1 + 0.3275911 * u), m = 1 - ((((1.061405429 * o - 1.453152027) * o + 1.421413741) * o - 0.284496736) * o + 0.254829592) * o * Math.exp(-u * u);
  return i < 0 ? -m : m;
}, Jd = (i) => i < 0.5 ? 4 * i * i * i : 1 - Math.pow(-2 * i + 2, 3) / 2, Tf = (i) => 1 - Math.pow(1 - i, 3), eu = (i) => i * i * i * (i * (i * 6 - 15) + 10), If = (i, u) => {
  const o = gt(i, 0, 0.5) * 100;
  if (o <= 0) return;
  const m = [];
  for (let f = 0; f <= 12; f++)
    m.push(`rgba(0,0,0,${eu(f / 12).toFixed(4)}) ${(o * f / 12).toFixed(3)}%`);
  for (let f = 12; f >= 0; f--)
    m.push(`rgba(0,0,0,${eu(f / 12).toFixed(4)}) ${(100 - o * f / 12).toFixed(3)}%`);
  return `linear-gradient(${u ? "to bottom" : "to right"}, ${m.join(", ")})`;
}, Af = (i, u) => {
  const o = i * Math.PI / 180, m = u * Math.PI / 180, f = Math.cos(o), l = Math.sin(o), g = Math.cos(m), I = Math.sin(m);
  return [g, 0, I, l * I, f, -l * g, -f * I, l, f * g];
}, Jo = (i, u, o, m) => {
  const f = i[8] * u - i[2] * o - i[5] * m;
  if (f <= 1e-6) return null;
  const l = i[8] * u / f;
  if (l <= 0) return null;
  const g = l * o, I = l * m, k = u * (1 - l);
  return [i[0] * g + i[3] * I + i[6] * k, i[1] * g + i[4] * I + i[7] * k];
}, tu = (i, u, o, m) => {
  const f = u / (u - (i[6] * o + i[7] * m));
  return [(i[0] * o + i[1] * m) * f, (i[3] * o + i[4] * m) * f];
}, Rf = (i, u, o, m) => {
  var ve;
  const f = typeof window.matchMedia == "function" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null, l = {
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
  }, g = () => {
    const O = [];
    Array.from(u.children).forEach((Q, R) => {
      Array.from(Q.children).forEach((ee, me) => {
        O.push({
          el: ee,
          copy: R,
          index: me,
          content: ee.children[0] || null,
          tip: ee.children[1] || null,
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
    }), l.items = O, l.active = null;
  }, I = () => {
    for (const O of l.items)
      O.el.style.transform = "", O.el.style.opacity = "", O.el.style.visibility = "", O.el.style.zIndex = "", O.content && (O.content.style.transform = ""), O.tip && (O.tip.style.transform = ""), O.t = O.o = O.v = O.z = O.s = O.p = "";
  }, k = () => {
    const O = o.current, Q = l.length, R = l.period, ee = l.crossMax, me = l.sizeMax, Ee = gt(O.bend, -1, 1), fe = {
      mode: O.layout,
      shift: 0,
      uMin: -Q / 2 - me,
      uMax: Q / 2 + me,
      lead: 0,
      focus: gt(O.focus, 0, 1) * 0.9,
      focusSigma: Math.max(40, Q * 0.18),
      magnify: gt(O.magnify, 0, 1),
      magSigma: Math.max(ee * 1.4, l.pitch * 1.1),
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
    let ke = O.scaleOnHover ? ee * 0.1 : 0;
    const Te = (1 + fe.focus) * (1 + fe.magnify) - 1;
    if (fe.mode === "wave")
      fe.amp = Ee * (ee * 0.6 + Q * 0.035), fe.k = 2 * Math.PI / Math.max(1, Q / 1.25), ke += Math.abs(fe.amp) + Te * ee / 2 + ee * 0.08;
    else if (fe.mode === "arc" && Math.abs(Ee) > 5e-3) {
      const Pe = Math.abs(Ee) * (Math.PI / 4), He = Q / 2 / Math.sin(Pe), tt = He * (1 - Math.cos(Pe));
      fe.R = He, fe.sign = Math.sign(Ee), fe.shift = tt / 2, fe.limit = Math.PI * 0.6;
      const ft = He * Math.min(Math.PI / 2, Math.asin(Math.min(1, (Q / 2 + me) / He))) + me;
      fe.uMin = -ft, fe.uMax = ft, ke += tt / 2 + me / 2 * Math.sin(Pe) + Te * ee / 2;
    } else if (fe.mode === "orbit") {
      const Pe = Math.max(40, Q * 0.43 - me * 0.2), He = Math.max(1, Math.round(2 * Math.PI * Pe / R)), tt = Math.sign(Ee) * Math.atan2(Math.abs(Ee) * Math.max(ee * 2, Pe * 0.36), Pe), ft = Pe * 5, Be = ft / (ft - Pe * Math.cos(tt)), dt = ft / (ft + Pe * Math.cos(tt)), Ue = Pe * Math.sin(tt) * Be, at = -Pe * Math.sin(tt) * dt, bt = (1 + Te) * (O.scaleOnHover ? 1.2 : 1), Et = Math.min(Ue - ee * Be * bt / 2, at - ee * dt / 2), Mt = Math.max(Ue + ee * Be * bt / 2, at + ee * dt / 2);
      fe.R = Pe, fe.C = He * R, fe.alpha = tt, fe.depth = ft, fe.pf = Be, fe.shift = (Et + Mt) / 2, fe.uMin = -fe.C / 2, fe.uMax = fe.C / 2, ke = Math.max(0, (Mt - Et) / 2 - ee / 2);
    } else
      ke += Te * ee / 2;
    O.labels === "hover" && (ke += O.vertical ? l.tipMax : ee * 0.2 + Math.max(11, ee * 0.26) * 1.3);
    const Re = gt(O.tiltX, -60, 60), Oe = gt(O.tiltY, -60, 60);
    if (Math.abs(Re) > 0.01 || Math.abs(Oe) > 0.01) {
      fe.tilted = !0, fe.tiltX = Re, fe.tiltY = Oe, fe.m = Af(Re, Oe), fe.persp = Math.max(Q, 480) * 1.3;
      const Pe = Q / 2 + me, He = (Ue) => {
        const at = O.vertical ? Jo(fe.m, fe.persp, 0, Ue) : Jo(fe.m, fe.persp, Ue, 0);
        return at ? gt(O.vertical ? at[1] : at[0], -Q * 4, Q * 4) : Math.sign(Ue) * Q * 4;
      }, tt = He(-Pe), ft = He(Pe);
      fe.uMin = Math.min(fe.uMin, tt, ft) - me, fe.uMax = Math.max(fe.uMax, tt, ft) + me;
      const Be = ee / 2 + ke;
      let dt = Be;
      for (const Ue of [tt, ft, 0])
        for (const at of [-Be, Be]) {
          const bt = O.vertical ? tu(fe.m, fe.persp, at, Ue) : tu(fe.m, fe.persp, Ue, at);
          dt = Math.max(dt, Math.abs(O.vertical ? bt[0] : bt[1]));
        }
      ke = dt - ee / 2;
    }
    const mt = O.links ? 2 : 0;
    fe.lead = (Math.max(0, Math.ceil((-fe.uMin - Q / 2) / R)) + mt) * R;
    const yt = Math.max(2, Math.ceil((fe.uMax + Q / 2 + fe.lead) / R) + 2 + (mt ? 1 : 0)), Ie = Math.min(yt - 1, Math.floor((fe.lead + Q / 2) / R));
    l.geo = fe, i.style.setProperty("--logoloop-pad", `${Math.ceil(ke)}px`), i.style.perspective = fe.tilted ? `${fe.persp}px` : "", u.style.transformOrigin = fe.tilted ? O.vertical ? `50% ${Q / 2}px` : `${Q / 2}px 50%` : "", (yt !== l.layout.copies || Ie !== l.layout.primary) && (l.layout = { copies: yt, primary: Ie }, m(l.layout));
  }, h = () => {
    var Ie;
    const O = o.current, Q = u.children;
    if (!Q.length || !l.items.length) {
      l.period = 0;
      return;
    }
    if (O.vertical) {
      const Pe = ((Ie = i.parentElement) == null ? void 0 : Ie.clientHeight) ?? 0;
      Pe > 0 && i.style.height !== `${Math.ceil(Pe)}px` && (i.style.height = `${Math.ceil(Pe)}px`);
    } else i.style.height && (i.style.height = "");
    u.style.transform = "none", I();
    const R = i.getBoundingClientRect(), ee = i.offsetWidth && R.width / i.offsetWidth || 1, me = u.getBoundingClientRect(), Ee = O.vertical ? me.top : me.left;
    let fe = 0, ke = 0, Te = 0;
    for (const Pe of l.items) {
      const He = Pe.el.getBoundingClientRect();
      Pe.center = ((O.vertical ? He.top + He.height / 2 : He.left + He.width / 2) - Ee) / ee, Pe.size = (O.vertical ? He.height : He.width) / ee, Pe.cross = (O.vertical ? He.width : He.height) / ee, fe = Math.max(fe, Pe.cross), ke = Math.max(ke, Pe.size), Pe.tip && Pe.copy === 0 && (Te = Math.max(Te, Pe.tip.offsetWidth));
    }
    const Re = Q[0].getBoundingClientRect(), Oe = Q[1] ? Q[1].getBoundingClientRect() : null;
    l.period = (Oe ? O.vertical ? Oe.top - Re.top : Oe.left - Re.left : O.vertical ? Re.height : Re.width) / ee;
    const mt = getComputedStyle(i);
    l.box = [i.offsetWidth, i.offsetHeight], l.length = O.vertical ? i.clientHeight - parseFloat(mt.paddingTop) - parseFloat(mt.paddingBottom) : i.clientWidth - parseFloat(mt.paddingLeft) - parseFloat(mt.paddingRight), l.crossMax = fe, l.sizeMax = ke, l.tipMax = Te + fe * 0.25;
    const yt = l.items.filter((Pe) => Pe.copy === 0);
    l.pitch = yt.length ? l.period / yt.length : l.period, l.snaps = yt.map((Pe) => Pe.center), l.itemMode = !1, !(l.period <= 0) && k();
  }, x = () => {
    const O = l.geo;
    if (!l.pointer || !O) return null;
    const Q = o.current;
    let R = l.pointer[0] - l.box[0] / 2, ee = l.pointer[1] - l.box[1] / 2;
    if (O.tilted) {
      const Ee = Jo(O.m, O.persp, R, ee);
      if (!Ee) return null;
      R = Ee[0], ee = Ee[1];
    }
    const me = Q.vertical ? ee : R;
    return O.mode === "arc" && O.R ? O.R * Math.asin(gt(me / O.R, -1, 1)) : O.mode === "orbit" ? Math.asin(gt(me / (O.R * O.pf), -1, 1)) : me;
  }, T = (O, Q) => {
    var Ee;
    const R = l.period, ee = l.length / 2 + (((Ee = l.geo) == null ? void 0 : Ee.lead) ?? 0);
    let me = null;
    for (const fe of l.snaps) {
      const ke = fe - ee, Te = Q > 0 ? ke + R * Math.ceil((O + 0.5 - ke) / R) : ke + R * Math.floor((O - 0.5 - ke) / R);
      (me === null || (Q > 0 ? Te < me : Te > me)) && (me = Te);
    }
    return me ?? O;
  }, v = (O) => {
    var Ee;
    const Q = l.period, R = l.length / 2 + (((Ee = l.geo) == null ? void 0 : Ee.lead) ?? 0);
    let ee = O, me = 1 / 0;
    for (const fe of l.snaps) {
      const ke = fe - R, Te = ke + Q * Math.round((O - ke) / Q);
      Math.abs(Te - O) < me && (me = Math.abs(Te - O), ee = Te);
    }
    return ee;
  }, y = (O, Q) => {
    l.move = { from: l.offset, delta: O - l.offset, t: 0, dur: Q };
  }, N = (O) => {
    const Q = l.pitch / Math.max(1, Math.abs(O)), R = gt(Q * 0.55, 0.35, 0.9);
    return { move: R, hold: Math.max(0.35, Q - R) };
  }, F = (O, Q, R, ee, me) => {
    O[Q] !== ee && (O[Q] = ee, me.style[R] = ee);
  }, q = (O) => {
    var ft;
    const Q = o.current, R = l.geo, ee = l.length, me = ee / 2, Ee = -l.offset - R.lead, fe = Q.vertical ? `translate3d(0px, ${Ee.toFixed(2)}px, 0px)` : `translate3d(${Ee.toFixed(2)}px, 0px, 0px)`;
    u.style.transform = R.tilted ? `rotateX(${R.tiltX}deg) rotateY(${R.tiltY}deg) ${fe}` : fe;
    const ke = l.introStart >= 0, Te = ke ? (O - l.introStart) / 1e3 : 0, Re = R.mode === "orbit" ? gt(Q.focus, 0, 1) * 0.9 : R.focus, Oe = R.magnify * l.mag, mt = Oe > 0 && l.mag > 0.5 && R.mode !== "orbit", yt = Q.focus > 0 || Q.step || mt, Ie = R.mode !== "line" || Re > 0 || Oe > 5e-4 || ke;
    if (!Ie && l.itemMode && I(), l.itemMode = Ie, !Ie && !yt) {
      l.active && (l.active.el.removeAttribute("data-active"), l.active = null);
      return;
    }
    let Pe = null, He = 1 / 0;
    for (const Be of l.items) {
      const dt = Ee + Be.center - me;
      let Ue = dt, at = 0, bt = 0, Et = 1, Mt = 1, Zt = "", on = !1, Sn = Math.abs(dt);
      if (R.mode === "orbit")
        if (dt < -R.C / 2 || dt >= R.C / 2)
          on = !0;
        else {
          const We = 2 * Math.PI * dt / R.C, Xt = R.R * Math.cos(We), Ze = R.depth / (R.depth - Xt * Math.cos(R.alpha));
          if (Ue = R.R * Math.sin(We) * Ze, at = Xt * Math.sin(R.alpha) * Ze - R.shift, Et = Ze, Re > 0 && (Et *= 1 + Re * Math.exp(-((We / 0.55) ** 2))), Oe > 0) {
            const de = R.magSigma * 2 * Math.PI / R.C;
            Et *= 1 + Oe * Math.max(0, Math.cos(We)) * Math.exp(-(((We - l.magU) / de) ** 2));
          }
          const Cn = (Math.cos(We) + 1) / 2;
          Mt = 0.25 + 0.75 * Cn * Cn, Zt = String(Math.round(Cn * 1e3)), Sn = Math.cos(We) > 0 ? Math.abs(We) * R.R : 1 / 0;
        }
      else {
        let We = dt;
        if (Re > 0) {
          const Ze = We / R.focusSigma;
          Et *= 1 + Re * Math.exp(-Ze * Ze), Mt *= 1 - 0.45 * Re * (1 - Math.exp(-((dt / (R.focusSigma * 1.8)) ** 2))), We += Re * R.focusSigma * Zd * Xd(Ze);
        }
        const Xt = Math.abs(We - l.magU);
        if (Oe > 0) {
          const Ze = (We - l.magU) / R.magSigma;
          Et *= 1 + Oe * Math.exp(-Ze * Ze), We += Oe * R.magSigma * Zd * Xd(Ze);
        }
        if (Ue = We, R.mode === "wave")
          at = R.amp * Math.sin(R.k * We), bt = Math.atan(R.amp * R.k * Math.cos(R.k * We)) * 90 / Math.PI;
        else if (R.mode === "arc" && R.R) {
          const Ze = We / R.R;
          Math.abs(Ze) > R.limit && (on = !0), Ue = R.R * Math.sin(Ze), at = R.sign * (R.R * (1 - Math.cos(Ze)) - R.shift), bt = R.sign * Ze * 180 / Math.PI;
        }
        Sn = mt ? Xt : Math.abs(Ue);
      }
      if (ke && !on) {
        const We = gt((Ue + me) / Math.max(1, ee), 0, 1), Xt = Tf(gt((Te - We * Yd) / Qd, 0, 1));
        Mt *= Xt, at += (1 - Xt) * 14;
      }
      if (yt && !on && Sn < He && (He = Sn, Pe = Be), !Ie) continue;
      const Vn = Ue - dt, Gn = on ? "" : `${Q.vertical ? `translate3d(${at.toFixed(2)}px, ${Vn.toFixed(2)}px, 0px)` : `translate3d(${Vn.toFixed(2)}px, ${at.toFixed(2)}px, 0px)`}${bt ? ` rotate(${(Q.vertical ? -bt : bt).toFixed(2)}deg)` : ""}`;
      if (F(Be, "t", "transform", Gn, Be.el), F(Be, "o", "opacity", on ? "0" : Mt > 0.999 ? "" : Mt.toFixed(3), Be.el), F(Be, "v", "visibility", on ? "hidden" : "", Be.el), F(Be, "z", "zIndex", Zt, Be.el), Be.content && F(Be, "s", "transform", Math.abs(Et - 1) < 5e-4 ? "" : `scale(${Et.toFixed(4)})`, Be.content), Be.tip) {
        const We = (Et - 1) * Be.cross / 2;
        F(
          Be,
          "p",
          "transform",
          Math.abs(We) < 0.05 ? "" : Q.vertical ? `translateX(${We.toFixed(2)}px)` : `translateY(${We.toFixed(2)}px)`,
          Be.tip
        );
      }
    }
    const tt = Pe && He < Math.max(Pe.size, l.pitch) / 2 + 1 ? Pe : null;
    tt !== l.active && ((ft = l.active) == null || ft.el.removeAttribute("data-active"), tt == null || tt.el.setAttribute("data-active", ""), l.active = tt);
  }, J = (O) => {
    var mt, yt;
    if (l.raf = 0, l.destroyed || !l.geo || l.period <= 0) return;
    const Q = o.current, R = l.last ? gt((O - l.last) / 1e3, 0, 0.1) : 0;
    l.last = O;
    const ee = l.period;
    let me = !1;
    l.introStart === -1 && !l.introDone && l.visible && (Q.intro && !l.reduced ? l.introStart = O : l.introDone = !0, i.removeAttribute("data-intro")), l.introStart >= 0 && ((O - l.introStart) / 1e3 >= Qd + Yd ? (l.introStart = -2, l.introDone = !0) : me = !0);
    const Ee = Math.sign(Q.speed) || 1, fe = l.focused || l.hovered && Q.hoverValue !== void 0, ke = l.focused ? 0 : Q.hoverValue ?? 0;
    let Te = l.reduced ? 0 : fe ? ke * Ee * Q.dirSign : Q.speed * Q.dirSign;
    if (Q.scrollBoost > 0 && !l.reduced && (l.scrollVel *= Math.exp(-R / 0.18), Math.abs(l.scrollVel) > 1 && (me = !0), Te += gt(l.scrollVel * Q.scrollBoost, -3e3, 3e3) * Ee * Q.dirSign), (mt = l.drag) != null && mt.active)
      me = !0;
    else if (l.seek)
      l.seek.t = Math.min(1, l.seek.t + R / l.seek.dur), l.offset = l.seek.from + l.seek.delta * Jd(l.seek.t), l.velocity = 0, l.seek.t >= 1 && (l.seek = null), me = !0;
    else if (l.move)
      l.move.t = Math.min(1, l.move.t + R / l.move.dur), l.offset = l.move.from + l.move.delta * Jd(l.move.t), l.velocity = 0, me = !0, l.move.t >= 1 && (l.move = null, l.hold = N(fe ? ke : Q.speed).hold);
    else if (Q.step && !l.reduced) {
      const Ie = fe ? ke : Q.speed;
      if (l.velocity = 0, Ie && (me = !0, l.hold -= R, l.hold <= 0)) {
        const Pe = Math.sign(Ie) * Q.dirSign;
        y(T(l.offset, Pe), N(Ie).move);
      }
    } else {
      const Ie = l.glide ? Nf : Pf;
      l.velocity += (Te - l.velocity) * (1 - Math.exp(-R / Ie)), l.glide && Math.abs(l.velocity - Te) < 2 && (l.glide = !1), Math.abs(l.velocity - Te) < 0.01 && (l.velocity = Te), l.offset += l.velocity * R, (l.velocity !== 0 || Te !== 0) && (me = !0);
    }
    if (!l.focused && !l.seek && !((yt = l.drag) != null && yt.active)) {
      const Ie = (l.offset % ee + ee) % ee;
      l.move && (l.move.from += Ie - l.offset), l.offset = Ie;
    }
    const Re = Q.magnify > 0 && l.pointerInside && !l.reduced ? 1 : 0;
    l.mag !== Re && (l.mag += (Re - l.mag) * (1 - Math.exp(-R / (Re ? 0.12 : 0.25))), Math.abs(Re - l.mag) < 2e-3 && (l.mag = Re), me = !0);
    const Oe = l.mag > 0 ? x() : null;
    if (Oe !== null) {
      l.magReady || (l.magU = Oe, l.magReady = !0);
      const Ie = l.magU + (Oe - l.magU) * (1 - Math.exp(-R / 0.06));
      Math.abs(Ie - Oe) > 0.05 && (me = !0), l.magU = Math.abs(Ie - Oe) > 0.05 ? Ie : Oe;
    } else l.mag === 0 && (l.magReady = !1);
    q(O), me && l.visible && !l.destroyed && (l.raf = requestAnimationFrame(J));
  }, w = () => {
    l.raf || l.destroyed || !l.visible || (l.last = 0, l.raf = requestAnimationFrame(J));
  }, E = (O) => {
    const Q = i.getBoundingClientRect(), R = i.offsetWidth && Q.width / i.offsetWidth || 1;
    return [(O.clientX - Q.left) / R, (O.clientY - Q.top) / R];
  }, M = () => {
    const O = l.geo;
    if (!O) return 1;
    if (O.mode === "orbit") return O.C / (2 * Math.PI * O.R * O.pf);
    const Q = x();
    if (Q === null || O.focus <= 0) return 1;
    const R = Q / O.focusSigma;
    return 1 / (1 + O.focus * Math.exp(-R * R));
  }, _ = (O) => {
    l.hovered = !0, O.pointerType !== "touch" && (l.pointerInside = !0, l.pointer = E(O)), w();
  }, L = () => {
    l.hovered = !1, l.pointerInside = !1, w();
  }, C = (O) => {
    if (l.pressedAt = performance.now(), !o.current.draggable || O.pointerType === "mouse" && O.button !== 0) return;
    const [Q, R] = E(O);
    O.pointerType !== "touch" && (l.pointer = [Q, R]), l.drag = { id: O.pointerId, x: Q, y: R, active: !1, samples: [], scale: M(), anchor: 0, offset: 0 };
  }, B = (O) => {
    const Q = o.current;
    O.pointerType !== "touch" && (l.pointer = E(O), l.pointerInside = !0);
    const R = l.drag;
    if (R && O.pointerId === R.id) {
      const [ee, me] = E(O), Ee = Q.vertical ? me - R.y : ee - R.x, fe = Q.vertical ? ee - R.x : me - R.y;
      if (!R.active) {
        if (Math.abs(Ee) < jf) return w();
        if (Math.abs(fe) > Math.abs(Ee))
          return l.drag = null, w();
        R.active = !0, R.anchor = Ee, R.offset = l.offset, l.move = null, l.seek = null, l.glide = !1, l.velocity = 0;
        try {
          i.setPointerCapture(O.pointerId);
        } catch {
        }
        i.setAttribute("data-dragging", "");
      }
      const ke = R.offset - (Ee - R.anchor) * R.scale, Te = l.period || 1;
      l.offset = (ke % Te + Te) % Te, R.offset += l.offset - ke;
      const Re = performance.now();
      for (R.samples.push([Re, Ee]); R.samples.length > 2 && Re - R.samples[0][0] > 100; ) R.samples.shift();
    }
    w();
  }, V = (O, Q) => {
    const R = l.drag;
    if (!R || O.pointerId !== R.id || (l.drag = null, !R.active)) return;
    i.removeAttribute("data-dragging");
    try {
      i.releasePointerCapture(O.pointerId);
    } catch {
    }
    const ee = o.current, me = performance.now();
    l.suppressUntil = me + 400;
    let Ee = 0;
    const fe = R.samples;
    if (!Q && fe.length > 1) {
      const [ke, Te] = fe[0], [Re, Oe] = fe[fe.length - 1];
      Re > ke && me - Re < 80 && (Ee = gt(-(Oe - Te) / (Re - ke) * 1e3 * R.scale, -Kd, Kd));
    }
    if (ee.step && !l.reduced) {
      const ke = v(l.offset + Ee * 0.35);
      y(ke, gt(0.3 + Math.abs(ke - l.offset) / 1800, 0.3, 0.8)), l.velocity = 0;
    } else
      l.velocity = Ee, l.glide = Math.abs(Ee) > 30;
    w();
  }, P = (O) => V(O, !1), te = (O) => V(O, !0), re = (O) => {
    performance.now() < l.suppressUntil && (O.preventDefault(), O.stopPropagation(), l.suppressUntil = 0);
  }, b = (O) => {
    o.current.draggable && O.preventDefault();
  }, K = (O) => {
    const Q = O.target;
    if (performance.now() - l.pressedAt < 800) return;
    l.focused = !0;
    const R = l.items.find((ee) => ee.el.contains(Q));
    if (R && l.geo) {
      const ee = -l.offset - l.geo.lead + R.center - l.length / 2, me = l.geo.mode === "orbit" ? 1 : Math.max(0, l.length / 2 - R.size);
      Math.abs(ee) > me && (l.move = null, l.seek = { from: l.offset, delta: ee, t: 0, dur: gt(0.35 + Math.abs(ee) / 2e3, 0.35, 0.8) });
    }
    w();
  }, z = (O) => {
    i.contains(O.relatedTarget) || (l.focused = !1, w());
  }, H = () => {
    (i.scrollLeft || i.scrollTop) && (i.scrollLeft = 0, i.scrollTop = 0);
  }, ne = () => {
    const O = performance.now(), Q = window.scrollY;
    if (l.scrollT && O > l.scrollT) {
      const R = (Q - l.scrollY) / (O - l.scrollT) * 1e3;
      l.scrollVel += (gt(R, -6e3, 6e3) - l.scrollVel) * 0.5;
    }
    l.scrollY = Q, l.scrollT = O, o.current.scrollBoost > 0 && w();
  }, W = () => {
    l.reduced = !!(f != null && f.matches), w();
  };
  i.addEventListener("pointerenter", _), i.addEventListener("pointerleave", L), i.addEventListener("pointerdown", C), i.addEventListener("pointermove", B), i.addEventListener("pointerup", P), i.addEventListener("pointercancel", te), i.addEventListener("lostpointercapture", te), i.addEventListener("click", re, !0), i.addEventListener("dragstart", b), i.addEventListener("focusin", K), i.addEventListener("focusout", z), i.addEventListener("scroll", H), window.addEventListener("scroll", ne, { passive: !0 }), (ve = f == null ? void 0 : f.addEventListener) == null || ve.call(f, "change", W);
  let ae = null;
  const Z = /* @__PURE__ */ new Set(), $ = () => {
    if (g(), h(), ae) {
      const O = u.children[0];
      for (const Q of [i, O])
        Q && !Z.has(Q) && (ae.observe(Q), Z.add(Q));
    }
    l.last = 0, l.raf && cancelAnimationFrame(l.raf), l.raf = 0, l.geo && l.period > 0 && J(performance.now());
  };
  typeof ResizeObserver < "u" ? ae = new ResizeObserver(() => {
    h(), l.geo && l.period > 0 && q(performance.now()), w();
  }) : window.addEventListener("resize", $);
  let A = null;
  typeof IntersectionObserver < "u" && (A = new IntersectionObserver(
    (O) => {
      const Q = O[O.length - 1];
      l.visible = Q.isIntersecting, l.visible && w();
    },
    { threshold: 0.1 }
  ), A.observe(i));
  const he = () => {
    document.hidden || w();
  };
  return document.addEventListener("visibilitychange", he), { refresh: $, wake: w, destroy: () => {
    var O;
    l.destroyed = !0, l.raf && cancelAnimationFrame(l.raf), i.removeEventListener("pointerenter", _), i.removeEventListener("pointerleave", L), i.removeEventListener("pointerdown", C), i.removeEventListener("pointermove", B), i.removeEventListener("pointerup", P), i.removeEventListener("pointercancel", te), i.removeEventListener("lostpointercapture", te), i.removeEventListener("click", re, !0), i.removeEventListener("dragstart", b), i.removeEventListener("focusin", K), i.removeEventListener("focusout", z), i.removeEventListener("scroll", H), window.removeEventListener("scroll", ne), window.removeEventListener("resize", $), document.removeEventListener("visibilitychange", he), (O = f == null ? void 0 : f.removeEventListener) == null || O.call(f, "change", W), ae == null || ae.disconnect(), A == null || A.disconnect();
  }, state: l };
}, Au = ue.memo(
  ({
    logos: i,
    speed: u = 120,
    direction: o = "left",
    width: m = "100%",
    logoHeight: f = 28,
    gap: l = 32,
    pauseOnHover: g,
    hoverSpeed: I,
    fadeOut: k = !0,
    fadeOutWidth: h = 0.12,
    scaleOnHover: x = !1,
    layout: T = "line",
    bend: v = 0.5,
    focus: y = 0,
    magnify: N = 0,
    tiltX: F = 0,
    tiltY: q = 0,
    step: J = !1,
    muted: w = 0,
    labels: E = "none",
    draggable: M = !0,
    scrollBoost: _ = 0,
    intro: L = !0,
    renderItem: C,
    ariaLabel: B = "Partner logos",
    className: V,
    style: P
  }) => {
    const te = ue.useRef(null), re = ue.useRef(null), b = ue.useRef(null), [{ copies: K, primary: z }, H] = ue.useState({ copies: 3, primary: 1 }), [ne] = ue.useState(L), W = o === "up" || o === "down", ae = ue.useRef(null);
    ae.current = {
      speed: u,
      dirSign: (W ? o === "up" : o !== "right") ? 1 : -1,
      hoverValue: I !== void 0 ? I : g === !1 ? void 0 : 0,
      vertical: W,
      layout: T,
      bend: v,
      focus: y,
      magnify: N,
      tiltX: F,
      tiltY: q,
      step: J,
      draggable: M,
      scrollBoost: _,
      intro: L,
      scaleOnHover: x,
      labels: E,
      links: i.some((ve) => ve.href)
    }, Gd(() => {
      const ve = Rf(te.current, re.current, ae, H);
      return b.current = ve, () => {
        ve.destroy(), b.current = null;
      };
    }, []), Gd(() => {
      var ve;
      (ve = b.current) == null || ve.refresh();
    }, [
      K,
      z,
      i,
      W,
      f,
      l,
      E,
      T,
      v,
      y,
      N,
      F,
      q,
      x
    ]), ue.useEffect(() => {
      var ve;
      (ve = b.current) == null || ve.wake();
    });
    const Z = ue.useMemo(
      () => Array.from({ length: K }, (ve, O) => {
        const Q = O === z;
        return /* @__PURE__ */ d.jsx("ul", { className: "logoloop__list", role: "list", "aria-hidden": Q ? void 0 : !0, children: i.map((R, ee) => {
          const me = `${O}-${ee}`, Ee = "node" in R, fe = C ? C(R, me) : Ee ? /* @__PURE__ */ d.jsx("span", { className: "logoloop__node", "aria-hidden": !!R.href && !R.ariaLabel, children: R.node }) : /* @__PURE__ */ d.jsx(
            "img",
            {
              src: R.src,
              srcSet: R.srcSet,
              sizes: R.sizes,
              width: R.width,
              height: R.height,
              alt: R.alt ?? "",
              title: R.title,
              loading: "eager",
              decoding: "async",
              draggable: !1,
              onLoad: () => {
                var Oe;
                return (Oe = b.current) == null ? void 0 : Oe.refresh();
              }
            }
          ), ke = (E === "inline" || E === "below") && R.title ? R.title : null, Te = /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
            fe,
            ke && /* @__PURE__ */ d.jsx("span", { className: "logoloop__label", "aria-hidden": !Ee && !!R.alt, children: ke })
          ] }), Re = Ee ? R.ariaLabel ?? R.title : R.alt ?? R.title;
          return /* @__PURE__ */ d.jsxs(
            "li",
            {
              className: "logoloop__item",
              role: "listitem",
              "data-color": R.hoverColor ? "" : void 0,
              style: R.hoverColor ? { "--logoloop-item-color": R.hoverColor } : void 0,
              children: [
                R.href ? /* @__PURE__ */ d.jsx(
                  "a",
                  {
                    className: "logoloop__content",
                    href: R.href,
                    "data-link": R.spa ? "" : void 0,
                    "aria-label": Re || "logo link",
                    target: R.spa ? void 0 : "_blank",
                    rel: R.spa ? void 0 : "noreferrer noopener",
                    draggable: !1,
                    tabIndex: Q ? void 0 : -1,
                    children: Te
                  }
                ) : /* @__PURE__ */ d.jsx("div", { className: "logoloop__content", children: Te }),
                E === "hover" && R.title && /* @__PURE__ */ d.jsx("span", { className: "logoloop__tip", "aria-hidden": "true", children: R.title })
              ]
            },
            me
          );
        }) }, O);
      }),
      [K, z, i, C, E]
    ), $ = k ? If(h, W) : void 0, A = gt(w, 0, 1), he = {
      width: W ? Xo(m) === "100%" ? void 0 : Xo(m) : Xo(m) ?? "100%",
      "--logoloop-gap": `${l}px`,
      "--logoloop-logoHeight": `${f}px`,
      ...A > 0 && {
        "--logoloop-gray": Math.min(1, A * 2).toFixed(3),
        "--logoloop-dim": (1 - A * 0.6).toFixed(3)
      },
      ...$ && { WebkitMaskImage: $, maskImage: $ },
      ...P
    }, pe = [
      "logoloop",
      W ? "logoloop--vertical" : "logoloop--horizontal",
      x && "logoloop--scale-hover",
      V
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ d.jsx(
      "div",
      {
        ref: te,
        className: pe,
        style: he,
        role: "region",
        "aria-label": B,
        "data-intro": ne ? "" : void 0,
        "data-draggable": M ? "" : void 0,
        "data-muted": A > 0 ? "" : void 0,
        "data-labels": E !== "none" ? E : void 0,
        children: /* @__PURE__ */ d.jsx("div", { className: "logoloop__track", ref: re, children: Z })
      }
    );
  }
);
Au.displayName = "LogoLoop";
const Of = [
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
function Df() {
  return /* @__PURE__ */ d.jsxs("div", { className: "brand-loop-strip", "aria-label": "Featured motorcycle marques", children: [
    /* @__PURE__ */ d.jsxs("div", { className: "brand-loop-header", children: [
      /* @__PURE__ */ d.jsxs("span", { className: "eyebrow-label", children: [
        /* @__PURE__ */ d.jsx("span", { className: "status-dot" }),
        "Marques & Engineering Partners"
      ] }),
      /* @__PURE__ */ d.jsx("span", { className: "small-text muted", children: "Select any brand to filter verified motorcycles" })
    ] }),
    /* @__PURE__ */ d.jsx(
      Au,
      {
        logos: Of,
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
function Bf(i) {
  const u = String(i.make || "").toUpperCase(), o = String(i.model || "").toUpperCase();
  return u.includes("KTM") || o.includes("DUKE") ? "DUKE" : o.includes("TRIPLE") ? "TRIPLE" : o.includes("CLASSIC") ? "CLASSIC" : o.includes("R15") ? "RACING" : o.split(/\s+/)[0] || "MOTO";
}
const qf = [
  { make: "ktm", model: "390 duke" },
  { make: "royal enfield", model: "classic 350" },
  { make: "triumph", model: "street triple 765" },
  { make: "yamaha", model: "yzf-r15m" }
];
function Ru(i) {
  if (!i.length) return [];
  const u = [], o = /* @__PURE__ */ new Set();
  for (const m of qf) {
    const f = i.find((l) => {
      var k, h;
      if (o.has(l.id)) return !1;
      const g = String(((k = l.vehicle) == null ? void 0 : k.make) || "").toLowerCase(), I = String(((h = l.vehicle) == null ? void 0 : h.model) || "").toLowerCase();
      return g.includes(m.make) && I.includes(m.model);
    });
    f && (u.push(f), o.add(f.id));
  }
  return u;
}
function Ff(i) {
  if (!i.length) return [];
  const u = Ru(i);
  if (u.length >= 4) return u.slice(0, 4);
  const o = new Set(u.map((f) => f.id)), m = i.filter((f) => !o.has(f.id));
  return [...u, ...m].slice(0, 4);
}
async function zf(i) {
  var K, z;
  const u = ge.publicSettings.platform_title || "AutoSphere Moto";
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
          <p>4 flagship motorcycles across naked streetfighters, supersports, and classic cruisers. Select up to 3 bikes to compare side-by-side.</p>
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
  let o = [], m = [], f = 0, l = "all", g = "";
  const I = document.getElementById("hero-kicker"), k = document.getElementById("hero-bgword"), h = document.getElementById("hero-bike-stage"), x = document.getElementById("hero-caption"), T = document.getElementById("hero-step-list"), v = document.getElementById("hero-fab-link"), y = document.getElementById("hero-rail-compare"), N = document.getElementById("hero-rail-fav"), F = document.getElementById("home-bikes-grid"), q = document.getElementById("home-lineup-more"), J = document.getElementById("lineup-count"), w = document.getElementById("hs-q"), E = document.getElementById("hs-clear-btn"), M = document.getElementById("home-cmp-btn"), _ = document.getElementById("home-quick-compare"), L = () => {
    const H = Yt().length;
    if (M && (M.textContent = `Compare Bikes (${H}) →`), m[f]) {
      const ne = m[f].id, W = Yt().includes(ne);
      y && (y.classList.toggle("active", W), y.setAttribute("aria-pressed", String(W)), y.textContent = W ? "✓" : "+");
      const ae = document.getElementById("hero-inline-compare");
      ae && (ae.textContent = W ? "✓ In Comparison" : "+ Compare");
    }
  }, C = () => {
    if (!i.isConnected) {
      window.removeEventListener("autosphere:compare-change", C);
      return;
    }
    L();
  };
  window.addEventListener("autosphere:compare-change", C);
  const B = (H) => {
    var he, pe, ve;
    if (!m.length) return;
    f = (H + m.length) % m.length;
    const ne = m[f], W = ne.vehicle, ae = (pe = (he = ne.gallery) == null ? void 0 : he[0]) == null ? void 0 : pe.url;
    I.textContent = W.make.toUpperCase(), k.textContent = Bf(W), h.innerHTML = ae ? `<img src="${c(ae)}" alt="${c(W.year + " " + W.make + " " + W.model)}" fetchpriority="${f === 0 ? "high" : "auto"}" decoding="async" style="object-fit:contain;width:100%;height:100%;background:transparent;" />` : Nr(), h.classList.add("is-3d"), h.style.setProperty("--hero-rotate-y", "0deg"), h.style.setProperty("--hero-rotate-x", "0deg"), h.onpointermove = (O) => {
      if (O.pointerType === "touch") return;
      const Q = h.getBoundingClientRect(), R = ((O.clientX - Q.left) / Q.width - 0.5) * 2, ee = ((O.clientY - Q.top) / Q.height - 0.5) * 2;
      h.style.setProperty("--hero-rotate-y", `${R * 8}deg`), h.style.setProperty("--hero-rotate-x", `${ee * -5}deg`);
    }, h.onpointerleave = () => {
      h.style.setProperty("--hero-rotate-y", "0deg"), h.style.setProperty("--hero-rotate-x", "0deg");
    }, h.ondblclick = () => {
      h.style.setProperty("--hero-rotate-y", "0deg"), h.style.setProperty("--hero-rotate-x", "0deg");
    };
    const Z = () => {
      window.appNavigate && window.appNavigate(`/listings/${ne.id}`);
    };
    h.onclick = Z, h.setAttribute("role", "button"), h.setAttribute("tabindex", "0"), h.setAttribute("aria-label", `Inspect ${W.year} ${W.make} ${W.model}`), h.onkeydown = (O) => {
      (O.key === "Enter" || O.key === " ") && (O.preventDefault(), Z());
    };
    const $ = Yt().includes(ne.id), A = il().includes(ne.id);
    x.innerHTML = `
      <h1 class="moto-hero-model-line">${c(`${W.make} ${W.model}`.toUpperCase())}</h1>
      <div class="moto-hero-sub-meta">
        <span class="moto-hero-price">${be(ne.asking_price)} · ${c(W.year)} · ${jt(W.odometer_km)}</span>
        ${ne.approved_inspection ? ze(`PPI ${ne.approved_inspection.recommendation}`, "success", "✓") : ""}
        <a href="/listings/${ne.id}" data-link class="btn btn-primary btn-sm">Inspect Bike →</a>
        <button type="button" id="hero-inline-compare" class="btn btn-secondary btn-sm">${$ ? "✓ In Comparison" : "+ Compare"}</button>
      </div>
    `, (ve = document.getElementById("hero-inline-compare")) == null || ve.addEventListener("click", () => {
      const O = is(ne.id);
      if (O.limitHit) {
        X(`Compare up to ${aa} motorcycles at once.`, "error");
        return;
      }
      ss(document), L(), document.getElementById("hero-inline-compare").textContent = O.selected ? "✓ In Comparison" : "+ Compare";
    }), v && v.setAttribute("href", `/listings/${ne.id}`), y && (y.classList.toggle("active", $), y.setAttribute("aria-pressed", String($)), y.textContent = $ ? "✓" : "+"), N && (N.classList.toggle("active", A), N.setAttribute("aria-pressed", String(A))), T.querySelectorAll(".hero-step-num").forEach((O, Q) => {
      const R = Q === f;
      O.classList.toggle("active", R), O.setAttribute("aria-selected", String(R));
    });
  };
  y == null || y.addEventListener("click", () => {
    const H = m[f];
    if (!H) return;
    if (is(H.id).limitHit) {
      X(`Compare up to ${aa} motorcycles at once.`, "error");
      return;
    }
    ss(document), L();
  }), N == null || N.addEventListener("click", () => {
    const H = m[f];
    if (!H) return;
    const ne = Su(H.id);
    N.classList.toggle("active", ne), N.setAttribute("aria-pressed", String(ne)), X(ne ? "Saved motorcycle to favorites." : "Removed from favorites.", "info");
  }), (K = document.getElementById("hero-prev-btn")) == null || K.addEventListener("click", () => B(f - 1)), (z = document.getElementById("hero-next-btn")) == null || z.addEventListener("click", () => B(f + 1));
  const V = 4, P = () => {
    const H = !!(g.trim() || l !== "all");
    E.hidden = !H;
    const ne = g.trim().toLowerCase(), W = o.filter((Z) => {
      var A;
      const $ = Z.vehicle;
      return !(l === "ppi" && !Z.approved_inspection || l === "under_250k" && Number(Z.asking_price) > 25e4 || ne && !`${$.year} ${$.make} ${$.model} ${$.variant || ""} ${$.city || ""} ${$.engine_spec || ""} ${((A = Z.seller) == null ? void 0 : A.display_name) || ""}`.toLowerCase().includes(ne));
    });
    let ae;
    if (H)
      ae = W.slice(0, V);
    else {
      const Z = Ru(W);
      if (Z.length >= V)
        ae = Z.slice(0, V);
      else {
        const $ = new Set(Z.map((he) => he.id)), A = W.filter((he) => !$.has(he.id));
        ae = [...Z, ...A].slice(0, V);
      }
    }
    if (J && (J.textContent = W.length > V ? `Featured ${ae.length} of ${W.length} motorcycles` : `${ae.length} motorcycle${ae.length === 1 ? "" : "s"}`), !ae.length) {
      F.innerHTML = `<div style="grid-column:1/-1;">${qt(
        "No matching motorcycles",
        "Try resetting filters or evaluate an external motorcycle directly.",
        '<a href="/vehicle-want" data-link class="btn btn-primary btn-sm">Evaluate External Bike →</a>'
      )}</div>`, q && (q.hidden = !0);
      return;
    }
    if (F.innerHTML = ae.map((Z) => sl(Z, { highlightQuery: g.trim() })).join(""), ll(F), ol(F), q)
      if (W.length > V) {
        const Z = g.trim() ? `/bikes?q=${encodeURIComponent(g.trim())}` : "/bikes";
        q.hidden = !1, q.innerHTML = `
          <span class="small-text muted">Showing the top ${ae.length} flagship matches out of ${W.length} approved motorcycles.</span>
          <a href="${Z}" data-link class="btn btn-secondary btn-sm">Explore All ${W.length} Motorcycles →</a>
        `;
      } else
        q.hidden = !0, q.innerHTML = "";
  };
  let te = null;
  w.addEventListener("input", (H) => {
    g = H.target.value, clearTimeout(te), te = setTimeout(P, 60);
  }), i.querySelectorAll("[data-chip]").forEach((H) => {
    H.addEventListener("click", () => {
      l = H.dataset.chip, i.querySelectorAll("[data-chip]").forEach((ne) => {
        ne.setAttribute("aria-pressed", ne.dataset.chip === l ? "true" : "false");
      }), P();
    });
  }), E.addEventListener("click", () => {
    g = "", l = "all", w.value = "", i.querySelectorAll("[data-chip]").forEach((H) => {
      H.setAttribute("aria-pressed", H.dataset.chip === "all" ? "true" : "false");
    }), P();
  });
  const re = () => {
    if (o.length < 2) {
      _.innerHTML = qt(
        "Need at least 2 motorcycles for comparison",
        "Seed demo listings or add a second motorcycle listing to compare specs side-by-side."
      );
      return;
    }
    let H = o[0].id, ne = o[1].id;
    const W = o.find(($) => String($.vehicle.make).toLowerCase().includes("ktm")), ae = o.find(($) => String($.vehicle.make).toLowerCase().includes("triumph"));
    W && ae && (H = W.id, ne = ae.id);
    const Z = () => {
      var Q, R, ee, me, Ee, fe;
      const $ = o.find((ke) => ke.id === Number(H)) || o[0], A = o.find((ke) => ke.id === Number(ne)) || o[1] || o[0], he = Math.min(Number($.asking_price), Number(A.asking_price)), pe = Math.min(Number($.vehicle.odometer_km), Number(A.vehicle.odometer_km)), ve = (/* @__PURE__ */ new Set([Number($.asking_price), Number(A.asking_price)])).size > 1, O = (/* @__PURE__ */ new Set([Number($.vehicle.odometer_km), Number(A.vehicle.odometer_km)])).size > 1;
      _.innerHTML = `
        <div class="grid grid-2" style="margin-bottom:18px;">
          <div class="field">
            <label for="qc-bike-a">Motorcycle A</label>
            <select id="qc-bike-a">
              ${o.map((ke) => `<option value="${ke.id}" ${ke.id === $.id ? "selected" : ""}>${c(ke.vehicle.year)} ${c(ke.vehicle.make)} ${c(ke.vehicle.model)} (${be(ke.asking_price)})</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="qc-bike-b">Motorcycle B</label>
            <select id="qc-bike-b">
              ${o.map((ke) => `<option value="${ke.id}" ${ke.id === A.id ? "selected" : ""}>${c(ke.vehicle.year)} ${c(ke.vehicle.make)} ${c(ke.vehicle.model)} (${be(ke.asking_price)})</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="compare-matrix-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th class="cmp-metric-col">Metric</th>
                <th class="compare-bike-head">
                  <div class="compare-bike-photo">${(R = (Q = $.gallery) == null ? void 0 : Q[0]) != null && R.url ? `<img src="${c($.gallery[0].url)}" alt="${c($.vehicle.model)}" />` : Nr()}</div>
                  <strong>${c($.vehicle.make)} ${c($.vehicle.model)}</strong>
                </th>
                <th class="compare-bike-head">
                  <div class="compare-bike-photo">${(me = (ee = A.gallery) == null ? void 0 : ee[0]) != null && me.url ? `<img src="${c(A.gallery[0].url)}" alt="${c(A.vehicle.model)}" />` : Nr()}</div>
                  <strong>${c(A.vehicle.make)} ${c(A.vehicle.model)}</strong>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Asking Price</td>
                <td class="tabular"><strong>${be($.asking_price)}</strong>${ve && Number($.asking_price) === he ? '<span class="cmp-winner">Lower</span>' : ""}</td>
                <td class="tabular"><strong>${be(A.asking_price)}</strong>${ve && Number(A.asking_price) === he ? '<span class="cmp-winner">Lower</span>' : ""}</td>
              </tr>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Year &amp; Odometer</td>
                <td class="tabular">${c($.vehicle.year)} · ${jt($.vehicle.odometer_km)}${O && Number($.vehicle.odometer_km) === pe ? '<span class="cmp-winner">Less Km</span>' : ""}</td>
                <td class="tabular">${c(A.vehicle.year)} · ${jt(A.vehicle.odometer_km)}${O && Number(A.vehicle.odometer_km) === pe ? '<span class="cmp-winner">Less Km</span>' : ""}</td>
              </tr>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Engine / Spec</td>
                <td>${c($.vehicle.engine_spec || $.vehicle.fuel_type)}</td>
                <td>${c(A.vehicle.engine_spec || A.vehicle.fuel_type)}</td>
              </tr>
              <tr>
                <td class="cmp-metric-col">PPI Status</td>
                <td>${$.approved_inspection ? ze(`PPI ${$.approved_inspection.recommendation}`, "success", "✓") : '<span class="muted">Not inspected</span>'}</td>
                <td>${A.approved_inspection ? ze(`PPI ${A.approved_inspection.recommendation}`, "success", "✓") : '<span class="muted">Not inspected</span>'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="flex-between" style="margin-top:16px;">
          <span class="small-text muted">Need 3 motorcycles, completeness scores, and difference highlighting?</span>
          <a href="/compare?ids=${$.id},${A.id}" data-link class="btn btn-primary btn-sm">Open Full Comparison Matrix →</a>
        </div>
      `, (Ee = document.getElementById("qc-bike-a")) == null || Ee.addEventListener("change", (ke) => {
        H = Number(ke.target.value), Z();
      }), (fe = document.getElementById("qc-bike-b")) == null || fe.addEventListener("change", (ke) => {
        ne = Number(ke.target.value), Z();
      });
    };
    Z();
  }, b = document.getElementById("home-brand-loop-host");
  b && ls(b, Wa.createElement(Df));
  try {
    if (o = (await ie("/api/listings?category=bike&page_size=50")).items || [], !o.length) {
      I.textContent = "AUTOSPHERE", k.textContent = "MOTO", h.innerHTML = Nr(), F.innerHTML = `<div style="grid-column:1/-1;">${qt(
        "No approved motorcycles yet",
        "Sign in as a seller or admin to publish verified motorcycle listings.",
        '<a href="/account" data-link class="btn btn-primary btn-sm">Account &amp; Sign In →</a>'
      )}</div>`, _.innerHTML = qt("No motorcycles loaded", "Add verified listings to compare motorcycles.");
      return;
    }
    m = Ff(o), T.innerHTML = m.map(
      (ne, W) => `
        <button
          type="button"
          class="hero-step-num${W === 0 ? " active" : ""}"
          data-hero-idx="${W}"
          role="tab"
          aria-selected="${W === 0 ? "true" : "false"}"
          title="${c(ne.vehicle.make + " " + ne.vehicle.model)}"
        >0${W + 1}</button>`
    ).join(""), T.querySelectorAll("[data-hero-idx]").forEach((ne) => {
      ne.addEventListener("click", () => B(Number(ne.dataset.heroIdx)));
    }), B(0), P(), re(), L();
  } catch (H) {
    F.innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${c(H.message)}</div>`;
  }
}
const Hf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderHome: zf
}, Symbol.toStringTag, { value: "Module" })), rl = typeof window > "u" ? ue.useEffect : ue.useLayoutEffect, Uf = {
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
}, nu = { dark: [255, 90, 0], light: [24, 24, 27] }, Wf = 150, Vf = 200, ru = 80, au = 5, iu = 5, Gf = [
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
], hr = (i, u, o) => Math.min(o, Math.max(u, i)), Ct = (i) => i, su = (i) => {
  if (!i) return null;
  const u = String(i).trim(), o = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(u);
  if (o) {
    const f = o[1].length === 3 ? o[1].replace(/./g, (l) => l + l) : o[1];
    return [0, 2, 4].map((l) => parseInt(f.slice(l, l + 2), 16));
  }
  const m = u.match(/[\d.]+/g);
  return m && m.length >= 3 && /^(rgba?\(|[\d.\s,]+$)/i.test(u) ? m.slice(0, 3).map((f) => hr(Math.round(parseFloat(f)), 0, 255)) : null;
}, Kf = (i) => {
  const [u, o, m] = i.map((f) => f / 255);
  return 0.2126 * u + 0.7152 * o + 0.0722 * m > 0.55 ? "#121016" : "#ffffff";
}, An = [3.1, 3.8, 3.5, 4.9, 4.4, 5.8, 5.3, 6.9, 6.5, 8.2, 9.4, 12.4], Qf = (i, u, o) => {
  const l = Math.min(...i) * 0.7, g = Math.max(...i), I = i.map((N, F) => [
    F / (i.length - 1) * u,
    6 + (1 - (N - l) / (g - l)) * (o - 6 - 2)
  ]), k = I.length, h = [];
  for (let N = 0; N < k - 1; N++)
    h.push((I[N + 1][1] - I[N][1]) / (I[N + 1][0] - I[N][0]));
  const x = I.map((N, F) => F === 0 ? h[0] : F === k - 1 ? h[k - 2] : h[F - 1] * h[F] > 0 ? (h[F - 1] + h[F]) / 2 : 0);
  for (let N = 0; N < k - 1; N++) {
    if (h[N] === 0) {
      x[N] = 0, x[N + 1] = 0;
      continue;
    }
    const F = x[N] / h[N], q = x[N + 1] / h[N], J = F * F + q * q;
    if (J > 9) {
      const w = 3 / Math.sqrt(J);
      x[N] = w * F * h[N], x[N + 1] = w * q * h[N];
    }
  }
  let T = `M${I[0][0].toFixed(2)},${I[0][1].toFixed(2)}`;
  const v = [];
  for (let N = 0; N < k - 1; N++) {
    const [F, q] = I[N], [J, w] = I[N + 1], E = (J - F) / 3, M = [F + E, q + x[N] * E], _ = [J - E, w - x[N + 1] * E];
    T += ` C${M[0].toFixed(2)},${M[1].toFixed(2)} ${_[0].toFixed(2)},${_[1].toFixed(2)} ${J.toFixed(2)},${w.toFixed(2)}`;
    for (let L = 0; L < 12; L++) {
      const C = L / 12, B = 1 - C;
      v.push([
        B * B * B * F + 3 * B * B * C * M[0] + 3 * B * C * C * _[0] + C * C * C * J,
        B * B * B * q + 3 * B * B * C * M[1] + 3 * B * C * C * _[1] + C * C * C * w
      ]);
    }
  }
  v.push(I[k - 1]);
  const y = `${T} L${u.toFixed(2)},${o.toFixed(2)} L0,${o.toFixed(2)} Z`;
  return { line: T, area: y, samples: v };
}, Yf = (i, u) => {
  let o = 1;
  for (; o < i.length - 1 && i[o][0] < u; ) o++;
  const [m, f] = i[o - 1], [l, g] = i[o], I = l === m ? 0 : hr((u - m) / (l - m), 0, 1);
  return f + (g - f) * I;
}, Zf = () => {
  const i = ue.useRef(null), u = ue.useRef(null), o = ue.useRef(null), m = ue.useRef(null), f = ue.useRef(null), l = ue.useRef(null), [g, I] = ue.useState(null);
  rl(() => {
    const T = u.current;
    if (!T) return;
    const v = () => {
      const N = { width: T.clientWidth, height: T.clientHeight };
      I(
        (F) => F && F.width === N.width && F.height === N.height ? F : N
      );
    };
    v();
    const y = new ResizeObserver(v);
    return y.observe(T), () => y.disconnect();
  }, []);
  const k = ue.useMemo(
    () => g && g.width > 4 && g.height > 4 ? Qf(An, g.width, g.height) : null,
    [g]
  ), h = (T) => {
    const v = u.current, y = i.current, N = o.current, F = m.current, q = f.current, J = l.current;
    if (!k || !v || !y || !N || !F || !q || !J) return;
    const w = v.getBoundingClientRect(), E = hr(T.clientX - w.left, 0, w.width), M = Yf(k.samples, E), _ = E / Math.max(1, w.width) * (An.length - 1), L = Math.floor(_), C = Math.min(An.length - 1, L + 1), B = An[L] + (An[C] - An[L]) * (_ - L);
    y.dataset.scrub = "", N.style.transform = `translateX(${E.toFixed(1)}px)`, F.style.transform = `translateY(${M.toFixed(1)}px)`, q.textContent = `${B.toFixed(1)}k`, J.textContent = `Mo ${Math.round(_) + 1}`;
  }, x = () => {
    i.current && delete i.current.dataset.scrub, f.current && (f.current.textContent = `${An[An.length - 1].toFixed(1)}k`), l.current && (l.current.textContent = "Verified");
  };
  return /* @__PURE__ */ d.jsxs(
    "div",
    {
      ref: i,
      className: "magic-bento__chart",
      onPointerMove: h,
      onPointerDown: h,
      onPointerLeave: x,
      children: [
        /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__figure", children: [
          /* @__PURE__ */ d.jsxs("span", { ref: f, className: "magic-bento__figure-value", children: [
            An[An.length - 1].toFixed(1),
            "k"
          ] }),
          /* @__PURE__ */ d.jsx("span", { ref: l, className: "magic-bento__figure-note", children: "Verified" })
        ] }),
        /* @__PURE__ */ d.jsxs("div", { ref: u, className: "magic-bento__plot", children: [
          k && g && /* @__PURE__ */ d.jsxs("svg", { viewBox: `0 0 ${g.width} ${g.height}`, "aria-hidden": "true", children: [
            /* @__PURE__ */ d.jsx("path", { className: "magic-bento__chart-area", d: k.area }),
            /* @__PURE__ */ d.jsx("path", { className: "magic-bento__chart-line", d: k.line, pathLength: "1" })
          ] }),
          /* @__PURE__ */ d.jsx("span", { ref: o, className: "magic-bento__scrub", children: /* @__PURE__ */ d.jsx("span", { ref: m, className: "magic-bento__scrub-dot" }) })
        ] })
      ]
    }
  );
}, ou = [42, 58, 49, 71, 63, 88, 76], Xf = () => /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__bars", children: [
  /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__figure", children: [
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__figure-value", children: "12-Point" }),
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__figure-note", children: "PPI Matrix" })
  ] }),
  /* @__PURE__ */ d.jsx("div", { className: "magic-bento__bars-plot", children: ou.map((i, u) => /* @__PURE__ */ d.jsx(
    "span",
    {
      className: "magic-bento__bar",
      "data-peak": i === Math.max(...ou) ? "" : void 0,
      style: Ct({ "--h": i / 100, "--i": u })
    },
    u
  )) })
] }), lu = /* @__PURE__ */ d.jsx("svg", { width: "16", height: "18", viewBox: "0 0 16 18", "aria-hidden": "true", children: /* @__PURE__ */ d.jsx(
  "path",
  {
    d: "M2.2 1.6 13.4 9.9c.5.4.3 1.2-.4 1.3l-4.6.6-2.2 4.2c-.3.6-1.2.5-1.4-.1L1.2 2.4c-.2-.6.5-1.1 1-.8Z",
    strokeWidth: "1.2",
    strokeLinejoin: "round"
  }
) }), Jf = () => /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__collab magic-bento__well", children: [
  /* @__PURE__ */ d.jsx("span", { className: "magic-bento__doc-title", children: "Inspection Dossier" }),
  /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__lines", children: [
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__line", style: Ct({ "--w": "92%" }) }),
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__line", style: Ct({ "--w": "78%" }) }),
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__line", style: Ct({ "--w": "86%" }) }),
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__line", style: Ct({ "--w": "44%" }) }),
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__line magic-bento__line--gap", style: Ct({ "--w": "88%" }) }),
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__line", style: Ct({ "--w": "70%" }), children: /* @__PURE__ */ d.jsx("span", { className: "magic-bento__selection", style: Ct({ "--from": "18%", "--span": "58%" }), children: /* @__PURE__ */ d.jsx("span", { className: "magic-bento__caret" }) }) }),
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__line", style: Ct({ "--w": "82%" }) })
  ] }),
  /* @__PURE__ */ d.jsxs(
    "span",
    {
      className: "magic-bento__cursor magic-bento__cursor--primary",
      style: Ct({ "--x": "58%", "--y": "52%", "--i": 0, "--path": "magic-bento-path-a" }),
      children: [
        lu,
        /* @__PURE__ */ d.jsx("span", { className: "magic-bento__cursor-name", children: "Inspector" })
      ]
    }
  ),
  /* @__PURE__ */ d.jsxs(
    "span",
    {
      className: "magic-bento__cursor magic-bento__cursor--secondary",
      style: Ct({ "--x": "30%", "--y": "24%", "--i": 1, "--path": "magic-bento-path-b" }),
      children: [
        lu,
        /* @__PURE__ */ d.jsx("span", { className: "magic-bento__cursor-name", children: "Admin" })
      ]
    }
  )
] }), cu = [
  { label: "Engine & Idle", time: "OK" },
  { label: "Brakes & Forks", time: "OK" },
  { label: "Docs & Chassis", time: "OK" },
  { label: "Report Signoff", time: "LIVE" }
], ev = () => /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__flow", style: Ct({ "--n": cu.length }), children: [
  /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__flow-trigger magic-bento__tile", children: [
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__flow-glyph", children: /* @__PURE__ */ d.jsx(Je, { icon: ff, size: 15, strokeWidth: 1.8 }) }),
    /* @__PURE__ */ d.jsxs("span", { className: "magic-bento__flow-copy", children: [
      /* @__PURE__ */ d.jsx("span", { className: "magic-bento__flow-name", children: "PPI Verification Pipeline" }),
      /* @__PURE__ */ d.jsx("span", { className: "magic-bento__flow-meta magic-bento__flow-hash", children: "12-section audit" })
    ] })
  ] }),
  /* @__PURE__ */ d.jsxs("ol", { className: "magic-bento__steps magic-bento__well", children: [
    /* @__PURE__ */ d.jsx("span", { className: "magic-bento__rail", "aria-hidden": "true", children: /* @__PURE__ */ d.jsx("span", { className: "magic-bento__rail-fill" }) }),
    cu.map((i, u) => /* @__PURE__ */ d.jsxs("li", { className: "magic-bento__step", style: Ct({ "--i": u }), children: [
      /* @__PURE__ */ d.jsxs("span", { className: "magic-bento__status", children: [
        /* @__PURE__ */ d.jsx("span", { className: "magic-bento__pending" }),
        /* @__PURE__ */ d.jsx("span", { className: "magic-bento__spinner" }),
        /* @__PURE__ */ d.jsx("span", { className: "magic-bento__done", children: /* @__PURE__ */ d.jsx(Je, { icon: Iu, size: 11, strokeWidth: 2.6 }) })
      ] }),
      i.label,
      /* @__PURE__ */ d.jsx("span", { className: "magic-bento__step-time", children: i.time })
    ] }, i.label))
  ] })
] }), el = [
  { icon: _f, x: "17%", y: "24%" },
  { icon: vf, x: "83%", y: "24%" },
  { icon: uf, x: "17%", y: "78%" },
  { icon: gf, x: "83%", y: "78%" }
], tv = () => /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__hub", children: [
  /* @__PURE__ */ d.jsx("svg", { className: "magic-bento__hub-links", viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", children: el.map((i) => /* @__PURE__ */ d.jsx("line", { x1: parseFloat(i.x), y1: parseFloat(i.y), x2: "50", y2: "51", pathLength: "1" }, i.x + i.y)) }),
  el.map((i, u) => /* @__PURE__ */ d.jsx(
    "span",
    {
      className: "magic-bento__packet",
      style: Ct({ "--x": i.x, "--y": i.y, "--i": u })
    },
    `packet-${u}`
  )),
  el.map((i, u) => /* @__PURE__ */ d.jsx(
    "span",
    {
      className: "magic-bento__hub-node magic-bento__tile",
      style: Ct({ "--x": i.x, "--y": i.y, "--s": "26px", "--i": u + 1 }),
      children: /* @__PURE__ */ d.jsx(Je, { icon: i.icon, size: 14, strokeWidth: 1.8 })
    },
    i.x + i.y
  )),
  /* @__PURE__ */ d.jsx(
    "span",
    {
      className: "magic-bento__hub-node magic-bento__tile",
      style: Ct({ "--x": "50%", "--y": "51%", "--s": "34px", "--i": 0 }),
      children: /* @__PURE__ */ d.jsx(Je, { icon: rs, size: 17, strokeWidth: 1.8 })
    }
  )
] }), nv = [
  { icon: hf, label: "ID Check" },
  { icon: mf, label: "RC Docs" }
], rv = () => /* @__PURE__ */ d.jsx("div", { className: "magic-bento__shield", children: nv.map((i, u) => /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__setting magic-bento__tile", children: [
  /* @__PURE__ */ d.jsx(Je, { icon: i.icon, size: 14, strokeWidth: 1.8 }),
  /* @__PURE__ */ d.jsx("span", { className: "magic-bento__setting-label", children: i.label }),
  /* @__PURE__ */ d.jsx("span", { className: "magic-bento__switch", style: Ct({ "--i": u }) })
] }, i.label)) }), av = {
  analytics: Zf,
  dashboard: Xf,
  collaboration: Jf,
  automation: ev,
  integration: tv,
  security: rv
}, du = /* @__PURE__ */ new Set([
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
]), iv = /* @__PURE__ */ new Set([
  "magic-bento-wait",
  "magic-bento-run",
  "magic-bento-check",
  "magic-bento-rail",
  "magic-bento-fade"
]), uu = (i) => {
  var o, m;
  const u = (m = (o = i.effect) == null ? void 0 : o.getTiming) == null ? void 0 : m.call(o);
  return u ? u.iterations !== 1 / 0 : !1;
}, pu = (i) => i.animationName || "", sv = ({
  items: i = Gf,
  columns: u = 4,
  rowHeight: o = 200,
  gap: m = 12,
  radius: f = 20,
  theme: l = "dark",
  glowColor: g = "255, 90, 0",
  textAutoHide: I = !0,
  enableBorderGlow: k = !0,
  enableSpotlight: h = !0,
  spotlightRadius: x = 300,
  enableStars: T = !1,
  particleCount: v = 24,
  enableTilt: y = !1,
  enableMagnetism: N = !1,
  clickEffect: F = !0,
  intro: q = !0,
  disableAnimations: J = !1,
  onItemClick: w,
  className: E = "",
  style: M
}) => {
  const _ = ue.useRef(null), L = ue.useRef([]), C = ue.useRef([]), B = ue.useRef([]), V = ue.useRef(null), [P, te] = ue.useState(Math.max(1, Math.round(u))), re = l === "light" ? "light" : "dark", b = su(g) ?? nu[re], K = {
    items: i,
    columns: Math.max(1, Math.round(u)),
    gap: Math.max(0, m),
    enableBorderGlow: k,
    enableSpotlight: h,
    spotlightRadius: Math.max(40, x),
    enableStars: T,
    particleCount: hr(Math.round(v), 0, 120),
    enableTilt: y,
    enableMagnetism: N,
    clickEffect: F,
    intro: q,
    disableAnimations: J,
    onItemClick: w,
    glow: b
  }, z = ue.useRef(K);
  z.current = K, rl(() => {
    const Z = _.current;
    if (!Z) return;
    const $ = window.matchMedia("(prefers-reduced-motion: reduce)").matches, A = !z.current.disableAnimations && !$, he = A && z.current.intro;
    A ? Z.dataset.motion = "" : delete Z.dataset.motion, he ? Z.dataset.intro = "" : delete Z.dataset.intro;
    const pe = { x: -1e5, y: -1e5, inside: !1, down: -1 }, ve = { x: -1e5, y: -1e5, near: 0, ready: !1 }, O = [], Q = { x: 0, y: 0, t: -1, duration: 1.1, reach: 800 };
    let R = [], ee = null, me = !0, Ee = 0, fe = 0, ke = !0, Te = !he, Re = 0, Oe = 0;
    const mt = [], yt = (de) => (O[de] || (O[de] = {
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
    }), O[de]), Ie = (de, ye, je, qe) => {
      ye.written[je] !== qe && (ye.written[je] = qe, de.style.setProperty(je, qe));
    }, Pe = () => {
      me = !1, ee = Z.getBoundingClientRect(), R = L.current.map((ye) => ye ? ye.getBoundingClientRect() : null);
      const de = Math.min(window.devicePixelRatio || 1, 2);
      B.current.forEach((ye, je) => {
        const qe = R[je];
        if (!ye || !qe) return;
        const ut = Math.max(1, Math.round(qe.width * de)), Jt = Math.max(1, Math.round(qe.height * de));
        (ye.width !== ut || ye.height !== Jt) && (ye.width = ut, ye.height = Jt);
      });
    }, He = (de, ye) => {
      const je = z.current.particleCount, qe = yt(de);
      return qe.particles && qe.particles.length === je || (qe.particles = Array.from({ length: je }, () => ({
        x: Math.random() * ye.width,
        y: Math.random() * ye.height,
        vx: (Math.random() - 0.5) * 6,
        vy: -4 - Math.random() * 10,
        size: 0.6 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        rate: 1.2 + Math.random() * 2.4
      }))), qe.particles;
    }, tt = (de, ye, je, qe, ut, Jt, En) => {
      const hn = B.current[de];
      if (!hn) return;
      const Ft = hn.getContext("2d");
      if (!Ft) return;
      const Kn = hn.width / Math.max(1, ye.width);
      if (Ft.setTransform(1, 0, 0, 1, 0, 0), Ft.clearRect(0, 0, hn.width, hn.height), je.stars < 4e-3) return;
      const ln = z.current, Ge = He(de, ye), Tt = ln.spotlightRadius * 0.75, [Lt, $e, Mn] = ln.glow;
      Ft.setTransform(Kn, 0, 0, Kn, 0, 0);
      for (const Qe of Ge) {
        Qe.x += Qe.vx * Jt, Qe.y += Qe.vy * Jt, Qe.y < -4 && (Qe.y = ye.height + 4, Qe.x = Math.random() * ye.width), Qe.x < -4 && (Qe.x = ye.width + 4), Qe.x > ye.width + 4 && (Qe.x = -4);
        const cn = Math.hypot(Qe.x - qe, Qe.y - ut) / Tt;
        if (cn >= 1) continue;
        const gr = 1 - cn * cn * (3 - 2 * cn), gn = 0.55 + 0.45 * Math.sin(En * 1e-3 * Qe.rate + Qe.phase), Rn = je.stars * gr * gn;
        Rn < 0.01 || (Ft.fillStyle = `rgba(${Lt}, ${$e}, ${Mn}, ${Rn.toFixed(3)})`, Ft.beginPath(), Ft.arc(Qe.x, Qe.y, Qe.size, 0, Math.PI * 2), Ft.fill());
      }
    }, ft = (de, ye) => {
      if (!(!A || !de.getAnimations))
        for (const je of de.getAnimations({ subtree: !0 })) {
          if (!ye.has(pu(je)) || !uu(je)) continue;
          const qe = je.effect instanceof KeyframeEffect ? je.effect.target : null;
          qe instanceof Element && qe.classList.contains("magic-bento__cursor") || (je.currentTime = 0, je.play());
        }
    }, Be = (de, ye, je) => {
      !A || !ee || (Q.x = de, Q.y = ye, Q.t = 0, Q.duration = je, Q.reach = Math.max(
        Math.hypot(de - ee.left, ye - ee.top),
        Math.hypot(de - ee.right, ye - ee.top),
        Math.hypot(de - ee.left, ye - ee.bottom),
        Math.hypot(de - ee.right, ye - ee.bottom)
      ) + 140);
    }, dt = (de) => {
      Ee = 0;
      const ye = Math.min(0.05, (de - fe) / 1e3 || 0);
      fe = de, me && Pe();
      const je = z.current, qe = C.current;
      let ut = !1;
      const Jt = je.spotlightRadius * 0.5, En = pe.inside && ee && pe.x > ee.left - Jt && pe.x < ee.right + Jt && pe.y > ee.top - Jt && pe.y < ee.bottom + Jt ? 1 : 0;
      !ve.ready && En && (ve.x = pe.x, ve.y = pe.y, ve.ready = !0);
      const hn = 1 - Math.exp(-ye / 0.05);
      ve.x += (pe.x - ve.x) * hn, ve.y += (pe.y - ve.y) * hn;
      const Ft = 1 - Math.exp(-ye / (En > ve.near ? 0.12 : 0.4));
      ve.near += (En - ve.near) * Ft, Math.abs(En - ve.near) < 2e-3 ? ve.near = En : ut = !0, Math.abs(pe.x - ve.x) + Math.abs(pe.y - ve.y) > 0.3 && (ut = !0);
      let Kn = 0, ln = 0;
      if (Q.t >= 0) {
        Q.t += ye;
        const Ge = Math.min(1, Q.t / Q.duration);
        Kn = Q.reach * (1 - Math.pow(1 - Ge, 2.2)), ln = Math.pow(1 - Ge, 1.3), Ge >= 1 ? (Q.t = -1, ln = 0) : ut = !0;
      }
      qe.forEach((Ge, Tt) => {
        const Lt = R[Tt];
        if (!Ge || !Lt) return;
        const $e = yt(Tt), Mn = ve.x - Lt.left, Qe = ve.y - Lt.top, cn = pe.x - Lt.left, gr = pe.y - Lt.top, gn = pe.inside && Te && cn >= 0 && gr >= 0 && cn <= Lt.width && gr <= Lt.height;
        gn !== $e.active && ($e.active = gn, gn ? (Ge.dataset.active = "", de - (mt[Tt] || -1e9) > 3200 && Ge.querySelector(".magic-bento__steps") && (mt[Tt] = de, ft(Ge, iv))) : delete Ge.dataset.active);
        const Rn = gn && je.enableSpotlight ? 1 : 0;
        $e.hot += (Rn - $e.hot) * (1 - Math.exp(-ye / (Rn > $e.hot ? 0.14 : 0.32))), Math.abs(Rn - $e.hot) < 2e-3 ? $e.hot = Rn : ut = !0;
        const Ln = hr(cn / Math.max(1, Lt.width), 0, 1) - 0.5, ia = hr(gr / Math.max(1, Lt.height), 0, 1) - 0.5, sa = gn && je.enableTilt && A, Va = gn && je.enableMagnetism && A, jr = [
          sa ? -ia * 2 * au : 0,
          sa ? Ln * 2 * au : 0,
          Va ? Ln * 2 * iu : 0,
          Va ? ia * 2 * iu : 0
        ], Ga = [
          ["rx", "vrx"],
          ["ry", "vry"],
          ["tx", "vtx"],
          ["ty", "vty"]
        ], Tr = Math.max(1, Math.ceil(ye / (1 / 240))), yr = ye / Tr;
        Ga.forEach(([zt, Ye], la) => {
          for (let Ir = 0; Ir < Tr; Ir++)
            $e[Ye] += (170 * (jr[la] - $e[zt]) - 20 * $e[Ye]) * yr, $e[zt] += $e[Ye] * yr;
          Math.abs(jr[la] - $e[zt]) < 2e-3 && Math.abs($e[Ye]) < 0.01 ? ($e[zt] = jr[la], $e[Ye] = 0) : ut = !0;
        });
        const oa = pe.down === Tt && je.clickEffect && A ? 0.985 : 1;
        for (let zt = 0; zt < Tr; zt++)
          $e.vpress += (420 * (oa - $e.press) - 28 * $e.vpress) * yr, $e.press += $e.vpress * yr;
        if (Math.abs(oa - $e.press) < 2e-4 && Math.abs($e.vpress) < 1e-3 ? ($e.press = oa, $e.vpress = 0) : ut = !0, Ie(Ge, $e, "--mb-x", `${Mn.toFixed(1)}px`), Ie(Ge, $e, "--mb-y", `${Qe.toFixed(1)}px`), Ie(Ge, $e, "--mb-near", (je.enableBorderGlow ? ve.near : 0).toFixed(3)), Ie(Ge, $e, "--mb-hot", $e.hot.toFixed(3)), Ie(Ge, $e, "--mb-rx", `${$e.rx.toFixed(3)}deg`), Ie(Ge, $e, "--mb-ry", `${$e.ry.toFixed(3)}deg`), Ie(Ge, $e, "--mb-tx", `${$e.tx.toFixed(2)}px`), Ie(Ge, $e, "--mb-ty", `${$e.ty.toFixed(2)}px`), Ie(Ge, $e, "--mb-press", $e.press.toFixed(4)), Ie(Ge, $e, "--mb-wx", `${(Q.x - Lt.left).toFixed(1)}px`), Ie(Ge, $e, "--mb-wy", `${(Q.y - Lt.top).toFixed(1)}px`), Ie(Ge, $e, "--mb-wr", `${Kn.toFixed(1)}px`), Ie(Ge, $e, "--mb-wa", ln.toFixed(3)), je.enableStars && B.current[Tt]) {
          const zt = gn && A ? 1 : 0;
          $e.stars += (zt - $e.stars) * (1 - Math.exp(-ye / (zt ? 0.3 : 0.5))), $e.stars < 4e-3 && !zt && ($e.stars = 0), $e.stars > 0 || zt ? (tt(Tt, Lt, $e, Mn, Qe, ye, de), $e.drawn = !0, ut = !0) : $e.drawn && (tt(Tt, Lt, $e, Mn, Qe, ye, de), $e.drawn = !1);
        }
      }), ut && ke && (Ee = requestAnimationFrame(dt));
    }, Ue = () => {
      Ee || !ke || (fe = performance.now(), Ee = requestAnimationFrame(dt));
    }, at = (de) => {
      if (!(de instanceof Element)) return -1;
      const ye = de.closest(".magic-bento__card");
      return ye instanceof HTMLElement ? C.current.indexOf(ye) : -1;
    }, bt = (de) => {
      pe.x = de.clientX, pe.y = de.clientY, pe.inside = !0, Ue();
    }, Et = (de) => {
      de.relatedTarget || (pe.inside = !1, pe.down = -1, Ue());
    }, Mt = (de) => {
      pe.x = de.clientX, pe.y = de.clientY, pe.inside = !0, pe.down = at(de.target), Ue();
    }, Zt = () => {
      pe.down < 0 || (pe.down = -1, Ue());
    }, on = (de, ye, je) => {
      const qe = z.current, ut = C.current[de];
      ut && (qe.clickEffect && (me && Pe(), Be(ye, je, 1.1), ft(ut, du), mt[de] = performance.now()), Ue());
    }, Sn = (de) => {
      const ye = at(de.target), je = C.current[ye];
      if (je)
        if (de.detail === 0) {
          const qe = je.getBoundingClientRect();
          on(ye, qe.left + qe.width / 2, qe.top + qe.height / 2);
        } else on(ye, de.clientX, de.clientY);
    }, Vn = (de) => {
      if (de.key !== "Enter" && de.key !== " ") return;
      const ye = C.current[at(de.target)];
      !ye || de.target !== ye || ye.tagName === "A" || (de.preventDefault(), ye.click());
    }, Gn = () => {
      me = !0, Ue();
    }, We = new ResizeObserver(() => {
      const de = z.current, ye = Z.clientWidth, je = (ut) => (ye - de.gap * (ut - 1)) / ut, qe = je(de.columns) >= Wf ? de.columns : de.columns >= 2 && je(2) >= Vf ? 2 : 1;
      te(qe), me = !0, Ue();
    });
    We.observe(Z);
    const Xt = () => {
      Te = !0;
      let de = 0;
      L.current.forEach((ye) => {
        ye && (ye.style.setProperty("--mb-delay", `${de++ * ru}ms`), ye.dataset.state = "in");
      }), me && Pe(), Oe = window.setTimeout(() => {
        ee && Be(ee.left, ee.top, 1.7), Ue();
      }, 260), Re = window.setTimeout(
        () => {
          L.current.forEach((ye) => ye == null ? void 0 : ye.style.setProperty("--mb-delay", "0ms"));
        },
        de * ru + 2600
      ), Ue();
    };
    let Ze = null;
    if (he && typeof IntersectionObserver < "u")
      Ze = new IntersectionObserver(
        (de, ye) => {
          de.some((je) => je.isIntersecting) && (ye.disconnect(), Xt());
        },
        { threshold: 0.15 }
      ), Ze.observe(Z);
    else if (L.current.forEach((de) => {
      de && (de.style.setProperty("--mb-delay", "0ms"), de.dataset.state = "in");
    }), A)
      for (const de of Z.getAnimations ? Z.getAnimations({ subtree: !0 }) : [])
        du.has(pu(de)) && uu(de) && de.finish();
    const Cn = new IntersectionObserver((de) => {
      ke = de.some((ye) => ye.isIntersecting), ke && (me = !0, Ue());
    });
    return Cn.observe(Z), window.addEventListener("pointermove", bt, { passive: !0 }), window.addEventListener("pointerdown", Mt, { passive: !0 }), window.addEventListener("pointerup", Zt, { passive: !0 }), window.addEventListener("pointercancel", Zt, { passive: !0 }), window.addEventListener("scroll", Gn, { passive: !0, capture: !0 }), window.addEventListener("resize", Gn, { passive: !0 }), document.addEventListener("pointerout", Et), Z.addEventListener("click", Sn), Z.addEventListener("keydown", Vn), V.current = {
      sync: () => {
        L.current.forEach((de) => {
          !de || !Te && he || de.dataset.state !== "in" && (de.style.setProperty("--mb-delay", "0ms"), de.dataset.state = "in");
        }), me = !0, Ue();
      }
    }, () => {
      cancelAnimationFrame(Ee), window.clearTimeout(Re), window.clearTimeout(Oe), Ze == null || Ze.disconnect(), Cn.disconnect(), We.disconnect(), window.removeEventListener("pointermove", bt), window.removeEventListener("pointerdown", Mt), window.removeEventListener("pointerup", Zt), window.removeEventListener("pointercancel", Zt), window.removeEventListener("scroll", Gn, { capture: !0 }), window.removeEventListener("resize", Gn), document.removeEventListener("pointerout", Et), Z.removeEventListener("click", Sn), Z.removeEventListener("keydown", Vn), V.current = null;
    };
  }, []), rl(() => {
    var Z;
    (Z = V.current) == null || Z.sync();
  }, [i, P, o, m, f, T, h, k]);
  const H = nu[re], ne = su(g) ?? H, W = Math.max(0, f), ae = Math.max(1, P);
  return L.current.length = i.length, C.current.length = i.length, B.current.length = i.length, /* @__PURE__ */ d.jsx(
    "div",
    {
      ref: _,
      className: `magic-bento ${E}`.trim(),
      "data-autohide": I ? "" : void 0,
      "data-motion": J ? void 0 : "",
      "data-intro": q && !J ? "" : void 0,
      style: {
        ...Ct({
          ...Uf[re],
          "--mb-glow-rgb": b.join(", "),
          "--mb-accent-rgb": ne.join(", "),
          "--mb-accent-ink": Kf(ne),
          "--mb-radius": `${W}px`,
          "--mb-inner-radius": `${Math.round(hr(W * 0.5, 6, 12))}px`,
          "--mb-pad": `${Math.round(hr(W * 0.85, 14, 20))}px`,
          "--mb-spot-size": `${Math.max(40, x)}px`,
          "--mb-border-size": `${Math.round(Math.max(40, x) * 0.75)}px`
        }),
        gridTemplateColumns: `repeat(${ae}, minmax(0, 1fr))`,
        gridAutoRows: `minmax(${o}px, auto)`,
        gap: `${Math.max(0, m)}px`,
        ...M
      },
      children: i.map((Z, $) => {
        const A = Z ?? {}, he = typeof A.visual == "string" ? av[A.visual] : null, pe = he ? /* @__PURE__ */ d.jsx(he, {}) : typeof A.visual == "string" ? null : A.visual, ve = !!(A.href || A.onClick || w), O = (ee) => {
          var me;
          (me = A.onClick) == null || me.call(A, ee), w == null || w(A, $);
        }, Q = {
          ref: (ee) => {
            C.current[$] = ee;
          },
          className: "magic-bento__card",
          "data-clickable": ve ? "" : void 0,
          "data-image": A.image ? "" : void 0,
          onClick: ve ? O : void 0
        }, R = /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
          A.image && /* @__PURE__ */ d.jsx("img", { className: "magic-bento__image", src: A.image, alt: "", draggable: !1 }),
          A.image && /* @__PURE__ */ d.jsx("span", { className: "magic-bento__scrim" }),
          h && /* @__PURE__ */ d.jsx("span", { className: "magic-bento__light" }),
          T && /* @__PURE__ */ d.jsx(
            "canvas",
            {
              ref: (ee) => {
                B.current[$] = ee;
              },
              className: "magic-bento__stars",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ d.jsx("div", { className: "magic-bento__content", children: A.content ?? /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
            (A.icon || A.label) && /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__header", children: [
              A.icon && /* @__PURE__ */ d.jsx("span", { className: "magic-bento__icon", children: A.icon }),
              A.label && /* @__PURE__ */ d.jsx("span", { className: "magic-bento__label", children: A.label })
            ] }),
            pe && /* @__PURE__ */ d.jsx("div", { className: "magic-bento__visual", "aria-hidden": "true", children: pe }),
            (A.title || A.description) && /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__text", children: [
              A.title && /* @__PURE__ */ d.jsx("h3", { className: "magic-bento__title", children: A.title }),
              A.description && /* @__PURE__ */ d.jsx("p", { className: "magic-bento__description", children: A.description })
            ] })
          ] }) }),
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__rim" }),
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__border" })
        ] });
        return /* @__PURE__ */ d.jsx(
          "div",
          {
            ref: (ee) => {
              L.current[$] = ee;
            },
            className: "magic-bento__cell",
            style: {
              gridColumn: `span ${Math.min(ae, Math.max(1, Math.round(A.colSpan ?? 1)))}`,
              gridRow: `span ${Math.max(1, Math.round(A.rowSpan ?? 1))}`
            },
            children: A.href ? /* @__PURE__ */ d.jsx("a", { ...Q, href: A.href, "data-link": A.spa ? "" : void 0, target: A.target, rel: A.rel, children: R }) : /* @__PURE__ */ d.jsx(
              "div",
              {
                ...Q,
                role: ve ? "button" : void 0,
                tabIndex: ve ? 0 : void 0,
                "aria-label": ve ? A.title : void 0,
                children: R
              }
            )
          },
          A.id ?? $
        );
      })
    }
  );
};
function mu(i) {
  return i == null || Number.isNaN(Number(i)) ? "—" : "₹" + Number(i).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}
function ov(i) {
  return i == null ? "—" : Number(i).toLocaleString("en-IN") + " km";
}
function lv(i) {
  return i ? String(i).slice(0, 10) : "—";
}
function cv({
  item: i,
  fee: u,
  isInCompare: o,
  onBookPpi: m,
  onToggleCompare: f,
  onChatSeller: l,
  onAddToGarage: g,
  onReportListing: I,
  onNavigate: k
}) {
  var q, J;
  const h = i.vehicle || {}, x = i.gallery || [], T = i.seller || {}, v = i.completeness || { completeness_score: 0, factors: [], disclaimer: "" }, y = T.verified_badges || [], N = i.approved_inspection, F = [
    {
      id: "specs-overview",
      colSpan: 2,
      rowSpan: 2,
      content: /* @__PURE__ */ d.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ d.jsx(Je, { icon: bf, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__label", children: "01 · Specifications & History" })
        ] }),
        /* @__PURE__ */ d.jsx("p", { className: "mb-bike-lead", children: i.description }),
        /* @__PURE__ */ d.jsxs("dl", { className: "mb-bike-dl", children: [
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("dt", { children: "Make & Model" }),
            /* @__PURE__ */ d.jsxs("dd", { children: [
              h.make,
              " ",
              h.model,
              " ",
              h.variant || ""
            ] })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("dt", { children: "Engine / Displacement" }),
            /* @__PURE__ */ d.jsx("dd", { children: h.engine_spec || "Not specified" })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("dt", { children: "Fuel & Gearbox" }),
            /* @__PURE__ */ d.jsxs("dd", { children: [
              h.fuel_type,
              " · ",
              h.transmission
            ] })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("dt", { children: "Model Year & Odometer" }),
            /* @__PURE__ */ d.jsxs("dd", { children: [
              h.year,
              " · ",
              ov(h.odometer_km)
            ] })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("dt", { children: "Exterior Finish" }),
            /* @__PURE__ */ d.jsx("dd", { children: h.color || "Studio Edition" })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("dt", { children: "Masked Reg Prefix" }),
            /* @__PURE__ */ d.jsx("dd", { children: h.reg_prefix_masked || "Hidden / Private" })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("dt", { children: "Location" }),
            /* @__PURE__ */ d.jsxs("dd", { children: [
              h.city || "India",
              h.state ? `, ${h.state}` : ""
            ] })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("dt", { children: "Listed Date" }),
            /* @__PURE__ */ d.jsx("dd", { children: lv(i.created_at) })
          ] })
        ] }),
        x.length > 1 && /* @__PURE__ */ d.jsx("div", { className: "mb-bike-thumbs", children: x.slice(1, 4).map((w) => /* @__PURE__ */ d.jsx("img", { src: w.url, alt: w.original_name || "Vehicle gallery", loading: "lazy" }, w.id)) })
      ] })
    },
    {
      id: "pricing-action",
      colSpan: 2,
      rowSpan: 1,
      content: /* @__PURE__ */ d.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ d.jsx(Je, { icon: cf, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__label", children: "02 · Pricing & Quick Actions" })
        ] }),
        /* @__PURE__ */ d.jsxs("div", { className: "mb-bike-price-row", children: [
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("div", { className: "mb-bike-price", children: mu(i.asking_price) }),
            /* @__PURE__ */ d.jsxs("div", { className: "small-text muted", children: [
              i.negotiable ? "Negotiable asking price" : "Fixed asking price",
              " · ",
              i.listing_state.toUpperCase()
            ] })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { className: "flex-row", children: [
            /* @__PURE__ */ d.jsxs("button", { type: "button", className: "btn btn-primary btn-sm", onClick: m, children: [
              "Book PPI (",
              mu(u),
              ")"
            ] }),
            /* @__PURE__ */ d.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: f, children: o ? "✓ In Comparison" : "+ Compare Bike" }),
            /* @__PURE__ */ d.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: l, children: "Message Seller" })
          ] })
        ] })
      ] })
    },
    {
      id: "ppi-report",
      colSpan: 1,
      rowSpan: 1,
      icon: /* @__PURE__ */ d.jsx(Je, { icon: of, size: 16, strokeWidth: 1.8 }),
      label: "03 · PPI Status",
      title: N ? `Approved PPI: ${N.recommendation}` : "PPI Pending / On Demand",
      description: N ? `Report v${N.version} (${N.report_date}). Untested items never count as passed.` : "Book a 12-section visual & mechanical PPI before committing.",
      visual: N ? void 0 : "automation",
      href: N ? `/inspections?booking=${N.booking_id}` : void 0,
      spa: !!N,
      onClick: N ? void 0 : m
    },
    {
      id: "completeness",
      colSpan: 1,
      rowSpan: 1,
      icon: /* @__PURE__ */ d.jsx(Je, { icon: pf, size: 16, strokeWidth: 1.8 }),
      label: "04 · Transparency",
      title: `Completeness: ${v.completeness_score} / 100`,
      description: v.disclaimer || "Reflects listing disclosure completeness, not mechanical condition.",
      visual: "dashboard"
    },
    {
      id: "seller-trust",
      colSpan: 2,
      rowSpan: 1,
      content: /* @__PURE__ */ d.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ d.jsx(Je, { icon: kf, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__label", children: "05 · Seller Trust & Verified Records" })
        ] }),
        /* @__PURE__ */ d.jsxs("div", { className: "flex-between", style: { gap: 12, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ d.jsxs("div", { children: [
            /* @__PURE__ */ d.jsx("strong", { style: { fontSize: 16, color: "#fff" }, children: T.display_name || "Seller" }),
            /* @__PURE__ */ d.jsxs("div", { className: "small-text muted", children: [
              (T.seller_type || "").replaceAll("_", " "),
              " · ",
              T.city || "India",
              " ·",
              " ",
              (q = T.reputation) != null && q.rating_avg ? `${T.reputation.rating_avg} / 5 (${T.reputation.review_count} reviews)` : "No ratings yet"
            ] })
          ] }),
          /* @__PURE__ */ d.jsx("div", { className: "flex-row", children: y.length > 0 ? y.map((w) => /* @__PURE__ */ d.jsxs("span", { className: "badge badge-accent", children: [
            "✓ ",
            w.replaceAll("_", " ")
          ] }, w)) : /* @__PURE__ */ d.jsx("span", { className: "badge badge-warn", children: "○ No verified badges yet" }) })
        ] }),
        ((J = v.factors) == null ? void 0 : J.length) > 0 && /* @__PURE__ */ d.jsx("div", { className: "mb-bike-factors", children: v.factors.slice(0, 4).map((w) => /* @__PURE__ */ d.jsxs("span", { className: "badge badge-info", children: [
          "• ",
          w
        ] }, w)) })
      ] })
    },
    {
      id: "lifecycle-tools",
      colSpan: 2,
      rowSpan: 1,
      content: /* @__PURE__ */ d.jsxs("div", { className: "mb-bike-card", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "magic-bento__header", children: [
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__icon", children: /* @__PURE__ */ d.jsx(Je, { icon: $f, size: 16, strokeWidth: 1.8 }) }),
          /* @__PURE__ */ d.jsx("span", { className: "magic-bento__label", children: "06 · Lifecycle & Ownership Tools" })
        ] }),
        /* @__PURE__ */ d.jsx("p", { className: "small-text muted", style: { margin: "2px 0 8px" }, children: "Carry this motorcycle into My Garage for service & document alerts, browse fitment-matched spare parts, or flag listing discrepancies." }),
        /* @__PURE__ */ d.jsxs("div", { className: "flex-row", children: [
          /* @__PURE__ */ d.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: g, children: "+ Add to My Garage" }),
          /* @__PURE__ */ d.jsx(
            "a",
            {
              href: `/parts?vehicle_category=bike&make=${encodeURIComponent(h.make || "")}&model=${encodeURIComponent(h.model || "")}&year=${h.year || ""}`,
              "data-link": !0,
              className: "btn btn-secondary btn-sm",
              onClick: (w) => {
                k && (w.preventDefault(), k(`/parts?vehicle_category=bike&make=${encodeURIComponent(h.make || "")}&model=${encodeURIComponent(h.model || "")}&year=${h.year || ""}`));
              },
              children: "Compatible Parts"
            }
          ),
          /* @__PURE__ */ d.jsx(
            "a",
            {
              href: `/compare?ids=${i.id}`,
              "data-link": !0,
              className: "btn btn-secondary btn-sm",
              onClick: (w) => {
                k && (w.preventDefault(), k(`/compare?ids=${i.id}`));
              },
              children: "Compare Matrix"
            }
          ),
          /* @__PURE__ */ d.jsx("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: I, children: "Report Listing" })
        ] })
      ] })
    }
  ];
  return /* @__PURE__ */ d.jsx(
    sv,
    {
      items: F,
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
async function dv(i) {
  var F;
  const u = "bike", o = "Motorcycles & Touring", m = new URLSearchParams(window.location.search);
  i.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Verified Marketplace · 2-Wheelers</span>
        <h1 class="h1" style="margin-top:10px;">${c(o)}</h1>
        <p class="muted">Filter motorcycles by make, model, budget, year, kilometres, fuel, transmission, and city. Add up to 3 bikes to compare side-by-side.</p>
      </div>
      <div class="flex-row">
        <a href="/compare" data-link class="btn btn-primary">Compare Bikes (${Yt().length}) →</a>
        <a href="/vehicle-want" data-link class="btn btn-secondary">Found a bike elsewhere? Evaluate it</a>
      </div>
    </div>

    <form id="market-filter-form" class="card section-block">
      <div class="form-grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));">
        <div class="field">
          <label for="f-q">Keyword</label>
          <input id="f-q" name="q" value="${c(m.get("q") || "")}" placeholder="e.g. KTM, Triumph, Classic 350" />
        </div>
        <div class="field">
          <label for="f-make">Make</label>
          <select id="f-make" name="make" aria-label="Filter by Make">
            <option value="">All Makes</option>
          </select>
        </div>
        <div class="field">
          <label for="f-min-price">Min Price (₹)</label>
          <input id="f-min-price" name="min_price" type="number" min="0" value="${c(m.get("min_price") || "")}" />
        </div>
        <div class="field">
          <label for="f-max-price">Max Price (₹)</label>
          <input id="f-max-price" name="max_price" type="number" min="0" value="${c(m.get("max_price") || "")}" />
        </div>
        <div class="field">
          <label for="f-min-year">Min Year</label>
          <input id="f-min-year" name="min_year" type="number" min="1980" max="2027" value="${c(m.get("min_year") || "")}" />
        </div>
        <div class="field">
          <label for="f-max-km">Max Km</label>
          <input id="f-max-km" name="max_km" type="number" min="0" value="${c(m.get("max_km") || "")}" />
        </div>
        <div class="field">
          <label for="f-fuel">Fuel</label>
          <select id="f-fuel" name="fuel_type">
            <option value="">Any Fuel</option>
            ${["Petrol", "Diesel", "CNG", "Electric", "Hybrid"].map((q) => `<option value="${q}" ${m.get("fuel_type") === q ? "selected" : ""}>${q}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="f-trans">Transmission</label>
          <select id="f-trans" name="transmission">
            <option value="">Any</option>
            ${["Manual", "Automatic", "CVT", "AMT"].map((q) => `<option value="${q}" ${m.get("transmission") === q ? "selected" : ""}>${q}</option>`).join("")}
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
      <div class="state-box"><div class="spinner"></div><p>Loading ${c(u)}s...</p></div>
    </div>
    <div id="market-pagination" class="flex-between" style="margin-top:24px;" hidden></div>
  `;
  const f = document.getElementById("market-filter-form"), l = f.querySelector("#f-make"), g = f.querySelector("#f-location"), I = (m.get("make") || "").trim(), k = (m.get("location") || "").trim();
  (m.get("fuel_type") || "").trim(), (m.get("transmission") || "").trim();
  const h = (m.get("sort") || "newest").trim();
  h && f.querySelector("#f-sort") && (f.querySelector("#f-sort").value = h);
  const x = async () => {
    l && (l.innerHTML = '<option value="">Loading makes...</option>', l.disabled = !0), g && (g.innerHTML = '<option value="">Loading locations...</option>', g.disabled = !0);
    try {
      const q = await ie("/api/bikes/filters"), J = Array.isArray(q.makes) ? q.makes : [], w = Array.isArray(q.states) ? q.states : [], E = Array.isArray(q.cities) ? q.cities : [];
      if (l) {
        const M = ['<option value="">All Makes</option>'];
        J.length ? J.forEach((L) => {
          M.push(`<option value="${c(L)}">${c(L)}</option>`);
        }) : M.push('<option value="" disabled>No makes available</option>'), I && !J.some((L) => L.toLowerCase() === I.toLowerCase()) && M.push(`<option value="${c(I)}">${c(I)}</option>`), l.innerHTML = M.join("");
        const _ = J.find((L) => L.toLowerCase() === I.toLowerCase());
        l.value = _ || I || "", l.disabled = !1;
      }
      if (g) {
        const M = ['<option value="">All Locations</option>'];
        !w.length && !E.length ? M.push('<option value="" disabled>No locations available</option>') : (w.length && M.push(`<optgroup label="States">${w.map((C) => `<option value="${c(C)}">${c(C)}</option>`).join("")}</optgroup>`), E.length && M.push(`<optgroup label="Cities">${E.map((C) => `<option value="${c(C)}">${c(C)}</option>`).join("")}</optgroup>`));
        const _ = [...w, ...E];
        k && !_.some((C) => C.toLowerCase() === k.toLowerCase()) && M.push(`<option value="${c(k)}">${c(k)}</option>`), g.innerHTML = M.join("");
        const L = _.find((C) => C.toLowerCase() === k.toLowerCase());
        g.value = L || k || "", g.disabled = !1;
      }
    } catch {
      l && (l.innerHTML = `<option value="">All Makes (failed to load)</option>${I ? `<option value="${c(I)}" selected>${c(I)}</option>` : ""}`, l.disabled = !1), g && (g.innerHTML = `<option value="">All Locations (failed to load)</option>${k ? `<option value="${c(k)}" selected>${c(k)}</option>` : ""}`, g.disabled = !1);
    }
  };
  let T = Math.max(1, Number(m.get("page") || 1));
  const v = 24, y = async (q = T) => {
    var B, V;
    T = q;
    const J = document.getElementById("market-results"), w = document.getElementById("market-count"), E = document.getElementById("market-pagination"), M = new FormData(f), _ = new URLSearchParams({ category: u, page: String(T), page_size: String(v) }), L = new URLSearchParams();
    for (const [P, te] of M.entries()) {
      const re = String(te).trim();
      re && (_.set(P, re), (P !== "sort" || re !== "newest") && L.set(P, re));
    }
    T > 1 && L.set("page", String(T));
    const C = L.toString() ? `${window.location.pathname}?${L.toString()}` : window.location.pathname;
    window.history.replaceState({}, "", C);
    try {
      const P = await ie(`/api/listings?${_.toString()}`), te = Number(P.total || 0), re = Math.max(1, Math.ceil(te / v));
      if (w && (w.textContent = `${te} motorcycle${te === 1 ? "" : "s"} found`), !P.items.length) {
        J.innerHTML = `<div style="grid-column:1/-1;">${qt("No matching vehicles found", "Try broadening your price, year, or location filters.")}</div>`, E && (E.hidden = !0);
        return;
      }
      const b = String(M.get("q") || "").trim();
      J.innerHTML = P.items.map((K) => sl(K, { highlightQuery: b })).join(""), ll(J), ol(J), E && (re > 1 ? (E.hidden = !1, E.innerHTML = `
            <span class="small-text muted">Page ${T} of ${re} (${te} total)</span>
            <div class="flex-row">
              <button type="button" id="mkt-prev-btn" class="btn btn-secondary btn-sm" ${T <= 1 ? "disabled" : ""}>← Previous</button>
              <button type="button" id="mkt-next-btn" class="btn btn-secondary btn-sm" ${T >= re ? "disabled" : ""}>Next →</button>
            </div>
          `, (B = E.querySelector("#mkt-prev-btn")) == null || B.addEventListener("click", () => {
        y(T - 1), window.scrollTo({ top: 0, behavior: "smooth" });
      }), (V = E.querySelector("#mkt-next-btn")) == null || V.addEventListener("click", () => {
        y(T + 1), window.scrollTo({ top: 0, behavior: "smooth" });
      })) : (E.hidden = !0, E.innerHTML = ""));
    } catch (P) {
      J.innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${c(P.message)}</div>`;
    }
  };
  let N = null;
  (F = f.querySelector("#f-q")) == null || F.addEventListener("input", () => {
    clearTimeout(N), N = setTimeout(() => y(1), 180);
  }), f.querySelectorAll("select").forEach((q) => {
    q.addEventListener("change", () => y(1));
  }), f.addEventListener("submit", (q) => {
    q.preventDefault(), y(1);
  }), document.getElementById("reset-filters-btn").addEventListener("click", () => {
    f.reset(), y(1);
  }), await x(), await y(T);
}
async function uv(i, u) {
  var m;
  i.innerHTML = '<div class="state-box"><div class="spinner"></div><p>Loading vehicle showcase...</p></div>';
  try {
    let w = function(E) {
      J && ls(
        J,
        Wa.createElement(cv, {
          item: l,
          fee: I,
          isInCompare: E,
          onBookPpi: y,
          onToggleCompare: v,
          onChatSeller: N,
          onAddToGarage: F,
          onReportListing: q,
          onNavigate: (M) => {
            var _;
            return (_ = window.appNavigate) == null ? void 0 : _.call(window, M);
          }
        })
      );
    };
    var o = w;
    const l = (await ie(`/api/listings/${u}`)).listing, g = l.vehicle, I = ge.publicSettings.inspection_fee_bike, k = l.gallery && l.gallery.length ? `<img src="${c(l.gallery[0].url)}" alt="${c(g.year + " " + g.make + " " + g.model)}" loading="eager" decoding="async" onerror="this.onerror=null;this.outerHTML='<div class=&quot;img-fallback&quot; style=&quot;display:flex;align-items:center;justify-content:center;width:100%;height:260px;color:var(--muted);&quot;>Image unavailable</div>';" />` : Nr(), h = Yt().includes(Number(l.id)), x = l.gallery && l.gallery.length > 1 ? `<div class="grid grid-2" style="margin-top:16px;">${l.gallery.slice(1).map((E) => `<img src="${c(E.url)}" alt="Additional vehicle view" style="width:100%;max-height:200px;object-fit:contain;border-radius:10px;background:var(--bg-deep);padding:8px;border:1px solid var(--border);" />`).join("")}</div>` : "", T = (((m = l.seller) == null ? void 0 : m.display_name) || "AS").split(" ").filter(Boolean).slice(0, 2).map((E) => E[0].toUpperCase()).join("") || "AS";
    i.innerHTML = `
      <section class="top-surface" aria-label="Vehicle Showroom Stage">
        <div class="showcase-inner">
          <div class="flex-between">
            <nav class="breadcrumb-line" aria-label="Breadcrumb">
              <a href="/" data-link>Home</a>
              <span>/</span>
              <a href="/bikes" data-link>Motorcycles</a>
              <span>/</span>
              <span>${c(g.year)} ${c(g.make)} ${c(g.model)}</span>
            </nav>
            <div class="flex-row">
              ${l.is_demo ? ze("DEMO DATA", "demo", "◈") : ""}
              ${ze(l.listing_state, "info", "•")}
              ${ze(`Docs: ${l.document_review_state.replaceAll("_", " ")}`, l.document_review_state === "reviewed" ? "success" : "warn", "✓")}
            </div>
          </div>

          <div class="poster-heading">
            <span class="eyebrow-label" style="justify-content:center;margin-bottom:10px;">
              <span class="status-dot"></span> ${c(g.city || "India")}${g.state ? `, ${c(g.state)}` : ""} · ${c(g.color || "Studio Edition")}
            </span>
            <small>${c(g.make)} · ${c(g.year)}</small>
            <h1>${c(g.model)} ${c(g.variant || "")}</h1>
          </div>

          <div class="photo-stage-box" id="detail-model-stage">
            ${k}
          </div>
        </div>

        <div class="spec-strip">
          <div class="spec-strip-cell spec-strip-price">
            <span class="label">${l.negotiable ? "Asking Price (Negotiable)" : "Fixed Asking Price"}</span>
            <span class="spec-value">${be(l.asking_price)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Year</span>
            <span class="spec-value">${c(g.year)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Odometer</span>
            <span class="spec-value">${jt(g.odometer_km)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Fuel</span>
            <span class="spec-value">${c(g.fuel_type)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Transmission</span>
            <span class="spec-value">${c(g.transmission)}</span>
          </div>
          <div class="spec-strip-actions">
            <button type="button" id="btn-book-ppi" class="btn btn-accent btn-sm">Book PPI (${be(I)})</button>
            <button type="button" id="btn-toggle-compare" class="btn btn-secondary btn-sm">${h ? "✓ In Comparison" : "+ Compare Bike"}</button>
            <button type="button" id="btn-chat-seller" class="btn btn-secondary btn-sm">Message Seller</button>
          </div>
        </div>
      </section>

      <section id="detail-magic-bento" class="section-block" aria-label="Technical Details, Inspection, and Seller Trust"></section>
    `;
    const v = () => {
      const E = is(l.id);
      if (E.limitHit)
        return X("Compare up to 3 motorcycles at once. Remove one from the comparison bar first.", "error"), E;
      const M = document.getElementById("btn-toggle-compare");
      return M && (M.textContent = E.selected ? "✓ In Comparison" : "+ Compare Bike"), w(E.selected), E;
    }, y = () => {
      if (!ge.user) {
        X("Please sign in first to book an inspection.", "error"), window.appNavigate(sn());
        return;
      }
      ct("Book Pre-Purchase Inspection (PPI/PDI)", `
        <div class="alert alert-demo" style="margin-bottom:14px;">
          <strong>Simulated Academic Checkout:</strong> Standard fee ${be(I)} (Comprehensive 1.4x). No real money is charged.
        </div>
        <form id="ppi-book-form" class="form-grid">
          <div class="field">
            <label for="ppi-pkg">Inspection Package</label>
            <select id="ppi-pkg" name="package_type">
              <option value="ppi_standard">PPI Standard (${be(I)})</option>
              <option value="ppi_comprehensive">PPI Comprehensive (${be(Math.round(I * 1.4))})</option>
            </select>
          </div>
          <div class="field">
            <label for="ppi-date">Preferred Date</label>
            <input id="ppi-date" name="preferred_date" type="date" required value="${new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10)}" />
          </div>
          <div class="field full">
            <label for="ppi-loc">Inspection Location</label>
            <input id="ppi-loc" name="location" required value="${c((g.city || "") + (g.state ? ", " + g.state : ""))}" />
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
      `, (E) => {
        E.querySelector("#ppi-book-form").addEventListener("submit", async (M) => {
          M.preventDefault();
          const _ = new FormData(M.target);
          try {
            const L = await ie("/api/inspections/bookings", {
              method: "POST",
              body: {
                listing_id: l.id,
                package_type: _.get("package_type"),
                preferred_date: _.get("preferred_date"),
                location: _.get("location"),
                payment_method: _.get("payment_method"),
                notes: _.get("notes") || null
              }
            });
            et(), X(`Simulated PPI Booking #${L.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${L.booking.id}`);
          } catch (L) {
            X(L.message, "error");
          }
        });
      });
    }, N = async () => {
      if (!ge.user) {
        X("Please sign in to message the seller.", "error"), window.appNavigate(sn());
        return;
      }
      if (ge.user.id === l.seller_id) {
        X("This is your own listing.", "info");
        return;
      }
      try {
        const E = await ie("/api/conversations", {
          method: "POST",
          body: {
            context_type: "listing",
            context_id: l.id,
            recipient_user_id: l.seller_id,
            initial_message: `Hi, I am interested in your ${g.year} ${g.make} ${g.model} (Listing #${l.id}).`
          }
        });
        window.appNavigate(`/messages?conv=${E.conversation.id}`);
      } catch (E) {
        X(E.message, "error");
      }
    }, F = async () => {
      if (!ge.user) {
        X("Sign in to add vehicles to My Garage.", "error"), window.appNavigate(sn());
        return;
      }
      try {
        await ie("/api/garage/vehicles", {
          method: "POST",
          body: { listing_id: l.id, current_odometer: g.odometer_km, purchase_price: l.asking_price }
        }), X("Added to My Garage with smart maintenance reminders!", "success"), window.appNavigate("/garage");
      } catch (E) {
        X(E.message, "error");
      }
    }, q = () => {
      if (!ge.user) {
        X("Sign in to report a listing.", "error");
        return;
      }
      ct("Report Listing", `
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
      `, (E) => {
        E.querySelector("#report-listing-form").addEventListener("submit", async (M) => {
          M.preventDefault();
          const _ = new FormData(M.target);
          try {
            await ie("/api/complaints", {
              method: "POST",
              body: { target_type: "listing", target_id: l.id, reason: _.get("reason"), details: _.get("details") }
            }), et(), X("Complaint submitted for admin moderation.", "success");
          } catch (L) {
            X(L.message, "error");
          }
        });
      });
    }, J = document.getElementById("detail-magic-bento");
    w(h), document.getElementById("btn-toggle-compare").addEventListener("click", v), document.getElementById("btn-book-ppi").addEventListener("click", y), document.getElementById("btn-chat-seller").addEventListener("click", N);
  } catch (f) {
    i.innerHTML = `<div class="alert alert-danger">${c(f.message)}</div>`;
  }
}
const fu = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderListingDetail: uv,
  renderMarketplace: dv
}, Symbol.toStringTag, { value: "Module" }));
function vu(i = "") {
  const u = String(i || "").match(/(\d+(?:\.\d+)?)\s*cc/i);
  return u ? Number(u[1]) : null;
}
function pv(i) {
  if (!i.length) return "";
  const u = Math.max(...i.map((g) => Number(g.asking_price) || 1), 1), o = Math.max(...i.map((g) => Number(g.vehicle.odometer_km) || 1), 1), m = 54, f = i.length * m + 34, l = i.map((g, I) => {
    const k = g.vehicle, h = I * m + 22, x = Math.max(12, Math.round(Number(g.asking_price) / u * 230)), T = Math.max(12, Math.round(Number(k.odometer_km) / o * 230));
    return `
        <text x="6" y="${h + 12}" font-size="11.5" font-weight="700" fill="#ffffff">${c(k.make)} ${c(k.model)}</text>
        <rect x="175" y="${h}" width="${x}" height="12" rx="2" fill="#ff5a00"/>
        <text x="${182 + x}" y="${h + 10}" font-size="10.5" fill="#ffb185">${c(be(g.asking_price))}</text>
        <rect x="175" y="${h + 17}" width="${T}" height="10" rx="2" fill="#4be398"/>
        <text x="${182 + T}" y="${h + 26}" font-size="10.5" fill="#adb4c2">${c(jt(k.odometer_km))}</text>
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
      <svg viewBox="0 0 540 ${f}" width="100%" role="img" aria-label="Motorcycle price and odometer visual comparison">${l}</svg>
    </div>`;
}
async function mv(i) {
  var k;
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
  let o = [], m = /* @__PURE__ */ new Map(), f = !1;
  try {
    o = (await ie("/api/bikes/options")).items || [];
  } catch (h) {
    u.innerHTML = `<div class="alert alert-danger">${c(h.message)}</div>`;
    return;
  }
  if (!o.length) {
    u.innerHTML = qt(
      "No motorcycles available to compare",
      "Publish or approve a bike listing first.",
      '<a href="/bikes" data-link class="btn btn-primary btn-sm">Go to Motorcycles</a>'
    );
    return;
  }
  const g = (new URLSearchParams(window.location.search).get("ids") || "").split(",").map((h) => Number(h.trim())).filter((h, x, T) => h && T.indexOf(h) === x && o.some((v) => v.id === h));
  if (g.length)
    vr(g);
  else {
    const h = Yt().filter((x, T, v) => v.indexOf(x) === T && o.some((y) => y.id === x));
    h.length !== Yt().length && vr(h);
  }
  const I = async () => {
    var re;
    const h = Yt().filter((b) => o.some((K) => K.id === b)).slice(0, 3), x = [h[0] || "", h[1] || "", h[2] || ""], T = h.length >= 2 ? h.filter((b) => !m.has(b)) : [];
    if (T.length)
      try {
        const b = await ie(`/api/listings?ids=${T.join(",")}&page_size=${T.length}`);
        for (const K of b.items || [])
          m.set(K.id, K);
      } catch (b) {
        u.innerHTML = `<div class="alert alert-danger">${c(b.message)}</div>`;
        return;
      }
    const v = h.length >= 2 ? h.map((b) => m.get(b)).filter(Boolean) : h.map((b) => {
      const K = o.find((z) => z.id === b);
      return K ? { id: K.id, asking_price: K.asking_price, vehicle: { year: K.year, make: K.make, model: K.model, odometer_km: 0 }, gallery: [] } : null;
    }).filter(Boolean), y = v.map((b) => Number(b.asking_price)), N = v.map((b) => Number(b.vehicle.odometer_km)), F = v.map((b) => Number(b.vehicle.year)), q = v.length ? Math.min(...y) : null, J = v.length ? Math.min(...N) : null, w = v.length ? Math.max(...F) : null, E = new Set(y).size > 1, M = new Set(N).size > 1, _ = new Set(F).size > 1, L = v.map((b) => vu(b.vehicle.engine_spec)).filter((b) => b !== null), C = L.length ? Math.max(...L) : null, B = v.length ? Math.max(...v.map((b) => {
      var K;
      return Number(((K = b.completeness) == null ? void 0 : K.completeness_score) || 0);
    })) : null, V = (/* @__PURE__ */ new Date()).getFullYear(), P = v.length < 2 ? [] : [
      {
        label: "Asking Price",
        values: v.map((b) => {
          const K = E && Number(b.asking_price) === q;
          return `<strong>${be(b.asking_price)}</strong>${K ? '<span class="cmp-winner">Lowest Price</span>' : ""}`;
        }),
        raw: v.map((b) => String(b.asking_price))
      },
      {
        label: "Negotiability",
        values: v.map((b) => b.negotiable ? "Negotiable" : "Fixed price"),
        raw: v.map((b) => String(!!b.negotiable))
      },
      {
        label: "Model Year",
        values: v.map((b) => {
          const K = _ && Number(b.vehicle.year) === w;
          return `${c(b.vehicle.year)}${K ? '<span class="cmp-winner">Newest</span>' : ""}`;
        }),
        raw: v.map((b) => String(b.vehicle.year))
      },
      {
        label: "Odometer",
        values: v.map((b) => {
          const K = M && Number(b.vehicle.odometer_km) === J;
          return `${jt(b.vehicle.odometer_km)}${K ? '<span class="cmp-winner">Lowest Km</span>' : ""}`;
        }),
        raw: v.map((b) => String(b.vehicle.odometer_km))
      },
      {
        label: "Avg. Annual Usage",
        values: v.map((b) => {
          const K = Math.max(1, V - Number(b.vehicle.year));
          return `${jt(Math.round(Number(b.vehicle.odometer_km) / K))} / yr`;
        }),
        raw: v.map((b) => String(Math.round(Number(b.vehicle.odometer_km) / Math.max(1, V - Number(b.vehicle.year)))))
      },
      {
        label: "Engine / Displacement",
        values: v.map((b) => {
          const K = vu(b.vehicle.engine_spec), z = v.length > 1 && K !== null && C !== null && K === C && new Set(L).size > 1;
          return `${c(b.vehicle.engine_spec || "Not specified")}${z ? '<span class="cmp-winner">Largest CC</span>' : ""}`;
        }),
        raw: v.map((b) => String(b.vehicle.engine_spec || ""))
      },
      {
        label: "Fuel & Gearbox",
        values: v.map((b) => `${c(b.vehicle.fuel_type)} · ${c(b.vehicle.transmission)}`),
        raw: v.map((b) => `${b.vehicle.fuel_type}|${b.vehicle.transmission}`)
      },
      {
        label: "Color Finish",
        values: v.map((b) => c(b.vehicle.color || "Not specified")),
        raw: v.map((b) => String(b.vehicle.color || ""))
      },
      {
        label: "Location",
        values: v.map((b) => `${c(b.vehicle.city || "India")}${b.vehicle.state ? `, ${c(b.vehicle.state)}` : ""}`),
        raw: v.map((b) => `${b.vehicle.city}|${b.vehicle.state}`)
      },
      {
        label: "Approved PPI Verdict",
        values: v.map(
          (b) => b.approved_inspection ? `${ze(`PPI ${b.approved_inspection.recommendation}`, b.approved_inspection.recommendation === "BUY" ? "success" : "warn", "✓")} <div class="small-text muted" style="margin-top:4px;">${c(b.approved_inspection.report_date)}</div>` : '<span class="muted">No approved PPI yet</span>'
        ),
        raw: v.map((b) => {
          var K;
          return ((K = b.approved_inspection) == null ? void 0 : K.recommendation) || "none";
        })
      },
      {
        label: "Listing Completeness",
        values: v.map((b) => {
          var H;
          const K = (H = b.completeness) == null ? void 0 : H.completeness_score;
          if (K == null) return "—";
          const z = v.length > 1 && Number(K) === B && new Set(v.map((ne) => {
            var W;
            return (W = ne.completeness) == null ? void 0 : W.completeness_score;
          })).size > 1;
          return `${K} / 100${z ? '<span class="cmp-winner">Most Complete</span>' : ""}`;
        }),
        raw: v.map((b) => {
          var K;
          return String(((K = b.completeness) == null ? void 0 : K.completeness_score) ?? "");
        })
      },
      {
        label: "Document Review",
        values: v.map(
          (b) => ze(String(b.document_review_state || "pending").replaceAll("_", " "), b.document_review_state === "reviewed" ? "success" : "warn", "•")
        ),
        raw: v.map((b) => b.document_review_state)
      },
      {
        label: "Seller & Trust Badges",
        values: v.map((b) => {
          var K, z, H;
          return `
          <div><strong>${c(((K = b.seller) == null ? void 0 : K.display_name) || "Seller")}</strong> <span class="small-text muted">(${c((((z = b.seller) == null ? void 0 : z.seller_type) || "").replaceAll("_", " "))})</span></div>
          <div class="flex-row" style="margin-top:6px;">${Cu(((H = b.seller) == null ? void 0 : H.verified_badges) || [])}</div>
        `;
        }),
        raw: v.map((b) => {
          var K, z;
          return `${(K = b.seller) == null ? void 0 : K.display_name}|${(((z = b.seller) == null ? void 0 : z.verified_badges) || []).join(",")}`;
        })
      },
      {
        label: "Lifecycle Actions",
        values: v.map((b) => `
          <div class="flex-row">
            <a href="/listings/${b.id}" data-link class="btn btn-primary btn-sm">Inspect →</a>
            <a href="/parts?vehicle_category=bike&make=${encodeURIComponent(b.vehicle.make)}&model=${encodeURIComponent(b.vehicle.model)}&year=${b.vehicle.year}" data-link class="btn btn-secondary btn-sm">Parts</a>
          </div>
        `),
        raw: v.map((b) => String(b.id)),
        alwaysShow: !0
      }
    ], te = f ? P.filter((b) => b.alwaysShow || new Set(b.raw).size > 1) : P;
    u.innerHTML = `
      <div class="card section-block">
        <div class="flex-between" style="margin-bottom:14px;">
          <div>
            <h2 class="h3">Select Two Motorcycles to Compare</h2>
            <p class="small-text muted" style="margin:0;">Select two motorcycles to compare (up to 3 supported), or click <strong>+ Compare</strong> on any listing card.</p>
          </div>
          ${v.length >= 2 ? `
          <label class="flex-row small-text" style="cursor:pointer;">
            <input type="checkbox" id="cmp-diff-toggle" ${f ? "checked" : ""} style="width:auto;" />
            <span>Highlight Differences Only</span>
          </label>` : ""}
        </div>

        <div class="compare-slot-bar">
          ${[0, 1, 2].map((b) => {
      const K = Number(x[b]) || 0, z = new Set(
        x.map((H, ne) => ne !== b ? Number(H) : 0).filter(Boolean)
      );
      return `
            <div class="field">
              <div class="flex-between" style="margin-bottom:4px;">
                <label for="cmp-slot-${b}" style="margin:0;">Motorcycle ${b + 1}${b === 2 ? " (Optional)" : ""}</label>
                ${K ? `<button type="button" class="btn btn-ghost btn-sm cmp-slot-clear-btn" data-slot="${b}" style="padding:2px 8px;font-size:11px;">Clear</button>` : ""}
              </div>
              <select id="cmp-slot-${b}" class="cmp-slot-select" data-slot="${b}">
                <option value="">— Select a motorcycle —</option>
                ${o.map((H) => {
        var ae, Z, $;
        const ne = K === H.id, W = z.has(H.id);
        return `
                  <option value="${H.id}" ${ne ? "selected" : ""} ${W ? "disabled" : ""}>
                    ${c(H.year ?? ((ae = H.vehicle) == null ? void 0 : ae.year))} ${c(H.make ?? ((Z = H.vehicle) == null ? void 0 : Z.make))} ${c(H.model ?? (($ = H.vehicle) == null ? void 0 : $.model))} (${be(H.asking_price)})${W ? " — Already selected" : ""}
                  </option>`;
      }).join("")}
              </select>
            </div>`;
    }).join("")}
        </div>
      </div>

      ${v.length < 2 ? qt(
      v.length === 0 ? "Select two motorcycles to compare" : "Select one more motorcycle to compare",
      v.length === 0 ? "Choose Motorcycle 1 and Motorcycle 2 from the dropdowns above to view the side-by-side specification comparison." : `${c(v[0].vehicle.year)} ${c(v[0].vehicle.make)} ${c(v[0].vehicle.model)} is selected. Pick a second motorcycle above to start comparing.`
    ) : `
        <div class="compare-matrix-wrap section-block">
          <table class="compare-table">
            <thead>
              <tr>
                <th class="cmp-metric-col">Specification</th>
                ${v.map((b) => {
      var H, ne;
      const K = b.vehicle;
      return `
                      <th class="compare-bike-head">
                        <div class="compare-bike-photo">${(ne = (H = b.gallery) == null ? void 0 : H[0]) != null && ne.url ? `<img src="${c(b.gallery[0].url)}" alt="${c(K.year + " " + K.make + " " + K.model)}" />` : Nr()}</div>
                        <div class="flex-between" style="align-items:flex-start;">
                          <div>
                            <div class="small-text" style="color:var(--accent);font-weight:800;letter-spacing:0.12em;text-transform:uppercase;">${c(K.make)} · ${c(K.year)}</div>
                            <a href="/listings/${b.id}" data-link style="font-size:17px;font-weight:800;color:#ffffff;text-transform:uppercase;">${c(K.model)}</a>
                            <div class="small-text muted">${c(K.variant || "")}</div>
                          </div>
                          <button type="button" class="btn btn-ghost btn-sm cmp-remove-btn" data-id="${b.id}" title="Remove from comparison">✕</button>
                        </div>
                      </th>`;
    }).join("")}
              </tr>
            </thead>
            <tbody>
              ${te.map((b) => `
                    <tr class="${new Set(b.raw).size > 1 ? "cmp-row-diff" : ""}">
                      <td class="cmp-metric-col">${c(b.label)}</td>
                      ${b.values.map((z) => `<td class="tabular">${z}</td>`).join("")}
                    </tr>`).join("")}
            </tbody>
          </table>
        </div>

        ${pv(v)}
      `}
    `, (re = document.getElementById("cmp-diff-toggle")) == null || re.addEventListener("change", (b) => {
      f = b.target.checked, I();
    }), u.querySelectorAll(".cmp-slot-select").forEach((b) => {
      b.addEventListener("change", () => {
        const K = [];
        u.querySelectorAll(".cmp-slot-select").forEach((z) => {
          const H = Number(z.value);
          H && !K.includes(H) && K.push(H);
        }), vr(K), I();
      });
    }), u.querySelectorAll(".cmp-slot-clear-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const K = Number(b.dataset.slot), z = document.getElementById(`cmp-slot-${K}`);
        z && (z.value = "");
        const H = [];
        u.querySelectorAll(".cmp-slot-select").forEach((ne) => {
          const W = Number(ne.value);
          W && !H.includes(W) && H.push(W);
        }), vr(H), I();
      });
    }), u.querySelectorAll(".cmp-remove-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const K = Number(b.dataset.id);
        vr(Yt().filter((z) => z !== K)), I();
      });
    });
  };
  (k = document.getElementById("cmp-clear-btn")) == null || k.addEventListener("click", () => {
    Rm(), I();
  }), I();
}
const fv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderBikeCompare: mv
}, Symbol.toStringTag, { value: "Module" })), vv = Array.from({ length: 22 }, (i, u) => 2026 - u), hv = [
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
], tl = [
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
], gv = [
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
], hu = {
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
function yv(i, u) {
  let o = i[0], m = 1 / 0;
  for (const f of i) {
    const l = Math.abs(f - u);
    l < m && (m = l, o = f);
  }
  return o;
}
function bv(i, u) {
  var g;
  const o = i.valuation, m = i.request, f = !!(i.saved && (m != null && m.id)), l = Array.isArray(o.comparables) ? o.comparables : [];
  return `
    <div class="card">
      <div class="flex-between">
        <div>
          <h2 class="h2">Indicative Valuation Result</h2>
          <p class="small-text muted" style="margin:2px 0 0;">
            ${c(m.year)} ${c(m.make)} ${c(m.model)} ${c(m.variant || "")}
          </p>
        </div>
        <div class="flex-row">
          ${f ? ze(`Saved #${m.id}`, "success", "✓") : ze("Guest Preview", "warn", "◐")}
          ${ze(`Confidence: ${o.confidence}`, o.confidence === "medium" ? "info" : "warn", "◐")}
        </div>
      </div>

      ${m.photo_url ? `
        <div style="margin:12px 0;">
          <img src="${c(m.photo_url)}" alt="Uploaded motorcycle reference" style="max-height:170px;border-radius:8px;border:1px solid var(--border);object-fit:contain;background:var(--bg-deep);padding:4px;" />
        </div>` : ""}

      <div class="price-tag" style="font-size:1.55rem;margin:10px 0 6px;color:var(--accent-text);">
        ${be(o.estimate_low)} – ${be(o.estimate_high)}
      </div>
      <p class="small-text muted">
        Estimate Date: ${c(o.estimate_date)} • Asking Price: ${be(m.asking_price)} • Odometer: ${jt(m.odometer_km)}
      </p>

      ${o.asking_assessment ? `<p class="alert alert-info small-text" style="margin:10px 0;">${c(o.asking_assessment)}</p>` : ""}

      <p class="small-text"><strong>Data Basis (${o.comparables_count ?? l.length} comparables):</strong> ${c(o.data_basis)}</p>

      ${l.length ? `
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
              ${l.map(
    (I) => `
                <tr>
                  <td>${I.listing_id ? `<a href="/listings/${I.listing_id}" data-link><strong>${c(I.make)} ${c(I.model)}</strong></a>` : `${c(I.make)} ${c(I.model)}`}</td>
                  <td class="tabular">${c(I.year)}</td>
                  <td class="tabular">${jt(I.odometer_km)}</td>
                  <td class="tabular"><strong>${be(I.price)}</strong></td>
                  <td class="small-text muted">${c(String(I.source || "").replaceAll("_", " "))}</td>
                </tr>`
  ).join("")}
            </tbody>
          </table>
        </div>` : ""}

      <p class="small-text"><strong>Missing / Unverified Factors:</strong></p>
      <ul class="small-text muted" style="padding-left:18px;margin-bottom:10px;">
        ${(o.missing_info || []).map((I) => `<li>${c(I)}</li>`).join("")}
      </ul>
      <div class="alert alert-warn small-text">${c(o.limitations)}</div>

      <div style="border-top:1px solid var(--border);margin-top:14px;padding-top:14px;">
        ${f ? `
          <div class="form-grid" style="margin-bottom:10px;">
            <div class="field">
              <label for="vw-ppi-pkg">PPI Package</label>
              <select id="vw-ppi-pkg">
                <option value="ppi_standard">PPI Standard (${be(u)})</option>
                <option value="ppi_comprehensive">PPI Comprehensive (${be(Math.round(u * 1.4))})</option>
              </select>
            </div>
            <div class="field">
              <label for="vw-ppi-date">Preferred Date</label>
              <input id="vw-ppi-date" type="date" value="${new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10)}" />
            </div>
          </div>
          <div class="flex-row">
            <button type="button" id="vw-book-ppi-btn" class="btn btn-primary btn-sm">🔍 Book PPI Inspection</button>
            <a href="/bikes?make=${encodeURIComponent(m.make)}" data-link class="btn btn-secondary btn-sm">Browse Similar Bikes</a>
            <a href="/parts?vehicle_category=bike&make=${encodeURIComponent(m.make)}&model=${encodeURIComponent(m.model)}&year=${encodeURIComponent(m.year)}" data-link class="btn btn-ghost btn-sm">Check Parts</a>
          </div>
        ` : `
          <div class="flex-row">
            <a href="${c(sn())}" data-link class="btn btn-primary btn-sm">Sign In to Save &amp; Book PPI →</a>
            <a href="/bikes?make=${encodeURIComponent(m.make)}" data-link class="btn btn-secondary btn-sm">Browse Similar Bikes</a>
          </div>
        `}
      </div>
    </div>

    ${(g = i.similar_listings) != null && g.length ? `
      <div class="card">
        <h3 class="h3">Similar Platform Motorcycles</h3>
        <div id="vw-similar-grid" class="similar-bikes-grid" style="padding-top:12px;">
          ${i.similar_listings.map(sl).join("")}
        </div>
      </div>` : ""}
  `;
}
async function kv(i) {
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
            ${vv.map((L) => `<option value="${L}" ${L === 2022 ? "selected" : ""}>${L}</option>`).join("")}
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
            ${hv.map((L) => `<option value="${L.value}" ${L.value === 8500 ? "selected" : ""}>${c(L.label)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="vw-price">Seller Asking Price (₹)</label>
          <select id="vw-price" name="asking_price" required>
            ${tl.map((L, C) => {
    const B = C === 0 ? `Under ₹1,00,000 (~${be(L)})` : C === tl.length - 1 ? `${be(L)}+` : be(L);
    return `<option value="${L}" ${L === 245e3 ? "selected" : ""}>${c(B)}</option>`;
  }).join("")}
          </select>
        </div>
        <div class="field">
          <label for="vw-loc">City / Location</label>
          <select id="vw-loc" name="location" required></select>
        </div>
        <div class="field full">
          <label for="vw-photo">Optional Reference Photo (JPEG/PNG/WEBP${ge.user ? "" : " — sign in to attach"})</label>
          <input id="vw-photo" type="file" accept="image/jpeg,image/png,image/webp" ${ge.user ? "" : "disabled"} />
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
            ${ge.user ? "Generate &amp; Save Indicative Estimate" : "Preview Indicative Estimate"}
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
            ${ge.user ? "" : `
              <div class="alert alert-info small-text" style="margin-top:8px;">
                Visitors can preview instant estimates immediately. <a href="${c(sn())}" data-link><strong>Sign in</strong></a> to save evaluations and convert any request into a PPI booking.
              </div>`}
          </div>
        </div>

        <div id="vw-history-box" class="card">
          <div class="flex-between" style="margin-bottom:8px;">
            <h3 class="h3" style="margin:0;">Your Saved Evaluations</h3>
            ${ge.user ? "" : `<a href="${c(sn())}" data-link class="btn btn-ghost btn-sm">Sign In</a>`}
          </div>
          <div id="vw-history-list" class="small-text muted">
            ${ge.user ? "Loading saved evaluations..." : "Sign in to save evaluations and revisit them anytime."}
          </div>
        </div>
      </div>
    </div>
  `;
  const u = document.getElementById("vw-cat"), o = document.getElementById("vw-make"), m = document.getElementById("vw-model"), f = document.getElementById("vw-variant"), l = document.getElementById("vw-price"), g = document.getElementById("vw-loc");
  let I = [], k = !1, h = 0;
  l.addEventListener("change", () => {
    k = !0;
  });
  const x = (L = []) => {
    var P;
    const C = g.value || ((P = ge.user) == null ? void 0 : P.city) || "Pune", B = /* @__PURE__ */ new Set([...gv, ...L.filter(Boolean)]);
    B.add(C);
    const V = [...B].sort((te, re) => te.localeCompare(re));
    g.innerHTML = V.map((te) => `<option value="${c(te)}">${c(te)}</option>`).join(""), g.value = B.has(C) ? C : V[0] || "Pune";
  }, T = () => {
    if (k) return;
    const L = o.value, C = m.value, B = I.find(
      (V) => V.make === L && V.model === C && Number(V.asking_price) > 0
    );
    B && (l.value = String(yv(tl, Number(B.asking_price))));
  }, v = () => {
    const L = f.value, C = o.value, B = m.value, V = [
      ...new Set(
        I.filter((P) => P.make === C && P.model === B && P.variant).map((P) => String(P.variant).trim())
      )
    ].sort((P, te) => P.localeCompare(te));
    f.innerHTML = [
      '<option value="">-- Any / Standard Variant --</option>',
      ...V.map((P) => `<option value="${c(P)}">${c(P)}</option>`)
    ].join(""), f.value = V.includes(L) ? L : "";
  }, y = () => {
    const L = m.value, C = o.value, B = [
      ...new Set(I.filter((V) => V.make === C).map((V) => V.model))
    ].sort((V, P) => V.localeCompare(P));
    m.innerHTML = B.map((V) => `<option value="${c(V)}">${c(V)}</option>`).join(""), B.includes(L) ? m.value = L : C === "KTM" && B.includes("390 Duke") ? m.value = "390 Duke" : B.length && (m.value = B[0]), v(), T();
  }, N = () => {
    const L = o.value, C = [...new Set(I.map((B) => B.make))].sort((B, V) => B.localeCompare(V));
    o.innerHTML = C.map((B) => `<option value="${c(B)}">${c(B)}</option>`).join(""), C.includes(L) ? o.value = L : C.includes("KTM") ? o.value = "KTM" : C.length && (o.value = C[0]), y();
  }, F = async (L) => {
    const C = ++h, B = hu[L] || hu.bike;
    I = [...B], N();
    try {
      const V = await ie(`/api/listings?category=${encodeURIComponent(L)}&page_size=100`);
      if (C !== h || !i.isConnected) return;
      const P = (V.items || []).map((re) => ({
        make: re.vehicle.make,
        model: re.vehicle.model,
        variant: re.vehicle.variant || "",
        asking_price: Number(re.asking_price) || 0,
        city: re.vehicle.city || ""
      })), te = /* @__PURE__ */ new Map();
      [...P, ...B].forEach((re) => {
        const b = `${re.make.toLowerCase()}|${re.model.toLowerCase()}|${String(re.variant || "").toLowerCase()}`;
        te.has(b) || te.set(b, re);
      }), I = [...te.values()], x(P.map((re) => re.city)), N();
    } catch {
    }
  };
  x(), F(u.value), u.addEventListener("change", () => {
    k = !1, F(u.value);
  }), o.addEventListener("change", y), m.addEventListener("change", () => {
    v(), T();
  });
  const q = document.getElementById("vw-consent"), J = document.getElementById("vw-contact-wrap");
  q.addEventListener("change", () => {
    J.classList.toggle("hidden", !q.checked);
  });
  const w = (L) => {
    const C = document.getElementById("vw-similar-grid");
    C && (ll(C), ol(C));
    const B = document.getElementById("vw-book-ppi-btn");
    B && (L != null && L.id) && B.addEventListener("click", () => {
      Ke(B, async () => {
        var V, P;
        try {
          const te = ((V = document.getElementById("vw-ppi-pkg")) == null ? void 0 : V.value) || "ppi_standard", re = ((P = document.getElementById("vw-ppi-date")) == null ? void 0 : P.value) || new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10), b = await ie("/api/inspections/bookings", {
            method: "POST",
            body: {
              vehicle_request_id: L.id,
              package_type: te,
              preferred_date: re,
              location: L.location,
              notes: `External vehicle evaluation #${L.id}: ${L.year} ${L.make} ${L.model}`,
              payment_method: "simulated_upi"
            }
          });
          X(`Simulated PPI Booking #${b.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${b.booking.id}`);
        } catch (te) {
          X(te.message, "error");
        }
      });
    });
  }, E = (L) => {
    const C = document.getElementById("vw-result-box"), B = ge.publicSettings.inspection_fee_bike;
    C.innerHTML = bv(L, B), w(L.request);
  }, M = async () => {
    if (!ge.user) return;
    const L = document.getElementById("vw-history-list");
    try {
      const C = await ie("/api/vehicle-want");
      if (!C.requests.length) {
        L.textContent = "No saved evaluations yet. Submit the form to generate one.";
        return;
      }
      L.innerHTML = C.requests.map(
        (B) => `
          <div style="border-top:1px solid var(--border);padding:10px 0;" class="flex-between">
            <div>
              <strong>${c(B.year)} ${c(B.make)} ${c(B.model)}</strong> — Asking ${be(B.asking_price)}
              <div class="small-text muted">
                Indicative: ${be(B.estimate_low)} – ${be(B.estimate_high)} (${Qt(B.estimate_date)})
              </div>
              <div style="margin-top:4px;">${ze(B.status.replaceAll("_", " "), B.status === "inspection_requested" ? "success" : "info", "•")}</div>
            </div>
            <div class="flex-row">
              <button type="button" class="btn btn-secondary btn-sm vw-view-btn" data-id="${B.id}">Open</button>
              <button type="button" class="btn btn-ghost btn-sm vw-del-btn" data-id="${B.id}" title="Delete evaluation">✕</button>
            </div>
          </div>`
      ).join(""), L.querySelectorAll(".vw-view-btn").forEach((B) => {
        B.addEventListener("click", async () => {
          try {
            const V = await ie(`/api/vehicle-want/${B.dataset.id}`);
            E(V);
          } catch (V) {
            X(V.message, "error");
          }
        });
      }), L.querySelectorAll(".vw-del-btn").forEach((B) => {
        B.addEventListener("click", async () => {
          try {
            await ie(`/api/vehicle-want/${B.dataset.id}`, { method: "DELETE" }), X("Evaluation removed.", "info"), M();
          } catch (V) {
            X(V.message, "error");
          }
        });
      });
    } catch {
      L.textContent = "Unable to load evaluation history.";
    }
  };
  await M();
  const _ = document.getElementById("vehicle-want-form");
  _.addEventListener("submit", (L) => {
    L.preventDefault(), Ke(_, async () => {
      const C = new FormData(_), B = {
        category: C.get("category"),
        make: C.get("make"),
        model: C.get("model"),
        variant: C.get("variant") || null,
        year: Number(C.get("year")),
        odometer_km: Number(C.get("odometer_km")),
        asking_price: Number(C.get("asking_price")),
        location: C.get("location"),
        notes: C.get("notes") || null,
        seller_contact_consent: q.checked,
        seller_contact_note: C.get("seller_contact_note") || null,
        photo_file_id: null
      };
      try {
        if (!ge.user) {
          const te = await ie("/api/vehicle-want/preview", { method: "POST", body: B });
          E(te), X("Indicative valuation preview generated!", "success");
          return;
        }
        const V = document.getElementById("vw-photo");
        if (V.files && V.files[0]) {
          const te = await Wn(V.files[0], "private_doc", "vehicle_request");
          B.photo_file_id = te.file.id;
        }
        const P = await ie("/api/vehicle-want", { method: "POST", body: B });
        E(P), X("Evaluation saved!", "success"), M();
      } catch (V) {
        X(V.message, "error");
      }
    });
  });
}
const _v = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderVehicleWant: kv
}, Symbol.toStringTag, { value: "Module" }));
async function wv(i) {
  if (!ge.user) {
    i.innerHTML = qt(
      "Sign in to manage Pre-Purchase Inspections (PPI/PDI)",
      "Customers, inspectors, garage partners, and admins can track inspection bookings, 12-section checklists, evidence, and PDF reports.",
      `<a href="${c(sn())}" data-link class="btn btn-primary">Sign In</a>`
    );
    return;
  }
  const u = new URLSearchParams(window.location.search);
  let o = u.get("booking") ? Number(u.get("booking")) : null, m = 0;
  const f = wt("inspector", "garage_partner", "admin");
  i.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Verified Diagnostics &amp; Evidence</span>
        <h1 class="h1" style="margin-top:10px;">Pre-Purchase Inspections (PPI / PDI)</h1>
        <p class="muted">12-section component checklist, photo evidence, repair estimates, and admin-reviewed BUY / NEGOTIATE / AVOID reports.</p>
      </div>
      <div class="flex-row">
        <button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="mine">My Bookings</button>
        ${f ? '<button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="assigned">Assigned to Me</button>' : ""}
        ${wt("admin") ? '<button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="all">All Bookings (Admin)</button>' : ""}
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
  let l = wt("inspector", "garage_partner") && !wt("admin") ? "assigned" : "mine";
  const g = () => {
    i.querySelectorAll(".scope-tab").forEach((h) => {
      const x = h.dataset.scope === l;
      h.classList.toggle("btn-primary", x), h.classList.toggle("btn-secondary", !x), h.setAttribute("aria-pressed", String(x));
    }), i.querySelectorAll(".insp-item-btn").forEach((h) => {
      const x = Number(h.dataset.id) === Number(o);
      h.classList.toggle("active", x), h.setAttribute("aria-pressed", String(x)), x ? h.setAttribute("aria-current", "true") : h.removeAttribute("aria-current");
    });
  }, I = async (h = !1) => {
    const x = document.getElementById("insp-list"), T = document.getElementById("insp-detail");
    g();
    try {
      const v = await ie(`/api/inspections/bookings?scope=${l}`);
      if (!v.bookings.length) {
        o = null, x.innerHTML = `<p class="small-text muted">No bookings in '${c(l)}' view. Book a PPI from any motorcycle listing or Evaluate a Bike.</p>`, !h && T && (delete T.dataset.loaded, T.classList.remove("is-loading"), T.innerHTML = '<p class="muted">No inspection bookings found in this view.</p>');
        return;
      }
      (!o || !v.bookings.some((y) => Number(y.id) === Number(o))) && (h || (o = Number(v.bookings[0].id))), x.innerHTML = v.bookings.map(
        (y) => `
          <button type="button" class="insp-item-btn${Number(y.id) === Number(o) ? " active" : ""}" data-id="${y.id}" aria-pressed="${Number(y.id) === Number(o) ? "true" : "false"}">
            <div class="flex-between">
              <strong>#${y.id} • ${c(y.year)} ${c(y.make)} ${c(y.model)}</strong>
              ${st(y.status)}
            </div>
            <div class="small-text muted">${c(y.location)} • Preferred: ${Qt(y.preferred_date)}</div>
            <div class="small-text muted">Fee: ${be(y.fee_amount)} (${c(y.payment_status)})</div>
          </button>`
      ).join(""), x.querySelectorAll(".insp-item-btn").forEach((y) => {
        y.addEventListener("click", () => k(y.dataset.id));
      }), g(), !h && o && await k(o);
    } catch (v) {
      x.innerHTML = `<div class="alert alert-danger">${c(v.message)}</div>`;
    }
  }, k = async (h) => {
    const x = document.getElementById("insp-detail");
    o = Number(h), g();
    const T = ++m;
    x.dataset.loaded === "1" ? x.classList.add("is-loading") : x.innerHTML = '<div class="spinner"></div>';
    try {
      const v = await ie(`/api/inspections/bookings/${h}`);
      if (T !== m) return;
      x.classList.remove("is-loading"), x.dataset.loaded = "1";
      const y = v.booking, N = v.vehicle, F = v.assignments[0] || null, q = wt("admin") || F && F.assignee_user_id === ge.user.id && (F.assignee_type !== "garage_partner" || F.acceptance_state === "accepted"), J = F && F.assignee_user_id === ge.user.id && F.acceptance_state === "pending", w = v.report ? `
          <div class="alert ${v.report.recommendation === "BUY" ? "alert-success" : v.report.recommendation === "AVOID" ? "alert-danger" : "alert-warn"}">
            <div class="flex-between">
              <div>
                <strong>Recommendation: ${c(v.report.recommendation)}</strong> (Report v${v.report.version} • ${c(v.report.report_date)})
              </div>
              ${st(v.report.review_status)}
            </div>
            <p style="margin-top:6px;">${c(v.report.recommendation_reasons)}</p>
            <p class="small-text">
              <strong>Estimated Repair Band:</strong> ${be(v.report.repair_total_low)} – ${be(v.report.repair_total_high)}<br/>
              <strong>Assumptions:</strong> ${c(v.report.repair_assumptions)}
            </p>
            ${v.report.market_val_low !== null ? `
              <p class="small-text">
                <strong>Market Range:</strong> ${be(v.report.market_val_low)} – ${be(v.report.market_val_high)}
                | <strong>Negotiation Band:</strong> ${be(v.report.negotiation_low)} – ${be(v.report.negotiation_high)}<br/>
                <em>Basis: ${c(v.report.valuation_basis)}</em>
              </p>` : `<p class="small-text"><em>${c(v.report.valuation_basis || "Market valuation omitted due to sparse comparables.")}</em></p>`}
            <p class="small-text"><strong>Limitations:</strong> ${c(v.report.limitations)}</p>
            <a href="/api/inspections/bookings/${y.id}/report.pdf" target="_blank" class="btn btn-secondary btn-sm">⬇ Download PDF Report</a>
          </div>` : `<div class="alert alert-info small-text">
             ${v.pending_report_count > 0 ? "An inspection report was submitted and is awaiting admin review/approval." : "No formal report submitted yet."}
           </div>`;
      x.innerHTML = `
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <h2 class="h2">Booking #${y.id} — ${c(N.year)} ${c(N.make)} ${c(N.model)}</h2>
            <p class="small-text muted">${jt(N.odometer_km)} • ${c(y.location)} • Customer: ${c(v.customer.full_name)}</p>
          </div>
          ${st(y.status)}
        </div>

        ${F ? `
          <div class="alert alert-info small-text" style="margin-bottom:10px;">
            <strong>Assigned To:</strong> ${c(F.assignee_name)} (${c(F.assignee_type)}) —
            Acceptance: ${st(F.acceptance_state)}
            ${J ? `
              <div class="flex-row" style="margin-top:8px;">
                <button type="button" class="btn btn-success btn-sm" id="btn-accept-assign">Accept Assignment</button>
                <button type="button" class="btn btn-danger btn-sm" id="btn-reject-assign">Reject Assignment</button>
              </div>` : ""}
          </div>` : '<div class="alert alert-warn small-text" style="margin-bottom:10px;">Awaiting admin assignment to an inspector or garage partner.</div>'}

        ${w}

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
        (E) => `
                  <tr data-key="${c(E.item_key)}">
                    <td><strong>${c(E.item_label)}</strong><div class="small-text muted">${c(E.section.replaceAll("_", " "))}</div></td>
                    <td>
                      <select class="ck-state" ${q ? "" : "disabled"}>
                        <option value="not_tested" ${E.state === "not_tested" ? "selected" : ""}>not_tested</option>
                        <option value="not_checked" ${E.state === "not_checked" ? "selected" : ""}>not_checked</option>
                        <option value="not_applicable" ${E.state === "not_applicable" ? "selected" : ""}>not_applicable</option>
                        <option value="checked" ${E.state === "checked" ? "selected" : ""}>checked</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-cond" ${q ? "" : "disabled"}>
                        <option value="na" ${E.condition_rating === "na" ? "selected" : ""}>na</option>
                        <option value="good" ${E.condition_rating === "good" ? "selected" : ""}>good</option>
                        <option value="fair" ${E.condition_rating === "fair" ? "selected" : ""}>fair</option>
                        <option value="attention" ${E.condition_rating === "attention" ? "selected" : ""}>attention</option>
                        <option value="critical" ${E.condition_rating === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-sev" ${q ? "" : "disabled"}>
                        <option value="none" ${E.severity === "none" ? "selected" : ""}>none</option>
                        <option value="minor" ${E.severity === "minor" ? "selected" : ""}>minor</option>
                        <option value="moderate" ${E.severity === "moderate" ? "selected" : ""}>moderate</option>
                        <option value="major" ${E.severity === "major" ? "selected" : ""}>major</option>
                        <option value="critical" ${E.severity === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td style="min-width:130px;">
                      <input type="number" class="ck-low" value="${E.repair_est_low}" min="0" placeholder="Min" style="width:60px;" ${q ? "" : "disabled"} />
                      <input type="number" class="ck-high" value="${E.repair_est_high}" min="0" placeholder="Max" style="width:60px;" ${q ? "" : "disabled"} />
                    </td>
                    <td style="min-width:160px;">
                      <input type="text" class="ck-defect" value="${c(E.defect_description || E.remarks || "")}" placeholder="Findings / remarks" ${q ? "" : "disabled"} />
                    </td>
                  </tr>`
      ).join("")}
              </tbody>
            </table>
          </div>
          ${q ? '<button type="submit" class="btn btn-primary btn-sm" style="align-self:flex-start;">Save Checklist Progress</button>' : ""}
        </form>

        <div class="section-block" style="margin-top:16px;">
          <h3 class="h3">Photo Evidence (${v.evidence.length})</h3>
          <div class="grid grid-3" style="margin-bottom:10px;">
            ${v.evidence.map(
        (E) => `
              <div class="card" style="padding:8px;">
                <img src="${c(E.url)}" alt="${c(E.caption)}" style="width:100%;height:110px;object-fit:cover;border-radius:6px;" />
                <div class="small-text" style="margin-top:4px;">${c(E.caption)}</div>
              </div>`
      ).join("") || '<p class="small-text muted">No evidence uploaded yet.</p>'}
          </div>
          ${q ? `
            <form id="evidence-form" class="flex-row">
              <input type="file" id="ev-file" accept="image/jpeg,image/png,image/webp" required />
              <input type="text" id="ev-caption" placeholder="Caption linked to finding" required style="padding:6px 10px;border:1px solid var(--border-strong);border-radius:6px;" />
              <button type="submit" class="btn btn-secondary btn-sm">Upload Evidence</button>
            </form>` : ""}
        </div>

        ${q ? `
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
      `, J && (x.querySelector("#btn-accept-assign").addEventListener("click", async () => {
        try {
          await ie(`/api/inspections/bookings/${y.id}/respond`, {
            method: "POST",
            body: { acceptance_state: "accepted", response_note: "Accepted by partner" }
          }), X("Assignment accepted!", "success"), await k(y.id), I(!0);
        } catch (E) {
          X(E.message, "error");
        }
      }), x.querySelector("#btn-reject-assign").addEventListener("click", async () => {
        try {
          await ie(`/api/inspections/bookings/${y.id}/respond`, {
            method: "POST",
            body: { acceptance_state: "rejected", response_note: "Unavailable for slot" }
          }), X("Assignment rejected.", "info"), await k(y.id), I(!0);
        } catch (E) {
          X(E.message, "error");
        }
      })), q && (x.querySelector("#checklist-form").addEventListener("submit", async (E) => {
        E.preventDefault(), await Ke(E.target, async () => {
          const M = [];
          x.querySelectorAll("tbody tr[data-key]").forEach((_) => {
            M.push({
              item_key: _.dataset.key,
              state: _.querySelector(".ck-state").value,
              condition_rating: _.querySelector(".ck-cond").value,
              severity: _.querySelector(".ck-sev").value,
              repair_est_low: Number(_.querySelector(".ck-low").value || 0),
              repair_est_high: Number(_.querySelector(".ck-high").value || 0),
              defect_description: _.querySelector(".ck-defect").value || null
            });
          });
          try {
            await ie(`/api/inspections/bookings/${y.id}/checklist`, { method: "PUT", body: { items: M } }), X("Checklist saved! (Untested items remain strictly marked not passed.)", "success"), await k(y.id), I(!0);
          } catch (_) {
            X(_.message, "error");
          }
        });
      }), x.querySelector("#evidence-form").addEventListener("submit", async (E) => {
        E.preventDefault(), await Ke(E.target, async () => {
          const M = x.querySelector("#ev-file").files[0], _ = x.querySelector("#ev-caption").value;
          try {
            const L = await Wn(M, "inspection_evidence", "inspection_booking", y.id);
            await ie(`/api/inspections/bookings/${y.id}/evidence`, {
              method: "POST",
              body: { file_id: L.file.id, caption: _ }
            }), X("Evidence photo uploaded!", "success"), await k(y.id);
          } catch (L) {
            X(L.message, "error");
          }
        });
      }), x.querySelector("#submit-report-form").addEventListener("submit", async (E) => {
        E.preventDefault(), await Ke(E.target, async () => {
          const M = new FormData(E.target);
          try {
            await ie(`/api/inspections/bookings/${y.id}/report`, {
              method: "POST",
              body: {
                recommendation: M.get("recommendation"),
                recommendation_reasons: M.get("recommendation_reasons"),
                repair_assumptions: M.get("repair_assumptions")
              }
            }), X("Report submitted for admin approval!", "success"), await k(y.id), I(!0);
          } catch (_) {
            X(_.message, "error");
          }
        });
      }));
    } catch (v) {
      if (T !== m) return;
      x.classList.remove("is-loading"), delete x.dataset.loaded, x.innerHTML = `<div class="alert alert-danger">${c(v.message)}</div>`;
    }
  };
  i.querySelectorAll(".scope-tab").forEach((h) => {
    h.addEventListener("click", () => {
      l = h.dataset.scope, o = null, I();
    });
  }), await I();
}
const xv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderInspections: wv
}, Symbol.toStringTag, { value: "Module" })), $v = Array.from({ length: 22 }, (i, u) => 2026 - u), Sv = [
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
], Cv = [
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
], Ev = [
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
], Mv = [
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
function Lv() {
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
function an(i, u, o = u) {
  if (!i) return;
  const m = String(u ?? "");
  if (m && !Array.from(i.options).some((f) => f.value === m)) {
    const f = document.createElement("option");
    f.value = m, f.textContent = o || m, i.appendChild(f);
  }
  i.value = m;
}
async function Pv(i) {
  if (!ge.user) {
    i.innerHTML = qt(
      "Sign in to access My Garage",
      "Manage your motorcycles, service records, maintenance reminders, fuel/repair expenses, RC/Insurance/PUC documents, and shareable resale summaries.",
      `<a href="${c(sn())}" data-link class="btn btn-primary">Sign In / Register</a>`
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
  let u = null, o = !1;
  const m = async () => {
    var T, v;
    let l = [];
    try {
      l = (await ie("/api/listings?category=bike&page_size=100")).items || [];
    } catch {
      l = [];
    }
    const g = [
      ...l.map((y) => ({
        make: y.vehicle.make,
        model: y.vehicle.model,
        variant: y.vehicle.variant || "",
        engine_spec: y.vehicle.engine_spec || "",
        fuel_type: y.vehicle.fuel_type || "Petrol",
        transmission: y.vehicle.transmission || "Manual",
        city: y.vehicle.city || ""
      })),
      ...Mv
    ], I = [
      .../* @__PURE__ */ new Set([
        ...Ev,
        ...g.map((y) => y.city).filter(Boolean),
        ...(T = ge.user) != null && T.city ? [ge.user.city] : []
      ])
    ].sort((y, N) => y.localeCompare(N)), k = I.includes((v = ge.user) == null ? void 0 : v.city) ? ge.user.city : "Pune", h = [...new Set(g.map((y) => y.engine_spec).filter(Boolean))].sort((y, N) => y.localeCompare(N)), x = Lv();
    ct(
      "Add Motorcycle to My Garage",
      `
      <form id="add-gv-form" class="form-grid">
        <div class="field full">
          <label for="gv-import-listing">Quick Import from Platform Marketplace (Optional)</label>
          <select id="gv-import-listing" name="listing_id">
            <option value="">-- Enter external motorcycle via dropdowns below --</option>
            ${l.map(
        (y) => `<option value="${y.id}" data-make="${c(y.vehicle.make)}" data-model="${c(y.vehicle.model)}" data-variant="${c(y.vehicle.variant || "")}" data-year="${y.vehicle.year}" data-odo="${y.vehicle.odometer_km}" data-fuel="${c(y.vehicle.fuel_type)}" data-trans="${c(y.vehicle.transmission)}" data-engine="${c(y.vehicle.engine_spec || "")}" data-price="${y.asking_price}" data-city="${c(y.vehicle.city || "")}">
                  ${c(y.vehicle.year)} ${c(y.vehicle.make)} ${c(y.vehicle.model)} (${be(y.asking_price)})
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
            ${$v.map((y) => `<option value="${y}" ${y === 2023 ? "selected" : ""}>${y}</option>`).join("")}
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
            ${h.map((y) => `<option value="${c(y)}">${c(y)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-odo">Current Odometer (km)</label>
          <select id="gv-odo" name="current_odometer" required>
            ${Sv.map((y) => `<option value="${y.value}" ${y.value === 4500 ? "selected" : ""}>${c(y.label)}</option>`).join("")}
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
            ${I.map((y) => `<option value="${c(y)}" ${y === k ? "selected" : ""}>${c(y)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-price">Purchase Price (₹, optional)</label>
          <select id="gv-price" name="purchase_price">
            <option value="">-- Optional: Select Purchase Price --</option>
            ${Cv.map((y, N) => {
        const F = N === 0 ? `Under ₹1,00,000 (~${be(y)})` : be(y);
        return `<option value="${y}">${c(F)}</option>`;
      }).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-pdate">Purchase Date (optional)</label>
          <select id="gv-pdate" name="purchase_date">
            <option value="">-- Optional: Select Purchase Date --</option>
            ${x.map((y) => `<option value="${c(y.value)}">${c(y.label)}</option>`).join("")}
          </select>
        </div>
        <div class="field full"><label for="gv-nick">Nickname (optional)</label><input id="gv-nick" name="nickname" placeholder="e.g. Weekend Canyon Bike" /></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Add Motorcycle &amp; Generate Smart Reminders</button></div>
      </form>
      `,
      (y) => {
        const N = y.querySelector("#gv-import-listing"), F = y.querySelector("#gv-make"), q = y.querySelector("#gv-model"), J = y.querySelector("#gv-variant"), w = y.querySelector("#gv-engine"), E = y.querySelector("#gv-year"), M = y.querySelector("#gv-odo"), _ = y.querySelector("#gv-fuel"), L = y.querySelector("#gv-trans"), C = y.querySelector("#gv-city"), B = y.querySelector("#gv-price"), V = () => {
          const b = F.value, K = q.value, z = g.filter((W) => W.make === b && W.model === K), H = [...new Set(z.map((W) => W.variant).filter(Boolean))].sort((W, ae) => W.localeCompare(ae));
          J.innerHTML = [
            '<option value="">-- Any / Standard Variant --</option>',
            ...H.map((W) => `<option value="${c(W)}">${c(W)}</option>`)
          ].join(""), H.length && (J.value = H[0]);
          const ne = z[0];
          ne != null && ne.engine_spec && an(w, ne.engine_spec), ne != null && ne.fuel_type && an(_, ne.fuel_type), ne != null && ne.transmission && an(L, ne.transmission);
        }, P = () => {
          const b = F.value, K = [...new Set(g.filter((z) => z.make === b).map((z) => z.model))].sort((z, H) => z.localeCompare(H));
          q.innerHTML = K.map((z) => `<option value="${c(z)}">${c(z)}</option>`).join(""), b === "KTM" && K.includes("390 Duke") ? q.value = "390 Duke" : K.length && (q.value = K[0]), V();
        }, te = [...new Set(g.map((b) => b.make))].sort((b, K) => b.localeCompare(K));
        F.innerHTML = te.map((b) => `<option value="${c(b)}">${c(b)}</option>`).join(""), F.value = te.includes("KTM") ? "KTM" : te[0] || "", P(), F.addEventListener("change", () => {
          N && (N.value = ""), P();
        }), q.addEventListener("change", () => {
          N && (N.value = ""), V();
        }), [J, w, E, _, L, C].forEach((b) => {
          b.addEventListener("change", () => {
            N && (N.value = "");
          });
        }), N && N.addEventListener("change", () => {
          const b = N.selectedOptions[0];
          !b || !b.value || (an(F, b.dataset.make || ""), P(), an(q, b.dataset.model || ""), V(), b.dataset.variant && an(J, b.dataset.variant), b.dataset.year && an(E, b.dataset.year), b.dataset.odo && an(M, b.dataset.odo, `${Number(b.dataset.odo).toLocaleString("en-IN")} km (Listing Odometer)`), b.dataset.fuel && an(_, b.dataset.fuel), b.dataset.trans && an(L, b.dataset.trans), b.dataset.engine && an(w, b.dataset.engine), b.dataset.price && an(B, b.dataset.price, `${be(b.dataset.price)} (Listing Price)`), b.dataset.city && an(C, b.dataset.city));
        });
        const re = y.querySelector("#add-gv-form");
        re.addEventListener("submit", (b) => {
          b.preventDefault(), Ke(re, async () => {
            const K = new FormData(re), z = K.get("listing_id");
            try {
              u = (await ie("/api/garage/vehicles", {
                method: "POST",
                body: z ? {
                  listing_id: Number(z),
                  current_odometer: Number(K.get("current_odometer")),
                  purchase_price: K.get("purchase_price") ? Number(K.get("purchase_price")) : null,
                  purchase_date: K.get("purchase_date") || null,
                  nickname: K.get("nickname") || null
                } : {
                  category: K.get("category"),
                  year: Number(K.get("year")),
                  make: K.get("make"),
                  model: K.get("model"),
                  variant: K.get("variant") || null,
                  engine_spec: K.get("engine_spec") || null,
                  current_odometer: Number(K.get("current_odometer")),
                  fuel_type: K.get("fuel_type"),
                  transmission: K.get("transmission"),
                  city: K.get("city") || null,
                  purchase_price: K.get("purchase_price") ? Number(K.get("purchase_price")) : null,
                  purchase_date: K.get("purchase_date") || null,
                  nickname: K.get("nickname") || null
                }
              })).garage_vehicle.id, et(), X("Motorcycle added with smart maintenance reminders!", "success"), f();
            } catch (H) {
              X(H.message, "error");
            }
          });
        });
      }
    );
  }, f = async () => {
    var g, I, k;
    const l = document.getElementById("garage-root");
    try {
      const h = await ie("/api/garage/vehicles");
      if (!h.vehicles.length) {
        l.innerHTML = qt(
          "Your garage is empty",
          "Add a motorcycle you own or import any platform bike to track services, reminders, expenses, and documents.",
          '<button type="button" id="btn-empty-add-gv" class="btn btn-primary btn-sm">+ Add Motorcycle to Garage</button>'
        ), (g = l.querySelector("#btn-empty-add-gv")) == null || g.addEventListener("click", m);
        return;
      }
      (!u || !h.vehicles.some((w) => w.garage_vehicle.id === u)) && (u = h.vehicles[0].garage_vehicle.id);
      const x = h.vehicles.find((w) => w.garage_vehicle.id === u), T = x.garage_vehicle, v = x.vehicle, y = x.ownership_cost, N = x.health_summary, F = T.share_token ? `${window.location.origin}/garage/shared/${T.share_token}` : "", q = o ? x.expenses : x.expenses.slice(0, 5), J = ge.publicSettings.inspection_fee_bike || 699;
      l.innerHTML = `
        <div class="flex-row section-block">
          ${h.vehicles.map((w) => {
        const E = w.garage_vehicle, M = w.vehicle;
        return `<button type="button" class="btn ${E.id === u ? "btn-primary" : "btn-secondary"} btn-sm garage-tab" data-id="${E.id}">
                ${c(E.nickname || `${M.year} ${M.make} ${M.model}`)}
              </button>`;
      }).join("")}
        </div>

        <div class="card section-block">
          <div class="flex-between">
            <div>
              <h2 class="h2">${c(v.year)} ${c(v.make)} ${c(v.model)} ${c(v.variant || "")}</h2>
              <p class="small-text muted tabular">
                Odometer: ${jt(T.current_odometer)} • ${c(v.fuel_type)} • ${c(v.transmission)}
                ${v.engine_spec ? ` • ${c(v.engine_spec)}` : ""}
                • Source: ${c(T.acquired_source)}
              </p>
              ${T.notes ? `<p class="small-text muted" style="margin:4px 0 0;">${c(T.notes)}</p>` : ""}
            </div>
            <div class="flex-row">
              ${st(N.status)}
              <a href="/parts?garage_vehicle_id=${T.id}" data-link class="btn btn-primary btn-sm">⚙ Compatible Parts</a>
              <button type="button" id="btn-book-gv-ppi" class="btn btn-secondary btn-sm">🔍 Book Checkup</button>
              <button type="button" id="btn-edit-gv" class="btn btn-secondary btn-sm">✎ Edit Bike</button>
              <button type="button" id="btn-del-gv" class="btn btn-ghost btn-sm" title="Remove from garage">🗑 Remove</button>
            </div>
          </div>

          <div class="kpi-grid" style="margin-top:14px;">
            <div class="kpi-card">
              <div class="kpi-label">Total Ownership Cost</div>
              <div class="kpi-value">${be(y.total_cost_of_ownership)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Services &amp; Parts</div>
              <div class="kpi-value">${be(y.service_total + y.standalone_replacement_total)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Expenses Logged</div>
              <div class="kpi-value">${be(y.expense_total)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Reminders &amp; Doc Alerts</div>
              <div class="kpi-value">${N.overdue_reminders + N.due_soon_reminders + N.expiring_or_expired_docs}</div>
            </div>
          </div>

          <div class="alert ${T.share_enabled ? "alert-info" : ""} small-text flex-between" style="margin-top:14px;">
            ${T.share_enabled && T.share_token ? `
              <div>
                <strong>Sanitized Resale Summary Active:</strong>
                <a href="/garage/shared/${c(T.share_token)}" data-link>/garage/shared/${c(T.share_token)}</a>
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
            ${x.services.length ? `
              <div class="stack">
                ${x.services.map(
        (w) => `
                  <div style="border-top:1px solid var(--border);padding-top:8px;">
                    <div class="flex-between">
                      <strong>${Qt(w.service_date)} • ${c(w.workshop_name)}</strong>
                      <div class="flex-row">
                        ${ze(w.record_source === "provider_verified" ? "Provider Verified" : "User Entered", w.record_source === "provider_verified" ? "success" : "info", w.record_source === "provider_verified" ? "✓" : "✎")}
                        <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="services" data-id="${w.id}" title="Delete service record">✕</button>
                      </div>
                    </div>
                    <div class="small-text">${c(w.work_performed)}</div>
                    <div class="small-text muted tabular">
                      ${jt(w.odometer_km)} • Cost: ${be(w.total_cost)}
                      ${w.attachment_url ? ` • <a href="${c(w.attachment_url)}" target="_blank">📎 Bill</a>` : ""}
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
            ${x.reminders.length ? `
              <div class="stack">
                ${x.reminders.map(
        (w) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                    <div>
                      <strong>${c(w.title)}</strong>
                      <div class="small-text muted">
                        ${w.due_date ? `Due: ${Qt(w.due_date)}` : ""}
                        ${w.due_odometer ? `• ${jt(w.due_odometer)}` : ""}
                        (${c(w.source)})
                      </div>
                    </div>
                    <div class="flex-row">
                      ${st(w.computed_status)}
                      ${w.computed_status !== "completed" ? `<button type="button" class="btn btn-ghost btn-sm toggle-rem-btn" data-id="${w.id}" data-next="completed">Done</button>` : `<button type="button" class="btn btn-ghost btn-sm toggle-rem-btn" data-id="${w.id}" data-next="upcoming">Reopen</button>`}
                      <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="reminders" data-id="${w.id}" title="Delete reminder">✕</button>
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
            ${Dm(y.expense_by_category)}
            <div class="stack" style="margin-top:10px;">
              ${q.map(
        (w) => `
                <div class="flex-between small-text" style="border-top:1px solid var(--border);padding-top:6px;">
                  <span>
                    ${Qt(w.expense_date)} • <strong>${c(w.category)}</strong>
                    ${w.description ? ` — ${c(w.description)}` : ""}
                    ${w.attachment_url ? ` <a href="${c(w.attachment_url)}" target="_blank">[Receipt]</a>` : ""}
                  </span>
                  <div class="flex-row">
                    <strong class="tabular">${be(w.amount)}</strong>
                    <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="expenses" data-id="${w.id}" title="Delete expense">✕</button>
                  </div>
                </div>`
      ).join("")}
            </div>
            ${x.expenses.length > 5 ? `
              <button type="button" id="btn-toggle-expenses" class="btn btn-ghost btn-sm" style="margin-top:8px;">
                ${o ? "Show Recent 5" : `Show All ${x.expenses.length} Expenses`}
              </button>` : ""}
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="h3">Documents &amp; Expiry Manager (Access-Controlled)</h3>
              <button type="button" id="btn-add-doc" class="btn btn-secondary btn-sm">+ Add Document</button>
            </div>
            <p class="small-text muted">RC, Insurance, PUC &amp; bills stay strictly private to your account.</p>
            ${x.documents.length ? `
              <div class="stack">
                ${x.documents.map(
        (w) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                    <div>
                      <strong>[${c(w.doc_type.toUpperCase())}] ${c(w.title)}</strong>
                      <div class="small-text muted">Ref: ${c(w.doc_number_masked || "—")} • Expiry: ${Qt(w.expiry_date)}</div>
                    </div>
                    <div class="flex-row">
                      ${st(w.expiry_status)}
                      ${w.file_url ? `<a href="${c(w.file_url)}" target="_blank" class="btn btn-ghost btn-sm">Open</a>` : ""}
                      <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="documents" data-id="${w.id}" title="Delete document">✕</button>
                    </div>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No documents stored yet.</p>'}

            <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;"/>
            <div class="card-header">
              <h3 class="h3">Parts Replacement Tracker</h3>
              <button type="button" id="btn-add-replacement" class="btn btn-secondary btn-sm">+ Log Part</button>
            </div>
            ${x.replacements.length ? `
              <div class="stack small-text">
                ${x.replacements.map(
        (w) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:6px;">
                    <span>
                      ${Qt(w.replaced_date)} • <strong>${c(w.part_name)}</strong> (${c(w.part_type)})
                      ${w.brand ? ` • ${c(w.brand)}` : ""}
                    </span>
                    <div class="flex-row">
                      <span class="tabular">${be(w.cost)}</span>
                      <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="replacements" data-id="${w.id}" title="Delete replacement">✕</button>
                    </div>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No part replacements tracked yet.</p>'}
          </div>
        </div>
      `, l.querySelectorAll(".garage-tab").forEach((w) => {
        w.addEventListener("click", () => {
          u = Number(w.dataset.id), o = !1, f();
        });
      }), (I = document.getElementById("btn-toggle-expenses")) == null || I.addEventListener("click", () => {
        o = !o, f();
      }), l.querySelectorAll(".toggle-rem-btn").forEach((w) => {
        w.addEventListener("click", async () => {
          try {
            await ie(`/api/garage/reminders/${w.dataset.id}`, {
              method: "PATCH",
              body: { status: w.dataset.next }
            }), X(`Reminder marked ${w.dataset.next}!`, "success"), f();
          } catch (E) {
            X(E.message, "error");
          }
        });
      }), l.querySelectorAll(".del-rec-btn").forEach((w) => {
        w.addEventListener("click", async () => {
          try {
            await ie(`/api/garage/${w.dataset.kind}/${w.dataset.id}`, { method: "DELETE" }), X("Record deleted.", "info"), f();
          } catch (E) {
            X(E.message, "error");
          }
        });
      }), (k = document.getElementById("btn-copy-share")) == null || k.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(F), X("Resale summary link copied!", "success");
        } catch {
          X(F, "info");
        }
      }), document.getElementById("btn-share-summary").addEventListener("click", async () => {
        try {
          const w = await ie(`/api/garage/vehicles/${T.id}/share?enabled=${!T.share_enabled}`, { method: "POST" });
          X(w.share_enabled ? "Resale summary sharing enabled." : "Sharing disabled.", "success"), f();
        } catch (w) {
          X(w.message, "error");
        }
      }), document.getElementById("btn-book-gv-ppi").addEventListener("click", () => {
        ct(
          "Book Garage Diagnostic Inspection (PPI / PDI)",
          `
          <div class="alert alert-demo small-text" style="margin-bottom:12px;">
            <strong>Simulated Checkout:</strong> Standard fee ${be(J)} (Comprehensive ${be(Math.round(J * 1.4))}).
          </div>
          <form id="gv-ppi-form" class="form-grid">
            <div class="field">
              <label>Package</label>
              <select name="package_type">
                <option value="ppi_standard">PPI Standard (${be(J)})</option>
                <option value="ppi_comprehensive">PPI Comprehensive (${be(Math.round(J * 1.4))})</option>
              </select>
            </div>
            <div class="field"><label>Preferred Date</label><input name="preferred_date" type="date" required value="${new Date(Date.now() + 864e5 * 2).toISOString().slice(0, 10)}" /></div>
            <div class="field full"><label>Inspection Location</label><input name="location" required value="${c(v.city || ge.user.city || "Pune")}" /></div>
            <div class="field"><label>Payment Method</label><select name="payment_method"><option value="simulated_upi">Simulated UPI</option><option value="simulated_card">Simulated Card</option><option value="simulated_netbanking">Simulated Netbanking</option></select></div>
            <div class="field full"><label>Focus Notes</label><textarea name="notes" placeholder="e.g. Pre-resale full health certification"></textarea></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Confirm Simulated Booking</button></div>
          </form>
          `,
          (w) => {
            const E = w.querySelector("#gv-ppi-form");
            E.addEventListener("submit", (M) => {
              M.preventDefault(), Ke(E, async () => {
                const _ = new FormData(E);
                try {
                  const L = await ie("/api/inspections/bookings", {
                    method: "POST",
                    body: {
                      garage_vehicle_id: T.id,
                      package_type: _.get("package_type"),
                      preferred_date: _.get("preferred_date"),
                      location: _.get("location"),
                      payment_method: _.get("payment_method"),
                      notes: _.get("notes") || null
                    }
                  });
                  et(), X(`Inspection Booking #${L.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${L.booking.id}`);
                } catch (L) {
                  X(L.message, "error");
                }
              });
            });
          }
        );
      }), document.getElementById("btn-edit-gv").addEventListener("click", () => {
        ct(
          "Edit Garage Motorcycle",
          `
          <form id="g-edit-form" class="form-grid">
            <div class="field"><label>Nickname</label><input name="nickname" value="${c(T.nickname || "")}" /></div>
            <div class="field"><label>Current Odometer (km)</label><input name="current_odometer" type="number" min="0" required value="${T.current_odometer}" /></div>
            <div class="field"><label>Purchase Price (₹)</label><input name="purchase_price" type="number" min="0" value="${T.purchase_price ?? ""}" /></div>
            <div class="field"><label>Purchase Date</label><input name="purchase_date" type="date" value="${c(T.purchase_date || "")}" /></div>
            <div class="field"><label>Color</label><input name="color" value="${c(v.color || "")}" /></div>
            <div class="field"><label>City</label><input name="city" value="${c(v.city || "")}" /></div>
            <div class="field full"><label>Notes</label><textarea name="notes">${c(T.notes || "")}</textarea></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Changes</button></div>
          </form>
          `,
          (w) => {
            const E = w.querySelector("#g-edit-form");
            E.addEventListener("submit", (M) => {
              M.preventDefault(), Ke(E, async () => {
                const _ = new FormData(E);
                try {
                  await ie(`/api/garage/vehicles/${T.id}`, {
                    method: "PATCH",
                    body: {
                      nickname: _.get("nickname") || null,
                      current_odometer: Number(_.get("current_odometer")),
                      purchase_price: _.get("purchase_price") ? Number(_.get("purchase_price")) : null,
                      purchase_date: _.get("purchase_date") || null,
                      color: _.get("color") || null,
                      city: _.get("city") || null,
                      notes: _.get("notes") || null
                    }
                  }), et(), X("Garage vehicle updated!", "success"), f();
                } catch (L) {
                  X(L.message, "error");
                }
              });
            });
          }
        );
      }), document.getElementById("btn-del-gv").addEventListener("click", () => {
        ct(
          "Remove Motorcycle from Garage",
          `
          <p>Are you sure you want to remove <strong>${c(v.year)} ${c(v.make)} ${c(v.model)}</strong> and all its associated service, reminder, expense, and document entries from My Garage?</p>
          <div class="flex-row" style="margin-top:16px;">
            <button type="button" id="confirm-del-gv" class="btn btn-danger btn-sm">Yes, Remove Vehicle</button>
            <button type="button" id="cancel-del-gv" class="btn btn-ghost btn-sm">Cancel</button>
          </div>
          `,
          (w) => {
            w.querySelector("#cancel-del-gv").addEventListener("click", et), w.querySelector("#confirm-del-gv").addEventListener("click", async () => {
              try {
                await ie(`/api/garage/vehicles/${T.id}`, { method: "DELETE" }), u = null, et(), X("Vehicle removed from garage.", "info"), f();
              } catch (E) {
                X(E.message, "error");
              }
            });
          }
        );
      }), document.getElementById("btn-add-service").addEventListener("click", () => {
        ct("Log Service Record", `
          <form id="g-svc-form" class="form-grid">
            <div class="field"><label>Date</label><input name="service_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${T.current_odometer}"/></div>
            <div class="field"><label>Workshop Name</label><input name="workshop_name" required placeholder="e.g. Authorized Service / Local Garage"/></div>
            <div class="field"><label>Total Cost (₹)</label><input name="total_cost" type="number" required min="0" value="3500"/></div>
            <div class="field full"><label>Work Performed</label><textarea name="work_performed" required placeholder="Engine oil change, filter replacement, chain tension & brake cleaning"></textarea></div>
            <div class="field"><label>Replaced Part Name (optional)</label><input name="replaced_part_name" placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Part Type</label><select name="replaced_part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field full"><label>Service Bill Attachment (optional, private)</label><input id="svc-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Service Entry</button></div>
          </form>
        `, (w) => {
          const E = w.querySelector("#g-svc-form");
          E.addEventListener("submit", (M) => {
            M.preventDefault(), Ke(E, async () => {
              const _ = new FormData(E), L = w.querySelector("#svc-file-input");
              try {
                let C = null;
                L.files && L.files[0] && (C = (await Wn(L.files[0], "garage_doc", "garage_vehicle", T.id)).file.id), await ie(`/api/garage/vehicles/${T.id}/services`, {
                  method: "POST",
                  body: {
                    service_date: _.get("service_date"),
                    odometer_km: Number(_.get("odometer_km")),
                    workshop_name: _.get("workshop_name"),
                    work_performed: _.get("work_performed"),
                    total_cost: Number(_.get("total_cost")),
                    replaced_part_name: _.get("replaced_part_name") || null,
                    replaced_part_type: _.get("replaced_part_type"),
                    attachment_file_id: C
                  }
                }), et(), X("Service entry saved!", "success"), f();
              } catch (C) {
                X(C.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-expense").addEventListener("click", () => {
        ct("Log Vehicle Expense", `
          <form id="g-exp-form" class="form-grid">
            <div class="field"><label>Date</label><input name="expense_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Category</label><select name="category"><option value="fuel">Fuel</option><option value="repair">Repair</option><option value="maintenance">Maintenance</option><option value="insurance">Insurance</option><option value="accessory">Accessory</option><option value="tax_fee">Tax / Fee</option></select></div>
            <div class="field"><label>Amount (₹)</label><input name="amount" type="number" required min="1" value="1500"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" value="${T.current_odometer}"/></div>
            <div class="field full"><label>Description</label><input name="description" placeholder="e.g. Full tank petrol / Insurance renewal"/></div>
            <div class="field full"><label>Receipt Attachment (optional, private)</label><input id="exp-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Expense</button></div>
          </form>
        `, (w) => {
          const E = w.querySelector("#g-exp-form");
          E.addEventListener("submit", (M) => {
            M.preventDefault(), Ke(E, async () => {
              const _ = new FormData(E), L = w.querySelector("#exp-file-input");
              try {
                let C = null;
                L.files && L.files[0] && (C = (await Wn(L.files[0], "garage_doc", "garage_vehicle", T.id)).file.id), await ie(`/api/garage/vehicles/${T.id}/expenses`, {
                  method: "POST",
                  body: {
                    expense_date: _.get("expense_date"),
                    category: _.get("category"),
                    amount: Number(_.get("amount")),
                    odometer_km: _.get("odometer_km") ? Number(_.get("odometer_km")) : null,
                    description: _.get("description") || null,
                    attachment_file_id: C
                  }
                }), et(), X("Expense logged!", "success"), f();
              } catch (C) {
                X(C.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-reminder").addEventListener("click", () => {
        ct("Add Maintenance Reminder", `
          <form id="g-rem-form" class="form-grid">
            <div class="field full"><label>Title</label><input name="title" required placeholder="e.g. Coolant Flush &amp; Chain Tension Check"/></div>
            <div class="field"><label>Category</label><input name="category" required value="maintenance"/></div>
            <div class="field"><label>Due Date</label><input name="due_date" type="date"/></div>
            <div class="field"><label>Due Odometer (km)</label><input name="due_odometer" type="number" value="${T.current_odometer + 3500}"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Create Reminder</button></div>
          </form>
        `, (w) => {
          const E = w.querySelector("#g-rem-form");
          E.addEventListener("submit", (M) => {
            M.preventDefault(), Ke(E, async () => {
              const _ = new FormData(E);
              try {
                await ie(`/api/garage/vehicles/${T.id}/reminders`, {
                  method: "POST",
                  body: {
                    title: _.get("title"),
                    category: _.get("category"),
                    due_date: _.get("due_date") || null,
                    due_odometer: _.get("due_odometer") ? Number(_.get("due_odometer")) : null
                  }
                }), et(), X("Reminder added!", "success"), f();
              } catch (L) {
                X(L.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-doc").addEventListener("click", () => {
        ct("Upload Private Vehicle Document", `
          <form id="g-doc-form" class="form-grid">
            <div class="field"><label>Document Type</label><select name="doc_type"><option value="rc">RC</option><option value="insurance">Insurance</option><option value="puc">PUC</option><option value="service_bill">Service Bill</option><option value="warranty">Warranty</option></select></div>
            <div class="field"><label>Title</label><input name="title" required placeholder="e.g. Comprehensive Motor Policy"/></div>
            <div class="field"><label>Masked Ref #</label><input name="doc_number_masked" placeholder="e.g. POL-****-9921"/></div>
            <div class="field"><label>Expiry Date</label><input name="expiry_date" type="date"/></div>
            <div class="field full"><label>Attachment (PDF/JPG/PNG, strictly private)</label><input id="doc-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Document</button></div>
          </form>
        `, (w) => {
          const E = w.querySelector("#g-doc-form");
          E.addEventListener("submit", (M) => {
            M.preventDefault(), Ke(E, async () => {
              const _ = new FormData(E), L = w.querySelector("#doc-file-input");
              try {
                let C = null;
                L.files && L.files[0] && (C = (await Wn(L.files[0], "garage_doc", "garage_vehicle", T.id)).file.id), await ie(`/api/garage/vehicles/${T.id}/documents`, {
                  method: "POST",
                  body: {
                    doc_type: _.get("doc_type"),
                    title: _.get("title"),
                    doc_number_masked: _.get("doc_number_masked") || null,
                    expiry_date: _.get("expiry_date") || null,
                    file_id: C
                  }
                }), et(), X("Private document saved!", "success"), f();
              } catch (C) {
                X(C.message, "error");
              }
            });
          });
        });
      }), document.getElementById("btn-add-replacement").addEventListener("click", () => {
        ct("Log Replaced Part", `
          <form id="g-rep-form" class="form-grid">
            <div class="field"><label>Part Name</label><input name="part_name" required placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Brand</label><input name="brand" placeholder="e.g. Brembo, OEM"/></div>
            <div class="field"><label>Part Type</label><select name="part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field"><label>Date</label><input name="replaced_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${T.current_odometer}"/></div>
            <div class="field"><label>Cost (₹)</label><input name="cost" type="number" required min="0" value="1800"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Replacement</button></div>
          </form>
        `, (w) => {
          const E = w.querySelector("#g-rep-form");
          E.addEventListener("submit", (M) => {
            M.preventDefault(), Ke(E, async () => {
              const _ = new FormData(E);
              try {
                await ie(`/api/garage/vehicles/${T.id}/replacements`, {
                  method: "POST",
                  body: {
                    part_name: _.get("part_name"),
                    brand: _.get("brand") || null,
                    part_type: _.get("part_type"),
                    replaced_date: _.get("replaced_date"),
                    odometer_km: Number(_.get("odometer_km")),
                    cost: Number(_.get("cost"))
                  }
                }), et(), X("Replacement logged!", "success"), f();
              } catch (L) {
                X(L.message, "error");
              }
            });
          });
        });
      });
    } catch (h) {
      l.innerHTML = `<div class="alert alert-danger">${c(h.message)}</div>`;
    }
  };
  document.getElementById("btn-add-garage-vehicle").addEventListener("click", m), await f();
}
async function Nv(i, u) {
  i.innerHTML = '<div class="state-box"><div class="spinner"></div><p>Loading shared resale summary...</p></div>';
  try {
    const o = await ie(`/api/garage/shared/${encodeURIComponent(u)}`), m = o.vehicle;
    i.innerHTML = `
      <div class="section-block">
        <h1 class="h1">Resale-Preparation Service Summary</h1>
        <p class="alert alert-info small-text">${c(o.privacy_notice)}</p>
      </div>
      <div class="card section-block">
        <h2 class="h2">${c(m.year)} ${c(m.make)} ${c(m.model)} ${c(m.variant || "")} (${c(m.category.toUpperCase())})</h2>
        <p class="muted">Current Odometer: ${jt(o.current_odometer)} • Fuel: ${c(m.fuel_type)} • Transmission: ${c(m.transmission)}</p>
      </div>
      <div class="grid grid-2">
        <div class="card">
          <h3 class="h3">Recorded Service History (${o.services.length})</h3>
          ${o.services.map(
      (f) => `
            <div style="border-top:1px solid var(--border);padding:8px 0;">
              <div class="flex-between">
                <strong>${Qt(f.service_date)} • ${c(f.workshop_name)}</strong>
                ${ze(f.record_source === "provider_verified" ? "Provider Verified" : "User Entered", f.record_source === "provider_verified" ? "success" : "info", "•")}
              </div>
              <div class="small-text">${c(f.work_performed)} (${jt(f.odometer_km)})</div>
            </div>`
    ).join("") || '<p class="small-text muted">No services logged.</p>'}
        </div>
        <div class="card">
          <h3 class="h3">Parts Replaced (${o.replacements.length})</h3>
          ${o.replacements.map(
      (f) => `
            <div style="border-top:1px solid var(--border);padding:8px 0;" class="small-text">
              <strong>${c(f.part_name)}</strong> (${c(f.part_type)}) — ${Qt(f.replaced_date)} at ${jt(f.odometer_km)}
            </div>`
    ).join("") || '<p class="small-text muted">No part replacements logged.</p>'}
        </div>
      </div>
    `;
  } catch (o) {
    i.innerHTML = `<div class="alert alert-danger">${c(o.message)}</div>`;
  }
}
const gu = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderGarage: Pv,
  renderSharedGarageSummary: Nv
}, Symbol.toStringTag, { value: "Module" })), jv = Array.from({ length: 22 }, (i, u) => 2026 - u), Tv = [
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
function ra(i, u, o = u) {
  if (!i) return;
  const m = String(u ?? "");
  if (m && !Array.from(i.options).some((f) => f.value === m)) {
    const f = document.createElement("option");
    f.value = m, f.textContent = o || m, i.appendChild(f);
  }
  i.value = m;
}
async function Iv(i) {
  const u = new URLSearchParams(window.location.search);
  let o = u.get("system_zone") || "", m = [];
  if (ge.user)
    try {
      m = (await ie("/api/garage/vehicles")).vehicles || [];
    } catch {
      m = [];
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
            ${m.map(
    (M) => `<option value="${M.garage_vehicle.id}" ${String(M.garage_vehicle.id) === u.get("garage_vehicle_id") ? "selected" : ""}>
                  ${c(M.vehicle.year)} ${c(M.vehicle.make)} ${c(M.vehicle.model)}
                </option>`
  ).join("")}
          </select>
        </div>
        <div class="field">
          <label for="p-cat">Category</label>
          <select id="p-cat" name="vehicle_category">
            <option value="" ${u.get("vehicle_category") ? "" : "selected"}>All Vehicles (Bike &amp; Car)</option>
            <option value="bike" ${u.get("vehicle_category") === "bike" ? "selected" : ""}>Motorcycle (2-Wheeler)</option>
            <option value="car" ${u.get("vehicle_category") === "car" ? "selected" : ""}>Car (4-Wheeler)</option>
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
            ${jv.map((M) => `<option value="${M}" ${String(M) === (u.get("year") || "") ? "selected" : ""}>${M}</option>`).join("")}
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
  const f = document.getElementById("p-make"), l = document.getElementById("p-model"), g = document.getElementById("p-year"), I = document.getElementById("p-oem"), k = document.getElementById("p-q");
  let h = [];
  const x = (M = l.value) => {
    const _ = f.value.trim().toLowerCase(), L = [
      ...new Set(
        h.filter((C) => !_ || C.make.toLowerCase() === _).map((C) => C.model)
      )
    ].sort((C, B) => C.localeCompare(B));
    l.innerHTML = [
      '<option value="">All Models</option>',
      ...L.map((C) => `<option value="${c(C)}">${c(C)}</option>`)
    ].join(""), ra(l, M || "");
  }, T = (M, _) => {
    const L = [...new Set(h.map((C) => C.make))].sort((C, B) => C.localeCompare(B));
    f.innerHTML = [
      '<option value="">All Makes</option>',
      ...L.map((C) => `<option value="${c(C)}">${c(C)}</option>`)
    ].join(""), ra(f, M || ""), x(_);
  }, v = (M, _) => {
    const L = [...new Set(M.filter(Boolean))].sort((C, B) => C.localeCompare(B));
    I.innerHTML = [
      '<option value="">All OEM Part Numbers</option>',
      ...L.map((C) => `<option value="${c(C)}">${c(C)}</option>`)
    ].join(""), ra(I, _ || "");
  }, y = (M, _) => {
    const L = [...new Set(M.filter(Boolean))].sort((B, V) => B.localeCompare(V)), C = [
      '<option value="">All Parts / Keywords</option>',
      '<optgroup label="Common Part Keywords">',
      ...Tv.map((B) => `<option value="${c(B)}">${c(B)}</option>`),
      "</optgroup>",
      '<optgroup label="Catalog Parts">',
      ...L.map((B) => `<option value="${c(B)}">${c(B)}</option>`),
      "</optgroup>"
    ];
    k.innerHTML = C.join(""), ra(k, _ || "");
  };
  u.get("year") && ra(g, u.get("year")), T(u.get("make") || "", u.get("model") || ""), v([], u.get("oem_number") || ""), y([], u.get("q") || "");
  const N = async () => {
    const M = document.getElementById("parts-companies-grid"), _ = document.getElementById("parts-companies-count");
    if (M)
      try {
        const C = (await ie("/api/parts/companies")).companies || [];
        if (_ && (_.textContent = `${C.length} active supplier${C.length === 1 ? "" : "s"}`), !C.length) {
          M.innerHTML = qt("No parts companies found", "Active parts suppliers will appear here once added to the database.");
          return;
        }
        M.innerHTML = C.map(
          (B) => `
        <article class="card" style="padding:14px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;gap:12px;">
            ${B.logo_url ? `<img src="${c(B.logo_url)}" alt="${c(B.company_name)} logo" style="width:58px;height:58px;border-radius:12px;object-fit:contain;background:transparent;flex-shrink:0;"/>` : ""}
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.98rem;line-height:1.25;">${c(B.company_name)}</strong>
              <span class="small-text muted">${c(B.city)}, ${c(B.state)}</span>
            </div>
          </div>
          <p class="small-text" style="margin:0;color:var(--text-secondary);">${c(B.specialization)}</p>
          <p class="small-text muted" style="margin:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${c(B.description)}</p>
          <div class="flex-between" style="margin-top:auto;padding-top:6px;">
            <span class="badge badge-info">${B.product_count || 0} products</span>
            <button type="button" class="btn btn-secondary btn-sm view-company-btn" data-company-id="${B.id}">View Catalog →</button>
          </div>
        </article>`
        ).join(""), M.querySelectorAll(".view-company-btn").forEach((B) => {
          B.addEventListener("click", async () => {
            const V = B.dataset.companyId;
            ct("Parts Company Catalog", '<div class="state-box"><div class="spinner"></div><p>Loading company products...</p></div>', async (P) => {
              try {
                const te = await ie(`/api/parts/companies/${V}/products`), re = te.company, b = te.products || [];
                P.innerHTML = `
                <div style="display:flex;gap:14px;align-items:center;margin-bottom:14px;">
                  ${re.logo_url ? `<img src="${c(re.logo_url)}" alt="${c(re.company_name)}" style="width:72px;height:72px;border-radius:14px;object-fit:contain;background:transparent;"/>` : ""}
                  <div>
                    <h3 style="margin:0;">${c(re.company_name)}</h3>
                    <div class="small-text muted">${c(re.specialization)} • ${c(re.city)}, ${c(re.state)}</div>
                    <div class="small-text muted">${c(re.address)}</div>
                    <div class="small-text muted">Contact (Demo): ${c(re.contact_email)} • ${c(re.contact_phone_masked)}</div>
                  </div>
                </div>
                <p class="small-text" style="margin-bottom:14px;">${c(re.description)}</p>
                ${b.length ? `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;">
                        ${b.map(
                  (K) => `
                          <div class="card" style="padding:10px;display:flex;flex-direction:column;gap:6px;">
                            ${K.image_url ? `<img src="${c(K.image_url)}" alt="${c(K.name)}" style="width:100%;height:126px;object-fit:contain;background:transparent;border-radius:8px;"/>` : ""}
                            <strong class="small-text">${c(K.name)}</strong>
                            <div class="small-text muted">${c(K.brand)} • ${c(K.category)}</div>
                            <div class="flex-between">
                              <strong>${be(K.price)}</strong>
                              ${ze(K.condition.replaceAll("_", " "), K.condition === "new_oem" ? "success" : "info", "•")}
                            </div>
                            <div class="small-text muted">Stock: ${K.stock_qty} • Fits ${(K.fitments || []).length} model(s)</div>
                          </div>`
                ).join("")}
                      </div>` : '<p class="muted">No active products listed for this supplier.</p>'}
              `;
              } catch (te) {
                P.innerHTML = `<div class="alert alert-danger">${c(te.message)}</div>`;
              }
            });
          });
        });
      } catch (L) {
        _ && (_.textContent = "Unavailable"), M.innerHTML = `<div class="alert alert-danger">${c(L.message)}</div>`;
      }
  };
  Promise.allSettled([
    ie("/api/bikes/models"),
    ie("/api/parts")
  ]).then(([M, _]) => {
    if (!i.isConnected) return;
    const L = [], C = [], B = [];
    M.status === "fulfilled" && (M.value.models || []).forEach((P) => {
      P.brand && P.model && L.push({ make: P.brand, model: P.model });
    }), _.status === "fulfilled" && (_.value.parts || []).forEach((P) => {
      P.name && B.push(P.name), P.oem_number && C.push(P.oem_number), (P.fitments || []).forEach((te) => {
        te.make && te.model && L.push({ make: te.make, model: te.model });
      });
    });
    const V = /* @__PURE__ */ new Map();
    L.forEach((P) => {
      const te = `${P.make.toLowerCase()}|${P.model.toLowerCase()}`;
      V.has(te) || V.set(te, P);
    }), h = [...V.values()], T(f.value, l.value), v(C, I.value), y(B, k.value);
  });
  const F = () => {
    const M = new FormData(document.getElementById("parts-filter-form")), _ = new URLSearchParams({ new: "1" });
    return M.get("make") && _.set("make", String(M.get("make")).trim()), M.get("model") && _.set("model", String(M.get("model")).trim()), M.get("year") && _.set("year", String(M.get("year")).trim()), M.get("q") && _.set("part_name", String(M.get("q")).trim()), M.get("oem_number") && _.set("oem_number", String(M.get("oem_number")).trim()), M.get("garage_vehicle_id") && _.set("garage_vehicle_id", String(M.get("garage_vehicle_id")).trim()), `/reverse-auction?${_.toString()}`;
  }, q = () => {
    const M = document.getElementById("parts-ra-header-cta");
    M && M.setAttribute("href", F());
  }, J = async () => {
    const M = document.getElementById("parts-alerts-bar");
    if (!(!M || !ge.user))
      try {
        const L = (await ie("/api/parts/alerts")).alerts || [];
        if (!L.length) {
          M.hidden = !0, M.innerHTML = "";
          return;
        }
        M.hidden = !1, M.innerHTML = `
        <div class="card" style="padding:14px 18px;">
          <div class="flex-between" style="margin-bottom:8px;">
            <strong class="small-text" style="text-transform:uppercase;letter-spacing:0.1em;">🔔 Your Active Stock Alerts (${L.length})</strong>
            <span class="small-text muted">Click a part to filter or ✕ to mute alert</span>
          </div>
          <div class="flex-row">
            ${L.map(
          (C) => `
              <span class="compare-dock-chip">
                <button type="button" class="btn btn-ghost btn-sm jump-alert-part" data-q="${c(C.part_name)}" style="padding:0 4px;text-transform:none;">
                  ${c(C.part_name)} (${C.active_listings_count} seller${C.active_listings_count === 1 ? "" : "s"})
                </button>
                <button type="button" class="compare-dock-rm remove-alert-chip" data-part-id="${C.part_id}" title="Remove alert">✕</button>
              </span>`
        ).join("")}
          </div>
        </div>
      `, M.querySelectorAll(".jump-alert-part").forEach((C) => {
          C.addEventListener("click", () => {
            ra(k, C.dataset.q), E();
          });
        }), M.querySelectorAll(".remove-alert-chip").forEach((C) => {
          C.addEventListener("click", async () => {
            try {
              await ie(`/api/parts/${C.dataset.partId}/alerts`, { method: "DELETE" }), X("Availability alert removed.", "info"), J(), E();
            } catch (B) {
              X(B.message, "error");
            }
          });
        });
      } catch {
        M.hidden = !0;
      }
  }, w = () => {
    const M = document.getElementById("parts-diagram-host");
    M.innerHTML = Om("bike", o), M.querySelectorAll("[data-zone]").forEach((_) => {
      const L = () => {
        o = _.dataset.zone, w(), E();
      };
      _.addEventListener("click", L), _.addEventListener("keydown", (C) => {
        (C.key === "Enter" || C.key === " ") && (C.preventDefault(), L());
      });
    });
  }, E = async () => {
    var B;
    const M = document.getElementById("parts-results"), _ = document.getElementById("parts-active-banner"), L = new FormData(document.getElementById("parts-filter-form")), C = new URLSearchParams();
    for (const [V, P] of L.entries())
      String(P).trim() && C.set(V, String(P).trim());
    o && C.set("system_zone", o), q();
    try {
      const V = await ie(`/api/parts?${C.toString()}`);
      if (V.target_vehicle || o) {
        const P = V.target_vehicle;
        _.hidden = !1, _.innerHTML = `
          <div class="alert alert-info flex-between small-text">
            <div>
              ${P ? `<strong>Active Fitment Target:</strong> ${c(P.year)} ${c(P.make)} ${c(P.model)} ${c(P.variant || "")}` : ""}
              ${o ? ` ${P ? "•" : ""} <strong>Zone:</strong> ${c(o.replaceAll("_", " ").toUpperCase())}` : ""}
              <span class="muted"> — Found ${V.parts.length} matching part${V.parts.length === 1 ? "" : "s"}.</span>
            </div>
            ${o ? '<button type="button" id="clear-zone-banner" class="btn btn-ghost btn-sm">Clear Zone</button>' : ""}
          </div>
        `, (B = _.querySelector("#clear-zone-banner")) == null || B.addEventListener("click", () => {
          o = "", w(), E();
        });
      } else
        _.hidden = !0, _.innerHTML = "";
      if (!V.parts.length) {
        M.innerHTML = qt(
          "No matching parts found",
          "Try clearing filters or post a Reverse Auction request so verified parts sellers can quote you directly.",
          `<a href="${c(F())}" data-link class="btn btn-primary btn-sm">Post Reverse Auction Request →</a>`
        );
        return;
      }
      M.innerHTML = V.parts.map((P) => {
        const te = P.fitment_status === "confirmed_fit" ? ze("Confirmed fit", "accent", "✓") : ze("Possible match — verify before purchase", "warn", "?"), re = (P.fitments || []).slice(0, 4).map((b) => `${b.make} ${b.model} (${b.year_from}–${b.year_to})`).join(", ");
        return `
          <article class="card">
            <div class="flex-between" style="gap:16px;align-items:flex-start;">
              <div style="display:flex;gap:14px;align-items:flex-start;min-width:0;">
                ${P.image_url ? `<img src="${c(P.image_url)}" alt="${c(P.name)}" style="width:110px;height:82px;object-fit:contain;background:transparent;border-radius:10px;flex-shrink:0;"/>` : ""}
                <div style="min-width:0;">
                  <h2 class="h2">${c(P.name)} <span class="small-text muted">(${c(P.brand)})</span></h2>
                  <div class="flex-row">
                    ${te}
                    ${ze(P.system_zone.replaceAll("_", " "), "info", "⚙")}
                    ${P.oem_number ? `<span class="mono-tag">OEM: ${c(P.oem_number)}</span>` : ""}
                    ${P.is_safety_critical ? ze("Safety-Critical Component", "danger", "!") : ""}
                  </div>
                </div>
              </div>
              <div style="text-align:right;">
                ${P.min_price !== null ? `<div class="price-tag">${be(P.min_price)}${P.max_price > P.min_price ? " – " + be(P.max_price) : ""}</div>` : '<div class="small-text muted">Out of stock</div>'}
                <button
                  type="button"
                  class="btn ${P.user_alert_active ? "btn-secondary" : "btn-ghost"} btn-sm alert-part-btn"
                  data-part-id="${P.id}"
                  data-active="${P.user_alert_active ? "1" : "0"}"
                >
                  ${P.user_alert_active ? "🔔 Alert Active (Mute)" : "🔔 Availability Alert"}
                </button>
              </div>
            </div>

            <p class="small-text muted" style="margin-top:8px;">
              ${c(P.fitment_reason)} ${c(P.description || "")}
              ${re ? `<br/><strong>Fits:</strong> ${c(re)}${P.fitments.length > 4 ? ` +${P.fitments.length - 4} more` : ""}` : ""}
            </p>
            ${P.safety_warning ? `<div class="alert alert-danger small-text" style="margin:8px 0;">${c(P.safety_warning)}</div>` : ""}

            ${P.listings.length ? `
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
                    ${P.listings.map(
          (b) => `
                      <tr>
                        <td>
                          <div style="display:flex;align-items:center;gap:8px;">
                            ${b.company_logo_url ? `<img src="${c(b.company_logo_url)}" alt="${c(b.company_name || b.seller_name)}" style="width:28px;height:28px;border-radius:6px;object-fit:contain;background:transparent;flex-shrink:0;"/>` : ""}
                            <div>
                              <strong>${c(b.company_name || b.seller_name)}</strong>
                              <div class="small-text muted">${c(b.location)}</div>
                            </div>
                          </div>
                        </td>
                        <td>${ze(b.condition.replaceAll("_", " "), b.condition === "new_oem" ? "success" : "info", "•")}</td>
                        <td class="tabular"><strong>${be(b.price)}</strong></td>
                        <td>${b.stock_qty > 0 ? b.stock_qty : '<span class="muted">0</span>'}</td>
                        <td class="small-text">${c(b.warranty_terms)}<div class="muted">${c(b.return_terms)}</div></td>
                        <td>
                          ${b.stock_qty > 0 ? `
                            <button
                              type="button"
                              class="btn btn-primary btn-sm buy-part-btn"
                              data-listing-id="${b.id}"
                              data-part-name="${c(P.name)}"
                              data-price="${b.price}"
                              data-stock="${b.stock_qty}"
                            >
                              Order (Simulated)
                            </button>` : '<span class="badge badge-warn">Out of Stock</span>'}
                        </td>
                      </tr>`
        ).join("")}
                  </tbody>
                </table>
              </div>` : '<p class="small-text muted">Out of stock across active sellers — set an Availability Alert or post a Reverse Auction request.</p>'}

            ${P.alternatives && P.alternatives.length ? `
              <div class="flex-row small-text muted" style="margin-top:10px;">
                <strong>Alternatives in ${c(P.system_zone.replaceAll("_", " "))}:</strong>
                ${P.alternatives.map(
          (b) => `<button type="button" class="btn btn-ghost btn-sm jump-alt-part" data-q="${c(b.name)}" style="padding:2px 8px;text-transform:none;">${c(b.name)} (${c(b.brand)})</button>`
        ).join("")}
              </div>` : ""}
          </article>`;
      }).join(""), M.querySelectorAll(".jump-alt-part").forEach((P) => {
        P.addEventListener("click", () => {
          document.getElementById("p-q").value = P.dataset.q, document.getElementById("p-oem").value = "", E();
        });
      }), M.querySelectorAll(".alert-part-btn").forEach((P) => {
        P.addEventListener("click", async () => {
          var re;
          if (!ge.user) {
            X("Sign in to enable availability alerts.", "error"), window.appNavigate(sn());
            return;
          }
          const te = P.dataset.active === "1";
          try {
            if (te)
              await ie(`/api/parts/${P.dataset.partId}/alerts`, { method: "DELETE" }), X("Availability alert muted.", "info");
            else {
              const b = (re = document.getElementById("p-gv")) == null ? void 0 : re.value, K = b ? `?garage_vehicle_id=${encodeURIComponent(b)}` : "";
              await ie(`/api/parts/${P.dataset.partId}/alerts${K}`, { method: "POST" }), X("Availability alert enabled!", "success");
            }
            J(), E();
          } catch (b) {
            X(b.message, "error");
          }
        });
      }), M.querySelectorAll(".buy-part-btn").forEach((P) => {
        P.addEventListener("click", () => {
          if (!ge.user) {
            X("Please sign in to place a simulated parts order.", "error"), window.appNavigate(sn());
            return;
          }
          const te = Number(P.dataset.price), re = Math.max(1, Number(P.dataset.stock || 1));
          ct("Confirm Simulated Part Order", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>Academic Prototype Notice:</strong> This creates a simulated demo order only. No real charge occurs.
            </div>
            <p>Item: <strong>${c(P.dataset.partName)}</strong> — Unit Price: <strong>${be(te)}</strong> (Stock: ${re})</p>
            <form id="sim-part-order-form" class="form-grid">
              <div class="field"><label>Quantity</label><input id="spo-qty" name="quantity" type="number" min="1" max="${re}" value="1" required/></div>
              <div class="field"><label>Simulated Method</label><select name="payment_method"><option value="simulated_upi">Simulated UPI</option><option value="simulated_card">Simulated Card</option><option value="direct_agreed">Direct Offline Agreed</option></select></div>
              <div class="field full"><div class="small-text">Estimated Total: <strong id="spo-total" class="tabular">${be(te)}</strong></div></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Confirm Simulated Order</button></div>
            </form>
          `, (b) => {
            const K = b.querySelector("#spo-qty"), z = b.querySelector("#spo-total");
            K.addEventListener("input", () => {
              const ne = Math.max(1, Math.min(re, Number(K.value || 1)));
              z.textContent = be(ne * te);
            });
            const H = b.querySelector("#sim-part-order-form");
            H.addEventListener("submit", (ne) => {
              ne.preventDefault(), Ke(H, async () => {
                var ae;
                const W = new FormData(H);
                try {
                  const Z = await ie("/api/parts/orders", {
                    method: "POST",
                    body: {
                      part_listing_id: Number(P.dataset.listingId),
                      quantity: Number(W.get("quantity")),
                      payment_method: W.get("payment_method"),
                      confirm_simulated_order: !0
                    }
                  });
                  et(), X(`Simulated Order #${Z.order.id} created! Ref: ${((ae = Z.order.simulated_payment) == null ? void 0 : ae.simulated_ref) || ""}`, "success"), E();
                } catch (Z) {
                  X(Z.message, "error");
                }
              });
            });
          });
        });
      });
    } catch (V) {
      M.innerHTML = `<div class="alert alert-danger">${c(V.message)}</div>`;
    }
  };
  document.getElementById("parts-filter-form").addEventListener("submit", (M) => {
    M.preventDefault(), E();
  }), document.getElementById("btn-parts-reset").addEventListener("click", () => {
    document.getElementById("p-gv").value = "", document.getElementById("p-cat").value = "", f.value = "", x(""), g.value = "", I.value = "", document.getElementById("p-cond").value = "", k.value = "", o = "", w(), E();
  }), document.getElementById("p-gv").addEventListener("change", (M) => {
    M.target.value && (f.value = "", x(""), g.value = ""), E();
  }), f.addEventListener("change", () => {
    f.value && (document.getElementById("p-gv").value = ""), x(""), E();
  }), [l, g].forEach((M) => {
    M.addEventListener("change", () => {
      M.value && (document.getElementById("p-gv").value = ""), E();
    });
  }), [I, document.getElementById("p-cond"), k].forEach((M) => {
    M == null || M.addEventListener("change", () => {
      E();
    });
  }), document.getElementById("btn-img-identify").addEventListener("click", () => {
    if (!ge.user) {
      X("Sign in to use the assistive part-image helper.", "error"), window.appNavigate(sn());
      return;
    }
    ct("Assistive Part-Image Identification Helper", `
      <div class="alert alert-warn small-text" style="margin-bottom:10px;">
        <strong>Limitation:</strong> Image-based recognition provides assistive category cues only. An image alone NEVER confirms vehicle fitment.
      </div>
      <form id="part-img-form" class="form-grid">
        <div class="field full"><label>Upload Part Photo (JPEG/PNG/WEBP)</label><input id="pi-file" type="file" accept="image/jpeg,image/png,image/webp" required/></div>
        <div class="field full"><label>Optional Hint (text/label on box)</label><input id="pi-hint" placeholder="e.g. brake pad, oil filter, chain kit"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Analyze Image Cues</button></div>
      </form>
      <div id="pi-out" style="margin-top:12px;"></div>
    `, (M) => {
      const _ = M.querySelector("#part-img-form");
      _.addEventListener("submit", (L) => {
        L.preventDefault(), Ke(_, async () => {
          var B;
          const C = new FormData();
          C.append("file", M.querySelector("#pi-file").files[0]), C.append("hint_text", M.querySelector("#pi-hint").value || "");
          try {
            const V = await ie("/api/parts/identify-image", { method: "POST", body: C });
            M.querySelector("#pi-out").innerHTML = `
              <div class="alert alert-info small-text">
                <strong>${c(V.fitment_label)}</strong><br/>
                ${V.suggestions.map((P) => `• <strong>${c(P.suggested_category)}</strong>: ${c(P.label)} (${c(P.confidence_note)})`).join("<br/>")}
                ${(B = V.candidate_parts) != null && B.length ? `<div style="margin-top:8px;"><strong>Candidate Catalog Parts:</strong> ${V.candidate_parts.map((P) => `<button type="button" class="btn btn-ghost btn-sm apply-cue-part" data-zone="${c(P.system_zone)}" style="padding:2px 6px;text-transform:none;">${c(P.name)}</button>`).join(" ")}</div>` : ""}
                <hr style="border:none;border-top:1px solid var(--border);margin:8px 0;"/>
                ${c(V.disclaimer)}
              </div>`, M.querySelectorAll(".apply-cue-part").forEach((P) => {
              P.addEventListener("click", () => {
                o = P.dataset.zone, et(), w(), E();
              });
            });
          } catch (V) {
            X(V.message, "error");
          }
        });
      });
    });
  }), w(), await Promise.all([N(), J(), E()]);
}
const Av = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderPartsFinder: Iv
}, Symbol.toStringTag, { value: "Module" }));
function Rv(i) {
  if (i.status === "accepted") return "Order Confirmed";
  if (i.status === "cancelled") return "Cancelled";
  if (i.status === "expired") return "Expired";
  const u = new Date(i.expires_at).getTime() - Date.now();
  if (u <= 0) return "Expired";
  const o = Math.floor(u / 36e5), m = Math.floor(u % 36e5 / 6e4);
  return `${o}h ${m}m remaining`;
}
async function Ov(i) {
  if (!ge.user) {
    i.innerHTML = qt(
      "Sign in to use Reverse Auction (Buyer Request / Seller Quotation)",
      "Post a spare-part requirement for your motorcycle, receive competing quotations from parts sellers, counteroffer, and create a clearly labelled simulated order.",
      `<a href="${c(sn())}" data-link class="btn btn-primary">Sign In</a>`
    );
    return;
  }
  const u = new URLSearchParams(window.location.search), o = wt("parts_seller", "admin"), m = wt("admin");
  let f = [];
  try {
    f = (await ie("/api/garage/vehicles")).vehicles || [];
  } catch {
    f = [];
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
        ${o ? '<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="matching">Matching Open Requests</button>' : ""}
        ${o ? '<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="my_quotes">My Seller Quotes</button>' : ""}
        ${m ? '<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="all">All Requests (Admin)</button>' : ""}
        <button type="button" id="btn-new-part-req" class="btn btn-primary">+ Post Part Request</button>
      </div>
    </div>

    <div class="alert alert-demo small-text section-block">
      <strong>Simulated Order Policy:</strong> Accepting a quotation requires explicit confirmation and creates a clearly labelled
      <strong>SIMULATED ORDER</strong> for academic prototype demonstration. No real funds are transferred.
    </div>

    <div id="ra-list" class="stack"><div class="spinner"></div></div>
  `;
  let l = o && !wt("customer") ? "matching" : "mine";
  const g = () => {
    i.querySelectorAll(".ra-scope").forEach((h) => {
      const x = h.dataset.scope === l;
      h.classList.toggle("btn-primary", x), h.classList.toggle("btn-secondary", !x), h.setAttribute("aria-pressed", String(x));
    });
  }, I = (h = {}) => {
    ct(
      "Post Reverse Auction Part Request",
      `
      <form id="new-req-form" class="form-grid">
        <div class="field full">
          <label for="ra-gv-pick">Auto-fill from My Garage (optional)</label>
          <select id="ra-gv-pick" name="garage_vehicle_id">
            <option value="">-- Enter manually --</option>
            ${f.filter((x) => x.vehicle.category === "bike").map(
        (x) => `<option value="${x.garage_vehicle.id}" ${String(x.garage_vehicle.id) === String(h.garage_vehicle_id || "") ? "selected" : ""} data-cat="bike" data-make="${c(x.vehicle.make)}" data-model="${c(x.vehicle.model)}" data-year="${x.vehicle.year}">${c(x.vehicle.year)} ${c(x.vehicle.make)} ${c(x.vehicle.model)}</option>`
      ).join("")}
          </select>
        </div>
        <input type="hidden" id="ra-cat" name="vehicle_category" value="bike"/>
        <div class="field"><label>Category</label><input value="Motorcycle (2-Wheeler)" disabled/></div>
        <div class="field"><label for="ra-year">Year</label><input id="ra-year" name="year" type="number" min="1980" max="2027" value="${c(h.year || "2024")}" required/></div>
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
        <div class="field"><label for="ra-oem">OEM Number (optional)</label><input id="ra-oem" name="oem_number" value="${c(h.oem_number || "")}"/></div>
        <div class="field"><label for="ra-cond">Condition Preference</label><select id="ra-cond" name="condition_pref"><option value="any">Any</option><option value="new_oem">New OEM</option><option value="new_aftermarket">New Aftermarket</option><option value="refurbished">Refurbished</option><option value="used">Used</option></select></div>
        <div class="field"><label for="ra-qty">Quantity</label><input id="ra-qty" name="quantity" type="number" min="1" value="1" required/></div>
        <div class="field"><label for="ra-budget">Max Budget (₹, optional)</label><input id="ra-budget" name="budget_max" type="number" min="100"/></div>
        <div class="field"><label for="ra-loc">Location</label><input id="ra-loc" name="location" required value="${c(ge.user.city || "Pune")}"/></div>
        <div class="field"><label for="ra-exp">Expiry (hours)</label><input id="ra-exp" name="expires_in_hours" type="number" min="1" max="720" value="72"/></div>
        <div class="field full"><label for="ra-notes">Notes</label><textarea id="ra-notes" name="notes" placeholder="Specify brand preference, OEM code, or urgent delivery needs"></textarea></div>
        <div id="ra-form-error" class="alert alert-danger small-text full hidden" role="alert"></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Post Part Request</button></div>
      </form>
      `,
      (x) => {
        const T = x.querySelector("#ra-gv-pick"), v = x.querySelector("#ra-make"), y = x.querySelector("#ra-model"), N = x.querySelector("#ra-part-category"), F = x.querySelector("#ra-part-name"), q = x.querySelector("#ra-form-error"), J = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), E = (V, P) => {
          const te = (V || "").trim(), re = (P || "").trim();
          !te || !re || (J.has(te) || J.set(te, /* @__PURE__ */ new Set()), J.get(te).add(re));
        }, M = (V, P) => {
          const te = (V || "").trim(), re = (P || "").trim();
          !te || !re || (w.has(te) || w.set(te, /* @__PURE__ */ new Set()), w.get(te).add(re));
        }, _ = (V, P = "") => {
          const te = (V || "").trim();
          if (!te) {
            y.innerHTML = '<option value="">Select model</option>', y.value = "", y.disabled = !0;
            return;
          }
          const re = J.get(te) || /* @__PURE__ */ new Set(), b = Array.from(re).sort((z, H) => z.localeCompare(H));
          P && !b.some((z) => z.toLowerCase() === P.toLowerCase()) && b.unshift(P), y.innerHTML = [
            '<option value="">Select model</option>',
            ...b.map((z) => `<option value="${c(z)}">${c(z)}</option>`)
          ].join("");
          const K = b.find((z) => z.toLowerCase() === (P || "").toLowerCase());
          y.value = K || "", y.disabled = !1;
        }, L = (V, P = "") => {
          const te = (V || "").trim();
          if (!te) {
            F.innerHTML = '<option value="">Select part name</option>', F.value = "", F.disabled = !0;
            return;
          }
          const re = w.get(te) || /* @__PURE__ */ new Set(), b = Array.from(re).sort((z, H) => z.localeCompare(H));
          P && !b.some((z) => z.toLowerCase() === P.toLowerCase()) && b.unshift(P), F.innerHTML = [
            '<option value="">Select part name</option>',
            ...b.map((z) => `<option value="${c(z)}">${c(z)}</option>`)
          ].join("");
          const K = b.find((z) => z.toLowerCase() === (P || "").toLowerCase());
          F.value = K || "", F.disabled = !1;
        }, C = () => {
          const V = T.selectedOptions[0];
          if (V && V.value) {
            x.querySelector("#ra-cat").value = V.dataset.cat, x.querySelector("#ra-year").value = V.dataset.year;
            const P = V.dataset.make || "", te = V.dataset.model || "";
            E(P, te);
            const re = Array.from(J.keys()).find((b) => b.toLowerCase() === P.toLowerCase()) || P;
            if (re && !Array.from(v.options).some((b) => b.value === re)) {
              const b = document.createElement("option");
              b.value = re, b.textContent = re, v.appendChild(b);
            }
            v.value = re, _(re, te);
          }
        };
        v.addEventListener("change", () => {
          _(v.value, "");
        }), N.addEventListener("change", () => {
          L(N.value, "");
        }), T.addEventListener("change", C), Promise.all([
          ie("/api/catalog/motorcycles").catch(() => ({ motorcycles: [] })),
          ie("/api/catalog/part-categories").catch(() => ({ categories: [] })),
          ie("/api/catalog/parts").catch(() => ({ parts: [] }))
        ]).then(([V, P, te]) => {
          var z;
          (V.motorcycles || []).forEach((H) => {
            E(H.brand_name, H.model_name);
          }), f.filter((H) => H.vehicle.category === "bike").forEach((H) => E(H.vehicle.make, H.vehicle.model)), h.make && h.model && E(h.make, h.model);
          const re = Array.from(J.keys()).sort((H, ne) => H.localeCompare(ne));
          if (v.innerHTML = [
            '<option value="">Select make</option>',
            ...re.map((H) => `<option value="${c(H)}">${c(H)}</option>`)
          ].join(""), v.disabled = !1, (P.categories || []).forEach((H) => {
            H.name && !w.has(H.name) && w.set(H.name, /* @__PURE__ */ new Set());
          }), (te.parts || []).forEach((H) => {
            M(H.category_name, H.part_name);
          }), h.part_name) {
            const H = h.part_category || ((z = (te.parts || []).find((ne) => (ne.part_name || "").toLowerCase() === h.part_name.toLowerCase())) == null ? void 0 : z.category_name) || "Brakes";
            M(H, h.part_name), h._resolvedCategory = H;
          }
          const b = Array.from(w.keys()).sort((H, ne) => H.localeCompare(ne));
          if (N.innerHTML = [
            '<option value="">Select part category</option>',
            ...b.map((H) => `<option value="${c(H)}">${c(H)}</option>`)
          ].join(""), N.disabled = !1, T.value)
            C();
          else if (h.make) {
            const H = re.find((ne) => ne.toLowerCase() === h.make.toLowerCase()) || h.make;
            v.value = H, _(H, h.model || "");
          } else
            _("", "");
          const K = h._resolvedCategory || h.part_category || "";
          if (K) {
            const H = b.find((ne) => ne.toLowerCase() === K.toLowerCase()) || K;
            N.value = H, L(H, h.part_name || "");
          } else
            L("", "");
        }).catch(() => {
          q.textContent = "Failed to load catalog dropdown options. Please close and try again.", q.classList.remove("hidden"), v.disabled = !1, N.disabled = !1;
        });
        const B = x.querySelector("#new-req-form");
        B.addEventListener("submit", (V) => {
          if (V.preventDefault(), q.classList.add("hidden"), !v.value || !y.value || !N.value || !F.value) {
            q.textContent = "Please select Make, Model, Part Category, and Part Name.", q.classList.remove("hidden");
            return;
          }
          Ke(B, async () => {
            const P = new FormData(B);
            try {
              await ie("/api/reverse-auction/requests", {
                method: "POST",
                body: {
                  garage_vehicle_id: P.get("garage_vehicle_id") ? Number(P.get("garage_vehicle_id")) : null,
                  vehicle_category: P.get("vehicle_category"),
                  make: P.get("make"),
                  model: P.get("model"),
                  year: Number(P.get("year")),
                  part_name: P.get("part_name"),
                  part_category: P.get("part_category"),
                  oem_number: P.get("oem_number") || null,
                  condition_pref: P.get("condition_pref"),
                  quantity: Number(P.get("quantity")),
                  budget_max: P.get("budget_max") ? Number(P.get("budget_max")) : null,
                  location: P.get("location"),
                  expires_in_hours: Number(P.get("expires_in_hours")),
                  notes: P.get("notes") || null
                }
              }), et(), l = "mine", X("Reverse auction request posted!", "success"), k();
            } catch (te) {
              q.textContent = te.message, q.classList.remove("hidden"), X(te.message, "error");
            }
          });
        });
      }
    );
  }, k = async () => {
    var x;
    g();
    const h = document.getElementById("ra-list");
    try {
      const T = await ie(`/api/reverse-auction/requests?scope=${l}`);
      if (!T.requests.length) {
        h.innerHTML = qt(
          "No part requests in this view",
          l === "mine" ? "Post a spare-part request or check Matching Open Requests if you sell parts." : "No matching open requests right now.",
          '<button type="button" id="ra-empty-post" class="btn btn-primary btn-sm">+ Post Part Request</button>'
        ), (x = h.querySelector("#ra-empty-post")) == null || x.addEventListener("click", () => I());
        return;
      }
      h.innerHTML = T.requests.map((v) => {
        const y = v.buyer_id === ge.user.id, N = ["open", "quoted", "reopened"].includes(v.status), F = o && !y && N, q = (y || m) && ["open", "quoted", "expired"].includes(v.status), J = (y || m) && N;
        return `
          <article class="card">
            <div class="flex-between">
              <div>
                <h2 class="h2">#${v.id} • ${c(v.part_name)} (Qty: ${v.quantity})</h2>
                <p class="small-text muted">
                  Vehicle: ${c(v.year)} ${c(v.make)} ${c(v.model)} ${c(v.variant || "")} (${c(v.vehicle_category)})
                  ${v.oem_number ? `• OEM: <code>${c(v.oem_number)}</code>` : ""}
                  • Condition Pref: ${c(v.condition_pref)} • Location: ${c(v.location)}
                  • Buyer: ${c(v.buyer_name)}
                </p>
              </div>
              <div style="text-align:right;">
                ${st(v.status)}
                <div class="small-text muted" style="margin-top:4px;">⏱ ${c(Rv(v))}</div>
                ${v.budget_max ? `<div class="small-text">Target Budget: ${be(v.budget_max)}</div>` : ""}
              </div>
            </div>
            ${v.notes ? `<p class="small-text">${c(v.notes)}</p>` : ""}

            <div class="flex-row" style="margin:8px 0;">
              ${F ? `<button type="button" class="btn btn-primary btn-sm quote-btn" data-req-id="${v.id}">Submit Seller Quotation</button>` : ""}
              ${q ? `<button type="button" class="btn btn-secondary btn-sm reopen-btn" data-req-id="${v.id}">↻ Reopen Request (+72h)</button>` : ""}
              ${J ? `<button type="button" class="btn btn-ghost btn-sm cancel-req-btn" data-req-id="${v.id}">✕ Cancel Request</button>` : ""}
              ${y ? "" : `<button type="button" class="btn btn-ghost btn-sm chat-ra-btn" data-req-id="${v.id}" data-user-id="${v.buyer_id}" data-part="${c(v.part_name)}">💬 Message Buyer</button>`}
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
                    ${v.quotations.map((w) => {
          var P;
          const E = N && !["accepted", "rejected", "withdrawn"].includes(w.status), M = w.seller_id === ge.user.id, _ = E && (y || M || m), L = E && (y || m), C = E && (M || m), B = (P = w.counter_offers) != null && P.length ? w.counter_offers[w.counter_offers.length - 1] : null, V = E && B && B.status === "pending" && (B.sender_role === "buyer" && (M || m) || B.sender_role === "seller" && (y || m));
          return `
                        <tr>
                          <td>
                            <strong>${c(w.seller_name)}</strong>
                            <div class="small-text muted">${c(w.seller_city || "")} • ★ ${Number(w.seller_rating || 0).toFixed(1)} (${w.seller_completed_orders} orders)</div>
                          </td>
                          <td>
                            ${ze(w.fitment_label, w.fitment_confidence === "confirmed_fit" ? "accent" : "warn", "•")}
                            <div class="small-text muted">${c(w.condition.replaceAll("_", " "))}</div>
                          </td>
                          <td class="tabular">
                            Unit: ${be(w.effective_unit_price)} × ${v.quantity}<br/>
                            Delivery: ${be(w.delivery_fee)}<br/>
                            <strong>Total: ${be(w.effective_total)}</strong>
                          </td>
                          <td class="small-text">${c(w.warranty_terms)}<div class="muted">${w.delivery_days} day(s)</div></td>
                          <td>
                            ${st(w.status)}
                            ${w.counter_offers.map((te) => `<div class="small-text muted">${c(te.sender_role)}: ${be(te.proposed_price)} (${c(te.status)})${te.message ? ` — “${c(te.message)}”` : ""}</div>`).join("")}
                          </td>
                          <td>
                            <div class="stack" style="gap:6px;">
                              ${V ? `
                                <button type="button" class="btn btn-success btn-sm co-resp-btn" data-quote-id="${w.id}" data-action="accepted">✓ Accept Counter (${be(B.proposed_price)})</button>
                                <button type="button" class="btn btn-danger btn-sm co-resp-btn" data-quote-id="${w.id}" data-action="rejected">✕ Decline Counter</button>
                              ` : ""}
                              ${_ ? `<button type="button" class="btn btn-secondary btn-sm counter-btn" data-quote-id="${w.id}" data-unit="${w.effective_unit_price}">Counteroffer</button>` : ""}
                              ${L ? `<button type="button" class="btn btn-primary btn-sm accept-btn" data-quote-id="${w.id}" data-unit="${w.effective_unit_price}" data-qty="${v.quantity}" data-deliv="${w.delivery_fee}" data-total="${w.effective_total}">Accept (Simulated Order)</button>` : ""}
                              ${C ? `<button type="button" class="btn btn-ghost btn-sm withdraw-btn" data-quote-id="${w.id}">Withdraw Quote</button>` : ""}
                              ${y && !M ? `<button type="button" class="btn btn-ghost btn-sm chat-ra-btn" data-req-id="${v.id}" data-user-id="${w.seller_id}" data-part="${c(v.part_name)}">💬 Message Seller</button>` : ""}
                            </div>
                          </td>
                        </tr>`;
        }).join("")}
                  </tbody>
                </table>
              </div>` : '<p class="small-text muted">No quotations submitted yet.</p>'}
          </article>`;
      }).join(""), h.querySelectorAll(".reopen-btn").forEach((v) => {
        v.addEventListener("click", async () => {
          try {
            await ie(`/api/reverse-auction/requests/${v.dataset.reqId}/reopen`, { method: "POST" }), X("Request reopened for 72 hours!", "success"), k();
          } catch (y) {
            X(y.message, "error");
          }
        });
      }), h.querySelectorAll(".cancel-req-btn").forEach((v) => {
        v.addEventListener("click", async () => {
          try {
            await ie(`/api/reverse-auction/requests/${v.dataset.reqId}/cancel`, { method: "POST" }), X("Part request cancelled.", "info"), k();
          } catch (y) {
            X(y.message, "error");
          }
        });
      }), h.querySelectorAll(".withdraw-btn").forEach((v) => {
        v.addEventListener("click", async () => {
          try {
            await ie(`/api/reverse-auction/quotations/${v.dataset.quoteId}/withdraw`, { method: "POST" }), X("Quotation withdrawn.", "info"), k();
          } catch (y) {
            X(y.message, "error");
          }
        });
      }), h.querySelectorAll(".co-resp-btn").forEach((v) => {
        v.addEventListener("click", async () => {
          try {
            await ie(`/api/reverse-auction/quotations/${v.dataset.quoteId}/counter/respond`, {
              method: "POST",
              body: { action: v.dataset.action }
            }), X(`Counteroffer ${v.dataset.action}!`, v.dataset.action === "accepted" ? "success" : "info"), k();
          } catch (y) {
            X(y.message, "error");
          }
        });
      }), h.querySelectorAll(".chat-ra-btn").forEach((v) => {
        v.addEventListener("click", async () => {
          try {
            const y = await ie("/api/conversations", {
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
            X(y.message, "error");
          }
        });
      }), h.querySelectorAll(".quote-btn").forEach((v) => {
        v.addEventListener("click", () => {
          ct(`Submit Quotation for Request #${v.dataset.reqId}`, `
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
            const N = y.querySelector("#quote-form");
            N.addEventListener("submit", (F) => {
              F.preventDefault(), Ke(N, async () => {
                const q = new FormData(N);
                try {
                  await ie(`/api/reverse-auction/requests/${v.dataset.reqId}/quotations`, {
                    method: "POST",
                    body: {
                      unit_price: Number(q.get("unit_price")),
                      delivery_fee: Number(q.get("delivery_fee")),
                      condition: q.get("condition"),
                      fitment_confidence: q.get("fitment_confidence"),
                      delivery_days: Number(q.get("delivery_days")),
                      warranty_terms: q.get("warranty_terms"),
                      notes: q.get("notes") || null
                    }
                  }), et(), X("Quotation submitted!", "success"), k();
                } catch (J) {
                  X(J.message, "error");
                }
              });
            });
          });
        });
      }), h.querySelectorAll(".counter-btn").forEach((v) => {
        v.addEventListener("click", () => {
          ct("Submit Counteroffer", `
            <form id="counter-form" class="form-grid">
              <div class="field full"><label>Proposed Unit Price (₹)</label><input name="proposed_price" type="number" min="1" required value="${c(v.dataset.unit)}"/></div>
              <div class="field full"><label>Message</label><input name="message" placeholder="e.g. Can you match this price with 2-day shipping?"/></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Send Counteroffer</button></div>
            </form>
          `, (y) => {
            const N = y.querySelector("#counter-form");
            N.addEventListener("submit", (F) => {
              F.preventDefault(), Ke(N, async () => {
                const q = new FormData(N);
                try {
                  await ie(`/api/reverse-auction/quotations/${v.dataset.quoteId}/counter`, {
                    method: "POST",
                    body: { proposed_price: Number(q.get("proposed_price")), message: q.get("message") || null }
                  }), et(), X("Counteroffer sent!", "success"), k();
                } catch (J) {
                  X(J.message, "error");
                }
              });
            });
          });
        });
      }), h.querySelectorAll(".accept-btn").forEach((v) => {
        v.addEventListener("click", () => {
          ct("Confirm Simulated Order Acceptance", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED ORDER CONFIRMATION:</strong><br/>
              Unit Price: ${be(v.dataset.unit)} × ${c(v.dataset.qty)} + Delivery ${be(v.dataset.deliv)} = <strong>${be(v.dataset.total)}</strong>.<br/>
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
            const N = y.querySelector("#accept-quote-form");
            N.addEventListener("submit", (F) => {
              F.preventDefault(), Ke(N, async () => {
                var J;
                const q = new FormData(N);
                try {
                  const w = await ie(`/api/reverse-auction/quotations/${v.dataset.quoteId}/accept`, {
                    method: "POST",
                    body: { confirm_simulated_order: !0, payment_method: q.get("payment_method") }
                  });
                  et(), X(`Simulated Order #${w.order.id} created! Ref: ${((J = w.order.simulated_payment) == null ? void 0 : J.simulated_ref) || ""}`, "success"), k();
                } catch (w) {
                  X(w.message, "error");
                }
              });
            });
          });
        });
      });
    } catch (T) {
      h.innerHTML = `<div class="alert alert-danger">${c(T.message)}</div>`;
    }
  };
  i.querySelectorAll(".ra-scope").forEach((h) => {
    h.addEventListener("click", () => {
      l = h.dataset.scope, k();
    });
  }), document.getElementById("btn-new-part-req").addEventListener("click", () => I()), await k(), u.get("new") === "1" && I({
    make: u.get("make") || "",
    model: u.get("model") || "",
    year: u.get("year") || "2024",
    part_name: u.get("part_name") || "",
    oem_number: u.get("oem_number") || "",
    garage_vehicle_id: u.get("garage_vehicle_id") || ""
  });
}
const Dv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderReverseAuction: Ov
}, Symbol.toStringTag, { value: "Module" }));
function yu({
  defaultValue: i = "",
  placeholder: u = "Type a message...",
  disabled: o = !1,
  allowAttachment: m = !0,
  onSend: f,
  onError: l
}) {
  const [g, I] = ue.useState(i), [k, h] = ue.useState(null), [x, T] = ue.useState(!1), v = ue.useRef(null), y = ue.useRef(null);
  ue.useEffect(() => {
    I(i);
  }, [i]), ue.useEffect(() => {
    const F = v.current;
    F && (F.style.height = "auto", F.style.height = `${Math.min(F.scrollHeight, 180)}px`);
  }, [g]);
  const N = async () => {
    const F = g.trim();
    if (!(!F || o || x || !f)) {
      T(!0);
      try {
        await f(F, k), I(""), h(null), y.current && (y.current.value = "");
      } catch (q) {
        l == null || l(q);
      } finally {
        T(!1);
      }
    }
  };
  return /* @__PURE__ */ d.jsxs("div", { className: "ai-chat-input", role: "region", "aria-label": "Message composer", children: [
    /* @__PURE__ */ d.jsx(
      "textarea",
      {
        ref: v,
        className: "ai-chat-input__textarea",
        rows: 1,
        value: g,
        disabled: o || x,
        placeholder: u,
        onChange: (F) => I(F.target.value),
        onKeyDown: (F) => {
          F.key === "Enter" && !F.shiftKey && (F.preventDefault(), N());
        }
      }
    ),
    /* @__PURE__ */ d.jsxs("div", { className: "ai-chat-input__footer", children: [
      /* @__PURE__ */ d.jsx("div", { className: "ai-chat-input__left", children: m && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
        /* @__PURE__ */ d.jsx(
          "input",
          {
            ref: y,
            type: "file",
            accept: ".jpg,.jpeg,.png,.webp,.pdf",
            style: { display: "none" },
            disabled: o || x,
            onChange: (F) => {
              var q;
              return h(((q = F.target.files) == null ? void 0 : q[0]) || null);
            }
          }
        ),
        /* @__PURE__ */ d.jsxs(
          "button",
          {
            type: "button",
            className: "ai-chat-input__icon-btn",
            disabled: o || x,
            onClick: () => {
              var F;
              return (F = y.current) == null ? void 0 : F.click();
            },
            children: [
              /* @__PURE__ */ d.jsx(Je, { icon: sf, size: 14, strokeWidth: 1.9 }),
              /* @__PURE__ */ d.jsx("span", { children: k ? "Change" : "Attach" })
            ]
          }
        ),
        k && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
          /* @__PURE__ */ d.jsx("span", { className: "ai-chat-input__file", title: k.name, children: k.name }),
          /* @__PURE__ */ d.jsx(
            "button",
            {
              type: "button",
              className: "ai-chat-input__icon-btn",
              onClick: () => {
                h(null), y.current && (y.current.value = "");
              },
              "aria-label": "Remove attachment",
              children: /* @__PURE__ */ d.jsx(Je, { icon: ju, size: 12, strokeWidth: 2 })
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ d.jsxs("div", { className: "ai-chat-input__right", children: [
        /* @__PURE__ */ d.jsx("span", { className: "ai-chat-input__hint", children: "Enter to send · Shift+Enter for new line" }),
        /* @__PURE__ */ d.jsxs(
          "button",
          {
            type: "button",
            className: "ai-chat-input__send",
            disabled: o || x || !g.trim(),
            onClick: N,
            children: [
              /* @__PURE__ */ d.jsx("span", { children: x ? "Sending..." : "Send" }),
              /* @__PURE__ */ d.jsx(Je, { icon: Tu, size: 14, strokeWidth: 2 })
            ]
          }
        )
      ] })
    ] })
  ] });
}
function nl(i) {
  const u = String(i || "?").trim().split(/\s+/).filter(Boolean);
  return u.length ? u.length === 1 ? u[0].slice(0, 2).toUpperCase() : (u[0][0] + u[u.length - 1][0]).toUpperCase() : "?";
}
const bu = [
  {
    label: "Platform overview",
    text: "What can I do on AutoSphere Moto?"
  },
  {
    label: "PPI inspection",
    text: "How does the 12-section Pre-Purchase Inspection work?"
  },
  {
    label: "Compare bikes",
    text: "How do I compare motorcycles side-by-side?"
  }
];
async function Bv(i) {
  if (!ge.user) {
    i.innerHTML = qt(
      "Sign in to access Messages",
      "Chat safely with sellers, inspectors, and parts suppliers, attach files, or launch a simulated masked call without revealing phone numbers.",
      `<a href="${c(sn())}" data-link class="btn btn-primary">Sign In</a>`
    );
    return;
  }
  const u = new URLSearchParams(window.location.search);
  let o = u.get("conv") ? Number(u.get("conv")) : null, m = !o, f = [], l = "", g = [], I = null, k = !1;
  i.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Context-Linked Communication</span>
        <h1 class="h1" style="margin-top:10px;">Messages &amp; AI Assistant</h1>
        <p class="muted">Chat with AutoSphere AI or message sellers, inspectors, and parts suppliers without exposing personal phone numbers.</p>
      </div>
    </div>

    <div class="agent-chat-shell">
      <aside class="agent-sidebar" aria-label="Conversation threads">
        <div class="agent-sidebar-head">
          <div class="flex-row" style="gap:8px;">
            <span class="agent-sidebar-title">Threads</span>
            <span id="conv-count-pill" class="agent-count-pill">0</span>
          </div>
        </div>
        <div class="agent-sidebar-search">
          <input
            id="conv-filter-input"
            type="search"
            class="agent-thread-search"
            placeholder="Filter threads…"
            aria-label="Filter conversations"
          />
        </div>
        <div id="conv-list" class="agent-thread-list">
          <div class="state-box"><div class="spinner"></div></div>
        </div>
      </aside>

      <section id="conv-thread" class="agent-main" aria-label="Active conversation"></section>
    </div>
  `;
  const h = () => {
    const N = document.getElementById("conv-thread");
    if (!N) return;
    const F = g.length ? g.map((M) => {
      const _ = M.role === "user";
      return `
              <article class="agent-turn ${_ ? "is-user" : "is-agent"}">
                <div class="agent-turn-avatar ${_ ? "is-user" : "is-agent"}" aria-hidden="true">
                  ${_ ? "YOU" : "AI"}
                </div>
                <div class="agent-turn-content">
                  <div class="agent-turn-meta">
                    <span class="agent-turn-author">${_ ? "You" : "AutoSphere AI"}</span>
                    <span class="agent-turn-time">${Qt(M.createdAt)}</span>
                  </div>
                  <div class="agent-turn-body">
                    <div class="agent-turn-text">${M.content ? c(M.content) : '<span class="muted">Thinking...</span>'}</div>
                  </div>
                </div>
              </article>`;
    }).join("") : `
        <div class="agent-empty-state">
          <div class="agent-empty-icon">✦</div>
          <h2 class="h3">AutoSphere AI Assistant</h2>
          <p class="muted small-text">Ask anything about motorcycles, PPI inspections, My Garage, or spare parts — or select a seller thread from the sidebar.</p>
          <div class="agent-starter-chips">
            ${bu.map(
      (M, _) => `<button type="button" class="agent-starter-chip ai-starter-chip" data-prompt-idx="${_}">${c(M.label)} →</button>`
    ).join("")}
          </div>
        </div>`;
    N.innerHTML = `
      <header class="agent-header">
        <div class="agent-header-identity">
          <span class="agent-avatar agent-avatar-lg" aria-hidden="true">✦</span>
          <div class="agent-header-info">
            <div class="flex-row" style="gap:8px;">
              <h2 class="h3" style="margin:0;">AutoSphere AI</h2>
              <span class="badge badge-ok">Groq</span>
            </div>
            <div class="agent-header-sub">
              <span class="agent-context-pill">ai assistant</span>
              <span class="small-text muted">Instant answers &amp; platform guidance</span>
            </div>
          </div>
        </div>
        <div class="agent-header-actions">
          <button type="button" id="btn-ai-clear" class="btn btn-ghost btn-sm" ${k ? "disabled" : ""}>New Chat</button>
        </div>
      </header>

      <div class="agent-stream" id="agent-stream">
        <div class="agent-stream-inner" id="ai-stream-inner">
          ${F}
        </div>
      </div>

      <div class="agent-composer-dock">
        <div class="agent-composer-inner">
          <div id="ai-composer-mount"></div>
        </div>
      </div>
    `;
    const q = N.querySelector("#agent-stream");
    q && (q.scrollTop = q.scrollHeight);
    const J = async (M) => {
      var V;
      if (k) return;
      const _ = (/* @__PURE__ */ new Date()).toISOString(), L = { role: "user", content: M, createdAt: _ }, C = { role: "assistant", content: "", createdAt: _ }, B = [...g, L].map((P) => ({ role: P.role, content: P.content }));
      g = [...g, L, C], k = !0, h();
      try {
        const P = await fetch("/api/chat", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            conversationId: I,
            stream: !0,
            messages: B
          })
        });
        if (!P.ok) {
          let K = "Failed to reach AutoSphere AI.";
          try {
            const z = await P.json();
            z != null && z.detail && (K = z.detail);
          } catch {
          }
          throw new Error(K);
        }
        const te = (V = P.body) == null ? void 0 : V.getReader();
        if (!te) throw new Error("Streaming not supported.");
        const re = new TextDecoder();
        let b = "";
        for (; ; ) {
          const { done: K, value: z } = await te.read();
          if (K) break;
          b += re.decode(z, { stream: !0 });
          const H = b.split(`
`);
          b = H.pop() || "";
          for (const ne of H) {
            const W = ne.trim();
            if (!W.startsWith("data:")) continue;
            const ae = W.slice(5).trim();
            if (!ae) continue;
            let Z;
            try {
              Z = JSON.parse(ae);
            } catch {
              continue;
            }
            if (Z.error) throw new Error(Z.error);
            if (Z.delta) {
              C.content += Z.delta;
              const $ = document.getElementById("ai-stream-inner"), A = $ == null ? void 0 : $.querySelector(".agent-turn.is-agent:last-child .agent-turn-text");
              if (A) {
                A.textContent = C.content;
                const he = document.getElementById("agent-stream");
                he && (he.scrollTop = he.scrollHeight);
              }
            }
            Z.done && Z.conversationId && (I = Z.conversationId);
          }
        }
      } catch (P) {
        C.content = (P == null ? void 0 : P.message) || "Could not generate a response.", X(C.content, "error");
      } finally {
        k = !1, h();
      }
    }, w = N.querySelector("#ai-composer-mount");
    w && ls(
      w,
      Wa.createElement(yu, {
        key: `ai-composer-${g.length}`,
        placeholder: "Ask AutoSphere AI anything...",
        disabled: k,
        allowAttachment: !1,
        onError: (M) => X((M == null ? void 0 : M.message) || "Could not send message.", "error"),
        onSend: J
      })
    ), N.querySelectorAll(".ai-starter-chip").forEach((M) => {
      M.addEventListener("click", () => {
        const _ = bu[Number(M.dataset.promptIdx)];
        _ && J(_.text);
      });
    });
    const E = N.querySelector("#btn-ai-clear");
    E && E.addEventListener("click", () => {
      g = [], I = null, h();
    });
  }, x = () => {
    const N = document.getElementById("conv-list"), F = document.getElementById("conv-count-pill");
    if (!N) return;
    F && (F.textContent = String(f.length));
    const q = l.trim().toLowerCase(), J = q ? f.filter((_) => {
      const L = _.participant_a_id === ge.user.id ? _.participant_b_name : _.participant_a_name;
      return String(L || "").toLowerCase().includes(q) || String(_.context_type || "").toLowerCase().includes(q) || String(_.last_message || "").toLowerCase().includes(q);
    }) : f, w = `
      <button
        type="button"
        id="btn-select-ai-thread"
        class="agent-thread-btn ${m ? "is-active" : ""}"
        aria-current="${m ? "true" : "false"}"
      >
        <span class="agent-avatar" aria-hidden="true">✦</span>
        <span class="agent-thread-meta">
          <span class="agent-thread-top">
            <strong class="agent-thread-name">AutoSphere AI</strong>
            <span class="agent-status-dot is-online" title="online"></span>
          </span>
          <span class="agent-thread-ctx">GROQ ASSISTANT</span>
          <span class="agent-thread-preview">Ask about bikes, PPI, or parts</span>
        </span>
      </button>`, E = J.map((_) => {
      const L = _.participant_a_id === ge.user.id ? _.participant_b_name : _.participant_a_name, C = !m && _.id === o, B = _.status === "blocked";
      return `
          <button
            type="button"
            class="agent-thread-btn ${C ? "is-active" : ""}"
            data-id="${_.id}"
            aria-current="${C ? "true" : "false"}"
          >
            <span class="agent-avatar ${B ? "is-blocked" : ""}" aria-hidden="true">
              ${c(nl(L))}
            </span>
            <span class="agent-thread-meta">
              <span class="agent-thread-top">
                <strong class="agent-thread-name">${c(L)}</strong>
                <span class="agent-status-dot ${B ? "is-blocked" : "is-online"}" title="${c(_.status)}"></span>
              </span>
              <span class="agent-thread-ctx">${c(_.context_type)}${_.context_id ? ` #${_.context_id}` : ""}</span>
              <span class="agent-thread-preview">${c(_.last_message || "No messages yet")}</span>
            </span>
          </button>`;
    }).join("");
    N.innerHTML = w + (E || '<p class="small-text muted" style="padding:12px;">No seller/buyer threads yet.</p>');
    const M = N.querySelector("#btn-select-ai-thread");
    M && M.addEventListener("click", () => {
      m = !0, x(), h();
    }), N.querySelectorAll(".agent-thread-btn[data-id]").forEach((_) => {
      _.addEventListener("click", () => {
        m = !1, o = Number(_.dataset.id), x(), y(o);
      });
    });
  }, T = async () => {
    const N = document.getElementById("conv-list");
    try {
      f = (await ie("/api/conversations")).conversations || [], x(), !m && o ? await y(o) : h();
    } catch (F) {
      N.innerHTML = `<div class="alert alert-danger" style="margin:10px;">${c(F.message)}</div>`;
    }
  }, v = document.getElementById("conv-filter-input");
  v && v.addEventListener("input", (N) => {
    l = N.target.value || "", x();
  });
  const y = async (N) => {
    const F = document.getElementById("conv-thread");
    F.innerHTML = '<div class="agent-empty-state"><div class="spinner"></div></div>';
    try {
      const q = await ie(`/api/conversations/${N}`), J = q.conversation, w = J.participant_a_id === ge.user.id ? J.participant_b : J.participant_a, E = w ? w.full_name : "Participant", M = J.status === "blocked", _ = `${J.context_type}${J.context_id ? ` #${J.context_id}` : ""}`, L = q.messages.length ? q.messages.map((V) => {
        if (V.is_simulated_call_event)
          return `
                  <div class="agent-turn is-system">
                    <div class="agent-tool-pill">
                      <span class="agent-tool-icon" aria-hidden="true">📞</span>
                      <span class="agent-tool-text">${c(V.body)}</span>
                      <span class="agent-tool-time">${Qt(V.created_at)}</span>
                    </div>
                  </div>`;
        const P = V.sender_id === ge.user.id;
        return `
                <article class="agent-turn ${P ? "is-user" : "is-agent"}">
                  <div class="agent-turn-avatar ${P ? "is-user" : "is-agent"}" aria-hidden="true">
                    ${P ? "YOU" : c(nl(V.sender_name))}
                  </div>
                  <div class="agent-turn-content">
                    <div class="agent-turn-meta">
                      <span class="agent-turn-author">${c(P ? "You" : V.sender_name)}</span>
                      <span class="agent-turn-time">${Qt(V.created_at)}</span>
                    </div>
                    <div class="agent-turn-body">
                      <div class="agent-turn-text">${c(V.body)}</div>
                      ${V.attachment_url ? `<a class="agent-attachment-pill" href="${c(V.attachment_url)}" target="_blank" rel="noopener">📎 ${c(V.attachment_name || "Attachment")}</a>` : ""}
                    </div>
                  </div>
                </article>`;
      }).join("") : `
          <div class="agent-empty-thread">
            <div class="agent-empty-icon">✦</div>
            <h3 class="h3">Start a conversation with ${c(E)}</h3>
            <p class="small-text muted">Context: ${c(_)}. Write your first message below.</p>
          </div>`;
      F.innerHTML = `
        <header class="agent-header">
          <div class="agent-header-identity">
            <span class="agent-avatar agent-avatar-lg ${M ? "is-blocked" : ""}" aria-hidden="true">
              ${c(nl(E))}
            </span>
            <div class="agent-header-info">
              <div class="flex-row" style="gap:8px;">
                <h2 class="h3" style="margin:0;">${c(E)}</h2>
                ${st(J.status)}
              </div>
              <div class="agent-header-sub">
                <span class="agent-context-pill">${c(_)}</span>
                <span class="small-text muted">Private masked channel</span>
              </div>
            </div>
          </div>

          <div class="agent-header-actions">
            <button type="button" id="btn-sim-call" class="btn btn-secondary btn-sm" ${M ? "disabled" : ""}>📞 Masked Call</button>
            <button type="button" id="btn-block-conv" class="btn btn-ghost btn-sm">${M ? "Unblock" : "Block"}</button>
            <button type="button" id="btn-report-conv" class="btn btn-ghost btn-sm">⚑ Report</button>
          </div>
        </header>

        <div class="agent-stream" id="agent-stream">
          <div class="agent-stream-inner">
            ${L}
          </div>
        </div>

        <div class="agent-composer-dock">
          <div class="agent-composer-inner">
            ${M ? '<div class="alert alert-danger small-text">This conversation is blocked. Unblock to resume messaging.</div>' : '<div id="msg-composer-mount"></div>'}
          </div>
        </div>
      `;
      const C = F.querySelector("#agent-stream");
      C && (C.scrollTop = C.scrollHeight);
      const B = F.querySelector("#msg-composer-mount");
      B && ls(
        B,
        Wa.createElement(yu, {
          key: `conv-${N}`,
          placeholder: `Message ${E}...`,
          disabled: M,
          allowAttachment: !0,
          onError: (V) => X((V == null ? void 0 : V.message) || "Failed to send message.", "error"),
          onSend: async (V, P) => {
            let te = null;
            P && (te = (await Wn(P, "chat_attachment", "conversation", N)).file.id), await ie(`/api/conversations/${N}/messages`, {
              method: "POST",
              body: { body: V, attachment_file_id: te }
            }), await y(N);
          }
        })
      ), F.querySelector("#btn-sim-call").addEventListener("click", async () => {
        try {
          const P = (await ie(`/api/conversations/${N}/simulate-call`, { method: "POST" })).simulated_call;
          ct(
            "Simulated Masked Call (Academic Demo)",
            `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED CALL ONLY:</strong> ${c(P.disclaimer)}
            </div>
            <p><strong>Session Reference:</strong> <code>${c(P.session_ref)}</code></p>
            <p><strong>Simulated Masked Bridge:</strong> <code>${c(P.masked_bridge_number)}</code></p>
            <p><strong>Status:</strong> ${c(P.status)}</p>
          `
          ), y(N);
        } catch (V) {
          X(V.message, "error");
        }
      }), F.querySelector("#btn-block-conv").addEventListener("click", async () => {
        try {
          await ie(`/api/conversations/${N}/block?block=${!M}`, { method: "POST" }), X(M ? "Conversation unblocked." : "Conversation blocked.", "info"), T();
        } catch (V) {
          X(V.message, "error");
        }
      }), F.querySelector("#btn-report-conv").addEventListener("click", () => {
        ct(
          "Report Conversation",
          `
          <form id="rep-conv-form" class="form-grid">
            <div class="field full"><label>Reason</label><input name="reason" required placeholder="e.g. Spam or abusive message"/></div>
            <div class="field full"><label>Details</label><textarea name="details" required></textarea></div>
            <div class="field full"><button type="submit" class="btn btn-danger">Submit Report</button></div>
          </form>
        `,
          (V) => {
            V.querySelector("#rep-conv-form").addEventListener("submit", async (P) => {
              P.preventDefault();
              const te = new FormData(P.target);
              try {
                await ie("/api/complaints", {
                  method: "POST",
                  body: {
                    target_type: "conversation",
                    target_id: N,
                    reason: te.get("reason"),
                    details: te.get("details")
                  }
                }), et(), X("Report submitted for admin review.", "success");
              } catch (re) {
                X(re.message, "error");
              }
            });
          }
        );
      });
    } catch (q) {
      F.innerHTML = `<div class="alert alert-danger" style="margin:16px;">${c(q.message)}</div>`;
    }
  };
  await T();
}
const qv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderMessages: Bv
}, Symbol.toStringTag, { value: "Module" }));
function ku() {
  const i = new URLSearchParams(window.location.search).get("next") || "";
  return i.startsWith("/") && !i.startsWith("//") && i !== "/account" ? i : "/account";
}
function _u(i) {
  try {
    const u = JSON.parse(i || "[]");
    return Array.isArray(u) ? u : [];
  } catch {
    return [];
  }
}
async function as(i, u) {
  if (!ge.user) {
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
          ${ge.publicSettings.enable_demo_role_hint ? `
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
    `, i.querySelectorAll(".fill-user-btn").forEach((T) => {
      T.addEventListener("click", () => {
        const v = document.getElementById("login-email"), y = document.getElementById("login-pass");
        v && (v.value = T.dataset.u), y == null || y.focus();
      });
    });
    const h = document.getElementById("login-form");
    h.addEventListener("submit", (T) => {
      T.preventDefault(), Ke(h, async () => {
        const v = new FormData(h);
        try {
          await ie("/api/auth/login", {
            method: "POST",
            body: { email: v.get("email"), password: v.get("password") }
          }), await fr(), u(), X("Signed in successfully!", "success"), window.appNavigate(ku());
        } catch (y) {
          X(y.message, "error");
        }
      });
    });
    const x = document.getElementById("register-form");
    x.addEventListener("submit", (T) => {
      T.preventDefault(), Ke(x, async () => {
        const v = new FormData(x);
        try {
          await ie("/api/auth/register", {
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
          }), await fr(), u(), X("Account created and signed in!", "success"), window.appNavigate(ku());
        } catch (y) {
          X(y.message, "error");
        }
      });
    });
    return;
  }
  const o = ge.user, m = ge.profiles.garage_partner, f = ge.profiles.dealer;
  let l = [], g = [];
  try {
    const [h, x] = await Promise.all([
      ie("/api/orders"),
      ie("/api/auth/notifications")
    ]);
    l = h.orders || [], g = x.notifications || [];
  } catch {
  }
  i.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Member Profile &amp; Trust</span>
        <h1 class="h1" style="margin-top:10px;">${c(o.full_name)}</h1>
        <p class="muted">${c(o.email)} • Roles: ${o.roles.map((h) => ze(h, "info", "•")).join(" ")}</p>
        <div class="flex-row" style="margin-top:10px;">${Cu(o.verified_badges)}</div>
      </div>
      <button type="button" id="btn-logout" class="btn btn-secondary">Sign Out</button>
    </div>

    <div class="grid grid-2 section-block">
      <form id="profile-form" class="card form-grid">
        <h2 class="h2 full">Profile &amp; Partner Capabilities</h2>
        <div class="field"><label>Full Name</label><input name="full_name" value="${c(o.full_name)}" required /></div>
        <div class="field"><label>City</label><input name="city" value="${c(o.city || "")}" /></div>
        <div class="field"><label>State</label><input name="state" value="${c(o.state || "")}" /></div>
        <div class="field"><label>Update Phone (masked)</label><input name="phone" placeholder="Leave blank to keep ${c(o.phone_masked || "unset")}" /></div>
        ${f ? `
          <div class="field"><label>Business Name</label><input name="business_name" value="${c(f.business_name)}" /></div>
          <div class="field"><label>GSTIN Reference</label><input name="gstin_ref" value="${c(f.gstin_ref || "")}" /></div>
        ` : ""}
        ${m ? `
          <div class="field"><label>Workshop Name</label><input name="workshop_name" value="${c(m.workshop_name)}" /></div>
          <div class="field">
            <label>Availability</label>
            <select name="availability_status">
              <option value="available" ${m.availability_status === "available" ? "selected" : ""}>Available</option>
              <option value="busy" ${m.availability_status === "busy" ? "selected" : ""}>Busy</option>
              <option value="unavailable" ${m.availability_status === "unavailable" ? "selected" : ""}>Unavailable</option>
            </select>
          </div>
          <div class="field"><label>Capabilities (comma-separated)</label><input name="capabilities" value="${c(_u(m.capabilities_json).join(", "))}" /></div>
          <div class="field"><label>Service Areas (comma-separated)</label><input name="service_areas" value="${c(_u(m.service_areas_json).join(", "))}" /></div>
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
          ${ge.verifications.map((h) => `<div class="small-text">${c(h.badge_type)} — ${st(h.status)} ${h.review_notes ? `(${c(h.review_notes)})` : ""}</div>`).join("") || '<p class="small-text muted">None submitted yet.</p>'}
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
      <h2 class="h3">Notifications (${ge.unreadNotifications} unread)</h2>
      ${g.length ? `
        <div class="stack">
          ${g.slice(0, 10).map(
    (h) => `
            <div class="flex-between" style="border-top:1px solid var(--border);padding-top:6px;">
              <div>
                <strong>${c(h.title)}</strong>
                <div class="small-text muted">${c(h.body)} • ${Qt(h.created_at)}</div>
              </div>
              ${h.is_read ? '<span class="small-text muted">Read</span>' : `<button type="button" class="btn btn-ghost btn-sm mark-read-btn" data-id="${h.id}">Mark Read</button>`}
            </div>`
  ).join("")}
        </div>` : '<p class="small-text muted">No notifications.</p>'}
    </div>
  `;
  const I = (h) => ["created_simulated", "confirmed_simulated"].includes(h.order_status) && (h.buyer_id === o.id || wt("admin")), k = () => {
    const h = document.getElementById("simulated-orders-body"), x = document.getElementById("hybrid-payment-records-body");
    if (!h || !x) return;
    if (!l.length) {
      h.innerHTML = '<p class="small-text muted">No orders recorded yet.</p>', x.innerHTML = '<p class="small-text muted">No hybrid payment records yet.</p>';
      return;
    }
    h.innerHTML = `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Order</th><th>Type</th><th>Total</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${l.map(
      (v) => `
              <tr>
                <td>#${v.id} • ${c(v.item_summary)}</td>
                <td>${c(v.order_type)}</td>
                <td class="tabular">${be(v.total_amount)}</td>
                <td>${st(v.order_status)}</td>
                <td>${I(v) ? `<button type="button" class="btn btn-danger btn-sm cancel-order-btn" data-order-id="${v.id}">Cancel Order</button>` : '<span class="small-text muted">—</span>'}</td>
              </tr>`
    ).join("")}
          </tbody>
        </table>
      </div>`;
    const T = l.filter((v) => v.payment_record);
    T.length ? x.innerHTML = `
        <div class="table-wrap">
          <table>
            <thead><tr><th>Simulated Ref</th><th>Order</th><th>Payment</th><th>Order Status</th><th>Action</th></tr></thead>
            <tbody>
              ${T.map((v) => {
      const y = v.payment_record, N = v.order_status === "cancelled" ? y.status === "simulated_paid" ? '<div class="small-text muted" style="margin-top:4px;">Manual refund follow-up required (auto-refund unsupported)</div>' : '<div class="small-text muted" style="margin-top:4px;">No charge settled</div>' : "";
      return `
                  <tr>
                    <td class="mono-tag">${c(y.simulated_ref)}<div class="small-text muted">${c(y.method)}</div></td>
                    <td>#${v.id}<div class="tabular small-text">${be(y.amount)}</div></td>
                    <td>${st(y.status)}${N}</td>
                    <td>${st(v.order_status)}</td>
                    <td>${I(v) ? `<button type="button" class="btn btn-danger btn-sm cancel-order-btn" data-order-id="${v.id}">Cancel Order</button>` : '<span class="small-text muted">—</span>'}</td>
                  </tr>`;
    }).join("")}
            </tbody>
          </table>
        </div>` : x.innerHTML = '<p class="small-text muted">No hybrid payment records yet.</p>', document.querySelectorAll(".cancel-order-btn").forEach((v) => {
      v.addEventListener("click", () => {
        const y = Number(v.dataset.orderId), N = l.find((q) => q.id === y);
        if (!N || !I(N)) return;
        const F = N.payment_record ? N.payment_record.status : "none";
        ct(
          `Cancel Order #${N.id}`,
          `
            <div class="stack">
              <div class="alert alert-danger small-text">
                <strong>Warning:</strong> Cancelling this order is permanent and cannot be undone.
                ${F === "simulated_paid" ? " Automatic refund is not supported; the payment will remain marked 'simulated_paid' for manual follow-up." : ""}
              </div>
              <div class="small-text">
                <div><strong>Order:</strong> #${N.id} • ${c(N.item_summary)}</div>
                <div><strong>Total:</strong> ${be(N.total_amount)}</div>
                <div><strong>Order Status:</strong> ${c(N.order_status)}</div>
                <div><strong>Payment Status:</strong> ${c(F)}</div>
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
          (q) => {
            var E;
            (E = q.querySelector("#cancel-modal-dismiss")) == null || E.addEventListener("click", et);
            const J = q.querySelector("#cancel-order-form"), w = q.querySelector("#cancel-order-err");
            J.addEventListener("submit", (M) => {
              M.preventDefault(), w.classList.add("hidden"), Ke(J, async () => {
                const _ = new FormData(J);
                try {
                  const L = await ie(`/api/orders/${N.id}/cancel`, {
                    method: "POST",
                    body: { reason: _.get("reason") || null }
                  });
                  l = (await ie("/api/orders")).orders || [], k(), et(), X(L.refund_notice || `Order #${N.id} cancelled.`, "info");
                } catch (L) {
                  w.textContent = L.message, w.classList.remove("hidden"), X(L.message, "error");
                }
              });
            });
          }
        );
      });
    });
  };
  k(), document.getElementById("btn-logout").addEventListener("click", async () => {
    try {
      await ie("/api/auth/logout", { method: "POST" }), await fr(), u(), X("Signed out.", "info"), window.appNavigate("/");
    } catch (h) {
      X(h.message, "error");
    }
  }), document.getElementById("profile-form").addEventListener("submit", async (h) => {
    h.preventDefault();
    const x = new FormData(h.target), T = {
      full_name: x.get("full_name"),
      city: x.get("city") || null,
      state: x.get("state") || null,
      phone: x.get("phone") || null,
      business_name: x.get("business_name") || null,
      gstin_ref: x.get("gstin_ref") || null,
      workshop_name: x.get("workshop_name") || null,
      availability_status: x.get("availability_status") || null,
      capabilities: x.get("capabilities") ? String(x.get("capabilities")).split(",").map((v) => v.trim()).filter(Boolean) : null,
      service_areas: x.get("service_areas") ? String(x.get("service_areas")).split(",").map((v) => v.trim()).filter(Boolean) : null
    };
    try {
      await ie("/api/auth/profile", { method: "PUT", body: T }), await fr(), u(), X("Profile updated!", "success"), as(i, u);
    } catch (v) {
      X(v.message, "error");
    }
  }), document.getElementById("verif-form").addEventListener("submit", async (h) => {
    h.preventDefault();
    const x = new FormData(h.target), T = document.getElementById("verif-file");
    try {
      let v = null;
      T.files && T.files[0] && (v = (await Wn(T.files[0], "private_doc", "verification")).file.id), await ie("/api/auth/verifications", {
        method: "POST",
        body: { badge_type: x.get("badge_type"), evidence_note: x.get("evidence_note"), evidence_file_id: v }
      }), await fr(), X("Verification submitted for admin review!", "success"), as(i, u);
    } catch (v) {
      X(v.message, "error");
    }
  }), i.querySelectorAll(".mark-read-btn").forEach((h) => {
    h.addEventListener("click", async () => {
      try {
        await ie(`/api/auth/notifications/${h.dataset.id}/read`, { method: "POST" }), await fr(), u(), as(i, u);
      } catch (x) {
        X(x.message, "error");
      }
    });
  });
}
const Fv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderAccount: as
}, Symbol.toStringTag, { value: "Module" }));
async function zv(i) {
  if (!wt("individual_seller", "dealer", "admin")) {
    i.innerHTML = cs("individual_seller, dealer, or admin");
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
    const o = document.getElementById("seller-listings-root");
    try {
      const m = await ie("/api/listings/mine");
      if (!m.items.length) {
        o.innerHTML = '<div class="state-box"><p>No listings submitted yet. Click "+ Submit Vehicle Listing" above.</p></div>';
        return;
      }
      o.innerHTML = `
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID &amp; Vehicle</th><th>Price</th><th>Listing State</th><th>Doc Review</th><th>Actions</th></tr></thead>
            <tbody>
              ${m.items.map(
        (f) => `
                <tr>
                  <td><a href="/listings/${f.id}" data-link><strong>#${f.id} ${c(f.vehicle.year)} ${c(f.vehicle.make)} ${c(f.vehicle.model)}</strong></a></td>
                  <td class="tabular">${be(f.asking_price)}</td>
                  <td>${st(f.listing_state)}</td>
                  <td>${st(f.document_review_state)}</td>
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
            await ie(`/api/listings/${f.dataset.id}/moderate`, {
              method: "PATCH",
              body: { listing_state: f.dataset.state }
            }), X(`Listing updated to ${f.dataset.state}.`, "success"), u();
          } catch (l) {
            X(l.message, "error");
          }
        });
      });
    } catch (m) {
      o.innerHTML = `<div class="alert alert-danger">${c(m.message)}</div>`;
    }
  };
  document.getElementById("btn-new-listing").addEventListener("click", () => {
    ct("Submit Motorcycle Listing (Requires Admin Review)", `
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
        <div class="field"><label>City</label><input name="city" value="${c(ge.user.city || "Pune")}" required/></div>
        <div class="field"><label>State</label><input name="state" value="${c(ge.user.state || "Maharashtra")}" required/></div>
        <div class="field"><label>Masked Reg Prefix</label><input name="reg_prefix_masked" placeholder="e.g. MH-12-XX"/></div>
        <div class="field full"><label>Description</label><textarea name="description" required minlength="10" placeholder="Service history, ownership count, tyre condition..."></textarea></div>
        <div class="field"><label>Public Photo (JPG/PNG/WEBP)</label><input id="lst-photo" type="file" accept="image/jpeg,image/png,image/webp"/></div>
        <div class="field"><label>Private RC/Ownership Doc (Never Public)</label><input id="lst-priv" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Submit Listing</button></div>
      </form>
    `, (o) => {
      o.querySelector("#create-listing-form").addEventListener("submit", async (m) => {
        m.preventDefault(), await Ke(m.target, async () => {
          const f = new FormData(m.target);
          try {
            const l = [], g = [], I = o.querySelector("#lst-photo").files[0], k = o.querySelector("#lst-priv").files[0];
            I && l.push((await Wn(I, "public_listing", "listing")).file.id), k && g.push((await Wn(k, "private_doc", "listing")).file.id);
            const h = await ie("/api/listings", {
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
                gallery_file_ids: l,
                private_doc_file_ids: g
              }
            });
            et(), X(`Listing #${h.listing.id} submitted (${h.listing.listing_state})!`, "success"), u();
          } catch (l) {
            X(l.message, "error");
          }
        });
      });
    });
  }), await u();
}
async function Hv(i) {
  if (!wt("parts_seller", "admin")) {
    i.innerHTML = cs("parts_seller or admin");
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
      <div class="field"><label>Seller Location</label><input name="location" required value="${c(ge.user.city || "Pune")}"/></div>
      <div class="field" style="justify-content:center;"><label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="is_safety_critical" style="width:auto;"/> Safety-Critical Part</label></div>
      <div class="field full"><button type="submit" class="btn btn-primary">Publish Spare Part Listing</button></div>
    </form>
  `, document.getElementById("add-part-listing-form").addEventListener("submit", async (u) => {
    u.preventDefault(), await Ke(u.target, async () => {
      const o = new FormData(u.target);
      try {
        await ie("/api/parts/listings", {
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
        }), X("Part listing published!", "success"), u.target.reset();
      } catch (m) {
        X(m.message, "error");
      }
    });
  });
}
async function Uv(i) {
  if (!wt("inspector", "garage_partner", "admin")) {
    i.innerHTML = cs("inspector, garage_partner, or admin");
    return;
  }
  let u;
  try {
    u = await ie("/api/inspections/bookings?scope=assigned");
  } catch (m) {
    i.innerHTML = `<div class="alert alert-danger">${c(m.message)}</div>`;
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
    (m) => `
            <tr>
              <td>#${m.id}</td>
              <td>${c(m.year)} ${c(m.make)} ${c(m.model)}</td>
              <td>${c(m.location)}</td>
              <td>${st(m.acceptance_state || "assigned")}</td>
              <td>${st(m.status)}</td>
              <td><a href="/inspections?booking=${m.id}" data-link class="btn btn-secondary btn-sm">Open Checklist</a></td>
            </tr>`
  ).join("") || '<tr><td colspan="6" class="muted">No assignments currently queued for your account.</td></tr>'}
        </tbody>
      </table>
    </div>
    ${wt("garage_partner", "admin") ? `
      <form id="pv-service-form" class="card form-grid">
        <h2 class="h2 full">Log Provider-Verified Service Record (For Customer Garage Vehicle)</h2>
        <div class="field"><label>Garage Vehicle ID</label><input name="garage_vehicle_id" type="number" min="1" required/></div>
        <div class="field"><label>Date</label><input name="service_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
        <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="30000"/></div>
        <div class="field"><label>Workshop Name</label><input name="workshop_name" required value="${c(ge.profiles.garage_partner ? ge.profiles.garage_partner.workshop_name : ge.user.full_name)}"/></div>
        <div class="field"><label>Total Cost (₹)</label><input name="total_cost" type="number" min="0" required value="3200"/></div>
        <div class="field full"><label>Verified Work Performed</label><textarea name="work_performed" required></textarea></div>
        <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Record Provider-Verified Service</button></div>
      </form>` : ""}
  `;
  const o = document.getElementById("pv-service-form");
  o && o.addEventListener("submit", async (m) => {
    m.preventDefault(), await Ke(o, async () => {
      const f = new FormData(m.target);
      try {
        await ie(`/api/garage/vehicles/${f.get("garage_vehicle_id")}/services/provider-verified`, {
          method: "POST",
          body: {
            service_date: f.get("service_date"),
            odometer_km: Number(f.get("odometer_km")),
            workshop_name: f.get("workshop_name"),
            work_performed: f.get("work_performed"),
            total_cost: Number(f.get("total_cost"))
          }
        }), X("Provider-verified service record saved!", "success"), m.target.reset();
      } catch (l) {
        X(l.message, "error");
      }
    });
  });
}
async function Wv(i) {
  if (!wt("admin")) {
    i.innerHTML = cs("admin");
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
  const o = async () => {
    try {
      const f = (await ie("/api/admin/overview")).overview;
      document.getElementById("admin-kpis").innerHTML = `
        <div class="kpi-card"><div class="kpi-label">Total Users</div><div class="kpi-value">${f.total_users}</div></div>
        <div class="kpi-card"><div class="kpi-label">Pending Listings</div><div class="kpi-value">${f.listings_by_state.pending_review || 0}</div></div>
        <div class="kpi-card"><div class="kpi-label">Pending Verifications</div><div class="kpi-value">${f.pending_verifications}</div></div>
        <div class="kpi-card"><div class="kpi-label">Simulated Orders</div><div class="kpi-value">${f.simulated_orders_count} (${be(f.simulated_gross_volume)})</div></div>
        <div class="kpi-card"><div class="kpi-label">Open Complaints</div><div class="kpi-value">${f.open_complaints}</div></div>
      `;
    } catch (f) {
      document.getElementById("admin-kpis").innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${c(f.message)}</div>`;
    }
  }, m = async () => {
    const f = document.getElementById("admin-tab-body");
    f.innerHTML = '<div class="spinner"></div>';
    try {
      if (u === "listings") {
        const l = await ie("/api/admin/listings");
        f.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Listing</th><th>Seller</th><th>Price</th><th>State</th><th>Docs</th><th>Actions</th></tr></thead>
              <tbody>
                ${l.items.map(
          (g) => `
                  <tr>
                    <td><a href="/listings/${g.id}" data-link>#${g.id} ${c(g.vehicle.year)} ${c(g.vehicle.make)} ${c(g.vehicle.model)}</a></td>
                    <td>${c(g.seller.display_name)}</td>
                    <td class="tabular">${be(g.asking_price)}</td>
                    <td>${st(g.listing_state)}</td>
                    <td>${st(g.document_review_state)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-lst-btn" data-id="${g.id}" data-state="approved" data-doc="reviewed">Approve + Docs Reviewed</button>
                      <button type="button" class="btn btn-danger btn-sm adm-lst-btn" data-id="${g.id}" data-state="rejected" data-doc="flagged">Reject</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-lst-btn" data-id="${g.id}" data-state="paused">Pause</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, f.querySelectorAll(".adm-lst-btn").forEach((g) => {
          g.addEventListener("click", async () => {
            try {
              await ie(`/api/listings/${g.dataset.id}/moderate`, {
                method: "PATCH",
                body: {
                  listing_state: g.dataset.state,
                  document_review_state: g.dataset.doc || null,
                  review_notes: `Admin set state=${g.dataset.state}`
                }
              }), X(`Listing #${g.dataset.id} -> ${g.dataset.state}`, "success"), await o(), m();
            } catch (I) {
              X(I.message, "error");
            }
          });
        });
      } else if (u === "inspections") {
        const [l, g] = await Promise.all([
          ie("/api/inspections/bookings?scope=all"),
          ie("/api/inspections/workforce")
        ]), I = [
          ...g.inspectors.map((k) => ({ id: k.id, type: "inspector", label: `[Inspector] ${k.full_name} (${k.city || "Any"})` })),
          ...g.garage_partners.map((k) => ({ id: k.id, type: "garage_partner", label: `[Garage] ${k.workshop_name} (${k.city || "Any"})` }))
        ];
        f.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Booking</th><th>Vehicle &amp; Customer</th><th>Status</th><th>Assign Inspector / Partner</th><th>Report Review</th></tr></thead>
              <tbody>
                ${l.bookings.map(
          (k) => `
                  <tr>
                    <td><a href="/inspections?booking=${k.id}" data-link>#${k.id}</a></td>
                    <td>${c(k.year)} ${c(k.make)} ${c(k.model)}<div class="small-text muted">${c(k.customer_name)} • ${c(k.location)}</div></td>
                    <td>${st(k.status)}</td>
                    <td>
                      <div class="flex-row">
                        <select class="wf-select" data-bid="${k.id}" aria-label="Select assignee for booking #${k.id}">
                          ${I.map((h) => {
            const x = Number(k.assignee_user_id) === Number(h.id) && k.assignee_type === h.type;
            return `<option value="${h.id}:${h.type}" ${x ? "selected" : ""}>${c(h.label)}</option>`;
          }).join("")}
                        </select>
                        <button type="button" class="btn btn-secondary btn-sm adm-assign-btn" data-bid="${k.id}">Assign</button>
                      </div>
                    </td>
                    <td class="flex-row">
                      ${k.status === "submitted" ? `
                        <button type="button" class="btn btn-success btn-sm adm-rev-btn" data-bid="${k.id}" data-status="approved">Approve Report</button>
                        <button type="button" class="btn btn-danger btn-sm adm-rev-btn" data-bid="${k.id}" data-status="revision_required">Request Revision</button>
                      ` : `<a href="/inspections?booking=${k.id}" data-link class="btn btn-ghost btn-sm">View</a>`}
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, f.querySelectorAll(".adm-assign-btn").forEach((k) => {
          k.addEventListener("click", async () => {
            await Ke(k, async () => {
              const h = f.querySelector(`.wf-select[data-bid="${k.dataset.bid}"]`);
              if (!h || !h.value) {
                X("No inspector or garage partner available to assign.", "error");
                return;
              }
              const [x, T] = h.value.split(":");
              try {
                await ie(`/api/inspections/bookings/${k.dataset.bid}/assign`, {
                  method: "POST",
                  body: { assignee_user_id: Number(x), assignee_type: T }
                }), X(`Booking #${k.dataset.bid} assigned!`, "success"), m();
              } catch (v) {
                X(v.message, "error");
              }
            });
          });
        }), f.querySelectorAll(".adm-rev-btn").forEach((k) => {
          k.addEventListener("click", async () => {
            try {
              await ie(`/api/inspections/bookings/${k.dataset.bid}/review`, {
                method: "POST",
                body: { review_status: k.dataset.status, review_notes: `Admin review decision: ${k.dataset.status}` }
              }), X(`Report #${k.dataset.bid} marked ${k.dataset.status}!`, "success"), m();
            } catch (h) {
              X(h.message, "error");
            }
          });
        });
      } else if (u === "verifications") {
        const l = await ie("/api/admin/verifications");
        f.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Badge Type</th><th>Evidence</th><th>Status</th><th>Decision</th></tr></thead>
              <tbody>
                ${l.verifications.map(
          (g) => `
                  <tr>
                    <td><strong>${c(g.user_name)}</strong><div class="small-text muted">${c(g.user_email)}</div></td>
                    <td>${ze(g.badge_type.replaceAll("_", " "), "info", "•")}</td>
                    <td class="small-text">${c(g.evidence_note || "")} ${g.evidence_url ? `<a href="${c(g.evidence_url)}" target="_blank">[File]</a>` : ""}</td>
                    <td>${st(g.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-ver-btn" data-id="${g.id}" data-status="approved">Approve</button>
                      <button type="button" class="btn btn-danger btn-sm adm-ver-btn" data-id="${g.id}" data-status="rejected">Reject</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, f.querySelectorAll(".adm-ver-btn").forEach((g) => {
          g.addEventListener("click", async () => {
            try {
              await ie(`/api/admin/verifications/${g.dataset.id}`, {
                method: "PATCH",
                body: { status: g.dataset.status, review_notes: `Reviewed by admin (${g.dataset.status})` }
              }), X("Verification decision saved!", "success"), await o(), m();
            } catch (I) {
              X(I.message, "error");
            }
          });
        });
      } else if (u === "users") {
        const l = await ie("/api/admin/users");
        f.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Roles</th><th>Verified Badges</th><th>Manage Roles</th></tr></thead>
              <tbody>
                ${l.users.map(
          (g) => `
                  <tr>
                    <td><strong>${c(g.full_name)}</strong><div class="small-text muted">${c(g.email)}</div></td>
                    <td>${g.roles.map((I) => ze(I, "info", "•")).join(" ")}</td>
                    <td>${g.verified_badges.map((I) => ze(I, "success", "✓")).join(" ") || "—"}</td>
                    <td>
                      <button type="button" class="btn btn-secondary btn-sm adm-role-btn" data-uid="${g.id}" data-roles="${c(g.roles.join(","))}" data-active="${g.is_active}">Edit Roles</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, f.querySelectorAll(".adm-role-btn").forEach((g) => {
          g.addEventListener("click", () => {
            const I = g.dataset.roles.split(","), k = ["customer", "individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin"];
            ct(`Manage Roles for User #${g.dataset.uid}`, `
              <form id="adm-role-form" class="stack">
                ${k.map(
              (h) => `<label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="roles" value="${h}" ${I.includes(h) ? "checked" : ""} style="width:auto;"/> ${h}</label>`
            ).join("")}
                <label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="is_active" ${g.dataset.active === "true" ? "checked" : ""} style="width:auto;"/> Account Active</label>
                <button type="submit" class="btn btn-primary btn-sm">Save Roles</button>
              </form>
            `, (h) => {
              h.querySelector("#adm-role-form").addEventListener("submit", async (x) => {
                x.preventDefault(), await Ke(x.target, async () => {
                  const T = Array.from(h.querySelectorAll('input[name="roles"]:checked')).map((y) => y.value), v = h.querySelector('input[name="is_active"]').checked;
                  try {
                    await ie(`/api/admin/users/${g.dataset.uid}/roles`, {
                      method: "PATCH",
                      body: { roles: T, is_active: v }
                    }), et(), X("User roles updated!", "success"), m();
                  } catch (y) {
                    X(y.message, "error");
                  }
                });
              });
            });
          });
        });
      } else if (u === "complaints") {
        const l = await ie("/api/admin/complaints");
        f.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>ID &amp; Target</th><th>Reporter</th><th>Reason &amp; Details</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${l.complaints.map(
          (g) => `
                  <tr>
                    <td>#${g.id} (${c(g.target_type)} #${g.target_id})</td>
                    <td>${c(g.reporter_name)}</td>
                    <td><strong>${c(g.reason)}</strong><div class="small-text muted">${c(g.details)}</div></td>
                    <td>${st(g.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-comp-btn" data-id="${g.id}" data-status="resolved">Resolve</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-comp-btn" data-id="${g.id}" data-status="dismissed">Dismiss</button>
                    </td>
                  </tr>`
        ).join("") || '<tr><td colspan="5" class="muted">No complaints filed.</td></tr>'}
              </tbody>
            </table>
          </div>`, f.querySelectorAll(".adm-comp-btn").forEach((g) => {
          g.addEventListener("click", async () => {
            try {
              await ie(`/api/admin/complaints/${g.dataset.id}`, {
                method: "PATCH",
                body: { status: g.dataset.status, resolution_notes: `Admin marked ${g.dataset.status}` }
              }), X("Complaint updated!", "success"), await o(), m();
            } catch (I) {
              X(I.message, "error");
            }
          });
        });
      } else if (u === "settings") {
        const [l, g] = await Promise.all([ie("/api/admin/settings"), ie("/api/orders?scope=all")]), I = Object.fromEntries(l.settings.map((k) => [k.key, k.value]));
        f.innerHTML = `
          <form id="adm-settings-form" class="card form-grid section-block">
            <h2 class="h3 full">Configurable Prototype Pricing &amp; Commission Rates</h2>
            <div class="field"><label>Platform Title</label><input name="platform_title" value="${c(I.platform_title || "")}" /></div>
            <div class="field"><label>Bike PPI Fee (₹)</label><input name="inspection_fee_bike" type="number" value="${c(I.inspection_fee_bike || 699)}" /></div>
            <div class="field"><label>Parts Commission Rate (0-0.5)</label><input name="parts_commission_rate" type="number" step="0.01" value="${c(I.parts_commission_rate || 0.05)}" /></div>
            <div class="field"><label>Inspection Commission Rate (0-0.5)</label><input name="inspection_commission_rate" type="number" step="0.01" value="${c(I.inspection_commission_rate || 0.15)}" /></div>
            <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Save Configuration</button></div>
          </form>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Simulated Order</th><th>Gross</th><th>Commission</th><th>Settlement</th><th>Action</th></tr></thead>
              <tbody>
                ${g.orders.map(
          (k) => `
                  <tr>
                    <td>#${k.id} • ${c(k.item_summary)}</td>
                    <td class="tabular">${be(k.total_amount)}</td>
                    <td class="tabular">${be(k.commission_amount)} (${Math.round(k.commission_rate * 100)}%)</td>
                    <td>${k.commission_record ? st(k.commission_record.settlement_status) : "—"}</td>
                    <td>${k.commission_record && k.commission_record.settlement_status === "simulated_pending" ? `<button type="button" class="btn btn-secondary btn-sm adm-settle-btn" data-cid="${k.commission_record.id}">Mark Simulated Settled</button>` : "—"}</td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, f.querySelector("#adm-settings-form").addEventListener("submit", async (k) => {
          k.preventDefault(), await Ke(k.target, async () => {
            const h = new FormData(k.target);
            try {
              await ie("/api/admin/settings", {
                method: "PUT",
                body: {
                  platform_title: h.get("platform_title"),
                  inspection_fee_bike: Number(h.get("inspection_fee_bike")),
                  parts_commission_rate: Number(h.get("parts_commission_rate")),
                  inspection_commission_rate: Number(h.get("inspection_commission_rate"))
                }
              }), await fr(), X("Platform settings updated!", "success");
            } catch (x) {
              X(x.message, "error");
            }
          });
        }), f.querySelectorAll(".adm-settle-btn").forEach((k) => {
          k.addEventListener("click", async () => {
            try {
              await ie(`/api/admin/commissions/${k.dataset.cid}/settle`, { method: "POST" }), X("Simulated settlement recorded!", "success"), m();
            } catch (h) {
              X(h.message, "error");
            }
          });
        });
      } else if (u === "audit") {
        const l = await ie("/api/admin/audit-logs");
        f.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Target</th><th>Metadata</th></tr></thead>
              <tbody>
                ${l.audit_logs.map(
          (g) => `
                  <tr>
                    <td class="small-text">${Qt(g.created_at)}</td>
                    <td>${c(g.actor_name || "System")} (${c(g.actor_role || "")})</td>
                    <td><code>${c(g.action)}</code></td>
                    <td>${c(g.target_type)} ${g.target_id ? `#${g.target_id}` : ""}</td>
                    <td class="small-text muted">${c(JSON.stringify(g.metadata))}</td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`;
      }
    } catch (l) {
      f.innerHTML = `<div class="alert alert-danger">${c(l.message)}</div>`;
    }
  };
  i.querySelectorAll(".tab-btn").forEach((f) => {
    f.addEventListener("click", () => {
      i.querySelectorAll(".tab-btn").forEach((l) => l.classList.remove("active")), f.classList.add("active"), u = f.dataset.tab, m();
    });
  }), await o(), await m();
}
const ns = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  renderAdminDashboard: Wv,
  renderInspectorDashboard: Uv,
  renderPartsSellerDashboard: Hv,
  renderSellerDashboard: zv
}, Symbol.toStringTag, { value: "Module" }));
