!(function (t) {
    var i = {};
    function r(n) {
        if (i[n]) return i[n].exports;
        var e = (i[n] = { i: n, l: !1, exports: {} });
        return t[n].call(e.exports, e, e.exports, r), (e.l = !0), e.exports;
    }
    (r.m = t),
        (r.c = i),
        (r.d = function (n, e, t) {
            r.o(n, e) || Object.defineProperty(n, e, { enumerable: !0, get: t });
        }),
        (r.r = function (n) {
            "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(n, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(n, "__esModule", { value: !0 });
        }),
        (r.t = function (e, n) {
            if ((1 & n && (e = r(e)), 8 & n)) return e;
            if (4 & n && "object" == typeof e && e && e.__esModule) return e;
            var t = Object.create(null);
            if ((r.r(t), Object.defineProperty(t, "default", { enumerable: !0, value: e }), 2 & n && "string" != typeof e))
                for (var i in e)
                    r.d(
                        t,
                        i,
                        function (n) {
                            return e[n];
                        }.bind(null, i)
                    );
            return t;
        }),
        (r.n = function (n) {
            var e =
                n && n.__esModule
                    ? function () {
                          return n.default;
                      }
                    : function () {
                          return n;
                      };
            return r.d(e, "a", e), e;
        }),
        (r.o = function (n, e) {
            return Object.prototype.hasOwnProperty.call(n, e);
        }),
        (r.p = ""),
        r((r.s = 21));
})({
    0: function (n, e, t) {
        "use strict";
        t.d(e, "a", function () {
            return r;
        }),
            t.d(e, "b", function () {
                return o;
            });
        var i = t(3);
        function r(n) {
            var e = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : function () {};
            chrome.storage.local.get(n, function (n) {
                e(n);
            });
        }
        function o(n) {
            chrome.storage.local.set(Object(i.b)(n));
        }
    },
    21: function (n, e, t) {
        "use strict";
        t.r(e);
        var i = t(4),
            r = t(3),
            o = t(7),
            u = Object(o.e)("googledocs/annotatecanvas.js"),
            c = Object(o.e)("googledocs/patchcanvas.js");
        Object(r.l)(u),
            Object(o.g)({ type: "getTabInfo" }, function (n) {
                var e = Object(r.c)(n.url),
                    t = e ? e.host : "";
                i.getDomainState(t).then(function (n) {
                    (n.isEnabledForAllSites && n.isBlacklistedDomain) || ((n.isEnabledForAllSites || n.isWhitelistedDomain) && Object(r.l)(c));
                });
            });
    },
    3: function (n, e, t) {
        "use strict";
        function i(n) {
            var e = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : "text/javascript";
            !(function (n) {
                for (var e = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : "text/javascript", t = document.getElementsByTagName("script"), i = 0; i < t.length; i++) if (t[i].src === n && t[i].type === e) return 1;
                return;
            })(n, e) ||
                (function (n) {
                    for (var e = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : "text/javascript", t = document.getElementsByTagName("script"), i = 0; i < t.length; i++) t[i].src === n && t[i].type === e && t[i].remove();
                })(n, e);
            var t = document.createElement("script"),
                i = document.head || document.documentElement;
            (t.type = e), (t.charset = "UTF-8"), (t.async = !1), (t.src = n), i.appendChild(t);
        }
        function r(n) {
            try {
                return new URL(n), !0;
            } catch (n) {
                return !1;
            }
        }
        function o() {
            return new Date().getTime().toString(36) + Math.random().toString(36).substr(2, 9);
        }
        function u(n) {
            document.documentElement.lang = n;
        }
        function c(n, e) {
            return setTimeout(e, n);
        }
        function a(n) {
            return JSON.parse(JSON.stringify(n));
        }
        function s(n) {
            !(function (n) {
                var e = ["mce-content-body", "fullsize", "wiki-content", "page-edit"];
                if (!n.iframe) return;
                for (var t = 0; t < e.length; t++) if (!n.element.classList.contains(e[t])) return;
                return 1;
            })(n) || (n.element.style.height = "auto");
        }
        function f(n, e) {
            document.body &&
                "jira" === document.body.id &&
                "textarea" === n.element.type &&
                n.element.parentNode &&
                "h1" === n.element.parentNode.nodeName.toLowerCase() &&
                n.element.parentNode.hasAttribute("data-testid") &&
                n.element.parentNode.getAttribute("data-testid").includes("summary") &&
                ((e.aiWritingAssistant = !1), (e.actionItems = ["ignoreAll", "toggle", "addWord", "report"]));
        }
        function l(n, e) {
            if (window.location.href.includes("docs.google.com/spreadsheets/") && ((e.enableBadgeButton = !1), n.element.parentNode && "t-formula-bar-input" === n.element.parentNode.id)) return !1;
        }
        function d(n, e) {
            var t = n.indexOf(e);
            -1 !== t && n.splice(t, 1);
        }
        function g(n) {
            var e = [];
            return (
                Object.keys(n).forEach(function (n) {
                    e.push(n);
                }),
                e
            );
        }
        function m(n) {
            var e = r(n) ? n : "https://".concat(n);
            return r(e) ? new URL(e).host : "";
        }
        function h(n) {
            return r(n) ? new URL(n) : null;
        }
        function p(n) {
            var e = new CustomEvent(n, 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : {});
            return document.dispatchEvent(e);
        }
        function v(n) {
            window.TAB_URL = n;
        }
        function b() {
            return window.TAB_URL || "";
        }
        t.d(e, "l", function () {
            return i;
        }),
            t.d(e, "k", function () {
                return r;
            }),
            t.d(e, "g", function () {
                return o;
            }),
            t.d(e, "n", function () {
                return u;
            }),
            t.d(e, "p", function () {
                return c;
            }),
            t.d(e, "b", function () {
                return a;
            }),
            t.d(e, "f", function () {
                return s;
            }),
            t.d(e, "a", function () {
                return f;
            }),
            t.d(e, "j", function () {
                return l;
            }),
            t.d(e, "d", function () {
                return d;
            }),
            t.d(e, "m", function () {
                return g;
            }),
            t.d(e, "i", function () {
                return m;
            }),
            t.d(e, "c", function () {
                return h;
            }),
            t.d(e, "e", function () {
                return p;
            }),
            t.d(e, "o", function () {
                return v;
            }),
            t.d(e, "h", function () {
                return b;
            });
    },
    4: function (n, e, t) {
        "use strict";
        t.r(e),
            t.d(e, "setDefaults", function () {
                return on;
            }),
            t.d(e, "setServiceData", function () {
                return un;
            }),
            t.d(e, "getServiceInfo", function () {
                return cn;
            }),
            t.d(e, "isIgnoredByServiceDomain", function () {
                return an;
            }),
            t.d(e, "isIgnoredSpecialProtocol", function () {
                return sn;
            }),
            t.d(e, "isUserLogged", function () {
                return fn;
            }),
            t.d(e, "getRemainedDaysCount", function () {
                return ln;
            }),
            t.d(e, "getUserName", function () {
                return dn;
            }),
            t.d(e, "addToBlacklistedDomains", function () {
                return gn;
            }),
            t.d(e, "removeFromBlacklistedDomains", function () {
                return mn;
            }),
            t.d(e, "isBlacklistedDomain", function () {
                return hn;
            }),
            t.d(e, "getBlacklistedDomains", function () {
                return pn;
            }),
            t.d(e, "addToWhitelistedDomains", function () {
                return vn;
            }),
            t.d(e, "removeFromWhitelistedDomains", function () {
                return bn;
            }),
            t.d(e, "isWhitelistedDomain", function () {
                return yn;
            }),
            t.d(e, "getWhitelistedDomains", function () {
                return Pn;
            }),
            t.d(e, "addToSkippedUrls", function () {
                return wn;
            }),
            t.d(e, "removeFromSkippedUrls", function () {
                return Dn;
            }),
            t.d(e, "isSkippedUrl", function () {
                return On;
            }),
            t.d(e, "setAuthPath", function () {
                return Sn;
            }),
            t.d(e, "getAuthPath", function () {
                return kn;
            }),
            t.d(e, "setConfig", function () {
                return jn;
            }),
            t.d(e, "setLanguage", function () {
                return Nn;
            }),
            t.d(e, "setDefaultLanguage", function () {
                return Bn;
            }),
            t.d(e, "setLocalization", function () {
                return An;
            }),
            t.d(e, "setSpellingSuggestions", function () {
                return Rn;
            }),
            t.d(e, "setGrammarSuggestions", function () {
                return En;
            }),
            t.d(e, "setStyleGuideSuggestions", function () {
                return Un;
            }),
            t.d(e, "setAutocorrect", function () {
                return Ln;
            }),
            t.d(e, "setAutocomplete", function () {
                return In;
            }),
            t.d(e, "setAiWritingAssistant", function () {
                return Cn;
            }),
            t.d(e, "getConfig", function () {
                return xn;
            }),
            t.d(e, "setEnabledForAllSites", function () {
                return Tn;
            }),
            t.d(e, "getEnabledForAllSites", function () {
                return _n;
            }),
            t.d(e, "getPageInfo", function () {
                return qn;
            }),
            t.d(e, "getDomainState", function () {
                return Wn;
            }),
            t.d(e, "getDomainBasedConfig", function () {
                return Fn;
            }),
            t.d(e, "nullifyLastTime", function () {
                return Mn;
            });
        var p = t(0),
            c = { "docs.google.com": ["docs.google.com/document/", "docs.google.com/spreadsheets/", "docs.google.com/forms/"] };
        function i() {
            p.a("ignoredByServiceDomains", function (n) {
                n.hasOwnProperty("ignoredByServiceDomains") || p.b({ ignoredByServiceDomains: [] });
            });
        }
        function o(o, u) {
            return new Promise(function (i, r) {
                p.a("ignoredByServiceDomains", function (n) {
                    if (n.hasOwnProperty("ignoredByServiceDomains")) {
                        var e = n.ignoredByServiceDomains.includes(o),
                            t =
                                0 <
                                (c[o] || []).filter(function (n) {
                                    return u.includes(n);
                                }).length;
                        i(e && !t);
                    } else r(new Error("ignoredByServiceDomains is undefined"));
                });
            });
        }
        function r() {
            p.a("ignoredSpecialProtocols", function (n) {
                n.hasOwnProperty("ignoredSpecialProtocols") || p.b({ ignoredSpecialProtocols: [] });
            });
        }
        function a(r) {
            return new Promise(function (t, i) {
                p.a("ignoredSpecialProtocols", function (n) {
                    if (n.hasOwnProperty("ignoredSpecialProtocols")) {
                        var e = n.ignoredSpecialProtocols.includes(r.slice(0, -1));
                        t(e);
                    } else i(new Error("ignoredSpecialProtocols is undefined"));
                });
            });
        }
        function u() {
            p.a("logged", function (n) {
                n.hasOwnProperty("logged") || p.b({ logged: !1 });
            }),
                p.a("remainedDays", function (n) {
                    n.hasOwnProperty("remainedDays") || p.b({ remainedDays: 0 });
                }),
                p.a("userName", function (n) {
                    n.hasOwnProperty("userName") || p.b({ userName: "" });
                });
        }
        function s() {
            return new Promise(function (e) {
                p.a("logged", function (n) {
                    e(n.logged);
                });
            });
        }
        function f() {
            return new Promise(function (e) {
                p.a("remainedDays", function (n) {
                    e(n.remainedDays);
                });
            });
        }
        function l() {
            return new Promise(function (e) {
                p.a("userName", function (n) {
                    e(n.userName);
                });
            });
        }
        function d() {
            p.a("blacklistedDomains", function (n) {
                g(n);
            });
        }
        function g(n) {
            n.hasOwnProperty("blacklistedDomains") || p.b({ blacklistedDomains: {} });
        }
        function m(e) {
            p.a("blacklistedDomains", function (n) {
                !(function (n, e) {
                    var t = n.blacklistedDomains;
                    if (t[e]) return;
                    (t[e] = !0), p.b({ blacklistedDomains: t });
                })(n, e);
            });
        }
        function h(e) {
            p.a("blacklistedDomains", function (n) {
                !(function (n, e) {
                    var t = n.blacklistedDomains;
                    if (!t[e]) return;
                    delete t[e], p.b({ blacklistedDomains: t });
                })(n, e);
            });
        }
        function v(i) {
            return new Promise(function (e, t) {
                p.a("blacklistedDomains", function (n) {
                    n.hasOwnProperty("blacklistedDomains") ? e(n.blacklistedDomains.hasOwnProperty(i)) : t(new Error("blacklistedDomains is undefined"));
                });
            });
        }
        function b() {
            p.a("whitelistedDomains", function (n) {
                y(n);
            });
        }
        function y(n) {
            n.hasOwnProperty("whitelistedDomains") || p.b({ whitelistedDomains: {} });
        }
        function P(e) {
            p.a("whitelistedDomains", function (n) {
                !(function (n, e) {
                    var t = n.whitelistedDomains;
                    if (t[e]) return;
                    (t[e] = !0), p.b({ whitelistedDomains: t });
                })(n, e);
            });
        }
        function w(e) {
            p.a("whitelistedDomains", function (n) {
                !(function (n, e) {
                    var t = n.whitelistedDomains;
                    if (!t[e]) return;
                    delete t[e], p.b({ whitelistedDomains: t });
                })(n, e);
            });
        }
        function D(i) {
            return new Promise(function (e, t) {
                p.a("whitelistedDomains", function (n) {
                    n.hasOwnProperty("whitelistedDomains") ? e(n.whitelistedDomains.hasOwnProperty(i)) : t(new Error("whitelistedDomains is undefined"));
                });
            });
        }
        function O() {
            p.a("skippedUrls", function (n) {
                n.hasOwnProperty("skippedUrls") || p.b({ skippedUrls: {} });
            });
        }
        function S(e) {
            p.a("skippedUrls", function (n) {
                !(function (n, e) {
                    var t = n.skippedUrls;
                    if (t[e]) return;
                    (t[e] = !0), p.b({ skippedUrls: t });
                })(n, e);
            });
        }
        function k(e) {
            p.a("skippedUrls", function (n) {
                !(function (n, e) {
                    var t = n.skippedUrls;
                    if (!t[e]) return;
                    delete t[e], p.b({ skippedUrls: t });
                })(n, e);
            });
        }
        function j(i) {
            return new Promise(function (e, t) {
                p.a("skippedUrls", function (n) {
                    n.hasOwnProperty("skippedUrls") ? e(n.skippedUrls.hasOwnProperty(i)) : t(new Error("skippedUrls is undefined"));
                });
            });
        }
        var N = t(5);
        function B(e, n) {
            var t = Object.keys(e);
            if (Object.getOwnPropertySymbols) {
                var i = Object.getOwnPropertySymbols(e);
                n &&
                    (i = i.filter(function (n) {
                        return Object.getOwnPropertyDescriptor(e, n).enumerable;
                    })),
                    t.push.apply(t, i);
            }
            return t;
        }
        function A(e) {
            for (var n = 1; n < arguments.length; n++) {
                var t = null != arguments[n] ? arguments[n] : {};
                n % 2
                    ? B(Object(t), !0).forEach(function (n) {
                          R(e, n, t[n]);
                      })
                    : Object.getOwnPropertyDescriptors
                    ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t))
                    : B(Object(t)).forEach(function (n) {
                          Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
                      });
            }
            return e;
        }
        function R(n, e, t) {
            return e in n ? Object.defineProperty(n, e, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : (n[e] = t), n;
        }
        var E = {
                lang: "auto",
                localization: "en",
                serviceProtocol: "",
                servicePort: "",
                serviceHost: "",
                servicePath: "",
                spellingSuggestions: !0,
                grammarSuggestions: !0,
                styleGuideSuggestions: !0,
                autocorrect: !0,
                autocomplete: !0,
                aiWritingAssistant: !0,
                ignoreAllCapsWords: !1,
                ignoreDomainNames: !0,
                ignoreWordsWithMixedCases: !1,
                ignoreWordsWithNumbers: !0,
                serviceId: "",
                userDictionaryName: "",
                checkKit: "",
            },
            U = {
                ignoreSpellcheckAttribute: !0,
                disableBadgePulsing: !0,
                appType: "extension",
                disableOptionsStorage: ["all"],
                syncOptions: !1,
                checkOnSpace: !0,
                compactBadge: !0,
                actionItems: ["ignoreAll", "toggle", "addWord", "report", "proofreadDialog"],
                disableAutoSearchIn: ["input", ".wp-block-table__cell-content"],
            };
        function L() {
            p.a("config", function (n) {
                !(function (n) {
                    var e;
                    e = n.hasOwnProperty("config")
                        ? (function (e, t, i) {
                              var r = {};
                              return (
                                  Object.keys(t).forEach(function (n) {
                                      r[n] = e.hasOwnProperty(n) ? e[n] : t[n];
                                  }),
                                  Object.keys(i).forEach(function (n) {
                                      r[n] = i[n];
                                  }),
                                  r
                              );
                          })(n.config, E, U)
                        : A(A({}, E), U);
                    p.b({ config: e });
                })(n);
            });
        }
        function I(f) {
            p.a("config", function (n) {
                var e, t, i, r, o, u, c, a, s;
                (e = n),
                    (i = (t = f).serviceId),
                    (r = t.userDictionaryName),
                    (o = t.servicePath),
                    (u = o.protocol),
                    (c = o.port),
                    (a = o.host),
                    (s = o.path),
                    p.b({ config: Object.assign(e.config, { serviceProtocol: u, servicePort: c, serviceHost: a, servicePath: s, serviceId: i, userDictionaryName: r }) });
            });
        }
        function C(n, e) {
            var t = Object.assign(n.config, { lang: e });
            p.b({ config: t });
        }
        function x(r) {
            p.a("config", function (n) {
                var e, t, i;
                (e = n), (t = r), (i = Object.assign(e.config, { localization: t })), p.b({ config: i });
            });
        }
        function T(r) {
            p.a("config", function (n) {
                var e, t, i;
                (e = n), (t = r), (i = Object.assign(e.config, { spellingSuggestions: t })), p.b({ config: i });
            });
        }
        function _(r) {
            p.a("config", function (n) {
                var e, t, i;
                (e = n), (t = r), (i = Object.assign(e.config, { grammarSuggestions: t })), p.b({ config: i });
            });
        }
        function q(r) {
            p.a("config", function (n) {
                var e, t, i;
                (e = n), (t = r), (i = Object.assign(e.config, { styleGuideSuggestions: t })), p.b({ config: i });
            });
        }
        function W(r) {
            p.a("config", function (n) {
                var e, t, i;
                (e = n), (t = r), (i = Object.assign(e.config, { autocorrect: t })), p.b({ config: i });
            });
        }
        function F(r) {
            p.a("config", function (n) {
                var e, t, i;
                (e = n), (t = r), (i = Object.assign(e.config, { autocomplete: t })), p.b({ config: i });
            });
        }
        function M(r) {
            p.a("config", function (n) {
                var e, t, i;
                (e = n), (t = r), (i = Object.assign(e.config, { aiWritingAssistant: t })), p.b({ config: i });
            });
        }
        function G() {
            return new Promise(function (e) {
                p.a("config", function (n) {
                    e(n.config);
                });
            });
        }
        function z() {
            p.a("enabledForAllSites", function (n) {
                n.hasOwnProperty("enabledForAllSites") || p.b({ enabledForAllSites: !0 });
            });
        }
        function V() {
            return new Promise(function (e) {
                p.a("enabledForAllSites", function (n) {
                    e(n.enabledForAllSites);
                });
            });
        }
        function H(n, e) {
            for (var t = 0; t < e.length; t++) {
                var i = e[t];
                (i.enumerable = i.enumerable || !1), (i.configurable = !0), "value" in i && (i.writable = !0), Object.defineProperty(n, i.key, i);
            }
        }
        var J = (function () {
            function n() {
                !(function (n, e) {
                    if (!(n instanceof e)) throw new TypeError("Cannot call a class as a function");
                })(this, n);
            }
            var e, t, i;
            return (
                (e = n),
                (t = [
                    {
                        key: "get",
                        value: function (n) {
                            var e = this;
                            return fetch(this._authPath + n, { method: "GET", credentials: "include" }).then(function (n) {
                                return e._processResponse(n);
                            });
                        },
                    },
                    {
                        key: "_processResponse",
                        value: function (e) {
                            return new Promise(function (n) {
                                if (!e.ok) throw new Error("An unknown error occurred.");
                                n(e.json());
                            });
                        },
                    },
                    {
                        key: "authPath",
                        set: function (n) {
                            this._authPath = n;
                        },
                    },
                ]) && H(e.prototype, t),
                i && H(e, i),
                n
            );
        })();
        function K(n, e) {
            for (var t = 0; t < e.length; t++) {
                var i = e[t];
                (i.enumerable = i.enumerable || !1), (i.configurable = !0), "value" in i && (i.writable = !0), Object.defineProperty(n, i.key, i);
            }
        }
        var Q = (function () {
            function e(n) {
                !(function (n, e) {
                    if (!(n instanceof e)) throw new TypeError("Cannot call a class as a function");
                })(this, e),
                    (this._requestService = n);
            }
            var n, t, i;
            return (
                (n = e),
                (t = [
                    {
                        key: "getInfo",
                        value: function () {
                            return this._requestService.get("/getUserInfo");
                        },
                    },
                ]) && K(n.prototype, t),
                i && K(n, i),
                e
            );
        })();
        function X(n, e) {
            for (var t = 0; t < e.length; t++) {
                var i = e[t];
                (i.enumerable = i.enumerable || !1), (i.configurable = !0), "value" in i && (i.writable = !0), Object.defineProperty(n, i.key, i);
            }
        }
        var Y = new ((function () {
            function n() {
                !(function (n, e) {
                    if (!(n instanceof e)) throw new TypeError("Cannot call a class as a function");
                })(this, n),
                    (this._requestService = new J()),
                    (this._requester = new Q(this._requestService));
            }
            var e, t, i;
            return (
                (e = n),
                (t = [
                    {
                        key: "getInfo",
                        value: function () {
                            return this._requester
                                .getInfo()
                                .then(function (n) {
                                    return n;
                                })
                                .catch(function () {
                                    return {
                                        logged: !1,
                                        userName: "",
                                        userDictionaryName: "",
                                        remainedDays: 0,
                                        serviceId: "",
                                        ignoredByServiceDomains: [],
                                        ignoredSpecialProtocols: [],
                                        extraConfigRules: {},
                                        servicePath: { protocol: "", port: "", host: "", path: "" },
                                    };
                                });
                        },
                    },
                    {
                        key: "authPath",
                        set: function (n) {
                            this._requestService.authPath = n;
                        },
                    },
                ]) && X(e.prototype, t),
                i && X(e, i),
                n
            );
        })())();
        function Z() {
            p.a("timeOfLastRequest", function (n) {
                n.hasOwnProperty("timeOfLastRequest") || p.b({ timeOfLastRequest: 0 });
            });
        }
        function $() {
            p.a("extraConfigRules", function (n) {
                n.hasOwnProperty("extraConfigRules") || p.b({ extraConfigRules: {} });
            });
        }
        var nn = {
            logged: !1,
            userName: "",
            userDictionaryName: "",
            remainedDays: 0,
            serviceId: "",
            ignoredByServiceDomains: [],
            ignoredSpecialProtocols: [],
            extraConfigRules: {},
            servicePath: { protocol: "", port: "", host: "", path: "" },
        };
        function en() {
            return N.b()
                .then(function (n) {
                    return (
                        (e = n),
                        Promise.all([
                            (function (n) {
                                return new Promise(function (e) {
                                    !(function (n, e) {
                                        var t = 1 < arguments.length && void 0 !== e ? e : function () {};
                                        chrome.cookies.get(n, function (n) {
                                            t(n);
                                        });
                                    })({ url: n.value, name: "wsc-logged" }, function (n) {
                                        e(n);
                                    });
                                });
                            })(e),
                            new Promise(function (e) {
                                p.a("timeOfLastRequest", function (n) {
                                    if (!n.hasOwnProperty("timeOfLastRequest")) return p.b({ timeOfLastRequest: 0 }), void e(0);
                                    e(n.timeOfLastRequest);
                                });
                            }),
                        ]).then(function (n) {
                            var e,
                                t = n[0];
                            return { timeOfLastRequest: n[1], validCookie: !(!(e = t) || "1" !== e.value) };
                        })
                    );
                    var e;
                })
                .then(function (n) {
                    return (function (n) {
                        if (!n.validCookie) return nn;
                        if (
                            (function (n) {
                                return 3e5 < new Date().getTime() - n;
                            })(n.timeOfLastRequest)
                        )
                            return tn().then(function (n) {
                                return n;
                            });
                        return Promise.all([
                            s(),
                            l(),
                            f(),
                            G(),
                            new Promise(function (e) {
                                p.a("ignoredByServiceDomains", function (n) {
                                    e(n.ignoredByServiceDomains);
                                });
                            }),
                            new Promise(function (e) {
                                p.a("ignoredSpecialProtocols", function (n) {
                                    e(n.ignoredSpecialProtocols);
                                });
                            }),
                        ])
                            .then(function (n) {
                                var e = n[0],
                                    t = n[1],
                                    i = n[2],
                                    r = n[3],
                                    o = r.serviceId,
                                    u = r.userDictionaryName,
                                    c = r.serviceProtocol,
                                    a = r.servicePort,
                                    s = r.serviceHost,
                                    f = r.servicePath,
                                    l = n[4],
                                    d = n[5];
                                return e
                                    ? { logged: e, userName: t, remainedDays: i, serviceId: o, userDictionaryName: u, servicePath: { protocol: c, port: a, host: s, path: f }, ignoredByServiceDomains: l, ignoredSpecialProtocols: d }
                                    : tn().then(function (n) {
                                          return n;
                                      });
                            })
                            .then(function (n) {
                                return n;
                            });
                    })(n);
                });
        }
        function tn() {
            return N.b()
                .then(function (n) {
                    return (Y.authPath = n.value), Y.getInfo();
                })
                .then(function (n) {
                    return n;
                })
                .then(function (n) {
                    var e,
                        t = new Date().getTime();
                    return (e = t), p.b({ timeOfLastRequest: e }), n;
                });
        }
        function rn(r) {
            return new Promise(function (i) {
                Promise.all([
                    G(),
                    new Promise(function (e) {
                        p.a("extraConfigRules", function (n) {
                            e(n.extraConfigRules);
                        });
                    }),
                ]).then(function (n) {
                    var e = n[0],
                        t = n[1];
                    t.hasOwnProperty(r) && Object.assign(e, t[r]), i(e);
                });
            });
        }
        function on() {
            i(), r(), u(), d(), b(), O(), N.d(), L(), z(), $(), Z();
        }
        function un(n) {
            var e,
                t,
                i,
                r,
                o,
                u,
                c = n.logged,
                a = n.userName,
                s = n.userDictionaryName,
                f = n.serviceId,
                l = n.remainedDays,
                d = n.ignoredByServiceDomains,
                g = n.ignoredSpecialProtocols,
                m = n.extraConfigRules,
                h = n.servicePath;
            (e = d),
                p.b({ ignoredByServiceDomains: e }),
                (t = g),
                p.b({ ignoredSpecialProtocols: t }),
                (i = c),
                p.b({ logged: i }),
                (r = a),
                p.b({ userName: r }),
                (o = l),
                p.b({ remainedDays: o }),
                I({ userDictionaryName: s, serviceId: f, servicePath: h }),
                (u = m),
                p.b({ extraConfigRules: u });
        }
        function cn() {
            return en();
        }
        function an(n, e) {
            return o(n, e);
        }
        function sn(n) {
            return a(n);
        }
        function fn() {
            return s();
        }
        function ln() {
            return f();
        }
        function dn() {
            return l();
        }
        function gn(n) {
            m(n);
        }
        function mn(n) {
            h(n);
        }
        function hn(n) {
            return v(n);
        }
        function pn() {
            return new Promise(function (e) {
                p.a("blacklistedDomains", function (n) {
                    if (!n.hasOwnProperty("blacklistedDomains")) return g(n), void e({});
                    e(n.blacklistedDomains);
                });
            });
        }
        function vn(n) {
            P(n);
        }
        function bn(n) {
            w(n);
        }
        function yn(n) {
            return D(n);
        }
        function Pn() {
            return new Promise(function (e) {
                p.a("whitelistedDomains", function (n) {
                    if (!n.hasOwnProperty("whitelistedDomains")) return y(n), void e({});
                    e(n.whitelistedDomains);
                });
            });
        }
        function wn(n) {
            S(n);
        }
        function Dn(n) {
            k(n);
        }
        function On(n) {
            return j(n);
        }
        function Sn(n) {
            N.c(n);
        }
        function kn() {
            return N.b();
        }
        function jn(n) {
            var e;
            (e = n) && p.b({ config: e });
        }
        function Nn(n) {
            var e;
            (e = n),
                p.a("config", function (n) {
                    C(n, e);
                });
        }
        function Bn() {
            p.a("config", function (n) {
                C(n, "auto");
            });
        }
        function An(n) {
            x(n);
        }
        function Rn(n) {
            T(n);
        }
        function En(n) {
            _(n);
        }
        function Un(n) {
            q(n);
        }
        function Ln(n) {
            W(n);
        }
        function In(n) {
            F(n);
        }
        function Cn(n) {
            M(n);
        }
        function xn() {
            return G();
        }
        function Tn(n) {
            var e;
            (e = n), p.b({ enabledForAllSites: e });
        }
        function _n() {
            return V();
        }
        function qn(n) {
            return (
                (t = (e = n).host),
                (i = e.protocol),
                (r = e.href),
                new Promise(function (u) {
                    Promise.all([o(t, r), a(i), v(t), D(t), j(r)]).then(function (n) {
                        var e = n[0],
                            t = n[1],
                            i = n[2],
                            r = n[3],
                            o = n[4];
                        u({ isIgnoredByServiceDomain: e, isIgnoredSpecialProtocol: t, isBlacklisted: i, isWhitelisted: r, isSkipped: o });
                    });
                })
            );
            var e, t, i, r;
        }
        function Wn(n) {
            return (
                (t = n),
                new Promise(function (r, e) {
                    Promise.all([V(), v(t), D(t)])
                        .then(function (n) {
                            var e = n[0],
                                t = n[1],
                                i = n[2];
                            r({ isEnabledForAllSites: e, isBlacklistedDomain: t, isWhitelistedDomain: i });
                        })
                        .catch(function (n) {
                            e(n);
                        });
                })
            );
            var t;
        }
        function Fn(n) {
            return rn(n);
        }
        function Mn() {
            p.b({ timeOfLastRequest: 0 });
        }
    },
    5: function (n, e, t) {
        "use strict";
        t.d(e, "a", function () {
            return r;
        }),
            t.d(e, "d", function () {
                return o;
            }),
            t.d(e, "c", function () {
                return u;
            }),
            t.d(e, "b", function () {
                return c;
            });
        var i = t(0),
            r = { cloudValue: "https://grammar-checker-backend-66o65tvjvq-uc.a.run.app", serverValue: "", value: "https://grammar-checker-backend-66o65tvjvq-uc.a.run.app" };
        function o() {
            i.a("authPath", function (n) {
                n.hasOwnProperty("authPath") || i.b({ authPath: r });
            });
        }
        function u(e) {
            i.a("authPath", function (n) {
                !(function (n, e) {
                    var t = n.authPath;
                    if (t.value === e) return;
                    t.cloudValue !== e && (t.serverValue = e);
                    (t.value = e), i.b({ authPath: t });
                })(n, e);
            });
        }
        function c() {
            return new Promise(function (e) {
                i.a("authPath", function (n) {
                    if (!n.hasOwnProperty("authPath")) return i.b({ authPath: r }), void e(r);
                    e(n.authPath);
                });
            });
        }
    },
    7: function (n, e, t) {
        "use strict";
        t.d(e, "g", function () {
            return r;
        }),
            t.d(e, "a", function () {
                return o;
            }),
            t.d(e, "b", function () {
                return u;
            }),
            t.d(e, "e", function () {
                return c;
            }),
            t.d(e, "f", function () {
                return a;
            }),
            t.d(e, "h", function () {
                return s;
            }),
            t.d(e, "c", function () {
                return f;
            }),
            t.d(e, "d", function () {
                return l;
            });
        var i = t(3);
        function r(n) {
            var e = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : function () {};
            chrome.runtime.sendMessage(Object(i.b)(n), function (n) {
                return e(n), chrome.runtime.lastError;
            });
        }
        function o() {
            var e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : function () {};
            chrome.runtime.onInstalled.addListener(function (n) {
                return e(n), chrome.runtime.lastError;
            });
        }
        function u() {
            var i = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : function () {};
            chrome.runtime.onMessage.addListener(function (n, e, t) {
                return i(n, e, t), !0;
            });
        }
        function c(n) {
            return chrome.runtime.getURL(n);
        }
        function a() {
            chrome.runtime.openOptionsPage();
        }
        function s(n) {
            chrome.runtime.setUninstallURL(n);
        }
        function f() {
            return chrome.runtime.getManifest();
        }
        function l() {
            return chrome.runtime.id;
        }
    },
});