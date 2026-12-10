function ep(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var Fl = { exports: {} }, re = {};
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
function tp() {
  if (jd) return re;
  jd = 1;
  var c = Symbol.for("react.element"), y = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), S = Symbol.for("react.strict_mode"), u = Symbol.for("react.profiler"), f = Symbol.for("react.provider"), p = Symbol.for("react.context"), h = Symbol.for("react.forward_ref"), k = Symbol.for("react.suspense"), x = Symbol.for("react.memo"), m = Symbol.for("react.lazy"), C = Symbol.iterator;
  function v(_) {
    return _ === null || typeof _ != "object" ? null : (_ = C && _[C] || _["@@iterator"], typeof _ == "function" ? _ : null);
  }
  var L = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, V = Object.assign, B = {};
  function G(_, M, ne) {
    this.props = _, this.context = M, this.refs = B, this.updater = ne || L;
  }
  G.prototype.isReactComponent = {}, G.prototype.setState = function(_, M) {
    if (typeof _ != "object" && typeof _ != "function" && _ != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, _, M, "setState");
  }, G.prototype.forceUpdate = function(_) {
    this.updater.enqueueForceUpdate(this, _, "forceUpdate");
  };
  function Ce() {
  }
  Ce.prototype = G.prototype;
  function Z(_, M, ne) {
    this.props = _, this.context = M, this.refs = B, this.updater = ne || L;
  }
  var F = Z.prototype = new Ce();
  F.constructor = Z, V(F, G.prototype), F.isPureReactComponent = !0;
  var ie = Array.isArray, X = Object.prototype.hasOwnProperty, be = { current: null }, We = { key: !0, ref: !0, __self: !0, __source: !0 };
  function st(_, M, ne) {
    var ae, se = {}, oe = null, pe = null;
    if (M != null) for (ae in M.ref !== void 0 && (pe = M.ref), M.key !== void 0 && (oe = "" + M.key), M) X.call(M, ae) && !We.hasOwnProperty(ae) && (se[ae] = M[ae]);
    var ue = arguments.length - 2;
    if (ue === 1) se.children = ne;
    else if (1 < ue) {
      for (var he = Array(ue), tt = 0; tt < ue; tt++) he[tt] = arguments[tt + 2];
      se.children = he;
    }
    if (_ && _.defaultProps) for (ae in ue = _.defaultProps, ue) se[ae] === void 0 && (se[ae] = ue[ae]);
    return { $$typeof: c, type: _, key: oe, ref: pe, props: se, _owner: be.current };
  }
  function zt(_, M) {
    return { $$typeof: c, type: _.type, key: M, ref: _.ref, props: _.props, _owner: _._owner };
  }
  function Tt(_) {
    return typeof _ == "object" && _ !== null && _.$$typeof === c;
  }
  function on(_) {
    var M = { "=": "=0", ":": "=2" };
    return "$" + _.replace(/[=:]/g, function(ne) {
      return M[ne];
    });
  }
  var St = /\/+/g;
  function et(_, M) {
    return typeof _ == "object" && _ !== null && _.key != null ? on("" + _.key) : M.toString(36);
  }
  function vt(_, M, ne, ae, se) {
    var oe = typeof _;
    (oe === "undefined" || oe === "boolean") && (_ = null);
    var pe = !1;
    if (_ === null) pe = !0;
    else switch (oe) {
      case "string":
      case "number":
        pe = !0;
        break;
      case "object":
        switch (_.$$typeof) {
          case c:
          case y:
            pe = !0;
        }
    }
    if (pe) return pe = _, se = se(pe), _ = ae === "" ? "." + et(pe, 0) : ae, ie(se) ? (ne = "", _ != null && (ne = _.replace(St, "$&/") + "/"), vt(se, M, ne, "", function(tt) {
      return tt;
    })) : se != null && (Tt(se) && (se = zt(se, ne + (!se.key || pe && pe.key === se.key ? "" : ("" + se.key).replace(St, "$&/") + "/") + _)), M.push(se)), 1;
    if (pe = 0, ae = ae === "" ? "." : ae + ":", ie(_)) for (var ue = 0; ue < _.length; ue++) {
      oe = _[ue];
      var he = ae + et(oe, ue);
      pe += vt(oe, M, ne, he, se);
    }
    else if (he = v(_), typeof he == "function") for (_ = he.call(_), ue = 0; !(oe = _.next()).done; ) oe = oe.value, he = ae + et(oe, ue++), pe += vt(oe, M, ne, he, se);
    else if (oe === "object") throw M = String(_), Error("Objects are not valid as a React child (found: " + (M === "[object Object]" ? "object with keys {" + Object.keys(_).join(", ") + "}" : M) + "). If you meant to render a collection of children, use an array instead.");
    return pe;
  }
  function Et(_, M, ne) {
    if (_ == null) return _;
    var ae = [], se = 0;
    return vt(_, ae, "", "", function(oe) {
      return M.call(ne, oe, se++);
    }), ae;
  }
  function Qe(_) {
    if (_._status === -1) {
      var M = _._result;
      M = M(), M.then(function(ne) {
        (_._status === 0 || _._status === -1) && (_._status = 1, _._result = ne);
      }, function(ne) {
        (_._status === 0 || _._status === -1) && (_._status = 2, _._result = ne);
      }), _._status === -1 && (_._status = 0, _._result = M);
    }
    if (_._status === 1) return _._result.default;
    throw _._result;
  }
  var we = { current: null }, O = { transition: null }, J = { ReactCurrentDispatcher: we, ReactCurrentBatchConfig: O, ReactCurrentOwner: be };
  function j() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return re.Children = { map: Et, forEach: function(_, M, ne) {
    Et(_, function() {
      M.apply(this, arguments);
    }, ne);
  }, count: function(_) {
    var M = 0;
    return Et(_, function() {
      M++;
    }), M;
  }, toArray: function(_) {
    return Et(_, function(M) {
      return M;
    }) || [];
  }, only: function(_) {
    if (!Tt(_)) throw Error("React.Children.only expected to receive a single React element child.");
    return _;
  } }, re.Component = G, re.Fragment = s, re.Profiler = u, re.PureComponent = Z, re.StrictMode = S, re.Suspense = k, re.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = J, re.act = j, re.cloneElement = function(_, M, ne) {
    if (_ == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + _ + ".");
    var ae = V({}, _.props), se = _.key, oe = _.ref, pe = _._owner;
    if (M != null) {
      if (M.ref !== void 0 && (oe = M.ref, pe = be.current), M.key !== void 0 && (se = "" + M.key), _.type && _.type.defaultProps) var ue = _.type.defaultProps;
      for (he in M) X.call(M, he) && !We.hasOwnProperty(he) && (ae[he] = M[he] === void 0 && ue !== void 0 ? ue[he] : M[he]);
    }
    var he = arguments.length - 2;
    if (he === 1) ae.children = ne;
    else if (1 < he) {
      ue = Array(he);
      for (var tt = 0; tt < he; tt++) ue[tt] = arguments[tt + 2];
      ae.children = ue;
    }
    return { $$typeof: c, type: _.type, key: se, ref: oe, props: ae, _owner: pe };
  }, re.createContext = function(_) {
    return _ = { $$typeof: p, _currentValue: _, _currentValue2: _, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, _.Provider = { $$typeof: f, _context: _ }, _.Consumer = _;
  }, re.createElement = st, re.createFactory = function(_) {
    var M = st.bind(null, _);
    return M.type = _, M;
  }, re.createRef = function() {
    return { current: null };
  }, re.forwardRef = function(_) {
    return { $$typeof: h, render: _ };
  }, re.isValidElement = Tt, re.lazy = function(_) {
    return { $$typeof: m, _payload: { _status: -1, _result: _ }, _init: Qe };
  }, re.memo = function(_, M) {
    return { $$typeof: x, type: _, compare: M === void 0 ? null : M };
  }, re.startTransition = function(_) {
    var M = O.transition;
    O.transition = {};
    try {
      _();
    } finally {
      O.transition = M;
    }
  }, re.unstable_act = j, re.useCallback = function(_, M) {
    return we.current.useCallback(_, M);
  }, re.useContext = function(_) {
    return we.current.useContext(_);
  }, re.useDebugValue = function() {
  }, re.useDeferredValue = function(_) {
    return we.current.useDeferredValue(_);
  }, re.useEffect = function(_, M) {
    return we.current.useEffect(_, M);
  }, re.useId = function() {
    return we.current.useId();
  }, re.useImperativeHandle = function(_, M, ne) {
    return we.current.useImperativeHandle(_, M, ne);
  }, re.useInsertionEffect = function(_, M) {
    return we.current.useInsertionEffect(_, M);
  }, re.useLayoutEffect = function(_, M) {
    return we.current.useLayoutEffect(_, M);
  }, re.useMemo = function(_, M) {
    return we.current.useMemo(_, M);
  }, re.useReducer = function(_, M, ne) {
    return we.current.useReducer(_, M, ne);
  }, re.useRef = function(_) {
    return we.current.useRef(_);
  }, re.useState = function(_) {
    return we.current.useState(_);
  }, re.useSyncExternalStore = function(_, M, ne) {
    return we.current.useSyncExternalStore(_, M, ne);
  }, re.useTransition = function() {
    return we.current.useTransition();
  }, re.version = "18.3.1", re;
}
var Hd;
function Jd() {
  return Hd || (Hd = 1, Fl.exports = tp()), Fl.exports;
}
var Ee = Jd();
const w = /* @__PURE__ */ ep(Ee);
var Va = {}, jl = { exports: {} }, Je = {}, Hl = { exports: {} }, Ul = {};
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
function np() {
  return Ud || (Ud = 1, (function(c) {
    function y(O, J) {
      var j = O.length;
      O.push(J);
      e: for (; 0 < j; ) {
        var _ = j - 1 >>> 1, M = O[_];
        if (0 < u(M, J)) O[_] = J, O[j] = M, j = _;
        else break e;
      }
    }
    function s(O) {
      return O.length === 0 ? null : O[0];
    }
    function S(O) {
      if (O.length === 0) return null;
      var J = O[0], j = O.pop();
      if (j !== J) {
        O[0] = j;
        e: for (var _ = 0, M = O.length, ne = M >>> 1; _ < ne; ) {
          var ae = 2 * (_ + 1) - 1, se = O[ae], oe = ae + 1, pe = O[oe];
          if (0 > u(se, j)) oe < M && 0 > u(pe, se) ? (O[_] = pe, O[oe] = j, _ = oe) : (O[_] = se, O[ae] = j, _ = ae);
          else if (oe < M && 0 > u(pe, j)) O[_] = pe, O[oe] = j, _ = oe;
          else break e;
        }
      }
      return J;
    }
    function u(O, J) {
      var j = O.sortIndex - J.sortIndex;
      return j !== 0 ? j : O.id - J.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      c.unstable_now = function() {
        return f.now();
      };
    } else {
      var p = Date, h = p.now();
      c.unstable_now = function() {
        return p.now() - h;
      };
    }
    var k = [], x = [], m = 1, C = null, v = 3, L = !1, V = !1, B = !1, G = typeof setTimeout == "function" ? setTimeout : null, Ce = typeof clearTimeout == "function" ? clearTimeout : null, Z = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function F(O) {
      for (var J = s(x); J !== null; ) {
        if (J.callback === null) S(x);
        else if (J.startTime <= O) S(x), J.sortIndex = J.expirationTime, y(k, J);
        else break;
        J = s(x);
      }
    }
    function ie(O) {
      if (B = !1, F(O), !V) if (s(k) !== null) V = !0, Qe(X);
      else {
        var J = s(x);
        J !== null && we(ie, J.startTime - O);
      }
    }
    function X(O, J) {
      V = !1, B && (B = !1, Ce(st), st = -1), L = !0;
      var j = v;
      try {
        for (F(J), C = s(k); C !== null && (!(C.expirationTime > J) || O && !on()); ) {
          var _ = C.callback;
          if (typeof _ == "function") {
            C.callback = null, v = C.priorityLevel;
            var M = _(C.expirationTime <= J);
            J = c.unstable_now(), typeof M == "function" ? C.callback = M : C === s(k) && S(k), F(J);
          } else S(k);
          C = s(k);
        }
        if (C !== null) var ne = !0;
        else {
          var ae = s(x);
          ae !== null && we(ie, ae.startTime - J), ne = !1;
        }
        return ne;
      } finally {
        C = null, v = j, L = !1;
      }
    }
    var be = !1, We = null, st = -1, zt = 5, Tt = -1;
    function on() {
      return !(c.unstable_now() - Tt < zt);
    }
    function St() {
      if (We !== null) {
        var O = c.unstable_now();
        Tt = O;
        var J = !0;
        try {
          J = We(!0, O);
        } finally {
          J ? et() : (be = !1, We = null);
        }
      } else be = !1;
    }
    var et;
    if (typeof Z == "function") et = function() {
      Z(St);
    };
    else if (typeof MessageChannel < "u") {
      var vt = new MessageChannel(), Et = vt.port2;
      vt.port1.onmessage = St, et = function() {
        Et.postMessage(null);
      };
    } else et = function() {
      G(St, 0);
    };
    function Qe(O) {
      We = O, be || (be = !0, et());
    }
    function we(O, J) {
      st = G(function() {
        O(c.unstable_now());
      }, J);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, c.unstable_continueExecution = function() {
      V || L || (V = !0, Qe(X));
    }, c.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : zt = 0 < O ? Math.floor(1e3 / O) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return v;
    }, c.unstable_getFirstCallbackNode = function() {
      return s(k);
    }, c.unstable_next = function(O) {
      switch (v) {
        case 1:
        case 2:
        case 3:
          var J = 3;
          break;
        default:
          J = v;
      }
      var j = v;
      v = J;
      try {
        return O();
      } finally {
        v = j;
      }
    }, c.unstable_pauseExecution = function() {
    }, c.unstable_requestPaint = function() {
    }, c.unstable_runWithPriority = function(O, J) {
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
      var j = v;
      v = O;
      try {
        return J();
      } finally {
        v = j;
      }
    }, c.unstable_scheduleCallback = function(O, J, j) {
      var _ = c.unstable_now();
      switch (typeof j == "object" && j !== null ? (j = j.delay, j = typeof j == "number" && 0 < j ? _ + j : _) : j = _, O) {
        case 1:
          var M = -1;
          break;
        case 2:
          M = 250;
          break;
        case 5:
          M = 1073741823;
          break;
        case 4:
          M = 1e4;
          break;
        default:
          M = 5e3;
      }
      return M = j + M, O = { id: m++, callback: J, priorityLevel: O, startTime: j, expirationTime: M, sortIndex: -1 }, j > _ ? (O.sortIndex = j, y(x, O), s(k) === null && O === s(x) && (B ? (Ce(st), st = -1) : B = !0, we(ie, j - _))) : (O.sortIndex = M, y(k, O), V || L || (V = !0, Qe(X))), O;
    }, c.unstable_shouldYield = on, c.unstable_wrapCallback = function(O) {
      var J = v;
      return function() {
        var j = v;
        v = J;
        try {
          return O.apply(this, arguments);
        } finally {
          v = j;
        }
      };
    };
  })(Ul)), Ul;
}
var Vd;
function rp() {
  return Vd || (Vd = 1, Hl.exports = np()), Hl.exports;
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
function ap() {
  if (Wd) return Je;
  Wd = 1;
  var c = Jd(), y = rp();
  function s(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var S = /* @__PURE__ */ new Set(), u = {};
  function f(e, t) {
    p(e, t), p(e + "Capture", t);
  }
  function p(e, t) {
    for (u[e] = t, e = 0; e < t.length; e++) S.add(t[e]);
  }
  var h = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, x = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, m = {}, C = {};
  function v(e) {
    return k.call(C, e) ? !0 : k.call(m, e) ? !1 : x.test(e) ? C[e] = !0 : (m[e] = !0, !1);
  }
  function L(e, t, n, r) {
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
    if (t === null || typeof t > "u" || L(e, t, n, r)) return !0;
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
  function B(e, t, n, r, a, i, l) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = a, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = l;
  }
  var G = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    G[e] = new B(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    G[t] = new B(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    G[e] = new B(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    G[e] = new B(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    G[e] = new B(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    G[e] = new B(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    G[e] = new B(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    G[e] = new B(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    G[e] = new B(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var Ce = /[\-:]([a-z])/g;
  function Z(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      Ce,
      Z
    );
    G[t] = new B(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(Ce, Z);
    G[t] = new B(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(Ce, Z);
    G[t] = new B(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    G[e] = new B(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), G.xlinkHref = new B("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    G[e] = new B(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function F(e, t, n, r) {
    var a = G.hasOwnProperty(t) ? G[t] : null;
    (a !== null ? a.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (V(t, n, a, r) && (n = null), r || a === null ? v(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : a.mustUseProperty ? e[a.propertyName] = n === null ? a.type === 3 ? !1 : "" : n : (t = a.attributeName, r = a.attributeNamespace, n === null ? e.removeAttribute(t) : (a = a.type, n = a === 3 || a === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var ie = c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, X = Symbol.for("react.element"), be = Symbol.for("react.portal"), We = Symbol.for("react.fragment"), st = Symbol.for("react.strict_mode"), zt = Symbol.for("react.profiler"), Tt = Symbol.for("react.provider"), on = Symbol.for("react.context"), St = Symbol.for("react.forward_ref"), et = Symbol.for("react.suspense"), vt = Symbol.for("react.suspense_list"), Et = Symbol.for("react.memo"), Qe = Symbol.for("react.lazy"), we = Symbol.for("react.offscreen"), O = Symbol.iterator;
  function J(e) {
    return e === null || typeof e != "object" ? null : (e = O && e[O] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var j = Object.assign, _;
  function M(e) {
    if (_ === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      _ = t && t[1] || "";
    }
    return `
` + _ + e;
  }
  var ne = !1;
  function ae(e, t) {
    if (!e || ne) return "";
    ne = !0;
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
        for (var a = P.stack.split(`
`), i = r.stack.split(`
`), l = a.length - 1, d = i.length - 1; 1 <= l && 0 <= d && a[l] !== i[d]; ) d--;
        for (; 1 <= l && 0 <= d; l--, d--) if (a[l] !== i[d]) {
          if (l !== 1 || d !== 1)
            do
              if (l--, d--, 0 > d || a[l] !== i[d]) {
                var g = `
` + a[l].replace(" at new ", " at ");
                return e.displayName && g.includes("<anonymous>") && (g = g.replace("<anonymous>", e.displayName)), g;
              }
            while (1 <= l && 0 <= d);
          break;
        }
      }
    } finally {
      ne = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? M(e) : "";
  }
  function se(e) {
    switch (e.tag) {
      case 5:
        return M(e.type);
      case 16:
        return M("Lazy");
      case 13:
        return M("Suspense");
      case 19:
        return M("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = ae(e.type, !1), e;
      case 11:
        return e = ae(e.type.render, !1), e;
      case 1:
        return e = ae(e.type, !0), e;
      default:
        return "";
    }
  }
  function oe(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case We:
        return "Fragment";
      case be:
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
      case on:
        return (e.displayName || "Context") + ".Consumer";
      case Tt:
        return (e._context.displayName || "Context") + ".Provider";
      case St:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Et:
        return t = e.displayName || null, t !== null ? t : oe(e.type) || "Memo";
      case Qe:
        t = e._payload, e = e._init;
        try {
          return oe(e(t));
        } catch {
        }
    }
    return null;
  }
  function pe(e) {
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
        return oe(t);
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
  function ue(e) {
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
      var a = n.get, i = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return a.call(this);
      }, set: function(l) {
        r = "" + l, i.call(this, l);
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
  function Ga(e, t) {
    var n = t.checked;
    return j({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Gl(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = ue(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Yl(e, t) {
    t = t.checked, t != null && F(e, "checked", t, !1);
  }
  function Ya(e, t) {
    Yl(e, t);
    var n = ue(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Ka(e, t.type, n) : t.hasOwnProperty("defaultValue") && Ka(e, t.type, ue(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Kl(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Ka(e, t, n) {
    (t !== "number" || Dr(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Kn = Array.isArray;
  function Sn(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var a = 0; a < n.length; a++) t["$" + n[a]] = !0;
      for (n = 0; n < e.length; n++) a = t.hasOwnProperty("$" + e[n].value), e[n].selected !== a && (e[n].selected = a), a && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ue(n), t = null, a = 0; a < e.length; a++) {
        if (e[a].value === n) {
          e[a].selected = !0, r && (e[a].defaultSelected = !0);
          return;
        }
        t !== null || e[a].disabled || (t = e[a]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Xa(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(s(91));
    return j({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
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
    e._wrapperState = { initialValue: ue(n) };
  }
  function Zl(e, t) {
    var n = ue(t.value), r = ue(t.defaultValue);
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
  function Za(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? es(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Or, ts = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, a) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, a);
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
  }, au = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Zn).forEach(function(e) {
    au.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Zn[t] = Zn[e];
    });
  });
  function ns(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Zn.hasOwnProperty(e) && Zn[e] ? ("" + t).trim() : t + "px";
  }
  function rs(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, a = ns(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, a) : e[n] = a;
    }
  }
  var iu = j({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Ja(e, t) {
    if (t) {
      if (iu[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(s(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(s(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(s(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(s(62));
    }
  }
  function ei(e, t) {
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
  var ti = null;
  function ni(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ri = null, En = null, $n = null;
  function as(e) {
    if (e = kr(e)) {
      if (typeof ri != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = la(t), ri(e.stateNode, e.type, t));
    }
  }
  function is(e) {
    En ? $n ? $n.push(e) : $n = [e] : En = e;
  }
  function ls() {
    if (En) {
      var e = En, t = $n;
      if ($n = En = null, as(e), t) for (e = 0; e < t.length; e++) as(t[e]);
    }
  }
  function ss(e, t) {
    return e(t);
  }
  function os() {
  }
  var ai = !1;
  function ds(e, t, n) {
    if (ai) return e(t, n);
    ai = !0;
    try {
      return ss(e, t, n);
    } finally {
      ai = !1, (En !== null || $n !== null) && (os(), ls());
    }
  }
  function Jn(e, t) {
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
    if (n && typeof n != "function") throw Error(s(231, t, typeof n));
    return n;
  }
  var ii = !1;
  if (h) try {
    var er = {};
    Object.defineProperty(er, "passive", { get: function() {
      ii = !0;
    } }), window.addEventListener("test", er, er), window.removeEventListener("test", er, er);
  } catch {
    ii = !1;
  }
  function lu(e, t, n, r, a, i, l, d, g) {
    var P = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, P);
    } catch (R) {
      this.onError(R);
    }
  }
  var tr = !1, qr = null, Br = !1, li = null, su = { onError: function(e) {
    tr = !0, qr = e;
  } };
  function ou(e, t, n, r, a, i, l, d, g) {
    tr = !1, qr = null, lu.apply(su, arguments);
  }
  function du(e, t, n, r, a, i, l, d, g) {
    if (ou.apply(this, arguments), tr) {
      if (tr) {
        var P = qr;
        tr = !1, qr = null;
      } else throw Error(s(198));
      Br || (Br = !0, li = P);
    }
  }
  function dn(e) {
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
    if (dn(e) !== e) throw Error(s(188));
  }
  function uu(e) {
    var t = e.alternate;
    if (!t) {
      if (t = dn(e), t === null) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var a = n.return;
      if (a === null) break;
      var i = a.alternate;
      if (i === null) {
        if (r = a.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (a.child === i.child) {
        for (i = a.child; i; ) {
          if (i === n) return cs(a), e;
          if (i === r) return cs(a), t;
          i = i.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== r.return) n = a, r = i;
      else {
        for (var l = !1, d = a.child; d; ) {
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
        if (!l) {
          for (d = i.child; d; ) {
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
          if (!l) throw Error(s(189));
        }
      }
      if (n.alternate !== r) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
    return n.stateNode.current === n ? e : t;
  }
  function ps(e) {
    return e = uu(e), e !== null ? ms(e) : null;
  }
  function ms(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = ms(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var fs = y.unstable_scheduleCallback, vs = y.unstable_cancelCallback, cu = y.unstable_shouldYield, pu = y.unstable_requestPaint, xe = y.unstable_now, mu = y.unstable_getCurrentPriorityLevel, si = y.unstable_ImmediatePriority, gs = y.unstable_UserBlockingPriority, zr = y.unstable_NormalPriority, fu = y.unstable_LowPriority, hs = y.unstable_IdlePriority, Fr = null, $t = null;
  function vu(e) {
    if ($t && typeof $t.onCommitFiberRoot == "function") try {
      $t.onCommitFiberRoot(Fr, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var gt = Math.clz32 ? Math.clz32 : yu, gu = Math.log, hu = Math.LN2;
  function yu(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (gu(e) / hu | 0) | 0;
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
    var r = 0, a = e.suspendedLanes, i = e.pingedLanes, l = n & 268435455;
    if (l !== 0) {
      var d = l & ~a;
      d !== 0 ? r = nr(d) : (i &= l, i !== 0 && (r = nr(i)));
    } else l = n & ~a, l !== 0 ? r = nr(l) : i !== 0 && (r = nr(i));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & a) === 0 && (a = r & -r, i = t & -t, a >= i || a === 16 && (i & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - gt(t), a = 1 << n, r |= e[n], t &= ~a;
    return r;
  }
  function bu(e, t) {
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
  function ku(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, a = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
      var l = 31 - gt(i), d = 1 << l, g = a[l];
      g === -1 ? ((d & n) === 0 || (d & r) !== 0) && (a[l] = bu(d, t)) : g <= t && (e.expiredLanes |= d), i &= ~d;
    }
  }
  function oi(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function ys() {
    var e = jr;
    return jr <<= 1, (jr & 4194240) === 0 && (jr = 64), e;
  }
  function di(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function rr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - gt(t), e[t] = n;
  }
  function _u(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var a = 31 - gt(n), i = 1 << a;
      t[a] = 0, r[a] = -1, e[a] = -1, n &= ~i;
    }
  }
  function ui(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - gt(n), a = 1 << r;
      a & t | e[r] & t && (e[r] |= t), n &= ~a;
    }
  }
  var ce = 0;
  function bs(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var ks, ci, _s, ws, Ss, pi = !1, Vr = [], Ft = null, jt = null, Ht = null, ar = /* @__PURE__ */ new Map(), ir = /* @__PURE__ */ new Map(), Ut = [], wu = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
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
        ar.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ir.delete(t.pointerId);
    }
  }
  function lr(e, t, n, r, a, i) {
    return e === null || e.nativeEvent !== i ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: i, targetContainers: [a] }, t !== null && (t = kr(t), t !== null && ci(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, a !== null && t.indexOf(a) === -1 && t.push(a), e);
  }
  function Su(e, t, n, r, a) {
    switch (t) {
      case "focusin":
        return Ft = lr(Ft, e, t, n, r, a), !0;
      case "dragenter":
        return jt = lr(jt, e, t, n, r, a), !0;
      case "mouseover":
        return Ht = lr(Ht, e, t, n, r, a), !0;
      case "pointerover":
        var i = a.pointerId;
        return ar.set(i, lr(ar.get(i) || null, e, t, n, r, a)), !0;
      case "gotpointercapture":
        return i = a.pointerId, ir.set(i, lr(ir.get(i) || null, e, t, n, r, a)), !0;
    }
    return !1;
  }
  function $s(e) {
    var t = un(e.target);
    if (t !== null) {
      var n = dn(t);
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
      var n = fi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        ti = r, n.target.dispatchEvent(r), ti = null;
      } else return t = kr(n), t !== null && ci(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function xs(e, t, n) {
    Wr(e) && n.delete(t);
  }
  function Eu() {
    pi = !1, Ft !== null && Wr(Ft) && (Ft = null), jt !== null && Wr(jt) && (jt = null), Ht !== null && Wr(Ht) && (Ht = null), ar.forEach(xs), ir.forEach(xs);
  }
  function sr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, pi || (pi = !0, y.unstable_scheduleCallback(y.unstable_NormalPriority, Eu)));
  }
  function or(e) {
    function t(a) {
      return sr(a, e);
    }
    if (0 < Vr.length) {
      sr(Vr[0], e);
      for (var n = 1; n < Vr.length; n++) {
        var r = Vr[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Ft !== null && sr(Ft, e), jt !== null && sr(jt, e), Ht !== null && sr(Ht, e), ar.forEach(t), ir.forEach(t), n = 0; n < Ut.length; n++) r = Ut[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Ut.length && (n = Ut[0], n.blockedOn === null); ) $s(n), n.blockedOn === null && Ut.shift();
  }
  var xn = ie.ReactCurrentBatchConfig, Qr = !0;
  function $u(e, t, n, r) {
    var a = ce, i = xn.transition;
    xn.transition = null;
    try {
      ce = 1, mi(e, t, n, r);
    } finally {
      ce = a, xn.transition = i;
    }
  }
  function xu(e, t, n, r) {
    var a = ce, i = xn.transition;
    xn.transition = null;
    try {
      ce = 4, mi(e, t, n, r);
    } finally {
      ce = a, xn.transition = i;
    }
  }
  function mi(e, t, n, r) {
    if (Qr) {
      var a = fi(e, t, n, r);
      if (a === null) Ti(e, t, r, Gr, n), Es(e, r);
      else if (Su(a, e, t, n, r)) r.stopPropagation();
      else if (Es(e, r), t & 4 && -1 < wu.indexOf(e)) {
        for (; a !== null; ) {
          var i = kr(a);
          if (i !== null && ks(i), i = fi(e, t, n, r), i === null && Ti(e, t, r, Gr, n), i === a) break;
          a = i;
        }
        a !== null && r.stopPropagation();
      } else Ti(e, t, r, null, n);
    }
  }
  var Gr = null;
  function fi(e, t, n, r) {
    if (Gr = null, e = ni(r), e = un(e), e !== null) if (t = dn(e), t === null) e = null;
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
        switch (mu()) {
          case si:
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
  var Vt = null, vi = null, Yr = null;
  function Cs() {
    if (Yr) return Yr;
    var e, t = vi, n = t.length, r, a = "value" in Vt ? Vt.value : Vt.textContent, i = a.length;
    for (e = 0; e < n && t[e] === a[e]; e++) ;
    var l = n - e;
    for (r = 1; r <= l && t[n - r] === a[i - r]; r++) ;
    return Yr = a.slice(e, 1 < r ? 1 - r : void 0);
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
    function t(n, r, a, i, l) {
      this._reactName = n, this._targetInst = a, this.type = r, this.nativeEvent = i, this.target = l, this.currentTarget = null;
      for (var d in e) e.hasOwnProperty(d) && (n = e[d], this[d] = n ? n(i) : i[d]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Xr : Ls, this.isPropagationStopped = Ls, this;
    }
    return j(t.prototype, { preventDefault: function() {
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
  }, defaultPrevented: 0, isTrusted: 0 }, gi = nt(Pn), dr = j({}, Pn, { view: 0, detail: 0 }), Pu = nt(dr), hi, yi, ur, Zr = j({}, dr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ki, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== ur && (ur && e.type === "mousemove" ? (hi = e.screenX - ur.screenX, yi = e.screenY - ur.screenY) : yi = hi = 0, ur = e), hi);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : yi;
  } }), Ns = nt(Zr), Cu = j({}, Zr, { dataTransfer: 0 }), Lu = nt(Cu), Nu = j({}, dr, { relatedTarget: 0 }), bi = nt(Nu), Tu = j({}, Pn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Mu = nt(Tu), Ru = j({}, Pn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Iu = nt(Ru), Au = j({}, Pn, { data: 0 }), Ts = nt(Au), Du = {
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
  }, Ou = {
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
  }, qu = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Bu(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = qu[e]) ? !!t[e] : !1;
  }
  function ki() {
    return Bu;
  }
  var zu = j({}, dr, { key: function(e) {
    if (e.key) {
      var t = Du[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Kr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ou[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ki, charCode: function(e) {
    return e.type === "keypress" ? Kr(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Kr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Fu = nt(zu), ju = j({}, Zr, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ms = nt(ju), Hu = j({}, dr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ki }), Uu = nt(Hu), Vu = j({}, Pn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Wu = nt(Vu), Qu = j({}, Zr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Gu = nt(Qu), Yu = [9, 13, 27, 32], _i = h && "CompositionEvent" in window, cr = null;
  h && "documentMode" in document && (cr = document.documentMode);
  var Ku = h && "TextEvent" in window && !cr, Rs = h && (!_i || cr && 8 < cr && 11 >= cr), Is = " ", As = !1;
  function Ds(e, t) {
    switch (e) {
      case "keyup":
        return Yu.indexOf(t.keyCode) !== -1;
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
  function Xu(e, t) {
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
  function Zu(e, t) {
    if (Cn) return e === "compositionend" || !_i && Ds(e, t) ? (e = Cs(), Yr = vi = Vt = null, Cn = !1, e) : null;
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
  var Ju = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function qs(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Ju[e.type] : t === "textarea";
  }
  function Bs(e, t, n, r) {
    is(r), t = ra(t, "onChange"), 0 < t.length && (n = new gi("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var pr = null, mr = null;
  function ec(e) {
    ro(e, 0);
  }
  function Jr(e) {
    var t = Rn(e);
    if (Ql(t)) return e;
  }
  function tc(e, t) {
    if (e === "change") return t;
  }
  var zs = !1;
  if (h) {
    var wi;
    if (h) {
      var Si = "oninput" in document;
      if (!Si) {
        var Fs = document.createElement("div");
        Fs.setAttribute("oninput", "return;"), Si = typeof Fs.oninput == "function";
      }
      wi = Si;
    } else wi = !1;
    zs = wi && (!document.documentMode || 9 < document.documentMode);
  }
  function js() {
    pr && (pr.detachEvent("onpropertychange", Hs), mr = pr = null);
  }
  function Hs(e) {
    if (e.propertyName === "value" && Jr(mr)) {
      var t = [];
      Bs(t, mr, e, ni(e)), ds(ec, t);
    }
  }
  function nc(e, t, n) {
    e === "focusin" ? (js(), pr = t, mr = n, pr.attachEvent("onpropertychange", Hs)) : e === "focusout" && js();
  }
  function rc(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Jr(mr);
  }
  function ac(e, t) {
    if (e === "click") return Jr(t);
  }
  function ic(e, t) {
    if (e === "input" || e === "change") return Jr(t);
  }
  function lc(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var ht = typeof Object.is == "function" ? Object.is : lc;
  function fr(e, t) {
    if (ht(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var a = n[r];
      if (!k.call(t, a) || !ht(e[a], t[a])) return !1;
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
  function Ei(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function sc(e) {
    var t = Qs(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Ws(n.ownerDocument.documentElement, n)) {
      if (r !== null && Ei(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var a = n.textContent.length, i = Math.min(r.start, a);
          r = r.end === void 0 ? i : Math.min(r.end, a), !e.extend && i > r && (a = r, r = i, i = a), a = Vs(n, i);
          var l = Vs(
            n,
            r
          );
          a && l && (e.rangeCount !== 1 || e.anchorNode !== a.node || e.anchorOffset !== a.offset || e.focusNode !== l.node || e.focusOffset !== l.offset) && (t = t.createRange(), t.setStart(a.node, a.offset), e.removeAllRanges(), i > r ? (e.addRange(t), e.extend(l.node, l.offset)) : (t.setEnd(l.node, l.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var oc = h && "documentMode" in document && 11 >= document.documentMode, Ln = null, $i = null, vr = null, xi = !1;
  function Gs(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    xi || Ln == null || Ln !== Dr(r) || (r = Ln, "selectionStart" in r && Ei(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), vr && fr(vr, r) || (vr = r, r = ra($i, "onSelect"), 0 < r.length && (t = new gi("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Ln)));
  }
  function ea(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Nn = { animationend: ea("Animation", "AnimationEnd"), animationiteration: ea("Animation", "AnimationIteration"), animationstart: ea("Animation", "AnimationStart"), transitionend: ea("Transition", "TransitionEnd") }, Pi = {}, Ys = {};
  h && (Ys = document.createElement("div").style, "AnimationEvent" in window || (delete Nn.animationend.animation, delete Nn.animationiteration.animation, delete Nn.animationstart.animation), "TransitionEvent" in window || delete Nn.transitionend.transition);
  function ta(e) {
    if (Pi[e]) return Pi[e];
    if (!Nn[e]) return e;
    var t = Nn[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Ys) return Pi[e] = t[n];
    return e;
  }
  var Ks = ta("animationend"), Xs = ta("animationiteration"), Zs = ta("animationstart"), Js = ta("transitionend"), eo = /* @__PURE__ */ new Map(), to = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Wt(e, t) {
    eo.set(e, t), f(t, [e]);
  }
  for (var Ci = 0; Ci < to.length; Ci++) {
    var Li = to[Ci], dc = Li.toLowerCase(), uc = Li[0].toUpperCase() + Li.slice(1);
    Wt(dc, "on" + uc);
  }
  Wt(Ks, "onAnimationEnd"), Wt(Xs, "onAnimationIteration"), Wt(Zs, "onAnimationStart"), Wt("dblclick", "onDoubleClick"), Wt("focusin", "onFocus"), Wt("focusout", "onBlur"), Wt(Js, "onTransitionEnd"), p("onMouseEnter", ["mouseout", "mouseover"]), p("onMouseLeave", ["mouseout", "mouseover"]), p("onPointerEnter", ["pointerout", "pointerover"]), p("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var gr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), cc = new Set("cancel close invalid load scroll toggle".split(" ").concat(gr));
  function no(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, du(r, t, void 0, e), e.currentTarget = null;
  }
  function ro(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], a = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t) for (var l = r.length - 1; 0 <= l; l--) {
          var d = r[l], g = d.instance, P = d.currentTarget;
          if (d = d.listener, g !== i && a.isPropagationStopped()) break e;
          no(a, d, P), i = g;
        }
        else for (l = 0; l < r.length; l++) {
          if (d = r[l], g = d.instance, P = d.currentTarget, d = d.listener, g !== i && a.isPropagationStopped()) break e;
          no(a, d, P), i = g;
        }
      }
    }
    if (Br) throw e = li, Br = !1, li = null, e;
  }
  function fe(e, t) {
    var n = t[Oi];
    n === void 0 && (n = t[Oi] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (ao(t, e, 2, !1), n.add(r));
  }
  function Ni(e, t, n) {
    var r = 0;
    t && (r |= 4), ao(n, e, r, t);
  }
  var na = "_reactListening" + Math.random().toString(36).slice(2);
  function hr(e) {
    if (!e[na]) {
      e[na] = !0, S.forEach(function(n) {
        n !== "selectionchange" && (cc.has(n) || Ni(n, !1, e), Ni(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[na] || (t[na] = !0, Ni("selectionchange", !1, t));
    }
  }
  function ao(e, t, n, r) {
    switch (Ps(t)) {
      case 1:
        var a = $u;
        break;
      case 4:
        a = xu;
        break;
      default:
        a = mi;
    }
    n = a.bind(null, t, n, e), a = void 0, !ii || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (a = !0), r ? a !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: a }) : e.addEventListener(t, n, !0) : a !== void 0 ? e.addEventListener(t, n, { passive: a }) : e.addEventListener(t, n, !1);
  }
  function Ti(e, t, n, r, a) {
    var i = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var l = r.tag;
      if (l === 3 || l === 4) {
        var d = r.stateNode.containerInfo;
        if (d === a || d.nodeType === 8 && d.parentNode === a) break;
        if (l === 4) for (l = r.return; l !== null; ) {
          var g = l.tag;
          if ((g === 3 || g === 4) && (g = l.stateNode.containerInfo, g === a || g.nodeType === 8 && g.parentNode === a)) return;
          l = l.return;
        }
        for (; d !== null; ) {
          if (l = un(d), l === null) return;
          if (g = l.tag, g === 5 || g === 6) {
            r = i = l;
            continue e;
          }
          d = d.parentNode;
        }
      }
      r = r.return;
    }
    ds(function() {
      var P = i, R = ni(n), I = [];
      e: {
        var N = eo.get(e);
        if (N !== void 0) {
          var q = gi, H = e;
          switch (e) {
            case "keypress":
              if (Kr(n) === 0) break e;
            case "keydown":
            case "keyup":
              q = Fu;
              break;
            case "focusin":
              H = "focus", q = bi;
              break;
            case "focusout":
              H = "blur", q = bi;
              break;
            case "beforeblur":
            case "afterblur":
              q = bi;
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
              q = Ns;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              q = Lu;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              q = Uu;
              break;
            case Ks:
            case Xs:
            case Zs:
              q = Mu;
              break;
            case Js:
              q = Wu;
              break;
            case "scroll":
              q = Pu;
              break;
            case "wheel":
              q = Gu;
              break;
            case "copy":
            case "cut":
            case "paste":
              q = Iu;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              q = Ms;
          }
          var U = (t & 4) !== 0, Pe = !U && e === "scroll", E = U ? N !== null ? N + "Capture" : null : N;
          U = [];
          for (var b = P, $; b !== null; ) {
            $ = b;
            var A = $.stateNode;
            if ($.tag === 5 && A !== null && ($ = A, E !== null && (A = Jn(b, E), A != null && U.push(yr(b, A, $)))), Pe) break;
            b = b.return;
          }
          0 < U.length && (N = new q(N, H, null, n, R), I.push({ event: N, listeners: U }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (N = e === "mouseover" || e === "pointerover", q = e === "mouseout" || e === "pointerout", N && n !== ti && (H = n.relatedTarget || n.fromElement) && (un(H) || H[Mt])) break e;
          if ((q || N) && (N = R.window === R ? R : (N = R.ownerDocument) ? N.defaultView || N.parentWindow : window, q ? (H = n.relatedTarget || n.toElement, q = P, H = H ? un(H) : null, H !== null && (Pe = dn(H), H !== Pe || H.tag !== 5 && H.tag !== 6) && (H = null)) : (q = null, H = P), q !== H)) {
            if (U = Ns, A = "onMouseLeave", E = "onMouseEnter", b = "mouse", (e === "pointerout" || e === "pointerover") && (U = Ms, A = "onPointerLeave", E = "onPointerEnter", b = "pointer"), Pe = q == null ? N : Rn(q), $ = H == null ? N : Rn(H), N = new U(A, b + "leave", q, n, R), N.target = Pe, N.relatedTarget = $, A = null, un(R) === P && (U = new U(E, b + "enter", H, n, R), U.target = $, U.relatedTarget = Pe, A = U), Pe = A, q && H) t: {
              for (U = q, E = H, b = 0, $ = U; $; $ = Tn($)) b++;
              for ($ = 0, A = E; A; A = Tn(A)) $++;
              for (; 0 < b - $; ) U = Tn(U), b--;
              for (; 0 < $ - b; ) E = Tn(E), $--;
              for (; b--; ) {
                if (U === E || E !== null && U === E.alternate) break t;
                U = Tn(U), E = Tn(E);
              }
              U = null;
            }
            else U = null;
            q !== null && io(I, N, q, U, !1), H !== null && Pe !== null && io(I, Pe, H, U, !0);
          }
        }
        e: {
          if (N = P ? Rn(P) : window, q = N.nodeName && N.nodeName.toLowerCase(), q === "select" || q === "input" && N.type === "file") var W = tc;
          else if (qs(N)) if (zs) W = ic;
          else {
            W = rc;
            var Y = nc;
          }
          else (q = N.nodeName) && q.toLowerCase() === "input" && (N.type === "checkbox" || N.type === "radio") && (W = ac);
          if (W && (W = W(e, P))) {
            Bs(I, W, n, R);
            break e;
          }
          Y && Y(e, N, P), e === "focusout" && (Y = N._wrapperState) && Y.controlled && N.type === "number" && Ka(N, "number", N.value);
        }
        switch (Y = P ? Rn(P) : window, e) {
          case "focusin":
            (qs(Y) || Y.contentEditable === "true") && (Ln = Y, $i = P, vr = null);
            break;
          case "focusout":
            vr = $i = Ln = null;
            break;
          case "mousedown":
            xi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            xi = !1, Gs(I, n, R);
            break;
          case "selectionchange":
            if (oc) break;
          case "keydown":
          case "keyup":
            Gs(I, n, R);
        }
        var K;
        if (_i) e: {
          switch (e) {
            case "compositionstart":
              var ee = "onCompositionStart";
              break e;
            case "compositionend":
              ee = "onCompositionEnd";
              break e;
            case "compositionupdate":
              ee = "onCompositionUpdate";
              break e;
          }
          ee = void 0;
        }
        else Cn ? Ds(e, n) && (ee = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ee = "onCompositionStart");
        ee && (Rs && n.locale !== "ko" && (Cn || ee !== "onCompositionStart" ? ee === "onCompositionEnd" && Cn && (K = Cs()) : (Vt = R, vi = "value" in Vt ? Vt.value : Vt.textContent, Cn = !0)), Y = ra(P, ee), 0 < Y.length && (ee = new Ts(ee, e, null, n, R), I.push({ event: ee, listeners: Y }), K ? ee.data = K : (K = Os(n), K !== null && (ee.data = K)))), (K = Ku ? Xu(e, n) : Zu(e, n)) && (P = ra(P, "onBeforeInput"), 0 < P.length && (R = new Ts("onBeforeInput", "beforeinput", null, n, R), I.push({ event: R, listeners: P }), R.data = K));
      }
      ro(I, t);
    });
  }
  function yr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function ra(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var a = e, i = a.stateNode;
      a.tag === 5 && i !== null && (a = i, i = Jn(e, n), i != null && r.unshift(yr(e, i, a)), i = Jn(e, t), i != null && r.push(yr(e, i, a))), e = e.return;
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
  function io(e, t, n, r, a) {
    for (var i = t._reactName, l = []; n !== null && n !== r; ) {
      var d = n, g = d.alternate, P = d.stateNode;
      if (g !== null && g === r) break;
      d.tag === 5 && P !== null && (d = P, a ? (g = Jn(n, i), g != null && l.unshift(yr(n, g, d))) : a || (g = Jn(n, i), g != null && l.push(yr(n, g, d)))), n = n.return;
    }
    l.length !== 0 && e.push({ event: t, listeners: l });
  }
  var pc = /\r\n?/g, mc = /\u0000|\uFFFD/g;
  function lo(e) {
    return (typeof e == "string" ? e : "" + e).replace(pc, `
`).replace(mc, "");
  }
  function aa(e, t, n) {
    if (t = lo(t), lo(e) !== t && n) throw Error(s(425));
  }
  function ia() {
  }
  var Mi = null, Ri = null;
  function Ii(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Ai = typeof setTimeout == "function" ? setTimeout : void 0, fc = typeof clearTimeout == "function" ? clearTimeout : void 0, so = typeof Promise == "function" ? Promise : void 0, vc = typeof queueMicrotask == "function" ? queueMicrotask : typeof so < "u" ? function(e) {
    return so.resolve(null).then(e).catch(gc);
  } : Ai;
  function gc(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Di(e, t) {
    var n = t, r = 0;
    do {
      var a = n.nextSibling;
      if (e.removeChild(n), a && a.nodeType === 8) if (n = a.data, n === "/$") {
        if (r === 0) {
          e.removeChild(a), or(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = a;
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
  var Mn = Math.random().toString(36).slice(2), xt = "__reactFiber$" + Mn, br = "__reactProps$" + Mn, Mt = "__reactContainer$" + Mn, Oi = "__reactEvents$" + Mn, hc = "__reactListeners$" + Mn, yc = "__reactHandles$" + Mn;
  function un(e) {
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
  function la(e) {
    return e[br] || null;
  }
  var qi = [], In = -1;
  function Gt(e) {
    return { current: e };
  }
  function ve(e) {
    0 > In || (e.current = qi[In], qi[In] = null, In--);
  }
  function me(e, t) {
    In++, qi[In] = e.current, e.current = t;
  }
  var Yt = {}, ze = Gt(Yt), Ge = Gt(!1), cn = Yt;
  function An(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Yt;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var a = {}, i;
    for (i in n) a[i] = t[i];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = a), a;
  }
  function Ye(e) {
    return e = e.childContextTypes, e != null;
  }
  function sa() {
    ve(Ge), ve(ze);
  }
  function uo(e, t, n) {
    if (ze.current !== Yt) throw Error(s(168));
    me(ze, t), me(Ge, n);
  }
  function co(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var a in r) if (!(a in t)) throw Error(s(108, pe(e) || "Unknown", a));
    return j({}, n, r);
  }
  function oa(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Yt, cn = ze.current, me(ze, e), me(Ge, Ge.current), !0;
  }
  function po(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(s(169));
    n ? (e = co(e, t, cn), r.__reactInternalMemoizedMergedChildContext = e, ve(Ge), ve(ze), me(ze, e)) : ve(Ge), me(Ge, n);
  }
  var Rt = null, da = !1, Bi = !1;
  function mo(e) {
    Rt === null ? Rt = [e] : Rt.push(e);
  }
  function bc(e) {
    da = !0, mo(e);
  }
  function Kt() {
    if (!Bi && Rt !== null) {
      Bi = !0;
      var e = 0, t = ce;
      try {
        var n = Rt;
        for (ce = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        Rt = null, da = !1;
      } catch (a) {
        throw Rt !== null && (Rt = Rt.slice(e + 1)), fs(si, Kt), a;
      } finally {
        ce = t, Bi = !1;
      }
    }
    return null;
  }
  var Dn = [], On = 0, ua = null, ca = 0, ot = [], dt = 0, pn = null, It = 1, At = "";
  function mn(e, t) {
    Dn[On++] = ca, Dn[On++] = ua, ua = e, ca = t;
  }
  function fo(e, t, n) {
    ot[dt++] = It, ot[dt++] = At, ot[dt++] = pn, pn = e;
    var r = It;
    e = At;
    var a = 32 - gt(r) - 1;
    r &= ~(1 << a), n += 1;
    var i = 32 - gt(t) + a;
    if (30 < i) {
      var l = a - a % 5;
      i = (r & (1 << l) - 1).toString(32), r >>= l, a -= l, It = 1 << 32 - gt(t) + a | n << a | r, At = i + e;
    } else It = 1 << i | n << a | r, At = e;
  }
  function zi(e) {
    e.return !== null && (mn(e, 1), fo(e, 1, 0));
  }
  function Fi(e) {
    for (; e === ua; ) ua = Dn[--On], Dn[On] = null, ca = Dn[--On], Dn[On] = null;
    for (; e === pn; ) pn = ot[--dt], ot[dt] = null, At = ot[--dt], ot[dt] = null, It = ot[--dt], ot[dt] = null;
  }
  var rt = null, at = null, ye = !1, yt = null;
  function vo(e, t) {
    var n = mt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function go(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, rt = e, at = Qt(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, rt = e, at = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = pn !== null ? { id: It, overflow: At } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = mt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, rt = e, at = null, !0) : !1;
      default:
        return !1;
    }
  }
  function ji(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Hi(e) {
    if (ye) {
      var t = at;
      if (t) {
        var n = t;
        if (!go(e, t)) {
          if (ji(e)) throw Error(s(418));
          t = Qt(n.nextSibling);
          var r = rt;
          t && go(e, t) ? vo(r, n) : (e.flags = e.flags & -4097 | 2, ye = !1, rt = e);
        }
      } else {
        if (ji(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, ye = !1, rt = e;
      }
    }
  }
  function ho(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    rt = e;
  }
  function pa(e) {
    if (e !== rt) return !1;
    if (!ye) return ho(e), ye = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ii(e.type, e.memoizedProps)), t && (t = at)) {
      if (ji(e)) throw yo(), Error(s(418));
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
                at = Qt(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        at = null;
      }
    } else at = rt ? Qt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function yo() {
    for (var e = at; e; ) e = Qt(e.nextSibling);
  }
  function qn() {
    at = rt = null, ye = !1;
  }
  function Ui(e) {
    yt === null ? yt = [e] : yt.push(e);
  }
  var kc = ie.ReactCurrentBatchConfig;
  function _r(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(s(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(s(147, e));
        var a = r, i = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(l) {
          var d = a.refs;
          l === null ? delete d[i] : d[i] = l;
        }, t._stringRef = i, t);
      }
      if (typeof e != "string") throw Error(s(284));
      if (!n._owner) throw Error(s(290, e));
    }
    return e;
  }
  function ma(e, t) {
    throw e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function bo(e) {
    var t = e._init;
    return t(e._payload);
  }
  function ko(e) {
    function t(E, b) {
      if (e) {
        var $ = E.deletions;
        $ === null ? (E.deletions = [b], E.flags |= 16) : $.push(b);
      }
    }
    function n(E, b) {
      if (!e) return null;
      for (; b !== null; ) t(E, b), b = b.sibling;
      return null;
    }
    function r(E, b) {
      for (E = /* @__PURE__ */ new Map(); b !== null; ) b.key !== null ? E.set(b.key, b) : E.set(b.index, b), b = b.sibling;
      return E;
    }
    function a(E, b) {
      return E = an(E, b), E.index = 0, E.sibling = null, E;
    }
    function i(E, b, $) {
      return E.index = $, e ? ($ = E.alternate, $ !== null ? ($ = $.index, $ < b ? (E.flags |= 2, b) : $) : (E.flags |= 2, b)) : (E.flags |= 1048576, b);
    }
    function l(E) {
      return e && E.alternate === null && (E.flags |= 2), E;
    }
    function d(E, b, $, A) {
      return b === null || b.tag !== 6 ? (b = Al($, E.mode, A), b.return = E, b) : (b = a(b, $), b.return = E, b);
    }
    function g(E, b, $, A) {
      var W = $.type;
      return W === We ? R(E, b, $.props.children, A, $.key) : b !== null && (b.elementType === W || typeof W == "object" && W !== null && W.$$typeof === Qe && bo(W) === b.type) ? (A = a(b, $.props), A.ref = _r(E, b, $), A.return = E, A) : (A = Oa($.type, $.key, $.props, null, E.mode, A), A.ref = _r(E, b, $), A.return = E, A);
    }
    function P(E, b, $, A) {
      return b === null || b.tag !== 4 || b.stateNode.containerInfo !== $.containerInfo || b.stateNode.implementation !== $.implementation ? (b = Dl($, E.mode, A), b.return = E, b) : (b = a(b, $.children || []), b.return = E, b);
    }
    function R(E, b, $, A, W) {
      return b === null || b.tag !== 7 ? (b = _n($, E.mode, A, W), b.return = E, b) : (b = a(b, $), b.return = E, b);
    }
    function I(E, b, $) {
      if (typeof b == "string" && b !== "" || typeof b == "number") return b = Al("" + b, E.mode, $), b.return = E, b;
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case X:
            return $ = Oa(b.type, b.key, b.props, null, E.mode, $), $.ref = _r(E, null, b), $.return = E, $;
          case be:
            return b = Dl(b, E.mode, $), b.return = E, b;
          case Qe:
            var A = b._init;
            return I(E, A(b._payload), $);
        }
        if (Kn(b) || J(b)) return b = _n(b, E.mode, $, null), b.return = E, b;
        ma(E, b);
      }
      return null;
    }
    function N(E, b, $, A) {
      var W = b !== null ? b.key : null;
      if (typeof $ == "string" && $ !== "" || typeof $ == "number") return W !== null ? null : d(E, b, "" + $, A);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case X:
            return $.key === W ? g(E, b, $, A) : null;
          case be:
            return $.key === W ? P(E, b, $, A) : null;
          case Qe:
            return W = $._init, N(
              E,
              b,
              W($._payload),
              A
            );
        }
        if (Kn($) || J($)) return W !== null ? null : R(E, b, $, A, null);
        ma(E, $);
      }
      return null;
    }
    function q(E, b, $, A, W) {
      if (typeof A == "string" && A !== "" || typeof A == "number") return E = E.get($) || null, d(b, E, "" + A, W);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case X:
            return E = E.get(A.key === null ? $ : A.key) || null, g(b, E, A, W);
          case be:
            return E = E.get(A.key === null ? $ : A.key) || null, P(b, E, A, W);
          case Qe:
            var Y = A._init;
            return q(E, b, $, Y(A._payload), W);
        }
        if (Kn(A) || J(A)) return E = E.get($) || null, R(b, E, A, W, null);
        ma(b, A);
      }
      return null;
    }
    function H(E, b, $, A) {
      for (var W = null, Y = null, K = b, ee = b = 0, De = null; K !== null && ee < $.length; ee++) {
        K.index > ee ? (De = K, K = null) : De = K.sibling;
        var de = N(E, K, $[ee], A);
        if (de === null) {
          K === null && (K = De);
          break;
        }
        e && K && de.alternate === null && t(E, K), b = i(de, b, ee), Y === null ? W = de : Y.sibling = de, Y = de, K = De;
      }
      if (ee === $.length) return n(E, K), ye && mn(E, ee), W;
      if (K === null) {
        for (; ee < $.length; ee++) K = I(E, $[ee], A), K !== null && (b = i(K, b, ee), Y === null ? W = K : Y.sibling = K, Y = K);
        return ye && mn(E, ee), W;
      }
      for (K = r(E, K); ee < $.length; ee++) De = q(K, E, ee, $[ee], A), De !== null && (e && De.alternate !== null && K.delete(De.key === null ? ee : De.key), b = i(De, b, ee), Y === null ? W = De : Y.sibling = De, Y = De);
      return e && K.forEach(function(ln) {
        return t(E, ln);
      }), ye && mn(E, ee), W;
    }
    function U(E, b, $, A) {
      var W = J($);
      if (typeof W != "function") throw Error(s(150));
      if ($ = W.call($), $ == null) throw Error(s(151));
      for (var Y = W = null, K = b, ee = b = 0, De = null, de = $.next(); K !== null && !de.done; ee++, de = $.next()) {
        K.index > ee ? (De = K, K = null) : De = K.sibling;
        var ln = N(E, K, de.value, A);
        if (ln === null) {
          K === null && (K = De);
          break;
        }
        e && K && ln.alternate === null && t(E, K), b = i(ln, b, ee), Y === null ? W = ln : Y.sibling = ln, Y = ln, K = De;
      }
      if (de.done) return n(
        E,
        K
      ), ye && mn(E, ee), W;
      if (K === null) {
        for (; !de.done; ee++, de = $.next()) de = I(E, de.value, A), de !== null && (b = i(de, b, ee), Y === null ? W = de : Y.sibling = de, Y = de);
        return ye && mn(E, ee), W;
      }
      for (K = r(E, K); !de.done; ee++, de = $.next()) de = q(K, E, ee, de.value, A), de !== null && (e && de.alternate !== null && K.delete(de.key === null ? ee : de.key), b = i(de, b, ee), Y === null ? W = de : Y.sibling = de, Y = de);
      return e && K.forEach(function(Jc) {
        return t(E, Jc);
      }), ye && mn(E, ee), W;
    }
    function Pe(E, b, $, A) {
      if (typeof $ == "object" && $ !== null && $.type === We && $.key === null && ($ = $.props.children), typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case X:
            e: {
              for (var W = $.key, Y = b; Y !== null; ) {
                if (Y.key === W) {
                  if (W = $.type, W === We) {
                    if (Y.tag === 7) {
                      n(E, Y.sibling), b = a(Y, $.props.children), b.return = E, E = b;
                      break e;
                    }
                  } else if (Y.elementType === W || typeof W == "object" && W !== null && W.$$typeof === Qe && bo(W) === Y.type) {
                    n(E, Y.sibling), b = a(Y, $.props), b.ref = _r(E, Y, $), b.return = E, E = b;
                    break e;
                  }
                  n(E, Y);
                  break;
                } else t(E, Y);
                Y = Y.sibling;
              }
              $.type === We ? (b = _n($.props.children, E.mode, A, $.key), b.return = E, E = b) : (A = Oa($.type, $.key, $.props, null, E.mode, A), A.ref = _r(E, b, $), A.return = E, E = A);
            }
            return l(E);
          case be:
            e: {
              for (Y = $.key; b !== null; ) {
                if (b.key === Y) if (b.tag === 4 && b.stateNode.containerInfo === $.containerInfo && b.stateNode.implementation === $.implementation) {
                  n(E, b.sibling), b = a(b, $.children || []), b.return = E, E = b;
                  break e;
                } else {
                  n(E, b);
                  break;
                }
                else t(E, b);
                b = b.sibling;
              }
              b = Dl($, E.mode, A), b.return = E, E = b;
            }
            return l(E);
          case Qe:
            return Y = $._init, Pe(E, b, Y($._payload), A);
        }
        if (Kn($)) return H(E, b, $, A);
        if (J($)) return U(E, b, $, A);
        ma(E, $);
      }
      return typeof $ == "string" && $ !== "" || typeof $ == "number" ? ($ = "" + $, b !== null && b.tag === 6 ? (n(E, b.sibling), b = a(b, $), b.return = E, E = b) : (n(E, b), b = Al($, E.mode, A), b.return = E, E = b), l(E)) : n(E, b);
    }
    return Pe;
  }
  var Bn = ko(!0), _o = ko(!1), fa = Gt(null), va = null, zn = null, Vi = null;
  function Wi() {
    Vi = zn = va = null;
  }
  function Qi(e) {
    var t = fa.current;
    ve(fa), e._currentValue = t;
  }
  function Gi(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Fn(e, t) {
    va = e, Vi = zn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Ke = !0), e.firstContext = null);
  }
  function ut(e) {
    var t = e._currentValue;
    if (Vi !== e) if (e = { context: e, memoizedValue: t, next: null }, zn === null) {
      if (va === null) throw Error(s(308));
      zn = e, va.dependencies = { lanes: 0, firstContext: e };
    } else zn = zn.next = e;
    return t;
  }
  var fn = null;
  function Yi(e) {
    fn === null ? fn = [e] : fn.push(e);
  }
  function wo(e, t, n, r) {
    var a = t.interleaved;
    return a === null ? (n.next = n, Yi(t)) : (n.next = a.next, a.next = n), t.interleaved = n, Dt(e, r);
  }
  function Dt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Xt = !1;
  function Ki(e) {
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
    if (r = r.shared, (le & 2) !== 0) {
      var a = r.pending;
      return a === null ? t.next = t : (t.next = a.next, a.next = t), r.pending = t, Dt(e, n);
    }
    return a = r.interleaved, a === null ? (t.next = t, Yi(r)) : (t.next = a.next, a.next = t), r.interleaved = t, Dt(e, n);
  }
  function ga(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, ui(e, n);
    }
  }
  function Eo(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var a = null, i = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var l = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          i === null ? a = i = l : i = i.next = l, n = n.next;
        } while (n !== null);
        i === null ? a = i = t : i = i.next = t;
      } else a = i = t;
      n = { baseState: r.baseState, firstBaseUpdate: a, lastBaseUpdate: i, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function ha(e, t, n, r) {
    var a = e.updateQueue;
    Xt = !1;
    var i = a.firstBaseUpdate, l = a.lastBaseUpdate, d = a.shared.pending;
    if (d !== null) {
      a.shared.pending = null;
      var g = d, P = g.next;
      g.next = null, l === null ? i = P : l.next = P, l = g;
      var R = e.alternate;
      R !== null && (R = R.updateQueue, d = R.lastBaseUpdate, d !== l && (d === null ? R.firstBaseUpdate = P : d.next = P, R.lastBaseUpdate = g));
    }
    if (i !== null) {
      var I = a.baseState;
      l = 0, R = P = g = null, d = i;
      do {
        var N = d.lane, q = d.eventTime;
        if ((r & N) === N) {
          R !== null && (R = R.next = {
            eventTime: q,
            lane: 0,
            tag: d.tag,
            payload: d.payload,
            callback: d.callback,
            next: null
          });
          e: {
            var H = e, U = d;
            switch (N = t, q = n, U.tag) {
              case 1:
                if (H = U.payload, typeof H == "function") {
                  I = H.call(q, I, N);
                  break e;
                }
                I = H;
                break e;
              case 3:
                H.flags = H.flags & -65537 | 128;
              case 0:
                if (H = U.payload, N = typeof H == "function" ? H.call(q, I, N) : H, N == null) break e;
                I = j({}, I, N);
                break e;
              case 2:
                Xt = !0;
            }
          }
          d.callback !== null && d.lane !== 0 && (e.flags |= 64, N = a.effects, N === null ? a.effects = [d] : N.push(d));
        } else q = { eventTime: q, lane: N, tag: d.tag, payload: d.payload, callback: d.callback, next: null }, R === null ? (P = R = q, g = I) : R = R.next = q, l |= N;
        if (d = d.next, d === null) {
          if (d = a.shared.pending, d === null) break;
          N = d, d = N.next, N.next = null, a.lastBaseUpdate = N, a.shared.pending = null;
        }
      } while (!0);
      if (R === null && (g = I), a.baseState = g, a.firstBaseUpdate = P, a.lastBaseUpdate = R, t = a.shared.interleaved, t !== null) {
        a = t;
        do
          l |= a.lane, a = a.next;
        while (a !== t);
      } else i === null && (a.shared.lanes = 0);
      hn |= l, e.lanes = l, e.memoizedState = I;
    }
  }
  function $o(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], a = r.callback;
      if (a !== null) {
        if (r.callback = null, r = n, typeof a != "function") throw Error(s(191, a));
        a.call(r);
      }
    }
  }
  var wr = {}, Pt = Gt(wr), Sr = Gt(wr), Er = Gt(wr);
  function vn(e) {
    if (e === wr) throw Error(s(174));
    return e;
  }
  function Xi(e, t) {
    switch (me(Er, t), me(Sr, e), me(Pt, wr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Za(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Za(t, e);
    }
    ve(Pt), me(Pt, t);
  }
  function jn() {
    ve(Pt), ve(Sr), ve(Er);
  }
  function xo(e) {
    vn(Er.current);
    var t = vn(Pt.current), n = Za(t, e.type);
    t !== n && (me(Sr, e), me(Pt, n));
  }
  function Zi(e) {
    Sr.current === e && (ve(Pt), ve(Sr));
  }
  var ke = Gt(0);
  function ya(e) {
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
  var Ji = [];
  function el() {
    for (var e = 0; e < Ji.length; e++) Ji[e]._workInProgressVersionPrimary = null;
    Ji.length = 0;
  }
  var ba = ie.ReactCurrentDispatcher, tl = ie.ReactCurrentBatchConfig, gn = 0, _e = null, Ne = null, Ie = null, ka = !1, $r = !1, xr = 0, _c = 0;
  function Fe() {
    throw Error(s(321));
  }
  function nl(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!ht(e[n], t[n])) return !1;
    return !0;
  }
  function rl(e, t, n, r, a, i) {
    if (gn = i, _e = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ba.current = e === null || e.memoizedState === null ? $c : xc, e = n(r, a), $r) {
      i = 0;
      do {
        if ($r = !1, xr = 0, 25 <= i) throw Error(s(301));
        i += 1, Ie = Ne = null, t.updateQueue = null, ba.current = Pc, e = n(r, a);
      } while ($r);
    }
    if (ba.current = Sa, t = Ne !== null && Ne.next !== null, gn = 0, Ie = Ne = _e = null, ka = !1, t) throw Error(s(300));
    return e;
  }
  function al() {
    var e = xr !== 0;
    return xr = 0, e;
  }
  function Ct() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Ie === null ? _e.memoizedState = Ie = e : Ie = Ie.next = e, Ie;
  }
  function ct() {
    if (Ne === null) {
      var e = _e.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ne.next;
    var t = Ie === null ? _e.memoizedState : Ie.next;
    if (t !== null) Ie = t, Ne = e;
    else {
      if (e === null) throw Error(s(310));
      Ne = e, e = { memoizedState: Ne.memoizedState, baseState: Ne.baseState, baseQueue: Ne.baseQueue, queue: Ne.queue, next: null }, Ie === null ? _e.memoizedState = Ie = e : Ie = Ie.next = e;
    }
    return Ie;
  }
  function Pr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function il(e) {
    var t = ct(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = Ne, a = r.baseQueue, i = n.pending;
    if (i !== null) {
      if (a !== null) {
        var l = a.next;
        a.next = i.next, i.next = l;
      }
      r.baseQueue = a = i, n.pending = null;
    }
    if (a !== null) {
      i = a.next, r = r.baseState;
      var d = l = null, g = null, P = i;
      do {
        var R = P.lane;
        if ((gn & R) === R) g !== null && (g = g.next = { lane: 0, action: P.action, hasEagerState: P.hasEagerState, eagerState: P.eagerState, next: null }), r = P.hasEagerState ? P.eagerState : e(r, P.action);
        else {
          var I = {
            lane: R,
            action: P.action,
            hasEagerState: P.hasEagerState,
            eagerState: P.eagerState,
            next: null
          };
          g === null ? (d = g = I, l = r) : g = g.next = I, _e.lanes |= R, hn |= R;
        }
        P = P.next;
      } while (P !== null && P !== i);
      g === null ? l = r : g.next = d, ht(r, t.memoizedState) || (Ke = !0), t.memoizedState = r, t.baseState = l, t.baseQueue = g, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      a = e;
      do
        i = a.lane, _e.lanes |= i, hn |= i, a = a.next;
      while (a !== e);
    } else a === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function ll(e) {
    var t = ct(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, a = n.pending, i = t.memoizedState;
    if (a !== null) {
      n.pending = null;
      var l = a = a.next;
      do
        i = e(i, l.action), l = l.next;
      while (l !== a);
      ht(i, t.memoizedState) || (Ke = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
    }
    return [i, r];
  }
  function Po() {
  }
  function Co(e, t) {
    var n = _e, r = ct(), a = t(), i = !ht(r.memoizedState, a);
    if (i && (r.memoizedState = a, Ke = !0), r = r.queue, sl(To.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || Ie !== null && Ie.memoizedState.tag & 1) {
      if (n.flags |= 2048, Cr(9, No.bind(null, n, r, a, t), void 0, null), Ae === null) throw Error(s(349));
      (gn & 30) !== 0 || Lo(n, t, a);
    }
    return a;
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
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Pr, lastRenderedState: e }, t.queue = e, e = e.dispatch = Ec.bind(null, _e, e), [t.memoizedState, e];
  }
  function Cr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = _e.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, _e.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Ao() {
    return ct().memoizedState;
  }
  function _a(e, t, n, r) {
    var a = Ct();
    _e.flags |= e, a.memoizedState = Cr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function wa(e, t, n, r) {
    var a = ct();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (Ne !== null) {
      var l = Ne.memoizedState;
      if (i = l.destroy, r !== null && nl(r, l.deps)) {
        a.memoizedState = Cr(t, n, i, r);
        return;
      }
    }
    _e.flags |= e, a.memoizedState = Cr(1 | t, n, i, r);
  }
  function Do(e, t) {
    return _a(8390656, 8, e, t);
  }
  function sl(e, t) {
    return wa(2048, 8, e, t);
  }
  function Oo(e, t) {
    return wa(4, 2, e, t);
  }
  function qo(e, t) {
    return wa(4, 4, e, t);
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
    return n = n != null ? n.concat([e]) : null, wa(4, 4, Bo.bind(null, t, e), n);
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
    return (gn & 21) === 0 ? (e.baseState && (e.baseState = !1, Ke = !0), e.memoizedState = n) : (ht(n, t) || (n = ys(), _e.lanes |= n, hn |= n, e.baseState = !0), t);
  }
  function wc(e, t) {
    var n = ce;
    ce = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = tl.transition;
    tl.transition = {};
    try {
      e(!1), t();
    } finally {
      ce = n, tl.transition = r;
    }
  }
  function Uo() {
    return ct().memoizedState;
  }
  function Sc(e, t, n) {
    var r = nn(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Vo(e)) Wo(t, n);
    else if (n = wo(e, t, n, r), n !== null) {
      var a = Ve();
      wt(n, e, r, a), Qo(n, t, r);
    }
  }
  function Ec(e, t, n) {
    var r = nn(e), a = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Vo(e)) Wo(t, a);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
        var l = t.lastRenderedState, d = i(l, n);
        if (a.hasEagerState = !0, a.eagerState = d, ht(d, l)) {
          var g = t.interleaved;
          g === null ? (a.next = a, Yi(t)) : (a.next = g.next, g.next = a), t.interleaved = a;
          return;
        }
      } catch {
      } finally {
      }
      n = wo(e, t, a, r), n !== null && (a = Ve(), wt(n, e, r, a), Qo(n, t, r));
    }
  }
  function Vo(e) {
    var t = e.alternate;
    return e === _e || t !== null && t === _e;
  }
  function Wo(e, t) {
    $r = ka = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Qo(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, ui(e, n);
    }
  }
  var Sa = { readContext: ut, useCallback: Fe, useContext: Fe, useEffect: Fe, useImperativeHandle: Fe, useInsertionEffect: Fe, useLayoutEffect: Fe, useMemo: Fe, useReducer: Fe, useRef: Fe, useState: Fe, useDebugValue: Fe, useDeferredValue: Fe, useTransition: Fe, useMutableSource: Fe, useSyncExternalStore: Fe, useId: Fe, unstable_isNewReconciler: !1 }, $c = { readContext: ut, useCallback: function(e, t) {
    return Ct().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: ut, useEffect: Do, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, _a(
      4194308,
      4,
      Bo.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return _a(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return _a(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Ct();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Ct();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Sc.bind(null, _e, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Ct();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Io, useDebugValue: ol, useDeferredValue: function(e) {
    return Ct().memoizedState = e;
  }, useTransition: function() {
    var e = Io(!1), t = e[0];
    return e = wc.bind(null, e[1]), Ct().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = _e, a = Ct();
    if (ye) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else {
      if (n = t(), Ae === null) throw Error(s(349));
      (gn & 30) !== 0 || Lo(r, t, n);
    }
    a.memoizedState = n;
    var i = { value: n, getSnapshot: t };
    return a.queue = i, Do(To.bind(
      null,
      r,
      i,
      e
    ), [e]), r.flags |= 2048, Cr(9, No.bind(null, r, i, n, t), void 0, null), n;
  }, useId: function() {
    var e = Ct(), t = Ae.identifierPrefix;
    if (ye) {
      var n = At, r = It;
      n = (r & ~(1 << 32 - gt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = xr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = _c++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, xc = {
    readContext: ut,
    useCallback: Fo,
    useContext: ut,
    useEffect: sl,
    useImperativeHandle: zo,
    useInsertionEffect: Oo,
    useLayoutEffect: qo,
    useMemo: jo,
    useReducer: il,
    useRef: Ao,
    useState: function() {
      return il(Pr);
    },
    useDebugValue: ol,
    useDeferredValue: function(e) {
      var t = ct();
      return Ho(t, Ne.memoizedState, e);
    },
    useTransition: function() {
      var e = il(Pr)[0], t = ct().memoizedState;
      return [e, t];
    },
    useMutableSource: Po,
    useSyncExternalStore: Co,
    useId: Uo,
    unstable_isNewReconciler: !1
  }, Pc = { readContext: ut, useCallback: Fo, useContext: ut, useEffect: sl, useImperativeHandle: zo, useInsertionEffect: Oo, useLayoutEffect: qo, useMemo: jo, useReducer: ll, useRef: Ao, useState: function() {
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
      t = j({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function dl(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : j({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Ea = { isMounted: function(e) {
    return (e = e._reactInternals) ? dn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = Ve(), a = nn(e), i = Ot(r, a);
    i.payload = t, n != null && (i.callback = n), t = Zt(e, i, a), t !== null && (wt(t, e, a, r), ga(t, e, a));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Ve(), a = nn(e), i = Ot(r, a);
    i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Zt(e, i, a), t !== null && (wt(t, e, a, r), ga(t, e, a));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Ve(), r = nn(e), a = Ot(n, r);
    a.tag = 2, t != null && (a.callback = t), t = Zt(e, a, r), t !== null && (wt(t, e, r, n), ga(t, e, r));
  } };
  function Go(e, t, n, r, a, i, l) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, l) : t.prototype && t.prototype.isPureReactComponent ? !fr(n, r) || !fr(a, i) : !0;
  }
  function Yo(e, t, n) {
    var r = !1, a = Yt, i = t.contextType;
    return typeof i == "object" && i !== null ? i = ut(i) : (a = Ye(t) ? cn : ze.current, r = t.contextTypes, i = (r = r != null) ? An(e, a) : Yt), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Ea, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = a, e.__reactInternalMemoizedMaskedChildContext = i), t;
  }
  function Ko(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ea.enqueueReplaceState(t, t.state, null);
  }
  function ul(e, t, n, r) {
    var a = e.stateNode;
    a.props = n, a.state = e.memoizedState, a.refs = {}, Ki(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? a.context = ut(i) : (i = Ye(t) ? cn : ze.current, a.context = An(e, i)), a.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (dl(e, t, i, n), a.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (t = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), t !== a.state && Ea.enqueueReplaceState(a, a.state, null), ha(e, n, a, r), a.state = e.memoizedState), typeof a.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Hn(e, t) {
    try {
      var n = "", r = t;
      do
        n += se(r), r = r.return;
      while (r);
      var a = n;
    } catch (i) {
      a = `
Error generating stack: ` + i.message + `
` + i.stack;
    }
    return { value: e, source: t, stack: a, digest: null };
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
  var Cc = typeof WeakMap == "function" ? WeakMap : Map;
  function Xo(e, t, n) {
    n = Ot(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Ta || (Ta = !0, Pl = r), pl(e, t);
    }, n;
  }
  function Zo(e, t, n) {
    n = Ot(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var a = t.value;
      n.payload = function() {
        return r(a);
      }, n.callback = function() {
        pl(e, t);
      };
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
      pl(e, t), typeof r != "function" && (en === null ? en = /* @__PURE__ */ new Set([this]) : en.add(this));
      var l = t.stack;
      this.componentDidCatch(t.value, { componentStack: l !== null ? l : "" });
    }), n;
  }
  function Jo(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Cc();
      var a = /* @__PURE__ */ new Set();
      r.set(t, a);
    } else a = r.get(t), a === void 0 && (a = /* @__PURE__ */ new Set(), r.set(t, a));
    a.has(n) || (a.add(n), e = jc.bind(null, e, t, n), t.then(e, e));
  }
  function ed(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function td(e, t, n, r, a) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ot(-1, 1), t.tag = 2, Zt(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = a, e);
  }
  var Lc = ie.ReactCurrentOwner, Ke = !1;
  function Ue(e, t, n, r) {
    t.child = e === null ? _o(t, null, n, r) : Bn(t, e.child, n, r);
  }
  function nd(e, t, n, r, a) {
    n = n.render;
    var i = t.ref;
    return Fn(t, a), r = rl(e, t, n, r, i, a), n = al(), e !== null && !Ke ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, qt(e, t, a)) : (ye && n && zi(t), t.flags |= 1, Ue(e, t, r, a), t.child);
  }
  function rd(e, t, n, r, a) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" && !Il(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, ad(e, t, i, r, a)) : (e = Oa(n.type, null, r, t, t.mode, a), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, (e.lanes & a) === 0) {
      var l = i.memoizedProps;
      if (n = n.compare, n = n !== null ? n : fr, n(l, r) && e.ref === t.ref) return qt(e, t, a);
    }
    return t.flags |= 1, e = an(i, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function ad(e, t, n, r, a) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (fr(i, r) && e.ref === t.ref) if (Ke = !1, t.pendingProps = r = i, (e.lanes & a) !== 0) (e.flags & 131072) !== 0 && (Ke = !0);
      else return t.lanes = e.lanes, qt(e, t, a);
    }
    return ml(e, t, n, r, a);
  }
  function id(e, t, n) {
    var r = t.pendingProps, a = r.children, i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, me(Vn, it), it |= n;
    else {
      if ((n & 1073741824) === 0) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, me(Vn, it), it |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, me(Vn, it), it |= r;
    }
    else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, me(Vn, it), it |= r;
    return Ue(e, t, a, n), t.child;
  }
  function ld(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function ml(e, t, n, r, a) {
    var i = Ye(n) ? cn : ze.current;
    return i = An(t, i), Fn(t, a), n = rl(e, t, n, r, i, a), r = al(), e !== null && !Ke ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a, qt(e, t, a)) : (ye && r && zi(t), t.flags |= 1, Ue(e, t, n, a), t.child);
  }
  function sd(e, t, n, r, a) {
    if (Ye(n)) {
      var i = !0;
      oa(t);
    } else i = !1;
    if (Fn(t, a), t.stateNode === null) xa(e, t), Yo(t, n, r), ul(t, n, r, a), r = !0;
    else if (e === null) {
      var l = t.stateNode, d = t.memoizedProps;
      l.props = d;
      var g = l.context, P = n.contextType;
      typeof P == "object" && P !== null ? P = ut(P) : (P = Ye(n) ? cn : ze.current, P = An(t, P));
      var R = n.getDerivedStateFromProps, I = typeof R == "function" || typeof l.getSnapshotBeforeUpdate == "function";
      I || typeof l.UNSAFE_componentWillReceiveProps != "function" && typeof l.componentWillReceiveProps != "function" || (d !== r || g !== P) && Ko(t, l, r, P), Xt = !1;
      var N = t.memoizedState;
      l.state = N, ha(t, r, l, a), g = t.memoizedState, d !== r || N !== g || Ge.current || Xt ? (typeof R == "function" && (dl(t, n, R, r), g = t.memoizedState), (d = Xt || Go(t, n, d, r, N, g, P)) ? (I || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount()), typeof l.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof l.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = g), l.props = r, l.state = g, l.context = P, r = d) : (typeof l.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      l = t.stateNode, So(e, t), d = t.memoizedProps, P = t.type === t.elementType ? d : bt(t.type, d), l.props = P, I = t.pendingProps, N = l.context, g = n.contextType, typeof g == "object" && g !== null ? g = ut(g) : (g = Ye(n) ? cn : ze.current, g = An(t, g));
      var q = n.getDerivedStateFromProps;
      (R = typeof q == "function" || typeof l.getSnapshotBeforeUpdate == "function") || typeof l.UNSAFE_componentWillReceiveProps != "function" && typeof l.componentWillReceiveProps != "function" || (d !== I || N !== g) && Ko(t, l, r, g), Xt = !1, N = t.memoizedState, l.state = N, ha(t, r, l, a);
      var H = t.memoizedState;
      d !== I || N !== H || Ge.current || Xt ? (typeof q == "function" && (dl(t, n, q, r), H = t.memoizedState), (P = Xt || Go(t, n, P, r, N, H, g) || !1) ? (R || typeof l.UNSAFE_componentWillUpdate != "function" && typeof l.componentWillUpdate != "function" || (typeof l.componentWillUpdate == "function" && l.componentWillUpdate(r, H, g), typeof l.UNSAFE_componentWillUpdate == "function" && l.UNSAFE_componentWillUpdate(r, H, g)), typeof l.componentDidUpdate == "function" && (t.flags |= 4), typeof l.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof l.componentDidUpdate != "function" || d === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof l.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = H), l.props = r, l.state = H, l.context = g, r = P) : (typeof l.componentDidUpdate != "function" || d === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof l.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return fl(e, t, n, r, i, a);
  }
  function fl(e, t, n, r, a, i) {
    ld(e, t);
    var l = (t.flags & 128) !== 0;
    if (!r && !l) return a && po(t, n, !1), qt(e, t, i);
    r = t.stateNode, Lc.current = t;
    var d = l && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && l ? (t.child = Bn(t, e.child, null, i), t.child = Bn(t, null, d, i)) : Ue(e, t, d, i), t.memoizedState = r.state, a && po(t, n, !0), t.child;
  }
  function od(e) {
    var t = e.stateNode;
    t.pendingContext ? uo(e, t.pendingContext, t.pendingContext !== t.context) : t.context && uo(e, t.context, !1), Xi(e, t.containerInfo);
  }
  function dd(e, t, n, r, a) {
    return qn(), Ui(a), t.flags |= 256, Ue(e, t, n, r), t.child;
  }
  var vl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function gl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function ud(e, t, n) {
    var r = t.pendingProps, a = ke.current, i = !1, l = (t.flags & 128) !== 0, d;
    if ((d = l) || (d = e !== null && e.memoizedState === null ? !1 : (a & 2) !== 0), d ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (a |= 1), me(ke, a & 1), e === null)
      return Hi(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (l = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, l = { mode: "hidden", children: l }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = l) : i = qa(l, r, 0, null), e = _n(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = gl(n), t.memoizedState = vl, e) : hl(t, l));
    if (a = e.memoizedState, a !== null && (d = a.dehydrated, d !== null)) return Nc(e, t, l, r, d, a, n);
    if (i) {
      i = r.fallback, l = t.mode, a = e.child, d = a.sibling;
      var g = { mode: "hidden", children: r.children };
      return (l & 1) === 0 && t.child !== a ? (r = t.child, r.childLanes = 0, r.pendingProps = g, t.deletions = null) : (r = an(a, g), r.subtreeFlags = a.subtreeFlags & 14680064), d !== null ? i = an(d, i) : (i = _n(i, l, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, l = e.child.memoizedState, l = l === null ? gl(n) : { baseLanes: l.baseLanes | n, cachePool: null, transitions: l.transitions }, i.memoizedState = l, i.childLanes = e.childLanes & ~n, t.memoizedState = vl, r;
    }
    return i = e.child, e = i.sibling, r = an(i, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function hl(e, t) {
    return t = qa({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function $a(e, t, n, r) {
    return r !== null && Ui(r), Bn(t, e.child, null, n), e = hl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Nc(e, t, n, r, a, i, l) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = cl(Error(s(422))), $a(e, t, l, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, a = t.mode, r = qa({ mode: "visible", children: r.children }, a, 0, null), i = _n(i, a, l, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, (t.mode & 1) !== 0 && Bn(t, e.child, null, l), t.child.memoizedState = gl(l), t.memoizedState = vl, i);
    if ((t.mode & 1) === 0) return $a(e, t, l, null);
    if (a.data === "$!") {
      if (r = a.nextSibling && a.nextSibling.dataset, r) var d = r.dgst;
      return r = d, i = Error(s(419)), r = cl(i, r, void 0), $a(e, t, l, r);
    }
    if (d = (l & e.childLanes) !== 0, Ke || d) {
      if (r = Ae, r !== null) {
        switch (l & -l) {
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
        a = (a & (r.suspendedLanes | l)) !== 0 ? 0 : a, a !== 0 && a !== i.retryLane && (i.retryLane = a, Dt(e, a), wt(r, e, a, -1));
      }
      return Rl(), r = cl(Error(s(421))), $a(e, t, l, r);
    }
    return a.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Hc.bind(null, e), a._reactRetry = t, null) : (e = i.treeContext, at = Qt(a.nextSibling), rt = t, ye = !0, yt = null, e !== null && (ot[dt++] = It, ot[dt++] = At, ot[dt++] = pn, It = e.id, At = e.overflow, pn = t), t = hl(t, r.children), t.flags |= 4096, t);
  }
  function cd(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Gi(e.return, t, n);
  }
  function yl(e, t, n, r, a) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: a } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = a);
  }
  function pd(e, t, n) {
    var r = t.pendingProps, a = r.revealOrder, i = r.tail;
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
    else switch (a) {
      case "forwards":
        for (n = t.child, a = null; n !== null; ) e = n.alternate, e !== null && ya(e) === null && (a = n), n = n.sibling;
        n = a, n === null ? (a = t.child, t.child = null) : (a = n.sibling, n.sibling = null), yl(t, !1, a, n, i);
        break;
      case "backwards":
        for (n = null, a = t.child, t.child = null; a !== null; ) {
          if (e = a.alternate, e !== null && ya(e) === null) {
            t.child = a;
            break;
          }
          e = a.sibling, a.sibling = n, n = a, a = e;
        }
        yl(t, !0, n, null, i);
        break;
      case "together":
        yl(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function xa(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function qt(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), hn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, n = an(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = an(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Tc(e, t, n) {
    switch (t.tag) {
      case 3:
        od(t), qn();
        break;
      case 5:
        xo(t);
        break;
      case 1:
        Ye(t.type) && oa(t);
        break;
      case 4:
        Xi(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, a = t.memoizedProps.value;
        me(fa, r._currentValue), r._currentValue = a;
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
        if (a = t.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), me(ke, ke.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, id(e, t, n);
    }
    return qt(e, t, n);
  }
  var md, bl, fd, vd;
  md = function(e, t) {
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
  }, fd = function(e, t, n, r) {
    var a = e.memoizedProps;
    if (a !== r) {
      e = t.stateNode, vn(Pt.current);
      var i = null;
      switch (n) {
        case "input":
          a = Ga(e, a), r = Ga(e, r), i = [];
          break;
        case "select":
          a = j({}, a, { value: void 0 }), r = j({}, r, { value: void 0 }), i = [];
          break;
        case "textarea":
          a = Xa(e, a), r = Xa(e, r), i = [];
          break;
        default:
          typeof a.onClick != "function" && typeof r.onClick == "function" && (e.onclick = ia);
      }
      Ja(n, r);
      var l;
      n = null;
      for (P in a) if (!r.hasOwnProperty(P) && a.hasOwnProperty(P) && a[P] != null) if (P === "style") {
        var d = a[P];
        for (l in d) d.hasOwnProperty(l) && (n || (n = {}), n[l] = "");
      } else P !== "dangerouslySetInnerHTML" && P !== "children" && P !== "suppressContentEditableWarning" && P !== "suppressHydrationWarning" && P !== "autoFocus" && (u.hasOwnProperty(P) ? i || (i = []) : (i = i || []).push(P, null));
      for (P in r) {
        var g = r[P];
        if (d = a != null ? a[P] : void 0, r.hasOwnProperty(P) && g !== d && (g != null || d != null)) if (P === "style") if (d) {
          for (l in d) !d.hasOwnProperty(l) || g && g.hasOwnProperty(l) || (n || (n = {}), n[l] = "");
          for (l in g) g.hasOwnProperty(l) && d[l] !== g[l] && (n || (n = {}), n[l] = g[l]);
        } else n || (i || (i = []), i.push(
          P,
          n
        )), n = g;
        else P === "dangerouslySetInnerHTML" ? (g = g ? g.__html : void 0, d = d ? d.__html : void 0, g != null && d !== g && (i = i || []).push(P, g)) : P === "children" ? typeof g != "string" && typeof g != "number" || (i = i || []).push(P, "" + g) : P !== "suppressContentEditableWarning" && P !== "suppressHydrationWarning" && (u.hasOwnProperty(P) ? (g != null && P === "onScroll" && fe("scroll", e), i || d === g || (i = [])) : (i = i || []).push(P, g));
      }
      n && (i = i || []).push("style", n);
      var P = i;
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
    if (t) for (var a = e.child; a !== null; ) n |= a.lanes | a.childLanes, r |= a.subtreeFlags & 14680064, r |= a.flags & 14680064, a.return = e, a = a.sibling;
    else for (a = e.child; a !== null; ) n |= a.lanes | a.childLanes, r |= a.subtreeFlags, r |= a.flags, a.return = e, a = a.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function Mc(e, t, n) {
    var r = t.pendingProps;
    switch (Fi(t), t.tag) {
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
        return Ye(t.type) && sa(), je(t), null;
      case 3:
        return r = t.stateNode, jn(), ve(Ge), ve(ze), el(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (pa(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, yt !== null && (Nl(yt), yt = null))), bl(e, t), je(t), null;
      case 5:
        Zi(t);
        var a = vn(Er.current);
        if (n = t.type, e !== null && t.stateNode != null) fd(e, t, n, r, a), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(s(166));
            return je(t), null;
          }
          if (e = vn(Pt.current), pa(t)) {
            r = t.stateNode, n = t.type;
            var i = t.memoizedProps;
            switch (r[xt] = t, r[br] = i, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                fe("cancel", r), fe("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                fe("load", r);
                break;
              case "video":
              case "audio":
                for (a = 0; a < gr.length; a++) fe(gr[a], r);
                break;
              case "source":
                fe("error", r);
                break;
              case "img":
              case "image":
              case "link":
                fe(
                  "error",
                  r
                ), fe("load", r);
                break;
              case "details":
                fe("toggle", r);
                break;
              case "input":
                Gl(r, i), fe("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!i.multiple }, fe("invalid", r);
                break;
              case "textarea":
                Xl(r, i), fe("invalid", r);
            }
            Ja(n, i), a = null;
            for (var l in i) if (i.hasOwnProperty(l)) {
              var d = i[l];
              l === "children" ? typeof d == "string" ? r.textContent !== d && (i.suppressHydrationWarning !== !0 && aa(r.textContent, d, e), a = ["children", d]) : typeof d == "number" && r.textContent !== "" + d && (i.suppressHydrationWarning !== !0 && aa(
                r.textContent,
                d,
                e
              ), a = ["children", "" + d]) : u.hasOwnProperty(l) && d != null && l === "onScroll" && fe("scroll", r);
            }
            switch (n) {
              case "input":
                Ar(r), Kl(r, i, !0);
                break;
              case "textarea":
                Ar(r), Jl(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = ia);
            }
            r = a, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            l = a.nodeType === 9 ? a : a.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = es(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = l.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = l.createElement(n, { is: r.is }) : (e = l.createElement(n), n === "select" && (l = e, r.multiple ? l.multiple = !0 : r.size && (l.size = r.size))) : e = l.createElementNS(e, n), e[xt] = t, e[br] = r, md(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (l = ei(n, r), n) {
                case "dialog":
                  fe("cancel", e), fe("close", e), a = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  fe("load", e), a = r;
                  break;
                case "video":
                case "audio":
                  for (a = 0; a < gr.length; a++) fe(gr[a], e);
                  a = r;
                  break;
                case "source":
                  fe("error", e), a = r;
                  break;
                case "img":
                case "image":
                case "link":
                  fe(
                    "error",
                    e
                  ), fe("load", e), a = r;
                  break;
                case "details":
                  fe("toggle", e), a = r;
                  break;
                case "input":
                  Gl(e, r), a = Ga(e, r), fe("invalid", e);
                  break;
                case "option":
                  a = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, a = j({}, r, { value: void 0 }), fe("invalid", e);
                  break;
                case "textarea":
                  Xl(e, r), a = Xa(e, r), fe("invalid", e);
                  break;
                default:
                  a = r;
              }
              Ja(n, a), d = a;
              for (i in d) if (d.hasOwnProperty(i)) {
                var g = d[i];
                i === "style" ? rs(e, g) : i === "dangerouslySetInnerHTML" ? (g = g ? g.__html : void 0, g != null && ts(e, g)) : i === "children" ? typeof g == "string" ? (n !== "textarea" || g !== "") && Xn(e, g) : typeof g == "number" && Xn(e, "" + g) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (u.hasOwnProperty(i) ? g != null && i === "onScroll" && fe("scroll", e) : g != null && F(e, i, g, l));
              }
              switch (n) {
                case "input":
                  Ar(e), Kl(e, r, !1);
                  break;
                case "textarea":
                  Ar(e), Jl(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + ue(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, i = r.value, i != null ? Sn(e, !!r.multiple, i, !1) : r.defaultValue != null && Sn(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof a.onClick == "function" && (e.onclick = ia);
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
          if (n = vn(Er.current), vn(Pt.current), pa(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[xt] = t, (i = r.nodeValue !== n) && (e = rt, e !== null)) switch (e.tag) {
              case 3:
                aa(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && aa(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            i && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[xt] = t, t.stateNode = r;
        }
        return je(t), null;
      case 13:
        if (ve(ke), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (ye && at !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) yo(), qn(), t.flags |= 98560, i = !1;
          else if (i = pa(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(s(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(s(317));
              i[xt] = t;
            } else qn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            je(t), i = !1;
          } else yt !== null && (Nl(yt), yt = null), i = !0;
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ke.current & 1) !== 0 ? Te === 0 && (Te = 3) : Rl())), t.updateQueue !== null && (t.flags |= 4), je(t), null);
      case 4:
        return jn(), bl(e, t), e === null && hr(t.stateNode.containerInfo), je(t), null;
      case 10:
        return Qi(t.type._context), je(t), null;
      case 17:
        return Ye(t.type) && sa(), je(t), null;
      case 19:
        if (ve(ke), i = t.memoizedState, i === null) return je(t), null;
        if (r = (t.flags & 128) !== 0, l = i.rendering, l === null) if (r) Lr(i, !1);
        else {
          if (Te !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (l = ya(e), l !== null) {
              for (t.flags |= 128, Lr(i, !1), r = l.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) i = n, e = r, i.flags &= 14680066, l = i.alternate, l === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = l.childLanes, i.lanes = l.lanes, i.child = l.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = l.memoizedProps, i.memoizedState = l.memoizedState, i.updateQueue = l.updateQueue, i.type = l.type, e = l.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return me(ke, ke.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          i.tail !== null && xe() > Wn && (t.flags |= 128, r = !0, Lr(i, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = ya(l), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Lr(i, !0), i.tail === null && i.tailMode === "hidden" && !l.alternate && !ye) return je(t), null;
          } else 2 * xe() - i.renderingStartTime > Wn && n !== 1073741824 && (t.flags |= 128, r = !0, Lr(i, !1), t.lanes = 4194304);
          i.isBackwards ? (l.sibling = t.child, t.child = l) : (n = i.last, n !== null ? n.sibling = l : t.child = l, i.last = l);
        }
        return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = xe(), t.sibling = null, n = ke.current, me(ke, r ? n & 1 | 2 : n & 1), t) : (je(t), null);
      case 22:
      case 23:
        return Ml(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (it & 1073741824) !== 0 && (je(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : je(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function Rc(e, t) {
    switch (Fi(t), t.tag) {
      case 1:
        return Ye(t.type) && sa(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return jn(), ve(Ge), ve(ze), el(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Zi(t), null;
      case 13:
        if (ve(ke), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          qn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ve(ke), null;
      case 4:
        return jn(), null;
      case 10:
        return Qi(t.type._context), null;
      case 22:
      case 23:
        return Ml(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Pa = !1, He = !1, Ic = typeof WeakSet == "function" ? WeakSet : Set, z = null;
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
  function Ac(e, t) {
    if (Mi = Qr, e = Qs(), Ei(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var a = r.anchorOffset, i = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, i.nodeType;
          } catch {
            n = null;
            break e;
          }
          var l = 0, d = -1, g = -1, P = 0, R = 0, I = e, N = null;
          t: for (; ; ) {
            for (var q; I !== n || a !== 0 && I.nodeType !== 3 || (d = l + a), I !== i || r !== 0 && I.nodeType !== 3 || (g = l + r), I.nodeType === 3 && (l += I.nodeValue.length), (q = I.firstChild) !== null; )
              N = I, I = q;
            for (; ; ) {
              if (I === e) break t;
              if (N === n && ++P === a && (d = l), N === i && ++R === r && (g = l), (q = I.nextSibling) !== null) break;
              I = N, N = I.parentNode;
            }
            I = q;
          }
          n = d === -1 || g === -1 ? null : { start: d, end: g };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Ri = { focusedElem: e, selectionRange: n }, Qr = !1, z = t; z !== null; ) if (t = z, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, z = e;
    else for (; z !== null; ) {
      t = z;
      try {
        var H = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (H !== null) {
              var U = H.memoizedProps, Pe = H.memoizedState, E = t.stateNode, b = E.getSnapshotBeforeUpdate(t.elementType === t.type ? U : bt(t.type, U), Pe);
              E.__reactInternalSnapshotBeforeUpdate = b;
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
      } catch (A) {
        Se(t, t.return, A);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, z = e;
        break;
      }
      z = t.return;
    }
    return H = gd, gd = !1, H;
  }
  function Nr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var a = r = r.next;
      do {
        if ((a.tag & e) === e) {
          var i = a.destroy;
          a.destroy = void 0, i !== void 0 && kl(t, n, i);
        }
        a = a.next;
      } while (a !== r);
    }
  }
  function Ca(e, t) {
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
    t !== null && (e.alternate = null, hd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[xt], delete t[br], delete t[Oi], delete t[hc], delete t[yc])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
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
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = ia));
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
        var r = qe, a = kt;
        qe = null, Jt(e, t, n), qe = r, kt = a, qe !== null && (kt ? (e = qe, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : qe.removeChild(n.stateNode));
        break;
      case 18:
        qe !== null && (kt ? (e = qe, n = n.stateNode, e.nodeType === 8 ? Di(e.parentNode, n) : e.nodeType === 1 && Di(e, n), or(e)) : Di(qe, n.stateNode));
        break;
      case 4:
        r = qe, a = kt, qe = n.stateNode.containerInfo, kt = !0, Jt(e, t, n), qe = r, kt = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!He && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          a = r = r.next;
          do {
            var i = a, l = i.destroy;
            i = i.tag, l !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && kl(n, t, l), a = a.next;
          } while (a !== r);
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
      n === null && (n = e.stateNode = new Ic()), t.forEach(function(r) {
        var a = Uc.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(a, a));
      });
    }
  }
  function _t(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var a = n[r];
      try {
        var i = e, l = t, d = l;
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
        kd(i, l, a), qe = null, kt = !1;
        var g = a.alternate;
        g !== null && (g.return = null), a.return = null;
      } catch (P) {
        Se(a, t, P);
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
            Nr(3, e, e.return), Ca(3, e);
          } catch (U) {
            Se(e, e.return, U);
          }
          try {
            Nr(5, e, e.return);
          } catch (U) {
            Se(e, e.return, U);
          }
        }
        break;
      case 1:
        _t(t, e), Lt(e), r & 512 && n !== null && Un(n, n.return);
        break;
      case 5:
        if (_t(t, e), Lt(e), r & 512 && n !== null && Un(n, n.return), e.flags & 32) {
          var a = e.stateNode;
          try {
            Xn(a, "");
          } catch (U) {
            Se(e, e.return, U);
          }
        }
        if (r & 4 && (a = e.stateNode, a != null)) {
          var i = e.memoizedProps, l = n !== null ? n.memoizedProps : i, d = e.type, g = e.updateQueue;
          if (e.updateQueue = null, g !== null) try {
            d === "input" && i.type === "radio" && i.name != null && Yl(a, i), ei(d, l);
            var P = ei(d, i);
            for (l = 0; l < g.length; l += 2) {
              var R = g[l], I = g[l + 1];
              R === "style" ? rs(a, I) : R === "dangerouslySetInnerHTML" ? ts(a, I) : R === "children" ? Xn(a, I) : F(a, R, I, P);
            }
            switch (d) {
              case "input":
                Ya(a, i);
                break;
              case "textarea":
                Zl(a, i);
                break;
              case "select":
                var N = a._wrapperState.wasMultiple;
                a._wrapperState.wasMultiple = !!i.multiple;
                var q = i.value;
                q != null ? Sn(a, !!i.multiple, q, !1) : N !== !!i.multiple && (i.defaultValue != null ? Sn(
                  a,
                  !!i.multiple,
                  i.defaultValue,
                  !0
                ) : Sn(a, !!i.multiple, i.multiple ? [] : "", !1));
            }
            a[br] = i;
          } catch (U) {
            Se(e, e.return, U);
          }
        }
        break;
      case 6:
        if (_t(t, e), Lt(e), r & 4) {
          if (e.stateNode === null) throw Error(s(162));
          a = e.stateNode, i = e.memoizedProps;
          try {
            a.nodeValue = i;
          } catch (U) {
            Se(e, e.return, U);
          }
        }
        break;
      case 3:
        if (_t(t, e), Lt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          or(t.containerInfo);
        } catch (U) {
          Se(e, e.return, U);
        }
        break;
      case 4:
        _t(t, e), Lt(e);
        break;
      case 13:
        _t(t, e), Lt(e), a = e.child, a.flags & 8192 && (i = a.memoizedState !== null, a.stateNode.isHidden = i, !i || a.alternate !== null && a.alternate.memoizedState !== null || (xl = xe())), r & 4 && _d(e);
        break;
      case 22:
        if (R = n !== null && n.memoizedState !== null, e.mode & 1 ? (He = (P = He) || R, _t(t, e), He = P) : _t(t, e), Lt(e), r & 8192) {
          if (P = e.memoizedState !== null, (e.stateNode.isHidden = P) && !R && (e.mode & 1) !== 0) for (z = e, R = e.child; R !== null; ) {
            for (I = z = R; z !== null; ) {
              switch (N = z, q = N.child, N.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Nr(4, N, N.return);
                  break;
                case 1:
                  Un(N, N.return);
                  var H = N.stateNode;
                  if (typeof H.componentWillUnmount == "function") {
                    r = N, n = N.return;
                    try {
                      t = r, H.props = t.memoizedProps, H.state = t.memoizedState, H.componentWillUnmount();
                    } catch (U) {
                      Se(r, n, U);
                    }
                  }
                  break;
                case 5:
                  Un(N, N.return);
                  break;
                case 22:
                  if (N.memoizedState !== null) {
                    $d(I);
                    continue;
                  }
              }
              q !== null ? (q.return = N, z = q) : $d(I);
            }
            R = R.sibling;
          }
          e: for (R = null, I = e; ; ) {
            if (I.tag === 5) {
              if (R === null) {
                R = I;
                try {
                  a = I.stateNode, P ? (i = a.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (d = I.stateNode, g = I.memoizedProps.style, l = g != null && g.hasOwnProperty("display") ? g.display : null, d.style.display = ns("display", l));
                } catch (U) {
                  Se(e, e.return, U);
                }
              }
            } else if (I.tag === 6) {
              if (R === null) try {
                I.stateNode.nodeValue = P ? "" : I.memoizedProps;
              } catch (U) {
                Se(e, e.return, U);
              }
            } else if ((I.tag !== 22 && I.tag !== 23 || I.memoizedState === null || I === e) && I.child !== null) {
              I.child.return = I, I = I.child;
              continue;
            }
            if (I === e) break e;
            for (; I.sibling === null; ) {
              if (I.return === null || I.return === e) break e;
              R === I && (R = null), I = I.return;
            }
            R === I && (R = null), I.sibling.return = I.return, I = I.sibling;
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
            var a = r.stateNode;
            r.flags & 32 && (Xn(a, ""), r.flags &= -33);
            var i = bd(e);
            Sl(e, i, a);
            break;
          case 3:
          case 4:
            var l = r.stateNode.containerInfo, d = bd(e);
            wl(e, d, l);
            break;
          default:
            throw Error(s(161));
        }
      } catch (g) {
        Se(e, e.return, g);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Dc(e, t, n) {
    z = e, Sd(e);
  }
  function Sd(e, t, n) {
    for (var r = (e.mode & 1) !== 0; z !== null; ) {
      var a = z, i = a.child;
      if (a.tag === 22 && r) {
        var l = a.memoizedState !== null || Pa;
        if (!l) {
          var d = a.alternate, g = d !== null && d.memoizedState !== null || He;
          d = Pa;
          var P = He;
          if (Pa = l, (He = g) && !P) for (z = a; z !== null; ) l = z, g = l.child, l.tag === 22 && l.memoizedState !== null ? xd(a) : g !== null ? (g.return = l, z = g) : xd(a);
          for (; i !== null; ) z = i, Sd(i), i = i.sibling;
          z = a, Pa = d, He = P;
        }
        Ed(e);
      } else (a.subtreeFlags & 8772) !== 0 && i !== null ? (i.return = a, z = i) : Ed(e);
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
              He || Ca(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !He) if (n === null) r.componentDidMount();
              else {
                var a = t.elementType === t.type ? n.memoizedProps : bt(t.type, n.memoizedProps);
                r.componentDidUpdate(a, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var i = t.updateQueue;
              i !== null && $o(t, i, r);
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
                var g = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    g.autoFocus && n.focus();
                    break;
                  case "img":
                    g.src && (n.src = g.src);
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
                  var R = P.memoizedState;
                  if (R !== null) {
                    var I = R.dehydrated;
                    I !== null && or(I);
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
        } catch (N) {
          Se(t, t.return, N);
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
              Ca(4, t);
            } catch (g) {
              Se(t, n, g);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var a = t.return;
              try {
                r.componentDidMount();
              } catch (g) {
                Se(t, a, g);
              }
            }
            var i = t.return;
            try {
              _l(t);
            } catch (g) {
              Se(t, i, g);
            }
            break;
          case 5:
            var l = t.return;
            try {
              _l(t);
            } catch (g) {
              Se(t, l, g);
            }
        }
      } catch (g) {
        Se(t, t.return, g);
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
  var Oc = Math.ceil, La = ie.ReactCurrentDispatcher, El = ie.ReactCurrentOwner, pt = ie.ReactCurrentBatchConfig, le = 0, Ae = null, Le = null, Be = 0, it = 0, Vn = Gt(0), Te = 0, Tr = null, hn = 0, Na = 0, $l = 0, Mr = null, Xe = null, xl = 0, Wn = 1 / 0, Bt = null, Ta = !1, Pl = null, en = null, Ma = !1, tn = null, Ra = 0, Rr = 0, Cl = null, Ia = -1, Aa = 0;
  function Ve() {
    return (le & 6) !== 0 ? xe() : Ia !== -1 ? Ia : Ia = xe();
  }
  function nn(e) {
    return (e.mode & 1) === 0 ? 1 : (le & 2) !== 0 && Be !== 0 ? Be & -Be : kc.transition !== null ? (Aa === 0 && (Aa = ys()), Aa) : (e = ce, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Ps(e.type)), e);
  }
  function wt(e, t, n, r) {
    if (50 < Rr) throw Rr = 0, Cl = null, Error(s(185));
    rr(e, n, r), ((le & 2) === 0 || e !== Ae) && (e === Ae && ((le & 2) === 0 && (Na |= n), Te === 4 && rn(e, Be)), Ze(e, r), n === 1 && le === 0 && (t.mode & 1) === 0 && (Wn = xe() + 500, da && Kt()));
  }
  function Ze(e, t) {
    var n = e.callbackNode;
    ku(e, t);
    var r = Ur(e, e === Ae ? Be : 0);
    if (r === 0) n !== null && vs(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && vs(n), t === 1) e.tag === 0 ? bc(Cd.bind(null, e)) : mo(Cd.bind(null, e)), vc(function() {
        (le & 6) === 0 && Kt();
      }), n = null;
      else {
        switch (bs(r)) {
          case 1:
            n = si;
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
    if (Ia = -1, Aa = 0, (le & 6) !== 0) throw Error(s(327));
    var n = e.callbackNode;
    if (Qn() && e.callbackNode !== n) return null;
    var r = Ur(e, e === Ae ? Be : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Da(e, r);
    else {
      t = r;
      var a = le;
      le |= 2;
      var i = Nd();
      (Ae !== e || Be !== t) && (Bt = null, Wn = xe() + 500, bn(e, t));
      do
        try {
          zc();
          break;
        } catch (d) {
          Ld(e, d);
        }
      while (!0);
      Wi(), La.current = i, le = a, Le !== null ? t = 0 : (Ae = null, Be = 0, t = Te);
    }
    if (t !== 0) {
      if (t === 2 && (a = oi(e), a !== 0 && (r = a, t = Ll(e, a))), t === 1) throw n = Tr, bn(e, 0), rn(e, r), Ze(e, xe()), n;
      if (t === 6) rn(e, r);
      else {
        if (a = e.current.alternate, (r & 30) === 0 && !qc(a) && (t = Da(e, r), t === 2 && (i = oi(e), i !== 0 && (r = i, t = Ll(e, i))), t === 1)) throw n = Tr, bn(e, 0), rn(e, r), Ze(e, xe()), n;
        switch (e.finishedWork = a, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            kn(e, Xe, Bt);
            break;
          case 3:
            if (rn(e, r), (r & 130023424) === r && (t = xl + 500 - xe(), 10 < t)) {
              if (Ur(e, 0) !== 0) break;
              if (a = e.suspendedLanes, (a & r) !== r) {
                Ve(), e.pingedLanes |= e.suspendedLanes & a;
                break;
              }
              e.timeoutHandle = Ai(kn.bind(null, e, Xe, Bt), t);
              break;
            }
            kn(e, Xe, Bt);
            break;
          case 4:
            if (rn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, a = -1; 0 < r; ) {
              var l = 31 - gt(r);
              i = 1 << l, l = t[l], l > a && (a = l), r &= ~i;
            }
            if (r = a, r = xe() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Oc(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Ai(kn.bind(null, e, Xe, Bt), r);
              break;
            }
            kn(e, Xe, Bt);
            break;
          case 5:
            kn(e, Xe, Bt);
            break;
          default:
            throw Error(s(329));
        }
      }
    }
    return Ze(e, xe()), e.callbackNode === n ? Pd.bind(null, e) : null;
  }
  function Ll(e, t) {
    var n = Mr;
    return e.current.memoizedState.isDehydrated && (bn(e, t).flags |= 256), e = Da(e, t), e !== 2 && (t = Xe, Xe = n, t !== null && Nl(t)), e;
  }
  function Nl(e) {
    Xe === null ? Xe = e : Xe.push.apply(Xe, e);
  }
  function qc(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var a = n[r], i = a.getSnapshot;
          a = a.value;
          try {
            if (!ht(i(), a)) return !1;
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
    for (t &= ~$l, t &= ~Na, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - gt(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Cd(e) {
    if ((le & 6) !== 0) throw Error(s(327));
    Qn();
    var t = Ur(e, 0);
    if ((t & 1) === 0) return Ze(e, xe()), null;
    var n = Da(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = oi(e);
      r !== 0 && (t = r, n = Ll(e, r));
    }
    if (n === 1) throw n = Tr, bn(e, 0), rn(e, t), Ze(e, xe()), n;
    if (n === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, kn(e, Xe, Bt), Ze(e, xe()), null;
  }
  function Tl(e, t) {
    var n = le;
    le |= 1;
    try {
      return e(t);
    } finally {
      le = n, le === 0 && (Wn = xe() + 500, da && Kt());
    }
  }
  function yn(e) {
    tn !== null && tn.tag === 0 && (le & 6) === 0 && Qn();
    var t = le;
    le |= 1;
    var n = pt.transition, r = ce;
    try {
      if (pt.transition = null, ce = 1, e) return e();
    } finally {
      ce = r, pt.transition = n, le = t, (le & 6) === 0 && Kt();
    }
  }
  function Ml() {
    it = Vn.current, ve(Vn);
  }
  function bn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, fc(n)), Le !== null) for (n = Le.return; n !== null; ) {
      var r = n;
      switch (Fi(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && sa();
          break;
        case 3:
          jn(), ve(Ge), ve(ze), el();
          break;
        case 5:
          Zi(r);
          break;
        case 4:
          jn();
          break;
        case 13:
          ve(ke);
          break;
        case 19:
          ve(ke);
          break;
        case 10:
          Qi(r.type._context);
          break;
        case 22:
        case 23:
          Ml();
      }
      n = n.return;
    }
    if (Ae = e, Le = e = an(e.current, null), Be = it = t, Te = 0, Tr = null, $l = Na = hn = 0, Xe = Mr = null, fn !== null) {
      for (t = 0; t < fn.length; t++) if (n = fn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var a = r.next, i = n.pending;
        if (i !== null) {
          var l = i.next;
          i.next = a, r.next = l;
        }
        n.pending = r;
      }
      fn = null;
    }
    return e;
  }
  function Ld(e, t) {
    do {
      var n = Le;
      try {
        if (Wi(), ba.current = Sa, ka) {
          for (var r = _e.memoizedState; r !== null; ) {
            var a = r.queue;
            a !== null && (a.pending = null), r = r.next;
          }
          ka = !1;
        }
        if (gn = 0, Ie = Ne = _e = null, $r = !1, xr = 0, El.current = null, n === null || n.return === null) {
          Te = 1, Tr = t, Le = null;
          break;
        }
        e: {
          var i = e, l = n.return, d = n, g = t;
          if (t = Be, d.flags |= 32768, g !== null && typeof g == "object" && typeof g.then == "function") {
            var P = g, R = d, I = R.tag;
            if ((R.mode & 1) === 0 && (I === 0 || I === 11 || I === 15)) {
              var N = R.alternate;
              N ? (R.updateQueue = N.updateQueue, R.memoizedState = N.memoizedState, R.lanes = N.lanes) : (R.updateQueue = null, R.memoizedState = null);
            }
            var q = ed(l);
            if (q !== null) {
              q.flags &= -257, td(q, l, d, i, t), q.mode & 1 && Jo(i, P, t), t = q, g = P;
              var H = t.updateQueue;
              if (H === null) {
                var U = /* @__PURE__ */ new Set();
                U.add(g), t.updateQueue = U;
              } else H.add(g);
              break e;
            } else {
              if ((t & 1) === 0) {
                Jo(i, P, t), Rl();
                break e;
              }
              g = Error(s(426));
            }
          } else if (ye && d.mode & 1) {
            var Pe = ed(l);
            if (Pe !== null) {
              (Pe.flags & 65536) === 0 && (Pe.flags |= 256), td(Pe, l, d, i, t), Ui(Hn(g, d));
              break e;
            }
          }
          i = g = Hn(g, d), Te !== 4 && (Te = 2), Mr === null ? Mr = [i] : Mr.push(i), i = l;
          do {
            switch (i.tag) {
              case 3:
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var E = Xo(i, g, t);
                Eo(i, E);
                break e;
              case 1:
                d = g;
                var b = i.type, $ = i.stateNode;
                if ((i.flags & 128) === 0 && (typeof b.getDerivedStateFromError == "function" || $ !== null && typeof $.componentDidCatch == "function" && (en === null || !en.has($)))) {
                  i.flags |= 65536, t &= -t, i.lanes |= t;
                  var A = Zo(i, d, t);
                  Eo(i, A);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        Md(n);
      } catch (W) {
        t = W, Le === n && n !== null && (Le = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Nd() {
    var e = La.current;
    return La.current = Sa, e === null ? Sa : e;
  }
  function Rl() {
    (Te === 0 || Te === 3 || Te === 2) && (Te = 4), Ae === null || (hn & 268435455) === 0 && (Na & 268435455) === 0 || rn(Ae, Be);
  }
  function Da(e, t) {
    var n = le;
    le |= 2;
    var r = Nd();
    (Ae !== e || Be !== t) && (Bt = null, bn(e, t));
    do
      try {
        Bc();
        break;
      } catch (a) {
        Ld(e, a);
      }
    while (!0);
    if (Wi(), le = n, La.current = r, Le !== null) throw Error(s(261));
    return Ae = null, Be = 0, Te;
  }
  function Bc() {
    for (; Le !== null; ) Td(Le);
  }
  function zc() {
    for (; Le !== null && !cu(); ) Td(Le);
  }
  function Td(e) {
    var t = Ad(e.alternate, e, it);
    e.memoizedProps = e.pendingProps, t === null ? Md(e) : Le = t, El.current = null;
  }
  function Md(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Mc(n, t, it), n !== null) {
          Le = n;
          return;
        }
      } else {
        if (n = Rc(n, t), n !== null) {
          n.flags &= 32767, Le = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Te = 6, Le = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Le = t;
        return;
      }
      Le = t = e;
    } while (t !== null);
    Te === 0 && (Te = 5);
  }
  function kn(e, t, n) {
    var r = ce, a = pt.transition;
    try {
      pt.transition = null, ce = 1, Fc(e, t, n, r);
    } finally {
      pt.transition = a, ce = r;
    }
    return null;
  }
  function Fc(e, t, n, r) {
    do
      Qn();
    while (tn !== null);
    if ((le & 6) !== 0) throw Error(s(327));
    n = e.finishedWork;
    var a = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(s(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (_u(e, i), e === Ae && (Le = Ae = null, Be = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Ma || (Ma = !0, Dd(zr, function() {
      return Qn(), null;
    })), i = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || i) {
      i = pt.transition, pt.transition = null;
      var l = ce;
      ce = 1;
      var d = le;
      le |= 4, El.current = null, Ac(e, n), wd(n, e), sc(Ri), Qr = !!Mi, Ri = Mi = null, e.current = n, Dc(n), pu(), le = d, ce = l, pt.transition = i;
    } else e.current = n;
    if (Ma && (Ma = !1, tn = e, Ra = a), i = e.pendingLanes, i === 0 && (en = null), vu(n.stateNode), Ze(e, xe()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) a = t[n], r(a.value, { componentStack: a.stack, digest: a.digest });
    if (Ta) throw Ta = !1, e = Pl, Pl = null, e;
    return (Ra & 1) !== 0 && e.tag !== 0 && Qn(), i = e.pendingLanes, (i & 1) !== 0 ? e === Cl ? Rr++ : (Rr = 0, Cl = e) : Rr = 0, Kt(), null;
  }
  function Qn() {
    if (tn !== null) {
      var e = bs(Ra), t = pt.transition, n = ce;
      try {
        if (pt.transition = null, ce = 16 > e ? 16 : e, tn === null) var r = !1;
        else {
          if (e = tn, tn = null, Ra = 0, (le & 6) !== 0) throw Error(s(331));
          var a = le;
          for (le |= 4, z = e.current; z !== null; ) {
            var i = z, l = i.child;
            if ((z.flags & 16) !== 0) {
              var d = i.deletions;
              if (d !== null) {
                for (var g = 0; g < d.length; g++) {
                  var P = d[g];
                  for (z = P; z !== null; ) {
                    var R = z;
                    switch (R.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Nr(8, R, i);
                    }
                    var I = R.child;
                    if (I !== null) I.return = R, z = I;
                    else for (; z !== null; ) {
                      R = z;
                      var N = R.sibling, q = R.return;
                      if (hd(R), R === P) {
                        z = null;
                        break;
                      }
                      if (N !== null) {
                        N.return = q, z = N;
                        break;
                      }
                      z = q;
                    }
                  }
                }
                var H = i.alternate;
                if (H !== null) {
                  var U = H.child;
                  if (U !== null) {
                    H.child = null;
                    do {
                      var Pe = U.sibling;
                      U.sibling = null, U = Pe;
                    } while (U !== null);
                  }
                }
                z = i;
              }
            }
            if ((i.subtreeFlags & 2064) !== 0 && l !== null) l.return = i, z = l;
            else e: for (; z !== null; ) {
              if (i = z, (i.flags & 2048) !== 0) switch (i.tag) {
                case 0:
                case 11:
                case 15:
                  Nr(9, i, i.return);
              }
              var E = i.sibling;
              if (E !== null) {
                E.return = i.return, z = E;
                break e;
              }
              z = i.return;
            }
          }
          var b = e.current;
          for (z = b; z !== null; ) {
            l = z;
            var $ = l.child;
            if ((l.subtreeFlags & 2064) !== 0 && $ !== null) $.return = l, z = $;
            else e: for (l = b; z !== null; ) {
              if (d = z, (d.flags & 2048) !== 0) try {
                switch (d.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Ca(9, d);
                }
              } catch (W) {
                Se(d, d.return, W);
              }
              if (d === l) {
                z = null;
                break e;
              }
              var A = d.sibling;
              if (A !== null) {
                A.return = d.return, z = A;
                break e;
              }
              z = d.return;
            }
          }
          if (le = a, Kt(), $t && typeof $t.onPostCommitFiberRoot == "function") try {
            $t.onPostCommitFiberRoot(Fr, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        ce = n, pt.transition = t;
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
  function jc(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Ve(), e.pingedLanes |= e.suspendedLanes & n, Ae === e && (Be & n) === n && (Te === 4 || Te === 3 && (Be & 130023424) === Be && 500 > xe() - xl ? bn(e, 0) : $l |= n), Ze(e, t);
  }
  function Id(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Hr, Hr <<= 1, (Hr & 130023424) === 0 && (Hr = 4194304)));
    var n = Ve();
    e = Dt(e, t), e !== null && (rr(e, t, n), Ze(e, n));
  }
  function Hc(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Id(e, n);
  }
  function Uc(e, t) {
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
        throw Error(s(314));
    }
    r !== null && r.delete(t), Id(e, n);
  }
  var Ad;
  Ad = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Ge.current) Ke = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Ke = !1, Tc(e, t, n);
      Ke = (e.flags & 131072) !== 0;
    }
    else Ke = !1, ye && (t.flags & 1048576) !== 0 && fo(t, ca, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        xa(e, t), e = t.pendingProps;
        var a = An(t, ze.current);
        Fn(t, n), a = rl(null, t, r, e, a, n);
        var i = al();
        return t.flags |= 1, typeof a == "object" && a !== null && typeof a.render == "function" && a.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ye(r) ? (i = !0, oa(t)) : i = !1, t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, Ki(t), a.updater = Ea, t.stateNode = a, a._reactInternals = t, ul(t, r, e, n), t = fl(null, t, r, !0, i, n)) : (t.tag = 0, ye && i && zi(t), Ue(null, t, a, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (xa(e, t), e = t.pendingProps, a = r._init, r = a(r._payload), t.type = r, a = t.tag = Wc(r), e = bt(r, e), a) {
            case 0:
              t = ml(null, t, r, e, n);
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
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : bt(r, a), ml(e, t, r, a, n);
      case 1:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : bt(r, a), sd(e, t, r, a, n);
      case 3:
        e: {
          if (od(t), e === null) throw Error(s(387));
          r = t.pendingProps, i = t.memoizedState, a = i.element, So(e, t), ha(t, r, null, n);
          var l = t.memoizedState;
          if (r = l.element, i.isDehydrated) if (i = { element: r, isDehydrated: !1, cache: l.cache, pendingSuspenseBoundaries: l.pendingSuspenseBoundaries, transitions: l.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
            a = Hn(Error(s(423)), t), t = dd(e, t, r, n, a);
            break e;
          } else if (r !== a) {
            a = Hn(Error(s(424)), t), t = dd(e, t, r, n, a);
            break e;
          } else for (at = Qt(t.stateNode.containerInfo.firstChild), rt = t, ye = !0, yt = null, n = _o(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (qn(), r === a) {
              t = qt(e, t, n);
              break e;
            }
            Ue(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return xo(t), e === null && Hi(t), r = t.type, a = t.pendingProps, i = e !== null ? e.memoizedProps : null, l = a.children, Ii(r, a) ? l = null : i !== null && Ii(r, i) && (t.flags |= 32), ld(e, t), Ue(e, t, l, n), t.child;
      case 6:
        return e === null && Hi(t), null;
      case 13:
        return ud(e, t, n);
      case 4:
        return Xi(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Bn(t, null, r, n) : Ue(e, t, r, n), t.child;
      case 11:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : bt(r, a), nd(e, t, r, a, n);
      case 7:
        return Ue(e, t, t.pendingProps, n), t.child;
      case 8:
        return Ue(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Ue(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, a = t.pendingProps, i = t.memoizedProps, l = a.value, me(fa, r._currentValue), r._currentValue = l, i !== null) if (ht(i.value, l)) {
            if (i.children === a.children && !Ge.current) {
              t = qt(e, t, n);
              break e;
            }
          } else for (i = t.child, i !== null && (i.return = t); i !== null; ) {
            var d = i.dependencies;
            if (d !== null) {
              l = i.child;
              for (var g = d.firstContext; g !== null; ) {
                if (g.context === r) {
                  if (i.tag === 1) {
                    g = Ot(-1, n & -n), g.tag = 2;
                    var P = i.updateQueue;
                    if (P !== null) {
                      P = P.shared;
                      var R = P.pending;
                      R === null ? g.next = g : (g.next = R.next, R.next = g), P.pending = g;
                    }
                  }
                  i.lanes |= n, g = i.alternate, g !== null && (g.lanes |= n), Gi(
                    i.return,
                    n,
                    t
                  ), d.lanes |= n;
                  break;
                }
                g = g.next;
              }
            } else if (i.tag === 10) l = i.type === t.type ? null : i.child;
            else if (i.tag === 18) {
              if (l = i.return, l === null) throw Error(s(341));
              l.lanes |= n, d = l.alternate, d !== null && (d.lanes |= n), Gi(l, n, t), l = i.sibling;
            } else l = i.child;
            if (l !== null) l.return = i;
            else for (l = i; l !== null; ) {
              if (l === t) {
                l = null;
                break;
              }
              if (i = l.sibling, i !== null) {
                i.return = l.return, l = i;
                break;
              }
              l = l.return;
            }
            i = l;
          }
          Ue(e, t, a.children, n), t = t.child;
        }
        return t;
      case 9:
        return a = t.type, r = t.pendingProps.children, Fn(t, n), a = ut(a), r = r(a), t.flags |= 1, Ue(e, t, r, n), t.child;
      case 14:
        return r = t.type, a = bt(r, t.pendingProps), a = bt(r.type, a), rd(e, t, r, a, n);
      case 15:
        return ad(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, a = t.pendingProps, a = t.elementType === r ? a : bt(r, a), xa(e, t), t.tag = 1, Ye(r) ? (e = !0, oa(t)) : e = !1, Fn(t, n), Yo(t, r, a), ul(t, r, a, n), fl(null, t, r, !0, e, n);
      case 19:
        return pd(e, t, n);
      case 22:
        return id(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function Dd(e, t) {
    return fs(e, t);
  }
  function Vc(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function mt(e, t, n, r) {
    return new Vc(e, t, n, r);
  }
  function Il(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Wc(e) {
    if (typeof e == "function") return Il(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === St) return 11;
      if (e === Et) return 14;
    }
    return 2;
  }
  function an(e, t) {
    var n = e.alternate;
    return n === null ? (n = mt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Oa(e, t, n, r, a, i) {
    var l = 2;
    if (r = e, typeof e == "function") Il(e) && (l = 1);
    else if (typeof e == "string") l = 5;
    else e: switch (e) {
      case We:
        return _n(n.children, a, i, t);
      case st:
        l = 8, a |= 8;
        break;
      case zt:
        return e = mt(12, n, t, a | 2), e.elementType = zt, e.lanes = i, e;
      case et:
        return e = mt(13, n, t, a), e.elementType = et, e.lanes = i, e;
      case vt:
        return e = mt(19, n, t, a), e.elementType = vt, e.lanes = i, e;
      case we:
        return qa(n, a, i, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case Tt:
            l = 10;
            break e;
          case on:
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
    return t = mt(l, n, t, a), t.elementType = e, t.type = r, t.lanes = i, t;
  }
  function _n(e, t, n, r) {
    return e = mt(7, e, r, t), e.lanes = n, e;
  }
  function qa(e, t, n, r) {
    return e = mt(22, e, r, t), e.elementType = we, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Al(e, t, n) {
    return e = mt(6, e, null, t), e.lanes = n, e;
  }
  function Dl(e, t, n) {
    return t = mt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Qc(e, t, n, r, a) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = di(0), this.expirationTimes = di(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = di(0), this.identifierPrefix = r, this.onRecoverableError = a, this.mutableSourceEagerHydrationData = null;
  }
  function Ol(e, t, n, r, a, i, l, d, g) {
    return e = new Qc(e, t, n, d, g), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = mt(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ki(i), e;
  }
  function Gc(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: be, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Od(e) {
    if (!e) return Yt;
    e = e._reactInternals;
    e: {
      if (dn(e) !== e || e.tag !== 1) throw Error(s(170));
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
  function qd(e, t, n, r, a, i, l, d, g) {
    return e = Ol(n, r, !0, e, a, i, l, d, g), e.context = Od(null), n = e.current, r = Ve(), a = nn(n), i = Ot(r, a), i.callback = t ?? null, Zt(n, i, a), e.current.lanes = a, rr(e, a, r), Ze(e, r), e;
  }
  function Ba(e, t, n, r) {
    var a = t.current, i = Ve(), l = nn(a);
    return n = Od(n), t.context === null ? t.context = n : t.pendingContext = n, t = Ot(i, l), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Zt(a, t, l), e !== null && (wt(e, a, l, i), ga(e, a, l)), l;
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
  function Bd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ql(e, t) {
    Bd(e, t), (e = e.alternate) && Bd(e, t);
  }
  function Yc() {
    return null;
  }
  var zd = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Bl(e) {
    this._internalRoot = e;
  }
  Fa.prototype.render = Bl.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    Ba(e, t, null, null);
  }, Fa.prototype.unmount = Bl.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      yn(function() {
        Ba(null, e, null, null);
      }), t[Mt] = null;
    }
  };
  function Fa(e) {
    this._internalRoot = e;
  }
  Fa.prototype.unstable_scheduleHydration = function(e) {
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
  function ja(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Fd() {
  }
  function Kc(e, t, n, r, a) {
    if (a) {
      if (typeof r == "function") {
        var i = r;
        r = function() {
          var P = za(l);
          i.call(P);
        };
      }
      var l = qd(t, r, e, 0, null, !1, !1, "", Fd);
      return e._reactRootContainer = l, e[Mt] = l.current, hr(e.nodeType === 8 ? e.parentNode : e), yn(), l;
    }
    for (; a = e.lastChild; ) e.removeChild(a);
    if (typeof r == "function") {
      var d = r;
      r = function() {
        var P = za(g);
        d.call(P);
      };
    }
    var g = Ol(e, 0, !1, null, null, !1, !1, "", Fd);
    return e._reactRootContainer = g, e[Mt] = g.current, hr(e.nodeType === 8 ? e.parentNode : e), yn(function() {
      Ba(t, g, n, r);
    }), g;
  }
  function Ha(e, t, n, r, a) {
    var i = n._reactRootContainer;
    if (i) {
      var l = i;
      if (typeof a == "function") {
        var d = a;
        a = function() {
          var g = za(l);
          d.call(g);
        };
      }
      Ba(t, l, e, a);
    } else l = Kc(n, t, e, a, r);
    return za(l);
  }
  ks = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = nr(t.pendingLanes);
          n !== 0 && (ui(t, n | 1), Ze(t, xe()), (le & 6) === 0 && (Wn = xe() + 500, Kt()));
        }
        break;
      case 13:
        yn(function() {
          var r = Dt(e, 1);
          if (r !== null) {
            var a = Ve();
            wt(r, e, 1, a);
          }
        }), ql(e, 1);
    }
  }, ci = function(e) {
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
    return ce;
  }, Ss = function(e, t) {
    var n = ce;
    try {
      return ce = e, t();
    } finally {
      ce = n;
    }
  }, ri = function(e, t, n) {
    switch (t) {
      case "input":
        if (Ya(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var a = la(r);
              if (!a) throw Error(s(90));
              Ql(r), Ya(r, a);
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
  }, ss = Tl, os = yn;
  var Xc = { usingClientEntryPoint: !1, Events: [kr, Rn, la, is, ls, Tl] }, Ir = { findFiberByHostInstance: un, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Zc = { bundleType: Ir.bundleType, version: Ir.version, rendererPackageName: Ir.rendererPackageName, rendererConfig: Ir.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ie.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = ps(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Ir.findFiberByHostInstance || Yc, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ua = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ua.isDisabled && Ua.supportsFiber) try {
      Fr = Ua.inject(Zc), $t = Ua;
    } catch {
    }
  }
  return Je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Xc, Je.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!zl(t)) throw Error(s(200));
    return Gc(e, t, null, n);
  }, Je.createRoot = function(e, t) {
    if (!zl(e)) throw Error(s(299));
    var n = !1, r = "", a = zd;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (a = t.onRecoverableError)), t = Ol(e, 1, !1, null, null, n, !1, r, a), e[Mt] = t.current, hr(e.nodeType === 8 ? e.parentNode : e), new Bl(t);
  }, Je.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = ps(t), e = e === null ? null : e.stateNode, e;
  }, Je.flushSync = function(e) {
    return yn(e);
  }, Je.hydrate = function(e, t, n) {
    if (!ja(t)) throw Error(s(200));
    return Ha(null, e, t, !0, n);
  }, Je.hydrateRoot = function(e, t, n) {
    if (!zl(e)) throw Error(s(405));
    var r = n != null && n.hydratedSources || null, a = !1, i = "", l = zd;
    if (n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (l = n.onRecoverableError)), t = qd(t, null, e, 1, n ?? null, a, !1, i, l), e[Mt] = t.current, hr(e), r) for (e = 0; e < r.length; e++) n = r[e], a = n._getVersion, a = a(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, a] : t.mutableSourceEagerHydrationData.push(
      n,
      a
    );
    return new Fa(t);
  }, Je.render = function(e, t, n) {
    if (!ja(t)) throw Error(s(200));
    return Ha(null, e, t, !1, n);
  }, Je.unmountComponentAtNode = function(e) {
    if (!ja(e)) throw Error(s(40));
    return e._reactRootContainer ? (yn(function() {
      Ha(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Mt] = null;
      });
    }), !0) : !1;
  }, Je.unstable_batchedUpdates = Tl, Je.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!ja(n)) throw Error(s(200));
    if (e == null || e._reactInternals === void 0) throw Error(s(38));
    return Ha(e, t, n, !1, r);
  }, Je.version = "18.3.1-next-f1338f8080-20240426", Je;
}
var Qd;
function ip() {
  if (Qd) return jl.exports;
  Qd = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (y) {
        console.error(y);
      }
  }
  return c(), jl.exports = ap(), jl.exports;
}
var Gd;
function lp() {
  if (Gd) return Va;
  Gd = 1;
  var c = ip();
  return Va.createRoot = c.createRoot, Va.hydrateRoot = c.hydrateRoot, Va;
}
var sp = lp();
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
async function D(c, y = {}) {
  const s = {
    credentials: "same-origin",
    headers: {},
    ...y
  };
  s.body && !(s.body instanceof FormData) && (s.headers["Content-Type"] = "application/json", typeof s.body != "string" && (s.body = JSON.stringify(s.body)));
  const S = await fetch(c, s), u = S.headers.get("content-type") || "";
  let f = null;
  if (u.includes("application/json") ? f = await S.json() : S.ok || (f = { detail: await S.text() }), !S.ok) {
    const p = op(f, S.status), h = new Error(p);
    throw h.status = S.status, h.data = f, h;
  }
  return f;
}
function op(c, y) {
  return c ? typeof c.detail == "string" ? c.detail : Array.isArray(c.detail) ? c.detail.map((s) => {
    const S = Array.isArray(s.loc) ? s.loc.slice(1).join(".") : "";
    return S ? `${S}: ${s.msg}` : s.msg;
  }).join(" | ") : `Request failed (HTTP ${y})` : `Request failed (HTTP ${y})`;
}
async function wn(c, y, s = null, S = null) {
  const u = new FormData();
  return u.append("file", c), u.append("visibility", y), s && u.append("access_scope_type", s), S && u.append("access_scope_id", String(S)), D("/api/files/upload", { method: "POST", body: u });
}
async function sn() {
  try {
    const c = await D("/api/orders/settings/public");
    Q.publicSettings = c;
  } catch {
  }
  try {
    const c = await D("/api/auth/me");
    Q.user = c.user, Q.profiles = c.profiles || {}, Q.verifications = c.verifications || [], Q.unreadNotifications = c.unread_notifications || 0;
  } catch {
    Q.user = null, Q.profiles = {}, Q.verifications = [], Q.unreadNotifications = 0;
  }
}
function Re(...c) {
  return !Q.user || !Array.isArray(Q.user.roles) ? !1 : c.some((y) => Q.user.roles.includes(y));
}
const dp = {
  identity_verified: "Identity verified",
  vehicle_documents_reviewed: "Vehicle documents reviewed",
  ownership_evidence_reviewed: "Ownership evidence reviewed",
  business_verified: "Business verified",
  address_reviewed: "Address reviewed",
  authorized_dealer: "Authorized dealer"
}, eu = "autosphere_favorites_v1";
function tu() {
  try {
    const c = localStorage.getItem(eu), y = c ? JSON.parse(c) : [];
    return Array.isArray(y) ? y.map(Number) : [];
  } catch {
    return [];
  }
}
function up(c) {
  const y = Number(c), s = new Set(tu());
  let S = !1;
  s.has(y) ? s.delete(y) : (s.add(y), S = !0);
  try {
    localStorage.setItem(eu, JSON.stringify([...s]));
  } catch {
  }
  return S;
}
function o(c) {
  return c == null ? "" : String(c).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function Vl(c, y = "") {
  const s = String(c ?? ""), S = String(y || "").trim();
  if (!S) return o(s);
  const u = s.toLowerCase().indexOf(S.toLowerCase());
  if (u === -1) return o(s);
  const f = s.slice(0, u), p = s.slice(u, u + S.length), h = s.slice(u + S.length);
  return `${o(f)}<mark class="hs-mark">${o(p)}</mark>${o(h)}`;
}
function te(c) {
  return c == null || Number.isNaN(Number(c)) ? "—" : "₹" + Number(c).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}
function Nt(c) {
  return c == null ? "—" : Number(c).toLocaleString("en-IN") + " km";
}
function lt(c) {
  return c ? String(c).slice(0, 10) : "—";
}
function ge(c, y = "info", s = "•") {
  return `<span class="badge badge-${o(y)}"><span aria-hidden="true">${o(s)}</span> ${o(c)}</span>`;
}
function $e(c) {
  const y = String(c || "").toLowerCase();
  return y === "confirmed_fit" ? ge(y.replaceAll("_", " "), "accent", "✓") : ["approved", "completed", "confirmed_simulated", "simulated_paid", "simulated_settled", "buy", "good", "valid", "accepted", "resolved"].includes(y) ? ge(y.replaceAll("_", " "), "success", "✓") : ["pending_review", "pending", "due_soon", "negotiate", "fair", "attention", "possible_match", "quoted", "countered", "in_progress", "assigned", "partner_accepted", "scheduled", "submitted", "reopened"].includes(y) ? ge(y.replaceAll("_", " "), "warn", "◐") : ["rejected", "avoid", "overdue", "expired", "expiring_soon", "critical", "cancelled", "partner_rejected", "blocked", "revoked", "attention_required", "revision_required"].includes(y) ? ge(y.replaceAll("_", " "), "danger", "!") : ge(y.replaceAll("_", " "), "info", "•");
}
function nu(c = []) {
  return !c || c.length === 0 ? ge("No verified badges yet", "warn", "○") : c.map((y) => ge(dp[y] || y.replaceAll("_", " "), "accent", "✓")).join(" ");
}
function ru(c) {
  return c === "bike" ? `
      <svg width="160" height="86" viewBox="0 0 120 72" fill="none" aria-hidden="true">
        <circle cx="28" cy="50" r="14" stroke="var(--muted)" stroke-width="3.2"/>
        <circle cx="92" cy="50" r="14" stroke="var(--muted)" stroke-width="3.2"/>
        <path d="M28 50L48 28H72L92 50M54 28L46 18H36M72 28L78 18H88" stroke="var(--accent)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>` : `
    <svg width="180" height="86" viewBox="0 0 136 72" fill="none" aria-hidden="true">
      <path d="M18 44L30 24C33 20 38 18 44 18H88C94 18 99 20 103 25L116 40L122 44V52H110H26H16V46L18 44Z" stroke="var(--accent)" stroke-width="2.8" fill="var(--surface-alt)"/>
      <circle cx="38" cy="52" r="10" fill="var(--bg)" stroke="var(--muted)" stroke-width="3.2"/>
      <circle cx="98" cy="52" r="10" fill="var(--bg)" stroke="var(--muted)" stroke-width="3.2"/>
    </svg>`;
}
function Yn(c, y = {}) {
  var v, L, V;
  const { highlightQuery: s = "", extraClass: S = "" } = y, u = c.vehicle, f = c.gallery && c.gallery.length ? `<img src="${o(c.gallery[0].url)}" alt="${o(u.year + " " + u.make + " " + u.model)}" loading="lazy" />` : ru(u.category), h = tu().includes(Number(c.id)), k = ((v = c.seller) == null ? void 0 : v.verified_badges) || [], x = k.length ? `${k.length} verified check${k.length > 1 ? "s" : ""}` : ((L = c.seller) == null ? void 0 : L.seller_type) === "dealer" ? "Dealer listing" : "Private owner", m = c.approved_inspection ? `<span class="badge-360 is-ppi" title="Approved PPI Report">✓ PPI ${o(c.approved_inspection.recommendation)}</span>` : "", C = c.is_demo ? '<span class="badge-360 is-demo">DEMO</span>' : "";
  return `
    <article class="other-card ${o(S)}" data-listing-id="${c.id}">
      <div class="other-photo">${f}</div>
      <div class="other-body essai-carte">
        <div class="essai-tete">
          <div class="essai-titre">
            <h3>
              <a class="card-link" href="/listings/${c.id}" data-link>
                ${Vl(`${u.make} ${u.model}`, s)}
              </a>
            </h3>
            <p class="essai-lieu">
              <span>${Vl(u.city || "India", s)}${u.variant ? ` · ${Vl(u.variant, s)}` : ""}</span>
              ${m}
              ${C}
            </p>
          </div>
          <div class="card-actions">
            <button
              type="button"
              class="card-act card-signet"
              data-fav-id="${c.id}"
              aria-label="Save to favorites"
              aria-pressed="${h ? "true" : "false"}"
              title="${h ? "Saved" : "Save vehicle"}"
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
            <div><dd>${o(x)}</dd><dt>Verification</dt></div>
          </dl>

          <div class="essai-pied">
            <div>
              <p class="other-price">${te(c.asking_price)}</p>
              <span class="small-text muted">${c.negotiable ? "Negotiable" : "Fixed price"} · ${o(((V = c.seller) == null ? void 0 : V.display_name) || "Seller")}</span>
            </div>
            <a class="card-contact" href="/listings/${c.id}" data-link>Inspect</a>
          </div>
        </div>
      </div>
    </article>`;
}
function cp(c) {
  return c ? Yn(c, { extraClass: "une-card" }) : "";
}
function Gn(c) {
  c && c.querySelectorAll("[data-fav-id]").forEach((y) => {
    y.addEventListener("click", (s) => {
      s.preventDefault(), s.stopPropagation();
      const S = up(y.dataset.favId);
      y.setAttribute("aria-pressed", S ? "true" : "false"), y.title = S ? "Saved" : "Save vehicle", T(S ? "Added to saved vehicles." : "Removed from saved vehicles.", "info");
    });
  });
}
function pp(c = "car", y = "") {
  const s = [
    { id: "engine", label: "Engine", x: 65, y: 55, w: 72, h: 42 },
    { id: "filters_fluids", label: "Filters & Fluids", x: 148, y: 55, w: 86, h: 42 },
    { id: "transmission", label: "Transmission", x: 245, y: 55, w: 85, h: 42 },
    { id: "brakes", label: "Brakes", x: 65, y: 112, w: 78, h: 42 },
    { id: "suspension", label: "Suspension", x: 155, y: 112, w: 86, h: 42 },
    { id: "electrical", label: "Electrical", x: 252, y: 112, w: 78, h: 42 },
    { id: "body", label: "Body & Exterior", x: 342, y: 82, w: 92, h: 46 }
  ], S = c === "bike" ? "Interactive Motorcycle System Explorer" : "Interactive Car System Explorer", u = s.map((f) => {
    const p = y === f.id;
    return `
        <g class="diagram-zone ${p ? "active" : ""}" data-zone="${f.id}" tabindex="0" role="button" aria-label="Filter ${f.label} parts">
          <rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" rx="8"
                fill="${p ? "var(--accent)" : "var(--surface)"}"
                stroke="${p ? "var(--accent)" : "var(--border-strong)"}" stroke-width="${p ? "2" : "1.2"}"/>
          <text x="${f.x + f.w / 2}" y="${f.y + f.h / 2 + 4}" text-anchor="middle" font-size="11" font-weight="500" fill="${p ? "#ffffff" : "var(--ink)"}">${f.label}</text>
        </g>`;
  }).join("");
  return `
    <div class="diagram-box">
      <div class="flex-between" style="margin-bottom:10px;">
        <strong style="color:var(--heading-ink);">${o(S)}</strong>
        <button type="button" class="btn btn-ghost btn-sm" data-zone="">Clear zone filter</button>
      </div>
      <svg viewBox="0 0 460 180" width="100%" style="max-height:205px;display:block;background:var(--bg);border-radius:10px;border:1px solid var(--border);" role="img" aria-label="${o(S)}">
        <rect x="20" y="25" width="420" height="140" rx="22" fill="var(--surface-alt)" stroke="var(--border-strong)" stroke-dasharray="5 4"/>
        <text x="230" y="42" text-anchor="middle" font-size="10.5" letter-spacing="1.2" fill="var(--muted)">${c === "bike" ? "2-WHEELER SYSTEM ZONES (CLICK TO FILTER)" : "4-WHEELER SYSTEM ZONES (CLICK TO FILTER)"}</text>
        ${u}
      </svg>
    </div>`;
}
function mp(c = {}) {
  const y = Object.entries(c);
  if (!y.length)
    return '<p class="small-text muted">No expense records logged yet to chart.</p>';
  const s = Math.max(...y.map(([, f]) => Number(f)), 1), S = y.map(([f, p], h) => {
    const k = h * 32 + 12, x = Math.max(10, Math.round(Number(p) / s * 210));
    return `
        <text x="4" y="${k + 14}" font-size="11" fill="var(--muted)" font-weight="500">${o(f.toUpperCase())}</text>
        <rect x="108" y="${k}" width="${x}" height="18" rx="4" fill="var(--accent)"/>
        <text x="${116 + x}" y="${k + 13}" font-size="11" fill="var(--ink)" font-weight="500">${o(te(p))}</text>`;
  }).join("");
  return `<svg viewBox="0 0 420 ${y.length * 32 + 18}" width="100%" role="img" aria-label="Ownership expense breakdown chart">${S}</svg>`;
}
function T(c, y = "info") {
  const s = document.getElementById("toast-region");
  if (!s) return;
  const S = document.createElement("div");
  S.className = `toast ${y}`, S.textContent = c, s.appendChild(S), setTimeout(() => {
    S.remove();
  }, 4200);
}
function Oe(c, y, s = null) {
  const S = document.getElementById("modal-root"), u = document.getElementById("modal-title"), f = document.getElementById("modal-body");
  !S || !u || !f || (u.textContent = c, f.innerHTML = y, S.classList.remove("hidden"), s && s(f));
}
function Me() {
  const c = document.getElementById("modal-root");
  c && c.classList.add("hidden");
}
function ft(c, y, s = "") {
  return `
    <div class="state-box">
      <h3 class="h3">${o(c)}</h3>
      <p class="muted">${o(y)}</p>
      ${s}
    </div>`;
}
function Qa(c) {
  return `
    <div class="alert alert-danger">
      <h2 class="h3">Permission Denied</h2>
      <p>Your account does not currently have access to this workspace (requires: <strong>${o(c)}</strong>).</p>
      <a href="/account" data-link class="btn btn-secondary btn-sm">Go to Account</a>
    </div>`;
}
function Yd(c) {
  try {
    const y = JSON.parse(c || "[]");
    return Array.isArray(y) ? y : [];
  } catch {
    return [];
  }
}
async function Wa(c, y) {
  if (!Q.user) {
    let h = "";
    try {
      const k = await D("/api/auth/demo-accounts");
      k.enabled && k.accounts.length && (h = `
          <div class="card section-block">
            <div class="flex-between">
              <h2 class="h3">Seeded Demo Prototype Accounts (Click Email to Pre-fill)</h2>
              ${ge("DEMO METADATA ONLY", "demo", "◈")}
            </div>
            <p class="small-text muted">Passwords are never embedded in source code; use the local password configured when running <code>scripts/seed_demo.py</code>.</p>
            <div class="flex-row" style="margin-top:8px;">
              ${k.accounts.map(
        (x) => `<button type="button" class="btn btn-secondary btn-sm demo-fill-btn" data-email="${o(x.email)}">
                    ${o(x.full_name)} (${o(x.roles.join(", "))})
                  </button>`
      ).join("")}
            </div>
          </div>`);
    } catch {
      h = "";
    }
    c.innerHTML = `
      <div class="page-header-editorial">
        <div>
          <span class="eyebrow-label"><span class="status-dot"></span> Identity &amp; Role Access</span>
          <h1 class="h1" style="margin-top:10px;">Account Sign In or Registration</h1>
          <p class="muted">Access your garage, inspection bookings, reverse auctions, messages, and role dashboards.</p>
        </div>
      </div>
      ${h}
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
          <div class="field full"><button type="submit" class="btn btn-primary">Register Account</button></div>
        </form>
      </div>
    `, c.querySelectorAll(".demo-fill-btn").forEach((k) => {
      k.addEventListener("click", () => {
        document.getElementById("login-email").value = k.dataset.email, document.getElementById("login-pass").focus();
      });
    }), document.getElementById("login-form").addEventListener("submit", async (k) => {
      k.preventDefault();
      const x = new FormData(k.target);
      try {
        await D("/api/auth/login", {
          method: "POST",
          body: { email: x.get("email"), password: x.get("password") }
        }), await sn(), y(), T("Signed in successfully!", "success"), window.appNavigate("/account");
      } catch (m) {
        T(m.message, "error");
      }
    }), document.getElementById("register-form").addEventListener("submit", async (k) => {
      k.preventDefault();
      const x = new FormData(k.target);
      try {
        await D("/api/auth/register", {
          method: "POST",
          body: {
            full_name: x.get("full_name"),
            email: x.get("email"),
            password: x.get("password"),
            role: x.get("role"),
            city: x.get("city") || null,
            state: x.get("state") || null,
            phone: x.get("phone") || null
          }
        }), await sn(), y(), T("Account created and signed in!", "success"), window.appNavigate("/account");
      } catch (m) {
        T(m.message, "error");
      }
    });
    return;
  }
  const s = Q.user, S = Q.profiles.garage_partner, u = Q.profiles.dealer;
  let f = [], p = [];
  try {
    const [h, k] = await Promise.all([
      D("/api/orders"),
      D("/api/auth/notifications")
    ]);
    f = h.orders || [], p = k.notifications || [];
  } catch {
  }
  c.innerHTML = `
    <div class="flex-between section-block">
      <div>
        <h1 class="h1">${o(s.full_name)}</h1>
        <p class="muted">${o(s.email)} • Roles: ${s.roles.map((h) => ge(h, "info", "•")).join(" ")}</p>
        <div class="flex-row">${nu(s.verified_badges)}</div>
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
        ${S ? `
          <div class="field"><label>Workshop Name</label><input name="workshop_name" value="${o(S.workshop_name)}" /></div>
          <div class="field">
            <label>Availability</label>
            <select name="availability_status">
              <option value="available" ${S.availability_status === "available" ? "selected" : ""}>Available</option>
              <option value="busy" ${S.availability_status === "busy" ? "selected" : ""}>Busy</option>
              <option value="unavailable" ${S.availability_status === "unavailable" ? "selected" : ""}>Unavailable</option>
            </select>
          </div>
          <div class="field"><label>Capabilities (comma-separated)</label><input name="capabilities" value="${o(Yd(S.capabilities_json).join(", "))}" /></div>
          <div class="field"><label>Service Areas (comma-separated)</label><input name="service_areas" value="${o(Yd(S.service_areas_json).join(", "))}" /></div>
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
          ${Q.verifications.map((h) => `<div class="small-text">${o(h.badge_type)} — ${$e(h.status)} ${h.review_notes ? `(${o(h.review_notes)})` : ""}</div>`).join("") || '<p class="small-text muted">None submitted yet.</p>'}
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
    (h) => `
                  <tr>
                    <td>#${h.id} • ${o(h.item_summary)}</td>
                    <td>${o(h.order_type)}</td>
                    <td class="tabular">${te(h.total_amount)}</td>
                    <td>${$e(h.order_status)}</td>
                    <td class="mono-tag">${o(h.payment_record ? h.payment_record.simulated_ref : "—")}</td>
                  </tr>`
  ).join("")}
              </tbody>
            </table>
          </div>` : '<p class="small-text muted">No orders recorded yet.</p>'}
      </div>

      <div class="card">
        <h2 class="h3">Notifications (${Q.unreadNotifications} unread)</h2>
        ${p.length ? `
          <div class="stack">
            ${p.slice(0, 10).map(
    (h) => `
              <div class="flex-between" style="border-top:1px solid var(--border);padding-top:6px;">
                <div>
                  <strong>${o(h.title)}</strong>
                  <div class="small-text muted">${o(h.body)} • ${lt(h.created_at)}</div>
                </div>
                ${h.is_read ? '<span class="small-text muted">Read</span>' : `<button type="button" class="btn btn-ghost btn-sm mark-read-btn" data-id="${h.id}">Mark Read</button>`}
              </div>`
  ).join("")}
          </div>` : '<p class="small-text muted">No notifications.</p>'}
      </div>
    </div>
  `, document.getElementById("btn-logout").addEventListener("click", async () => {
    try {
      await D("/api/auth/logout", { method: "POST" }), await sn(), y(), T("Signed out.", "info"), window.appNavigate("/");
    } catch (h) {
      T(h.message, "error");
    }
  }), document.getElementById("profile-form").addEventListener("submit", async (h) => {
    h.preventDefault();
    const k = new FormData(h.target), x = {
      full_name: k.get("full_name"),
      city: k.get("city") || null,
      state: k.get("state") || null,
      phone: k.get("phone") || null,
      business_name: k.get("business_name") || null,
      gstin_ref: k.get("gstin_ref") || null,
      workshop_name: k.get("workshop_name") || null,
      availability_status: k.get("availability_status") || null,
      capabilities: k.get("capabilities") ? String(k.get("capabilities")).split(",").map((m) => m.trim()).filter(Boolean) : null,
      service_areas: k.get("service_areas") ? String(k.get("service_areas")).split(",").map((m) => m.trim()).filter(Boolean) : null
    };
    try {
      await D("/api/auth/profile", { method: "PUT", body: x }), await sn(), y(), T("Profile updated!", "success"), Wa(c, y);
    } catch (m) {
      T(m.message, "error");
    }
  }), document.getElementById("verif-form").addEventListener("submit", async (h) => {
    h.preventDefault();
    const k = new FormData(h.target), x = document.getElementById("verif-file");
    try {
      let m = null;
      x.files && x.files[0] && (m = (await wn(x.files[0], "private_doc", "verification")).file.id), await D("/api/auth/verifications", {
        method: "POST",
        body: { badge_type: k.get("badge_type"), evidence_note: k.get("evidence_note"), evidence_file_id: m }
      }), await sn(), T("Verification submitted for admin review!", "success"), Wa(c, y);
    } catch (m) {
      T(m.message, "error");
    }
  }), c.querySelectorAll(".mark-read-btn").forEach((h) => {
    h.addEventListener("click", async () => {
      try {
        await D(`/api/auth/notifications/${h.dataset.id}/read`, { method: "POST" }), await sn(), y(), Wa(c, y);
      } catch (k) {
        T(k.message, "error");
      }
    });
  });
}
function fp(c) {
  const y = new Date(c).getTime() - Date.now();
  if (y <= 0) return "Expired";
  const s = Math.floor(y / 36e5), S = Math.floor(y % 36e5 / 6e4);
  return `${s}h ${S}m remaining`;
}
async function vp(c) {
  if (!Q.user) {
    c.innerHTML = ft(
      "Sign in to use Reverse Auction (Buyer Request / Seller Quotation)",
      "Post a spare-part requirement for your vehicle, receive competing quotations from parts sellers, counteroffer, and create a clearly labelled simulated order.",
      '<a href="/account" data-link class="btn btn-primary">Sign In</a>'
    );
    return;
  }
  const y = Re("parts_seller", "admin");
  let s = [];
  try {
    s = (await D("/api/garage/vehicles")).vehicles || [];
  } catch {
    s = [];
  }
  c.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Buyer Requests &amp; Competing Quotes</span>
        <h1 class="h1" style="margin-top:10px;">Reverse Auction</h1>
        <p class="muted">Buyers submit part requirements; verified parts sellers compete with quotations, warranty, and delivery terms.</p>
      </div>
      <div class="flex-row">
        <button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="mine">My Part Requests</button>
        ${y ? '<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="matching">Matching Open Requests (Seller)</button>' : ""}
        <button type="button" id="btn-new-part-req" class="btn btn-primary">+ Post Part Request</button>
      </div>
    </div>

    <div class="alert alert-demo small-text section-block">
      <strong>Simulated Order Policy:</strong> Accepting a quotation requires explicit confirmation and creates a clearly labelled
      <strong>SIMULATED ORDER</strong> for academic prototype demonstration. No real funds are transferred.
    </div>

    <div id="ra-list" class="stack"><div class="spinner"></div></div>
  `;
  let S = y && !Re("customer") ? "matching" : "mine";
  const u = async () => {
    const f = document.getElementById("ra-list");
    try {
      const p = await D(`/api/reverse-auction/requests?scope=${S}`);
      if (!p.requests.length) {
        f.innerHTML = ft("No part requests in this view", "Post a new part request to invite seller quotations.");
        return;
      }
      f.innerHTML = p.requests.map((h) => {
        const k = h.buyer_id === Q.user.id, x = y && !k && ["open", "quoted", "reopened"].includes(h.status), m = k && ["open", "quoted", "expired"].includes(h.status);
        return `
          <article class="card">
            <div class="flex-between">
              <div>
                <h2 class="h2">#${h.id} • ${o(h.part_name)} (Qty: ${h.quantity})</h2>
                <p class="small-text muted">
                  Vehicle: ${o(h.year)} ${o(h.make)} ${o(h.model)} ${o(h.variant || "")} (${o(h.vehicle_category)})
                  ${h.oem_number ? `• OEM: <code>${o(h.oem_number)}</code>` : ""}
                  • Condition Pref: ${o(h.condition_pref)} • Location: ${o(h.location)}
                </p>
              </div>
              <div style="text-align:right;">
                ${$e(h.status)}
                <div class="small-text muted" style="margin-top:4px;">⏱ ${o(fp(h.expires_at))}</div>
                ${h.budget_max ? `<div class="small-text">Target Budget: ${te(h.budget_max)}</div>` : ""}
              </div>
            </div>
            ${h.notes ? `<p class="small-text">${o(h.notes)}</p>` : ""}

            <div class="flex-row" style="margin:8px 0;">
              ${x ? `<button type="button" class="btn btn-primary btn-sm quote-btn" data-req-id="${h.id}">Submit Seller Quotation</button>` : ""}
              ${m ? `<button type="button" class="btn btn-secondary btn-sm reopen-btn" data-req-id="${h.id}">↻ Reopen Request (+72h)</button>` : ""}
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
                    ${h.quotations.map((C) => {
          const v = (k || C.seller_id === Q.user.id) && ["open", "quoted", "reopened"].includes(h.status), L = k && ["open", "quoted", "reopened"].includes(h.status);
          return `
                        <tr>
                          <td>
                            <strong>${o(C.seller_name)}</strong>
                            <div class="small-text muted">${o(C.seller_city || "")} • ★ ${Number(C.seller_rating || 0).toFixed(1)} (${C.seller_completed_orders} orders)</div>
                          </td>
                          <td>
                            ${ge(C.fitment_label, C.fitment_confidence === "confirmed_fit" ? "accent" : "warn", "•")}
                            <div class="small-text muted">${o(C.condition.replaceAll("_", " "))}</div>
                          </td>
                          <td class="tabular">
                            Unit: ${te(C.effective_unit_price)}<br/>
                            Delivery: ${te(C.delivery_fee)}<br/>
                            <strong>Total: ${te(C.effective_total)}</strong>
                          </td>
                          <td class="small-text">${o(C.warranty_terms)}<div class="muted">${C.delivery_days} day(s)</div></td>
                          <td>
                            ${$e(C.status)}
                            ${C.counter_offers.map((V) => `<div class="small-text muted">${o(V.sender_role)}: ${te(V.proposed_price)} (${o(V.status)})</div>`).join("")}
                          </td>
                          <td>
                            <div class="stack" style="gap:6px;">
                              ${v ? `<button type="button" class="btn btn-secondary btn-sm counter-btn" data-quote-id="${C.id}" data-unit="${C.effective_unit_price}">Counteroffer</button>` : ""}
                              ${L ? `<button type="button" class="btn btn-success btn-sm accept-btn" data-quote-id="${C.id}" data-total="${C.effective_total}">Accept (Simulated Order)</button>` : ""}
                            </div>
                          </td>
                        </tr>`;
        }).join("")}
                  </tbody>
                </table>
              </div>` : '<p class="small-text muted">No quotations submitted yet.</p>'}
          </article>`;
      }).join(""), f.querySelectorAll(".reopen-btn").forEach((h) => {
        h.addEventListener("click", async () => {
          try {
            await D(`/api/reverse-auction/requests/${h.dataset.reqId}/reopen`, { method: "POST" }), T("Request reopened for 72 hours!", "success"), u();
          } catch (k) {
            T(k.message, "error");
          }
        });
      }), f.querySelectorAll(".quote-btn").forEach((h) => {
        h.addEventListener("click", () => {
          Oe(`Submit Quotation for Request #${h.dataset.reqId}`, `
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
          `, (k) => {
            k.querySelector("#quote-form").addEventListener("submit", async (x) => {
              x.preventDefault();
              const m = new FormData(x.target);
              try {
                await D(`/api/reverse-auction/requests/${h.dataset.reqId}/quotations`, {
                  method: "POST",
                  body: {
                    unit_price: Number(m.get("unit_price")),
                    delivery_fee: Number(m.get("delivery_fee")),
                    condition: m.get("condition"),
                    fitment_confidence: m.get("fitment_confidence"),
                    delivery_days: Number(m.get("delivery_days")),
                    warranty_terms: m.get("warranty_terms"),
                    notes: m.get("notes") || null
                  }
                }), Me(), T("Quotation submitted!", "success"), u();
              } catch (C) {
                T(C.message, "error");
              }
            });
          });
        });
      }), f.querySelectorAll(".counter-btn").forEach((h) => {
        h.addEventListener("click", () => {
          Oe("Submit Counteroffer", `
            <form id="counter-form" class="form-grid">
              <div class="field full"><label>Proposed Unit Price (₹)</label><input name="proposed_price" type="number" min="1" required value="${o(h.dataset.unit)}"/></div>
              <div class="field full"><label>Message</label><input name="message" placeholder="e.g. Can you match this price with 2-day shipping?"/></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Send Counteroffer</button></div>
            </form>
          `, (k) => {
            k.querySelector("#counter-form").addEventListener("submit", async (x) => {
              x.preventDefault();
              const m = new FormData(x.target);
              try {
                await D(`/api/reverse-auction/quotations/${h.dataset.quoteId}/counter`, {
                  method: "POST",
                  body: { proposed_price: Number(m.get("proposed_price")), message: m.get("message") || null }
                }), Me(), T("Counteroffer sent!", "success"), u();
              } catch (C) {
                T(C.message, "error");
              }
            });
          });
        });
      }), f.querySelectorAll(".accept-btn").forEach((h) => {
        h.addEventListener("click", () => {
          Oe("Confirm Simulated Order Acceptance", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED ORDER CONFIRMATION:</strong> Total ${te(h.dataset.total)}.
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
          `, (k) => {
            k.querySelector("#accept-quote-form").addEventListener("submit", async (x) => {
              x.preventDefault();
              const m = new FormData(x.target);
              try {
                const C = await D(`/api/reverse-auction/quotations/${h.dataset.quoteId}/accept`, {
                  method: "POST",
                  body: { confirm_simulated_order: !0, payment_method: m.get("payment_method") }
                });
                Me(), T(`Simulated Order #${C.order.id} created!`, "success"), u();
              } catch (C) {
                T(C.message, "error");
              }
            });
          });
        });
      });
    } catch (p) {
      f.innerHTML = `<div class="alert alert-danger">${o(p.message)}</div>`;
    }
  };
  c.querySelectorAll(".ra-scope").forEach((f) => {
    f.addEventListener("click", () => {
      S = f.dataset.scope, u();
    });
  }), document.getElementById("btn-new-part-req").addEventListener("click", () => {
    Oe("Post Reverse Auction Part Request", `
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
      f.querySelector("#ra-gv-pick").addEventListener("change", (p) => {
        const h = p.target.selectedOptions[0];
        h && h.value && (f.querySelector("#ra-cat").value = h.dataset.cat, f.querySelector("#ra-make").value = h.dataset.make, f.querySelector("#ra-model").value = h.dataset.model, f.querySelector("#ra-year").value = h.dataset.year);
      }), f.querySelector("#new-req-form").addEventListener("submit", async (p) => {
        p.preventDefault();
        const h = new FormData(p.target);
        try {
          await D("/api/reverse-auction/requests", {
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
          }), Me(), S = "mine", T("Part request posted!", "success"), u();
        } catch (k) {
          T(k.message, "error");
        }
      });
    });
  }), await u();
}
async function gp(c) {
  if (!Re("individual_seller", "dealer", "admin")) {
    c.innerHTML = Qa("individual_seller, dealer, or admin");
    return;
  }
  c.innerHTML = `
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
  const y = async () => {
    const s = document.getElementById("seller-listings-root");
    try {
      const S = await D("/api/listings/mine");
      if (!S.items.length) {
        s.innerHTML = '<div class="state-box"><p>No listings submitted yet. Click "+ Submit Vehicle Listing" above.</p></div>';
        return;
      }
      s.innerHTML = `
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID &amp; Vehicle</th><th>Price</th><th>Listing State</th><th>Doc Review</th><th>Actions</th></tr></thead>
            <tbody>
              ${S.items.map(
        (u) => `
                <tr>
                  <td><a href="/listings/${u.id}" data-link><strong>#${u.id} ${o(u.vehicle.year)} ${o(u.vehicle.make)} ${o(u.vehicle.model)}</strong></a></td>
                  <td class="tabular">${te(u.asking_price)}</td>
                  <td>${$e(u.listing_state)}</td>
                  <td>${$e(u.document_review_state)}</td>
                  <td class="flex-row">
                    ${u.listing_state === "approved" ? `<button type="button" class="btn btn-secondary btn-sm mod-own-btn" data-id="${u.id}" data-state="paused">Pause</button>` : ""}
                    ${u.listing_state === "paused" || u.listing_state === "rejected" ? `<button type="button" class="btn btn-secondary btn-sm mod-own-btn" data-id="${u.id}" data-state="pending_review">Resubmit</button>` : ""}
                    ${u.listing_state !== "sold" && u.listing_state !== "rejected" ? `<button type="button" class="btn btn-ghost btn-sm mod-own-btn" data-id="${u.id}" data-state="sold">Mark Sold</button>` : ""}
                  </td>
                </tr>`
      ).join("")}
            </tbody>
          </table>
        </div>`, s.querySelectorAll(".mod-own-btn").forEach((u) => {
        u.addEventListener("click", async () => {
          try {
            await D(`/api/listings/${u.dataset.id}/moderate`, {
              method: "PATCH",
              body: { listing_state: u.dataset.state }
            }), T(`Listing updated to ${u.dataset.state}.`, "success"), y();
          } catch (f) {
            T(f.message, "error");
          }
        });
      });
    } catch (S) {
      s.innerHTML = `<div class="alert alert-danger">${o(S.message)}</div>`;
    }
  };
  document.getElementById("btn-new-listing").addEventListener("click", () => {
    Oe("Submit Vehicle Listing (Requires Admin Review)", `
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
      s.querySelector("#create-listing-form").addEventListener("submit", async (S) => {
        S.preventDefault();
        const u = new FormData(S.target);
        try {
          const f = [], p = [], h = s.querySelector("#lst-photo").files[0], k = s.querySelector("#lst-priv").files[0];
          h && f.push((await wn(h, "public_listing", "listing")).file.id), k && p.push((await wn(k, "private_doc", "listing")).file.id);
          const x = await D("/api/listings", {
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
              private_doc_file_ids: p
            }
          });
          Me(), T(`Listing #${x.listing.id} submitted (${x.listing.listing_state})!`, "success"), y();
        } catch (f) {
          T(f.message, "error");
        }
      });
    });
  }), await y();
}
async function hp(c) {
  if (!Re("parts_seller", "admin")) {
    c.innerHTML = Qa("parts_seller or admin");
    return;
  }
  c.innerHTML = `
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
  `, document.getElementById("add-part-listing-form").addEventListener("submit", async (y) => {
    y.preventDefault();
    const s = new FormData(y.target);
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
      }), T("Part listing published!", "success"), y.target.reset();
    } catch (S) {
      T(S.message, "error");
    }
  });
}
async function yp(c) {
  if (!Re("inspector", "garage_partner", "admin")) {
    c.innerHTML = Qa("inspector, garage_partner, or admin");
    return;
  }
  let y;
  try {
    y = await D("/api/inspections/bookings?scope=assigned");
  } catch (S) {
    c.innerHTML = `<div class="alert alert-danger">${o(S.message)}</div>`;
    return;
  }
  c.innerHTML = `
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
          ${y.bookings.map(
    (S) => `
            <tr>
              <td>#${S.id}</td>
              <td>${o(S.year)} ${o(S.make)} ${o(S.model)}</td>
              <td>${o(S.location)}</td>
              <td>${$e(S.acceptance_state || "assigned")}</td>
              <td>${$e(S.status)}</td>
              <td><a href="/inspections?booking=${S.id}" data-link class="btn btn-secondary btn-sm">Open Checklist</a></td>
            </tr>`
  ).join("") || '<tr><td colspan="6" class="muted">No assignments currently queued for your account.</td></tr>'}
        </tbody>
      </table>
    </div>
    ${Re("garage_partner", "admin") ? `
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
  s && s.addEventListener("submit", async (S) => {
    S.preventDefault();
    const u = new FormData(S.target);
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
      }), T("Provider-verified service record saved!", "success"), S.target.reset();
    } catch (f) {
      T(f.message, "error");
    }
  });
}
async function bp(c) {
  if (!Re("admin")) {
    c.innerHTML = Qa("admin");
    return;
  }
  let y = "listings";
  c.innerHTML = `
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
    try {
      const u = (await D("/api/admin/overview")).overview;
      document.getElementById("admin-kpis").innerHTML = `
        <div class="kpi-card"><div class="kpi-label">Total Users</div><div class="kpi-value">${u.total_users}</div></div>
        <div class="kpi-card"><div class="kpi-label">Pending Listings</div><div class="kpi-value">${u.listings_by_state.pending_review || 0}</div></div>
        <div class="kpi-card"><div class="kpi-label">Pending Verifications</div><div class="kpi-value">${u.pending_verifications}</div></div>
        <div class="kpi-card"><div class="kpi-label">Simulated Orders</div><div class="kpi-value">${u.simulated_orders_count} (${te(u.simulated_gross_volume)})</div></div>
        <div class="kpi-card"><div class="kpi-label">Open Complaints</div><div class="kpi-value">${u.open_complaints}</div></div>
      `;
    } catch (u) {
      document.getElementById("admin-kpis").innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${o(u.message)}</div>`;
    }
  }, S = async () => {
    const u = document.getElementById("admin-tab-body");
    u.innerHTML = '<div class="spinner"></div>';
    try {
      if (y === "listings") {
        const f = await D("/api/admin/listings");
        u.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Listing</th><th>Seller</th><th>Price</th><th>State</th><th>Docs</th><th>Actions</th></tr></thead>
              <tbody>
                ${f.items.map(
          (p) => `
                  <tr>
                    <td><a href="/listings/${p.id}" data-link>#${p.id} ${o(p.vehicle.year)} ${o(p.vehicle.make)} ${o(p.vehicle.model)}</a></td>
                    <td>${o(p.seller.display_name)}</td>
                    <td class="tabular">${te(p.asking_price)}</td>
                    <td>${$e(p.listing_state)}</td>
                    <td>${$e(p.document_review_state)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-lst-btn" data-id="${p.id}" data-state="approved" data-doc="reviewed">Approve + Docs Reviewed</button>
                      <button type="button" class="btn btn-danger btn-sm adm-lst-btn" data-id="${p.id}" data-state="rejected" data-doc="flagged">Reject</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-lst-btn" data-id="${p.id}" data-state="paused">Pause</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, u.querySelectorAll(".adm-lst-btn").forEach((p) => {
          p.addEventListener("click", async () => {
            try {
              await D(`/api/listings/${p.dataset.id}/moderate`, {
                method: "PATCH",
                body: {
                  listing_state: p.dataset.state,
                  document_review_state: p.dataset.doc || null,
                  review_notes: `Admin set state=${p.dataset.state}`
                }
              }), T(`Listing #${p.dataset.id} -> ${p.dataset.state}`, "success"), await s(), S();
            } catch (h) {
              T(h.message, "error");
            }
          });
        });
      } else if (y === "inspections") {
        const [f, p] = await Promise.all([
          D("/api/inspections/bookings?scope=all"),
          D("/api/inspections/workforce")
        ]), h = [
          ...p.inspectors.map((k) => ({ id: k.id, type: "inspector", label: `[Inspector] ${k.full_name} (${k.city || "Any"})` })),
          ...p.garage_partners.map((k) => ({ id: k.id, type: "garage_partner", label: `[Garage] ${k.workshop_name} (${k.city || "Any"})` }))
        ];
        u.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Booking</th><th>Vehicle &amp; Customer</th><th>Status</th><th>Assign Inspector / Partner</th><th>Report Review</th></tr></thead>
              <tbody>
                ${f.bookings.map(
          (k) => `
                  <tr>
                    <td><a href="/inspections?booking=${k.id}" data-link>#${k.id}</a></td>
                    <td>${o(k.year)} ${o(k.make)} ${o(k.model)}<div class="small-text muted">${o(k.customer_name)} • ${o(k.location)}</div></td>
                    <td>${$e(k.status)}</td>
                    <td>
                      <div class="flex-row">
                        <select class="wf-select" data-bid="${k.id}">
                          ${h.map((x) => `<option value="${x.id}:${x.type}">${o(x.label)}</option>`).join("")}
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
          </div>`, u.querySelectorAll(".adm-assign-btn").forEach((k) => {
          k.addEventListener("click", async () => {
            const x = u.querySelector(`.wf-select[data-bid="${k.dataset.bid}"]`);
            if (!x || !x.value) {
              T("No inspector or garage partner available to assign.", "error");
              return;
            }
            const [m, C] = x.value.split(":");
            try {
              await D(`/api/inspections/bookings/${k.dataset.bid}/assign`, {
                method: "POST",
                body: { assignee_user_id: Number(m), assignee_type: C }
              }), T(`Booking #${k.dataset.bid} assigned!`, "success"), S();
            } catch (v) {
              T(v.message, "error");
            }
          });
        }), u.querySelectorAll(".adm-rev-btn").forEach((k) => {
          k.addEventListener("click", async () => {
            try {
              await D(`/api/inspections/bookings/${k.dataset.bid}/review`, {
                method: "POST",
                body: { review_status: k.dataset.status, review_notes: `Admin review decision: ${k.dataset.status}` }
              }), T(`Report #${k.dataset.bid} marked ${k.dataset.status}!`, "success"), S();
            } catch (x) {
              T(x.message, "error");
            }
          });
        });
      } else if (y === "verifications") {
        const f = await D("/api/admin/verifications");
        u.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Badge Type</th><th>Evidence</th><th>Status</th><th>Decision</th></tr></thead>
              <tbody>
                ${f.verifications.map(
          (p) => `
                  <tr>
                    <td><strong>${o(p.user_name)}</strong><div class="small-text muted">${o(p.user_email)}</div></td>
                    <td>${ge(p.badge_type.replaceAll("_", " "), "info", "•")}</td>
                    <td class="small-text">${o(p.evidence_note || "")} ${p.evidence_url ? `<a href="${o(p.evidence_url)}" target="_blank">[File]</a>` : ""}</td>
                    <td>${$e(p.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-ver-btn" data-id="${p.id}" data-status="approved">Approve</button>
                      <button type="button" class="btn btn-danger btn-sm adm-ver-btn" data-id="${p.id}" data-status="rejected">Reject</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, u.querySelectorAll(".adm-ver-btn").forEach((p) => {
          p.addEventListener("click", async () => {
            try {
              await D(`/api/admin/verifications/${p.dataset.id}`, {
                method: "PATCH",
                body: { status: p.dataset.status, review_notes: `Reviewed by admin (${p.dataset.status})` }
              }), T("Verification decision saved!", "success"), await s(), S();
            } catch (h) {
              T(h.message, "error");
            }
          });
        });
      } else if (y === "users") {
        const f = await D("/api/admin/users");
        u.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Roles</th><th>Verified Badges</th><th>Manage Roles</th></tr></thead>
              <tbody>
                ${f.users.map(
          (p) => `
                  <tr>
                    <td><strong>${o(p.full_name)}</strong><div class="small-text muted">${o(p.email)}</div></td>
                    <td>${p.roles.map((h) => ge(h, "info", "•")).join(" ")}</td>
                    <td>${p.verified_badges.map((h) => ge(h, "success", "✓")).join(" ") || "—"}</td>
                    <td>
                      <button type="button" class="btn btn-secondary btn-sm adm-role-btn" data-uid="${p.id}" data-roles="${o(p.roles.join(","))}" data-active="${p.is_active}">Edit Roles</button>
                    </td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, u.querySelectorAll(".adm-role-btn").forEach((p) => {
          p.addEventListener("click", () => {
            const h = p.dataset.roles.split(","), k = ["customer", "individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin"];
            Oe(`Manage Roles for User #${p.dataset.uid}`, `
              <form id="adm-role-form" class="stack">
                ${k.map(
              (x) => `<label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="roles" value="${x}" ${h.includes(x) ? "checked" : ""} style="width:auto;"/> ${x}</label>`
            ).join("")}
                <label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="is_active" ${p.dataset.active === "true" ? "checked" : ""} style="width:auto;"/> Account Active</label>
                <button type="submit" class="btn btn-primary btn-sm">Save Roles</button>
              </form>
            `, (x) => {
              x.querySelector("#adm-role-form").addEventListener("submit", async (m) => {
                m.preventDefault();
                const C = Array.from(x.querySelectorAll('input[name="roles"]:checked')).map((L) => L.value), v = x.querySelector('input[name="is_active"]').checked;
                try {
                  await D(`/api/admin/users/${p.dataset.uid}/roles`, {
                    method: "PATCH",
                    body: { roles: C, is_active: v }
                  }), Me(), T("User roles updated!", "success"), S();
                } catch (L) {
                  T(L.message, "error");
                }
              });
            });
          });
        });
      } else if (y === "complaints") {
        const f = await D("/api/admin/complaints");
        u.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>ID &amp; Target</th><th>Reporter</th><th>Reason &amp; Details</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${f.complaints.map(
          (p) => `
                  <tr>
                    <td>#${p.id} (${o(p.target_type)} #${p.target_id})</td>
                    <td>${o(p.reporter_name)}</td>
                    <td><strong>${o(p.reason)}</strong><div class="small-text muted">${o(p.details)}</div></td>
                    <td>${$e(p.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-comp-btn" data-id="${p.id}" data-status="resolved">Resolve</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-comp-btn" data-id="${p.id}" data-status="dismissed">Dismiss</button>
                    </td>
                  </tr>`
        ).join("") || '<tr><td colspan="5" class="muted">No complaints filed.</td></tr>'}
              </tbody>
            </table>
          </div>`, u.querySelectorAll(".adm-comp-btn").forEach((p) => {
          p.addEventListener("click", async () => {
            try {
              await D(`/api/admin/complaints/${p.dataset.id}`, {
                method: "PATCH",
                body: { status: p.dataset.status, resolution_notes: `Admin marked ${p.dataset.status}` }
              }), T("Complaint updated!", "success"), await s(), S();
            } catch (h) {
              T(h.message, "error");
            }
          });
        });
      } else if (y === "settings") {
        const [f, p] = await Promise.all([D("/api/admin/settings"), D("/api/orders?scope=all")]), h = Object.fromEntries(f.settings.map((k) => [k.key, k.value]));
        u.innerHTML = `
          <form id="adm-settings-form" class="card form-grid section-block">
            <h2 class="h3 full">Configurable Prototype Pricing &amp; Commission Rates</h2>
            <div class="field"><label>Platform Title</label><input name="platform_title" value="${o(h.platform_title || "")}" /></div>
            <div class="field"><label>Car PPI Fee (₹)</label><input name="inspection_fee_car" type="number" value="${o(h.inspection_fee_car || 1499)}" /></div>
            <div class="field"><label>Bike PPI Fee (₹)</label><input name="inspection_fee_bike" type="number" value="${o(h.inspection_fee_bike || 699)}" /></div>
            <div class="field"><label>Parts Commission Rate (0-0.5)</label><input name="parts_commission_rate" type="number" step="0.01" value="${o(h.parts_commission_rate || 0.05)}" /></div>
            <div class="field"><label>Inspection Commission Rate (0-0.5)</label><input name="inspection_commission_rate" type="number" step="0.01" value="${o(h.inspection_commission_rate || 0.15)}" /></div>
            <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Save Configuration</button></div>
          </form>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Simulated Order</th><th>Gross</th><th>Commission</th><th>Settlement</th><th>Action</th></tr></thead>
              <tbody>
                ${p.orders.map(
          (k) => `
                  <tr>
                    <td>#${k.id} • ${o(k.item_summary)}</td>
                    <td class="tabular">${te(k.total_amount)}</td>
                    <td class="tabular">${te(k.commission_amount)} (${Math.round(k.commission_rate * 100)}%)</td>
                    <td>${k.commission_record ? $e(k.commission_record.settlement_status) : "—"}</td>
                    <td>${k.commission_record && k.commission_record.settlement_status === "simulated_pending" ? `<button type="button" class="btn btn-secondary btn-sm adm-settle-btn" data-cid="${k.commission_record.id}">Mark Simulated Settled</button>` : "—"}</td>
                  </tr>`
        ).join("")}
              </tbody>
            </table>
          </div>`, u.querySelector("#adm-settings-form").addEventListener("submit", async (k) => {
          k.preventDefault();
          const x = new FormData(k.target);
          try {
            await D("/api/admin/settings", {
              method: "PUT",
              body: {
                platform_title: x.get("platform_title"),
                inspection_fee_car: Number(x.get("inspection_fee_car")),
                inspection_fee_bike: Number(x.get("inspection_fee_bike")),
                parts_commission_rate: Number(x.get("parts_commission_rate")),
                inspection_commission_rate: Number(x.get("inspection_commission_rate"))
              }
            }), await sn(), T("Platform settings updated!", "success");
          } catch (m) {
            T(m.message, "error");
          }
        }), u.querySelectorAll(".adm-settle-btn").forEach((k) => {
          k.addEventListener("click", async () => {
            try {
              await D(`/api/admin/commissions/${k.dataset.cid}/settle`, { method: "POST" }), T("Simulated settlement recorded!", "success"), S();
            } catch (x) {
              T(x.message, "error");
            }
          });
        });
      } else if (y === "audit") {
        const f = await D("/api/admin/audit-logs");
        u.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Target</th><th>Metadata</th></tr></thead>
              <tbody>
                ${f.audit_logs.map(
          (p) => `
                  <tr>
                    <td class="small-text">${lt(p.created_at)}</td>
                    <td>${o(p.actor_name || "System")} (${o(p.actor_role || "")})</td>
                    <td><code>${o(p.action)}</code></td>
                    <td>${o(p.target_type)} ${p.target_id ? `#${p.target_id}` : ""}</td>
                    <td class="small-text muted">${o(JSON.stringify(p.metadata))}</td>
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
  c.querySelectorAll(".tab-btn").forEach((u) => {
    u.addEventListener("click", () => {
      c.querySelectorAll(".tab-btn").forEach((f) => f.classList.remove("active")), u.classList.add("active"), y = u.dataset.tab, S();
    });
  }), await s(), await S();
}
async function kp(c) {
  if (!Q.user) {
    c.innerHTML = ft(
      "Sign in to access My Garage",
      "Manage multiple cars and bikes, service records, maintenance reminders, fuel/repair expenses, RC/Insurance/PUC documents, and shareable resale summaries.",
      '<a href="/account" data-link class="btn btn-primary">Sign In / Register</a>'
    );
    return;
  }
  c.innerHTML = `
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
  let y = null;
  const s = async () => {
    const S = document.getElementById("garage-root");
    try {
      const u = await D("/api/garage/vehicles");
      if (!u.vehicles.length) {
        S.innerHTML = ft("Your garage is empty", "Add an existing car or bike you own (or add any listing from the marketplace).");
        return;
      }
      (!y || !u.vehicles.some((m) => m.garage_vehicle.id === y)) && (y = u.vehicles[0].garage_vehicle.id);
      const f = u.vehicles.find((m) => m.garage_vehicle.id === y), p = f.garage_vehicle, h = f.vehicle, k = f.ownership_cost, x = f.health_summary;
      S.innerHTML = `
        <div class="flex-row section-block">
          ${u.vehicles.map((m) => {
        const C = m.garage_vehicle, v = m.vehicle;
        return `<button type="button" class="btn ${C.id === y ? "btn-primary" : "btn-secondary"} btn-sm garage-tab" data-id="${C.id}">
                ${v.category === "bike" ? "🏍" : "🚗"} ${o(C.nickname || `${v.year} ${v.make} ${v.model}`)}
              </button>`;
      }).join("")}
        </div>

        <div class="card section-block">
          <div class="flex-between">
            <div>
              <h2 class="h2">${o(h.year)} ${o(h.make)} ${o(h.model)} ${o(h.variant || "")}</h2>
              <p class="small-text muted tabular">
                Odometer: ${Nt(p.current_odometer)} • ${o(h.fuel_type)} • ${o(h.transmission)} • Source: ${o(p.acquired_source)}
              </p>
            </div>
            <div class="flex-row">
              ${$e(x.status)}
              <a href="/parts?garage_vehicle_id=${p.id}" data-link class="btn btn-primary btn-sm">⚙ Find Compatible Parts</a>
              <button type="button" id="btn-share-summary" class="btn btn-secondary btn-sm">🔗 ${p.share_enabled ? "Resale Share Link" : "Enable Resale Summary"}</button>
            </div>
          </div>

          <div class="kpi-grid" style="margin-top:14px;">
            <div class="kpi-card">
              <div class="kpi-label">Total Ownership Cost</div>
              <div class="kpi-value">${te(k.total_cost_of_ownership)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Services &amp; Parts</div>
              <div class="kpi-value">${te(k.service_total + k.standalone_replacement_total)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Expenses Logged</div>
              <div class="kpi-value">${te(k.expense_total)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Reminders &amp; Doc Alerts</div>
              <div class="kpi-value">${x.overdue_reminders + x.due_soon_reminders + x.expiring_or_expired_docs}</div>
            </div>
          </div>
          ${p.share_enabled && p.share_token ? `
            <div class="alert alert-info small-text" style="margin-top:12px;">
              <strong>Sanitized Resale Summary Link Active:</strong>
              <a href="/garage/shared/${o(p.share_token)}" data-link>/garage/shared/${o(p.share_token)}</a>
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
        (m) => `
                  <div style="border-top:1px solid var(--border);padding-top:8px;">
                    <div class="flex-between">
                      <strong>${lt(m.service_date)} • ${o(m.workshop_name)}</strong>
                      <span>${ge(m.record_source === "provider_verified" ? "Provider Verified" : "User Entered", m.record_source === "provider_verified" ? "success" : "info", m.record_source === "provider_verified" ? "✓" : "✎")}</span>
                    </div>
                    <div class="small-text">${o(m.work_performed)}</div>
                    <div class="small-text muted tabular">${Nt(m.odometer_km)} • Cost: ${te(m.total_cost)}</div>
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
        (m) => `
                <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                  <div>
                    <strong>${o(m.title)}</strong>
                    <div class="small-text muted">
                      ${m.due_date ? `Due: ${lt(m.due_date)}` : ""}
                      ${m.due_odometer ? `• ${Nt(m.due_odometer)}` : ""}
                      (${o(m.source)})
                    </div>
                  </div>
                  <div class="flex-row">
                    ${$e(m.computed_status)}
                    ${m.computed_status !== "completed" ? `<button type="button" class="btn btn-ghost btn-sm complete-rem-btn" data-id="${m.id}">Done</button>` : ""}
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
            ${mp(k.expense_by_category)}
            <div class="stack" style="margin-top:10px;">
              ${f.expenses.slice(0, 5).map(
        (m) => `
                <div class="flex-between small-text" style="border-top:1px solid var(--border);padding-top:6px;">
                  <span>${lt(m.expense_date)} • <strong>${o(m.category)}</strong> — ${o(m.description || "")}</span>
                  <strong class="tabular">${te(m.amount)}</strong>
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
        (m) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                    <div>
                      <strong>[${o(m.doc_type.toUpperCase())}] ${o(m.title)}</strong>
                      <div class="small-text muted">Ref: ${o(m.doc_number_masked || "—")} • Expiry: ${lt(m.expiry_date)}</div>
                    </div>
                    <div class="flex-row">
                      ${$e(m.expiry_status)}
                      ${m.file_url ? `<a href="${o(m.file_url)}" target="_blank" class="btn btn-ghost btn-sm">Open</a>` : ""}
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
        (m) => `
                  <div class="flex-between">
                    <span>${lt(m.replaced_date)} • <strong>${o(m.part_name)}</strong> (${o(m.part_type)})</span>
                    <span>${te(m.cost)}</span>
                  </div>`
      ).join("")}
              </div>` : '<p class="small-text muted">No part replacements tracked yet.</p>'}
          </div>
        </div>
      `, S.querySelectorAll(".garage-tab").forEach((m) => {
        m.addEventListener("click", () => {
          y = Number(m.dataset.id), s();
        });
      }), S.querySelectorAll(".complete-rem-btn").forEach((m) => {
        m.addEventListener("click", async () => {
          try {
            await D(`/api/garage/reminders/${m.dataset.id}`, {
              method: "PATCH",
              body: { status: "completed" }
            }), T("Reminder marked completed!", "success"), s();
          } catch (C) {
            T(C.message, "error");
          }
        });
      }), document.getElementById("btn-share-summary").addEventListener("click", async () => {
        try {
          const m = await D(`/api/garage/vehicles/${p.id}/share?enabled=${!p.share_enabled}`, { method: "POST" });
          T(m.share_enabled ? "Resale summary sharing enabled." : "Sharing disabled.", "success"), s();
        } catch (m) {
          T(m.message, "error");
        }
      }), document.getElementById("btn-add-service").addEventListener("click", () => {
        Oe("Log Service Record", `
          <form id="g-svc-form" class="form-grid">
            <div class="field"><label>Date</label><input name="service_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${p.current_odometer}"/></div>
            <div class="field"><label>Workshop Name</label><input name="workshop_name" required placeholder="e.g. Authorized Service / Local Garage"/></div>
            <div class="field"><label>Total Cost (₹)</label><input name="total_cost" type="number" required min="0" value="4500"/></div>
            <div class="field full"><label>Work Performed</label><textarea name="work_performed" required placeholder="Engine oil change, filter replacement, brake cleaning"></textarea></div>
            <div class="field"><label>Replaced Part Name (optional)</label><input name="replaced_part_name" placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Part Type</label><select name="replaced_part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Service Entry</button></div>
          </form>
        `, (m) => {
          m.querySelector("#g-svc-form").addEventListener("submit", async (C) => {
            C.preventDefault();
            const v = new FormData(C.target);
            try {
              await D(`/api/garage/vehicles/${p.id}/services`, {
                method: "POST",
                body: {
                  service_date: v.get("service_date"),
                  odometer_km: Number(v.get("odometer_km")),
                  workshop_name: v.get("workshop_name"),
                  work_performed: v.get("work_performed"),
                  total_cost: Number(v.get("total_cost")),
                  replaced_part_name: v.get("replaced_part_name") || null,
                  replaced_part_type: v.get("replaced_part_type")
                }
              }), Me(), T("Service entry saved!", "success"), s();
            } catch (L) {
              T(L.message, "error");
            }
          });
        });
      }), document.getElementById("btn-add-expense").addEventListener("click", () => {
        Oe("Log Vehicle Expense", `
          <form id="g-exp-form" class="form-grid">
            <div class="field"><label>Date</label><input name="expense_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Category</label><select name="category"><option value="fuel">Fuel</option><option value="repair">Repair</option><option value="maintenance">Maintenance</option><option value="insurance">Insurance</option><option value="accessory">Accessory</option><option value="tax_fee">Tax / Fee</option></select></div>
            <div class="field"><label>Amount (₹)</label><input name="amount" type="number" required min="1" value="2000"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" value="${p.current_odometer}"/></div>
            <div class="field full"><label>Description</label><input name="description" placeholder="e.g. Full tank petrol / Insurance renewal"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Expense</button></div>
          </form>
        `, (m) => {
          m.querySelector("#g-exp-form").addEventListener("submit", async (C) => {
            C.preventDefault();
            const v = new FormData(C.target);
            try {
              await D(`/api/garage/vehicles/${p.id}/expenses`, {
                method: "POST",
                body: {
                  expense_date: v.get("expense_date"),
                  category: v.get("category"),
                  amount: Number(v.get("amount")),
                  odometer_km: v.get("odometer_km") ? Number(v.get("odometer_km")) : null,
                  description: v.get("description") || null
                }
              }), Me(), T("Expense logged!", "success"), s();
            } catch (L) {
              T(L.message, "error");
            }
          });
        });
      }), document.getElementById("btn-add-reminder").addEventListener("click", () => {
        Oe("Add Maintenance Reminder", `
          <form id="g-rem-form" class="form-grid">
            <div class="field full"><label>Title</label><input name="title" required placeholder="e.g. Coolant Flush & Belt Check"/></div>
            <div class="field"><label>Category</label><input name="category" required value="maintenance"/></div>
            <div class="field"><label>Due Date</label><input name="due_date" type="date"/></div>
            <div class="field"><label>Due Odometer (km)</label><input name="due_odometer" type="number" value="${p.current_odometer + 5e3}"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Create Reminder</button></div>
          </form>
        `, (m) => {
          m.querySelector("#g-rem-form").addEventListener("submit", async (C) => {
            C.preventDefault();
            const v = new FormData(C.target);
            try {
              await D(`/api/garage/vehicles/${p.id}/reminders`, {
                method: "POST",
                body: {
                  title: v.get("title"),
                  category: v.get("category"),
                  due_date: v.get("due_date") || null,
                  due_odometer: v.get("due_odometer") ? Number(v.get("due_odometer")) : null
                }
              }), Me(), T("Reminder added!", "success"), s();
            } catch (L) {
              T(L.message, "error");
            }
          });
        });
      }), document.getElementById("btn-add-doc").addEventListener("click", () => {
        Oe("Upload Private Vehicle Document", `
          <form id="g-doc-form" class="form-grid">
            <div class="field"><label>Document Type</label><select name="doc_type"><option value="rc">RC</option><option value="insurance">Insurance</option><option value="puc">PUC</option><option value="service_bill">Service Bill</option><option value="warranty">Warranty</option></select></div>
            <div class="field"><label>Title</label><input name="title" required placeholder="e.g. Comprehensive Motor Policy"/></div>
            <div class="field"><label>Masked Ref #</label><input name="doc_number_masked" placeholder="e.g. POL-****-9921"/></div>
            <div class="field"><label>Expiry Date</label><input name="expiry_date" type="date"/></div>
            <div class="field full"><label>Attachment (PDF/JPG/PNG, strictly private)</label><input id="doc-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Document</button></div>
          </form>
        `, (m) => {
          m.querySelector("#g-doc-form").addEventListener("submit", async (C) => {
            C.preventDefault();
            const v = new FormData(C.target), L = m.querySelector("#doc-file-input");
            try {
              let V = null;
              L.files && L.files[0] && (V = (await wn(L.files[0], "garage_doc", "garage_vehicle", p.id)).file.id), await D(`/api/garage/vehicles/${p.id}/documents`, {
                method: "POST",
                body: {
                  doc_type: v.get("doc_type"),
                  title: v.get("title"),
                  doc_number_masked: v.get("doc_number_masked") || null,
                  expiry_date: v.get("expiry_date") || null,
                  file_id: V
                }
              }), Me(), T("Private document saved!", "success"), s();
            } catch (V) {
              T(V.message, "error");
            }
          });
        });
      }), document.getElementById("btn-add-replacement").addEventListener("click", () => {
        Oe("Log Replaced Part", `
          <form id="g-rep-form" class="form-grid">
            <div class="field"><label>Part Name</label><input name="part_name" required placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Brand</label><input name="brand" placeholder="e.g. Bosch, OEM"/></div>
            <div class="field"><label>Part Type</label><select name="part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field"><label>Date</label><input name="replaced_date" type="date" required value="${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${p.current_odometer}"/></div>
            <div class="field"><label>Cost (₹)</label><input name="cost" type="number" required min="0" value="1800"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Replacement</button></div>
          </form>
        `, (m) => {
          m.querySelector("#g-rep-form").addEventListener("submit", async (C) => {
            C.preventDefault();
            const v = new FormData(C.target);
            try {
              await D(`/api/garage/vehicles/${p.id}/replacements`, {
                method: "POST",
                body: {
                  part_name: v.get("part_name"),
                  brand: v.get("brand") || null,
                  part_type: v.get("part_type"),
                  replaced_date: v.get("replaced_date"),
                  odometer_km: Number(v.get("odometer_km")),
                  cost: Number(v.get("cost"))
                }
              }), Me(), T("Replacement logged!", "success"), s();
            } catch (L) {
              T(L.message, "error");
            }
          });
        });
      });
    } catch (u) {
      S.innerHTML = `<div class="alert alert-danger">${o(u.message)}</div>`;
    }
  };
  document.getElementById("btn-add-garage-vehicle").addEventListener("click", () => {
    Oe("Add External or Existing Vehicle to My Garage", `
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
    `, (S) => {
      S.querySelector("#add-gv-form").addEventListener("submit", async (u) => {
        u.preventDefault();
        const f = new FormData(u.target);
        try {
          y = (await D("/api/garage/vehicles", {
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
          })).garage_vehicle.id, Me(), T("Vehicle added with smart maintenance reminders!", "success"), s();
        } catch (p) {
          T(p.message, "error");
        }
      });
    });
  }), await s();
}
async function _p(c, y) {
  c.innerHTML = '<div class="state-box"><div class="spinner"></div><p>Loading shared resale summary...</p></div>';
  try {
    const s = await D(`/api/garage/shared/${encodeURIComponent(y)}`), S = s.vehicle;
    c.innerHTML = `
      <div class="section-block">
        <h1 class="h1">Resale-Preparation Service Summary</h1>
        <p class="alert alert-info small-text">${o(s.privacy_notice)}</p>
      </div>
      <div class="card section-block">
        <h2 class="h2">${o(S.year)} ${o(S.make)} ${o(S.model)} ${o(S.variant || "")} (${o(S.category.toUpperCase())})</h2>
        <p class="muted">Current Odometer: ${Nt(s.current_odometer)} • Fuel: ${o(S.fuel_type)} • Transmission: ${o(S.transmission)}</p>
      </div>
      <div class="grid grid-2">
        <div class="card">
          <h3 class="h3">Recorded Service History (${s.services.length})</h3>
          ${s.services.map(
      (u) => `
            <div style="border-top:1px solid var(--border);padding:8px 0;">
              <div class="flex-between">
                <strong>${lt(u.service_date)} • ${o(u.workshop_name)}</strong>
                ${ge(u.record_source === "provider_verified" ? "Provider Verified" : "User Entered", u.record_source === "provider_verified" ? "success" : "info", "•")}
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
    c.innerHTML = `<div class="alert alert-danger">${o(s.message)}</div>`;
  }
}
function Kd(c) {
  const y = document.getElementById(c);
  if (!y) return;
  const s = y.querySelector(".rail-track");
  if (!s) return;
  const S = y.querySelector('[data-dir="-1"]'), u = y.querySelector('[data-dir="1"]'), f = () => Math.max(320, Math.round(s.clientWidth * 0.72)), p = () => {
    S && (S.disabled = s.scrollLeft <= 6), u && (u.disabled = s.scrollLeft + s.clientWidth >= s.scrollWidth - 6);
  };
  S == null || S.addEventListener("click", () => {
    s.scrollBy({ left: -f(), behavior: "smooth" });
  }), u == null || u.addEventListener("click", () => {
    s.scrollBy({ left: f(), behavior: "smooth" });
  }), s.addEventListener("scroll", p, { passive: !0 }), setTimeout(p, 60);
}
async function wp(c) {
  c.innerHTML = `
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
  let y = [], s = "", S = "all", u = "";
  const f = document.getElementById("hs-q"), p = document.getElementById("hs-clear-btn"), h = document.getElementById("home-filtered-section"), k = document.getElementById("home-filtered-grid"), x = document.getElementById("home-filtered-count"), m = document.getElementById("home-showcase-flow"), C = () => {
    const v = !!(u.trim() || s || S !== "all");
    if (p.hidden = !v, h.classList.toggle("hidden", !v), m.classList.toggle("hidden", v), !v) return;
    const L = u.trim().toLowerCase(), V = y.filter((B) => {
      var Ce;
      const G = B.vehicle;
      return !(s && G.category !== s || S === "ppi" && !B.approved_inspection || S === "under_10l" && Number(B.asking_price) > 1e6 || L && !`${G.year} ${G.make} ${G.model} ${G.variant || ""} ${G.city || ""} ${G.fuel_type} ${G.transmission} ${((Ce = B.seller) == null ? void 0 : Ce.display_name) || ""}`.toLowerCase().includes(L));
    });
    if (x.textContent = `${V.length} vehicle${V.length === 1 ? "" : "s"}`, !V.length) {
      k.innerHTML = ft(
        "No matching vehicles",
        "Try clearing a filter or evaluate an external vehicle directly in Vehicle I Want.",
        '<a href="/vehicle-want" data-link class="btn btn-primary btn-sm">Evaluate External Vehicle</a>'
      );
      return;
    }
    k.innerHTML = V.map((B) => Yn(B, { highlightQuery: u.trim() })).join(""), Gn(k);
  };
  f.addEventListener("input", (v) => {
    u = v.target.value, C();
  }), c.querySelectorAll("[data-quick-cat]").forEach((v) => {
    v.addEventListener("click", () => {
      const L = v.dataset.quickCat;
      s = s === L ? "" : L, c.querySelectorAll("[data-quick-cat]").forEach((V) => {
        V.classList.toggle("active", V.dataset.quickCat === s);
      }), C();
    });
  }), c.querySelectorAll("[data-chip]").forEach((v) => {
    v.addEventListener("click", () => {
      S = v.dataset.chip, c.querySelectorAll("[data-chip]").forEach((L) => {
        L.setAttribute("aria-pressed", L.dataset.chip === S ? "true" : "false");
      }), C();
    });
  }), p.addEventListener("click", () => {
    u = "", s = "", S = "all", f.value = "", c.querySelectorAll("[data-quick-cat]").forEach((v) => v.classList.remove("active")), c.querySelectorAll("[data-chip]").forEach((v) => {
      v.setAttribute("aria-pressed", v.dataset.chip === "all" ? "true" : "false");
    }), C();
  });
  try {
    y = (await D("/api/listings?page_size=36")).items || [];
    const L = document.getElementById("home-spotlight"), V = document.getElementById("rail-cars-track"), B = document.getElementById("rail-bikes-track"), G = document.getElementById("rail-cars-count"), Ce = document.getElementById("rail-bikes-count");
    if (!y.length) {
      L.innerHTML = ft(
        "No approved vehicles yet",
        "Run scripts/seed_demo.py or sign in as a seller/admin to populate listings."
      );
      return;
    }
    const Z = y.find((X) => X.featured) || y[0];
    L.innerHTML = cp(Z), Gn(L);
    const F = y.filter((X) => X.vehicle.category === "car"), ie = y.filter((X) => X.vehicle.category === "bike");
    G && (G.textContent = `${F.length} vehicle${F.length === 1 ? "" : "s"}`), Ce && (Ce.textContent = `${ie.length} vehicle${ie.length === 1 ? "" : "s"}`), V && (V.innerHTML = F.length ? F.map((X) => Yn(X)).join("") : ft("No approved cars yet", "Submit a car listing or run demo seeder."), Gn(V), Kd("rail-cars")), B && (B.innerHTML = ie.length ? ie.map((X) => Yn(X)).join("") : ft("No approved bikes yet", "Submit a bike listing or run demo seeder."), Gn(B), Kd("rail-bikes"));
  } catch (v) {
    const L = document.getElementById("home-spotlight");
    L && (L.innerHTML = `<div class="alert alert-danger">${o(v.message)}</div>`);
  }
}
async function Sp(c) {
  if (!Q.user) {
    c.innerHTML = ft(
      "Sign in to manage Pre-Purchase Inspections (PPI/PDI)",
      "Customers, inspectors, garage partners, and admins can track inspection bookings, 12-section checklists, evidence, and PDF reports.",
      '<a href="/account" data-link class="btn btn-primary">Sign In</a>'
    );
    return;
  }
  const y = new URLSearchParams(window.location.search);
  let s = y.get("booking") ? Number(y.get("booking")) : null, S = 0;
  const u = Re("inspector", "garage_partner", "admin");
  c.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Verified Diagnostics &amp; Evidence</span>
        <h1 class="h1" style="margin-top:10px;">Pre-Purchase Inspections (PPI / PDI)</h1>
        <p class="muted">12-section component checklist, photo evidence, repair estimates, and admin-reviewed BUY / NEGOTIATE / AVOID reports.</p>
      </div>
      <div class="flex-row">
        <button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="mine">My Bookings</button>
        ${u ? '<button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="assigned">Assigned to Me</button>' : ""}
        ${Re("admin") ? '<button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="all">All Bookings (Admin)</button>' : ""}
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
  let f = Re("inspector", "garage_partner") && !Re("admin") ? "assigned" : "mine";
  const p = () => {
    c.querySelectorAll(".scope-tab").forEach((x) => {
      const m = x.dataset.scope === f;
      x.classList.toggle("btn-primary", m), x.classList.toggle("btn-secondary", !m), x.setAttribute("aria-pressed", String(m));
    }), c.querySelectorAll(".insp-item-btn").forEach((x) => {
      const m = Number(x.dataset.id) === Number(s);
      x.classList.toggle("active", m), x.setAttribute("aria-pressed", String(m)), m ? x.setAttribute("aria-current", "true") : x.removeAttribute("aria-current");
    });
  }, h = async (x = !1) => {
    const m = document.getElementById("insp-list"), C = document.getElementById("insp-detail");
    p();
    try {
      const v = await D(`/api/inspections/bookings?scope=${f}`);
      if (!v.bookings.length) {
        s = null, m.innerHTML = `<p class="small-text muted">No bookings in '${o(f)}' view. Book a PPI from any car/bike listing or Vehicle I Want.</p>`, !x && C && (delete C.dataset.loaded, C.classList.remove("is-loading"), C.innerHTML = '<p class="muted">No inspection bookings found in this view.</p>');
        return;
      }
      (!s || !v.bookings.some((L) => Number(L.id) === Number(s))) && (x || (s = Number(v.bookings[0].id))), m.innerHTML = v.bookings.map(
        (L) => `
          <button type="button" class="insp-item-btn${Number(L.id) === Number(s) ? " active" : ""}" data-id="${L.id}" aria-pressed="${Number(L.id) === Number(s) ? "true" : "false"}">
            <div class="flex-between">
              <strong>#${L.id} • ${o(L.year)} ${o(L.make)} ${o(L.model)}</strong>
              ${$e(L.status)}
            </div>
            <div class="small-text muted">${o(L.location)} • Preferred: ${lt(L.preferred_date)}</div>
            <div class="small-text muted">Fee: ${te(L.fee_amount)} (${o(L.payment_status)})</div>
          </button>`
      ).join(""), m.querySelectorAll(".insp-item-btn").forEach((L) => {
        L.addEventListener("click", () => k(L.dataset.id));
      }), p(), !x && s && await k(s);
    } catch (v) {
      m.innerHTML = `<div class="alert alert-danger">${o(v.message)}</div>`;
    }
  }, k = async (x) => {
    const m = document.getElementById("insp-detail");
    s = Number(x), p();
    const C = ++S;
    m.dataset.loaded === "1" ? m.classList.add("is-loading") : m.innerHTML = '<div class="spinner"></div>';
    try {
      const v = await D(`/api/inspections/bookings/${x}`);
      if (C !== S) return;
      m.classList.remove("is-loading"), m.dataset.loaded = "1";
      const L = v.booking, V = v.vehicle, B = v.assignments[0] || null, G = Re("admin") || B && B.assignee_user_id === Q.user.id && (B.assignee_type !== "garage_partner" || B.acceptance_state === "accepted"), Ce = B && B.assignee_user_id === Q.user.id && B.acceptance_state === "pending", Z = v.report ? `
          <div class="alert ${v.report.recommendation === "BUY" ? "alert-success" : v.report.recommendation === "AVOID" ? "alert-danger" : "alert-warn"}">
            <div class="flex-between">
              <div>
                <strong>Recommendation: ${o(v.report.recommendation)}</strong> (Report v${v.report.version} • ${o(v.report.report_date)})
              </div>
              ${$e(v.report.review_status)}
            </div>
            <p style="margin-top:6px;">${o(v.report.recommendation_reasons)}</p>
            <p class="small-text">
              <strong>Estimated Repair Band:</strong> ${te(v.report.repair_total_low)} – ${te(v.report.repair_total_high)}<br/>
              <strong>Assumptions:</strong> ${o(v.report.repair_assumptions)}
            </p>
            ${v.report.market_val_low !== null ? `
              <p class="small-text">
                <strong>Market Range:</strong> ${te(v.report.market_val_low)} – ${te(v.report.market_val_high)}
                | <strong>Negotiation Band:</strong> ${te(v.report.negotiation_low)} – ${te(v.report.negotiation_high)}<br/>
                <em>Basis: ${o(v.report.valuation_basis)}</em>
              </p>` : `<p class="small-text"><em>${o(v.report.valuation_basis || "Market valuation omitted due to sparse comparables.")}</em></p>`}
            <p class="small-text"><strong>Limitations:</strong> ${o(v.report.limitations)}</p>
            <a href="/api/inspections/bookings/${L.id}/report.pdf" target="_blank" class="btn btn-secondary btn-sm">⬇ Download PDF Report</a>
          </div>` : `<div class="alert alert-info small-text">
             ${v.pending_report_count > 0 ? "An inspection report was submitted and is awaiting admin review/approval." : "No formal report submitted yet."}
           </div>`;
      m.innerHTML = `
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <h2 class="h2">Booking #${L.id} — ${o(V.year)} ${o(V.make)} ${o(V.model)}</h2>
            <p class="small-text muted">${Nt(V.odometer_km)} • ${o(L.location)} • Customer: ${o(v.customer.full_name)}</p>
          </div>
          ${$e(L.status)}
        </div>

        ${B ? `
          <div class="alert alert-info small-text" style="margin-bottom:10px;">
            <strong>Assigned To:</strong> ${o(B.assignee_name)} (${o(B.assignee_type)}) —
            Acceptance: ${$e(B.acceptance_state)}
            ${Ce ? `
              <div class="flex-row" style="margin-top:8px;">
                <button type="button" class="btn btn-success btn-sm" id="btn-accept-assign">Accept Assignment</button>
                <button type="button" class="btn btn-danger btn-sm" id="btn-reject-assign">Reject Assignment</button>
              </div>` : ""}
          </div>` : '<div class="alert alert-warn small-text" style="margin-bottom:10px;">Awaiting admin assignment to an inspector or garage partner.</div>'}

        ${Z}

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
        (F) => `
                  <tr data-key="${o(F.item_key)}">
                    <td><strong>${o(F.item_label)}</strong><div class="small-text muted">${o(F.section.replaceAll("_", " "))}</div></td>
                    <td>
                      <select class="ck-state" ${G ? "" : "disabled"}>
                        <option value="not_tested" ${F.state === "not_tested" ? "selected" : ""}>not_tested</option>
                        <option value="not_checked" ${F.state === "not_checked" ? "selected" : ""}>not_checked</option>
                        <option value="not_applicable" ${F.state === "not_applicable" ? "selected" : ""}>not_applicable</option>
                        <option value="checked" ${F.state === "checked" ? "selected" : ""}>checked</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-cond" ${G ? "" : "disabled"}>
                        <option value="na" ${F.condition_rating === "na" ? "selected" : ""}>na</option>
                        <option value="good" ${F.condition_rating === "good" ? "selected" : ""}>good</option>
                        <option value="fair" ${F.condition_rating === "fair" ? "selected" : ""}>fair</option>
                        <option value="attention" ${F.condition_rating === "attention" ? "selected" : ""}>attention</option>
                        <option value="critical" ${F.condition_rating === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-sev" ${G ? "" : "disabled"}>
                        <option value="none" ${F.severity === "none" ? "selected" : ""}>none</option>
                        <option value="minor" ${F.severity === "minor" ? "selected" : ""}>minor</option>
                        <option value="moderate" ${F.severity === "moderate" ? "selected" : ""}>moderate</option>
                        <option value="major" ${F.severity === "major" ? "selected" : ""}>major</option>
                        <option value="critical" ${F.severity === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td style="min-width:130px;">
                      <input type="number" class="ck-low" value="${F.repair_est_low}" min="0" placeholder="Min" style="width:60px;" ${G ? "" : "disabled"} />
                      <input type="number" class="ck-high" value="${F.repair_est_high}" min="0" placeholder="Max" style="width:60px;" ${G ? "" : "disabled"} />
                    </td>
                    <td style="min-width:160px;">
                      <input type="text" class="ck-defect" value="${o(F.defect_description || F.remarks || "")}" placeholder="Findings / remarks" ${G ? "" : "disabled"} />
                    </td>
                  </tr>`
      ).join("")}
              </tbody>
            </table>
          </div>
          ${G ? '<button type="submit" class="btn btn-primary btn-sm" style="align-self:flex-start;">Save Checklist Progress</button>' : ""}
        </form>

        <div class="section-block" style="margin-top:16px;">
          <h3 class="h3">Photo Evidence (${v.evidence.length})</h3>
          <div class="grid grid-3" style="margin-bottom:10px;">
            ${v.evidence.map(
        (F) => `
              <div class="card" style="padding:8px;">
                <img src="${o(F.url)}" alt="${o(F.caption)}" style="width:100%;height:110px;object-fit:cover;border-radius:6px;" />
                <div class="small-text" style="margin-top:4px;">${o(F.caption)}</div>
              </div>`
      ).join("") || '<p class="small-text muted">No evidence uploaded yet.</p>'}
          </div>
          ${G ? `
            <form id="evidence-form" class="flex-row">
              <input type="file" id="ev-file" accept="image/jpeg,image/png,image/webp" required />
              <input type="text" id="ev-caption" placeholder="Caption linked to finding" required style="padding:6px 10px;border:1px solid var(--border-strong);border-radius:6px;" />
              <button type="submit" class="btn btn-secondary btn-sm">Upload Evidence</button>
            </form>` : ""}
        </div>

        ${G ? `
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
      `, Ce && (m.querySelector("#btn-accept-assign").addEventListener("click", async () => {
        try {
          await D(`/api/inspections/bookings/${L.id}/respond`, {
            method: "POST",
            body: { acceptance_state: "accepted", response_note: "Accepted by partner" }
          }), T("Assignment accepted!", "success"), await k(L.id), h(!0);
        } catch (F) {
          T(F.message, "error");
        }
      }), m.querySelector("#btn-reject-assign").addEventListener("click", async () => {
        try {
          await D(`/api/inspections/bookings/${L.id}/respond`, {
            method: "POST",
            body: { acceptance_state: "rejected", response_note: "Unavailable for slot" }
          }), T("Assignment rejected.", "info"), await k(L.id), h(!0);
        } catch (F) {
          T(F.message, "error");
        }
      })), G && (m.querySelector("#checklist-form").addEventListener("submit", async (F) => {
        F.preventDefault();
        const ie = [];
        m.querySelectorAll("tbody tr[data-key]").forEach((X) => {
          ie.push({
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
          await D(`/api/inspections/bookings/${L.id}/checklist`, { method: "PUT", body: { items: ie } }), T("Checklist saved! (Untested items remain strictly marked not passed.)", "success"), await k(L.id), h(!0);
        } catch (X) {
          T(X.message, "error");
        }
      }), m.querySelector("#evidence-form").addEventListener("submit", async (F) => {
        F.preventDefault();
        const ie = m.querySelector("#ev-file").files[0], X = m.querySelector("#ev-caption").value;
        try {
          const be = await wn(ie, "inspection_evidence", "inspection_booking", L.id);
          await D(`/api/inspections/bookings/${L.id}/evidence`, {
            method: "POST",
            body: { file_id: be.file.id, caption: X }
          }), T("Evidence photo uploaded!", "success"), await k(L.id);
        } catch (be) {
          T(be.message, "error");
        }
      }), m.querySelector("#submit-report-form").addEventListener("submit", async (F) => {
        F.preventDefault();
        const ie = new FormData(F.target);
        try {
          await D(`/api/inspections/bookings/${L.id}/report`, {
            method: "POST",
            body: {
              recommendation: ie.get("recommendation"),
              recommendation_reasons: ie.get("recommendation_reasons"),
              repair_assumptions: ie.get("repair_assumptions")
            }
          }), T("Report submitted for admin approval!", "success"), await k(L.id), h(!0);
        } catch (X) {
          T(X.message, "error");
        }
      }));
    } catch (v) {
      if (C !== S) return;
      m.classList.remove("is-loading"), delete m.dataset.loaded, m.innerHTML = `<div class="alert alert-danger">${o(v.message)}</div>`;
    }
  };
  c.querySelectorAll(".scope-tab").forEach((x) => {
    x.addEventListener("click", () => {
      f = x.dataset.scope, s = null, h();
    });
  }), await h();
}
async function Xd(c, y) {
  const s = y === "bike" ? "Motorcycles & Touring" : "Used Cars Collection", S = new URLSearchParams(window.location.search);
  c.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Verified Marketplace · ${o(y === "bike" ? "2-Wheelers" : "4-Wheelers")}</span>
        <h1 class="h1" style="margin-top:10px;">${o(s)}</h1>
        <p class="muted">Filter by make, model, budget, year, kilometres, fuel, transmission, and city. Demo records are clearly labelled.</p>
      </div>
      <div class="flex-row">
        <a href="/vehicle-want" data-link class="btn btn-secondary">Found a ${y} elsewhere? Evaluate it</a>
      </div>
    </div>

    <form id="market-filter-form" class="card section-block">
      <div class="form-grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));">
        <div class="field">
          <label for="f-q">Keyword</label>
          <input id="f-q" name="q" value="${o(S.get("q") || "")}" placeholder="e.g. Swift, BMW, Classic 350" />
        </div>
        <div class="field">
          <label for="f-make">Make</label>
          <input id="f-make" name="make" value="${o(S.get("make") || "")}" placeholder="e.g. Hyundai, Tata" />
        </div>
        <div class="field">
          <label for="f-min-price">Min Price (₹)</label>
          <input id="f-min-price" name="min_price" type="number" min="0" value="${o(S.get("min_price") || "")}" />
        </div>
        <div class="field">
          <label for="f-max-price">Max Price (₹)</label>
          <input id="f-max-price" name="max_price" type="number" min="0" value="${o(S.get("max_price") || "")}" />
        </div>
        <div class="field">
          <label for="f-min-year">Min Year</label>
          <input id="f-min-year" name="min_year" type="number" min="1980" max="2027" value="${o(S.get("min_year") || "")}" />
        </div>
        <div class="field">
          <label for="f-max-km">Max Km</label>
          <input id="f-max-km" name="max_km" type="number" min="0" value="${o(S.get("max_km") || "")}" />
        </div>
        <div class="field">
          <label for="f-fuel">Fuel</label>
          <select id="f-fuel" name="fuel_type">
            <option value="">Any Fuel</option>
            ${["Petrol", "Diesel", "CNG", "Electric", "Hybrid"].map((p) => `<option value="${p}" ${S.get("fuel_type") === p ? "selected" : ""}>${p}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="f-trans">Transmission</label>
          <select id="f-trans" name="transmission">
            <option value="">Any</option>
            ${["Manual", "Automatic", "CVT", "AMT"].map((p) => `<option value="${p}" ${S.get("transmission") === p ? "selected" : ""}>${p}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="f-location">City / State</label>
          <input id="f-location" name="location" value="${o(S.get("location") || "")}" placeholder="e.g. Pune, Bengaluru" />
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
      <div class="state-box"><div class="spinner"></div><p>Loading ${o(y)}s...</p></div>
    </div>
  `;
  const u = document.getElementById("market-filter-form"), f = async () => {
    const p = document.getElementById("market-results"), h = new FormData(u), k = new URLSearchParams({ category: y, page_size: "24" });
    for (const [x, m] of h.entries())
      String(m).trim() && k.set(x, String(m).trim());
    try {
      const x = await D(`/api/listings?${k.toString()}`);
      if (!x.items.length) {
        p.innerHTML = `<div style="grid-column:1/-1;">${ft("No matching vehicles found", "Try broadening your price, year, or location filters.")}</div>`;
        return;
      }
      const m = String(h.get("q") || "").trim();
      p.innerHTML = x.items.map((C) => Yn(C, { highlightQuery: m })).join(""), Gn(p);
    } catch (x) {
      p.innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${o(x.message)}</div>`;
    }
  };
  u.addEventListener("submit", (p) => {
    p.preventDefault(), f();
  }), document.getElementById("reset-filters-btn").addEventListener("click", () => {
    u.reset(), f();
  }), await f();
}
async function Ep(c, y) {
  var s;
  c.innerHTML = '<div class="state-box"><div class="spinner"></div><p>Loading vehicle showcase...</p></div>';
  try {
    const u = (await D(`/api/listings/${y}`)).listing, f = u.vehicle, p = f.category === "bike" ? Q.publicSettings.inspection_fee_bike : Q.publicSettings.inspection_fee_car, h = u.gallery && u.gallery.length ? `<img src="${o(u.gallery[0].url)}" alt="${o(f.year + " " + f.make + " " + f.model)}" />` : ru(f.category), k = u.gallery && u.gallery.length > 1 ? `<div class="grid grid-2" style="margin-top:16px;">${u.gallery.slice(1).map((m) => `<img src="${o(m.url)}" alt="Additional vehicle view" style="width:100%;max-height:200px;object-fit:contain;border-radius:10px;background:var(--bg-deep);padding:8px;border:1px solid var(--border);" />`).join("")}</div>` : "", x = (((s = u.seller) == null ? void 0 : s.display_name) || "AS").split(" ").filter(Boolean).slice(0, 2).map((m) => m[0].toUpperCase()).join("") || "AS";
    c.innerHTML = `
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
              ${u.is_demo ? ge("DEMO DATA", "demo", "◈") : ""}
              ${ge(u.listing_state, "info", "•")}
              ${ge(`Docs: ${u.document_review_state.replaceAll("_", " ")}`, u.document_review_state === "reviewed" ? "success" : "warn", "✓")}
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
            ${h}
          </div>
        </div>

        <div class="spec-strip">
          <div class="spec-strip-cell spec-strip-price">
            <span class="label">${u.negotiable ? "Asking Price (Negotiable)" : "Fixed Asking Price"}</span>
            <span class="spec-value">${te(u.asking_price)}</span>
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
            <button type="button" id="btn-book-ppi" class="btn btn-accent btn-sm">Book PPI (${te(p)})</button>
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
            ${k}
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
              ${u.completeness.factors.map((m) => `<li>${o(m)}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">03</span>
            <span class="garage-round">${o(x)}</span>
          </div>
          <div>
            <p class="spec-lead"><strong>${o(u.seller.display_name)}</strong> (${o(u.seller.seller_type.replaceAll("_", " "))}) — ${o(u.seller.city || "")}</p>
            <p class="small-text muted" style="margin-top:8px;">Badges strictly describe checked records — separate from seller reputation.</p>
            <div class="flex-row" style="margin-top:12px;">${nu(u.seller.verified_badges)}</div>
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
        T("Please sign in first to book an inspection.", "error"), window.appNavigate("/account");
        return;
      }
      Oe("Book Pre-Purchase Inspection (PPI/PDI)", `
        <div class="alert alert-demo" style="margin-bottom:14px;">
          <strong>Simulated Academic Checkout:</strong> Standard fee ${te(p)} (Comprehensive 1.4x). No real money is charged.
        </div>
        <form id="ppi-book-form" class="form-grid">
          <div class="field">
            <label for="ppi-pkg">Inspection Package</label>
            <select id="ppi-pkg" name="package_type">
              <option value="ppi_standard">PPI Standard (${te(p)})</option>
              <option value="ppi_comprehensive">PPI Comprehensive (${te(Math.round(p * 1.4))})</option>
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
      `, (m) => {
        m.querySelector("#ppi-book-form").addEventListener("submit", async (C) => {
          C.preventDefault();
          const v = new FormData(C.target);
          try {
            const L = await D("/api/inspections/bookings", {
              method: "POST",
              body: {
                listing_id: u.id,
                package_type: v.get("package_type"),
                preferred_date: v.get("preferred_date"),
                location: v.get("location"),
                payment_method: v.get("payment_method"),
                notes: v.get("notes") || null
              }
            });
            Me(), T(`Simulated PPI Booking #${L.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${L.booking.id}`);
          } catch (L) {
            T(L.message, "error");
          }
        });
      });
    }), document.getElementById("btn-chat-seller").addEventListener("click", async () => {
      if (!Q.user) {
        T("Please sign in to message the seller.", "error"), window.appNavigate("/account");
        return;
      }
      if (Q.user.id === u.seller_id) {
        T("This is your own listing.", "info");
        return;
      }
      try {
        const m = await D("/api/conversations", {
          method: "POST",
          body: {
            context_type: "listing",
            context_id: u.id,
            recipient_user_id: u.seller_id,
            initial_message: `Hi, I am interested in your ${f.year} ${f.make} ${f.model} (Listing #${u.id}).`
          }
        });
        window.appNavigate(`/messages?conv=${m.conversation.id}`);
      } catch (m) {
        T(m.message, "error");
      }
    }), document.getElementById("btn-add-to-garage").addEventListener("click", async () => {
      if (!Q.user) {
        T("Sign in to add vehicles to My Garage.", "error"), window.appNavigate("/account");
        return;
      }
      try {
        await D("/api/garage/vehicles", {
          method: "POST",
          body: { listing_id: u.id, current_odometer: f.odometer_km, purchase_price: u.asking_price }
        }), T("Added to My Garage with smart maintenance reminders!", "success"), window.appNavigate("/garage");
      } catch (m) {
        T(m.message, "error");
      }
    }), document.getElementById("btn-report-listing").addEventListener("click", () => {
      if (!Q.user) {
        T("Sign in to report a listing.", "error");
        return;
      }
      Oe("Report Listing", `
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
      `, (m) => {
        m.querySelector("#report-listing-form").addEventListener("submit", async (C) => {
          C.preventDefault();
          const v = new FormData(C.target);
          try {
            await D("/api/complaints", {
              method: "POST",
              body: { target_type: "listing", target_id: u.id, reason: v.get("reason"), details: v.get("details") }
            }), Me(), T("Complaint submitted for admin moderation.", "success");
          } catch (L) {
            T(L.message, "error");
          }
        });
      });
    });
  } catch (S) {
    c.innerHTML = `<div class="alert alert-danger">${o(S.message)}</div>`;
  }
}
async function $p(c) {
  if (!Q.user) {
    c.innerHTML = ft(
      "Sign in to access Messages",
      "Chat safely with sellers, inspectors, and parts suppliers, attach files, or launch a simulated masked call without revealing phone numbers.",
      '<a href="/account" data-link class="btn btn-primary">Sign In</a>'
    );
    return;
  }
  const y = new URLSearchParams(window.location.search);
  let s = y.get("conv") ? Number(y.get("conv")) : null;
  c.innerHTML = `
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
  const S = async () => {
    const f = document.getElementById("conv-list");
    try {
      const p = await D("/api/conversations");
      if (!p.conversations.length) {
        f.innerHTML = '<p class="small-text muted">No conversations yet. Start one from any vehicle listing.</p>';
        return;
      }
      s || (s = p.conversations[0].id), f.innerHTML = p.conversations.map((h) => {
        const k = h.participant_a_id === Q.user.id ? h.participant_b_name : h.participant_a_name;
        return `
            <button type="button" class="card conv-btn" data-id="${h.id}" style="text-align:left;padding:10px;cursor:pointer;border-color:${h.id === s ? "var(--primary)" : "var(--border)"};">
              <div class="flex-between">
                <strong>${o(k)}</strong>
                ${$e(h.status)}
              </div>
              <div class="small-text muted">${o(h.context_type)} ${h.context_id ? `#${h.context_id}` : ""}</div>
              <div class="small-text muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${o(h.last_message || "")}</div>
            </button>`;
      }).join(""), f.querySelectorAll(".conv-btn").forEach((h) => {
        h.addEventListener("click", () => {
          s = Number(h.dataset.id), u(s);
        });
      }), await u(s);
    } catch (p) {
      f.innerHTML = `<div class="alert alert-danger">${o(p.message)}</div>`;
    }
  }, u = async (f) => {
    const p = document.getElementById("conv-thread");
    p.innerHTML = '<div class="spinner"></div>';
    try {
      const h = await D(`/api/conversations/${f}`), k = h.conversation, x = k.participant_a_id === Q.user.id ? k.participant_b : k.participant_a, m = k.status === "blocked";
      p.innerHTML = `
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <h2 class="h2">${o(x ? x.full_name : "Participant")}</h2>
            <span class="small-text muted">Context: ${o(k.context_type)} ${k.context_id ? `#${k.context_id}` : ""}</span>
          </div>
          <div class="flex-row">
            <button type="button" id="btn-sim-call" class="btn btn-secondary btn-sm" ${m ? "disabled" : ""}>📞 Simulated Masked Call</button>
            <button type="button" id="btn-block-conv" class="btn btn-ghost btn-sm">${m ? "Unblock" : "Block"}</button>
            <button type="button" id="btn-report-conv" class="btn btn-ghost btn-sm">⚑ Report</button>
          </div>
        </div>

        <div class="chat-messages">
          ${h.messages.map((v) => `
              <div class="msg-bubble ${v.is_simulated_call_event ? "call-event" : v.sender_id === Q.user.id ? "mine" : ""}">
                <div class="small-text muted"><strong>${o(v.sender_name)}</strong> • ${lt(v.created_at)}</div>
                <div>${o(v.body)}</div>
                ${v.attachment_url ? `<div class="small-text" style="margin-top:4px;"><a href="${o(v.attachment_url)}" target="_blank">📎 ${o(v.attachment_name || "Attachment")}</a></div>` : ""}
              </div>`).join("") || '<p class="small-text muted">No messages yet.</p>'}
        </div>

        ${m ? '<div class="alert alert-danger small-text" style="margin-top:10px;">This conversation is blocked. Messaging is disabled.</div>' : `
          <form id="msg-send-form" class="stack" style="margin-top:12px;">
            <div class="flex-row">
              <input id="msg-body" name="body" required placeholder="Type a message..." style="flex:1;padding:9px 10px;border:1px solid var(--border-strong);border-radius:6px;" />
              <input id="msg-file" type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" style="max-width:210px;" />
              <button type="submit" class="btn btn-primary btn-sm">Send</button>
            </div>
          </form>`}
      `;
      const C = p.querySelector("#msg-send-form");
      C && C.addEventListener("submit", async (v) => {
        v.preventDefault();
        const L = p.querySelector("#msg-body").value, V = p.querySelector("#msg-file");
        try {
          let B = null;
          V.files && V.files[0] && (B = (await wn(V.files[0], "chat_attachment", "conversation", f)).file.id), await D(`/api/conversations/${f}/messages`, {
            method: "POST",
            body: { body: L, attachment_file_id: B }
          }), u(f);
        } catch (B) {
          T(B.message, "error");
        }
      }), p.querySelector("#btn-sim-call").addEventListener("click", async () => {
        try {
          const L = (await D(`/api/conversations/${f}/simulate-call`, { method: "POST" })).simulated_call;
          Oe("Simulated Masked Call (Academic Demo)", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED CALL ONLY:</strong> ${o(L.disclaimer)}
            </div>
            <p><strong>Session Reference:</strong> <code>${o(L.session_ref)}</code></p>
            <p><strong>Simulated Masked Bridge:</strong> <code>${o(L.masked_bridge_number)}</code></p>
            <p><strong>Status:</strong> ${o(L.status)}</p>
          `), u(f);
        } catch (v) {
          T(v.message, "error");
        }
      }), p.querySelector("#btn-block-conv").addEventListener("click", async () => {
        try {
          await D(`/api/conversations/${f}/block?block=${!m}`, { method: "POST" }), T(m ? "Conversation unblocked." : "Conversation blocked.", "info"), S();
        } catch (v) {
          T(v.message, "error");
        }
      }), p.querySelector("#btn-report-conv").addEventListener("click", () => {
        Oe("Report Conversation", `
          <form id="rep-conv-form" class="form-grid">
            <div class="field full"><label>Reason</label><input name="reason" required placeholder="e.g. Spam or abusive message"/></div>
            <div class="field full"><label>Details</label><textarea name="details" required></textarea></div>
            <div class="field full"><button type="submit" class="btn btn-danger">Submit Report</button></div>
          </form>
        `, (v) => {
          v.querySelector("#rep-conv-form").addEventListener("submit", async (L) => {
            L.preventDefault();
            const V = new FormData(L.target);
            try {
              await D("/api/complaints", {
                method: "POST",
                body: { target_type: "conversation", target_id: f, reason: V.get("reason"), details: V.get("details") }
              }), Me(), T("Report submitted for admin review.", "success");
            } catch (B) {
              T(B.message, "error");
            }
          });
        });
      });
    } catch (h) {
      p.innerHTML = `<div class="alert alert-danger">${o(h.message)}</div>`;
    }
  };
  await S();
}
async function xp(c) {
  const y = new URLSearchParams(window.location.search);
  let s = y.get("system_zone") || "", S = [];
  if (Q.user)
    try {
      S = (await D("/api/garage/vehicles")).vehicles || [];
    } catch {
      S = [];
    }
  c.innerHTML = `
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
            ${S.map(
    (p) => `<option value="${p.garage_vehicle.id}" ${String(p.garage_vehicle.id) === y.get("garage_vehicle_id") ? "selected" : ""}>
                  ${o(p.vehicle.year)} ${o(p.vehicle.make)} ${o(p.vehicle.model)} (${o(p.vehicle.category)})
                </option>`
  ).join("")}
          </select>
        </div>
        <div class="field">
          <label for="p-cat">Vehicle Category</label>
          <select id="p-cat" name="vehicle_category">
            <option value="">Cars &amp; Bikes</option>
            <option value="car" ${y.get("vehicle_category") === "car" ? "selected" : ""}>Car</option>
            <option value="bike" ${y.get("vehicle_category") === "bike" ? "selected" : ""}>Bike</option>
          </select>
        </div>
        <div class="field"><label for="p-make">Make</label><input id="p-make" name="make" value="${o(y.get("make") || "")}" placeholder="e.g. Maruti Suzuki" /></div>
        <div class="field"><label for="p-model">Model</label><input id="p-model" name="model" value="${o(y.get("model") || "")}" placeholder="e.g. Swift" /></div>
        <div class="field"><label for="p-year">Year</label><input id="p-year" name="year" type="number" value="${o(y.get("year") || "")}" placeholder="e.g. 2021" /></div>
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
  const u = () => {
    const p = document.getElementById("p-cat").value || "car", h = document.getElementById("parts-diagram-host");
    h.innerHTML = pp(p, s), h.querySelectorAll("[data-zone]").forEach((k) => {
      const x = () => {
        s = k.dataset.zone, u(), f();
      };
      k.addEventListener("click", x), k.addEventListener("keydown", (m) => {
        (m.key === "Enter" || m.key === " ") && (m.preventDefault(), x());
      });
    });
  }, f = async () => {
    const p = document.getElementById("parts-results"), h = new FormData(document.getElementById("parts-filter-form")), k = new URLSearchParams();
    for (const [x, m] of h.entries())
      String(m).trim() && k.set(x, String(m).trim());
    s && k.set("system_zone", s);
    try {
      const x = await D(`/api/parts?${k.toString()}`);
      if (!x.parts.length) {
        p.innerHTML = ft(
          "No matching parts found",
          "Try clearing filters or post a Reverse Auction request so parts sellers can quote you directly.",
          '<a href="/reverse-auction" data-link class="btn btn-primary btn-sm">Post Reverse Auction Request</a>'
        );
        return;
      }
      p.innerHTML = x.parts.map((m) => {
        const C = m.fitment_status === "confirmed_fit" ? ge("Confirmed fit", "accent", "✓") : ge("Possible match — verify before purchase", "warn", "?");
        return `
          <article class="card">
            <div class="flex-between">
              <div>
                <h2 class="h2">${o(m.name)} <span class="small-text muted">(${o(m.brand)})</span></h2>
                <div class="flex-row">
                  ${C}
                  ${ge(m.system_zone.replaceAll("_", " "), "info", "⚙")}
                  ${m.oem_number ? `<span class="mono-tag">OEM: ${o(m.oem_number)}</span>` : ""}
                  ${m.is_safety_critical ? ge("Safety-Critical Component", "danger", "!") : ""}
                </div>
              </div>
              <div style="text-align:right;">
                ${m.min_price !== null ? `<div class="price-tag">${te(m.min_price)}${m.max_price > m.min_price ? " – " + te(m.max_price) : ""}</div>` : ""}
                <button type="button" class="btn btn-ghost btn-sm alert-part-btn" data-part-id="${m.id}">🔔 Availability Alert</button>
              </div>
            </div>

            <p class="small-text muted" style="margin-top:8px;">${o(m.fitment_reason)} ${o(m.description || "")}</p>
            ${m.safety_warning ? `<div class="alert alert-danger small-text" style="margin:8px 0;">${o(m.safety_warning)}</div>` : ""}

            ${m.listings.length ? `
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
                    ${m.listings.map(
          (v) => `
                      <tr>
                        <td><strong>${o(v.seller_name)}</strong><div class="small-text muted">${o(v.location)}</div></td>
                        <td>${ge(v.condition.replaceAll("_", " "), v.condition === "new_oem" ? "success" : "info", "•")}</td>
                        <td class="tabular"><strong>${te(v.price)}</strong></td>
                        <td>${v.stock_qty}</td>
                        <td class="small-text">${o(v.warranty_terms)}<div class="muted">${o(v.return_terms)}</div></td>
                        <td>
                          <button type="button" class="btn btn-primary btn-sm buy-part-btn" data-listing-id="${v.id}" data-part-name="${o(m.name)}" data-price="${v.price}">
                            Order (Simulated)
                          </button>
                        </td>
                      </tr>`
        ).join("")}
                  </tbody>
                </table>
              </div>` : '<p class="small-text muted">Out of stock across active sellers — set an Availability Alert or post a Reverse Auction request.</p>'}

            ${m.alternatives && m.alternatives.length ? `
              <div class="small-text muted" style="margin-top:8px;">
                <strong>Alternative / Related Parts in ${o(m.system_zone)}:</strong>
                ${m.alternatives.map((v) => `${o(v.name)} (${o(v.brand)})`).join(" • ")}
              </div>` : ""}
          </article>`;
      }).join(""), p.querySelectorAll(".alert-part-btn").forEach((m) => {
        m.addEventListener("click", async () => {
          var C;
          if (!Q.user) {
            T("Sign in to enable availability alerts.", "error");
            return;
          }
          try {
            const v = (C = document.getElementById("p-gv")) == null ? void 0 : C.value, L = v ? `?garage_vehicle_id=${encodeURIComponent(v)}` : "";
            await D(`/api/parts/${m.dataset.partId}/alerts${L}`, { method: "POST" }), T("Availability alert enabled!", "success");
          } catch (v) {
            T(v.message, "error");
          }
        });
      }), p.querySelectorAll(".buy-part-btn").forEach((m) => {
        m.addEventListener("click", () => {
          if (!Q.user) {
            T("Please sign in to place a simulated parts order.", "error"), window.appNavigate("/account");
            return;
          }
          Oe("Confirm Simulated Part Order", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>Academic Prototype Notice:</strong> This creates a simulated demo order only. No real charge occurs.
            </div>
            <p>Item: <strong>${o(m.dataset.partName)}</strong> — Unit Price: <strong>${te(m.dataset.price)}</strong></p>
            <form id="sim-part-order-form" class="form-grid">
              <div class="field"><label>Quantity</label><input name="quantity" type="number" min="1" max="10" value="1" required/></div>
              <div class="field"><label>Simulated Method</label><select name="payment_method"><option value="simulated_upi">Simulated UPI</option><option value="simulated_card">Simulated Card</option><option value="direct_agreed">Direct Offline Agreed</option></select></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Confirm Simulated Order</button></div>
            </form>
          `, (C) => {
            C.querySelector("#sim-part-order-form").addEventListener("submit", async (v) => {
              v.preventDefault();
              const L = new FormData(v.target);
              try {
                const V = await D("/api/parts/orders", {
                  method: "POST",
                  body: {
                    part_listing_id: Number(m.dataset.listingId),
                    quantity: Number(L.get("quantity")),
                    payment_method: L.get("payment_method"),
                    confirm_simulated_order: !0
                  }
                });
                Me(), T(`Simulated Order #${V.order.id} created!`, "success"), f();
              } catch (V) {
                T(V.message, "error");
              }
            });
          });
        });
      });
    } catch (x) {
      p.innerHTML = `<div class="alert alert-danger">${o(x.message)}</div>`;
    }
  };
  document.getElementById("parts-filter-form").addEventListener("submit", (p) => {
    p.preventDefault(), f();
  }), document.getElementById("btn-parts-reset").addEventListener("click", () => {
    document.getElementById("parts-filter-form").reset(), s = "", u(), f();
  }), document.getElementById("p-cat").addEventListener("change", u), document.getElementById("p-gv").addEventListener("change", f), document.getElementById("btn-img-identify").addEventListener("click", () => {
    if (!Q.user) {
      T("Sign in to use the assistive part-image helper.", "error");
      return;
    }
    Oe("Assistive Part-Image Identification Helper", `
      <div class="alert alert-warn small-text" style="margin-bottom:10px;">
        <strong>Limitation:</strong> Image-based recognition provides assistive category cues only. An image alone NEVER confirms vehicle fitment.
      </div>
      <form id="part-img-form" class="form-grid">
        <div class="field full"><label>Upload Part Photo (JPEG/PNG/WEBP)</label><input id="pi-file" type="file" accept="image/jpeg,image/png,image/webp" required/></div>
        <div class="field full"><label>Optional Hint (text/label on box)</label><input id="pi-hint" placeholder="e.g. brake pad, oil filter"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Analyze Image Cues</button></div>
      </form>
      <div id="pi-out" style="margin-top:12px;"></div>
    `, (p) => {
      p.querySelector("#part-img-form").addEventListener("submit", async (h) => {
        h.preventDefault();
        const k = new FormData();
        k.append("file", p.querySelector("#pi-file").files[0]), k.append("hint_text", p.querySelector("#pi-hint").value || "");
        try {
          const x = await D("/api/parts/identify-image", { method: "POST", body: k });
          p.querySelector("#pi-out").innerHTML = `
            <div class="alert alert-info small-text">
              <strong>${o(x.fitment_label)}</strong><br/>
              ${x.suggestions.map((m) => `• <strong>${o(m.suggested_category)}</strong>: ${o(m.label)} (${o(m.confidence_note)})`).join("<br/>")}
              <hr style="border:none;border-top:1px solid var(--border);margin:8px 0;"/>
              ${o(x.disclaimer)}
            </div>`;
        } catch (x) {
          T(x.message, "error");
        }
      });
    });
  }), u(), await f();
}
async function Pp(c) {
  c.innerHTML = `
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
  const y = document.getElementById("vw-consent"), s = document.getElementById("vw-contact-wrap");
  y.addEventListener("change", () => {
    s.classList.toggle("hidden", !y.checked);
  }), await (async () => {
    if (Q.user)
      try {
        const u = await D("/api/vehicle-want"), f = document.getElementById("vw-history-list");
        if (!u.requests.length) {
          f.textContent = "No evaluations submitted yet.";
          return;
        }
        f.innerHTML = u.requests.slice(0, 5).map(
          (p) => `
          <div style="border-top:1px solid var(--border);padding:8px 0;">
            <strong>${o(p.year)} ${o(p.make)} ${o(p.model)}</strong> — Asking ${te(p.asking_price)}<br/>
            Indicative: ${te(p.estimate_low)} – ${te(p.estimate_high)} (${lt(p.estimate_date)})
            ${ge(p.status, "info", "•")}
          </div>`
        ).join("");
      } catch {
      }
  })(), document.getElementById("vehicle-want-form").addEventListener("submit", async (u) => {
    if (u.preventDefault(), !Q.user) {
      T("Please sign in first to evaluate and save your request.", "error"), window.appNavigate("/account");
      return;
    }
    const f = new FormData(u.target);
    let p = null;
    const h = document.getElementById("vw-photo");
    try {
      h.files && h.files[0] && (p = (await wn(h.files[0], "private_doc", "vehicle_request")).file.id);
      const k = await D("/api/vehicle-want", {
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
          seller_contact_consent: y.checked,
          seller_contact_note: f.get("seller_contact_note") || null,
          photo_file_id: p
        }
      }), x = k.valuation, m = k.request, C = document.getElementById("vw-result-panel"), v = m.category === "bike" ? Q.publicSettings.inspection_fee_bike : Q.publicSettings.inspection_fee_car;
      C.innerHTML = `
        <div class="card">
          <div class="flex-between">
            <h2 class="h2">Indicative Valuation Result</h2>
            ${ge(`Confidence: ${x.confidence}`, x.confidence === "medium" ? "info" : "warn", "◐")}
          </div>
          <div class="price-tag" style="font-size:1.5rem;margin:6px 0;">
            ${te(x.estimate_low)} – ${te(x.estimate_high)}
          </div>
          <p class="small-text muted">Estimate Date: ${o(x.estimate_date)} • Asking Price: ${te(m.asking_price)} (${Nt(m.odometer_km)})</p>
          ${x.asking_assessment ? `<p class="alert alert-info">${o(x.asking_assessment)}</p>` : ""}
          <p class="small-text"><strong>Data Basis:</strong> ${o(x.data_basis)}</p>
          <p class="small-text"><strong>Missing / Unverified Factors:</strong></p>
          <ul class="small-text muted" style="padding-left:18px;">
            ${x.missing_info.map((L) => `<li>${o(L)}</li>`).join("")}
          </ul>
          <div class="alert alert-warn small-text">${o(x.limitations)}</div>
          <div class="flex-row" style="margin-top:12px;">
            <button type="button" id="vw-book-ppi-btn" class="btn btn-primary">🔍 Request PPI/PDI Inspection (${te(v)})</button>
            <a href="/${m.category === "bike" ? "bikes" : "cars"}?make=${encodeURIComponent(m.make)}" data-link class="btn btn-secondary">Browse Similar Listings</a>
          </div>
        </div>
        ${k.similar_listings.length ? `
          <div class="card">
            <h3 class="h3">Similar Platform Listings</h3>
            <div id="vw-similar-grid" class="other-grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr));padding-top:72px;">${k.similar_listings.map(Yn).join("")}</div>
          </div>` : ""}
      `, Gn(document.getElementById("vw-similar-grid")), document.getElementById("vw-book-ppi-btn").addEventListener("click", async () => {
        try {
          const L = await D("/api/inspections/bookings", {
            method: "POST",
            body: {
              vehicle_request_id: m.id,
              package_type: "ppi_standard",
              preferred_date: new Date(Date.now() + 1728e5).toISOString().slice(0, 10),
              location: m.location,
              notes: `External vehicle evaluation #${m.id}: ${m.year} ${m.make} ${m.model}`,
              payment_method: "simulated_upi"
            }
          });
          T(`Simulated PPI Booking #${L.booking.id} created!`, "success"), window.appNavigate(`/inspections?booking=${L.booking.id}`);
        } catch (L) {
          T(L.message, "error");
        }
      });
    } catch (k) {
      T(k.message, "error");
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
function Cp(c, y, s) {
  return y === "/" || y === "" ? wp(c) : y === "/cars" ? Xd(c, "car") : y === "/bikes" ? Xd(c, "bike") : /^\/listings\/\d+$/.test(y) ? Ep(c, y.split("/")[2]) : y === "/vehicle-want" ? Pp(c) : y === "/inspections" ? Sp(c) : y === "/garage" ? kp(c) : y.startsWith("/garage/shared/") ? _p(c, y.replace("/garage/shared/", "")) : y === "/parts" ? xp(c) : y === "/reverse-auction" ? vp(c) : y === "/messages" ? $p(c) : y === "/account" ? Wa(c, s) : y === "/dashboard/seller" ? gp(c) : y === "/dashboard/parts-seller" ? hp(c) : y === "/dashboard/inspector" ? yp(c) : y === "/dashboard/admin" ? bp(c) : (c.innerHTML = `
    <div class="state-box">
      <h1 class="h2">Page Not Found</h1>
      <p class="muted">The requested route <code></code> does not exist.</p>
      <a href="/" data-link class="btn btn-primary btn-sm">Return Home</a>
    </div>`, c.querySelector("code").textContent = y, Promise.resolve());
}
function Zd() {
  return /* @__PURE__ */ w.createElement("span", { className: "brand" }, "AUTO", /* @__PURE__ */ w.createElement("span", null, "sphere"), /* @__PURE__ */ w.createElement("i", { "aria-hidden": "true" }));
}
function Lp({ onNavigate: c }) {
  const [y, s] = Ee.useState(!1), [S, u] = Ee.useState(""), [f, p] = Ee.useState([]), [h, k] = Ee.useState(!1), x = Ee.useRef(null), m = Ee.useRef(null);
  return Ee.useEffect(() => {
    const C = (L) => {
      x.current && !x.current.contains(L.target) && s(!1);
    }, v = (L) => {
      var V;
      L.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes((V = document.activeElement) == null ? void 0 : V.tagName) ? (L.preventDefault(), s(!0), setTimeout(() => {
        var B;
        return (B = m.current) == null ? void 0 : B.focus();
      }, 20)) : L.key === "Escape" && s(!1);
    };
    return document.addEventListener("click", C), document.addEventListener("keydown", v), () => {
      document.removeEventListener("click", C), document.removeEventListener("keydown", v);
    };
  }, []), Ee.useEffect(() => {
    if (!y) return;
    let C = !1;
    k(!0);
    const v = S.trim() ? `?q=${encodeURIComponent(S.trim())}&page_size=6` : "?page_size=6";
    return D(`/api/listings${v}`).then((L) => {
      C || p(L.items || []);
    }).catch(() => {
      C || p([]);
    }).finally(() => {
      C || k(!1);
    }), () => {
      C = !0;
    };
  }, [y, S]), /* @__PURE__ */ w.createElement("div", { className: `nav-rech${y ? " open" : ""}`, ref: x, role: "search" }, /* @__PURE__ */ w.createElement(
    "button",
    {
      type: "button",
      className: "nr-trigger",
      "aria-expanded": y,
      "aria-label": "Quick search vehicles",
      onClick: () => {
        s((C) => !C), setTimeout(() => {
          var C;
          return (C = m.current) == null ? void 0 : C.focus();
        }, 20);
      }
    },
    /* @__PURE__ */ w.createElement("svg", { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true" }, /* @__PURE__ */ w.createElement("circle", { cx: "11", cy: "11", r: "7" }), /* @__PURE__ */ w.createElement("path", { d: "m20 20-3.5-3.5" })),
    /* @__PURE__ */ w.createElement("span", { className: "nr-ph" }, "Search make, model, city…"),
    /* @__PURE__ */ w.createElement("kbd", { className: "nr-kbd" }, "/")
  ), y && /* @__PURE__ */ w.createElement("div", { className: "nr-panel", role: "region", "aria-label": "Quick search results" }, /* @__PURE__ */ w.createElement("label", { className: "nr-q" }, /* @__PURE__ */ w.createElement("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true" }, /* @__PURE__ */ w.createElement("circle", { cx: "11", cy: "11", r: "7" }), /* @__PURE__ */ w.createElement("path", { d: "m20 20-3.5-3.5" })), /* @__PURE__ */ w.createElement(
    "input",
    {
      ref: m,
      type: "search",
      value: S,
      onChange: (C) => u(C.target.value),
      placeholder: "Search BMW, Swift, Classic 350, Pune…",
      autoComplete: "off"
    }
  )), /* @__PURE__ */ w.createElement("div", { className: "nr-results" }, h ? /* @__PURE__ */ w.createElement("div", { className: "small-text muted", style: { padding: "12px 8px" } }, "Searching listings…") : f.length === 0 ? /* @__PURE__ */ w.createElement("div", { className: "small-text muted", style: { padding: "12px 8px" } }, "No approved vehicles match “", S, "”. Try ", /* @__PURE__ */ w.createElement("a", { href: "/vehicle-want", "data-link": !0, onClick: () => s(!1) }, "Vehicle I Want"), ".") : f.map((C) => {
    var V, B;
    const v = C.vehicle, L = (B = (V = C.gallery) == null ? void 0 : V[0]) == null ? void 0 : B.url;
    return /* @__PURE__ */ w.createElement(
      "a",
      {
        key: C.id,
        href: `/listings/${C.id}`,
        "data-link": !0,
        className: "nr-res",
        onClick: () => s(!1)
      },
      L ? /* @__PURE__ */ w.createElement("img", { src: L, alt: `${v.year} ${v.make} ${v.model}` }) : /* @__PURE__ */ w.createElement("span", { className: "garage-round", style: { width: 48, height: 32, borderRadius: 6, fontSize: 10 } }, v.category.toUpperCase()),
      /* @__PURE__ */ w.createElement("div", { className: "nr-res-txt" }, /* @__PURE__ */ w.createElement("strong", null, v.year, " ", v.make, " ", v.model, " ", v.variant || ""), /* @__PURE__ */ w.createElement("small", null, te(C.asking_price), " · ", v.city, " · ", v.fuel_type))
    );
  })), /* @__PURE__ */ w.createElement("div", { className: "nr-foot" }, /* @__PURE__ */ w.createElement("span", null, f.length, " result", f.length === 1 ? "" : "s"), /* @__PURE__ */ w.createElement("div", { className: "flex-row" }, /* @__PURE__ */ w.createElement("a", { href: "/cars", "data-link": !0, onClick: () => s(!1) }, "All Cars"), /* @__PURE__ */ w.createElement("a", { href: "/bikes", "data-link": !0, onClick: () => s(!1) }, "All Bikes"), /* @__PURE__ */ w.createElement("a", { href: "/parts", "data-link": !0, onClick: () => s(!1) }, "Parts Finder")))));
}
function Np() {
  const c = [];
  return Re("individual_seller", "dealer", "admin") && c.push(["/dashboard/seller", "Seller Workspace"]), Re("parts_seller", "admin") && c.push(["/dashboard/parts-seller", "Parts Seller Workspace"]), Re("inspector", "garage_partner", "admin") && c.push(["/dashboard/inspector", "Inspector / Partner"]), Re("admin") && c.push(["/dashboard/admin", "Admin Dashboard"]), c.length ? /* @__PURE__ */ w.createElement("div", { className: "role-bar" }, /* @__PURE__ */ w.createElement("div", { className: "role-bar-inner" }, /* @__PURE__ */ w.createElement("strong", null, "Workspaces"), c.map(([y, s]) => /* @__PURE__ */ w.createElement("a", { href: y, "data-link": !0, className: "btn btn-ghost btn-sm", key: y }, s)))) : null;
}
function Tp() {
  const c = Ee.useRef(null), [y, s] = Ee.useState(
    () => window.location.pathname + window.location.search
  ), [S, u] = Ee.useState(!1), [f, p] = Ee.useState(!1), [h, k] = Ee.useState(!1), [x, m] = Ee.useState(!1), [, C] = Ee.useState(0), v = y.split("?")[0], L = Q.publicSettings.platform_title || "AutoSphere", V = Ee.useCallback(() => {
    C((Z) => Z + 1);
  }, []);
  Ee.useEffect(() => {
    document.documentElement.dataset.theme = "obsidian", document.body.classList.add("theme-obsidian"), document.body.classList.remove("theme-workspace", "theme-showroom");
  }, []);
  const B = Ee.useCallback((Z) => {
    window.history.pushState({}, "", Z), s(window.location.pathname + window.location.search), u(!1), p(!1), window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  Ee.useEffect(() => {
    const Z = () => k(window.scrollY > 12);
    return Z(), window.addEventListener("scroll", Z, { passive: !0 }), () => window.removeEventListener("scroll", Z);
  }, []), Ee.useEffect(() => {
    window.appNavigate = B;
    const Z = () => s(window.location.pathname + window.location.search), F = (X) => {
      if (X.defaultPrevented || X.button !== 0 || X.metaKey || X.ctrlKey || X.shiftKey || X.altKey) return;
      const be = X.target.closest("a[data-link]");
      !be || be.target === "_blank" || (X.preventDefault(), B(be.getAttribute("href")));
    }, ie = (X) => {
      X.key === "Escape" && (Me(), p(!1), u(!1));
    };
    return window.addEventListener("popstate", Z), document.addEventListener("click", F), document.addEventListener("keydown", ie), sn().then(() => m(!0)), () => {
      window.removeEventListener("popstate", Z), document.removeEventListener("click", F), document.removeEventListener("keydown", ie), delete window.appNavigate;
    };
  }, [B]), Ee.useEffect(() => {
    if (!x || !c.current) return;
    const Z = c.current;
    Z.innerHTML = '<div class="state-box"><div class="spinner" aria-hidden="true"></div><p>Loading platform workspace...</p></div>';
    let F = !0;
    return Promise.resolve().then(() => Cp(Z, v, V)).catch((ie) => {
      if (!F) return;
      const X = document.createElement("div");
      X.className = "alert alert-danger", X.textContent = ie.message || "Unable to load this page.", Z.replaceChildren(X);
    }), () => {
      F = !1;
    };
  }, [y, v, x, V]);
  const G = Q.user ? `${Q.user.full_name.split(" ")[0]}${Q.unreadNotifications > 0 ? ` (${Q.unreadNotifications})` : ""}` : "Sign in", Ce = Re("individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin");
  return /* @__PURE__ */ w.createElement(w.Fragment, null, /* @__PURE__ */ w.createElement("a", { href: "#main-content", className: "skip-link" }, "Skip to main content"), /* @__PURE__ */ w.createElement("header", { className: `site-header${h ? " scrolled" : ""}${f ? " mega-open" : ""}` }, /* @__PURE__ */ w.createElement("div", { className: "nav-frost", "aria-hidden": "true" }, /* @__PURE__ */ w.createElement("div", null), /* @__PURE__ */ w.createElement("div", null), /* @__PURE__ */ w.createElement("div", null), /* @__PURE__ */ w.createElement("div", null)), /* @__PURE__ */ w.createElement("div", { className: "site-header-bar" }, /* @__PURE__ */ w.createElement("div", { className: "header-left" }, /* @__PURE__ */ w.createElement("a", { href: "/", "data-link": !0, "aria-label": "AutoSphere Home", onClick: () => p(!1) }, /* @__PURE__ */ w.createElement(Zd, null)), /* @__PURE__ */ w.createElement(
    "button",
    {
      type: "button",
      className: "mega-trigger",
      "aria-expanded": f,
      "aria-controls": "mega-menu",
      onClick: () => p((Z) => !Z)
    },
    /* @__PURE__ */ w.createElement("span", null, "Menu"),
    /* @__PURE__ */ w.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, /* @__PURE__ */ w.createElement("path", { d: "m6 9 6 6 6-6" }))
  ), /* @__PURE__ */ w.createElement("nav", { className: "primary-nav", "aria-label": "Primary navigation" }, Wl.slice(0, 6).map(({ href: Z, label: F }) => /* @__PURE__ */ w.createElement(
    "a",
    {
      href: Z,
      "data-link": !0,
      className: `nav-link${(Z === "/" ? v === "/" : v.startsWith(Z)) ? " active" : ""}`,
      key: Z
    },
    F
  )))), v !== "/" ? /* @__PURE__ */ w.createElement(Lp, { onNavigate: B }) : /* @__PURE__ */ w.createElement("div", null), /* @__PURE__ */ w.createElement("div", { className: "header-right" }, /* @__PURE__ */ w.createElement("nav", { className: "primary-nav", "aria-label": "Lifecycle tools" }, Wl.slice(6).map(({ href: Z, label: F }) => /* @__PURE__ */ w.createElement(
    "a",
    {
      href: Z,
      "data-link": !0,
      className: `nav-link${v.startsWith(Z) ? " active" : ""}`,
      key: Z
    },
    F
  ))), /* @__PURE__ */ w.createElement("a", { href: "/account", "data-link": !0, className: "nav-pill-btn" }, /* @__PURE__ */ w.createElement("span", null, G)), /* @__PURE__ */ w.createElement(
    "button",
    {
      type: "button",
      className: "mobile-nav-toggle",
      "aria-expanded": S,
      "aria-controls": "mobile-nav",
      onClick: () => u((Z) => !Z)
    },
    /* @__PURE__ */ w.createElement("span", null, S ? "Close" : "Menu"),
    /* @__PURE__ */ w.createElement("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", "aria-hidden": "true" }, S ? /* @__PURE__ */ w.createElement("path", { d: "M18 6 6 18M6 6l12 12" }) : /* @__PURE__ */ w.createElement(w.Fragment, null, /* @__PURE__ */ w.createElement("path", { d: "M4 7h16" }), /* @__PURE__ */ w.createElement("path", { d: "M4 12h16" }), /* @__PURE__ */ w.createElement("path", { d: "M4 17h16" })))
  ))), /* @__PURE__ */ w.createElement(Np, null)), f && /* @__PURE__ */ w.createElement("div", { className: "mega-menu", id: "mega-menu" }, /* @__PURE__ */ w.createElement("div", { className: "mega-inner" }, /* @__PURE__ */ w.createElement("div", { className: "mega-col" }, /* @__PURE__ */ w.createElement("span", { className: "mega-label" }, "Marketplace"), /* @__PURE__ */ w.createElement("a", { href: "/", "data-link": !0, className: v === "/" ? "active" : "" }, "Home Collection"), /* @__PURE__ */ w.createElement("a", { href: "/cars", "data-link": !0, className: v === "/cars" ? "active" : "" }, "Used Cars"), /* @__PURE__ */ w.createElement("a", { href: "/bikes", "data-link": !0, className: v === "/bikes" ? "active" : "" }, "Used Bikes"), /* @__PURE__ */ w.createElement("a", { href: "/vehicle-want", "data-link": !0, className: v === "/vehicle-want" ? "active" : "" }, "Vehicle I Want")), /* @__PURE__ */ w.createElement("div", { className: "mega-col" }, /* @__PURE__ */ w.createElement("span", { className: "mega-label" }, "Inspect & Own"), /* @__PURE__ */ w.createElement("a", { href: "/inspections", "data-link": !0, className: v === "/inspections" ? "active" : "" }, "PPI / PDI Inspections"), /* @__PURE__ */ w.createElement("a", { href: "/garage", "data-link": !0, className: v === "/garage" ? "active" : "" }, "My Garage"), /* @__PURE__ */ w.createElement("a", { href: "/parts", "data-link": !0, className: v === "/parts" ? "active" : "" }, "Smart Parts Finder"), /* @__PURE__ */ w.createElement("a", { href: "/reverse-auction", "data-link": !0, className: v === "/reverse-auction" ? "active" : "" }, "Reverse Auction")), /* @__PURE__ */ w.createElement("div", { className: "mega-col" }, /* @__PURE__ */ w.createElement("span", { className: "mega-label" }, "Account & Trust"), /* @__PURE__ */ w.createElement("a", { href: "/messages", "data-link": !0, className: v === "/messages" ? "active" : "" }, "Messages & Masked Call"), /* @__PURE__ */ w.createElement("a", { href: "/account", "data-link": !0, className: v === "/account" ? "active" : "" }, "Account & Verification"), Re("individual_seller", "dealer", "admin") && /* @__PURE__ */ w.createElement("a", { href: "/dashboard/seller", "data-link": !0 }, "Seller Workspace"), Re("admin") && /* @__PURE__ */ w.createElement("a", { href: "/dashboard/admin", "data-link": !0 }, "Admin Dashboard")), /* @__PURE__ */ w.createElement("a", { href: "/inspections", "data-link": !0, className: "mega-feature" }, /* @__PURE__ */ w.createElement("div", null, /* @__PURE__ */ w.createElement("small", null, "Academic Prototype · ₹0 Local Mode"), /* @__PURE__ */ w.createElement("strong", null, "Discover → Inspect → Buy → Own → Maintain → Resell"), /* @__PURE__ */ w.createElement("p", null, "Every vehicle connects across verified seller badges, 12-section PPI checklists, My Garage tracking, and Reverse Auctions.")), /* @__PURE__ */ w.createElement("span", { className: "btn btn-primary btn-sm", style: { alignSelf: "flex-start" } }, "Open PPI Reports")))), S && /* @__PURE__ */ w.createElement("nav", { id: "mobile-nav", className: "mobile-nav", "aria-label": "Mobile navigation" }, Wl.map(({ href: Z, label: F }) => /* @__PURE__ */ w.createElement("a", { href: Z, "data-link": !0, key: Z }, F)), /* @__PURE__ */ w.createElement("a", { href: "/account", "data-link": !0 }, "Account (", G, ")")), /* @__PURE__ */ w.createElement(
    "main",
    {
      id: "main-content",
      key: y,
      ref: c,
      className: `container main-shell${Ce ? " has-role-bar" : ""}`,
      tabIndex: "-1"
    },
    !x && /* @__PURE__ */ w.createElement("div", { className: "state-box" }, /* @__PURE__ */ w.createElement("div", { className: "spinner", "aria-hidden": "true" }), /* @__PURE__ */ w.createElement("p", null, "Loading platform workspace..."))
  ), /* @__PURE__ */ w.createElement("footer", { className: "alpine-footer" }, /* @__PURE__ */ w.createElement("div", { className: "footer-horizon", "aria-hidden": "true" }, /* @__PURE__ */ w.createElement("svg", { viewBox: "0 0 1440 320", preserveAspectRatio: "none" }, /* @__PURE__ */ w.createElement("defs", null, /* @__PURE__ */ w.createElement("radialGradient", { id: "footer-glow", cx: "50%", cy: "100%", r: "75%" }, /* @__PURE__ */ w.createElement("stop", { offset: "0%", stopColor: "rgba(13, 110, 253, 0.16)" }), /* @__PURE__ */ w.createElement("stop", { offset: "55%", stopColor: "rgba(236, 0, 0, 0.08)" }), /* @__PURE__ */ w.createElement("stop", { offset: "100%", stopColor: "transparent" }))), /* @__PURE__ */ w.createElement("rect", { width: "1440", height: "320", fill: "url(#footer-glow)" }), /* @__PURE__ */ w.createElement(
    "path",
    {
      d: "M0 280 L190 215 L360 250 L540 168 L740 230 L960 154 L1180 220 L1340 185 L1440 235 L1440 320 L0 320 Z",
      fill: "rgba(255, 255, 255, 0.025)"
    }
  ), /* @__PURE__ */ w.createElement(
    "path",
    {
      d: "M0 300 L260 255 L460 275 L690 210 L890 265 L1120 205 L1440 270 L1440 320 L0 320 Z",
      fill: "rgba(0, 0, 0, 0.35)"
    }
  ))), /* @__PURE__ */ w.createElement("div", { className: "footer-80k" }, /* @__PURE__ */ w.createElement("div", { className: "f-brand" }, /* @__PURE__ */ w.createElement("a", { href: "/", "data-link": !0, "aria-label": "AutoSphere Home" }, /* @__PURE__ */ w.createElement(Zd, null)), /* @__PURE__ */ w.createElement("p", null, "Unified automotive marketplace & vehicle lifecycle prototype for cars and bikes. Discover → Inspect → Buy → Own → Maintain → Repair → Resell.")), /* @__PURE__ */ w.createElement("div", { className: "f-cols" }, /* @__PURE__ */ w.createElement("nav", { className: "f-col", "aria-label": "Marketplace" }, /* @__PURE__ */ w.createElement("span", { className: "f-title" }, "Marketplace"), /* @__PURE__ */ w.createElement("ul", null, /* @__PURE__ */ w.createElement("li", null, /* @__PURE__ */ w.createElement("a", { href: "/", "data-link": !0 }, "Featured Collection")), /* @__PURE__ */ w.createElement("li", null, /* @__PURE__ */ w.createElement("a", { href: "/cars", "data-link": !0 }, "Used Cars")), /* @__PURE__ */ w.createElement("li", null, /* @__PURE__ */ w.createElement("a", { href: "/bikes", "data-link": !0 }, "Used Bikes")), /* @__PURE__ */ w.createElement("li", null, /* @__PURE__ */ w.createElement("a", { href: "/vehicle-want", "data-link": !0 }, "Vehicle I Want")))), /* @__PURE__ */ w.createElement("nav", { className: "f-col", "aria-label": "Lifecycle Tools" }, /* @__PURE__ */ w.createElement("span", { className: "f-title" }, "Lifecycle & Parts"), /* @__PURE__ */ w.createElement("ul", null, /* @__PURE__ */ w.createElement("li", null, /* @__PURE__ */ w.createElement("a", { href: "/inspections", "data-link": !0 }, "PPI / PDI Reports")), /* @__PURE__ */ w.createElement("li", null, /* @__PURE__ */ w.createElement("a", { href: "/garage", "data-link": !0 }, "My Garage")), /* @__PURE__ */ w.createElement("li", null, /* @__PURE__ */ w.createElement("a", { href: "/parts", "data-link": !0 }, "Smart Parts Finder")), /* @__PURE__ */ w.createElement("li", null, /* @__PURE__ */ w.createElement("a", { href: "/reverse-auction", "data-link": !0 }, "Reverse Auction")))), /* @__PURE__ */ w.createElement("nav", { className: "f-col", "aria-label": "Platform" }, /* @__PURE__ */ w.createElement("span", { className: "f-title" }, "Account & Trust"), /* @__PURE__ */ w.createElement("ul", null, /* @__PURE__ */ w.createElement("li", null, /* @__PURE__ */ w.createElement("a", { href: "/messages", "data-link": !0 }, "Messages & Masked Call")), /* @__PURE__ */ w.createElement("li", null, /* @__PURE__ */ w.createElement("a", { href: "/account", "data-link": !0 }, "Account & Demo Sign-In")), /* @__PURE__ */ w.createElement("li", null, /* @__PURE__ */ w.createElement("a", { href: "/docs", target: "_blank", rel: "noreferrer" }, "OpenAPI Docs"))))), /* @__PURE__ */ w.createElement("div", { className: "f-bottom" }, /* @__PURE__ */ w.createElement("span", null, L, " · ₹0 Academic Prototype — Simulated payments, masked calls & demo inventory only."), /* @__PURE__ */ w.createElement("span", { className: "f-legal" }, /* @__PURE__ */ w.createElement("span", null, "Indicative valuations are not certified appraisals"), /* @__PURE__ */ w.createElement("span", null, "Untested PPI items never imply passed"))))), /* @__PURE__ */ w.createElement("div", { id: "toast-region", className: "toast-region", "aria-live": "polite", "aria-atomic": "true" }), /* @__PURE__ */ w.createElement(
    "div",
    {
      id: "modal-root",
      className: "modal-backdrop hidden",
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "modal-title",
      onClick: (Z) => {
        Z.target === Z.currentTarget && Me();
      }
    },
    /* @__PURE__ */ w.createElement("div", { className: "modal-panel" }, /* @__PURE__ */ w.createElement("div", { className: "modal-header" }, /* @__PURE__ */ w.createElement("h2", { id: "modal-title", className: "h3" }, "Dialog"), /* @__PURE__ */ w.createElement("button", { id: "modal-close-btn", type: "button", className: "btn btn-ghost btn-sm", "aria-label": "Close dialog", onClick: Me }, "Close")), /* @__PURE__ */ w.createElement("div", { id: "modal-body", className: "modal-body" }))
  ));
}
sp.createRoot(document.getElementById("root")).render(/* @__PURE__ */ w.createElement(Tp, null));
