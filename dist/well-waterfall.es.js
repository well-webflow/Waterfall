(function(){"use strict";try{if(typeof document<"u"){var i=document.createElement("style");i.appendChild(document.createTextNode(':root{--swiper-theme-color: #007aff}:host{position:relative;display:block;margin-left:auto;margin-right:auto;z-index:1}.swiper{margin-left:auto;margin-right:auto;position:relative;overflow:hidden;list-style:none;padding:0;z-index:1;display:block}.swiper-vertical>.swiper-wrapper{flex-direction:column}.swiper-wrapper{position:relative;width:100%;height:100%;z-index:1;display:flex;transition-property:transform;transition-timing-function:var(--swiper-wrapper-transition-timing-function, initial);box-sizing:content-box}.swiper-android .swiper-slide,.swiper-ios .swiper-slide,.swiper-wrapper{transform:translateZ(0)}.swiper-horizontal{touch-action:pan-y}.swiper-vertical{touch-action:pan-x}.swiper-slide{flex-shrink:0;width:100%;height:100%;position:relative;transition-property:transform;display:block}.swiper-slide-invisible-blank{visibility:hidden}.swiper-autoheight,.swiper-autoheight .swiper-slide{height:auto}.swiper-autoheight .swiper-wrapper{align-items:flex-start;transition-property:transform,height}.swiper-backface-hidden .swiper-slide{transform:translateZ(0);backface-visibility:hidden}.swiper-3d.swiper-css-mode .swiper-wrapper{perspective:1200px}.swiper-3d .swiper-wrapper{transform-style:preserve-3d}.swiper-3d{perspective:1200px}.swiper-3d .swiper-slide,.swiper-3d .swiper-cube-shadow{transform-style:preserve-3d}.swiper-css-mode>.swiper-wrapper{overflow:auto;scrollbar-width:none;-ms-overflow-style:none}.swiper-css-mode>.swiper-wrapper::-webkit-scrollbar{display:none}.swiper-css-mode>.swiper-wrapper>.swiper-slide{scroll-snap-align:start start}.swiper-css-mode.swiper-horizontal>.swiper-wrapper{scroll-snap-type:x mandatory}.swiper-css-mode.swiper-horizontal>.swiper-wrapper>.swiper-slide:first-child{margin-inline-start:var(--swiper-slides-offset-before);scroll-margin-inline-start:var(--swiper-slides-offset-before)}.swiper-css-mode.swiper-horizontal>.swiper-wrapper>.swiper-slide:last-child{margin-inline-end:var(--swiper-slides-offset-after)}.swiper-css-mode.swiper-vertical>.swiper-wrapper{scroll-snap-type:y mandatory}.swiper-css-mode.swiper-vertical>.swiper-wrapper>.swiper-slide:first-child{margin-block-start:var(--swiper-slides-offset-before);scroll-margin-block-start:var(--swiper-slides-offset-before)}.swiper-css-mode.swiper-vertical>.swiper-wrapper>.swiper-slide:last-child{margin-block-end:var(--swiper-slides-offset-after)}.swiper-css-mode.swiper-free-mode>.swiper-wrapper{scroll-snap-type:none}.swiper-css-mode.swiper-free-mode>.swiper-wrapper>.swiper-slide{scroll-snap-align:none}.swiper-css-mode.swiper-centered>.swiper-wrapper:before{content:"";flex-shrink:0;order:9999}.swiper-css-mode.swiper-centered>.swiper-wrapper>.swiper-slide{scroll-snap-align:center center;scroll-snap-stop:always}.swiper-css-mode.swiper-centered.swiper-horizontal>.swiper-wrapper>.swiper-slide:first-child{margin-inline-start:var(--swiper-centered-offset-before)}.swiper-css-mode.swiper-centered.swiper-horizontal>.swiper-wrapper:before{height:100%;min-height:1px;width:var(--swiper-centered-offset-after)}.swiper-css-mode.swiper-centered.swiper-vertical>.swiper-wrapper>.swiper-slide:first-child{margin-block-start:var(--swiper-centered-offset-before)}.swiper-css-mode.swiper-centered.swiper-vertical>.swiper-wrapper:before{width:100%;min-width:1px;height:var(--swiper-centered-offset-after)}.swiper-3d .swiper-slide-shadow,.swiper-3d .swiper-slide-shadow-left,.swiper-3d .swiper-slide-shadow-right,.swiper-3d .swiper-slide-shadow-top,.swiper-3d .swiper-slide-shadow-bottom{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:10}.swiper-3d .swiper-slide-shadow{background:#00000026}.swiper-3d .swiper-slide-shadow-left{background-image:linear-gradient(to left,#00000080,#0000)}.swiper-3d .swiper-slide-shadow-right{background-image:linear-gradient(to right,#00000080,#0000)}.swiper-3d .swiper-slide-shadow-top{background-image:linear-gradient(to top,#00000080,#0000)}.swiper-3d .swiper-slide-shadow-bottom{background-image:linear-gradient(to bottom,#00000080,#0000)}.swiper-lazy-preloader{width:42px;height:42px;position:absolute;left:50%;top:50%;margin-left:-21px;margin-top:-21px;z-index:10;transform-origin:50%;box-sizing:border-box;border:4px solid var(--swiper-preloader-color, var(--swiper-theme-color));border-radius:50%;border-top-color:transparent}:is(.swiper:not(.swiper-watch-progress),.swiper-watch-progress .swiper-slide-visible) .swiper-lazy-preloader{animation:swiper-preloader-spin 1s infinite linear}.swiper-lazy-preloader-white{--swiper-preloader-color: #fff}.swiper-lazy-preloader-black{--swiper-preloader-color: #000}@keyframes swiper-preloader-spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.swiper-virtual .swiper-slide{-webkit-backface-visibility:hidden;transform:translateZ(0)}.swiper-virtual.swiper-css-mode .swiper-wrapper:after{content:"";position:absolute;left:0;top:0;pointer-events:none}.swiper-virtual.swiper-css-mode.swiper-horizontal .swiper-wrapper:after{height:1px;width:var(--swiper-virtual-size)}.swiper-virtual.swiper-css-mode.swiper-vertical .swiper-wrapper:after{width:1px;height:var(--swiper-virtual-size)}:root{--swiper-navigation-size: 44px}.swiper-button-prev,.swiper-button-next{position:absolute;width:var(--swiper-navigation-size);height:var(--swiper-navigation-size);z-index:10;cursor:pointer;display:flex;align-items:center;justify-content:center;color:var(--swiper-navigation-color, var(--swiper-theme-color))}:is(.swiper-button-prev,.swiper-button-next).swiper-button-disabled{opacity:.35;cursor:auto;pointer-events:none}:is(.swiper-button-prev,.swiper-button-next).swiper-button-hidden{opacity:0;cursor:auto;pointer-events:none}.swiper-navigation-disabled :is(.swiper-button-prev,.swiper-button-next){display:none!important}:is(.swiper-button-prev,.swiper-button-next) ::slotted(svg),:is(.swiper-button-prev,.swiper-button-next) svg{width:100%;height:100%;object-fit:contain;transform-origin:center;fill:currentColor;pointer-events:none}.swiper-button-lock{display:none}.swiper-button-prev,.swiper-button-next{top:var(--swiper-navigation-top-offset, 50%);margin-top:calc(0px - (var(--swiper-navigation-size) / 2))}.swiper-button-prev{left:var(--swiper-navigation-sides-offset, 4px);right:auto}.swiper-button-prev ::slotted(.swiper-navigation-icon),.swiper-button-prev .swiper-navigation-icon{transform:rotate(180deg)}.swiper-button-next{right:var(--swiper-navigation-sides-offset, 4px);left:auto}.swiper-horizontal .swiper-button-prev,.swiper-horizontal .swiper-button-next,.swiper-horizontal~.swiper-button-prev,.swiper-horizontal~.swiper-button-next{top:var(--swiper-navigation-top-offset, 50%);margin-top:calc(0px - (var(--swiper-navigation-size) / 2));margin-left:0}.swiper-horizontal .swiper-button-prev,.swiper-horizontal~.swiper-button-prev,.swiper-horizontal.swiper-rtl .swiper-button-next,.swiper-horizontal.swiper-rtl~.swiper-button-next{left:var(--swiper-navigation-sides-offset, 4px);right:auto}.swiper-horizontal .swiper-button-next,.swiper-horizontal~.swiper-button-next,.swiper-horizontal.swiper-rtl .swiper-button-prev,.swiper-horizontal.swiper-rtl~.swiper-button-prev{right:var(--swiper-navigation-sides-offset, 4px);left:auto}:is(.swiper-horizontal .swiper-button-prev,.swiper-horizontal~.swiper-button-prev,.swiper-horizontal.swiper-rtl .swiper-button-next,.swiper-horizontal.swiper-rtl~.swiper-button-next) ::slotted(.swiper-navigation-icon),:is(.swiper-horizontal .swiper-button-prev,.swiper-horizontal~.swiper-button-prev,.swiper-horizontal.swiper-rtl .swiper-button-next,.swiper-horizontal.swiper-rtl~.swiper-button-next) .swiper-navigation-icon{transform:rotate(180deg)}:is(.swiper-horizontal.swiper-rtl .swiper-button-prev,.swiper-horizontal.swiper-rtl~.swiper-button-prev) ::slotted(.swiper-navigation-icon),:is(.swiper-horizontal.swiper-rtl .swiper-button-prev,.swiper-horizontal.swiper-rtl~.swiper-button-prev) .swiper-navigation-icon{transform:rotate(0)}.swiper-vertical .swiper-button-prev,.swiper-vertical .swiper-button-next,.swiper-vertical~.swiper-button-prev,.swiper-vertical~.swiper-button-next{left:var(--swiper-navigation-top-offset, 50%);right:auto;margin-left:calc(0px - (var(--swiper-navigation-size) / 2));margin-top:0}.swiper-vertical .swiper-button-prev,.swiper-vertical~.swiper-button-prev{top:var(--swiper-navigation-sides-offset, 4px);bottom:auto}:is(.swiper-vertical .swiper-button-prev,.swiper-vertical~.swiper-button-prev) ::slotted(.swiper-navigation-icon),:is(.swiper-vertical .swiper-button-prev,.swiper-vertical~.swiper-button-prev) .swiper-navigation-icon{transform:rotate(-90deg)}.swiper-vertical .swiper-button-next,.swiper-vertical~.swiper-button-next{bottom:var(--swiper-navigation-sides-offset, 4px);top:auto}:is(.swiper-vertical .swiper-button-next,.swiper-vertical~.swiper-button-next) ::slotted(.swiper-navigation-icon),:is(.swiper-vertical .swiper-button-next,.swiper-vertical~.swiper-button-next) .swiper-navigation-icon{transform:rotate(90deg)}.swiper-pagination{position:absolute;text-align:center;transition:.3s opacity;transform:translateZ(0);z-index:10}.swiper-pagination.swiper-pagination-hidden{opacity:0}.swiper-pagination-disabled>.swiper-pagination,.swiper-pagination.swiper-pagination-disabled{display:none!important}.swiper-pagination-fraction,.swiper-pagination-custom,.swiper-horizontal>.swiper-pagination-bullets,.swiper-pagination-bullets.swiper-pagination-horizontal{bottom:var(--swiper-pagination-bottom, 8px);top:var(--swiper-pagination-top, auto);left:0;width:100%}.swiper-pagination-bullets-dynamic{overflow:hidden;font-size:0}.swiper-pagination-bullets-dynamic .swiper-pagination-bullet{transform:scale(.33);position:relative}.swiper-pagination-bullets-dynamic .swiper-pagination-bullet-active,.swiper-pagination-bullets-dynamic .swiper-pagination-bullet-active-main{transform:scale(1)}.swiper-pagination-bullets-dynamic .swiper-pagination-bullet-active-prev{transform:scale(.66)}.swiper-pagination-bullets-dynamic .swiper-pagination-bullet-active-prev-prev{transform:scale(.33)}.swiper-pagination-bullets-dynamic .swiper-pagination-bullet-active-next{transform:scale(.66)}.swiper-pagination-bullets-dynamic .swiper-pagination-bullet-active-next-next{transform:scale(.33)}.swiper-pagination-bullet{width:var(--swiper-pagination-bullet-width, var(--swiper-pagination-bullet-size, 8px));height:var(--swiper-pagination-bullet-height, var(--swiper-pagination-bullet-size, 8px));display:inline-block;border-radius:var(--swiper-pagination-bullet-border-radius, 50%);background:var(--swiper-pagination-bullet-inactive-color, #000);opacity:var(--swiper-pagination-bullet-inactive-opacity, .2)}button.swiper-pagination-bullet{border:none;margin:0;padding:0;box-shadow:none;appearance:none}.swiper-pagination-clickable .swiper-pagination-bullet{cursor:pointer}.swiper-pagination-bullet:only-child{display:none!important}.swiper-pagination-bullet-active{opacity:var(--swiper-pagination-bullet-opacity, 1);background:var(--swiper-pagination-color, var(--swiper-theme-color))}.swiper-vertical>.swiper-pagination-bullets,.swiper-pagination-vertical.swiper-pagination-bullets{right:var(--swiper-pagination-right, 8px);left:var(--swiper-pagination-left, auto);top:50%;transform:translate3d(0,-50%,0)}:is(.swiper-vertical>.swiper-pagination-bullets,.swiper-pagination-vertical.swiper-pagination-bullets) .swiper-pagination-bullet{margin:var(--swiper-pagination-bullet-vertical-gap, 6px) 0;display:block}:is(.swiper-vertical>.swiper-pagination-bullets,.swiper-pagination-vertical.swiper-pagination-bullets).swiper-pagination-bullets-dynamic{top:50%;transform:translateY(-50%);width:8px}:is(.swiper-vertical>.swiper-pagination-bullets,.swiper-pagination-vertical.swiper-pagination-bullets).swiper-pagination-bullets-dynamic .swiper-pagination-bullet{display:inline-block;transition:.2s transform,.2s top}:is(.swiper-horizontal>.swiper-pagination-bullets,.swiper-pagination-horizontal.swiper-pagination-bullets) .swiper-pagination-bullet{margin:0 var(--swiper-pagination-bullet-horizontal-gap, 4px)}:is(.swiper-horizontal>.swiper-pagination-bullets,.swiper-pagination-horizontal.swiper-pagination-bullets).swiper-pagination-bullets-dynamic{left:50%;transform:translate(-50%);white-space:nowrap}:is(.swiper-horizontal>.swiper-pagination-bullets,.swiper-pagination-horizontal.swiper-pagination-bullets).swiper-pagination-bullets-dynamic .swiper-pagination-bullet{transition:.2s transform,.2s left}.swiper-horizontal.swiper-rtl>.swiper-pagination-bullets-dynamic .swiper-pagination-bullet{transition:.2s transform,.2s right}.swiper-pagination-fraction{color:var(--swiper-pagination-fraction-color, inherit)}.swiper-pagination-progressbar{background:var(--swiper-pagination-progressbar-bg-color, rgba(0, 0, 0, .25));position:absolute}.swiper-pagination-progressbar .swiper-pagination-progressbar-fill{background:var(--swiper-pagination-color, var(--swiper-theme-color));position:absolute;left:0;top:0;width:100%;height:100%;transform:scale(0);transform-origin:left top}.swiper-rtl .swiper-pagination-progressbar .swiper-pagination-progressbar-fill{transform-origin:right top}.swiper-horizontal>.swiper-pagination-progressbar,.swiper-pagination-progressbar.swiper-pagination-horizontal,.swiper-vertical>.swiper-pagination-progressbar.swiper-pagination-progressbar-opposite,.swiper-pagination-progressbar.swiper-pagination-vertical.swiper-pagination-progressbar-opposite{width:100%;height:var(--swiper-pagination-progressbar-size, 4px);left:0;top:0}.swiper-vertical>.swiper-pagination-progressbar,.swiper-pagination-progressbar.swiper-pagination-vertical,.swiper-horizontal>.swiper-pagination-progressbar.swiper-pagination-progressbar-opposite,.swiper-pagination-progressbar.swiper-pagination-horizontal.swiper-pagination-progressbar-opposite{width:var(--swiper-pagination-progressbar-size, 4px);height:100%;left:0;top:0}.swiper-pagination-lock{display:none}.swiper-scrollbar{border-radius:var(--swiper-scrollbar-border-radius, 10px);position:relative;touch-action:none;background:var(--swiper-scrollbar-bg-color, rgba(0, 0, 0, .1))}.swiper-scrollbar-disabled>.swiper-scrollbar,.swiper-scrollbar.swiper-scrollbar-disabled{display:none!important}.swiper-horizontal>.swiper-scrollbar,.swiper-scrollbar.swiper-scrollbar-horizontal{position:absolute;left:var(--swiper-scrollbar-sides-offset, 1%);bottom:var(--swiper-scrollbar-bottom, 4px);top:var(--swiper-scrollbar-top, auto);z-index:50;height:var(--swiper-scrollbar-size, 4px);width:calc(100% - 2 * var(--swiper-scrollbar-sides-offset, 1%))}.swiper-vertical>.swiper-scrollbar,.swiper-scrollbar.swiper-scrollbar-vertical{position:absolute;left:var(--swiper-scrollbar-left, auto);right:var(--swiper-scrollbar-right, 4px);top:var(--swiper-scrollbar-sides-offset, 1%);z-index:50;width:var(--swiper-scrollbar-size, 4px);height:calc(100% - 2 * var(--swiper-scrollbar-sides-offset, 1%))}.swiper-scrollbar-drag{height:100%;width:100%;position:relative;background:var(--swiper-scrollbar-drag-bg-color, rgba(0, 0, 0, .5));border-radius:var(--swiper-scrollbar-border-radius, 10px);left:0;top:0}.swiper-scrollbar-cursor-drag{cursor:move}.swiper-scrollbar-lock{display:none}.swiper-zoom-container{width:100%;height:100%;display:flex;justify-content:center;align-items:center;text-align:center}.swiper-zoom-container>img,.swiper-zoom-container>svg,.swiper-zoom-container>canvas{max-width:100%;max-height:100%;object-fit:contain}.swiper-slide-zoomed{cursor:move;touch-action:none}.swiper .swiper-notification{position:absolute;left:0;top:0;pointer-events:none;opacity:0;z-index:-1000}.swiper-free-mode>.swiper-wrapper{transition-timing-function:ease-out;margin:0 auto}.swiper-grid>.swiper-wrapper{flex-wrap:wrap}.swiper-grid-column>.swiper-wrapper{flex-wrap:wrap;flex-direction:column}.swiper-fade.swiper-free-mode .swiper-slide{transition-timing-function:ease-out}.swiper-fade .swiper-slide{pointer-events:none;transition-property:opacity}.swiper-fade .swiper-slide .swiper-slide{pointer-events:none}.swiper-fade .swiper-slide-active,.swiper-fade .swiper-slide-active .swiper-slide-active{pointer-events:auto}.swiper.swiper-cube{overflow:visible}.swiper-cube .swiper-slide{pointer-events:none;backface-visibility:hidden;z-index:1;visibility:hidden;transform-origin:0 0;width:100%;height:100%}.swiper-cube .swiper-slide .swiper-slide{pointer-events:none}.swiper-cube.swiper-rtl .swiper-slide{transform-origin:100% 0}.swiper-cube .swiper-slide-active,.swiper-cube .swiper-slide-active .swiper-slide-active{pointer-events:auto}.swiper-cube .swiper-slide-active,.swiper-cube .swiper-slide-next,.swiper-cube .swiper-slide-prev{pointer-events:auto;visibility:visible}.swiper-cube .swiper-cube-shadow{position:absolute;left:0;bottom:0;width:100%;height:100%;opacity:.6;z-index:0}.swiper-cube .swiper-cube-shadow:before{content:"";background:#000;position:absolute;inset:0;filter:blur(50px)}.swiper-cube .swiper-slide-next+.swiper-slide{pointer-events:auto;visibility:visible}.swiper-cube .swiper-slide-shadow-cube.swiper-slide-shadow-top,.swiper-cube .swiper-slide-shadow-cube.swiper-slide-shadow-bottom,.swiper-cube .swiper-slide-shadow-cube.swiper-slide-shadow-left,.swiper-cube .swiper-slide-shadow-cube.swiper-slide-shadow-right{z-index:0;backface-visibility:hidden}.swiper.swiper-flip{overflow:visible}.swiper-flip .swiper-slide{pointer-events:none;backface-visibility:hidden;z-index:1}.swiper-flip .swiper-slide .swiper-slide{pointer-events:none}.swiper-flip .swiper-slide-active,.swiper-flip .swiper-slide-active .swiper-slide-active{pointer-events:auto}.swiper-flip .swiper-slide-shadow-flip.swiper-slide-shadow-top,.swiper-flip .swiper-slide-shadow-flip.swiper-slide-shadow-bottom,.swiper-flip .swiper-slide-shadow-flip.swiper-slide-shadow-left,.swiper-flip .swiper-slide-shadow-flip.swiper-slide-shadow-right{z-index:0;backface-visibility:hidden}.swiper-creative .swiper-slide{backface-visibility:hidden;overflow:hidden;transition-property:transform,opacity,height}.swiper.swiper-cards{overflow:visible}.swiper-cards .swiper-slide{transform-origin:center bottom;backface-visibility:hidden;overflow:hidden}')),document.head.appendChild(i)}}catch(e){console.error("vite-plugin-css-injected-by-js",e)}})();
function fe(e = "") {
  return e.trim().split(" ").filter((t) => !!t.trim());
}
function Vt(e) {
  Object.keys(e).forEach((t) => {
    try {
      e[t] = null;
    } catch {
    }
    try {
      delete e[t];
    } catch {
    }
  });
}
function Se(e, t = 0) {
  return setTimeout(e, t);
}
function ne() {
  return Date.now();
}
function Wt(e) {
  return window.getComputedStyle(e, null);
}
function Ke(e, t = "x") {
  const s = Wt(e), n = s.transform || s.webkitTransform;
  if (!n || n === "none")
    return 0;
  const i = new DOMMatrixReadOnly(n);
  return t === "x" ? i.m41 : i.m42;
}
function xe(e) {
  return typeof e == "object" && e !== null && !!e.constructor && Object.prototype.toString.call(e).slice(8, -1) === "Object";
}
function $e(e) {
  if (!e || typeof e != "object")
    return !1;
  const s = e.ownerDocument?.defaultView?.HTMLElement ?? (typeof HTMLElement < "u" ? HTMLElement : void 0);
  return !!s && e instanceof s;
}
function Yt(e) {
  return typeof HTMLElement < "u" && e instanceof HTMLElement ? !0 : !!e && typeof e == "object" && (e.nodeType === 1 || e.nodeType === 11);
}
function se(e, ...t) {
  const s = Object(e);
  for (let n = 0; n < t.length; n += 1) {
    const i = t[n];
    if (i == null || Yt(i))
      continue;
    const a = i, u = Object.keys(Object(a));
    for (let d = 0, o = u.length; d < o; d += 1) {
      const p = u[d];
      if (p === "__proto__" || p === "constructor" || p === "prototype")
        continue;
      const c = Object.getOwnPropertyDescriptor(a, p);
      if (!c || !c.enumerable)
        continue;
      const f = a[p];
      xe(s[p]) && xe(f) ? f.__swiper__ ? s[p] = f : se(s[p], f) : !xe(s[p]) && xe(f) ? (s[p] = {}, f.__swiper__ ? s[p] = f : se(s[p], f)) : s[p] = f;
    }
  }
  return s;
}
function pe(e, t, s) {
  e.style.setProperty(t, s);
}
function he(e) {
  const t = e.querySelector(".swiper-slide-transform");
  if (t)
    return t;
  if (e.shadowRoot) {
    const s = e.shadowRoot.querySelector(".swiper-slide-transform");
    if (s)
      return s;
  }
  return e;
}
function Q(e, t = "") {
  const s = [...e.children];
  return e instanceof HTMLSlotElement && s.push(...e.assignedElements()), t ? s.filter((n) => n.matches(t)) : s;
}
function Xt(e, t) {
  const s = [t];
  for (; s.length > 0; ) {
    const n = s.shift();
    if (e === n)
      return !0;
    s.push(...n.children, ...n.shadowRoot ? n.shadowRoot.children : [], ...n.assignedElements ? n.assignedElements() : []);
  }
  return !1;
}
function Ut(e, t) {
  let s = t.contains(e);
  return !s && t instanceof HTMLSlotElement && (s = [...t.assignedElements()].includes(e), s || (s = Xt(e, t))), s;
}
function Ne(e) {
  try {
    console.warn(e);
  } catch {
  }
}
function ie(e, t = []) {
  const s = document.createElement(e);
  return s.classList.add(...Array.isArray(t) ? t : fe(t)), s;
}
function ze(e) {
  const t = e.getBoundingClientRect();
  return {
    top: t.top - (e.clientTop || 0),
    left: t.left - (e.clientLeft || 0)
  };
}
function qt(e, t) {
  const s = [];
  let n = e.previousElementSibling;
  for (; n; )
    (!t || n.matches(t)) && s.push(n), n = n.previousElementSibling;
  return s;
}
function jt(e, t) {
  const s = [];
  let n = e.nextElementSibling;
  for (; n; )
    (!t || n.matches(t)) && s.push(n), n = n.nextElementSibling;
  return s;
}
function ue(e, t) {
  return window.getComputedStyle(e, null).getPropertyValue(t);
}
function Le(e) {
  if (!(!e || !e.parentNode))
    return [...e.parentNode.children].indexOf(e);
}
function me(e, t) {
  const s = [];
  let n = e.parentElement;
  for (; n; )
    (!t || n.matches(t)) && s.push(n), n = n.parentElement;
  return s;
}
function Ce(e, t) {
  t && e.addEventListener("transitionend", function s(n) {
    n.target === e && (e.removeEventListener("transitionend", s), t.call(e, n));
  });
}
function Ze(e, t, s) {
  {
    const n = window.getComputedStyle(e, null);
    return e[t === "width" ? "offsetWidth" : "offsetHeight"] + parseFloat(n.getPropertyValue(t === "width" ? "margin-right" : "margin-top")) + parseFloat(n.getPropertyValue(t === "width" ? "margin-left" : "margin-bottom"));
  }
}
function X(e) {
  return (Array.isArray(e) ? e : [e]).filter((t) => !!t);
}
function ke(e) {
  return (t) => Math.abs(t) > 0 && e.browser && e.browser.need3dFix && Math.abs(t) % 90 === 0 ? t + 1e-3 : t;
}
function oe(e, t = "") {
  const s = globalThis.trustedTypes;
  typeof s < "u" ? e.innerHTML = s.createPolicy("html", { createHTML: (n) => n }).createHTML(t) : e.innerHTML = t;
}
let We;
function Kt() {
  return typeof window > "u" ? { touch: !1 } : {
    touch: "ontouchstart" in window || navigator.maxTouchPoints > 0
  };
}
function yt() {
  return We || (We = Kt()), We;
}
let Ye;
function Zt({ userAgent: e } = {}) {
  if (typeof window > "u")
    return { ios: !1, android: !1 };
  const t = yt(), s = navigator.platform, n = e || navigator.userAgent, i = { ios: !1, android: !1 }, a = /(Android);?[\s/]+([\d.]+)?/.test(n), u = /(iPhone\sOS|iOS|iPod)/.test(n), d = /iPad/.test(n), o = s === "MacIntel" && t.touch && navigator.maxTouchPoints > 1, p = d || o;
  return a && !(s === "Win32") && (i.os = "android", i.android = !0), (p || u) && (i.os = "ios", i.ios = !0), i;
}
function bt(e = {}) {
  return Ye || (Ye = Zt(e)), Ye;
}
let Xe;
function Qt() {
  if (typeof window > "u")
    return { isSafari: !1, isWebView: !1, need3dFix: !1 };
  const e = bt(), t = navigator.userAgent, s = t.toLowerCase(), n = s.includes("safari") && !s.includes("chrome") && !s.includes("android"), i = /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(t), a = n || i && e.ios;
  return { isSafari: n, isWebView: i, need3dFix: a };
}
function At() {
  return Xe || (Xe = Qt()), Xe;
}
const Qe = (e, t) => {
  if (!e || e.destroyed || !e.params || !e.params.lazyPreload)
    return;
  const s = () => e.isElement ? "swiper-slide" : `.${e.params.slideClass}`, n = t.closest(s());
  if (n) {
    let i = n.querySelector(`.${e.params.lazyPreloaderClass}`);
    !i && e.isElement && (n.shadowRoot ? i = n.shadowRoot.querySelector(`.${e.params.lazyPreloaderClass}`) : requestAnimationFrame(() => {
      if (n.shadowRoot) {
        const a = n.shadowRoot.querySelector(`.${e.params.lazyPreloaderClass}`);
        a && !a.lazyPreloaderManaged && a.remove();
      }
    })), i && !i.lazyPreloaderManaged && i.remove();
  }
}, Ue = (e, t) => {
  if (!e.slides[t])
    return;
  const s = e.slides[t].querySelector('[loading="lazy"]');
  s && s.removeAttribute("loading");
}, _t = (e) => {
  if (!e || e.destroyed || !e.params || !e.params.lazyPreload)
    return;
  let t = e.params.lazyPreloadPrevNext;
  const s = e.slides.length;
  if (!s || !t || t < 0)
    return;
  t = Math.min(t, s);
  const n = e.params.slidesPerView === "auto" ? e.slidesPerViewDynamic() : Math.ceil(e.params.slidesPerView), i = e.activeIndex;
  if (e.params.grid && (e.params.grid.rows ?? 1) > 1) {
    const u = i, d = [u - t];
    d.push(...Array.from({ length: t }).map((o, p) => u + n + p)), e.slides.forEach((o, p) => {
      o.column !== void 0 && d.includes(o.column) && Ue(e, p);
    });
    return;
  }
  const a = i + n - 1;
  if (e.params.rewind || e.params.loop)
    for (let u = i - t; u <= a + t; u += 1) {
      const d = (u % s + s) % s;
      (d < i || d > a) && Ue(e, d);
    }
  else
    for (let u = Math.max(i - t, 0); u <= Math.min(a + t, s - 1); u += 1)
      u !== i && (u > a || u < i) && Ue(e, u);
};
function Jt(e, t = "window", s) {
  if (!e || t === "container" && !s)
    return;
  let n = !1;
  const i = t === "window" ? window.innerHeight : s.clientHeight, a = Object.keys(e).map((u) => {
    if (typeof u == "string" && u.indexOf("@") === 0) {
      const d = parseFloat(u.substr(1));
      return { value: i * d, point: u };
    }
    return { value: u, point: u };
  });
  a.sort((u, d) => parseInt(String(u.value), 10) - parseInt(String(d.value), 10));
  for (let u = 0; u < a.length; u += 1) {
    const { point: d, value: o } = a[u];
    t === "window" ? window.matchMedia(`(min-width: ${o}px)`).matches && (n = d) : o <= s.clientWidth && (n = d);
  }
  return n || "max";
}
const ot = (e, t) => !!(e.grid && t.grid && t.grid.rows > 1);
function es() {
  const e = this, { realIndex: t, initialized: s, params: n, el: i } = e, a = n.breakpoints;
  if (!a || a && Object.keys(a).length === 0)
    return;
  const u = n.breakpointsBase === "window" || !n.breakpointsBase ? n.breakpointsBase : "container", d = ["window", "container"].includes(n.breakpointsBase) || !n.breakpointsBase ? e.el : document.querySelector(n.breakpointsBase), o = e.getBreakpoint(a, u, d);
  if (!o || e.currentBreakpoint === o)
    return;
  const p = a, f = (o in p ? p[o] : void 0) || e.originalParams, T = ot(e, n), l = ot(e, f), r = e.params.grabCursor, h = f.grabCursor, E = n.enabled;
  T && !l ? (i.classList.remove(`${n.containerModifierClass}grid`, `${n.containerModifierClass}grid-column`), e.emitContainerClasses()) : !T && l && (i.classList.add(`${n.containerModifierClass}grid`), (f.grid.fill && f.grid.fill === "column" || !f.grid.fill && n.grid.fill === "column") && i.classList.add(`${n.containerModifierClass}grid-column`), e.emitContainerClasses()), r && !h ? e.unsetGrabCursor() : !r && h && e.setGrabCursor();
  const S = (A, O) => A[O];
  ["navigation", "pagination", "scrollbar"].forEach((A) => {
    const O = S(f, A);
    if (typeof O > "u")
      return;
    const C = S(n, A), $ = typeof C == "object" && C !== null && C.enabled, _ = typeof O == "object" && O !== null && O.enabled, b = e[A];
    $ && !_ && b?.disable?.(), !$ && _ && b?.enable?.();
  });
  const g = f.direction && f.direction !== n.direction, m = n.loop && (f.slidesPerView !== n.slidesPerView || g), v = n.loop;
  g && s && e.changeDirection(), se(e.params, f);
  const y = e.params.enabled, L = e.params.loop;
  Object.assign(e, {
    allowTouchMove: e.params.allowTouchMove,
    allowSlideNext: e.params.allowSlideNext,
    allowSlidePrev: e.params.allowSlidePrev
  }), E && !y ? e.disable() : !E && y && e.enable(), e.currentBreakpoint = o, e.emit("_beforeBreakpoint", f), s && (m ? (e.loopDestroy(), e.updateSlides(), e.loopCreate(t)) : !v && L ? (e.updateSlides(), e.loopCreate(t)) : v && !L && e.loopDestroy()), e.emit("breakpoint", f);
}
var ts = { setBreakpoint: es, getBreakpoint: Jt };
function ss() {
  const e = this, { isLocked: t, params: s } = e, { slidesOffsetBefore: n } = s;
  if (n) {
    const i = e.slides.length - 1, a = e.slidesGrid[i] + e.slidesSizesGrid[i] + n * 2;
    e.isLocked = e.size > a;
  } else
    e.isLocked = e.snapGrid.length === 1;
  s.allowSlideNext === !0 && (e.allowSlideNext = !e.isLocked), s.allowSlidePrev === !0 && (e.allowSlidePrev = !e.isLocked), t && t !== e.isLocked && (e.isEnd = !1), t !== e.isLocked && e.emit(e.isLocked ? "lock" : "unlock");
}
var ns = { checkOverflow: ss };
function is(e, t) {
  const s = [];
  return e.forEach((n) => {
    typeof n == "object" ? Object.keys(n).forEach((i) => {
      n[i] && s.push(t + i);
    }) : typeof n == "string" && s.push(t + n);
  }), s;
}
function as() {
  const e = this, { classNames: t, params: s, rtl: n, el: i, device: a } = e, u = is([
    "initialized",
    s.direction,
    { "free-mode": e.params.freeMode && s.freeMode.enabled },
    { autoheight: s.autoHeight },
    { rtl: n },
    { grid: s.grid && s.grid.rows > 1 },
    { "grid-column": s.grid && s.grid.rows > 1 && s.grid.fill === "column" },
    { android: a.android },
    { ios: a.ios },
    { "css-mode": s.cssMode },
    { centered: s.cssMode && s.centeredSlides },
    { "watch-progress": s.watchSlidesProgress }
  ], s.containerModifierClass);
  t.push(...u), i.classList.add(...t), e.emitContainerClasses();
}
function rs() {
  const e = this, { el: t, classNames: s } = e;
  !t || typeof t == "string" || (t.classList.remove(...s), e.emitContainerClasses());
}
var os = { addClasses: as, removeClasses: rs };
const xt = {
  init: !0,
  direction: "horizontal",
  oneWayMovement: !1,
  swiperElementNodeName: "SWIPER-CONTAINER",
  touchEventsTarget: "wrapper",
  initialSlide: 0,
  speed: 300,
  cssMode: !1,
  updateOnWindowResize: !0,
  resizeObserver: !0,
  nested: !1,
  createElements: !1,
  eventsPrefix: "swiper",
  enabled: !0,
  focusableElements: "input, select, option, textarea, button, video, label",
  // Overrides
  width: null,
  height: null,
  //
  preventInteractionOnTransition: !1,
  // ssr
  userAgent: null,
  url: null,
  // To support iOS's swipe-to-go-back gesture (when being used in-app).
  edgeSwipeDetection: !1,
  edgeSwipeThreshold: 20,
  // Autoheight
  autoHeight: !1,
  // Set wrapper width
  setWrapperSize: !1,
  // Virtual Translate
  virtualTranslate: !1,
  // Effects
  effect: "slide",
  // Breakpoints
  breakpoints: void 0,
  breakpointsBase: "window",
  // Slides grid
  spaceBetween: 0,
  slidesPerView: 1,
  slidesPerGroup: 1,
  slidesPerGroupSkip: 0,
  slidesPerGroupAuto: !1,
  centeredSlides: !1,
  centeredSlidesBounds: !1,
  slidesOffsetBefore: 0,
  slidesOffsetAfter: 0,
  normalizeSlideIndex: !0,
  centerInsufficientSlides: !1,
  snapToSlideEdge: !1,
  // Disable swiper and hide navigation when container not overflow
  watchOverflow: !0,
  // Round length
  roundLengths: !1,
  // Touches
  touchRatio: 1,
  touchAngle: 45,
  simulateTouch: !0,
  shortSwipes: !0,
  longSwipes: !0,
  longSwipesRatio: 0.5,
  longSwipesMs: 300,
  followFinger: !0,
  allowTouchMove: !0,
  threshold: 5,
  touchMoveStopPropagation: !1,
  touchStartPreventDefault: !0,
  touchStartForcePreventDefault: !1,
  touchReleaseOnEdges: !1,
  // Unique Navigation Elements
  uniqueNavElements: !0,
  // Resistance
  resistance: !0,
  resistanceRatio: 0.85,
  // Progress
  watchSlidesProgress: !1,
  // Cursor
  grabCursor: !1,
  // Clicks
  preventClicks: !0,
  preventClicksPropagation: !0,
  slideToClickedSlide: !1,
  // loop
  loop: !1,
  loopAddBlankSlides: !0,
  loopAdditionalSlides: 0,
  loopPreventsSliding: !0,
  // rewind
  rewind: !1,
  // Swiping/no swiping
  allowSlidePrev: !0,
  allowSlideNext: !0,
  swipeHandler: null,
  noSwiping: !0,
  noSwipingClass: "swiper-no-swiping",
  noSwipingSelector: null,
  // Passive Listeners
  passiveListeners: !0,
  maxBackfaceHiddenSlides: 10,
  // NS
  containerModifierClass: "swiper-",
  slideClass: "swiper-slide",
  slideBlankClass: "swiper-slide-blank",
  slideActiveClass: "swiper-slide-active",
  slideVisibleClass: "swiper-slide-visible",
  slideFullyVisibleClass: "swiper-slide-fully-visible",
  slideNextClass: "swiper-slide-next",
  slidePrevClass: "swiper-slide-prev",
  wrapperClass: "swiper-wrapper",
  lazyPreload: !0,
  lazyPreloaderClass: "swiper-lazy-preloader",
  lazyPreloadPrevNext: 0,
  // Callbacks
  runCallbacksOnInit: !0,
  // Internals
  _emitClasses: !1
};
var ls = {
  on(e, t, s) {
    const n = this;
    if (!n.eventsListeners || n.destroyed || typeof t != "function")
      return n;
    const i = s ? "unshift" : "push";
    return e.split(" ").forEach((a) => {
      n.eventsListeners[a] || (n.eventsListeners[a] = []), n.eventsListeners[a][i](t);
    }), n;
  },
  once(e, t, s) {
    const n = this;
    if (!n.eventsListeners || n.destroyed || typeof t != "function")
      return n;
    const i = function(...u) {
      n.off(e, i), i.__emitterProxy && delete i.__emitterProxy, t.apply(n, u);
    };
    return i.__emitterProxy = t, n.on(e, i, s);
  },
  onAny(e, t) {
    const s = this;
    if (!s.eventsListeners || s.destroyed || typeof e != "function")
      return s;
    const n = t ? "unshift" : "push";
    return s.eventsAnyListeners.indexOf(e) < 0 && s.eventsAnyListeners[n](e), s;
  },
  offAny(e) {
    const t = this;
    if (!t.eventsListeners || t.destroyed || !t.eventsAnyListeners)
      return t;
    const s = t.eventsAnyListeners.indexOf(e);
    return s >= 0 && t.eventsAnyListeners.splice(s, 1), t;
  },
  off(e, t) {
    const s = this;
    return !s.eventsListeners || s.destroyed || !s.eventsListeners || e.split(" ").forEach((n) => {
      typeof t > "u" ? s.eventsListeners[n] = [] : s.eventsListeners[n] && s.eventsListeners[n].forEach((i, a) => {
        (i === t || i.__emitterProxy && i.__emitterProxy === t) && s.eventsListeners[n].splice(a, 1);
      });
    }), s;
  },
  emit(...e) {
    const t = this;
    if (!t.eventsListeners || t.destroyed || !t.eventsListeners)
      return t;
    let s, n, i;
    if (typeof e[0] == "string" || Array.isArray(e[0]))
      s = e[0], n = e.slice(1, e.length), i = t;
    else {
      const u = e[0];
      s = u.events, n = u.data ?? [], i = u.context || t;
    }
    return n.unshift(i), (Array.isArray(s) ? s : s.split(" ")).forEach((u) => {
      t.eventsAnyListeners && t.eventsAnyListeners.length && t.eventsAnyListeners.forEach((d) => {
        d.apply(i, [u, ...n]);
      }), t.eventsListeners && t.eventsListeners[u] && t.eventsListeners[u].forEach((d) => {
        d.apply(i, n);
      });
    }), t;
  }
};
function ds(e) {
  const t = this;
  t.destroyed || t.enabled && (t.allowClick || (t.params.preventClicks && e.preventDefault(), t.params.preventClicksPropagation && t.animating && (e.stopPropagation(), e.stopImmediatePropagation())));
}
function cs() {
  const e = this;
  e.destroyed || e.documentTouchHandlerProceeded || (e.documentTouchHandlerProceeded = !0, e.params.touchReleaseOnEdges && (e.el.style.touchAction = "auto"));
}
function fs(e) {
  const t = this;
  t.destroyed || (Qe(t, e.target), !(e.type === "error" || t.params.cssMode || t.params.slidesPerView !== "auto" && !t.params.autoHeight) && t.update());
}
function us() {
  const e = this, { params: t, el: s } = e;
  if (s && s.offsetWidth === 0)
    return;
  const { wrapperEl: n } = e, i = t.cssMode && n ? n.style.scrollSnapType : "none";
  i !== "none" && (n.style.scrollSnapType = "none", requestAnimationFrame(() => {
    e.destroyed || (n.style.scrollSnapType = i);
  })), t.breakpoints && e.setBreakpoint();
  const { allowSlideNext: a, allowSlidePrev: u, snapGrid: d } = e, o = e.virtual && e.params.virtual?.enabled;
  e.allowSlideNext = !0, e.allowSlidePrev = !0, e.updateSize(), e.updateSlides(), e.updateSlidesClasses();
  const p = o && t.loop;
  if ((t.slidesPerView === "auto" || t.slidesPerView > 1) && e.isEnd && !e.isBeginning && !e.params.centeredSlides && !p) {
    const c = o ? e.virtual.slides.length : e.slides.length;
    e.slideTo(c - 1, 0, !1, !0);
  } else
    e.params.loop && !o ? e.slideToLoop(e.realIndex, 0, !1, !0) : e.slideTo(e.activeIndex, 0, !1, !0);
  if (t.cssMode && e.onScroll && e.onScroll(), e.autoplay && e.autoplay.running && e.autoplay.paused) {
    const c = e.autoplay;
    clearTimeout(c.resizeTimeout), c.resizeTimeout = setTimeout(() => {
      e.autoplay && e.autoplay.running && e.autoplay.paused && e.autoplay.resume();
    }, 500);
  }
  e.allowSlidePrev = u, e.allowSlideNext = a, e.params.watchOverflow && d !== e.snapGrid && e.checkOverflow();
}
function Ct(e) {
  let t, s;
  const n = e.el;
  return typeof e.params.width < "u" && e.params.width !== null ? t = e.params.width : t = n.clientWidth, typeof e.params.height < "u" && e.params.height !== null ? s = e.params.height : s = n.clientHeight, t === 0 && e.isHorizontal() || s === 0 && e.isVertical() ? null : (t = t - parseInt(ue(n, "padding-left") || "0", 10) - parseInt(ue(n, "padding-right") || "0", 10), s = s - parseInt(ue(n, "padding-top") || "0", 10) - parseInt(ue(n, "padding-bottom") || "0", 10), Number.isNaN(t) && (t = 0), Number.isNaN(s) && (s = 0), { width: t, height: s });
}
function Lt(e) {
  const { params: t, el: s } = e;
  if (!t.updateOnWindowResize || !t.resizeObserver || typeof window.ResizeObserver > "u")
    return !1;
  const n = e.isHorizontal(), i = n ? s.clientWidth : s.clientHeight;
  if (i === e._clientSize)
    return !1;
  const a = Ct(e);
  return !a || (n ? a.width : a.height) !== e.size ? !0 : (e._clientSize = i, !1);
}
function ps() {
  const e = this, t = e.el, s = Ct(e);
  if (!s)
    return;
  const { width: n, height: i } = s;
  Object.assign(e, {
    width: n,
    height: i,
    size: e.isHorizontal() ? n : i,
    _clientSize: e.isHorizontal() ? t.clientWidth : t.clientHeight
  });
}
function ms() {
  const e = this;
  if (e.destroyed)
    return;
  const { wrapperEl: t, rtlTranslate: s, enabled: n } = e;
  if (!n || Lt(e))
    return;
  e.previousTranslate = e.translate, e.isHorizontal() ? e.translate = -t.scrollLeft : e.translate = -t.scrollTop, e.translate === 0 && (e.translate = 0), e.updateActiveIndex(), e.updateSlidesClasses();
  let i;
  const a = e.maxTranslate() - e.minTranslate();
  a === 0 ? i = 0 : i = (e.translate - e.minTranslate()) / a, i !== e.progress && e.updateProgress(s ? -e.translate : e.translate), e.emit("setTranslate", e.translate, !1);
}
function hs(e) {
  const t = this;
  if (t.destroyed)
    return;
  const s = t.touchEventsData;
  let n = e.originalEvent ?? e;
  if (n.type === "touchend" || n.type === "touchcancel") {
    const y = [...n.changedTouches].find((L) => L.identifier === s.touchId);
    if (!y || y.identifier !== s.touchId)
      return;
  } else if (s.touchId !== null || n.pointerId !== s.pointerId)
    return;
  if (["pointercancel", "pointerout", "pointerleave", "contextmenu"].includes(n.type) && !(["pointercancel", "contextmenu"].includes(n.type) && (t.browser.isSafari || t.browser.isWebView)))
    return;
  s.pointerId = null, s.touchId = null, s.startEventPath = void 0, s.lastMoveEvent = void 0;
  const { params: a, touches: u, rtlTranslate: d, slidesGrid: o, enabled: p } = t;
  if (!p || !a.simulateTouch && n.pointerType === "mouse")
    return;
  if (s.allowTouchCallbacks && t.emit("touchEnd", n), s.allowTouchCallbacks = !1, !s.isTouched) {
    s.isMoved && a.grabCursor && t.setGrabCursor(!1), s.isMoved = !1, s.startMoving = !1;
    return;
  }
  a.grabCursor && s.isMoved && s.isTouched && (t.allowSlideNext === !0 || t.allowSlidePrev === !0) && t.setGrabCursor(!1);
  const c = ne(), f = c - s.touchStartTime;
  if (t.allowClick) {
    const v = n.path ?? (n.composedPath && n.composedPath());
    t.updateClickedSlide(v && v[0], v), t.emit("tap click", n), f < 300 && c - s.lastClickTime < 300 && t.emit("doubleTap doubleClick", n);
  }
  if (s.lastClickTime = ne(), Se(() => {
    t.destroyed || (t.allowClick = !0);
  }), !s.isTouched || !s.isMoved || !t.swipeDirection || u.diff === 0 && !s.loopSwapReset || s.currentTranslate === s.startTranslate && !s.loopSwapReset) {
    s.isTouched = !1, s.isMoved = !1, s.startMoving = !1;
    return;
  }
  s.isTouched = !1, s.isMoved = !1, s.startMoving = !1;
  let T;
  if (a.followFinger ? T = d ? t.translate : -t.translate : T = -(s.currentTranslate ?? 0), a.cssMode)
    return;
  if (a.freeMode && a.freeMode.enabled) {
    t.freeMode.onTouchEnd({ currentPos: T });
    return;
  }
  const l = T >= -t.maxTranslate() && !t.params.loop;
  let r = 0, h = t.slidesSizesGrid[0];
  for (let v = 0; v < o.length; v += v < a.slidesPerGroupSkip ? 1 : a.slidesPerGroup) {
    const y = v < a.slidesPerGroupSkip - 1 ? 1 : a.slidesPerGroup;
    typeof o[v + y] < "u" ? (l || T >= o[v] && T < o[v + y]) && (r = v, h = o[v + y] - o[v]) : (l || T >= o[v]) && (r = v, h = o[o.length - 1] - o[o.length - 2]);
  }
  let E = null, S = null;
  a.rewind && (t.isBeginning ? S = a.virtual?.enabled && t.virtual ? t.virtual.slides.length - 1 : t.slides.length - 1 : t.isEnd && (E = 0));
  const g = (T - o[r]) / h, m = r < a.slidesPerGroupSkip - 1 ? 1 : a.slidesPerGroup;
  if (f > a.longSwipesMs) {
    if (!a.longSwipes) {
      t.slideTo(t.activeIndex);
      return;
    }
    t.swipeDirection === "next" && (g >= a.longSwipesRatio ? t.slideTo(a.rewind && t.isEnd ? E : r + m) : t.slideTo(r)), t.swipeDirection === "prev" && (g > 1 - a.longSwipesRatio ? t.slideTo(r + m) : S !== null && g < 0 && Math.abs(g) > a.longSwipesRatio ? t.slideTo(S) : t.slideTo(r));
  } else {
    if (!a.shortSwipes) {
      t.slideTo(t.activeIndex);
      return;
    }
    t.navigation && (n.target === t.navigation.nextEl || n.target === t.navigation.prevEl) ? n.target === t.navigation.nextEl ? t.slideTo(r + m) : t.slideTo(r) : (t.swipeDirection === "next" && t.slideTo(E !== null ? E : r + m), t.swipeDirection === "prev" && t.slideTo(S !== null ? S : r));
  }
}
function gs(e) {
  const t = this;
  if (t.destroyed)
    return;
  const s = t.touchEventsData, { params: n, touches: i, rtlTranslate: a, enabled: u } = t;
  if (!u || !n.simulateTouch && e.pointerType === "mouse")
    return;
  const d = e, o = d.originalEvent ?? d;
  if (o.type === "pointermove" && (s.touchId !== null || o.pointerId !== s.pointerId))
    return;
  let p;
  if (o.type === "touchmove") {
    const A = [...o.changedTouches].find((O) => O.identifier === s.touchId);
    if (!A || A.identifier !== s.touchId)
      return;
    p = A;
  } else
    p = o;
  if (!s.isTouched) {
    s.startMoving && s.isScrolling && t.emit("touchMoveOpposite", o);
    return;
  }
  if (s.lastMoveEvent === o)
    return;
  s.lastMoveEvent = o;
  for (const L of s.startEventPath ?? []) {
    if (L === t.el)
      break;
    const A = L.swiper;
    A && A !== t && !A.destroyed && A.params.nested && A.touchEventsData.isTouched && A.onTouchMove(e);
  }
  const c = p.pageX, f = p.pageY;
  if (o.preventedByNestedSwiper) {
    i.startX = c, i.startY = f;
    return;
  }
  if (!t.allowTouchMove) {
    o.target.matches(s.focusableElements) || (t.allowClick = !1), s.isTouched && (Object.assign(i, {
      startX: c,
      startY: f,
      currentX: c,
      currentY: f
    }), s.touchStartTime = ne());
    return;
  }
  if (n.touchReleaseOnEdges && !n.loop)
    if (t.isVertical()) {
      if (f < i.startY && t.translate <= t.maxTranslate() || f > i.startY && t.translate >= t.minTranslate()) {
        s.isTouched = !1, s.isMoved = !1;
        return;
      }
    } else {
      if (a && (c > i.startX && -t.translate <= t.maxTranslate() || c < i.startX && -t.translate >= t.minTranslate()))
        return;
      if (!a && (c < i.startX && t.translate <= t.maxTranslate() || c > i.startX && t.translate >= t.minTranslate()))
        return;
    }
  if (document.activeElement && document.activeElement.matches(s.focusableElements) && document.activeElement !== o.target && o.pointerType !== "mouse" && document.activeElement.blur(), document.activeElement && o.target === document.activeElement && o.target.matches(s.focusableElements)) {
    s.isMoved = !0, t.allowClick = !1;
    return;
  }
  s.allowTouchCallbacks && t.emit("touchMove", o), i.previousX = i.currentX, i.previousY = i.currentY, i.currentX = c, i.currentY = f;
  const T = i.currentX - i.startX, l = i.currentY - i.startY;
  if (t.params.threshold && Math.sqrt(T ** 2 + l ** 2) < t.params.threshold)
    return;
  if (typeof s.isScrolling > "u") {
    let L;
    t.isHorizontal() && i.currentY === i.startY || t.isVertical() && i.currentX === i.startX ? s.isScrolling = !1 : T * T + l * l >= 25 && (L = Math.atan2(Math.abs(l), Math.abs(T)) * 180 / Math.PI, s.isScrolling = t.isHorizontal() ? L > n.touchAngle : 90 - L > n.touchAngle);
  }
  if (s.isScrolling && t.emit("touchMoveOpposite", o), typeof s.startMoving > "u" && (i.currentX !== i.startX || i.currentY !== i.startY) && (s.startMoving = !0), s.isScrolling || o.type === "touchmove" && s.preventTouchMoveFromPointerMove) {
    s.isTouched = !1;
    return;
  }
  if (!s.startMoving)
    return;
  t.allowClick = !1, !n.cssMode && o.cancelable && o.preventDefault(), n.touchMoveStopPropagation && !n.nested && o.stopPropagation();
  let r = t.isHorizontal() ? T : l, h = t.isHorizontal() ? i.currentX - i.previousX : i.currentY - i.previousY;
  n.oneWayMovement && (r = Math.abs(r) * (a ? 1 : -1), h = Math.abs(h) * (a ? 1 : -1)), i.diff = r, r *= n.touchRatio, a && (r = -r, h = -h);
  const E = t.touchesDirection;
  t.swipeDirection = r > 0 ? "prev" : "next", t.touchesDirection = h > 0 ? "prev" : "next";
  const S = t.params.loop && !n.cssMode, g = t.touchesDirection === "next" && t.allowSlideNext || t.touchesDirection === "prev" && t.allowSlidePrev;
  if (!s.isMoved) {
    if (S && g && t.loopFix({ direction: t.swipeDirection }), s.startTranslate = t.getTranslate(), t.setTransition(0), t.animating) {
      const L = new window.CustomEvent("transitionend", {
        bubbles: !0,
        cancelable: !0,
        detail: {
          bySwiperTouchMove: !0
        }
      });
      t.wrapperEl.dispatchEvent(L);
    }
    s.allowMomentumBounce = !1, n.grabCursor && (t.allowSlideNext === !0 || t.allowSlidePrev === !0) && t.setGrabCursor(!0), t.emit("sliderFirstMove", o);
  }
  if ((/* @__PURE__ */ new Date()).getTime(), n._loopSwapReset !== !1 && s.isMoved && s.allowThresholdMove && E !== t.touchesDirection && S && g && Math.abs(r) >= 1) {
    Object.assign(i, {
      startX: c,
      startY: f,
      currentX: c,
      currentY: f,
      startTranslate: s.currentTranslate
    }), s.loopSwapReset = !0, s.startTranslate = s.currentTranslate;
    return;
  }
  t.emit("sliderMove", o), s.isMoved = !0;
  const m = s.startTranslate ?? 0;
  s.currentTranslate = r + m;
  let v = !0, y = n.resistanceRatio;
  if (n.touchReleaseOnEdges && (y = 0), r > 0 ? (S && g && s.allowThresholdMove && s.currentTranslate > (n.centeredSlides ? t.minTranslate() - t.slidesSizesGrid[t.activeIndex + 1] - (n.slidesPerView !== "auto" && t.slides.length - n.slidesPerView >= 2 ? t.slidesSizesGrid[t.activeIndex + 1] + t.params.spaceBetween : 0) - t.params.spaceBetween : t.minTranslate()) && t.loopFix({ direction: "prev", setTranslate: !0, activeSlideIndex: 0 }), s.currentTranslate > t.minTranslate() && (v = !1, n.resistance && (s.currentTranslate = t.minTranslate() - 1 + (-t.minTranslate() + m + r) ** y))) : r < 0 && (S && g && s.allowThresholdMove && s.currentTranslate < (n.centeredSlides ? t.maxTranslate() + t.slidesSizesGrid[t.slidesSizesGrid.length - 1] + t.params.spaceBetween + (n.slidesPerView !== "auto" && t.slides.length - n.slidesPerView >= 2 ? t.slidesSizesGrid[t.slidesSizesGrid.length - 1] + t.params.spaceBetween : 0) : t.maxTranslate()) && t.loopFix({
    direction: "next",
    setTranslate: !0,
    activeSlideIndex: t.slides.length - (n.slidesPerView === "auto" ? t.slidesPerViewDynamic() : Math.ceil(parseFloat(String(n.slidesPerView))))
  }), s.currentTranslate < t.maxTranslate() && (v = !1, n.resistance && (s.currentTranslate = t.maxTranslate() + 1 - (t.maxTranslate() - m - r) ** y))), v && (o.preventedByNestedSwiper = !0), !t.allowSlideNext && t.swipeDirection === "next" && (s.currentTranslate ?? 0) < m && (s.currentTranslate = m), !t.allowSlidePrev && t.swipeDirection === "prev" && (s.currentTranslate ?? 0) > m && (s.currentTranslate = m), !t.allowSlidePrev && !t.allowSlideNext && (s.currentTranslate = m), n.threshold > 0)
    if (Math.abs(r) > n.threshold || s.allowThresholdMove) {
      if (!s.allowThresholdMove) {
        s.allowThresholdMove = !0, i.startX = i.currentX, i.startY = i.currentY, s.currentTranslate = s.startTranslate, i.diff = t.isHorizontal() ? i.currentX - i.startX : i.currentY - i.startY;
        return;
      }
    } else {
      s.currentTranslate = s.startTranslate;
      return;
    }
  !n.followFinger || n.cssMode || ((n.freeMode && n.freeMode.enabled && t.freeMode || n.watchSlidesProgress) && (t.updateActiveIndex(), t.updateSlidesClasses()), n.freeMode && n.freeMode.enabled && t.freeMode && t.freeMode.onTouchMove(), t.updateProgress(s.currentTranslate), t.setTranslate(s.currentTranslate ?? 0));
}
function Ts(e, t) {
  function s(n) {
    if (!n || n === document || n === window)
      return null;
    let i = n;
    i.assignedSlot && (i = i.assignedSlot);
    const a = i.closest(e);
    if (!a && !i.getRootNode)
      return null;
    const u = i.getRootNode();
    return a || s(u.host);
  }
  return s(t);
}
function lt(e, t, s) {
  const { params: n } = e, i = n.edgeSwipeDetection, a = n.edgeSwipeThreshold;
  return i && (s <= a || s >= window.innerWidth - a) ? i === "prevent" ? (t.preventDefault(), !0) : !1 : !0;
}
function vs(e) {
  const t = this;
  if (t.destroyed)
    return;
  const s = e.originalEvent ?? e, n = t.touchEventsData;
  if (s.type === "pointerdown") {
    const g = s;
    if (n.pointerId !== null && n.pointerId !== g.pointerId)
      return;
    n.pointerId = g.pointerId;
  } else s.type === "touchstart" && s.targetTouches.length === 1 && (n.touchId = s.targetTouches[0].identifier);
  if (s.type === "touchstart") {
    lt(t, s, s.targetTouches[0].pageX);
    return;
  }
  const { params: i, touches: a, enabled: u } = t;
  if (!u || !i.simulateTouch && s.pointerType === "mouse" || t.animating && i.preventInteractionOnTransition)
    return;
  !t.animating && i.cssMode && i.loop && t.loopFix();
  let d = s.target;
  if (i.touchEventsTarget === "wrapper" && !Ut(d, t.wrapperEl))
    return;
  const o = s;
  if (typeof o.which == "number" && o.which === 3 || typeof o.button == "number" && o.button > 0 || n.isTouched && n.isMoved)
    return;
  const p = !!i.noSwipingClass && i.noSwipingClass !== "", c = s.composedPath ? s.composedPath() : s.path;
  p && s.target && s.target.shadowRoot && c && (d = c[0]);
  const f = i.noSwipingSelector ? i.noSwipingSelector : `.${i.noSwipingClass}`, T = !!(s.target && s.target.shadowRoot);
  if (i.noSwiping && (T ? Ts(f, d) : d.closest(f))) {
    t.allowClick = !0;
    return;
  }
  if (i.swipeHandler && typeof i.swipeHandler == "string" && !d.closest(i.swipeHandler))
    return;
  const l = s;
  a.currentX = l.pageX, a.currentY = l.pageY;
  const r = a.currentX, h = a.currentY;
  if (!lt(t, s, r))
    return;
  Object.assign(n, {
    isTouched: !0,
    isMoved: !1,
    allowTouchCallbacks: !0,
    isScrolling: void 0,
    startMoving: void 0
  }), a.startX = r, a.startY = h, n.touchStartTime = ne(), n.startEventPath = c, t.allowClick = !0, t.updateSize(), t.swipeDirection = void 0, i.threshold > 0 && (n.allowThresholdMove = !1);
  let E = !0;
  d.matches(n.focusableElements) && (E = !1, d.nodeName === "SELECT" && (n.isTouched = !1)), document.activeElement && document.activeElement.matches(n.focusableElements) && document.activeElement !== d && (l.pointerType === "mouse" || l.pointerType !== "mouse" && !d.matches(n.focusableElements)) && document.activeElement.blur();
  const S = E && t.allowTouchMove && i.touchStartPreventDefault;
  (i.touchStartForcePreventDefault || S) && !d.isContentEditable && s.preventDefault(), i.freeMode && i.freeMode.enabled && t.freeMode && t.animating && !i.cssMode && t.freeMode.onTouchStart(), t.emit("touchStart", s);
}
const Mt = (e, t) => {
  const { params: s, el: n, wrapperEl: i, device: a } = e, u = !!s.nested, d = t === "on" ? "addEventListener" : "removeEventListener", o = t;
  if (!n || typeof n == "string")
    return;
  document[d]("touchstart", e.onDocumentTouchStart, {
    passive: !1,
    capture: u
  }), n[d]("touchstart", e.onTouchStart, { passive: !1 }), n[d]("pointerdown", e.onTouchStart, { passive: !1 }), document[d]("touchmove", e.onTouchMove, {
    passive: !1,
    capture: u
  }), document[d]("pointermove", e.onTouchMove, {
    passive: !1,
    capture: u
  }), document[d]("touchend", e.onTouchEnd, { passive: !0 }), document[d]("pointerup", e.onTouchEnd, { passive: !0 }), document[d]("pointercancel", e.onTouchEnd, { passive: !0 }), document[d]("touchcancel", e.onTouchEnd, { passive: !0 }), document[d]("pointerout", e.onTouchEnd, { passive: !0 }), document[d]("pointerleave", e.onTouchEnd, { passive: !0 }), document[d]("contextmenu", e.onTouchEnd, { passive: !0 }), (s.preventClicks || s.preventClicksPropagation) && n[d]("click", e.onClick, !0), s.cssMode && i[d]("scroll", e.onScroll);
  const p = (c) => {
    e[o](c, us, !0);
  };
  s.updateOnWindowResize ? p(a.ios || a.android ? "resize orientationchange observerUpdate" : "resize observerUpdate") : p("observerUpdate"), s.lazyPreload && (n[d]("load", e.onLoad, { capture: !0 }), n[d]("error", e.onLoad, { capture: !0 }));
};
function Es() {
  const e = this, { params: t } = e;
  e.onTouchStart = vs.bind(e), e.onTouchMove = gs.bind(e), e.onTouchEnd = hs.bind(e), e.onDocumentTouchStart = cs.bind(e), t.cssMode && (e.onScroll = ms.bind(e)), e.onClick = ds.bind(e), e.onLoad = fs.bind(e), Mt(e, "on");
}
function Ss() {
  Mt(this, "off");
}
var ys = {
  attachEvents: Es,
  detachEvents: Ss
};
function bs(e) {
  const t = this;
  if (!t.params.simulateTouch || t.params.watchOverflow && t.isLocked || t.params.cssMode)
    return;
  const s = t.params.touchEventsTarget === "container" ? t.el : t.wrapperEl;
  t.isElement && (t.__preventObserver__ = !0), s.style.cursor = "move", s.style.cursor = e ? "grabbing" : "grab", t.isElement && requestAnimationFrame(() => {
    t.__preventObserver__ = !1;
  });
}
function As() {
  const e = this;
  e.params.watchOverflow && e.isLocked || e.params.cssMode || (e.isElement && (e.__preventObserver__ = !0), e[e.params.touchEventsTarget === "container" ? "el" : "wrapperEl"].style.cursor = "", e.isElement && requestAnimationFrame(() => {
    e.__preventObserver__ = !1;
  }));
}
var _s = {
  setGrabCursor: bs,
  unsetGrabCursor: As
};
function xs(e, t) {
  const s = this, { params: n, slidesEl: i } = s;
  if (!n.loop || s.virtual && s.params.virtual?.enabled)
    return;
  const a = () => {
    Q(i, `.${n.slideClass}, swiper-slide`).forEach((r, h) => {
      r.setAttribute("data-swiper-slide-index", String(h));
    });
  }, u = () => {
    const l = Q(i, `.${n.slideBlankClass}`);
    l.forEach((r) => {
      r.remove();
    }), l.length > 0 && (s.recalcSlides(), s.updateSlides());
  }, d = s.grid && n.grid && n.grid.rows > 1;
  n.loopAddBlankSlides && (n.slidesPerGroup > 1 || d) && u();
  const o = n.slidesPerGroup * (d ? n.grid.rows : 1), p = s.slides.length % o !== 0, c = d && s.slides.length % n.grid.rows !== 0, f = (l) => {
    for (let r = 0; r < l; r += 1) {
      const h = s.isElement ? ie("swiper-slide", [n.slideBlankClass]) : ie("div", [n.slideClass, n.slideBlankClass]);
      s.slidesEl.append(h);
    }
  };
  if (p) {
    if (n.loopAddBlankSlides) {
      const l = o - s.slides.length % o;
      f(l), s.recalcSlides(), s.updateSlides();
    } else
      Ne("Swiper Loop Warning: The number of slides is not even to slidesPerGroup, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");
    a();
  } else if (c) {
    if (n.loopAddBlankSlides) {
      const l = n.grid.rows - s.slides.length % n.grid.rows;
      f(l), s.recalcSlides(), s.updateSlides();
    } else
      Ne("Swiper Loop Warning: The number of slides is not even to grid.rows, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");
    a();
  } else
    a();
  const T = n.centeredSlides || !!n.slidesOffsetBefore || !!n.slidesOffsetAfter;
  s.loopFix({
    slideRealIndex: e,
    direction: T ? void 0 : "next",
    initial: t
  });
}
function Cs() {
  const e = this, { params: t, slidesEl: s } = e;
  if (!t.loop || !s || e.virtual && e.params.virtual?.enabled)
    return;
  e.recalcSlides();
  const n = [];
  e.slides.forEach((i) => {
    const a = i, u = typeof a.swiperSlideIndex > "u" ? Number(i.getAttribute("data-swiper-slide-index")) : a.swiperSlideIndex;
    n[u] = i;
  }), e.slides.forEach((i) => {
    i.removeAttribute("data-swiper-slide-index");
  }), n.forEach((i) => {
    s.append(i);
  }), e.recalcSlides(), e.slideTo(e.realIndex, 0);
}
function Ls(e = {}) {
  const { slideRealIndex: t, slideTo: s = !0, direction: n, setTranslate: i, activeSlideIndex: a, initial: u, byController: d, byMousewheel: o } = e;
  let p = a;
  const c = this;
  if (!c.params.loop || c.params.watchOverflow && c.isLocked)
    return;
  c.emit("beforeLoopFix"), c.__loopFixInProgress__ = !0;
  const { slides: f, allowSlidePrev: T, allowSlideNext: l, slidesEl: r, params: h } = c, { centeredSlides: E, slidesOffsetBefore: S, slidesOffsetAfter: g, initialSlide: m } = h, v = E || !!S || !!g;
  if (c.allowSlidePrev = !0, c.allowSlideNext = !0, c.virtual && h.virtual?.enabled) {
    if (s) {
      const R = c.virtual.slides.length, N = c.virtual.slidesBefore ?? 0;
      !v && c.snapIndex === 0 ? c.slideTo(R, 0, !1, !0) : v && c.snapIndex < h.slidesPerView ? c.slideTo(R + c.snapIndex, 0, !1, !0) : c.snapIndex === c.snapGrid.length - 1 && c.slideTo(N, 0, !1, !0);
    }
    c.allowSlidePrev = T, c.allowSlideNext = l, c.__loopFixInProgress__ = !1, c.emit("loopFix");
    return;
  }
  let y = h.slidesPerView;
  y === "auto" ? y = c.slidesPerViewDynamic() : (y = Math.ceil(parseFloat(String(h.slidesPerView))), v && y % 2 === 0 && (y = y + 1));
  const L = h.slidesPerGroupAuto ? y : h.slidesPerGroup, A = (R) => (typeof R == "function" ? R.call(c) : R) || 0, O = c.slidesGrid.length > 1 ? (c.slidesGrid[c.slidesGrid.length - 1] - c.slidesGrid[0]) / (c.slidesGrid.length - 1) : c.size, C = O > 0 ? A(S) / O : 0, $ = O > 0 ? A(g) / O : 0;
  let _ = v ? Math.max(L, (E ? Math.ceil(y / 2) : 0) + Math.ceil(Math.max(C, $))) : L;
  _ % L !== 0 && (_ += L - _ % L), _ += h.loopAdditionalSlides, c.loopedSlides = _;
  const b = c.grid && h.grid && h.grid.rows > 1;
  f.length < y + _ || c.params.effect === "cards" && f.length < y + _ * 2 ? Ne("Swiper Loop Warning: The number of slides is not enough for loop mode, it will be disabled or not function properly. You need to add more slides (or make duplicates) or lower the values of slidesPerView and slidesPerGroup parameters") : b && h.grid.fill === "row" && Ne("Swiper Loop Warning: Loop mode is not compatible with grid.fill = `row`");
  const M = [], x = [], I = b ? Math.ceil(f.length / h.grid.rows) : f.length;
  _ > (I - y) / 2 && (_ = Math.max(L, Math.floor((I - y - 1) / 2 / L) * L), c.loopedSlides = _);
  const k = u && I - m < y && !v;
  let V = k ? m : c.activeIndex;
  typeof p > "u" ? p = c.getSlideIndex(f.find((R) => R.classList.contains(h.slideActiveClass))) : V = p;
  const j = n === "next" || !n, P = n === "prev" || !n;
  let z = 0, G = 0;
  const q = (b ? f[p].column ?? 0 : p) + (v && typeof i > "u" ? (E ? -y / 2 + 0.5 : 0) - C : 0);
  if (q < _) {
    z = Math.max(_ - q, L);
    for (let R = 0; R < z; R += 1) {
      const N = R - Math.floor(R / I) * I;
      if (b) {
        const B = I - N - 1;
        for (let K = f.length - 1; K >= 0; K -= 1)
          f[K].column === B && M.push(K);
      } else
        M.push(I - N - 1);
    }
  } else if (q + y > I - _) {
    G = Math.max(q - (I - _ * 2), L), k && (G = Math.max(G, y - I + m + 1)), G = Math.max(G, Math.ceil(q + y - I));
    for (let R = 0; R < G; R += 1) {
      const N = R - Math.floor(R / I) * I;
      b ? f.forEach((B, K) => {
        B.column === N && x.push(K);
      }) : x.push(N);
    }
  }
  if (c.__preventObserver__ = !0, requestAnimationFrame(() => {
    c.__preventObserver__ = !1;
  }), c.params.effect === "cards" && f.length < y + _ * 2 && (x.includes(p) && x.splice(x.indexOf(p), 1), M.includes(p) && M.splice(M.indexOf(p), 1)), P && M.forEach((R) => {
    const N = f[R];
    N.swiperLoopMoveDOM = !0, r.prepend(N), N.swiperLoopMoveDOM = !1;
  }), j && x.forEach((R) => {
    const N = f[R];
    N.swiperLoopMoveDOM = !0, r.append(N), N.swiperLoopMoveDOM = !1;
  }), c.recalcSlides(), h.slidesPerView === "auto" ? c.updateSlides() : b && (M.length > 0 && P || x.length > 0 && j) && c.slides.forEach((R, N) => {
    c.grid.updateSlide(N, R, c.slides);
  }), h.watchSlidesProgress && c.updateSlidesOffset(), s) {
    if (M.length > 0 && P) {
      if (typeof t > "u") {
        const R = c.slidesGrid[V], B = c.slidesGrid[V + z] - R;
        o ? c.setTranslate(c.translate - B) : (c.slideTo(V + Math.ceil(z), 0, !1, !0), i && (c.touchEventsData.startTranslate = c.touchEventsData.startTranslate - B, c.touchEventsData.currentTranslate = c.touchEventsData.currentTranslate - B));
      } else if (i) {
        const R = b ? M.length / h.grid.rows : M.length;
        c.slideTo(c.activeIndex + R, 0, !1, !0), c.touchEventsData.currentTranslate = c.translate;
      }
    } else if (x.length > 0 && j)
      if (typeof t > "u") {
        const R = c.slidesGrid[V], B = c.slidesGrid[V - G] - R;
        o ? c.setTranslate(c.translate - B) : (c.slideTo(V - G, 0, !1, !0), i && (c.touchEventsData.startTranslate = c.touchEventsData.startTranslate - B, c.touchEventsData.currentTranslate = c.touchEventsData.currentTranslate - B));
      } else {
        const R = b ? x.length / h.grid.rows : x.length;
        c.slideTo(c.activeIndex - R, 0, !1, !0);
      }
  }
  c.allowSlidePrev = T, c.allowSlideNext = l;
  const w = c.controller?.control;
  if (w && !d) {
    const R = {
      slideRealIndex: t,
      direction: n,
      setTranslate: i,
      activeSlideIndex: p,
      byController: !0
    };
    Array.isArray(w) ? w.forEach((N) => {
      !N.destroyed && N.params.loop && N.loopFix({
        ...R,
        slideTo: N.params.slidesPerView === h.slidesPerView ? s : !1
      });
    }) : w instanceof c.constructor && w.params.loop && w.loopFix({
      ...R,
      slideTo: w.params.slidesPerView === h.slidesPerView ? s : !1
    });
  }
  c.__loopFixInProgress__ = !1, c.emit("loopFix");
}
var Ms = {
  loopCreate: xs,
  loopFix: Ls,
  loopDestroy: Cs
};
function Is(e, t) {
  return function(n = {}) {
    const i = Object.keys(n)[0], a = n[i];
    if (typeof a != "object" || a === null) {
      se(t, n);
      return;
    }
    if (e[i] === !0 && (e[i] = { enabled: !0 }), i === "navigation" && e[i] && e[i].enabled && !e[i].prevEl && !e[i].nextEl && (e[i].auto = !0), ["pagination", "scrollbar"].indexOf(i) >= 0 && e[i] && e[i].enabled && !e[i].el && (e[i].auto = !0), !(i in e && "enabled" in a)) {
      se(t, n);
      return;
    }
    typeof e[i] == "object" && !("enabled" in e[i]) && (e[i].enabled = !0), e[i] || (e[i] = { enabled: !1 }), se(t, n);
  };
}
const Ps = ({ swiper: e, extendParams: t, on: s }) => {
  const n = [], i = (d, o = {}) => {
    const p = window.MutationObserver || window.WebkitMutationObserver;
    if (!p)
      return;
    const c = new p((f) => {
      if (e.__preventObserver__)
        return;
      if (f.length === 1) {
        e.emit("observerUpdate", f[0]);
        return;
      }
      const T = function() {
        e.emit("observerUpdate", f[0]);
      };
      window.requestAnimationFrame ? window.requestAnimationFrame(T) : window.setTimeout(T, 0);
    });
    c.observe(d, {
      attributes: typeof o.attributes > "u" ? !0 : o.attributes,
      childList: e.isElement || (typeof o.childList > "u" ? !0 : o.childList),
      characterData: typeof o.characterData > "u" ? !0 : o.characterData
    }), n.push(c);
  }, a = () => {
    if (e.params.observer) {
      if (e.params.observeParents) {
        const d = me(e.hostEl);
        for (let o = 0; o < d.length; o += 1)
          i(d[o]);
      }
      i(e.hostEl, {
        childList: e.params.observeSlideChildren
      }), i(e.wrapperEl, { attributes: !1 });
    }
  }, u = () => {
    n.forEach((d) => {
      d.disconnect();
    }), n.splice(0, n.length);
  };
  t({
    observer: !1,
    observeParents: !1,
    observeSlideChildren: !1
  }), s("init", a), s("destroy", u);
}, Rs = ({ swiper: e, on: t, emit: s }) => {
  let n = null, i = null;
  const a = () => {
    !e || e.destroyed || !e.initialized || (s("beforeResize"), s("resize"));
  }, u = () => {
    if (!e || e.destroyed || !e.initialized)
      return;
    let p = e.width, c = e.height;
    n = new ResizeObserver((f) => {
      i = window.requestAnimationFrame(() => {
        let T = p, l = c;
        f.forEach(({ contentBoxSize: r, contentRect: h, target: E }) => {
          if (E && E !== e.el)
            return;
          const S = Array.isArray(r) ? r[0] : r;
          T = h ? h.width : S.inlineSize, l = h ? h.height : S.blockSize;
        }), (T !== p || l !== c) && (p = T, c = l, a());
      });
    }), n.observe(e.el);
  }, d = () => {
    i && window.cancelAnimationFrame(i), n && n.unobserve && e.el && (n.unobserve(e.el), n = null);
  }, o = () => {
    !e || e.destroyed || !e.initialized || s("orientationchange");
  };
  t("init", () => {
    if (e.params.resizeObserver && typeof window.ResizeObserver < "u") {
      u();
      return;
    }
    window.addEventListener("resize", a), window.addEventListener("orientationchange", o);
  }), t("destroy", () => {
    d(), window.removeEventListener("resize", a), window.removeEventListener("orientationchange", o);
  });
};
function Os(e, t = !0, s) {
  const n = this, { enabled: i, params: a, animating: u } = n;
  if (!i || n.destroyed)
    return n;
  typeof e > "u" && (e = n.params.speed);
  let d = a.slidesPerGroup;
  a.slidesPerView === "auto" && a.slidesPerGroup === 1 && a.slidesPerGroupAuto && (d = Math.max(n.slidesPerViewDynamic("current", !0), 1));
  const o = n.activeIndex < a.slidesPerGroupSkip ? 1 : d, p = n.virtual && a.virtual?.enabled;
  if (a.loop) {
    if (u && !p && a.loopPreventsSliding)
      return !1;
    if (n.loopFix({ direction: "next" }), n._clientLeft = n.wrapperEl.clientLeft, n.activeIndex === n.slides.length - 1 && a.cssMode)
      return requestAnimationFrame(() => {
        n.slideTo(n.activeIndex + o, e, t, s);
      }), !0;
  }
  return a.rewind && n.isEnd ? n.slideTo(0, e, t, s) : n.slideTo(n.activeIndex + o, e, t, s);
}
function ws(e, t = !0, s) {
  const n = this, { params: i, snapGrid: a, slidesGrid: u, rtlTranslate: d, enabled: o, animating: p } = n;
  if (!o || n.destroyed)
    return n;
  typeof e > "u" && (e = n.params.speed);
  const c = n.virtual && i.virtual?.enabled;
  if (i.loop) {
    if (p && !c && i.loopPreventsSliding)
      return !1;
    n.loopFix({ direction: "prev" }), n._clientLeft = n.wrapperEl.clientLeft;
  }
  const f = d ? n.translate : -n.translate;
  function T(g) {
    return g < 0 ? -Math.floor(Math.abs(g)) : Math.floor(g);
  }
  const l = T(f), r = a.map((g) => T(g)), h = i.freeMode && i.freeMode.enabled;
  let E = a[r.indexOf(l) - 1];
  if (typeof E > "u" && (i.cssMode || h)) {
    let g;
    a.forEach((m, v) => {
      l >= m && (g = v);
    }), typeof g < "u" && (E = h ? a[g] : a[g > 0 ? g - 1 : g]);
  }
  let S = 0;
  if (typeof E < "u" && (S = u.indexOf(E), S < 0 && (S = n.activeIndex - 1), i.slidesPerView === "auto" && i.slidesPerGroup === 1 && i.slidesPerGroupAuto)) {
    const g = n.slidesPerViewDynamic("previous", !0) - 1;
    S = Math.max(n.activeIndex - Math.max(g, 1), 0);
  }
  if (i.rewind && n.isBeginning) {
    const g = n.params.virtual?.enabled && n.virtual ? n.virtual.slides.length - 1 : n.slides.length - 1;
    return n.slideTo(g, e, t, s);
  } else if (i.loop && n.activeIndex === 0 && i.cssMode)
    return requestAnimationFrame(() => {
      n.slideTo(S, e, t, s);
    }), !0;
  return n.slideTo(S, e, t, s);
}
function Ds(e, t = !0, s) {
  const n = this;
  if (!n.destroyed)
    return typeof e > "u" && (e = n.params.speed), n.slideTo(n.activeIndex, e, t, s);
}
function Ns(e = 0, t, s = !0, n, i) {
  typeof e == "string" && (e = parseInt(e, 10));
  const a = this;
  let u = e;
  u < 0 && (u = 0);
  const { params: d, snapGrid: o, slidesGrid: p, previousIndex: c, activeIndex: f, rtlTranslate: T, wrapperEl: l, enabled: r } = a;
  if (!r && !n && !i || a.destroyed || a.animating && d.preventInteractionOnTransition)
    return !1;
  typeof t > "u" && (t = a.params.speed);
  const h = Math.min(a.params.slidesPerGroupSkip, u);
  let E = h + Math.floor((u - h) / a.params.slidesPerGroup);
  E >= o.length && (E = o.length - 1);
  const S = -o[E];
  if (d.normalizeSlideIndex)
    for (let A = 0; A < p.length; A += 1) {
      const O = -Math.floor(S * 100), C = Math.floor(p[A] * 100), $ = Math.floor(p[A + 1] * 100);
      typeof p[A + 1] < "u" ? O >= C && O < $ - ($ - C) / 2 ? u = A : O >= C && O < $ && (u = A + 1) : O >= C && (u = A);
    }
  if (a.initialized && u !== f && (!a.allowSlideNext && (T ? S > a.translate && S > a.minTranslate() : S < a.translate && S < a.minTranslate()) || !a.allowSlidePrev && S > a.translate && S > a.maxTranslate() && (f || 0) !== u))
    return !1;
  u !== (c || 0) && s && a.emit("beforeSlideChangeStart"), a.updateProgress(S);
  let g;
  u > f ? g = "next" : u < f ? g = "prev" : g = "reset";
  const m = a.virtual && a.params.virtual?.enabled;
  if (!(m && i) && (T && -S === a.translate || !T && S === a.translate))
    return a.updateActiveIndex(u), d.autoHeight && a.updateAutoHeight(), a.updateSlidesClasses(), d.effect !== "slide" && a.setTranslate(S), g !== "reset" && (a.transitionStart(s, g), a.transitionEnd(s, g)), !1;
  if (d.cssMode) {
    Lt(a) && a.updateActiveIndex(u);
    const A = a.isHorizontal(), O = T ? S : -S;
    return t === 0 ? (m && (a.wrapperEl.style.scrollSnapType = "none", a._immediateVirtual = !0), m && !a._cssModeVirtualInitialSet && (a.params.initialSlide ?? 0) > 0 ? (a._cssModeVirtualInitialSet = !0, requestAnimationFrame(() => {
      l[A ? "scrollLeft" : "scrollTop"] = O;
    })) : l[A ? "scrollLeft" : "scrollTop"] = O, m && requestAnimationFrame(() => {
      a.wrapperEl.style.scrollSnapType = "", a._immediateVirtual = !1;
    })) : l.scrollTo({
      [A ? "left" : "top"]: O,
      behavior: "smooth"
    }), !0;
  }
  const L = At().isSafari;
  return m && !i && L && a.isElement && a.virtual.update(!1, !1, u), a.setTransition(t), a.setTranslate(S), a.updateActiveIndex(u), a.updateSlidesClasses(), a.emit("beforeTransitionStart", t, n), a.transitionStart(s, g), t === 0 ? a.transitionEnd(s, g) : a.animating || (a.animating = !0, a.onSlideToWrapperTransitionEnd || (a.onSlideToWrapperTransitionEnd = function(O) {
    !a || a.destroyed || O.target === this && (a.wrapperEl.removeEventListener("transitionend", a.onSlideToWrapperTransitionEnd), a.onSlideToWrapperTransitionEnd = null, delete a.onSlideToWrapperTransitionEnd, a.transitionEnd(s, g));
  }), a.wrapperEl.addEventListener("transitionend", a.onSlideToWrapperTransitionEnd)), !0;
}
function zs() {
  const e = this;
  if (e.destroyed)
    return;
  const { params: t, slidesEl: s, clickedSlide: n, clickedIndex: i } = e;
  if (n === void 0 || i === void 0)
    return;
  const a = t.slidesPerView === "auto" ? e.slidesPerViewDynamic() : t.slidesPerView;
  let u = e.getSlideIndexWhenGrid(i), d;
  const o = e.isElement ? "swiper-slide" : `.${t.slideClass}`, p = e.grid && e.params.grid && e.params.grid.rows > 1;
  if (t.loop) {
    if (e.animating)
      return;
    d = parseInt(n.getAttribute("data-swiper-slide-index"), 10), t.centeredSlides ? e.slideToLoop(d) : u > (p ? (e.slides.length - a) / 2 - (e.params.grid.rows - 1) : e.slides.length - a) ? (e.loopFix(), u = e.getSlideIndex(Q(s, `${o}[data-swiper-slide-index="${d}"]`)[0]), Se(() => {
      e.slideTo(u);
    })) : e.slideTo(u);
  } else
    e.slideTo(u);
}
function $s(e, t = !0, s, n = 0.5) {
  const i = this;
  if (i.destroyed)
    return;
  typeof e > "u" && (e = i.params.speed);
  let a = i.activeIndex;
  const u = Math.min(i.params.slidesPerGroupSkip, a), d = u + Math.floor((a - u) / i.params.slidesPerGroup), o = i.rtlTranslate ? i.translate : -i.translate;
  if (o >= i.snapGrid[d]) {
    const p = i.snapGrid[d], c = i.snapGrid[d + 1];
    o - p > (c - p) * n && (a += i.params.slidesPerGroup);
  } else {
    const p = i.snapGrid[d - 1], c = i.snapGrid[d];
    o - p <= (c - p) * n && (a -= i.params.slidesPerGroup);
  }
  return a = Math.max(a, 0), a = Math.min(a, i.slidesGrid.length - 1), i.slideTo(a, e, t, s);
}
function ks(e = 0, t, s = !0, n) {
  typeof e == "string" && (e = parseInt(e, 10));
  const i = this;
  if (i.destroyed)
    return;
  typeof t > "u" && (t = i.params.speed);
  const a = i.grid && i.params.grid && i.params.grid.rows > 1;
  let u = e;
  if (i.params.loop)
    if (i.virtual && i.params.virtual?.enabled)
      u = u + (i.virtual.slidesBefore ?? 0);
    else {
      let d;
      if (a) {
        const h = u * i.params.grid.rows;
        d = i.slides.find((S) => Number(S.getAttribute("data-swiper-slide-index")) === h)?.column ?? 0;
      } else
        d = i.getSlideIndexByData(u);
      const o = a ? Math.ceil(i.slides.length / i.params.grid.rows) : i.slides.length, { centeredSlides: p, slidesOffsetBefore: c, slidesOffsetAfter: f } = i.params, T = p || !!c || !!f;
      let l;
      i.params.slidesPerView === "auto" ? l = i.slidesPerViewDynamic() : (l = Math.ceil(parseFloat(String(i.params.slidesPerView))), T && l % 2 === 0 && (l = l + 1));
      let r = o - d < l;
      if (p) {
        const h = Math.floor(l / 2);
        r = d < h || o - 1 - d < h;
      } else T && (r = r || d < Math.ceil(l / 2));
      if (n && T && i.params.slidesPerView !== "auto" && !a && (r = !1), r) {
        const h = T ? d < i.activeIndex ? "prev" : "next" : d - i.activeIndex - 1 < i.params.slidesPerView ? "next" : "prev";
        i.loopFix({
          direction: h,
          slideTo: !0,
          activeSlideIndex: h === "next" ? d + 1 : d - o + 1,
          slideRealIndex: h === "next" ? i.realIndex : void 0
        });
      }
      if (a) {
        const h = u * i.params.grid.rows;
        u = i.slides.find((S) => Number(S.getAttribute("data-swiper-slide-index")) === h)?.column ?? 0;
      } else
        u = i.getSlideIndexByData(u);
    }
  return requestAnimationFrame(() => {
    i.slideTo(u, t, s, n);
  }), i;
}
var Gs = {
  slideTo: Ns,
  slideToLoop: ks,
  slideNext: Os,
  slidePrev: ws,
  slideReset: Ds,
  slideToClosest: $s,
  slideToClickedSlide: zs
};
function Bs(e, t) {
  const s = this;
  s.params.cssMode || (s.wrapperEl.style.transitionDuration = `${e}ms`, s.wrapperEl.style.transitionDelay = e === 0 ? "0ms" : ""), s.emit("setTransition", e, t);
}
function It({ swiper: e, runCallbacks: t, direction: s, step: n }) {
  const { activeIndex: i, previousIndex: a } = e;
  let u = s;
  u || (i > a ? u = "next" : i < a ? u = "prev" : u = "reset"), e.emit(`transition${n}`), t && u === "reset" ? e.emit(`slideResetTransition${n}`) : t && i !== a && (e.emit(`slideChangeTransition${n}`), u === "next" ? e.emit(`slideNextTransition${n}`) : e.emit(`slidePrevTransition${n}`));
}
function Hs(e = !0, t) {
  const s = this, { params: n } = s;
  s.animating = !1, !n.cssMode && (s.setTransition(0), It({ swiper: s, runCallbacks: e, direction: t, step: "End" }));
}
function Fs(e = !0, t) {
  const s = this, { params: n } = s;
  n.cssMode || (n.autoHeight && s.updateAutoHeight(), It({ swiper: s, runCallbacks: e, direction: t, step: "Start" }));
}
var Vs = {
  setTransition: Bs,
  transitionStart: Fs,
  transitionEnd: Hs
};
function Ws(e = this.isHorizontal() ? "x" : "y") {
  const t = this, { params: s, rtlTranslate: n, translate: i, wrapperEl: a } = t;
  if (s.virtualTranslate)
    return n ? -i : i;
  if (s.cssMode)
    return i;
  let u = Ke(a, e);
  return u += t.cssOverflowAdjustment(), n && (u = -u), u || 0;
}
function Ys() {
  return -this.snapGrid[this.snapGrid.length - 1];
}
function Xs() {
  return -this.snapGrid[0];
}
function Us(e, t) {
  const s = this, { rtlTranslate: n, params: i, wrapperEl: a, progress: u } = s;
  let d = 0, o = 0;
  const p = 0;
  s.isHorizontal() ? d = n ? -e : e : o = e, i.roundLengths && (d = Math.floor(d), o = Math.floor(o)), s.previousTranslate = s.translate, s.translate = s.isHorizontal() ? d : o, i.cssMode ? a[s.isHorizontal() ? "scrollLeft" : "scrollTop"] = s.isHorizontal() ? -d : -o : i.virtualTranslate || (s.isHorizontal() ? d -= s.cssOverflowAdjustment() : o -= s.cssOverflowAdjustment(), a.style.transform = `translate3d(${d}px, ${o}px, ${p}px)`);
  let c;
  const f = s.maxTranslate() - s.minTranslate();
  f === 0 ? c = 0 : c = (e - s.minTranslate()) / f, c !== u && s.updateProgress(e), s.emit("setTranslate", s.translate, t);
}
function qs(e = 0, t = this.params.speed, s = !0, n = !0, i) {
  const a = this, { params: u, wrapperEl: d } = a;
  if (a.animating && u.preventInteractionOnTransition)
    return !1;
  const o = a.minTranslate(), p = a.maxTranslate();
  let c;
  if (n && e > o ? c = o : n && e < p ? c = p : c = e, a.updateProgress(c), u.cssMode) {
    const f = a.isHorizontal();
    return t === 0 ? d[f ? "scrollLeft" : "scrollTop"] = -c : d.scrollTo({
      [f ? "left" : "top"]: -c,
      behavior: "smooth"
    }), !0;
  }
  return t === 0 ? (a.setTransition(0), a.setTranslate(c), s && (a.emit("beforeTransitionStart", t, i), a.emit("transitionEnd"))) : (a.setTransition(t), a.setTranslate(c), s && (a.emit("beforeTransitionStart", t, i), a.emit("transitionStart")), a.animating || (a.animating = !0, a.onTranslateToWrapperTransitionEnd || (a.onTranslateToWrapperTransitionEnd = function(T) {
    !a || a.destroyed || T.target === this && (a.wrapperEl.removeEventListener("transitionend", a.onTranslateToWrapperTransitionEnd), a.onTranslateToWrapperTransitionEnd = null, delete a.onTranslateToWrapperTransitionEnd, a.animating = !1, s && a.emit("transitionEnd"));
  }), a.wrapperEl.addEventListener("transitionend", a.onTranslateToWrapperTransitionEnd))), !0;
}
var js = {
  getTranslate: Ws,
  setTranslate: Us,
  minTranslate: Xs,
  maxTranslate: Ys,
  translateTo: qs
};
function Ks(e) {
  const { slidesGrid: t, params: s } = e, n = e.rtlTranslate ? e.translate : -e.translate;
  let i;
  for (let a = 0; a < t.length; a += 1)
    typeof t[a + 1] < "u" ? n >= t[a] && n < t[a + 1] - (t[a + 1] - t[a]) / 2 ? i = a : n >= t[a] && n < t[a + 1] && (i = a + 1) : n >= t[a] && (i = a);
  return s.normalizeSlideIndex && (i < 0 || typeof i > "u") && (i = 0), i;
}
function Zs(e) {
  const t = this, s = t.rtlTranslate ? t.translate : -t.translate, { snapGrid: n, params: i, activeIndex: a, realIndex: u, snapIndex: d } = t;
  let o = e, p;
  const c = (l) => {
    const r = t.virtual.slides;
    let h = l - (t.virtual.slidesBefore ?? 0);
    return h < 0 && (h = r.length + h), h >= r.length && (h -= r.length), h;
  };
  if (typeof o > "u" && (o = Ks(t)), n.indexOf(s) >= 0)
    p = n.indexOf(s);
  else {
    const l = Math.min(i.slidesPerGroupSkip, o);
    p = l + Math.floor((o - l) / i.slidesPerGroup);
  }
  if (p >= n.length && (p = n.length - 1), o === a && !t.params.loop) {
    p !== d && (t.snapIndex = p, t.emit("snapIndexChange"));
    return;
  }
  if (o === a && t.params.loop && t.virtual && t.params.virtual?.enabled) {
    t.realIndex = c(o);
    return;
  }
  const f = t.grid && i.grid && i.grid.rows > 1;
  let T;
  if (t.virtual && i.virtual?.enabled)
    i.loop ? T = c(o) : T = o;
  else if (f) {
    const l = t.slides.find((h) => h.column === o);
    let r = parseInt(l.getAttribute("data-swiper-slide-index"), 10);
    Number.isNaN(r) && (r = Math.max(t.slides.indexOf(l), 0)), T = Math.floor(r / i.grid.rows);
  } else if (t.slides[o]) {
    const l = t.slides[o].getAttribute("data-swiper-slide-index");
    l ? T = parseInt(l, 10) : T = o;
  } else
    T = o;
  Object.assign(t, {
    previousSnapIndex: d,
    snapIndex: p,
    previousRealIndex: u,
    realIndex: T,
    previousIndex: a,
    activeIndex: o
  }), t.initialized && _t(t), !t.__loopFixInProgress__ && (t.emit("activeIndexChange"), t.emit("snapIndexChange"), (t.initialized || t.params.runCallbacksOnInit) && ((t.__lastEmittedRealIndex__ ?? u) !== T && t.emit("realIndexChange"), t.emit("slideChange")), t.__lastEmittedRealIndex__ = T);
}
function Qs(e) {
  const t = this, s = [], n = t.virtual && t.params.virtual?.enabled;
  let i = 0, a;
  typeof e == "number" ? t.setTransition(e) : e === !0 && t.setTransition(t.params.speed);
  const u = (d) => n ? t.slides[t.getSlideIndexByData(d)] : t.slides[d];
  if (t.params.slidesPerView !== "auto" && t.params.slidesPerView > 1)
    if (t.params.centeredSlides)
      (t.visibleSlides || []).forEach((d) => {
        s.push(d);
      });
    else
      for (a = 0; a < Math.ceil(t.params.slidesPerView); a += 1) {
        const d = t.activeIndex + a;
        if (d > t.slides.length && !n)
          break;
        const o = u(d);
        o && s.push(o);
      }
  else {
    const d = u(t.activeIndex);
    d && s.push(d);
  }
  for (a = 0; a < s.length; a += 1)
    if (typeof s[a] < "u") {
      const d = s[a].offsetHeight;
      i = d > i ? d : i;
    }
  (i || i === 0) && (t.wrapperEl.style.height = `${i}px`);
}
function Js(e, t) {
  const s = this, n = s.params;
  let i = e.closest(`.${n.slideClass}, swiper-slide`);
  !i && s.isElement && t && t.length > 1 && t.includes(e) && [...t.slice(t.indexOf(e) + 1, t.length)].forEach((d) => {
    !i && d.matches && d.matches(`.${n.slideClass}, swiper-slide`) && (i = d);
  });
  let a = !1, u;
  if (i) {
    for (let d = 0; d < s.slides.length; d += 1)
      if (s.slides[d] === i) {
        a = !0, u = d;
        break;
      }
  }
  if (i && a)
    s.clickedSlide = i, s.virtual && s.params.virtual?.enabled ? s.clickedIndex = parseInt(i.getAttribute("data-swiper-slide-index"), 10) : s.clickedIndex = u;
  else {
    s.clickedSlide = void 0, s.clickedIndex = void 0;
    return;
  }
  n.slideToClickedSlide && s.clickedIndex !== void 0 && s.clickedIndex !== s.activeIndex && s.slideToClickedSlide();
}
function en(e) {
  const t = this;
  if (typeof e > "u") {
    const c = t.rtlTranslate ? -1 : 1;
    e = t && t.translate && t.translate * c || 0;
  }
  const s = t.params, n = t.maxTranslate() - t.minTranslate();
  let { progress: i, isBeginning: a, isEnd: u } = t, d = t.progressLoop;
  const o = a, p = u;
  if (n === 0)
    i = 0, a = !0, u = !0;
  else {
    i = (e - t.minTranslate()) / n;
    const c = Math.abs(e - t.minTranslate()) < 1, f = Math.abs(e - t.maxTranslate()) < 1;
    a = c || i <= 0, u = f || i >= 1, c && (i = 0), f && (i = 1);
  }
  if (s.loop) {
    const c = t.getSlideIndexByData(0), f = t.getSlideIndexByData(t.slides.length - 1), T = t.slidesGrid[c], l = t.slidesGrid[f], r = t.slidesGrid[t.slidesGrid.length - 1], h = Math.abs(e);
    h >= T ? d = (h - T) / r : d = (h + r - l) / r, d > 1 && (d -= 1);
  }
  Object.assign(t, {
    progress: i,
    progressLoop: d,
    isBeginning: a,
    isEnd: u
  }), (s.watchSlidesProgress || s.centeredSlides && s.autoHeight) && t.updateSlidesProgress(e), a && !o && t.emit("reachBeginning toEdge"), u && !p && t.emit("reachEnd toEdge"), (o && !a || p && !u) && t.emit("fromEdge"), t.emit("progress", i);
}
function tn() {
  const e = this;
  function t(_, b) {
    return parseFloat(_.getPropertyValue(e.getDirectionLabel(b)) || "0");
  }
  const s = e.params, { wrapperEl: n, slidesEl: i, rtlTranslate: a, wrongRTL: u } = e, d = !!(e.virtual && s.virtual?.enabled), o = d ? e.virtual.slides.length : e.slides.length, p = Q(i, `.${e.params.slideClass}, swiper-slide`), c = d ? e.virtual.slides.length : p.length;
  let f = [];
  const T = [], l = [], r = (_) => typeof _ == "function" ? _.call(e) : _, h = r(s.slidesOffsetBefore), E = r(s.slidesOffsetAfter), S = e.snapGrid.length, g = e.slidesGrid.length, m = e.size - h - E;
  let v = s.spaceBetween, y = -h, L = 0, A = 0;
  if (typeof m > "u")
    return;
  typeof v == "string" && v.indexOf("%") >= 0 ? v = parseFloat(v.replace("%", "")) / 100 * m : typeof v == "string" && (v = parseFloat(v)), e.virtualSize = -v - h - E, p.forEach((_) => {
    a ? _.style.marginLeft = "" : _.style.marginRight = "", _.style.marginBottom = "", _.style.marginTop = "";
  }), s.centeredSlides && s.cssMode && (pe(n, "--swiper-centered-offset-before", ""), pe(n, "--swiper-centered-offset-after", "")), s.cssMode && (pe(n, "--swiper-slides-offset-before", `${h}px`), pe(n, "--swiper-slides-offset-after", `${E}px`));
  const O = s.grid && s.grid.rows > 1 && e.grid;
  O ? e.grid.initSlides(p) : e.grid && e.grid.unsetSlides();
  let C = 0;
  const $ = s.slidesPerView === "auto" && s.breakpoints && Object.keys(s.breakpoints).filter((_) => typeof s.breakpoints[_]?.slidesPerView < "u").length > 0;
  for (let _ = 0; _ < c; _ += 1) {
    C = 0;
    const b = p[_];
    if (!(b && (O && e.grid.updateSlide(_, b, p), ue(b, "display") === "none"))) {
      if (d && s.slidesPerView === "auto")
        s.virtual?.slidesPerViewAutoSlideSize && (C = s.virtual.slidesPerViewAutoSlideSize), C && b && (s.roundLengths && (C = Math.floor(C)), b.style[e.getDirectionLabel("width")] = `${C}px`);
      else if (s.slidesPerView === "auto") {
        $ && (b.style[e.getDirectionLabel("width")] = "");
        const M = getComputedStyle(b), x = b.style.transform, I = b.style.webkitTransform;
        if (x && (b.style.transform = "none"), I && (b.style.webkitTransform = "none"), s.roundLengths)
          C = e.isHorizontal() ? Ze(b, "width") : Ze(b, "height");
        else {
          const k = t(M, "width"), V = t(M, "padding-left"), j = t(M, "padding-right"), P = t(M, "margin-left"), z = t(M, "margin-right"), G = M.getPropertyValue("box-sizing");
          if (G && G === "border-box")
            C = k + P + z;
          else {
            const { clientWidth: H, offsetWidth: q } = b;
            C = k + V + j + P + z + (q - H);
          }
        }
        x && (b.style.transform = x), I && (b.style.webkitTransform = I), s.roundLengths && (C = Math.floor(C));
      } else
        C = (m - (s.slidesPerView - 1) * v) / s.slidesPerView, s.roundLengths && (C = Math.floor(C)), b && (b.style[e.getDirectionLabel("width")] = `${C}px`);
      b && (b.swiperSlideSize = C), l.push(C), s.centeredSlides ? (y = y + C / 2 + L / 2 + v, L === 0 && _ !== 0 && (y = y - m / 2 - v), _ === 0 && (y = y - m / 2 - v), Math.abs(y) < 1 / 1e3 && (y = 0), s.roundLengths && (y = Math.floor(y)), A % s.slidesPerGroup === 0 && f.push(y), T.push(y)) : (s.roundLengths && (y = Math.floor(y)), (A - Math.min(e.params.slidesPerGroupSkip, A)) % e.params.slidesPerGroup === 0 && f.push(y), T.push(y), y = y + C + v), e.virtualSize += C + v, L = C, A += 1;
    }
  }
  if (e.virtualSize = Math.max(e.virtualSize, m) + E, a && u && (s.effect === "slide" || s.effect === "coverflow") && (n.style.width = `${e.virtualSize + v}px`), s.setWrapperSize && (n.style[e.getDirectionLabel("width")] = `${e.virtualSize + v}px`), O && e.grid.updateWrapperSize(C, f), !s.centeredSlides) {
    const _ = s.slidesPerView !== "auto" && s.slidesPerView % 1 !== 0, b = s.snapToSlideEdge && !s.loop && (s.slidesPerView === "auto" || _);
    let M = f.length;
    if (b) {
      let I;
      if (s.slidesPerView === "auto") {
        I = 1;
        let k = 0;
        for (let V = l.length - 1; V >= 0 && (k += l[V] + (V < l.length - 1 ? v : 0), k <= m); V -= 1)
          I = l.length - V;
      } else
        I = Math.floor(s.slidesPerView);
      M = Math.max(c - I, 0);
    }
    const x = [];
    for (let I = 0; I < f.length; I += 1) {
      let k = f[I];
      s.roundLengths && (k = Math.floor(k)), b ? I <= M && x.push(k) : f[I] <= e.virtualSize - m && x.push(k);
    }
    f = x, Math.floor(e.virtualSize - m) - Math.floor(f[f.length - 1]) > 1 && (b || f.push(e.virtualSize - m));
  }
  if (d && s.loop) {
    const _ = l[0] + v, b = e.virtual.slidesBefore ?? 0, M = e.virtual.slidesAfter ?? 0, x = b + M;
    if (s.slidesPerGroup > 1) {
      const I = Math.ceil(x / s.slidesPerGroup), k = _ * s.slidesPerGroup;
      for (let V = 0; V < I; V += 1)
        f.push(f[f.length - 1] + k);
    }
    for (let I = 0; I < x; I += 1)
      s.slidesPerGroup === 1 && f.push(f[f.length - 1] + _), T.push(T[T.length - 1] + _), e.virtualSize += _;
  }
  if (f.length === 0 && (f = [0]), v !== 0) {
    const _ = e.isHorizontal() && a ? "marginLeft" : e.getDirectionLabel("marginRight");
    p.filter((b, M) => !s.cssMode || s.loop ? !0 : M !== p.length - 1).forEach((b) => {
      b.style[_] = `${v}px`;
    });
  }
  if (s.centeredSlides && s.centeredSlidesBounds) {
    let _ = 0;
    l.forEach((M) => {
      _ += M + (v || 0);
    }), _ -= v;
    const b = _ > m ? _ - m : 0;
    f = f.map((M) => M <= 0 ? -h : M > b ? b + E : M);
  }
  if (s.centerInsufficientSlides) {
    let _ = 0;
    if (l.forEach((b) => {
      _ += b + (v || 0);
    }), _ -= v, _ < m) {
      const b = (m - _) / 2;
      f.forEach((M, x) => {
        f[x] = M - b;
      }), T.forEach((M, x) => {
        T[x] = M + b;
      });
    }
  }
  if (Object.assign(e, {
    slides: p,
    snapGrid: f,
    slidesGrid: T,
    slidesSizesGrid: l
  }), s.centeredSlides && s.cssMode && !s.centeredSlidesBounds) {
    pe(n, "--swiper-centered-offset-before", `${-f[0]}px`), pe(n, "--swiper-centered-offset-after", `${e.size / 2 - l[l.length - 1] / 2}px`);
    const _ = -e.snapGrid[0], b = -e.slidesGrid[0];
    e.snapGrid = e.snapGrid.map((M) => M + _), e.slidesGrid = e.slidesGrid.map((M) => M + b);
  }
  if (c !== o && e.emit("slidesLengthChange"), f.length !== S && (e.params.watchOverflow && e.checkOverflow(), e.emit("snapGridLengthChange")), T.length !== g && e.emit("slidesGridLengthChange"), s.watchSlidesProgress && e.updateSlidesOffset(), e.emit("slidesUpdated"), !d && !s.cssMode && (s.effect === "slide" || s.effect === "fade")) {
    const _ = `${s.containerModifierClass}backface-hidden`, b = e.el.classList.contains(_);
    c <= s.maxBackfaceHiddenSlides ? b || e.el.classList.add(_) : b && e.el.classList.remove(_);
  }
}
const qe = (e, t, s) => {
  t && !e.classList.contains(s) ? e.classList.add(s) : !t && e.classList.contains(s) && e.classList.remove(s);
};
function sn() {
  const e = this, { slides: t, params: s, slidesEl: n, activeIndex: i } = e, a = !!(e.virtual && s.virtual?.enabled), u = e.grid && s.grid && s.grid.rows > 1, d = (f) => Q(n, `.${s.slideClass}${f}, swiper-slide${f}`)[0];
  let o, p, c;
  if (a)
    if (s.loop) {
      const f = e.virtual.slides;
      let T = i - (e.virtual.slidesBefore ?? 0);
      T < 0 && (T = f.length + T), T >= f.length && (T -= f.length), o = d(`[data-swiper-slide-index="${T}"]`);
    } else
      o = d(`[data-swiper-slide-index="${i}"]`);
  else u ? (o = t.find((f) => f.column === i), c = t.find((f) => f.column === i + 1), p = t.find((f) => f.column === i - 1)) : o = t[i];
  o && (u || (c = jt(o, `.${s.slideClass}, swiper-slide`)[0], s.loop && !c && (c = t[0]), p = qt(o, `.${s.slideClass}, swiper-slide`)[0], s.loop && !p === 0 && (p = t[t.length - 1]))), t.forEach((f) => {
    qe(f, f === o, s.slideActiveClass), qe(f, f === c, s.slideNextClass), qe(f, f === p, s.slidePrevClass);
  }), e.emitSlidesClasses();
}
function nn() {
  const e = this, t = e.slides, s = e.isElement ? e.isHorizontal() ? e.wrapperEl.offsetLeft : e.wrapperEl.offsetTop : 0;
  for (let n = 0; n < t.length; n += 1)
    t[n].swiperSlideOffset = (e.isHorizontal() ? t[n].offsetLeft : t[n].offsetTop) - s - e.cssOverflowAdjustment();
}
const dt = (e, t, s) => {
  t && !e.classList.contains(s) ? e.classList.add(s) : !t && e.classList.contains(s) && e.classList.remove(s);
};
function an(e = this && this.translate || 0) {
  const t = this, s = t.params, { slides: n, rtlTranslate: i, snapGrid: a } = t;
  if (n.length === 0)
    return;
  typeof n[0].swiperSlideOffset > "u" && t.updateSlidesOffset();
  let u = -e;
  i && (u = e), t.visibleSlidesIndexes = [], t.visibleSlides = [];
  let d = s.spaceBetween;
  typeof d == "string" && d.indexOf("%") >= 0 ? d = parseFloat(d.replace("%", "")) / 100 * t.size : typeof d == "string" && (d = parseFloat(d));
  for (let o = 0; o < n.length; o += 1) {
    const p = n[o];
    let c = p.swiperSlideOffset ?? 0;
    s.cssMode && s.centeredSlides && (c -= n[0].swiperSlideOffset ?? 0);
    const f = p.swiperSlideSize ?? 0, T = (u + (s.centeredSlides ? t.minTranslate() : 0) - c) / (f + d), l = (u - a[0] + (s.centeredSlides ? t.minTranslate() : 0) - c) / (f + d), r = -(u - c), h = r + t.slidesSizesGrid[o], E = r >= 0 && r <= t.size - t.slidesSizesGrid[o], S = r >= 0 && r < t.size - 1 || h > 1 && h <= t.size || r <= 0 && h >= t.size;
    S && (t.visibleSlides.push(p), t.visibleSlidesIndexes.push(o)), dt(p, S, s.slideVisibleClass), dt(p, E, s.slideFullyVisibleClass), p.progress = i ? -T : T, p.originalProgress = i ? -l : l;
  }
}
var rn = {
  updateSize: ps,
  updateSlides: tn,
  updateAutoHeight: Qs,
  updateSlidesOffset: nn,
  updateSlidesProgress: an,
  updateProgress: en,
  updateSlidesClasses: sn,
  updateActiveIndex: Zs,
  updateClickedSlide: Js
};
const on = {
  eventsEmitter: ls,
  update: rn,
  translate: js,
  transition: Vs,
  slide: Gs,
  loop: Ms,
  grabCursor: _s,
  events: ys,
  breakpoints: ts,
  checkOverflow: ns,
  classes: os
}, Je = {};
class te {
  static extendedDefaults;
  static defaults;
  constructor(...t) {
    let s, n;
    if (t.length === 1 && t[0] !== null && typeof t[0] == "object" && Object.prototype.toString.call(t[0]).slice(8, -1) === "Object" ? n = t[0] : [s, n] = t, n || (n = {}), n = se({}, n), s && !n.el && (n.el = s), n.el && typeof n.el == "string" && typeof document < "u" && document.querySelectorAll(n.el).length > 1) {
      const d = [];
      return document.querySelectorAll(n.el).forEach((o) => {
        const p = se({}, n, { el: o });
        d.push(new te(p));
      }), d;
    }
    const i = this;
    i.__swiper__ = !0, i.support = yt(), i.device = bt({ userAgent: n.userAgent ?? void 0 }), i.browser = At(), i.eventsListeners = {}, i.eventsAnyListeners = [], i.modules = [...i.__modules__ || []], n.modules && Array.isArray(n.modules) && n.modules.forEach((d) => {
      const o = d;
      typeof o == "function" && i.modules.indexOf(o) < 0 && i.modules.push(o);
    });
    const a = {};
    i.modules.forEach((d) => {
      d({
        params: n,
        swiper: i,
        extendParams: Is(n, a),
        on: i.on.bind(i),
        once: i.once.bind(i),
        off: i.off.bind(i),
        emit: i.emit.bind(i)
      });
    });
    const u = se({}, xt, a);
    if (i.params = se({}, u, Je, n), i.originalParams = se({}, i.params), i.passedParams = se({}, n), i.params && i.params.on) {
      const d = i.params.on;
      Object.keys(d).forEach((o) => {
        const p = d[o];
        p && i.on(o, p);
      });
    }
    return i.params && i.params.onAny && i.onAny(i.params.onAny), Object.assign(i, {
      enabled: i.params.enabled,
      el: s,
      // Classes
      classNames: [],
      // Slides
      slides: [],
      slidesGrid: [],
      snapGrid: [],
      slidesSizesGrid: [],
      // isDirection
      isHorizontal() {
        return i.params.direction === "horizontal";
      },
      isVertical() {
        return i.params.direction === "vertical";
      },
      // Indexes
      activeIndex: 0,
      realIndex: 0,
      //
      isBeginning: !0,
      isEnd: !1,
      // Props
      translate: 0,
      previousTranslate: 0,
      progress: 0,
      velocity: 0,
      animating: !1,
      cssOverflowAdjustment() {
        return Math.trunc(this.translate / 2 ** 23) * 2 ** 23;
      },
      // Locks
      allowSlideNext: i.params.allowSlideNext,
      allowSlidePrev: i.params.allowSlidePrev,
      // Touch Events
      touchEventsData: {
        isTouched: void 0,
        isMoved: void 0,
        allowTouchCallbacks: void 0,
        touchStartTime: void 0,
        isScrolling: void 0,
        currentTranslate: void 0,
        startTranslate: void 0,
        allowThresholdMove: void 0,
        // Form elements to match
        focusableElements: i.params.focusableElements,
        // Last click time
        lastClickTime: 0,
        clickTimeout: void 0,
        // Velocities
        velocities: [],
        allowMomentumBounce: void 0,
        startMoving: void 0,
        pointerId: null,
        touchId: null
      },
      // Clicks
      allowClick: !0,
      // Touches
      allowTouchMove: i.params.allowTouchMove,
      touches: {
        startX: 0,
        startY: 0,
        currentX: 0,
        currentY: 0,
        diff: 0
      },
      // Images
      imagesToLoad: [],
      imagesLoaded: 0
    }), i.emit("_swiper"), i.params.init && i.init(), i;
  }
  getDirectionLabel(t) {
    return this.isHorizontal() ? t : {
      width: "height",
      "margin-top": "margin-left",
      "margin-bottom ": "margin-right",
      "margin-left": "margin-top",
      "margin-right": "margin-bottom",
      "padding-left": "padding-top",
      "padding-right": "padding-bottom",
      marginRight: "marginBottom"
    }[t];
  }
  /**
   * !INTERNAL
   */
  isHorizontal() {
    return this.params.direction === "horizontal";
  }
  isVertical() {
    return this.params.direction === "vertical";
  }
  cssOverflowAdjustment() {
    return Math.trunc(this.translate / 2 ** 23) * 2 ** 23;
  }
  getSlideIndex(t) {
    const { slidesEl: s, params: n } = this, i = Q(s, `.${n.slideClass}, swiper-slide`), a = Le(i[0]);
    return Le(t) - (a ?? 0);
  }
  getSlideIndexByData(t) {
    return this.getSlideIndex(this.slides.find((s) => Number(s.getAttribute("data-swiper-slide-index")) === t));
  }
  getSlideIndexWhenGrid(t) {
    return this.grid && this.params.grid && this.params.grid.rows > 1 && (this.params.grid.fill === "column" ? t = Math.floor(t / this.params.grid.rows) : this.params.grid.fill === "row" && (t = t % Math.ceil(this.slides.length / this.params.grid.rows))), t;
  }
  recalcSlides() {
    const { slidesEl: t, params: s } = this;
    this.slides = Q(t, `.${s.slideClass}, swiper-slide`);
  }
  /**
   * Enable Swiper (if it was disabled)
   */
  enable() {
    this.enabled || (this.enabled = !0, this.params.grabCursor && this.setGrabCursor(), this.emit("enable"));
  }
  /**
   * Disable Swiper (if it was enabled). When Swiper is disabled, it will hide all navigation elements and won't respond to any events and interactions
   */
  disable() {
    this.enabled && (this.enabled = !1, this.params.grabCursor && this.unsetGrabCursor(), this.emit("disable"));
  }
  /**
   * Set Swiper translate progress (from 0 to 1). Where 0 - its initial position (offset) on first slide, and 1 - its maximum position (offset) on last slide
   *
   * @param progress Swiper translate progress (from 0 to 1).
   * @param speed Transition duration (in ms).
   */
  setProgress(t, s) {
    t = Math.min(Math.max(t, 0), 1);
    const n = this.minTranslate(), a = (this.maxTranslate() - n) * t + n;
    this.translateTo(a, typeof s > "u" ? 0 : s), this.updateActiveIndex(), this.updateSlidesClasses();
  }
  emitContainerClasses() {
    if (!this.params._emitClasses || !this.el)
      return;
    const t = this.el.className.split(" ").filter((s) => s.indexOf("swiper") === 0 || s.indexOf(this.params.containerModifierClass) === 0);
    this.emit("_containerClasses", t.join(" "));
  }
  getSlideClasses(t) {
    return this.destroyed ? "" : t.className.split(" ").filter((s) => s.indexOf("swiper-slide") === 0 || s.indexOf(this.params.slideClass) === 0).join(" ");
  }
  emitSlidesClasses() {
    if (!this.params._emitClasses || !this.el)
      return;
    const t = [];
    this.slides.forEach((s) => {
      const n = this.getSlideClasses(s);
      t.push({ slideEl: s, classNames: n }), this.emit("_slideClass", s, n);
    }), this.emit("_slideClasses", t);
  }
  /**
   * Get dynamically calculated amount of slides per view, useful only when slidesPerView set to `auto`
   */
  slidesPerViewDynamic(t = "current", s = !1) {
    const { params: n, slides: i, slidesGrid: a, slidesSizesGrid: u, size: d, activeIndex: o } = this;
    let p = 1;
    if (typeof n.slidesPerView == "number")
      return n.slidesPerView;
    if (!d)
      return p;
    if (n.centeredSlides) {
      let c = i[o] ? Math.ceil(i[o].swiperSlideSize ?? 0) : 0, f = !1;
      for (let T = o + 1; T < i.length; T += 1)
        i[T] && !f && (c += Math.ceil(i[T].swiperSlideSize ?? 0), p += 1, c > d && (f = !0));
      for (let T = o - 1; T >= 0; T -= 1)
        i[T] && !f && (c += i[T].swiperSlideSize ?? 0, p += 1, c > d && (f = !0));
    } else if (t === "current")
      for (let c = o + 1; c < i.length; c += 1)
        (s ? a[c] + u[c] - a[o] < d : a[c] - a[o] < d) && (p += 1);
    else
      for (let c = o - 1; c >= 0; c -= 1)
        a[o] - a[c] < d && (p += 1);
    return p;
  }
  /**
   * You should call it after you add/remove slides
   * manually, or after you hide/show it, or do any
   * custom DOM modifications with Swiper
   * This method also includes subcall of the following
   * methods which you can use separately:
   */
  update() {
    const t = this;
    if (!t || t.destroyed)
      return;
    const { snapGrid: s, params: n } = t;
    if (n.breakpoints && t.setBreakpoint(), n.lazyPreload && [...t.el.querySelectorAll('[loading="lazy"]')].forEach((u) => {
      u.complete && Qe(t, u);
    }), t.updateSize(), typeof t.size > "u") {
      t.emit("update");
      return;
    }
    t.updateSlides(), t.updateProgress(), t.updateSlidesClasses();
    function i() {
      const u = t.rtlTranslate ? t.translate * -1 : t.translate, d = Math.min(Math.max(u, t.maxTranslate()), t.minTranslate());
      t.setTranslate(d), t.updateActiveIndex(), t.updateSlidesClasses();
    }
    let a;
    if (n.freeMode?.enabled && !n.cssMode)
      i(), n.autoHeight && t.updateAutoHeight();
    else {
      if ((n.slidesPerView === "auto" || n.slidesPerView > 1) && t.isEnd && !n.centeredSlides) {
        const u = t.virtual && n.virtual?.enabled ? t.virtual.slides.length : t.slides.length;
        a = t.slideTo(u - 1, 0, !1, !0);
      } else
        a = t.slideTo(t.activeIndex, 0, !1, !0);
      a || i();
    }
    n.watchOverflow && s !== t.snapGrid && t.checkOverflow(), t.emit("update");
  }
  /**
   * Changes slider direction from horizontal to vertical and back.
   *
   * @param direction New direction. If not specified, then will automatically changed to opposite direction
   * @param needUpdate Will call swiper.update(). Default true
   */
  changeDirection(t, s = !0) {
    const n = this, i = n.params.direction;
    return t || (t = i === "horizontal" ? "vertical" : "horizontal"), t === i || t !== "horizontal" && t !== "vertical" || (n.el.classList.remove(`${n.params.containerModifierClass}${i}`), n.el.classList.add(`${n.params.containerModifierClass}${t}`), n.emitContainerClasses(), n.params.direction = t, n.rtlTranslate = t === "horizontal" && n.rtl, n.slides.forEach((a) => {
      t === "vertical" ? a.style.width = "" : a.style.height = "";
    }), n.emit("changeDirection"), s && n.update()), n;
  }
  /**
   * Changes slider language
   *
   * @param direction New direction. Should be `rtl` or `ltr`
   */
  changeLanguageDirection(t) {
    const s = this;
    s.rtl && t === "rtl" || !s.rtl && t === "ltr" || (s.rtl = t === "rtl", s.rtlTranslate = s.params.direction === "horizontal" && s.rtl, s.rtl ? (s.el.classList.add(`${s.params.containerModifierClass}rtl`), s.el.dir = "rtl") : (s.el.classList.remove(`${s.params.containerModifierClass}rtl`), s.el.dir = "ltr"), s.update());
  }
  mount(t) {
    const s = this;
    if (s.mounted)
      return !0;
    if (typeof document > "u")
      return !1;
    const n = t ?? s.params.el;
    let i = null;
    if (typeof n == "string" ? i = document.querySelector(n) : $e(n) && (i = n), !i)
      return !1;
    i.swiper = s;
    const a = i.parentNode;
    a && a.host && a.host.nodeName === s.params.swiperElementNodeName.toUpperCase() && (s.isElement = !0);
    const u = () => `.${(s.params.wrapperClass || "").trim().split(" ").join(".")}`;
    let o = i && i.shadowRoot ? i.shadowRoot.querySelector(u()) : Q(i, u())[0];
    !o && s.params.createElements && (o = ie("div", s.params.wrapperClass), i.append(o), Q(i, `.${s.params.slideClass}`).forEach((c) => {
      o.append(c);
    }));
    const p = s.isElement ? i.parentNode.host : null;
    return Object.assign(s, {
      el: i,
      wrapperEl: o,
      slidesEl: s.isElement && !p.slideSlots ? p : o,
      hostEl: s.isElement ? p : i,
      mounted: !0,
      // RTL
      rtl: i.dir.toLowerCase() === "rtl" || ue(i, "direction") === "rtl",
      rtlTranslate: s.params.direction === "horizontal" && (i.dir.toLowerCase() === "rtl" || ue(i, "direction") === "rtl"),
      wrongRTL: ue(o, "display") === "-webkit-box"
    }), !0;
  }
  /**
   * Initialize slider
   */
  init(t) {
    const s = this;
    if (s.initialized || s.mount(t) === !1)
      return s;
    if (s.emit("beforeInit"), s.params.breakpoints && s.setBreakpoint(), s.addClasses(), s.updateSize(), s.updateSlides(), s.params.watchOverflow && s.checkOverflow(), s.params.grabCursor && s.enabled && s.setGrabCursor(), s.params.loop && s.virtual && s.params.virtual?.enabled ? s.slideTo((s.params.initialSlide ?? 0) + (s.virtual.slidesBefore ?? 0), 0, s.params.runCallbacksOnInit, !1, !0) : s.slideTo(s.params.initialSlide, 0, s.params.runCallbacksOnInit, !1, !0), s.params.loop && s.loopCreate(void 0, !0), s.attachEvents(), s.params.lazyPreload) {
      const i = [
        ...s.el.querySelectorAll('[loading="lazy"]')
      ];
      s.isElement && i.push(...s.hostEl.querySelectorAll('[loading="lazy"]')), i.forEach((a) => {
        a.complete && Qe(s, a);
      });
    }
    return s.initialized = !0, _t(s), s.emit("init"), s.emit("afterInit"), s;
  }
  /**
   * Destroy slider instance and detach all events listeners
   *
   * @param deleteInstance Set it to false (by default it is true) to not to delete Swiper instance
   * @param cleanStyles Set it to true (by default it is true) and all custom styles will be removed from slides, wrapper and container.
   * Useful if you need to destroy Swiper and to init again with new options or in different direction
   */
  destroy(t = !0, s = !0) {
    const n = this, { params: i, el: a, wrapperEl: u, slides: d } = n;
    return typeof n.params > "u" || n.destroyed || (n.emit("beforeDestroy"), n.initialized = !1, n.detachEvents(), i.loop && n.loopDestroy(), s && (n.removeClasses(), a && typeof a != "string" && a.removeAttribute("style"), u && u.removeAttribute("style"), d && d.length && d.forEach((o) => {
      o.classList.remove(i.slideVisibleClass, i.slideFullyVisibleClass, i.slideActiveClass, i.slideNextClass, i.slidePrevClass), o.removeAttribute("style"), o.removeAttribute("data-swiper-slide-index");
    })), n.emit("destroy"), Object.keys(n.eventsListeners).forEach((o) => {
      n.off(o);
    }), t !== !1 && (n.el && typeof n.el != "string" && (n.el.swiper = null), Vt(n)), n.destroyed = !0), null;
  }
  static extendDefaults(t) {
    se(Je, t);
  }
  static installModule(t) {
    te.prototype.__modules__ || (te.prototype.__modules__ = []);
    const s = te.prototype.__modules__;
    typeof t == "function" && s.indexOf(t) < 0 && s.push(t);
  }
  static use(t) {
    return Array.isArray(t) ? (t.forEach((s) => te.installModule(s)), te) : (te.installModule(t), te);
  }
}
Object.defineProperty(te, "extendedDefaults", {
  get() {
    return Je;
  }
});
Object.defineProperty(te, "defaults", {
  get() {
    return xt;
  }
});
const ct = on, ln = te.prototype;
Object.keys(ct).forEach((e) => {
  const t = ct[e];
  Object.keys(t).forEach((s) => {
    ln[s] = t[s];
  });
});
te.use([Rs, Ps]);
const dn = ({ swiper: e, extendParams: t, on: s, emit: n }) => {
  t({
    virtual: {
      enabled: !1,
      slides: [],
      cache: !0,
      slidesPerViewAutoSlideSize: 320,
      renderSlide: null,
      renderExternal: null,
      renderExternalUpdate: !0,
      addSlidesBefore: 0,
      addSlidesAfter: 0
    }
  });
  let i;
  e.virtual = {
    cache: {},
    from: 0,
    // -1 marks "nothing rendered yet": no real update can produce to < from,
    // so the first update() never mistakes slide 0 for an already-rendered
    // slide and always appends the full [from, to] window (#8202).
    to: -1,
    slides: [],
    offset: 0,
    slidesGrid: []
  };
  function a() {
    return e.params.virtual;
  }
  let u;
  const d = () => u ??= document.createElement("div");
  function o(r, h) {
    const E = a();
    if (E.cache && e.virtual.cache[h])
      return e.virtual.cache[h];
    let S;
    if (E.renderSlide) {
      const g = E.renderSlide.call(e, r, h);
      if (typeof g == "string") {
        const m = d();
        oe(m, g), S = m.children[0];
      } else
        S = g;
    } else e.isElement ? S = ie("swiper-slide") : S = ie("div", e.params.slideClass);
    return S.setAttribute("data-swiper-slide-index", String(h)), E.renderSlide || oe(S, r), E.cache && (e.virtual.cache[h] = S), S;
  }
  function p(r, h, E) {
    const { slidesPerGroup: S, centeredSlides: g, slidesPerView: m, loop: v, initialSlide: y } = e.params;
    if (h && !v && (y ?? 0) > 0)
      return;
    const { addSlidesBefore: L, addSlidesAfter: A, slidesPerViewAutoSlideSize: O } = a(), { from: C, to: $, slides: _, slidesGrid: b, offset: M } = e.virtual;
    e.params.cssMode || e.updateActiveIndex();
    const x = typeof E > "u" ? e.activeIndex || 0 : E;
    let I;
    e.rtlTranslate ? I = "right" : I = e.isHorizontal() ? "left" : "top";
    let k;
    if (m === "auto")
      if (O) {
        let W = e.size;
        W || (W = e.isHorizontal() ? e.el.getBoundingClientRect().width : e.el.getBoundingClientRect().height), k = Math.max(1, Math.ceil(W / O));
      } else
        k = 1;
    else
      k = m ?? 1;
    const V = S ?? 1;
    let j, P;
    g ? (j = Math.floor(k / 2) + V + A, P = Math.floor(k / 2) + V + L) : (j = k + (V - 1) + A, P = (v ? k : V) + L);
    let z = x - P, G = x + j;
    v || (z = Math.max(z, 0), G = Math.min(G, _.length - 1));
    let H = (e.slidesGrid[z] || 0) - (e.slidesGrid[0] || 0);
    v && x >= P ? (z -= P, g || (H += e.slidesGrid[0])) : v && x < P && (z = -P, g && (H += e.slidesGrid[0])), Object.assign(e.virtual, {
      from: z,
      to: G,
      offset: H,
      slidesGrid: e.slidesGrid,
      slidesBefore: P,
      slidesAfter: j
    });
    function q() {
      e.updateSlides(), e.updateProgress(), e.updateSlidesClasses(), n("virtualUpdate");
    }
    if (C === z && $ === G && !r) {
      e.slidesGrid !== b && H !== M && e.slides.forEach((W) => {
        W.style.setProperty(I, `${H - Math.abs(e.cssOverflowAdjustment())}px`);
      }), e.updateProgress(), n("virtualUpdate");
      return;
    }
    const w = a();
    if (w.renderExternal) {
      const W = [];
      for (let U = z; U <= G; U += 1)
        W.push(_[U]);
      w.renderExternal.call(e, {
        offset: H,
        from: z,
        to: G,
        slides: W
      }), w.renderExternalUpdate ? q() : n("virtualUpdate");
      return;
    }
    const R = [], N = [], B = (W) => {
      let U = W;
      return W < 0 ? U = _.length + W : U >= _.length && (U = U - _.length), U;
    };
    if (r)
      e.slides.filter((W) => W.matches(`.${e.params.slideClass}, swiper-slide`)).forEach((W) => {
        W.remove();
      });
    else
      for (let W = C; W <= $; W += 1)
        if (W < z || W > G) {
          const U = B(W);
          e.slides.filter((J) => J.matches(`.${e.params.slideClass}[data-swiper-slide-index="${U}"], swiper-slide[data-swiper-slide-index="${U}"]`)).forEach((J) => {
            J.remove();
          });
        }
    const K = v ? -_.length : 0, re = v ? _.length * 2 : _.length;
    for (let W = K; W < re; W += 1)
      if (W >= z && W <= G) {
        const U = B(W);
        typeof $ > "u" || r ? N.push(U) : (W > $ && N.push(U), W < C && R.push(U));
      }
    if (N.forEach((W) => {
      e.slidesEl.append(o(_[W], W));
    }), v)
      for (let W = R.length - 1; W >= 0; W -= 1) {
        const U = R[W];
        e.slidesEl.prepend(o(_[U], U));
      }
    else
      R.sort((W, U) => U - W), R.forEach((W) => {
        e.slidesEl.prepend(o(_[W], W));
      });
    Q(e.slidesEl, ".swiper-slide, swiper-slide").forEach((W) => {
      W.style.setProperty(I, `${H - Math.abs(e.cssOverflowAdjustment())}px`);
    }), q();
  }
  function c(r) {
    if (r !== null && typeof r == "object" && "length" in r) {
      const h = r;
      for (let E = 0; E < h.length; E += 1)
        h[E] && e.virtual.slides.push(h[E]);
    } else
      e.virtual.slides.push(r);
    p(!0);
  }
  function f(r) {
    const h = e.activeIndex;
    let E = h + 1, S = 1;
    if (Array.isArray(r)) {
      for (let g = 0; g < r.length; g += 1)
        r[g] && e.virtual.slides.unshift(r[g]);
      E = h + r.length, S = r.length;
    } else
      e.virtual.slides.unshift(r);
    if (a().cache) {
      const g = e.virtual.cache, m = {};
      Object.keys(g).forEach((v) => {
        const y = g[Number(v)], L = y.getAttribute("data-swiper-slide-index");
        L && y.setAttribute("data-swiper-slide-index", String(parseInt(L, 10) + S)), m[parseInt(v, 10) + S] = y;
      }), e.virtual.cache = m;
    }
    p(!0), e.slideTo(E, 0);
  }
  function T(r) {
    if (typeof r > "u" || r === null)
      return;
    let h = e.activeIndex;
    const E = (S) => {
      Object.keys(e.virtual.cache).forEach((g) => {
        const m = Number(g);
        if (m > S) {
          const v = e.virtual.cache[m];
          e.virtual.cache[m - 1] = v, v.setAttribute("data-swiper-slide-index", String(m - 1)), delete e.virtual.cache[m];
        }
      });
    };
    if (Array.isArray(r))
      for (let S = r.length - 1; S >= 0; S -= 1)
        a().cache && (delete e.virtual.cache[r[S]], E(r[S])), e.virtual.slides.splice(r[S], 1), r[S] < h && (h -= 1), h = Math.max(h, 0);
    else
      a().cache && (delete e.virtual.cache[r], E(r)), e.virtual.slides.splice(r, 1), r < h && (h -= 1), h = Math.max(h, 0);
    p(!0), e.slideTo(h, 0);
  }
  function l() {
    e.virtual.slides = [], a().cache && (e.virtual.cache = {}), p(!0), e.slideTo(0, 0);
  }
  s("beforeInit", () => {
    if (!a().enabled)
      return;
    let r = !1;
    const h = e.passedParams.virtual;
    if (!h || typeof h != "object" || h.slides === void 0) {
      const S = [...e.slidesEl.children].filter((g) => g.matches(`.${e.params.slideClass}, swiper-slide`));
      S && S.length && (e.virtual.slides = [...S], r = !0, S.forEach((g, m) => {
        g.setAttribute("data-swiper-slide-index", String(m)), e.virtual.cache[m] = g, g.remove();
      }));
    }
    r || (e.virtual.slides = a().slides), e.classNames.push(`${e.params.containerModifierClass}virtual`), e.params.watchSlidesProgress = !0, e.originalParams.watchSlidesProgress = !0, p(!1, !0);
  }), s("setTranslate", () => {
    a().enabled && (e.params.cssMode && !e._immediateVirtual ? (clearTimeout(i), i = setTimeout(() => {
      p();
    }, 100)) : p());
  }), s("init update resize", () => {
    a().enabled && e.params.cssMode && pe(e.wrapperEl, "--swiper-virtual-size", `${e.virtualSize}px`);
  }), Object.assign(e.virtual, {
    appendSlide: c,
    prependSlide: f,
    removeSlide: T,
    removeAllSlides: l,
    update: p
  });
}, cn = ({ swiper: e, extendParams: t, on: s, emit: n }) => {
  t({
    keyboard: {
      enabled: !1,
      onlyInViewport: !0,
      pageUpDown: !0,
      speed: void 0
    }
  });
  function i() {
    return e.params.keyboard;
  }
  function a(o) {
    if (!e.enabled)
      return;
    const { rtlTranslate: p } = e, c = "originalEvent" in o && o.originalEvent ? o.originalEvent : o, f = c.keyCode || c.charCode, T = i(), l = !!T.pageUpDown, r = l && f === 33, h = l && f === 34, E = f === 37, S = f === 39, g = f === 38, m = f === 40;
    if (!e.allowSlideNext && (e.isHorizontal() && S || e.isVertical() && m || h) || !e.allowSlidePrev && (e.isHorizontal() && E || e.isVertical() && g || r))
      return !1;
    if (c.shiftKey || c.altKey || c.ctrlKey || c.metaKey)
      return;
    const v = document.activeElement;
    if (v && (v.isContentEditable || v.nodeName && (v.nodeName.toLowerCase() === "input" || v.nodeName.toLowerCase() === "textarea")))
      return;
    if (T.onlyInViewport && (r || h || E || S || g || m)) {
      let L = !1;
      if (me(e.el, `.${e.params.slideClass}, swiper-slide`).length > 0 && me(e.el, `.${e.params.slideActiveClass}`).length === 0)
        return;
      const A = e.el, O = A.clientWidth, C = A.clientHeight, $ = window.innerWidth, _ = window.innerHeight, b = ze(A);
      p && (b.left -= A.scrollLeft);
      const M = [
        [b.left, b.top],
        [b.left + O, b.top],
        [b.left, b.top + C],
        [b.left + O, b.top + C]
      ];
      for (let x = 0; x < M.length; x += 1) {
        const I = M[x];
        if (I[0] >= 0 && I[0] <= $ && I[1] >= 0 && I[1] <= _) {
          if (I[0] === 0 && I[1] === 0)
            continue;
          L = !0;
        }
      }
      if (!L)
        return;
    }
    const y = T.speed;
    e.isHorizontal() ? ((r || h || E || S) && c.cancelable && c.preventDefault(), ((h || S) && !p || (r || E) && p) && e.slideNext(y), ((r || E) && !p || (h || S) && p) && e.slidePrev(y)) : ((r || h || g || m) && c.cancelable && c.preventDefault(), (h || m) && e.slideNext(y), (r || g) && e.slidePrev(y)), n("keyPress", f);
  }
  function u() {
    e.keyboard.enabled || (document.addEventListener("keydown", a), e.keyboard.enabled = !0);
  }
  function d() {
    e.keyboard.enabled && (document.removeEventListener("keydown", a), e.keyboard.enabled = !1);
  }
  e.keyboard = {
    enabled: !1,
    enable: u,
    disable: d
  }, s("init", () => {
    i().enabled && u();
  }), s("destroy", () => {
    e.keyboard.enabled && d();
  });
}, fn = ({ swiper: e, extendParams: t, on: s, emit: n }) => {
  t({
    mousewheel: {
      enabled: !1,
      releaseOnEdges: !1,
      invert: !1,
      forceToAxis: !1,
      sensitivity: 1,
      eventsTarget: "container",
      thresholdDelta: null,
      thresholdTime: null,
      noMousewheelClass: "swiper-no-mousewheel"
    }
  });
  let i, a = ne(), u, d = !1;
  const o = [];
  function p() {
    return e.params.mousewheel;
  }
  function c(m) {
    const A = m;
    let O = 0, C = 0, $ = 0, _ = 0;
    return A.detail !== void 0 && (C = A.detail), A.wheelDelta !== void 0 && (C = -A.wheelDelta / 120), A.wheelDeltaY !== void 0 && (C = -A.wheelDeltaY / 120), A.wheelDeltaX !== void 0 && (O = -A.wheelDeltaX / 120), A.axis !== void 0 && A.HORIZONTAL_AXIS !== void 0 && A.axis === A.HORIZONTAL_AXIS && (O = C, C = 0), $ = O * 10, _ = C * 10, A.deltaY !== void 0 && (_ = A.deltaY), A.deltaX !== void 0 && ($ = A.deltaX), A.shiftKey && !$ && ($ = _, _ = 0), ($ || _) && A.deltaMode && (A.deltaMode === 1 ? ($ *= 40, _ *= 40) : ($ *= 800, _ *= 800)), $ && !O && (O = $ < 1 ? -1 : 1), _ && !C && (C = _ < 1 ? -1 : 1), {
      spinX: O,
      spinY: C,
      pixelX: $,
      pixelY: _
    };
  }
  function f() {
    e.enabled && (d = !0);
  }
  function T() {
    e.enabled && (d = !1);
  }
  function l(m) {
    const v = p();
    return v.thresholdDelta && m.delta < v.thresholdDelta || v.thresholdTime && ne() - a < v.thresholdTime ? !1 : m.delta >= 6 && ne() - a < 60 ? !0 : (m.direction < 0 ? (!e.isEnd || e.params.loop) && !e.animating && (e.slideNext(), n("scroll", m.raw)) : (!e.isBeginning || e.params.loop) && !e.animating && (e.slidePrev(), n("scroll", m.raw)), a = new window.Date().getTime(), !1);
  }
  function r(m) {
    const v = p();
    if (m.direction < 0) {
      if (e.isEnd && !e.params.loop && v.releaseOnEdges)
        return !0;
    } else if (e.isBeginning && !e.params.loop && v.releaseOnEdges)
      return !0;
    return !1;
  }
  function h(m) {
    let v = "originalEvent" in m && m.originalEvent ? m.originalEvent : m, y = !0;
    if (!e.enabled)
      return !1;
    const L = p();
    if (m.target.closest(`.${L.noMousewheelClass}`))
      return !1;
    e.params.cssMode && v.preventDefault();
    let A = e.el;
    L.eventsTarget !== "container" && (A = document.querySelector(L.eventsTarget));
    const O = A && A.contains(v.target);
    if (!d && !O && !L.releaseOnEdges)
      return !0;
    let C = 0;
    const $ = e.rtlTranslate ? -1 : 1, _ = c(v);
    if (L.forceToAxis)
      if (e.isHorizontal())
        if (Math.abs(_.pixelX) > Math.abs(_.pixelY))
          C = -_.pixelX * $;
        else
          return !0;
      else if (Math.abs(_.pixelY) > Math.abs(_.pixelX))
        C = -_.pixelY;
      else
        return !0;
    else
      C = Math.abs(_.pixelX) > Math.abs(_.pixelY) ? -_.pixelX * $ : -_.pixelY;
    if (C === 0)
      return !0;
    L.invert && (C = -C);
    let b = e.getTranslate() + C * (L.sensitivity ?? 1);
    b >= e.minTranslate() && (b = e.minTranslate()), b <= e.maxTranslate() && (b = e.maxTranslate()), y = e.params.loop ? !0 : !(b === e.minTranslate() || b === e.maxTranslate()), y && e.params.nested && v.stopPropagation();
    const M = e.params.freeMode;
    if (!e.params.freeMode || !M?.enabled) {
      const x = {
        time: ne(),
        delta: Math.abs(C),
        direction: Math.sign(C),
        raw: m
      };
      o.length >= 2 && o.shift();
      const I = o.length ? o[o.length - 1] : void 0;
      if (o.push(x), I ? (x.direction !== I.direction || x.delta > I.delta || x.time > I.time + 150) && l(x) : l(x), r(x))
        return !0;
    } else {
      const x = {
        time: ne(),
        delta: Math.abs(C),
        direction: Math.sign(C)
      }, I = u && x.time < u.time + 500 && x.delta <= u.delta && x.direction === u.direction;
      if (!I) {
        u = void 0;
        let k = e.getTranslate() + C * (L.sensitivity ?? 1);
        const V = e.isBeginning, j = e.isEnd;
        if (k >= e.minTranslate() && (k = e.minTranslate()), k <= e.maxTranslate() && (k = e.maxTranslate()), e.setTransition(0), e.setTranslate(k), e.updateProgress(), e.updateActiveIndex(), e.updateSlidesClasses(), (!V && e.isBeginning || !j && e.isEnd) && e.updateSlidesClasses(), e.params.loop && e.loopFix({
          direction: x.direction < 0 ? "next" : "prev",
          byMousewheel: !0
        }), M?.sticky) {
          clearTimeout(i), i = void 0, o.length >= 15 && o.shift();
          const z = o.length ? o[o.length - 1] : void 0, G = o[0];
          if (o.push(x), z && (x.delta > z.delta || x.direction !== z.direction))
            o.splice(0);
          else if (o.length >= 15 && G && x.time - G.time < 500 && G.delta - x.delta >= 1 && x.delta <= 6) {
            const H = C > 0 ? 0.8 : 0.2;
            u = x, o.splice(0), i = Se(() => {
              e.destroyed || !e.params || e.slideToClosest(e.params.speed, !0, void 0, H);
            }, 0);
          }
          i || (i = Se(() => {
            if (e.destroyed || !e.params)
              return;
            const H = 0.5;
            u = x, o.splice(0), e.slideToClosest(e.params.speed, !0, void 0, H);
          }, 500));
        }
        I || n("scroll", v);
        const P = e.params.autoplay;
        if (e.params.autoplay && P?.disableOnInteraction && e.autoplay.stop(), L.releaseOnEdges && (k === e.minTranslate() || k === e.maxTranslate()))
          return !0;
      }
    }
    return v.cancelable && v.preventDefault(), !1;
  }
  function E(m) {
    const v = p();
    let y = e.el;
    v.eventsTarget !== "container" && (y = document.querySelector(v.eventsTarget)), y[m]("mouseenter", f), y[m]("mouseleave", T), y[m]("wheel", h);
  }
  function S() {
    return e.params.cssMode ? (e.wrapperEl.removeEventListener("wheel", h), !0) : e.mousewheel.enabled ? !1 : (E("addEventListener"), e.mousewheel.enabled = !0, !0);
  }
  function g() {
    return e.params.cssMode ? (e.wrapperEl.addEventListener("wheel", h), !0) : e.mousewheel.enabled ? (E("removeEventListener"), e.mousewheel.enabled = !1, !0) : !1;
  }
  s("init", () => {
    const m = p();
    !m.enabled && e.params.cssMode && g(), m.enabled && S();
  }), e.mousewheel = {
    enabled: !1,
    enable: S,
    disable: g
  }, s("destroy", () => {
    e.params.cssMode && S(), e.mousewheel.enabled && g();
  });
};
function it(e, t, s, n) {
  const i = s ?? {}, a = t ?? {};
  return e.params.createElements && Object.keys(n).forEach((u) => {
    if (!i[u] && i.auto === !0) {
      let d = Q(e.el, `.${n[u]}`)[0];
      d || (d = ie("div", n[u]), d.className = n[u], e.el.append(d)), i[u] = d, a[u] = d;
    }
  }), i;
}
const ft = '<svg class="swiper-navigation-icon" width="11" height="20" viewBox="0 0.28 11 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.38296 20.0762C0.111788 19.805 0.111788 19.3654 0.38296 19.0942L9.19758 10.2796L0.38296 1.46497C0.111788 1.19379 0.111788 0.754138 0.38296 0.482966C0.654131 0.211794 1.09379 0.211794 1.36496 0.482966L10.4341 9.55214C10.8359 9.9539 10.8359 10.6053 10.4341 11.007L1.36496 20.0762C1.09379 20.3474 0.654131 20.3474 0.38296 20.0762Z" fill="currentColor"/></svg>', un = ({ swiper: e, extendParams: t, on: s, emit: n }) => {
  t({
    navigation: {
      nextEl: null,
      prevEl: null,
      addIcons: !0,
      hideOnClick: !1,
      disabledClass: "swiper-button-disabled",
      hiddenClass: "swiper-button-hidden",
      lockClass: "swiper-button-lock",
      navigationDisabledClass: "swiper-navigation-disabled"
    }
  }), e.navigation = {
    nextEl: null,
    prevEl: null,
    arrowSvg: ft
  };
  function i() {
    return e.params.navigation;
  }
  function a(r) {
    let h;
    return r && typeof r == "string" && e.isElement && (h = e.el.querySelector(r) || e.hostEl.querySelector(r), h) ? h : (r && (typeof r == "string" && (h = [...document.querySelectorAll(r)]), e.params.uniqueNavElements && typeof r == "string" && h && h.length > 1 && e.el.querySelectorAll(r).length === 1 ? h = e.el.querySelector(r) : h && h.length === 1 && (h = h[0])), r && !h ? r : h);
  }
  function u(r, h) {
    const E = i();
    X(r).forEach((g) => {
      g && (g.classList[h ? "add" : "remove"](...E.disabledClass.split(" ")), g.tagName === "BUTTON" && (g.disabled = h), e.params.watchOverflow && e.enabled && g.classList[e.isLocked ? "add" : "remove"](E.lockClass));
    });
  }
  function d() {
    const { nextEl: r, prevEl: h } = e.navigation;
    if (e.params.loop) {
      u(h, !1), u(r, !1);
      return;
    }
    u(h, e.isBeginning && !e.params.rewind), u(r, e.isEnd && !e.params.rewind);
  }
  function o(r) {
    r.preventDefault(), !(e.isBeginning && !e.params.loop && !e.params.rewind) && (e.slidePrev(), n("navigationPrev"));
  }
  function p(r) {
    r.preventDefault(), !(e.isEnd && !e.params.loop && !e.params.rewind) && (e.slideNext(), n("navigationNext"));
  }
  function c() {
    e.params.navigation = it(e, e.originalParams.navigation, e.params.navigation, {
      nextEl: "swiper-button-next",
      prevEl: "swiper-button-prev"
    });
    const r = i();
    if (!(r.nextEl || r.prevEl))
      return;
    const h = a(r.nextEl), E = a(r.prevEl);
    Object.assign(e.navigation, {
      nextEl: h,
      prevEl: E
    });
    const S = X(h), g = X(E), m = (v, y) => {
      if (v) {
        if (r.addIcons && v.matches(".swiper-button-next,.swiper-button-prev") && !v.querySelector("svg")) {
          const L = document.createElement("div");
          oe(L, ft);
          const A = L.querySelector("svg");
          A && v.appendChild(A), L.remove();
        }
        v.addEventListener("click", y === "next" ? p : o);
      }
      !e.enabled && v && v.classList.add(...r.lockClass.split(" "));
    };
    S.forEach((v) => m(v, "next")), g.forEach((v) => m(v, "prev"));
  }
  function f() {
    const r = i(), { nextEl: h, prevEl: E } = e.navigation, S = X(h), g = X(E), m = (v, y) => {
      v.removeEventListener("click", y === "next" ? p : o), v.classList.remove(...r.disabledClass.split(" "));
    };
    S.forEach((v) => m(v, "next")), g.forEach((v) => m(v, "prev"));
  }
  s("init", () => {
    i().enabled === !1 ? l() : (c(), d());
  }), s("toEdge fromEdge lock unlock", () => {
    d();
  }), s("destroy", () => {
    f();
  }), s("enable disable", () => {
    const r = i(), { nextEl: h, prevEl: E } = e.navigation, S = X(h), g = X(E);
    if (e.enabled) {
      d();
      return;
    }
    [...S, ...g].filter((m) => !!m).forEach((m) => m.classList.add(r.lockClass));
  }), s("click", (r, h) => {
    const E = i(), { nextEl: S, prevEl: g } = e.navigation, m = X(S), v = X(g), y = h.target;
    let L = v.includes(y) || m.includes(y);
    if (e.isElement && !L) {
      const A = h.composedPath ? h.composedPath() : [];
      A.length && (L = A.find((O) => m.includes(O) || v.includes(O)));
    }
    if (E.hideOnClick && !L) {
      if (e.pagination && e.params.pagination && e.params.pagination.clickable && (e.pagination.el === y || e.pagination.el.contains(y)))
        return;
      let A;
      m.length ? A = m[0].classList.contains(E.hiddenClass) : v.length && (A = v[0].classList.contains(E.hiddenClass)), n(A === !0 ? "navigationShow" : "navigationHide"), [...m, ...v].filter((O) => !!O).forEach((O) => O.classList.toggle(E.hiddenClass));
    }
  });
  const T = () => {
    const r = i();
    e.el.classList.remove(...r.navigationDisabledClass.split(" ")), c(), d();
  }, l = () => {
    const r = i();
    e.el.classList.add(...r.navigationDisabledClass.split(" ")), f();
  };
  Object.assign(e.navigation, {
    enable: T,
    disable: l,
    update: d,
    init: c,
    destroy: f
  });
};
function de(e = "") {
  return `.${e.trim().replace(/([.:!+/()[\]#>~*^$|=,'"@{}\\])/g, "\\$1").replace(/ /g, ".")}`;
}
const pn = (e) => !!e.virtual && !!e.params.virtual?.enabled, mn = (e) => !!e.params.freeMode?.enabled, ut = (e) => {
  if (pn(e))
    return e.virtual.slides.length;
  const t = e.params.grid?.rows;
  return e.grid && t && t > 1 ? e.slides.length / Math.ceil(t) : e.slides.length;
}, hn = ({ swiper: e, extendParams: t, on: s, emit: n }) => {
  const i = "swiper-pagination";
  t({
    pagination: {
      el: null,
      bulletElement: "span",
      clickable: !1,
      hideOnClick: !1,
      renderBullet: null,
      renderProgressbar: null,
      renderFraction: null,
      renderCustom: null,
      progressbarOpposite: !1,
      type: "bullets",
      // 'bullets' or 'progressbar' or 'fraction' or 'custom'
      dynamicBullets: !1,
      dynamicMainBullets: 1,
      formatFractionCurrent: (g) => g,
      formatFractionTotal: (g) => g,
      bulletClass: `${i}-bullet`,
      bulletActiveClass: `${i}-bullet-active`,
      modifierClass: `${i}-`,
      currentClass: `${i}-current`,
      totalClass: `${i}-total`,
      hiddenClass: `${i}-hidden`,
      progressbarFillClass: `${i}-progressbar-fill`,
      progressbarOppositeClass: `${i}-progressbar-opposite`,
      clickableClass: `${i}-clickable`,
      lockClass: `${i}-lock`,
      horizontalClass: `${i}-horizontal`,
      verticalClass: `${i}-vertical`,
      paginationDisabledClass: `${i}-disabled`
    }
  }), e.pagination = {
    el: null,
    bullets: []
  };
  let a, u = 0;
  function d() {
    return e.params.pagination;
  }
  function o() {
    return !d().el || !e.pagination.el || Array.isArray(e.pagination.el) && e.pagination.el.length === 0;
  }
  function p(g, m) {
    const { bulletActiveClass: v } = d();
    if (!g)
      return;
    let y = g[`${m === "prev" ? "previous" : "next"}ElementSibling`];
    y && (y.classList.add(`${v}-${m}`), y = y[`${m === "prev" ? "previous" : "next"}ElementSibling`], y && y.classList.add(`${v}-${m}-${m}`));
  }
  function c(g, m, v) {
    if (g = g % v, m = m % v, m === g + 1)
      return "next";
    if (m === g - 1)
      return "previous";
  }
  function f(g) {
    const v = g.target.closest(de(d().bulletClass));
    if (!v)
      return;
    g.preventDefault();
    const y = (Le(v) ?? 0) * (e.params.slidesPerGroup ?? 1);
    if (e.params.loop) {
      if (e.realIndex === y)
        return;
      const L = c(e.realIndex, y, e.slides.length);
      L === "next" ? e.slideNext() : L === "previous" ? e.slidePrev() : e.slideToLoop(y);
    } else
      e.slideTo(y);
  }
  function T() {
    const g = e.rtl, m = d();
    if (o())
      return;
    const v = X(e.pagination.el);
    let y, L;
    const A = ut(e), O = e.params.loop ? Math.ceil(A / (e.params.slidesPerGroup ?? 1)) : e.snapGrid.length;
    if (e.params.loop ? (L = e.previousRealIndex || 0, y = (e.params.slidesPerGroup ?? 1) > 1 ? Math.floor(e.realIndex / (e.params.slidesPerGroup ?? 1)) : e.realIndex) : typeof e.snapIndex < "u" ? (y = e.snapIndex, L = e.previousSnapIndex) : (L = e.previousIndex || 0, y = e.activeIndex || 0), m.type === "bullets" && e.pagination.bullets && e.pagination.bullets.length > 0) {
      const C = e.pagination.bullets;
      let $ = 0, _ = 0, b = 0;
      if (m.dynamicBullets) {
        a = Ze(C[0], e.isHorizontal() ? "width" : "height");
        const M = e.isHorizontal() ? "width" : "height";
        v.forEach((x) => {
          x.style[M] = `${(a ?? 0) * (m.dynamicMainBullets + 4)}px`;
        }), m.dynamicMainBullets > 1 && L !== void 0 && (u += y - (L || 0), u > m.dynamicMainBullets - 1 ? u = m.dynamicMainBullets - 1 : u < 0 && (u = 0)), $ = Math.max(y - u, 0), _ = $ + (Math.min(C.length, m.dynamicMainBullets) - 1), b = (_ + $) / 2;
      }
      if (C.forEach((M) => {
        const x = [
          "",
          "-next",
          "-next-next",
          "-prev",
          "-prev-prev",
          "-main"
        ].map((I) => `${m.bulletActiveClass}${I}`).flatMap((I) => typeof I == "string" && I.includes(" ") ? I.split(" ") : [I]);
        M.classList.remove(...x);
      }), v.length > 1)
        C.forEach((M) => {
          const x = Le(M);
          x === y ? M.classList.add(...m.bulletActiveClass.split(" ")) : e.isElement && M.setAttribute("part", "bullet"), m.dynamicBullets && x !== void 0 && (x >= $ && x <= _ && M.classList.add(...`${m.bulletActiveClass}-main`.split(" ")), x === $ && p(M, "prev"), x === _ && p(M, "next"));
        });
      else {
        const M = C[y];
        if (M && M.classList.add(...m.bulletActiveClass.split(" ")), e.isElement && C.forEach((x, I) => {
          x.setAttribute("part", I === y ? "bullet-active" : "bullet");
        }), m.dynamicBullets) {
          const x = C[$], I = C[_];
          for (let k = $; k <= _; k += 1)
            C[k] && C[k].classList.add(...`${m.bulletActiveClass}-main`.split(" "));
          p(x, "prev"), p(I, "next");
        }
      }
      if (m.dynamicBullets) {
        const M = Math.min(C.length, m.dynamicMainBullets + 4), x = ((a ?? 0) * M - (a ?? 0)) / 2 - b * (a ?? 0), I = g ? "right" : "left", k = e.isHorizontal() ? I : "top";
        C.forEach((V) => {
          V.style[k] = `${x}px`;
        });
      }
    }
    v.forEach((C, $) => {
      if (m.type === "fraction" && (C.querySelectorAll(de(m.currentClass)).forEach((_) => {
        _.textContent = String(m.formatFractionCurrent(y + 1));
      }), C.querySelectorAll(de(m.totalClass)).forEach((_) => {
        _.textContent = String(m.formatFractionTotal(O));
      })), m.type === "progressbar") {
        let _;
        m.progressbarOpposite ? _ = e.isHorizontal() ? "vertical" : "horizontal" : _ = e.isHorizontal() ? "horizontal" : "vertical";
        const b = (y + 1) / O;
        let M = 1, x = 1;
        _ === "horizontal" ? M = b : x = b, C.querySelectorAll(de(m.progressbarFillClass)).forEach((I) => {
          I.style.transform = `translate3d(0,0,0) scaleX(${M}) scaleY(${x})`, I.style.transitionDuration = `${e.params.speed}ms`;
        });
      }
      m.type === "custom" && m.renderCustom ? (oe(C, m.renderCustom(e, y + 1, O)), $ === 0 && n("paginationRender", C)) : ($ === 0 && n("paginationRender", C), n("paginationUpdate", C)), e.params.watchOverflow && e.enabled && C.classList[e.isLocked ? "add" : "remove"](m.lockClass);
    });
  }
  function l() {
    const g = d();
    if (o())
      return;
    const m = ut(e), v = X(e.pagination.el);
    let y = "";
    if (g.type === "bullets") {
      let L = e.params.loop ? Math.ceil(m / (e.params.slidesPerGroup ?? 1)) : e.snapGrid.length;
      e.params.freeMode && mn(e) && L > m && (L = m);
      for (let A = 0; A < L; A += 1)
        g.renderBullet ? y += g.renderBullet.call(e, A, g.bulletClass) : y += `<${g.bulletElement} ${e.isElement ? 'part="bullet"' : ""} class="${g.bulletClass}"></${g.bulletElement}>`;
    }
    g.type === "fraction" && (g.renderFraction ? y = g.renderFraction.call(e, g.currentClass, g.totalClass) : y = `<span class="${g.currentClass}"></span> / <span class="${g.totalClass}"></span>`), g.type === "progressbar" && (g.renderProgressbar ? y = g.renderProgressbar.call(e, g.progressbarFillClass) : y = `<span class="${g.progressbarFillClass}"></span>`), e.pagination.bullets = [], v.forEach((L) => {
      g.type !== "custom" && oe(L, y || ""), g.type === "bullets" && e.pagination.bullets.push(...Array.from(L.querySelectorAll(de(g.bulletClass))));
    }), g.type !== "custom" && n("paginationRender", v[0]);
  }
  function r() {
    e.params.pagination = it(e, e.originalParams.pagination, e.params.pagination, { el: "swiper-pagination" });
    const g = d();
    if (!g.el)
      return;
    let m;
    if (typeof g.el == "string" && e.isElement && (m = e.el.querySelector(g.el)), !m && typeof g.el == "string" && (m = [...document.querySelectorAll(g.el)]), m || (m = g.el), !m || Array.isArray(m) && m.length === 0)
      return;
    if (e.params.uniqueNavElements && typeof g.el == "string" && Array.isArray(m) && m.length > 1 && (m = [...e.el.querySelectorAll(g.el)], m.length > 1)) {
      const y = m.find((L) => me(L, ".swiper")[0] === e.el);
      y && (m = y);
    }
    Array.isArray(m) && m.length === 1 && (m = m[0]), Object.assign(e.pagination, {
      el: m
    }), X(m).forEach((y) => {
      g.type === "bullets" && g.clickable && y.classList.add(...(g.clickableClass || "").split(" ")), y.classList.add(g.modifierClass + g.type), y.classList.add(e.isHorizontal() ? g.horizontalClass : g.verticalClass), g.type === "bullets" && g.dynamicBullets && (y.classList.add(`${g.modifierClass}${g.type}-dynamic`), u = 0, g.dynamicMainBullets < 1 && (g.dynamicMainBullets = 1)), g.type === "progressbar" && g.progressbarOpposite && y.classList.add(g.progressbarOppositeClass), g.clickable && y.addEventListener("click", f), e.enabled || y.classList.add(g.lockClass);
    });
  }
  function h() {
    const g = d();
    if (o())
      return;
    const m = e.pagination.el;
    m && X(m).forEach((y) => {
      y.classList.remove(g.hiddenClass), y.classList.remove(g.modifierClass + g.type), y.classList.remove(e.isHorizontal() ? g.horizontalClass : g.verticalClass), g.clickable && (y.classList.remove(...(g.clickableClass || "").split(" ")), y.removeEventListener("click", f));
    }), e.pagination.bullets && e.pagination.bullets.forEach((v) => v.classList.remove(...g.bulletActiveClass.split(" ")));
  }
  s("changeDirection", () => {
    if (!e.pagination || !e.pagination.el)
      return;
    const g = d();
    X(e.pagination.el).forEach((v) => {
      v.classList.remove(g.horizontalClass, g.verticalClass), v.classList.add(e.isHorizontal() ? g.horizontalClass : g.verticalClass);
    });
  }), s("init", () => {
    d().enabled === !1 ? S() : (r(), l(), T());
  }), s("activeIndexChange", () => {
    typeof e.snapIndex > "u" && T();
  }), s("snapIndexChange", () => {
    T();
  }), s("snapGridLengthChange", () => {
    l(), T();
  }), s("destroy", () => {
    h();
  }), s("enable disable", () => {
    const { el: g } = e.pagination;
    if (g) {
      const m = d();
      X(g).forEach((y) => y.classList[e.enabled ? "remove" : "add"](m.lockClass));
    }
  }), s("lock unlock", () => {
    T();
  }), s("click", (g, m) => {
    const v = m.target, y = X(e.pagination.el), L = d();
    if (L.el && L.hideOnClick && y && y.length > 0 && !v.classList.contains(L.bulletClass)) {
      if (e.navigation && (e.navigation.nextEl && v === e.navigation.nextEl || e.navigation.prevEl && v === e.navigation.prevEl))
        return;
      const A = y[0].classList.contains(L.hiddenClass);
      n(A === !0 ? "paginationShow" : "paginationHide"), y.forEach((O) => O.classList.toggle(L.hiddenClass));
    }
  });
  const E = () => {
    const g = d();
    e.el.classList.remove(g.paginationDisabledClass);
    const { el: m } = e.pagination;
    m && X(m).forEach((y) => y.classList.remove(g.paginationDisabledClass)), r(), l(), T();
  }, S = () => {
    const g = d();
    e.el.classList.add(g.paginationDisabledClass);
    const { el: m } = e.pagination;
    m && X(m).forEach((y) => y.classList.add(g.paginationDisabledClass)), h();
  };
  Object.assign(e.pagination, {
    enable: E,
    disable: S,
    render: l,
    update: T,
    init: r,
    destroy: h
  });
}, gn = ({ swiper: e, extendParams: t, on: s, emit: n }) => {
  let i = !1, a = null, u = null, d = 0, o = 0, p = 0, c = 0;
  t({
    scrollbar: {
      el: null,
      dragSize: "auto",
      hide: !1,
      draggable: !1,
      snapOnRelease: !0,
      lockClass: "swiper-scrollbar-lock",
      dragClass: "swiper-scrollbar-drag",
      scrollbarDisabledClass: "swiper-scrollbar-disabled",
      horizontalClass: "swiper-scrollbar-horizontal",
      verticalClass: "swiper-scrollbar-vertical"
    }
  }), e.scrollbar = {
    el: null,
    dragEl: null
  };
  function f() {
    return e.params.scrollbar;
  }
  function T() {
    const { rtlTranslate: b } = e, { dragEl: M } = e.scrollbar, x = e.params.loop ? e.progressLoop ?? 0 : e.progress;
    let I = o, k = (p - o) * x;
    b ? (k = -k, k > 0 ? (I = o - k, k = 0) : -k + o > p && (I = p + k)) : k < 0 ? (I = o + k, k = 0) : k + o > p && (I = p - k), e.isHorizontal() ? (M.style.transform = `translate3d(${k}px, 0, 0)`, M.style.width = `${I}px`) : (M.style.transform = `translate3d(0px, ${k}px, 0)`, M.style.height = `${I}px`);
  }
  function l() {
    const b = f();
    if (!b.el || !e.scrollbar.el)
      return;
    const { el: M } = e.scrollbar;
    T(), b.hide && (a && clearTimeout(a), M.style.opacity = "1", a = setTimeout(() => {
      M.style.opacity = "0", M.style.transitionDuration = "400ms";
    }, 1e3));
  }
  function r(b) {
    !f().el || !e.scrollbar.el || (e.scrollbar.dragEl.style.transitionDuration = `${b}ms`);
  }
  function h() {
    const b = f();
    if (!b.el || !e.scrollbar.el)
      return;
    const { scrollbar: M } = e, { dragEl: x, el: I } = M;
    x.style.width = "", x.style.height = "", p = e.isHorizontal() ? I.offsetWidth : I.offsetHeight, c = e.size / (e.virtualSize + (e.params.slidesOffsetBefore ?? 0) - (e.params.centeredSlides ? e.snapGrid[0] : 0)), b.dragSize === "auto" ? o = p * c : o = parseInt(String(b.dragSize), 10), T(), c >= 1 ? I.style.display = "none" : I.style.display = "", b.hide && (I.style.opacity = "0"), e.params.watchOverflow && e.enabled && M.el.classList[e.isLocked ? "add" : "remove"](b.lockClass);
  }
  function E(b) {
    return e.isHorizontal() ? b.clientX ?? b.touches?.[0]?.clientX ?? 0 : b.clientY ?? b.touches?.[0]?.clientY ?? 0;
  }
  function S(b) {
    const { scrollbar: M, rtlTranslate: x } = e, { el: I } = M;
    let k;
    k = (E(b) - ze(I)[e.isHorizontal() ? "left" : "top"] - (d !== null ? d : o / 2)) / (p - o), k = Math.max(Math.min(k, 1), 0), x && (k = 1 - k);
    const V = e.minTranslate() + (e.maxTranslate() - e.minTranslate()) * k;
    e.updateProgress(V), e.setTranslate(V), e.updateActiveIndex(), e.updateSlidesClasses();
  }
  function g(b) {
    const M = f(), { scrollbar: x, wrapperEl: I } = e, { el: k, dragEl: V } = x;
    i = !0, d = b.target === V ? E(b) - b.target.getBoundingClientRect()[e.isHorizontal() ? "left" : "top"] : null, b.preventDefault(), b.stopPropagation(), I.style.transitionDuration = "100ms", V.style.transitionDuration = "100ms", S(b), u && clearTimeout(u), k.style.transitionDuration = "0ms", M.hide && (k.style.opacity = "1"), e.params.cssMode && (e.wrapperEl.style.scrollSnapType = "none"), n("scrollbarDragStart", b);
  }
  function m(b) {
    const { scrollbar: M, wrapperEl: x } = e, { el: I, dragEl: k } = M;
    i && (b.cancelable && b.preventDefault(), S(b), x.style.transitionDuration = "0ms", I.style.transitionDuration = "0ms", k.style.transitionDuration = "0ms", n("scrollbarDragMove", b));
  }
  function v(b) {
    const M = f(), { scrollbar: x, wrapperEl: I } = e, { el: k } = x;
    i && (i = !1, e.params.cssMode && (e.wrapperEl.style.scrollSnapType = "", I.style.transitionDuration = ""), M.hide && (u && clearTimeout(u), u = Se(() => {
      k.style.opacity = "0", k.style.transitionDuration = "400ms";
    }, 1e3)), n("scrollbarDragEnd", b), M.snapOnRelease && e.slideToClosest());
  }
  function y(b) {
    const { scrollbar: M, params: x } = e, I = M.el;
    if (!I)
      return;
    const k = x.passiveListeners ? { passive: !1, capture: !1 } : !1, V = x.passiveListeners ? { passive: !0, capture: !1 } : !1, j = b === "on" ? "addEventListener" : "removeEventListener";
    I[j]("pointerdown", g, k), document[j]("pointermove", m, k), document[j]("pointerup", v, V);
  }
  function L() {
    !f().el || !e.scrollbar.el || y("on");
  }
  function A() {
    !f().el || !e.scrollbar.el || y("off");
  }
  function O() {
    const { scrollbar: b, el: M } = e;
    e.params.scrollbar = it(e, e.originalParams.scrollbar, e.params.scrollbar, { el: "swiper-scrollbar" });
    const x = f();
    if (!x.el)
      return;
    let I;
    if (typeof x.el == "string" && e.isElement && (I = e.el.querySelector(x.el)), !I && typeof x.el == "string") {
      if (I = document.querySelectorAll(x.el), !I.length)
        return;
    } else I || (I = x.el);
    e.params.uniqueNavElements && typeof x.el == "string" && I.length > 1 && M.querySelectorAll(x.el).length === 1 && (I = M.querySelector(x.el)), I.length > 0 && (I = I[0]);
    const k = I;
    k.classList.add(e.isHorizontal() ? x.horizontalClass : x.verticalClass);
    let V = null;
    k && (V = k.querySelector(de(x.dragClass)), V || (V = ie("div", x.dragClass), k.append(V))), Object.assign(b, {
      el: k,
      dragEl: V
    }), x.draggable && L(), k && k.classList[e.enabled ? "remove" : "add"](...fe(x.lockClass));
  }
  function C() {
    const b = f(), M = e.scrollbar.el;
    M && M.classList.remove(...fe(e.isHorizontal() ? b.horizontalClass : b.verticalClass)), A();
  }
  s("changeDirection", () => {
    if (!e.scrollbar || !e.scrollbar.el)
      return;
    const b = f();
    X(e.scrollbar.el).forEach((x) => {
      x.classList.remove(b.horizontalClass, b.verticalClass), x.classList.add(e.isHorizontal() ? b.horizontalClass : b.verticalClass);
    });
  }), s("init", () => {
    f().enabled === !1 ? _() : (O(), h(), l());
  }), s("update resize observerUpdate lock unlock changeDirection", () => {
    h();
  }), s("setTranslate", () => {
    l();
  }), s("setTransition", (b, M) => {
    r(M);
  }), s("enable disable", () => {
    const { el: b } = e.scrollbar;
    b && b.classList[e.enabled ? "remove" : "add"](...fe(f().lockClass));
  }), s("destroy", () => {
    C();
  });
  const $ = () => {
    const b = f();
    e.el.classList.remove(...fe(b.scrollbarDisabledClass)), e.scrollbar.el && e.scrollbar.el.classList.remove(...fe(b.scrollbarDisabledClass)), O(), h(), l();
  }, _ = () => {
    const b = f();
    e.el.classList.add(...fe(b.scrollbarDisabledClass)), e.scrollbar.el && e.scrollbar.el.classList.add(...fe(b.scrollbarDisabledClass)), C();
  };
  Object.assign(e.scrollbar, {
    enable: $,
    disable: _,
    updateSize: h,
    setTranslate: l,
    init: O,
    destroy: C
  });
}, Tn = ({ swiper: e, extendParams: t, on: s }) => {
  t({
    parallax: {
      enabled: !1
    }
  });
  function n() {
    return e.params.parallax;
  }
  const i = "[data-swiper-parallax], [data-swiper-parallax-x], [data-swiper-parallax-y], [data-swiper-parallax-opacity], [data-swiper-parallax-scale]", a = (o, p) => {
    const { rtl: c } = e, f = c ? -1 : 1, T = o.getAttribute("data-swiper-parallax") || "0";
    let l = o.getAttribute("data-swiper-parallax-x"), r = o.getAttribute("data-swiper-parallax-y");
    const h = o.getAttribute("data-swiper-parallax-scale"), E = o.getAttribute("data-swiper-parallax-opacity"), S = o.getAttribute("data-swiper-parallax-rotate");
    if (l || r ? (l = l || "0", r = r || "0") : e.isHorizontal() ? (l = T, r = "0") : (r = T, l = "0"), l.indexOf("%") >= 0 ? l = `${parseInt(l, 10) * p * f}%` : l = `${Number(l) * p * f}px`, r.indexOf("%") >= 0 ? r = `${parseInt(r, 10) * p}%` : r = `${Number(r) * p}px`, typeof E < "u" && E !== null) {
      const m = Number(E), v = m - (m - 1) * (1 - Math.abs(p));
      o.style.opacity = String(v);
    }
    let g = `translate3d(${l}, ${r}, 0px)`;
    if (typeof h < "u" && h !== null) {
      const m = Number(h), v = m - (m - 1) * (1 - Math.abs(p));
      g += ` scale(${v})`;
    }
    if (S && typeof S < "u" && S !== null) {
      const m = Number(S) * p * -1;
      g += ` rotate(${m}deg)`;
    }
    o.style.transform = g;
  }, u = () => {
    const { el: o, slides: p, progress: c, snapGrid: f } = e, T = Q(o, i);
    e.isElement && T.push(...Q(e.hostEl, i)), T.forEach((l) => {
      a(l, c);
    }), p.forEach((l, r) => {
      let h = l.progress ?? 0;
      (e.params.slidesPerGroup ?? 1) > 1 && e.params.slidesPerView !== "auto" && (h += Math.ceil(r / 2) - c * (f.length - 1)), h = Math.min(Math.max(h, -1), 1), l.querySelectorAll(`${i}, [data-swiper-parallax-rotate]`).forEach((S) => {
        a(S, h);
      });
    });
  }, d = (o = e.params.speed ?? 300) => {
    const { el: p, hostEl: c } = e, f = [...p.querySelectorAll(i)];
    e.isElement && f.push(...c.querySelectorAll(i)), f.forEach((T) => {
      const l = T.getAttribute("data-swiper-parallax-duration");
      let r = (l ? parseInt(l, 10) : 0) || o;
      o === 0 && (r = 0), T.style.transitionDuration = `${r}ms`;
    });
  };
  s("beforeInit", () => {
    n().enabled && (e.params.watchSlidesProgress = !0, e.originalParams.watchSlidesProgress = !0);
  }), s("init", () => {
    n().enabled && u();
  }), s("setTranslate", () => {
    n().enabled && u();
  }), s("setTransition", (o, p) => {
    n().enabled && d(p);
  });
}, vn = ({ swiper: e, extendParams: t, on: s, emit: n }) => {
  t({
    zoom: {
      enabled: !1,
      limitToOriginalSize: !1,
      maxRatio: 3,
      minRatio: 1,
      panOnMouseMove: !1,
      toggle: !0,
      containerClass: "swiper-zoom-container",
      zoomedSlideClass: "swiper-slide-zoomed"
    }
  }), e.zoom = {
    enabled: !1
  };
  function i() {
    return e.params.zoom;
  }
  let a = 1, u = !1, d = !1, o = { x: 0, y: 0 };
  const p = -3;
  let c = !1, f = !1;
  const T = [], l = {
    originX: 0,
    originY: 0,
    slideEl: void 0,
    slideWidth: void 0,
    slideHeight: void 0,
    imageEl: void 0,
    imageWrapEl: void 0,
    maxRatio: 3
  }, r = {
    isTouched: void 0,
    isMoved: void 0,
    currentX: void 0,
    currentY: void 0,
    minX: void 0,
    minY: void 0,
    maxX: void 0,
    maxY: void 0,
    width: void 0,
    height: void 0,
    startX: void 0,
    startY: void 0,
    touchesStart: {},
    touchesCurrent: {}
  }, h = {
    x: void 0,
    y: void 0,
    prevPositionX: void 0,
    prevPositionY: void 0,
    prevTime: void 0
  };
  let E = 1;
  Object.defineProperty(e.zoom, "scale", {
    get() {
      return E;
    },
    set(w) {
      if (E !== w) {
        const R = l.imageEl, N = l.slideEl;
        n("zoomChange", w, R, N);
      }
      E = w;
    }
  });
  function S() {
    if (T.length < 2)
      return 1;
    const w = T[0].pageX, R = T[0].pageY, N = T[1].pageX, B = T[1].pageY;
    return Math.sqrt((N - w) ** 2 + (B - R) ** 2);
  }
  function g() {
    const w = i(), R = l.imageWrapEl?.getAttribute("data-swiper-zoom"), N = R != null ? Number(R) : w.maxRatio, B = l.imageEl;
    if (w.limitToOriginalSize && B && B.naturalWidth) {
      const K = B.naturalWidth / B.offsetWidth;
      return Math.min(K, N);
    }
    return N;
  }
  function m() {
    if (T.length < 2 || !l.imageEl)
      return [null, null];
    const w = l.imageEl.getBoundingClientRect();
    return [
      (T[0].pageX + (T[1].pageX - T[0].pageX) / 2 - w.x - window.scrollX) / a,
      (T[0].pageY + (T[1].pageY - T[0].pageY) / 2 - w.y - window.scrollY) / a
    ];
  }
  function v() {
    return e.isElement ? "swiper-slide" : `.${e.params.slideClass}`;
  }
  function y(w) {
    const R = v(), N = w.target;
    return N ? !!(N.matches(R) || e.slides.filter((B) => B.contains(N)).length > 0) : !1;
  }
  function L(w) {
    const R = `.${i().containerClass}`, N = w.target;
    return N ? !!(N.matches(R) || [...e.hostEl.querySelectorAll(R)].filter((B) => B.contains(N)).length > 0) : !1;
  }
  function A(w) {
    if (w.pointerType === "mouse" && T.splice(0, T.length), !y(w))
      return;
    const R = i();
    if (c = !1, f = !1, T.push(w), !(T.length < 2)) {
      if (c = !0, l.scaleStart = S(), !l.slideEl) {
        const N = w.target;
        l.slideEl = N?.closest(`.${e.params.slideClass}, swiper-slide`) ?? void 0, l.slideEl || (l.slideEl = e.slides[e.activeIndex]);
        let B = l.slideEl?.querySelector(`.${R.containerClass}`) ?? null;
        if (B && (B = B.querySelectorAll("picture, img, svg, canvas, .swiper-zoom-target")[0] ?? null), l.imageEl = B ?? void 0, B ? l.imageWrapEl = me(B, `.${R.containerClass}`)[0] ?? void 0 : l.imageWrapEl = void 0, !l.imageWrapEl) {
          l.imageEl = void 0;
          return;
        }
        l.maxRatio = g();
      }
      if (l.imageEl) {
        const [N, B] = m();
        l.originX = N ?? 0, l.originY = B ?? 0, l.imageEl.style.transitionDuration = "0ms";
      }
      u = !0;
    }
  }
  function O(w) {
    if (!y(w))
      return;
    const R = i(), N = e.zoom, B = T.findIndex((K) => K.pointerId === w.pointerId);
    B >= 0 && (T[B] = w), !(T.length < 2) && (f = !0, l.scaleMove = S(), l.imageEl && (N.scale = l.scaleMove / (l.scaleStart ?? 1) * a, N.scale > l.maxRatio && (N.scale = l.maxRatio - 1 + (N.scale - l.maxRatio + 1) ** 0.5), N.scale < R.minRatio && (N.scale = R.minRatio + 1 - (R.minRatio - N.scale + 1) ** 0.5), l.imageEl.style.transform = `translate3d(0,0,0) scale(${N.scale})`));
  }
  function C(w) {
    if (!y(w) || w.pointerType === "mouse" && w.type === "pointerout")
      return;
    const R = i(), N = e.zoom, B = T.findIndex((K) => K.pointerId === w.pointerId);
    B >= 0 && T.splice(B, 1), !(!c || !f) && (c = !1, f = !1, l.imageEl && (N.scale = Math.max(Math.min(N.scale, l.maxRatio), R.minRatio), l.imageEl.style.transitionDuration = `${e.params.speed}ms`, l.imageEl.style.transform = `translate3d(0,0,0) scale(${N.scale})`, a = N.scale, u = !1, N.scale > 1 && l.slideEl ? l.slideEl.classList.add(`${R.zoomedSlideClass}`) : N.scale <= 1 && l.slideEl && l.slideEl.classList.remove(`${R.zoomedSlideClass}`), N.scale === 1 && (l.originX = 0, l.originY = 0, l.slideEl = void 0)));
  }
  let $;
  function _() {
    e.touchEventsData.preventTouchMoveFromPointerMove = !1;
  }
  function b() {
    $ !== void 0 && clearTimeout($), e.touchEventsData.preventTouchMoveFromPointerMove = !0, $ = setTimeout(() => {
      e.destroyed || _();
    });
  }
  function M(w) {
    const R = e.device;
    if (r.isTouched)
      return;
    const N = T.length > 0 ? T[0] : w;
    r.touchesStart.x = N.pageX, r.touchesStart.y = N.pageY, l.imageEl && (R.android && w.cancelable && w.preventDefault(), r.isTouched = !0);
  }
  function x(w) {
    const N = w.pointerType === "mouse" && i().panOnMouseMove;
    if (!y(w) || !L(w))
      return;
    const B = e.zoom;
    if (!l.imageEl)
      return;
    if (!r.isTouched || !l.slideEl) {
      N && V(w);
      return;
    }
    if (N) {
      V(w);
      return;
    }
    r.isMoved || (r.width = l.imageEl.offsetWidth || l.imageEl.clientWidth, r.height = l.imageEl.offsetHeight || l.imageEl.clientHeight, r.startX = Ke(l.imageWrapEl, "x") || 0, r.startY = Ke(l.imageWrapEl, "y") || 0, l.slideWidth = l.slideEl.offsetWidth, l.slideHeight = l.slideEl.offsetHeight, l.imageWrapEl.style.transitionDuration = "0ms");
    const K = r.width * B.scale, re = r.height * B.scale;
    r.minX = Math.min(l.slideWidth / 2 - K / 2, 0), r.maxX = -r.minX, r.minY = Math.min(l.slideHeight / 2 - re / 2, 0), r.maxY = -r.minY, r.touchesCurrent.x = T.length > 0 ? T[0].pageX : w.pageX, r.touchesCurrent.y = T.length > 0 ? T[0].pageY : w.pageY, Math.max(Math.abs(r.touchesCurrent.x - (r.touchesStart.x ?? 0)), Math.abs(r.touchesCurrent.y - (r.touchesStart.y ?? 0))) > 5 && (e.allowClick = !1);
    const U = r.startX ?? 0, J = r.startY ?? 0;
    if (!r.isMoved && !u) {
      if (e.isHorizontal() && (Math.floor(r.minX) === Math.floor(U) && r.touchesCurrent.x < (r.touchesStart.x ?? 0) || Math.floor(r.maxX) === Math.floor(U) && r.touchesCurrent.x > (r.touchesStart.x ?? 0))) {
        r.isTouched = !1, _();
        return;
      }
      if (!e.isHorizontal() && (Math.floor(r.minY) === Math.floor(J) && r.touchesCurrent.y < (r.touchesStart.y ?? 0) || Math.floor(r.maxY) === Math.floor(J) && r.touchesCurrent.y > (r.touchesStart.y ?? 0))) {
        r.isTouched = !1, _();
        return;
      }
    }
    w.cancelable && w.preventDefault(), w.stopPropagation(), b(), r.isMoved = !0;
    const Z = (B.scale - a) / (l.maxRatio - i().minRatio), { originX: ee, originY: le } = l;
    r.currentX = r.touchesCurrent.x - (r.touchesStart.x ?? 0) + U + Z * (r.width - ee * 2), r.currentY = r.touchesCurrent.y - (r.touchesStart.y ?? 0) + J + Z * (r.height - le * 2), r.currentX < r.minX && (r.currentX = r.minX + 1 - (r.minX - r.currentX + 1) ** 0.8), r.currentX > r.maxX && (r.currentX = r.maxX - 1 + (r.currentX - r.maxX + 1) ** 0.8), r.currentY < r.minY && (r.currentY = r.minY + 1 - (r.minY - r.currentY + 1) ** 0.8), r.currentY > r.maxY && (r.currentY = r.maxY - 1 + (r.currentY - r.maxY + 1) ** 0.8), h.prevPositionX || (h.prevPositionX = r.touchesCurrent.x), h.prevPositionY || (h.prevPositionY = r.touchesCurrent.y), h.prevTime || (h.prevTime = Date.now()), h.x = (r.touchesCurrent.x - h.prevPositionX) / (Date.now() - h.prevTime) / 2, h.y = (r.touchesCurrent.y - h.prevPositionY) / (Date.now() - h.prevTime) / 2, Math.abs(r.touchesCurrent.x - h.prevPositionX) < 2 && (h.x = 0), Math.abs(r.touchesCurrent.y - h.prevPositionY) < 2 && (h.y = 0), h.prevPositionX = r.touchesCurrent.x, h.prevPositionY = r.touchesCurrent.y, h.prevTime = Date.now(), l.imageWrapEl.style.transform = `translate3d(${r.currentX}px, ${r.currentY}px,0)`;
  }
  function I() {
    const w = e.zoom;
    if (T.length = 0, !l.imageEl)
      return;
    if (!r.isTouched || !r.isMoved) {
      r.isTouched = !1, r.isMoved = !1;
      return;
    }
    r.isTouched = !1, r.isMoved = !1;
    let R = 300, N = 300;
    const B = h.x ?? 0, K = h.y ?? 0, re = B * R, W = r.currentX + re, U = K * N, J = r.currentY + U;
    B !== 0 && (R = Math.abs((W - r.currentX) / B)), K !== 0 && (N = Math.abs((J - r.currentY) / K));
    const Z = Math.max(R, N);
    r.currentX = W, r.currentY = J;
    const ee = r.width * w.scale, le = r.height * w.scale;
    r.minX = Math.min(l.slideWidth / 2 - ee / 2, 0), r.maxX = -r.minX, r.minY = Math.min(l.slideHeight / 2 - le / 2, 0), r.maxY = -r.minY, r.currentX = Math.max(Math.min(r.currentX, r.maxX), r.minX), r.currentY = Math.max(Math.min(r.currentY, r.maxY), r.minY), l.imageWrapEl.style.transitionDuration = `${Z}ms`, l.imageWrapEl.style.transform = `translate3d(${r.currentX}px, ${r.currentY}px,0)`;
  }
  function k() {
    const w = e.zoom;
    l.slideEl && e.activeIndex !== e.slides.indexOf(l.slideEl) && (l.imageEl && (l.imageEl.style.transform = "translate3d(0,0,0) scale(1)"), l.imageWrapEl && (l.imageWrapEl.style.transform = "translate3d(0,0,0)"), l.slideEl.classList.remove(`${i().zoomedSlideClass}`), w.scale = 1, a = 1, l.slideEl = void 0, l.imageEl = void 0, l.imageWrapEl = void 0, l.originX = 0, l.originY = 0);
  }
  function V(w) {
    if (a <= 1 || !l.imageWrapEl || !y(w) || !L(w))
      return;
    const R = window.getComputedStyle(l.imageWrapEl).transform, N = new window.DOMMatrix(R);
    if (!d) {
      d = !0, o.x = w.clientX, o.y = w.clientY, r.startX = N.e, r.startY = N.f, r.width = l.imageEl.offsetWidth || l.imageEl.clientWidth, r.height = l.imageEl.offsetHeight || l.imageEl.clientHeight, l.slideWidth = l.slideEl.offsetWidth, l.slideHeight = l.slideEl.offsetHeight;
      return;
    }
    const B = (w.clientX - o.x) * p, K = (w.clientY - o.y) * p, re = r.width * a, W = r.height * a, U = l.slideWidth, J = l.slideHeight, Z = Math.min(U / 2 - re / 2, 0), ee = -Z, le = Math.min(J / 2 - W / 2, 0), Pe = -le, ge = Math.max(Math.min(r.startX + B, ee), Z), Te = Math.max(Math.min(r.startY + K, Pe), le);
    l.imageWrapEl.style.transitionDuration = "0ms", l.imageWrapEl.style.transform = `translate3d(${ge}px, ${Te}px, 0)`, o.x = w.clientX, o.y = w.clientY, r.startX = ge, r.startY = Te, r.currentX = ge, r.currentY = Te;
  }
  function j(w) {
    const R = e.zoom, N = i();
    if (!l.slideEl) {
      if (w && typeof w != "number" && "target" in w && w.target && (l.slideEl = w.target.closest(`.${e.params.slideClass}, swiper-slide`) ?? void 0), !l.slideEl) {
        const rt = e.params.virtual;
        rt && rt.enabled && e.virtual ? l.slideEl = Q(e.slidesEl, `.${e.params.slideActiveClass}`)[0] ?? void 0 : l.slideEl = e.slides[e.activeIndex];
      }
      let Ee = l.slideEl?.querySelector(`.${N.containerClass}`) ?? null;
      Ee && (Ee = Ee.querySelectorAll("picture, img, svg, canvas, .swiper-zoom-target")[0] ?? null), l.imageEl = Ee ?? void 0, Ee ? l.imageWrapEl = me(Ee, `.${N.containerClass}`)[0] ?? void 0 : l.imageWrapEl = void 0;
    }
    if (!l.imageEl || !l.imageWrapEl || !l.slideEl)
      return;
    l.maxRatio = g(), e.params.cssMode && (e.wrapperEl.style.overflow = "hidden", e.wrapperEl.style.touchAction = "none"), l.slideEl.classList.add(`${N.zoomedSlideClass}`);
    let B, K, re, W, U, J, Z, ee, le, Pe, ge, Te, Re, Oe, Ge, Be, He, Fe;
    const Ft = w && typeof w != "number";
    typeof r.touchesStart.x > "u" && Ft ? (B = w.pageX, K = w.pageY) : (B = r.touchesStart.x, K = r.touchesStart.y);
    const Ve = a, ve = typeof w == "number" ? w : null;
    a === 1 && ve && (B = void 0, K = void 0, r.touchesStart.x = void 0, r.touchesStart.y = void 0);
    const at = g();
    R.scale = ve || at, a = ve || at, w && !(a === 1 && ve) ? (He = l.slideEl.offsetWidth, Fe = l.slideEl.offsetHeight, re = ze(l.slideEl).left + window.scrollX, W = ze(l.slideEl).top + window.scrollY, U = re + He / 2 - (B ?? 0), J = W + Fe / 2 - (K ?? 0), le = l.imageEl.offsetWidth || l.imageEl.clientWidth, Pe = l.imageEl.offsetHeight || l.imageEl.clientHeight, ge = le * R.scale, Te = Pe * R.scale, Re = Math.min(He / 2 - ge / 2, 0), Oe = Math.min(Fe / 2 - Te / 2, 0), Ge = -Re, Be = -Oe, Ve > 0 && ve && typeof r.currentX == "number" && typeof r.currentY == "number" ? (Z = r.currentX * R.scale / Ve, ee = r.currentY * R.scale / Ve) : (Z = U * R.scale, ee = J * R.scale), Z < Re && (Z = Re), Z > Ge && (Z = Ge), ee < Oe && (ee = Oe), ee > Be && (ee = Be)) : (Z = 0, ee = 0), ve && R.scale === 1 && (l.originX = 0, l.originY = 0), r.currentX = Z, r.currentY = ee, l.imageWrapEl.style.transitionDuration = "300ms", l.imageWrapEl.style.transform = `translate3d(${Z}px, ${ee}px,0)`, l.imageEl.style.transitionDuration = "300ms", l.imageEl.style.transform = `translate3d(0,0,0) scale(${R.scale})`;
  }
  function P() {
    const w = e.zoom, R = i();
    if (!l.slideEl) {
      const N = e.params.virtual;
      N && N.enabled && e.virtual ? l.slideEl = Q(e.slidesEl, `.${e.params.slideActiveClass}`)[0] ?? void 0 : l.slideEl = e.slides[e.activeIndex];
      let B = l.slideEl?.querySelector(`.${R.containerClass}`) ?? null;
      B && (B = B.querySelectorAll("picture, img, svg, canvas, .swiper-zoom-target")[0] ?? null), l.imageEl = B ?? void 0, B ? l.imageWrapEl = me(B, `.${R.containerClass}`)[0] ?? void 0 : l.imageWrapEl = void 0;
    }
    !l.imageEl || !l.imageWrapEl || !l.slideEl || (l.maxRatio = g(), e.params.cssMode && (e.wrapperEl.style.overflow = "", e.wrapperEl.style.touchAction = ""), w.scale = 1, a = 1, r.currentX = void 0, r.currentY = void 0, r.touchesStart.x = void 0, r.touchesStart.y = void 0, l.imageWrapEl.style.transitionDuration = "300ms", l.imageWrapEl.style.transform = "translate3d(0,0,0)", l.imageEl.style.transitionDuration = "300ms", l.imageEl.style.transform = "translate3d(0,0,0) scale(1)", l.slideEl.classList.remove(`${R.zoomedSlideClass}`), l.slideEl = void 0, l.originX = 0, l.originY = 0, R.panOnMouseMove && (o = { x: 0, y: 0 }, d && (d = !1, r.startX = 0, r.startY = 0)));
  }
  function z(w) {
    const R = e.zoom;
    R.scale && R.scale !== 1 ? P() : j(w);
  }
  function G() {
    const w = e.params.passiveListeners ? { passive: !0, capture: !1 } : !1, R = e.params.passiveListeners ? { passive: !1, capture: !0 } : !0;
    return { passiveListener: w, activeListenerWithCapture: R };
  }
  function H() {
    const w = e.zoom;
    if (w.enabled)
      return;
    w.enabled = !0;
    const { passiveListener: R, activeListenerWithCapture: N } = G();
    e.wrapperEl.addEventListener("pointerdown", A, R), e.wrapperEl.addEventListener("pointermove", O, N), ["pointerup", "pointercancel", "pointerout"].forEach((B) => {
      e.wrapperEl.addEventListener(B, C, R);
    }), e.wrapperEl.addEventListener("pointermove", x, N);
  }
  function q() {
    const w = e.zoom;
    if (!w.enabled)
      return;
    w.enabled = !1;
    const { passiveListener: R, activeListenerWithCapture: N } = G();
    e.wrapperEl.removeEventListener("pointerdown", A, R), e.wrapperEl.removeEventListener("pointermove", O, N), ["pointerup", "pointercancel", "pointerout"].forEach((B) => {
      e.wrapperEl.removeEventListener(B, C, R);
    }), e.wrapperEl.removeEventListener("pointermove", x, N);
  }
  s("init", () => {
    i().enabled && H();
  }), s("destroy", () => {
    q();
  }), s("touchStart", (w, R) => {
    e.zoom.enabled && M(R);
  }), s("touchEnd", () => {
    e.zoom.enabled && I();
  }), s("doubleTap", (w, R) => {
    !e.animating && i().enabled && e.zoom.enabled && i().toggle && z(R);
  }), s("transitionEnd", () => {
    e.zoom.enabled && i().enabled && k();
  }), s("slideChange", () => {
    e.zoom.enabled && i().enabled && e.params.cssMode && k();
  }), Object.assign(e.zoom, {
    enable: H,
    disable: q,
    in: j,
    out: P,
    toggle: z
  });
};
class pt {
  x;
  y;
  lastIndex;
  binarySearch;
  constructor(t, s) {
    let n, i, a;
    this.binarySearch = (u, d) => {
      for (i = -1, n = u.length; n - i > 1; )
        a = n + i >> 1, u[a] <= d ? i = a : n = a;
      return n;
    }, this.x = t, this.y = s, this.lastIndex = t.length - 1;
  }
  interpolate(t) {
    if (!t)
      return 0;
    const s = this.binarySearch(this.x, t), n = s - 1;
    return (t - this.x[n]) * (this.y[s] - this.y[n]) / (this.x[s] - this.x[n]) + this.y[n];
  }
}
const En = ({ swiper: e, extendParams: t, on: s }) => {
  t({
    controller: {
      control: void 0,
      inverse: !1,
      by: "slide"
      // or 'container'
    }
  }), e.controller = {
    control: void 0
  };
  function n() {
    return e.params.controller;
  }
  function i(o) {
    e.controller.spline = e.params.loop ? new pt(e.slidesGrid, o.slidesGrid) : new pt(e.snapGrid, o.snapGrid);
  }
  function a(o, p) {
    const c = e.controller.control;
    let f, T;
    const l = e.constructor;
    function r(h) {
      if (h.destroyed)
        return;
      const E = e.rtlTranslate ? -e.translate : e.translate, S = n();
      S.by === "slide" ? (i(h), T = -e.controller.spline.interpolate(-E)) : T = 0, (!T || S.by === "container") && (f = (h.maxTranslate() - h.minTranslate()) / (e.maxTranslate() - e.minTranslate()), (Number.isNaN(f) || !Number.isFinite(f)) && (f = 1), T = (E - e.minTranslate()) * f + h.minTranslate()), S.inverse && (T = h.maxTranslate() - T), h.updateProgress(T), h.setTranslate(T, e), h.updateActiveIndex(), h.updateSlidesClasses();
    }
    if (Array.isArray(c))
      for (let h = 0; h < c.length; h += 1) {
        const E = c[h];
        E && E !== p && E instanceof l && r(E);
      }
    else c instanceof l && p !== c && r(c);
  }
  function u(o, p) {
    const c = e.constructor, f = e.controller.control;
    function T(l) {
      l.destroyed || (l.setTransition(o, e), o !== 0 && (l.transitionStart(), l.params.autoHeight && Se(() => {
        l.updateAutoHeight();
      }), Ce(l.wrapperEl, () => {
        f && l.transitionEnd();
      })));
    }
    if (Array.isArray(f))
      for (let l = 0; l < f.length; l += 1) {
        const r = f[l];
        r && r !== p && r instanceof c && T(r);
      }
    else f instanceof c && p !== f && T(f);
  }
  function d() {
    e.controller.control && e.controller.spline && (e.controller.spline = void 0, delete e.controller.spline);
  }
  s("beforeInit", () => {
    const o = n().control;
    if (typeof window < "u" && (typeof o == "string" || $e(o))) {
      (typeof o == "string" ? [...document.querySelectorAll(o)] : [o]).forEach((c) => {
        e.controller.control || (e.controller.control = []);
        const f = e.controller.control;
        if (c && c.swiper)
          f.push(c.swiper);
        else if (c) {
          const T = `${e.params.eventsPrefix}init`, l = (r) => {
            const h = r.detail;
            h && h[0] && f.push(h[0]), e.update(), c.removeEventListener(T, l);
          };
          c.addEventListener(T, l);
        }
      });
      return;
    }
    e.controller.control = o;
  }), s("update", () => {
    d();
  }), s("resize", () => {
    d();
  }), s("observerUpdate", () => {
    d();
  }), s("setTranslate", (o, p, c) => {
    e.controller.control && (!Array.isArray(e.controller.control) && e.controller.control.destroyed || e.controller.setTranslate(p, c));
  }), s("setTransition", (o, p, c) => {
    e.controller.control && (!Array.isArray(e.controller.control) && e.controller.control.destroyed || e.controller.setTransition(p, c));
  }), Object.assign(e.controller, {
    setTranslate: a,
    setTransition: u
  });
}, mt = (e) => !!e.virtual && !!e.params.virtual?.enabled, Sn = ({ swiper: e, extendParams: t, on: s }) => {
  t({
    a11y: {
      enabled: !0,
      notificationClass: "swiper-notification",
      prevSlideMessage: "Previous slide",
      nextSlideMessage: "Next slide",
      firstSlideMessage: "This is the first slide",
      lastSlideMessage: "This is the last slide",
      paginationBulletMessage: "Go to slide {{index}}",
      slideLabelMessage: "{{index}} / {{slidesLength}}",
      containerMessage: null,
      containerRoleDescriptionMessage: null,
      containerRole: null,
      itemRoleDescriptionMessage: null,
      slideRole: "group",
      id: null,
      scrollOnFocus: !0,
      wrapperLiveRegion: !0
    }
  }), e.a11y = {
    clicked: !1
  };
  let n = null, i = !1, a, u = (/* @__PURE__ */ new Date()).getTime();
  function d() {
    return e.params.a11y;
  }
  function o(P) {
    const z = n;
    !z || !P || oe(z, P);
  }
  function p(P = 16) {
    const z = () => Math.round(16 * Math.random()).toString(16);
    return "x".repeat(P).replace(/x/g, z);
  }
  function c(P) {
    X(P).forEach((G) => {
      G.setAttribute("tabIndex", "0");
    });
  }
  function f(P) {
    X(P).forEach((G) => {
      G.setAttribute("tabIndex", "-1");
    });
  }
  function T(P, z) {
    X(P).forEach((H) => {
      H.setAttribute("role", z);
    });
  }
  function l(P, z) {
    X(P).forEach((H) => {
      H.setAttribute("aria-roledescription", z);
    });
  }
  function r(P, z) {
    X(P).forEach((H) => {
      H.setAttribute("aria-label", z);
    });
  }
  function h(P, z) {
    X(P).forEach((H) => {
      H.setAttribute("id", z);
    });
  }
  function E(P, z) {
    X(P).forEach((H) => {
      H.setAttribute("aria-live", z);
    });
  }
  function S(P) {
    X(P).forEach((G) => {
      G.setAttribute("aria-disabled", "true");
    });
  }
  function g(P) {
    X(P).forEach((G) => {
      G.removeAttribute("aria-disabled");
    });
  }
  function m(P) {
    if (P.keyCode !== 13 && P.keyCode !== 32)
      return;
    const z = d(), G = e.params.pagination, H = P.target;
    if (!(e.pagination && e.pagination.el && (H === e.pagination.el || e.pagination.el.contains(H)) && !H.matches(de(G?.bulletClass)))) {
      if (e.navigation && e.navigation.prevEl && e.navigation.nextEl) {
        const q = X(e.navigation.prevEl);
        X(e.navigation.nextEl).includes(H) && (e.isEnd && !e.params.loop || e.slideNext(), e.isEnd ? o(z.lastSlideMessage) : o(z.nextSlideMessage)), q.includes(H) && (e.isBeginning && !e.params.loop || e.slidePrev(), e.isBeginning ? o(z.firstSlideMessage) : o(z.prevSlideMessage));
      }
      e.pagination && H.matches(de(G?.bulletClass)) && H.click();
    }
  }
  function v() {
    if (e.params.loop || e.params.rewind || !e.navigation)
      return;
    const { nextEl: P, prevEl: z } = e.navigation;
    z && (e.isBeginning ? (S(z), f(z)) : (g(z), c(z))), P && (e.isEnd ? (S(P), f(P)) : (g(P), c(P)));
  }
  function y() {
    return !!(e.pagination && e.pagination.bullets && e.pagination.bullets.length);
  }
  function L() {
    const P = e.params.pagination;
    return y() && !!P?.clickable;
  }
  function A() {
    const P = d();
    if (!y())
      return;
    const z = e.params.pagination;
    e.pagination.bullets.forEach((G) => {
      z.clickable && (c(G), z.renderBullet || (T(G, "button"), r(G, P.paginationBulletMessage.replace(/\{\{index\}\}/, String((Le(G) ?? 0) + 1))))), G.matches(de(z.bulletActiveClass)) ? G.setAttribute("aria-current", "true") : G.removeAttribute("aria-current");
    });
  }
  const O = (P, z, G) => {
    c(P), P.tagName !== "BUTTON" && (T(P, "button"), P.addEventListener("keydown", m)), r(P, G);
  }, C = (P) => {
    a && a !== P.target && !a.contains(P.target) && (i = !0), e.a11y.clicked = !0;
  }, $ = () => {
    i = !1, requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        e.destroyed || (e.a11y.clicked = !1);
      });
    });
  }, _ = (P) => {
    u = (/* @__PURE__ */ new Date()).getTime();
  };
  let b = [];
  const M = () => {
    b.forEach((P) => P.removeAttribute("inert")), b = [];
  }, x = (P) => {
    if (P.key !== "Tab" || !e.params.loop || e.destroyed)
      return;
    const G = P.target?.closest?.(`.${e.params.slideClass}, swiper-slide`);
    if (!G || !e.slides.includes(G))
      return;
    const H = parseInt(G.getAttribute("data-swiper-slide-index") || "", 10);
    if (Number.isNaN(H))
      return;
    const q = mt(e) ? e.virtual.slides.length : e.slides.length;
    (P.shiftKey ? H === 0 : H === q - 1) && (M(), e.slides.forEach((R) => {
      R === G || R.hasAttribute("inert") || (R.setAttribute("inert", ""), b.push(R));
    }), setTimeout(M, 0));
  }, I = (P) => {
    const z = d();
    if (e.a11y.clicked || !z.scrollOnFocus || (/* @__PURE__ */ new Date()).getTime() - u < 100)
      return;
    const H = P.target.closest(`.${e.params.slideClass}, swiper-slide`);
    if (!H || !e.slides.includes(H))
      return;
    a = H;
    const q = mt(e), w = (q ? parseInt(H.getAttribute("data-swiper-slide-index") || "0", 10) : e.slides.indexOf(H)) === e.activeIndex, R = e.params.watchSlidesProgress && e.visibleSlides && e.visibleSlides.includes(H);
    if (w || R)
      return;
    const N = P.sourceCapabilities;
    N && N.firesTouchEvents || (e.isHorizontal() ? e.el.scrollLeft = 0 : e.el.scrollTop = 0, requestAnimationFrame(() => {
      i || (e.params.loop ? e.slideToLoop(e.getSlideIndexWhenGrid(parseInt(H.getAttribute("data-swiper-slide-index") || "0", 10)), 0) : q ? e.slideTo(e.getSlideIndexWhenGrid(parseInt(H.getAttribute("data-swiper-slide-index") || "0", 10)), 0) : e.slideTo(e.getSlideIndexWhenGrid(e.slides.indexOf(H)), 0), i = !1);
    }));
  }, k = () => {
    const P = d();
    P.itemRoleDescriptionMessage && l(e.slides, P.itemRoleDescriptionMessage), P.slideRole && T(e.slides, P.slideRole);
    const z = e.slides.length, G = P.slideLabelMessage;
    G && e.slides.forEach((H, q) => {
      const w = e.params.loop ? parseInt(H.getAttribute("data-swiper-slide-index") || "0", 10) : q, R = G.replace(/\{\{index\}\}/, String(w + 1)).replace(/\{\{slidesLength\}\}/, String(z));
      r(H, R);
    });
  }, V = () => {
    const P = d();
    n && e.el.append(n);
    const z = e.el;
    P.containerRoleDescriptionMessage && l(z, P.containerRoleDescriptionMessage), P.containerMessage && r(z, P.containerMessage), P.containerRole && T(z, P.containerRole);
    const G = e.wrapperEl, H = String(P.id || G.getAttribute("id") || `swiper-wrapper-${p(16)}`);
    if (h(G, H), P.wrapperLiveRegion) {
      const N = e.params.autoplay, B = e.params.autoplay && N?.enabled ? "off" : "polite";
      E(G, B);
    }
    k();
    const q = e.navigation ? e.navigation : { nextEl: void 0, prevEl: void 0 }, w = X(q.nextEl), R = X(q.prevEl);
    w && w.forEach((N) => O(N, H, P.nextSlideMessage)), R && R.forEach((N) => O(N, H, P.prevSlideMessage)), L() && X(e.pagination.el).forEach((B) => {
      B.addEventListener("keydown", m);
    }), document.addEventListener("visibilitychange", _), e.el.addEventListener("focus", I, !0), e.el.addEventListener("keydown", x, !0), e.el.addEventListener("pointerdown", C, !0), e.el.addEventListener("pointerup", $, !0);
  };
  function j() {
    n && n.remove();
    const P = e.navigation ? e.navigation : { nextEl: void 0, prevEl: void 0 }, z = X(P.nextEl), G = X(P.prevEl);
    z && z.forEach((H) => H.removeEventListener("keydown", m)), G && G.forEach((H) => H.removeEventListener("keydown", m)), L() && X(e.pagination.el).forEach((q) => {
      q.removeEventListener("keydown", m);
    }), document.removeEventListener("visibilitychange", _), e.el && typeof e.el != "string" && (e.el.removeEventListener("focus", I, !0), e.el.removeEventListener("keydown", x, !0), e.el.removeEventListener("pointerdown", C, !0), e.el.removeEventListener("pointerup", $, !0)), M();
  }
  s("beforeInit", () => {
    n = ie("span", d().notificationClass), n.setAttribute("aria-live", "assertive"), n.setAttribute("aria-atomic", "true");
  }), s("afterInit", () => {
    d().enabled && V();
  }), s("slidesLengthChange snapGridLengthChange slidesGridLengthChange", () => {
    d().enabled && k();
  }), s("fromEdge toEdge afterInit lock unlock", () => {
    d().enabled && v();
  }), s("paginationUpdate", () => {
    d().enabled && A();
  }), s("destroy", () => {
    d().enabled && j();
  });
}, yn = ({ swiper: e, extendParams: t, on: s }) => {
  t({
    history: {
      enabled: !1,
      root: "",
      replaceState: !1,
      key: "slides",
      keepQuery: !1
    }
  });
  let n = !1, i = { key: void 0, value: void 0 };
  function a() {
    return e.params.history;
  }
  const u = (l) => l.toString().replace(/\s+/g, "-").replace(/[^\w-]+/g, "").replace(/--+/g, "-").replace(/^-+/, "").replace(/-+$/, ""), d = (l) => {
    let r;
    l ? r = new URL(l) : r = window.location;
    const h = r.pathname.slice(1).split("/").filter((m) => m !== ""), E = h.length, S = h[E - 2], g = h[E - 1];
    return { key: S, value: g };
  }, o = (l, r) => {
    const h = a();
    if (!n || !h.enabled)
      return;
    let E;
    e.params.url ? E = new URL(e.params.url) : E = window.location;
    const S = !!e.params.virtual?.enabled, g = e.virtual && S ? e.slidesEl.querySelector(`[data-swiper-slide-index="${r}"]`) : e.slides[r];
    if (!g)
      return;
    let m = u(g.getAttribute("data-history") || "");
    const v = h.root;
    v.length > 0 ? m = `${v[v.length - 1] === "/" ? v.slice(0, v.length - 1) : v}/${l ? `${l}/` : ""}${m}` : E.pathname.includes(l || "") || (m = `${l ? `${l}/` : ""}${m}`), h.keepQuery && (m += E.search);
    const y = window.history.state;
    y && y.value === m || (h.replaceState ? window.history.replaceState({ value: m }, "", m) : window.history.pushState({ value: m }, "", m));
  }, p = (l, r, h) => {
    if (r)
      for (let E = 0, S = e.slides.length; E < S; E += 1) {
        const g = e.slides[E];
        if (u(g.getAttribute("data-history") || "") === r) {
          const v = e.getSlideIndex(g);
          e.slideTo(v, l, h);
        }
      }
    else
      e.slideTo(0, l, h);
  }, c = () => {
    i = d(e.params.url), p(e.params.speed, i.value, !1);
  }, f = () => {
    const l = e.params.history;
    if (l) {
      if (!window.history || !window.history.pushState) {
        l.enabled = !1;
        const r = e.params.hashNavigation;
        r && (r.enabled = !0);
        return;
      }
      if (n = !0, i = d(e.params.url), !i.key && !i.value) {
        l.replaceState || window.addEventListener("popstate", c);
        return;
      }
      p(0, i.value, e.params.runCallbacksOnInit), l.replaceState || window.addEventListener("popstate", c);
    }
  }, T = () => {
    a().replaceState || window.removeEventListener("popstate", c);
  };
  s("init", () => {
    a().enabled && f();
  }), s("destroy", () => {
    a().enabled && T();
  }), s("transitionEnd _freeModeNoMomentumRelease", () => {
    n && o(a().key, e.activeIndex);
  }), s("slideChange", () => {
    n && e.params.cssMode && o(a().key, e.activeIndex);
  });
}, je = (e) => !!e.virtual && !!e.params.virtual?.enabled, bn = ({ swiper: e, extendParams: t, emit: s, on: n }) => {
  let i = !1;
  t({
    hashNavigation: {
      enabled: !1,
      replaceState: !1,
      watchState: !1,
      getSlideIndex(c, f) {
        if (je(e)) {
          const l = e.slides.find((h) => h.getAttribute("data-hash") === f);
          return l ? parseInt(l.getAttribute("data-swiper-slide-index") || "0", 10) : 0;
        }
        const T = Q(e.slidesEl, `.${e.params.slideClass}[data-hash="${f}"], swiper-slide[data-hash="${f}"]`)[0];
        return T ? e.getSlideIndex(T) : 0;
      }
    }
  });
  function a() {
    return e.params.hashNavigation;
  }
  const u = () => {
    s("hashChange");
    const c = document.location.hash.replace("#", ""), f = je(e) ? e.slidesEl.querySelector(`[data-swiper-slide-index="${e.activeIndex}"]`) : e.slides[e.activeIndex], T = f ? f.getAttribute("data-hash") : "";
    if (c !== T) {
      const l = a().getSlideIndex(e, c);
      if (typeof l > "u" || Number.isNaN(l))
        return;
      e.slideTo(l);
    }
  }, d = () => {
    const c = a();
    if (!i || !c.enabled)
      return;
    const f = je(e) ? e.slidesEl.querySelector(`[data-swiper-slide-index="${e.activeIndex}"]`) : e.slides[e.activeIndex], T = f ? f.getAttribute("data-hash") || f.getAttribute("data-history") : "";
    c.replaceState && window.history && window.history.replaceState ? (window.history.replaceState(null, "", `#${T}` || ""), s("hashSet")) : (document.location.hash = T || "", s("hashSet"));
  }, o = () => {
    const c = a(), f = e.params.history;
    if (!c.enabled || f && f.enabled)
      return;
    i = !0;
    const T = document.location.hash.replace("#", "");
    if (T) {
      const r = c.getSlideIndex(e, T);
      e.slideTo(r || 0, 0, e.params.runCallbacksOnInit, !0);
    }
    c.watchState && window.addEventListener("hashchange", u);
  }, p = () => {
    a().watchState && window.removeEventListener("hashchange", u);
  };
  n("init", () => {
    a().enabled && o();
  }), n("destroy", () => {
    a().enabled && p();
  }), n("transitionEnd _freeModeNoMomentumRelease", () => {
    i && d();
  }), n("slideChange", () => {
    i && e.params.cssMode && d();
  });
}, An = ({ swiper: e, extendParams: t, on: s, emit: n, params: i }) => {
  e.autoplay = {
    running: !1,
    paused: !1,
    timeLeft: 0
  }, t({
    autoplay: {
      enabled: !1,
      delay: 3e3,
      waitForTransition: !0,
      disableOnInteraction: !1,
      stopOnLastSlide: !1,
      reverseDirection: !1,
      pauseOnMouseEnter: !1
    }
  });
  function a() {
    return e.params.autoplay;
  }
  const u = typeof i.autoplay == "object" && i.autoplay && typeof i.autoplay.delay == "number" ? i.autoplay.delay : 3e3;
  let d, o, p = u, c = u, f = 0, T = (/* @__PURE__ */ new Date()).getTime(), l = !1, r = !1, h = !1, E, S = !1, g = !1;
  function m(P) {
    if (!e || e.destroyed || !e.wrapperEl || P.target !== e.wrapperEl)
      return;
    e.wrapperEl.removeEventListener("transitionend", m);
    const z = P.detail;
    g || z && z.bySwiperTouchMove || _();
  }
  const v = () => {
    if (e.destroyed || !e.autoplay.running)
      return;
    e.autoplay.paused ? l = !0 : l && (c = f, l = !1);
    const P = e.autoplay.paused ? f : T + c - (/* @__PURE__ */ new Date()).getTime();
    e.autoplay.timeLeft = P, n("autoplayTimeLeft", P, P / p), o = requestAnimationFrame(() => {
      v();
    });
  }, y = () => {
    let P;
    const z = !!e.params.virtual?.enabled;
    if (e.virtual && z ? P = e.slides.find((H) => H.classList.contains("swiper-slide-active")) : P = e.slides[e.activeIndex], !P)
      return;
    const G = P.getAttribute("data-swiper-autoplay");
    if (G != null)
      return parseInt(G, 10);
  }, L = () => {
    let P = a().delay;
    const z = y();
    return typeof z == "number" && !Number.isNaN(z) && z > 0 && (P = z), P;
  }, A = (P) => {
    if (e.destroyed || !e.autoplay.running)
      return 0;
    o !== void 0 && cancelAnimationFrame(o), v();
    let z = P;
    typeof z > "u" && (z = L(), p = z, c = z), f = z;
    const G = e.params.speed, H = () => {
      if (!e || e.destroyed)
        return;
      const q = a();
      q.reverseDirection ? !e.isBeginning || e.params.loop || e.params.rewind ? (e.slidePrev(G, !0, !0), n("autoplay")) : q.stopOnLastSlide || (e.slideTo(e.slides.length - 1, G, !0, !0), n("autoplay")) : !e.isEnd || e.params.loop || e.params.rewind ? (e.slideNext(G, !0, !0), n("autoplay")) : q.stopOnLastSlide || (e.slideTo(0, G, !0, !0), n("autoplay")), e.params.cssMode && (T = (/* @__PURE__ */ new Date()).getTime(), requestAnimationFrame(() => {
        A();
      }));
    };
    return z > 0 ? (d !== void 0 && clearTimeout(d), d = setTimeout(() => {
      H();
    }, z)) : requestAnimationFrame(() => {
      H();
    }), z;
  }, O = () => e.destroyed ? !1 : (T = (/* @__PURE__ */ new Date()).getTime(), e.autoplay.running = !0, A(), n("autoplayStart"), !0), C = () => e.destroyed ? !1 : (e.autoplay.running = !1, d !== void 0 && clearTimeout(d), o !== void 0 && cancelAnimationFrame(o), n("autoplayStop"), !0), $ = (P, z) => {
    if (e.destroyed || !e.autoplay.running)
      return;
    d !== void 0 && clearTimeout(d), P || (S = !0);
    const G = () => {
      n("autoplayPause"), a().waitForTransition ? e.wrapperEl.addEventListener("transitionend", m) : _();
    };
    if (e.autoplay.paused = !0, z) {
      G();
      return;
    }
    f = (f || a().delay) - ((/* @__PURE__ */ new Date()).getTime() - T), !(e.isEnd && f < 0 && !e.params.loop) && (f < 0 && (f = 0), G());
  }, _ = () => {
    e.isEnd && f < 0 && !e.params.loop || e.destroyed || !e.autoplay.running || (T = (/* @__PURE__ */ new Date()).getTime(), S ? (S = !1, A(f)) : A(), e.autoplay.paused = !1, n("autoplayResume"));
  }, b = () => {
    e.destroyed || !e.autoplay.running || (document.visibilityState === "hidden" && (S = !0, $(!0)), document.visibilityState === "visible" && _());
  }, M = (P) => {
    P.pointerType === "mouse" && (S = !0, g = !0, !(e.animating || e.autoplay.paused) && $(!0));
  }, x = (P) => {
    P.pointerType === "mouse" && (g = !1, e.autoplay.paused && _());
  }, I = () => {
    a().pauseOnMouseEnter && (e.el.addEventListener("pointerenter", M), e.el.addEventListener("pointerleave", x));
  }, k = () => {
    e.el && typeof e.el != "string" && (e.el.removeEventListener("pointerenter", M), e.el.removeEventListener("pointerleave", x));
  }, V = () => {
    document.addEventListener("visibilitychange", b);
  }, j = () => {
    document.removeEventListener("visibilitychange", b);
  };
  s("init", () => {
    a().enabled && (I(), V(), O());
  }), s("destroy", () => {
    k(), j(), e.autoplay.running && C();
  }), s("_freeModeStaticRelease", () => {
    (h || S) && _();
  }), s("_freeModeNoMomentumRelease", () => {
    a().disableOnInteraction ? C() : $(!0, !0);
  }), s("beforeTransitionStart", (P, z, G) => {
    e.destroyed || !e.autoplay.running || (G || !a().disableOnInteraction ? $(!0, !0) : C());
  }), s("sliderFirstMove", () => {
    if (!(e.destroyed || !e.autoplay.running)) {
      if (a().disableOnInteraction) {
        C();
        return;
      }
      r = !0, h = !1, S = !1, E = setTimeout(() => {
        S = !0, h = !0, $(!0);
      }, 200);
    }
  }), s("touchEnd", () => {
    if (!(e.destroyed || !e.autoplay.running || !r)) {
      if (E !== void 0 && clearTimeout(E), d !== void 0 && clearTimeout(d), a().disableOnInteraction) {
        h = !1, r = !1;
        return;
      }
      h && e.params.cssMode && _(), h = !1, r = !1;
    }
  }), s("slideChange", () => {
    e.destroyed || !e.autoplay.running || e.autoplay.paused && (f = L(), p = L());
  }), Object.assign(e.autoplay, {
    start: O,
    stop: C,
    pause: $,
    resume: _
  });
}, _n = ({ swiper: e, extendParams: t, on: s }) => {
  t({
    thumbs: {
      swiper: null,
      multipleActiveThumbs: !0,
      autoScrollOffset: 0,
      slideThumbActiveClass: "swiper-slide-thumb-active",
      thumbsContainerClass: "swiper-thumbs"
    }
  });
  let n = !1, i = !1;
  e.thumbs = {
    swiper: null
  };
  function a() {
    return e.params.thumbs;
  }
  function u() {
    const f = e.thumbs.swiper;
    if (!f || f.destroyed)
      return !1;
    const T = f.params.virtual;
    return !!T && !!T.enabled;
  }
  function d() {
    const f = e.thumbs.swiper;
    if (!f || f.destroyed)
      return;
    const T = f.clickedIndex, l = f.clickedSlide, r = a();
    if (l && l.classList.contains(r.slideThumbActiveClass) || typeof T > "u" || T === null)
      return;
    let h;
    if (f.params.loop) {
      const E = f.clickedSlide?.getAttribute("data-swiper-slide-index");
      h = E == null ? T : parseInt(E, 10);
    } else
      h = T;
    e.params.loop ? e.slideToLoop(h) : e.slideTo(h);
  }
  function o() {
    const f = a();
    if (n)
      return !1;
    n = !0;
    const T = e.constructor;
    if (f.swiper instanceof T) {
      if (f.swiper.destroyed)
        return n = !1, !1;
      const r = f.swiper;
      e.thumbs.swiper = r, Object.assign(r.originalParams, {
        watchSlidesProgress: !0,
        slideToClickedSlide: !1
      }), Object.assign(r.params, {
        watchSlidesProgress: !0,
        slideToClickedSlide: !1
      }), r.update();
    } else if (xe(f.swiper)) {
      const r = Object.assign({}, f.swiper);
      Object.assign(r, {
        watchSlidesProgress: !0,
        slideToClickedSlide: !1
      }), e.thumbs.swiper = new T(r), i = !0;
    }
    const l = e.thumbs.swiper;
    return l ? (l.el.classList.add(f.thumbsContainerClass), l.on("tap", d), u() && l.on("virtualUpdate", () => {
      p(!1, { autoScroll: !1 });
    }), !0) : !1;
  }
  function p(f, T) {
    const l = e.thumbs.swiper;
    if (!l || l.destroyed)
      return;
    let r = 1;
    const h = a(), E = h.slideThumbActiveClass, S = e.params.slidesPerView;
    if (typeof S == "number" && S > 1 && !e.params.centeredSlides && (r = S), h.multipleActiveThumbs || (r = 1), r = Math.floor(r), l.slides.forEach((g) => g.classList.remove(E)), l.params.loop || u())
      for (let g = 0; g < r; g += 1)
        Q(l.slidesEl, `[data-swiper-slide-index="${e.realIndex + g}"]`).forEach((m) => {
          m.classList.add(E);
        });
    else
      for (let g = 0; g < r; g += 1) {
        const m = l.slides[e.realIndex + g];
        m && m.classList.add(E);
      }
    (T?.autoScroll ?? !0) && c(f ? 0 : void 0);
  }
  function c(f) {
    const T = e.thumbs.swiper;
    if (!T || T.destroyed)
      return;
    const l = T.params.slidesPerView, r = l === "auto" ? T.slidesPerViewDynamic() : l ?? 1, h = a().autoScrollOffset, E = h && !T.params.loop;
    if (e.realIndex !== T.realIndex || E) {
      const S = T.activeIndex;
      let g, m;
      if (T.params.loop) {
        const v = T.slides.find((y) => y.getAttribute("data-swiper-slide-index") === `${e.realIndex}`);
        g = v ? T.slides.indexOf(v) : -1, m = e.activeIndex > e.previousIndex ? "next" : "prev";
      } else
        g = e.realIndex, m = g > (e.previousRealIndex ?? 0) ? "next" : "prev";
      E && (g += m === "next" ? h : -1 * h), T.visibleSlidesIndexes && T.visibleSlidesIndexes.indexOf(g) < 0 && (T.params.centeredSlides ? g > S ? g = g - Math.floor(r / 2) + 1 : g = g + Math.floor(r / 2) - 1 : g > S && T.params.slidesPerGroup, T.slideTo(g, f));
    }
  }
  s("beforeInit", () => {
    const f = e.params.thumbs;
    if (!(!f || !f.swiper))
      if (typeof f.swiper == "string" || $e(f.swiper)) {
        const T = () => {
          const r = typeof f.swiper == "string" ? document.querySelector(f.swiper) : f.swiper;
          if (r && r.swiper)
            f.swiper = r.swiper, o(), p(!0);
          else if (r) {
            const h = `${e.params.eventsPrefix}init`, E = (S) => {
              const g = S.detail;
              f.swiper = g[0], r.removeEventListener(h, E), o(), p(!0), f.swiper.update(), e.update();
            };
            r.addEventListener(h, E);
          }
          return r;
        }, l = () => {
          if (e.destroyed)
            return;
          T() || requestAnimationFrame(l);
        };
        requestAnimationFrame(l);
      } else
        o(), p(!0);
  }), s("slideChange update resize observerUpdate", () => {
    p();
  }), s("setTransition", (f, T) => {
    const l = e.thumbs.swiper;
    !l || l.destroyed || l.setTransition(T);
  }), s("beforeDestroy", () => {
    const f = e.thumbs.swiper;
    !f || f.destroyed || i && f.destroy();
  }), Object.assign(e.thumbs, {
    init: o,
    update: p
  });
}, xn = ({ swiper: e, extendParams: t, emit: s, once: n }) => {
  t({
    freeMode: {
      enabled: !1,
      momentum: !0,
      momentumRatio: 1,
      momentumBounce: !0,
      momentumBounceRatio: 1,
      momentumVelocityRatio: 1,
      sticky: !1,
      minimumVelocity: 0.02
    }
  });
  function i() {
    return e.params.freeMode;
  }
  function a() {
    if (e.params.cssMode)
      return;
    const o = e.getTranslate();
    e.setTranslate(o), e.setTransition(0), e.touchEventsData.velocities.length = 0, e.freeMode.onTouchEnd({ currentPos: e.rtl ? e.translate : -e.translate });
  }
  function u() {
    if (e.params.cssMode)
      return;
    const { touchEventsData: o, touches: p } = e;
    o.velocities.length === 0 && o.velocities.push({
      position: p[e.isHorizontal() ? "startX" : "startY"],
      time: o.touchStartTime ?? ne()
    }), o.velocities.push({
      position: p[e.isHorizontal() ? "currentX" : "currentY"],
      time: ne()
    });
  }
  function d({ currentPos: o }) {
    if (e.params.cssMode)
      return;
    const { wrapperEl: p, rtlTranslate: c, snapGrid: f, touchEventsData: T } = e, l = e.params, r = i(), h = ne(), E = h - (T.touchStartTime ?? h);
    if (o < -e.minTranslate()) {
      e.slideTo(e.activeIndex);
      return;
    }
    if (o > -e.maxTranslate()) {
      e.slides.length < f.length ? e.slideTo(f.length - 1) : e.slideTo(e.slides.length - 1);
      return;
    }
    if (r.momentum) {
      if (T.velocities.length > 1) {
        const O = T.velocities.pop(), C = T.velocities.pop(), $ = O.position - C.position, _ = O.time - C.time;
        e.velocity = $ / _, e.velocity /= 2, Math.abs(e.velocity) < r.minimumVelocity && (e.velocity = 0), (_ > 150 || ne() - O.time > 300) && (e.velocity = 0);
      } else
        e.velocity = 0;
      e.velocity *= r.momentumVelocityRatio, T.velocities.length = 0;
      let S = 1e3 * r.momentumRatio;
      const g = e.velocity * S;
      let m = e.translate + g;
      c && (m = -m);
      let v = !1, y;
      const L = Math.abs(e.velocity) * 20 * r.momentumBounceRatio;
      let A = !1;
      if (m < e.maxTranslate())
        r.momentumBounce ? (m + e.maxTranslate() < -L && (m = e.maxTranslate() - L), y = e.maxTranslate(), v = !0, T.allowMomentumBounce = !0) : m = e.maxTranslate(), l.loop && l.centeredSlides && (A = !0);
      else if (m > e.minTranslate())
        r.momentumBounce ? (m - e.minTranslate() > L && (m = e.minTranslate() + L), y = e.minTranslate(), v = !0, T.allowMomentumBounce = !0) : m = e.minTranslate(), l.loop && l.centeredSlides && (A = !0);
      else if (r.sticky) {
        let O = 0;
        for (let C = 0; C < f.length; C += 1)
          if (f[C] > -m) {
            O = C;
            break;
          }
        Math.abs(f[O] - m) < Math.abs((f[O - 1] ?? f[O]) - m) || e.swipeDirection === "next" ? m = f[O] : m = f[O - 1], m = -m;
      }
      if (A && n("transitionEnd", () => {
        e.loopFix();
      }), e.velocity !== 0) {
        if (c ? S = Math.abs((-m - e.translate) / e.velocity) : S = Math.abs((m - e.translate) / e.velocity), r.sticky) {
          const O = Math.abs((c ? -m : m) - e.translate), C = e.slidesSizesGrid[e.activeIndex], $ = l.speed;
          O < C ? S = $ : O < 2 * C ? S = $ * 1.5 : S = $ * 2.5;
        }
      } else if (r.sticky) {
        e.slideToClosest();
        return;
      }
      r.momentumBounce && v && y !== void 0 ? (e.updateProgress(y), e.setTransition(S), e.setTranslate(m), e.transitionStart(!0, e.swipeDirection), e.animating = !0, Ce(p, () => {
        !e || e.destroyed || !T.allowMomentumBounce || (s("momentumBounce"), e.setTransition(l.speed), setTimeout(() => {
          e.setTranslate(y), Ce(p, () => {
            !e || e.destroyed || e.transitionEnd();
          });
        }, 0));
      })) : e.velocity ? (s("_freeModeNoMomentumRelease"), e.updateProgress(m), e.setTransition(S), e.setTranslate(m), e.transitionStart(!0, e.swipeDirection), e.animating || (e.animating = !0, Ce(p, () => {
        !e || e.destroyed || e.transitionEnd();
      }))) : e.updateProgress(m), e.updateActiveIndex(), e.updateSlidesClasses();
    } else if (r.sticky) {
      e.slideToClosest();
      return;
    } else
      s("_freeModeNoMomentumRelease");
    (!r.momentum || E >= l.longSwipesMs) && (s("_freeModeStaticRelease"), e.updateProgress(), e.updateActiveIndex(), e.updateSlidesClasses());
  }
  e.freeMode = {
    onTouchStart: a,
    onTouchMove: u,
    onTouchEnd: d
  };
}, Cn = ({ swiper: e, extendParams: t, on: s }) => {
  t({
    grid: {
      rows: 1,
      fill: "column"
    }
  });
  function n() {
    return e.params.grid;
  }
  let i, a, u, d;
  const o = () => {
    let E = e.params.spaceBetween ?? 0;
    return typeof E == "string" && E.indexOf("%") >= 0 ? E = parseFloat(E.replace("%", "")) / 100 * e.size : typeof E == "string" && (E = parseFloat(E)), E;
  }, p = () => {
    const E = e.params.virtual;
    return !!e.virtual && typeof E == "object" && E !== null && !!E.enabled;
  }, c = (E) => {
    const { slidesPerView: S } = e.params, { rows: g, fill: m } = n(), v = p() ? e.virtual.slides.length : E.length;
    u = Math.floor(v / g), Math.floor(v / g) === v / g ? i = v : i = Math.ceil(v / g) * g, S !== "auto" && m === "row" && (i = Math.max(i, Math.floor(S ?? 1) * g)), a = i / g;
  }, f = () => {
    e.slides && e.slides.forEach((E) => {
      E.swiperSlideGridSet && (E.style.height = "", E.style.setProperty(e.getDirectionLabel("margin-top"), ""));
    });
  }, T = (E, S, g) => {
    const { slidesPerGroup: m } = e.params, v = o(), { rows: y, fill: L } = n(), A = p() ? e.virtual.slides.length : g.length;
    let O, C, $;
    if (L === "row" && (m ?? 1) > 1) {
      const b = m ?? 1, M = Math.floor(E / (b * y)), x = E - y * b * M, I = M === 0 ? b : Math.min(Math.ceil((A - M * y * b) / y), b);
      $ = Math.floor(x / I), C = x - $ * I + M * b, O = C + $ * i / y, S.style.order = String(O);
    } else L === "column" ? (C = Math.floor(E / y), $ = E - C * y, (C > u || C === u && $ === y - 1) && ($ += 1, $ >= y && ($ = 0, C += 1))) : ($ = Math.floor(E / a), C = E - $ * a);
    const _ = S;
    _.row = $, _.column = C, S.style.height = `calc((100% - ${(y - 1) * v}px) / ${y})`, S.style.setProperty(e.getDirectionLabel("margin-top"), $ !== 0 && v ? `${v}px` : ""), _.swiperSlideGridSet = !0;
  }, l = (E, S) => {
    const { centeredSlides: g, roundLengths: m } = e.params, v = o(), { rows: y } = n();
    if (e.virtualSize = (E + v) * i, e.virtualSize = Math.ceil(e.virtualSize / y) - v, e.params.cssMode || e.wrapperEl.style.setProperty(e.getDirectionLabel("width"), `${e.virtualSize + v}px`), g) {
      const L = [];
      for (let A = 0; A < S.length; A += 1) {
        let O = S[A];
        m && (O = Math.floor(O)), S[A] < e.virtualSize + S[0] && L.push(O);
      }
      S.splice(0, S.length), S.push(...L);
    }
  }, r = () => {
    const E = e.params.grid;
    d = !!(E && (E.rows ?? 1) > 1);
  }, h = () => {
    const { params: E, el: S } = e, g = E.grid, m = !!(g && (g.rows ?? 1) > 1);
    d && !m ? (S.classList.remove(`${E.containerModifierClass}grid`, `${E.containerModifierClass}grid-column`), u = 1, e.emitContainerClasses()) : !d && m && (S.classList.add(`${E.containerModifierClass}grid`), g.fill === "column" && S.classList.add(`${E.containerModifierClass}grid-column`), e.emitContainerClasses()), d = m;
  };
  s("init", r), s("update", h), e.grid = {
    initSlides: c,
    unsetSlides: f,
    updateSlide: T,
    updateWrapperSize: l
  };
};
function Ln(e, t) {
  const s = this, { params: n, activeIndex: i, slidesEl: a } = s;
  let u = i;
  n.loop && (u -= s.loopedSlides ?? 0, s.loopDestroy(), s.recalcSlides());
  const d = s.slides.length;
  if (e <= 0) {
    s.prependSlide(t);
    return;
  }
  if (e >= d) {
    s.appendSlide(t);
    return;
  }
  let o = u > e ? u + 1 : u;
  const p = [];
  for (let c = d - 1; c >= e; c -= 1) {
    const f = s.slides[c];
    f && (f.remove(), p.unshift(f));
  }
  if (Array.isArray(t)) {
    for (let c = 0; c < t.length; c += 1) {
      const f = t[c];
      f && a.append(f);
    }
    o = u > e ? u + t.length : u;
  } else
    a.append(t);
  for (let c = 0; c < p.length; c += 1)
    a.append(p[c]);
  s.recalcSlides(), n.loop && s.loopCreate(), (!n.observer || s.isElement) && s.update(), n.loop ? s.slideTo(o + (s.loopedSlides ?? 0), 0, !1) : s.slideTo(o, 0, !1);
}
function Mn(e) {
  const t = this, { params: s, slidesEl: n } = t;
  s.loop && t.loopDestroy();
  const i = (a) => {
    if (typeof a == "string") {
      const u = document.createElement("div");
      oe(u, a);
      const d = u.children[0];
      d && n.append(d), oe(u, "");
    } else
      n.append(a);
  };
  if (Array.isArray(e))
    for (let a = 0; a < e.length; a += 1) {
      const u = e[a];
      u && i(u);
    }
  else
    i(e);
  t.recalcSlides(), s.loop && t.loopCreate(), (!s.observer || t.isElement) && t.update();
}
function In(e) {
  const t = this, { params: s, activeIndex: n, slidesEl: i } = t;
  s.loop && t.loopDestroy();
  let a = n + 1;
  const u = (d) => {
    if (typeof d == "string") {
      const o = document.createElement("div");
      oe(o, d);
      const p = o.children[0];
      p && i.prepend(p), oe(o, "");
    } else
      i.prepend(d);
  };
  if (Array.isArray(e)) {
    for (let d = 0; d < e.length; d += 1) {
      const o = e[d];
      o && u(o);
    }
    a = n + e.length;
  } else
    u(e);
  t.recalcSlides(), s.loop && t.loopCreate(), (!s.observer || t.isElement) && t.update(), t.slideTo(a, 0, !1);
}
function Pn() {
  const e = this, t = [];
  for (let s = 0; s < e.slides.length; s += 1)
    t.push(s);
  e.removeSlide(t);
}
function Rn(e) {
  const t = this, { params: s, activeIndex: n } = t;
  let i = n;
  s.loop && (i -= t.loopedSlides ?? 0, t.loopDestroy());
  let a = i;
  if (Array.isArray(e)) {
    for (let u = 0; u < e.length; u += 1) {
      const d = e[u];
      t.slides[d] && t.slides[d].remove(), d < a && (a -= 1);
    }
    a = Math.max(a, 0);
  } else {
    const u = e;
    t.slides[u] && t.slides[u].remove(), u < a && (a -= 1), a = Math.max(a, 0);
  }
  t.recalcSlides(), s.loop && t.loopCreate(), (!s.observer || t.isElement) && t.update(), s.loop ? t.slideTo(a + (t.loopedSlides ?? 0), 0, !1) : t.slideTo(a, 0, !1);
}
const On = ({ swiper: e }) => {
  Object.assign(e, {
    appendSlide: Mn.bind(e),
    prependSlide: In.bind(e),
    addSlide: Ln.bind(e),
    removeSlide: Rn.bind(e),
    removeAllSlides: Pn.bind(e)
  });
};
function Ae(e) {
  const { effect: t, swiper: s, on: n, setTranslate: i, setTransition: a, overwriteParams: u, perspective: d, recreateShadows: o, getEffectParams: p } = e;
  n("beforeInit", () => {
    if (s.params.effect !== t)
      return;
    s.classNames.push(`${s.params.containerModifierClass}${t}`), d && d() && s.classNames.push(`${s.params.containerModifierClass}3d`);
    const f = u ? u() : {};
    Object.assign(s.params, f), Object.assign(s.originalParams, f);
  }), n("setTranslate _virtualUpdated", () => {
    s.params.effect === t && i();
  }), n("setTransition", (f, T) => {
    s.params.effect === t && a(T);
  }), n("transitionEnd", () => {
    if (s.params.effect === t && o) {
      const f = p ? p() : void 0;
      if (!f || !f.slideShadows)
        return;
      s.slides.forEach((T) => {
        T.querySelectorAll(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").forEach((l) => l.remove());
      }), o();
    }
  });
  let c = !1;
  n("virtualUpdate", () => {
    s.params.effect === t && (s.slides.length || (c = !0), requestAnimationFrame(() => {
      c && s.slides && s.slides.length && (i(), c = !1);
    }));
  });
}
function Ie(e, t) {
  const s = he(t);
  return s !== t && (s.style.backfaceVisibility = "hidden", s.style.setProperty("-webkit-backface-visibility", "hidden")), s;
}
function Me({ swiper: e, duration: t, transformElements: s, allSlides: n }) {
  const { activeIndex: i } = e, a = (u) => {
    if (!u.parentElement)
      return e.slides.find((d) => d.shadowRoot && d.shadowRoot === u.parentNode);
    if ($e(u.parentElement))
      return u.parentElement;
  };
  if (e.params.virtualTranslate && t !== 0) {
    let u = !1, d;
    n ? d = s : d = s.filter((o) => {
      const p = o.classList.contains("swiper-slide-transform") ? a(o) : o;
      return !!p && e.getSlideIndex(p) === i;
    }), d.forEach((o) => {
      Ce(o, () => {
        if (u || !e || e.destroyed)
          return;
        u = !0, e.animating = !1;
        const p = new CustomEvent("transitionend", { bubbles: !0, cancelable: !0 });
        e.wrapperEl.dispatchEvent(p);
      });
    });
  }
}
const wn = ({ swiper: e, extendParams: t, on: s }) => {
  t({
    fadeEffect: {
      crossFade: !1,
      mode: "default"
    }
  });
  let n = 0;
  function i() {
    return e.params.fadeEffect;
  }
  function a() {
    const o = i();
    return o.mode === "default" && o.crossFade ? "cross-fade" : o.mode;
  }
  Ae({
    effect: "fade",
    swiper: e,
    on: s,
    setTranslate: () => {
      const { slides: o } = e, p = i(), c = a(), f = c === "out-in" && n > 0, T = n;
      n = 0;
      const l = [], r = [];
      let h = !1;
      for (let E = 0; E < o.length; E += 1) {
        const S = o[E];
        let m = -(S.swiperSlideOffset ?? 0);
        e.params.virtualTranslate || (m -= e.translate);
        let v = 0;
        e.isHorizontal() || (v = m, m = 0);
        const y = S.progress ?? 0;
        let L;
        c === "cross-fade" ? L = Math.max(1 - Math.abs(y), 0) : c === "out-in" ? L = Math.max(1 - 2 * Math.abs(y), 0) : L = 1 + Math.min(Math.max(y, -1), 0);
        const A = Ie(p, S);
        if (f) {
          const O = parseFloat(A.style.opacity);
          L === 0 && O > 0 && (h = !0), L > 0 && r.push(A), l.push(A);
        }
        A.style.opacity = String(L), A.style.transform = `translate3d(${m}px, ${v}px, 0px)`;
      }
      f && (l.forEach((E) => {
        const S = h && r.includes(E);
        E.style.transitionDuration = `${T / 2}ms`, E.style.transitionDelay = S ? `${T / 2}ms` : "0ms";
      }), Me({
        swiper: e,
        duration: T,
        transformElements: r,
        allSlides: !0
      }));
    },
    setTransition: (o) => {
      const p = a(), c = e.slides.map((f) => he(f));
      if (c.forEach((f) => {
        f.style.transitionDuration = `${o}ms`, p === "out-in" && o === 0 && (f.style.transitionDelay = "");
      }), p === "out-in" && o > 0 && !e.params.cssMode) {
        n = o;
        return;
      }
      Me({ swiper: e, duration: o, transformElements: c, allSlides: !0 });
    },
    overwriteParams: () => ({
      slidesPerView: 1,
      slidesPerGroup: 1,
      watchSlidesProgress: !0,
      spaceBetween: 0,
      virtualTranslate: !e.params.cssMode
    })
  });
}, Dn = ({ swiper: e, extendParams: t, on: s }) => {
  t({
    cubeEffect: {
      slideShadows: !0,
      shadow: !0,
      shadowOffset: 20,
      shadowScale: 0.94
    }
  });
  function n() {
    return e.params.cubeEffect;
  }
  const i = (o, p, c) => {
    let f = c ? o.querySelector(".swiper-slide-shadow-left") : o.querySelector(".swiper-slide-shadow-top"), T = c ? o.querySelector(".swiper-slide-shadow-right") : o.querySelector(".swiper-slide-shadow-bottom");
    f || (f = ie("div", `swiper-slide-shadow-cube swiper-slide-shadow-${c ? "left" : "top"}`.split(" ")), o.append(f)), T || (T = ie("div", `swiper-slide-shadow-cube swiper-slide-shadow-${c ? "right" : "bottom"}`.split(" ")), o.append(T)), f && (f.style.opacity = String(Math.max(-p, 0))), T && (T.style.opacity = String(Math.max(p, 0)));
  };
  Ae({
    effect: "cube",
    swiper: e,
    on: s,
    setTranslate: () => {
      const { el: o, wrapperEl: p, slides: c, width: f, height: T, rtlTranslate: l, size: r } = e, h = ke(e), E = n(), S = e.isHorizontal(), g = !!(e.virtual && e.params.virtual?.enabled);
      let m = 0, v = null;
      E.shadow && (S ? (v = e.wrapperEl.querySelector(".swiper-cube-shadow"), v || (v = ie("div", "swiper-cube-shadow"), e.wrapperEl.append(v)), v.style.height = `${f}px`) : (v = o.querySelector(".swiper-cube-shadow"), v || (v = ie("div", "swiper-cube-shadow"), o.append(v))));
      for (let y = 0; y < c.length; y += 1) {
        const L = c[y];
        let A = y;
        g && (A = parseInt(L.getAttribute("data-swiper-slide-index") ?? "0", 10));
        let O = A * 90, C = Math.floor(O / 360);
        l && (O = -O, C = Math.floor(-O / 360));
        const $ = Math.max(Math.min(L.progress ?? 0, 1), -1);
        let _ = 0, b = 0, M = 0;
        A % 4 === 0 ? (_ = -C * 4 * r, M = 0) : (A - 1) % 4 === 0 ? (_ = 0, M = -C * 4 * r) : (A - 2) % 4 === 0 ? (_ = r + C * 4 * r, M = r) : (A - 3) % 4 === 0 && (_ = -r, M = 3 * r + r * 4 * C), l && (_ = -_), S || (b = _, _ = 0);
        const x = `rotateX(${h(S ? 0 : -O)}deg) rotateY(${h(S ? O : 0)}deg) translate3d(${_}px, ${b}px, ${M}px)`;
        $ <= 1 && $ > -1 && (m = A * 90 + $ * 90, l && (m = -A * 90 - $ * 90)), L.style.transform = x, E.slideShadows && i(L, $, S);
      }
      if (p.style.transformOrigin = `50% 50% -${r / 2}px`, p.style.setProperty("-webkit-transform-origin", `50% 50% -${r / 2}px`), E.shadow && v)
        if (S)
          v.style.transform = `translate3d(0px, ${f / 2 + E.shadowOffset}px, ${-f / 2}px) rotateX(89.99deg) rotateZ(0deg) scale(${E.shadowScale})`;
        else {
          const y = Math.abs(m) - Math.floor(Math.abs(m) / 90) * 90, L = 1.5 - (Math.sin(y * 2 * Math.PI / 360) / 2 + Math.cos(y * 2 * Math.PI / 360) / 2), A = E.shadowScale, O = E.shadowScale / L, C = E.shadowOffset;
          v.style.transform = `scale3d(${A}, 1, ${O}) translate3d(0px, ${T / 2 + C}px, ${-T / 2 / O}px) rotateX(-89.99deg)`;
        }
      p.style.transform = `translate3d(0px,0,0px) rotateX(${h(e.isHorizontal() ? 0 : m)}deg) rotateY(${h(e.isHorizontal() ? -m : 0)}deg)`, p.style.setProperty("--swiper-cube-translate-z", "0px");
    },
    setTransition: (o) => {
      const { el: p, slides: c } = e;
      if (c.forEach((f) => {
        f.style.transitionDuration = `${o}ms`, f.querySelectorAll(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").forEach((T) => {
          T.style.transitionDuration = `${o}ms`;
        });
      }), e.params.cubeEffect?.shadow && !e.isHorizontal()) {
        const f = p.querySelector(".swiper-cube-shadow");
        f && (f.style.transitionDuration = `${o}ms`);
      }
    },
    recreateShadows: () => {
      const o = e.isHorizontal();
      e.slides.forEach((p) => {
        const c = Math.max(Math.min(p.progress ?? 0, 1), -1);
        i(p, c, o);
      });
    },
    getEffectParams: () => e.params.cubeEffect,
    perspective: () => !0,
    overwriteParams: () => ({
      slidesPerView: 1,
      slidesPerGroup: 1,
      watchSlidesProgress: !0,
      resistanceRatio: 0,
      spaceBetween: 0,
      centeredSlides: !1,
      virtualTranslate: !0
    })
  });
};
function ye(e, t, s) {
  const n = `swiper-slide-shadow${s ? `-${s}` : ""}${e ? ` swiper-slide-shadow-${e}` : ""}`, i = he(t), a = `.${n.split(" ").join(".")}`, u = i.querySelector(a);
  if (u)
    return u;
  const d = ie("div", n.split(" "));
  return i.append(d), d;
}
const Nn = ({ swiper: e, extendParams: t, on: s }) => {
  t({
    flipEffect: {
      slideShadows: !0,
      limitRotation: !0
    }
  });
  function n() {
    return e.params.flipEffect;
  }
  const i = (o, p) => {
    let c = e.isHorizontal() ? o.querySelector(".swiper-slide-shadow-left") : o.querySelector(".swiper-slide-shadow-top"), f = e.isHorizontal() ? o.querySelector(".swiper-slide-shadow-right") : o.querySelector(".swiper-slide-shadow-bottom");
    c || (c = ye("flip", o, e.isHorizontal() ? "left" : "top")), f || (f = ye("flip", o, e.isHorizontal() ? "right" : "bottom")), c && (c.style.opacity = String(Math.max(-p, 0))), f && (f.style.opacity = String(Math.max(p, 0)));
  };
  Ae({
    effect: "flip",
    swiper: e,
    on: s,
    setTranslate: () => {
      const { slides: o, rtlTranslate: p } = e, c = n(), f = ke(e);
      for (let T = 0; T < o.length; T += 1) {
        const l = o[T];
        let r = l.progress ?? 0;
        c.limitRotation && (r = Math.max(Math.min(r, 1), -1));
        const h = l.swiperSlideOffset ?? 0;
        let S = -180 * r, g = 0, m = e.params.cssMode ? -h - e.translate : -h, v = 0;
        e.isHorizontal() ? p && (S = -S) : (v = m, m = 0, g = -S, S = 0), l.style.zIndex = String(-Math.abs(Math.round(r)) + o.length), c.slideShadows && i(l, r);
        const y = `translate3d(${m}px, ${v}px, 0px) rotateX(${f(g)}deg) rotateY(${f(S)}deg)`, L = Ie(c, l);
        L.style.transform = y;
      }
    },
    setTransition: (o) => {
      const p = e.slides.map((c) => he(c));
      p.forEach((c) => {
        c.style.transitionDuration = `${o}ms`, c.querySelectorAll(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").forEach((f) => {
          f.style.transitionDuration = `${o}ms`;
        });
      }), Me({ swiper: e, duration: o, transformElements: p });
    },
    recreateShadows: () => {
      const o = n();
      e.slides.forEach((p) => {
        let c = p.progress ?? 0;
        o.limitRotation && (c = Math.max(Math.min(c, 1), -1)), i(p, c);
      });
    },
    getEffectParams: () => e.params.flipEffect,
    perspective: () => !0,
    overwriteParams: () => ({
      slidesPerView: 1,
      slidesPerGroup: 1,
      watchSlidesProgress: !0,
      spaceBetween: 0,
      virtualTranslate: !e.params.cssMode
    })
  });
}, zn = ({ swiper: e, extendParams: t, on: s }) => {
  t({
    coverflowEffect: {
      rotate: 50,
      stretch: 0,
      depth: 100,
      scale: 1,
      modifier: 1,
      slideShadows: !0
    }
  });
  function n() {
    return e.params.coverflowEffect;
  }
  Ae({
    effect: "coverflow",
    swiper: e,
    on: s,
    setTranslate: () => {
      const { width: u, height: d, slides: o, slidesSizesGrid: p } = e, c = n(), f = e.isHorizontal(), T = e.translate, l = f ? -T + u / 2 : -T + d / 2, r = f ? c.rotate : -c.rotate, h = c.depth, E = ke(e);
      for (let S = 0, g = o.length; S < g; S += 1) {
        const m = o[S], v = p[S], y = m.swiperSlideOffset ?? 0, L = (l - y - v / 2) / v, A = typeof c.modifier == "function" ? c.modifier(L) : L * c.modifier;
        let O = f ? r * A : 0, C = f ? 0 : r * A, $ = -h * Math.abs(A), _ = typeof c.stretch == "string" && c.stretch.indexOf("%") !== -1 ? parseFloat(c.stretch) / 100 * v : c.stretch, b = f ? 0 : _ * A, M = f ? _ * A : 0, x = 1 - (1 - c.scale) * Math.abs(A);
        Math.abs(M) < 1e-3 && (M = 0), Math.abs(b) < 1e-3 && (b = 0), Math.abs($) < 1e-3 && ($ = 0), Math.abs(O) < 1e-3 && (O = 0), Math.abs(C) < 1e-3 && (C = 0), Math.abs(x) < 1e-3 && (x = 0);
        const I = `translate3d(${M}px,${b}px,${$}px)  rotateX(${E(C)}deg) rotateY(${E(O)}deg) scale(${x})`, k = Ie(c, m);
        if (k.style.transform = I, m.style.zIndex = String(-Math.abs(Math.round(A)) + 1), c.slideShadows) {
          let V = f ? m.querySelector(".swiper-slide-shadow-left") : m.querySelector(".swiper-slide-shadow-top"), j = f ? m.querySelector(".swiper-slide-shadow-right") : m.querySelector(".swiper-slide-shadow-bottom");
          V || (V = ye("coverflow", m, f ? "left" : "top")), j || (j = ye("coverflow", m, f ? "right" : "bottom")), V && (V.style.opacity = String(A > 0 ? A : 0)), j && (j.style.opacity = String(-A > 0 ? -A : 0));
        }
      }
    },
    setTransition: (u) => {
      e.slides.map((o) => he(o)).forEach((o) => {
        o.style.transitionDuration = `${u}ms`, o.querySelectorAll(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").forEach((p) => {
          p.style.transitionDuration = `${u}ms`;
        });
      });
    },
    perspective: () => !0,
    overwriteParams: () => ({
      watchSlidesProgress: !0
    })
  });
}, $n = ({ swiper: e, extendParams: t, on: s }) => {
  t({
    creativeEffect: {
      limitProgress: 1,
      shadowPerProgress: !1,
      progressMultiplier: 1,
      perspective: !0,
      prev: {
        translate: [0, 0, 0],
        rotate: [0, 0, 0],
        opacity: 1,
        scale: 1
      },
      next: {
        translate: [0, 0, 0],
        rotate: [0, 0, 0],
        opacity: 1,
        scale: 1
      }
    }
  });
  function n() {
    return e.params.creativeEffect;
  }
  const i = (d) => typeof d == "string" ? d : `${d}px`;
  Ae({
    effect: "creative",
    swiper: e,
    on: s,
    setTranslate: () => {
      const { slides: d, wrapperEl: o, slidesSizesGrid: p } = e, c = n(), { progressMultiplier: f } = c, T = e.params.centeredSlides, l = ke(e);
      if (T) {
        const r = p[0] / 2 - (e.params.slidesOffsetBefore ?? 0);
        o.style.transform = `translateX(calc(50% - ${r}px))`;
      }
      for (let r = 0; r < d.length; r += 1) {
        const h = d[r], E = h.progress ?? 0, S = Math.min(Math.max(E, -c.limitProgress), c.limitProgress);
        let g = S;
        T || (g = Math.min(Math.max(h.originalProgress ?? 0, -c.limitProgress), c.limitProgress));
        const m = h.swiperSlideOffset ?? 0, v = [
          e.params.cssMode ? -m - e.translate : -m,
          0,
          0
        ], y = [0, 0, 0];
        let L = !1;
        e.isHorizontal() || (v[1] = v[0], v[0] = 0);
        let A = {
          translate: [0, 0, 0],
          rotate: [0, 0, 0],
          scale: 1,
          opacity: 1
        };
        S < 0 ? (A = c.next, L = !0) : S > 0 && (A = c.prev, L = !0), v.forEach((x, I) => {
          v[I] = `calc(${x}px + (${i(A.translate[I])} * ${Math.abs(S * f)}))`;
        }), y.forEach((x, I) => {
          y[I] = A.rotate[I] * Math.abs(S * f);
        }), h.style.zIndex = String(-Math.abs(Math.round(E)) + d.length);
        const O = v.join(", "), C = `rotateX(${l(y[0])}deg) rotateY(${l(y[1])}deg) rotateZ(${l(y[2])}deg)`, $ = g < 0 ? `scale(${1 + (1 - A.scale) * g * f})` : `scale(${1 - (1 - A.scale) * g * f})`, _ = g < 0 ? 1 + (1 - A.opacity) * g * f : 1 - (1 - A.opacity) * g * f, b = `translate3d(${O}) ${C} ${$}`;
        if (L && A.shadow || !L) {
          let x = h.querySelector(".swiper-slide-shadow");
          if (!x && A.shadow && (x = ye("creative", h)), x) {
            const I = c.shadowPerProgress ? S * (1 / c.limitProgress) : S;
            x.style.opacity = String(Math.min(Math.max(Math.abs(I), 0), 1));
          }
        }
        const M = Ie(c, h);
        M.style.transform = b, M.style.opacity = String(_), A.origin && (M.style.transformOrigin = A.origin);
      }
    },
    setTransition: (d) => {
      const o = e.slides.map((p) => he(p));
      o.forEach((p) => {
        p.style.transitionDuration = `${d}ms`, p.querySelectorAll(".swiper-slide-shadow").forEach((c) => {
          c.style.transitionDuration = `${d}ms`;
        });
      }), Me({ swiper: e, duration: d, transformElements: o, allSlides: !0 });
    },
    perspective: () => n().perspective,
    overwriteParams: () => ({
      watchSlidesProgress: !0,
      virtualTranslate: !e.params.cssMode
    })
  });
}, kn = ({ swiper: e, extendParams: t, on: s }) => {
  t({
    cardsEffect: {
      slideShadows: !0,
      rotate: !0,
      perSlideRotate: 2,
      perSlideOffset: 8
    }
  });
  function n() {
    return e.params.cardsEffect;
  }
  Ae({
    effect: "cards",
    swiper: e,
    on: s,
    setTranslate: () => {
      const { slides: u, activeIndex: d, rtlTranslate: o } = e, p = n(), { startTranslate: c, isTouched: f } = e.touchEventsData, T = o ? -e.translate : e.translate;
      for (let l = 0; l < u.length; l += 1) {
        const r = u[l], h = r.progress ?? 0, E = Math.min(Math.max(h, -4), 4);
        let S = r.swiperSlideOffset ?? 0;
        e.params.centeredSlides && !e.params.cssMode && (e.wrapperEl.style.transform = `translateX(${e.minTranslate()}px)`), e.params.centeredSlides && e.params.cssMode && (S -= u[0].swiperSlideOffset ?? 0);
        let g = e.params.cssMode ? -S - e.translate : -S, m = 0;
        const v = -100 * Math.abs(E);
        let y = 1, L = -p.perSlideRotate * E, A = p.perSlideOffset - Math.abs(E) * 0.75;
        const O = e.virtual && e.params.virtual?.enabled ? e.virtual.from + l : l, C = (O === d || O === d - 1) && E > 0 && E < 1 && (f || e.params.cssMode) && (T ?? 0) < (c ?? 0), $ = (O === d || O === d + 1) && E < 0 && E > -1 && (f || e.params.cssMode) && (T ?? 0) > (c ?? 0);
        if (C || $) {
          const x = (1 - Math.abs((Math.abs(E) - 0.5) / 0.5)) ** 0.5;
          L += -28 * E * x, y += -0.5 * x, A += 96 * x, m = `${(p.rotate || e.isHorizontal() ? -25 : 0) * x * Math.abs(E)}%`;
        }
        if (E < 0 ? g = `calc(${g}px ${o ? "-" : "+"} (${A * Math.abs(E)}%))` : E > 0 ? g = `calc(${g}px ${o ? "-" : "+"} (${-A * Math.abs(E)}%))` : g = `${g}px`, !e.isHorizontal()) {
          const x = m;
          m = g, g = x;
        }
        const _ = E < 0 ? `${1 + (1 - y) * E}` : `${1 - (1 - y) * E}`, b = `
        translate3d(${g}, ${m}, ${v}px)
        rotateZ(${p.rotate ? o ? -L : L : 0}deg)
        scale(${_})
      `;
        if (p.slideShadows) {
          let x = r.querySelector(".swiper-slide-shadow");
          x || (x = ye("cards", r)), x && (x.style.opacity = String(Math.min(Math.max((Math.abs(E) - 0.5) / 0.5, 0), 1)));
        }
        r.style.zIndex = String(-Math.abs(Math.round(h)) + u.length);
        const M = Ie(p, r);
        M.style.transform = b;
      }
    },
    setTransition: (u) => {
      const d = e.slides.map((o) => he(o));
      d.forEach((o) => {
        o.style.transitionDuration = `${u}ms`, o.querySelectorAll(".swiper-slide-shadow").forEach((p) => {
          p.style.transitionDuration = `${u}ms`;
        });
      }), Me({ swiper: e, duration: u, transformElements: d });
    },
    perspective: () => !0,
    overwriteParams: () => ({
      _loopSwapReset: !1,
      watchSlidesProgress: !0,
      loopAdditionalSlides: n().rotate ? 3 : 2,
      centeredSlides: !0,
      virtualTranslate: !e.params.cssMode
    })
  });
}, Gn = [
  dn,
  cn,
  fn,
  un,
  hn,
  gn,
  Tn,
  vn,
  En,
  Sn,
  yn,
  bn,
  An,
  _n,
  xn,
  Cn,
  On,
  wn,
  Dn,
  Nn,
  zn,
  $n,
  kn
];
te.use(Gn);
function Pt(e) {
  return e?.getAttribute("class")?.trim() || void 0;
}
function Bn(e, t) {
  if (!e.classList || !t.classList) return "";
  const s = Array.from(e.classList || []), n = Array.from(t.classList || []), i = s.filter((a) => a && !n.includes(a));
  return i.length > 0 ? i.join(" ") : "";
}
function F(e, t, s) {
  const n = e.getAttribute(t)?.trim();
  if (!(!n || n === s))
    return n;
}
function Rt(e, t, s) {
  const n = e.getAttribute(t)?.trim();
  if (!n) return;
  if (n.toLowerCase() === "auto") return "auto";
  const i = Number(n);
  if (!(isNaN(i) || i === s))
    return i;
}
function be(e, t, s) {
  const n = e.getAttribute(t)?.trim();
  if (!(!n || n === s))
    return n;
}
function Y(e, t, s) {
  const n = e.getAttribute(t)?.trim();
  if (!n) return;
  const i = Number(n);
  if (!(isNaN(i) || i === s))
    return i;
}
function D(e, t, s) {
  const n = e.getAttribute(t)?.trim()?.toLowerCase();
  if (n) {
    if (n === "true") return s === !0 ? void 0 : !0;
    if (n === "false") return s === !1 ? void 0 : !1;
  }
}
function ht(e) {
  if (typeof e != "object" || e === null) return !1;
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
}
function Ot(e) {
  if (!ht(e)) return e;
  const t = e;
  for (const s in t) {
    const n = t[s];
    n == null ? delete t[s] : ht(n) && (Ot(n), Object.keys(n).length === 0 && delete t[s]);
  }
  return e;
}
function wt(e, t) {
  return e.find((s) => s.name?.toLowerCase() === t?.toLowerCase());
}
function Hn(e, t, s) {
  const n = wt(e, t);
  return n ? n.swiper ? n : (console.error(`[MANIPULATION] Invalid Swiper instance in Waterfall "${t}"`), null) : (console.warn(`[MANIPULATION] No Waterfall found with name: "${t}"`, s), null);
}
function Fn(e, t, s) {
  const n = e.filter((i) => i.name?.toLowerCase() === t?.toLowerCase()).map((i) => i.swiper);
  return s && console.log(`📊 Found ${n.length} matching waterfall(s) for "${t}"`), n;
}
function Vn() {
  document.querySelectorAll('[wtf-instance] .swiper-wrapper[role="list"]').forEach((e) => {
    e.removeAttribute("role");
  });
}
const ce = "wtf-instance", Wn = "wtf-debug-mode", Yn = "wtf-a11y-container-message", Xn = "wtf-a11y-container-role", Un = "wtf-a11y-container-role-description-message", qn = "wtf-a11y-enabled", jn = "wtf-a11y-first-slide-message", Kn = "wtf-a11y-id", Zn = "wtf-a11y-item-role-description-message", Qn = "wtf-a11y-last-slide-message", Jn = "wtf-a11y-next-slide-message", ei = "wtf-a11y-notification-class", ti = "wtf-a11y-pagination-bullet-message", si = "wtf-a11y-prev-slide-message", ni = "wtf-a11y-scroll-on-focus", ii = "wtf-a11y-slide-label-message", ai = "wtf-a11y-slide-role", ri = ["mobile", "mobile-large", "tablet", "desktop", "desktop-small", "desktop-large"], oi = (e, t) => `${e}-${t}`, et = "wtf-controller-control", li = "wtf-controller-by", di = "wtf-controller-inverse", ci = "wtf-fade-effect-mode", fi = "wtf-coverflow-effect-depth", ui = "wtf-coverflow-effect-modifier", pi = "wtf-coverflow-effect-rotate", mi = "wtf-coverflow-effect-scale", hi = "wtf-coverflow-effect-slide-shadows", gi = "wtf-coverflow-effect-stretch", Ti = "wtf-flip-effect-limit-rotation", vi = "wtf-flip-effect-slide-shadows", Ei = "wtf-cube-effect-shadow", Si = "wtf-cube-effect-shadow-offset", yi = "wtf-cube-effect-shadow-scale", bi = "wtf-cube-effect-slide-shadows", Ai = "wtf-cards-effect-per-slide-offset", _i = "wtf-cards-effect-per-slide-rotate", xi = "wtf-cards-effect-rotate", Ci = "wtf-cards-effect-slide-shadows", Li = "wtf-allow-slide-next", Mi = "wtf-allow-slide-prev", Ii = "wtf-allow-touch-move", Pi = "wtf-auto-height", Ri = "wtf-breakpoints-base", Oi = "wtf-center-insufficient-slides", Dt = "wtf-centered-slides", wi = "wtf-centered-slides-bounds", Di = "wtf-container-modifier-class", Ni = "wtf-create-elements", zi = "wtf-css-mode", $i = "wtf-direction", ki = "wtf-edge-swipe-detection", Gi = "wtf-edge-swipe-threshold", Bi = "wtf-effect", Hi = "wtf-enabled", Fi = "wtf-events-prefix", Vi = "wtf-focusable-elements", Wi = "wtf-follow-finger", Yi = "wtf-grab-cursor", Xi = "wtf-height", Ui = "wtf-init", qi = "wtf-initial-slide", ji = "wtf-lazy-preload-prev-next", Ki = "wtf-lazy-preloader-class", Zi = "wtf-long-swipes", Qi = "wtf-long-swipes-ms", Ji = "wtf-long-swipes-ratio", gt = "wtf-loop", ea = "wtf-loop-add-blank-slides", ta = "wtf-loop-additional-slides", sa = "wtf-loop-prevents-sliding", na = "wtf-max-backface-hidden-slides", ia = "wtf-nested", aa = "wtf-no-swiping", ra = "wtf-no-swiping-class", oa = "wtf-no-swiping-selector", la = "wtf-normalize-slide-index", da = "wtf-observe-parents", ca = "wtf-observe-slide-children", fa = "wtf-observer", ua = "wtf-one-way-movement", pa = "wtf-passive-listeners", ma = "wtf-prevent-clicks", ha = "wtf-prevent-clicks-propagation", ga = "wtf-prevent-interaction-on-transition", Ta = "wtf-resistance", va = "wtf-resistance-ratio", Ea = "wtf-resize-observer", Tt = "wtf-rewind", Sa = "wtf-round-lengths", ya = "wtf-run-callbacks-on-init", ba = "wtf-set-wrapper-size", Aa = "wtf-short-swipes", _a = "wtf-simulate-touch", xa = "wtf-slide-active-class", Ca = "wtf-slide-class", La = "wtf-slide-blank-class", Ma = "wtf-slide-fully-visible-class", Ia = "wtf-slide-next-class", Pa = "wtf-slide-prev-class", Ra = "wtf-slide-to-clicked-slide", Oa = "wtf-slide-visible-class", wa = "wtf-slides-offset-after", Da = "wtf-slides-offset-before", Nt = "wtf-slides-per-group", Na = "wtf-slides-per-group-auto", za = "wtf-slides-per-group-skip", zt = "wtf-slides-per-view", $t = "wtf-space-between", $a = "wtf-speed", ka = "wtf-swipe-handler", Ga = "wtf-swiper-element-node-name", Ba = "wtf-threshold", Ha = "wtf-touch-angle", Fa = "wtf-touch-events-target", Va = "wtf-touch-move-stop-propagation", Wa = "wtf-touch-ratio", Ya = "wtf-touch-release-on-edges", Xa = "wtf-touch-start-force-prevent-default", Ua = "wtf-touch-start-prevent-default", qa = "wtf-unique-nav-elements", ja = "wtf-update-on-window-resize", Ka = "wtf-url", Za = "wtf-user-agent", Qa = "wtf-virtual-translate", Ja = "wtf-watch-overflow", er = "wtf-watch-slides-progress", tr = "wtf-width", sr = "wtf-wrapper-class", nr = "wtf-hash-navigation-replace-state", ir = "wtf-hash-navigation-watch-state", ar = "wtf-history-keep-query", rr = "wtf-history-key", or = "wtf-history-replace-state", lr = "wtf-history-root", dr = "wtf-keyboard-enabled", cr = "wtf-keyboard-only-in-viewport", fr = "wtf-keyboard-page-up-down", ur = "wtf-mousewheel-enabled", pr = "wtf-mousewheel-events-target", mr = "wtf-mousewheel-force-to-axis", hr = "wtf-mousewheel-invert", gr = "wtf-mousewheel-no-mousewheel-class", Tr = "wtf-mousewheel-release-on-edges", vr = "wtf-mousewheel-sensitivity", Er = "wtf-mousewheel-threshold-delta", Sr = "wtf-mousewheel-threshold-time", yr = "wtf-grid-rows", br = "wtf-grid-fill", Ar = "wtf-navigation-disabled-class", _r = "wtf-navigation-enabled", xr = "wtf-navigation-hidden-class", Cr = "wtf-navigation-hide-on-click", Lr = "wtf-navigation-lock-class", Mr = "wtf-navigation-navigation-disabled-class", Ir = "wtf-pagination-type", Pr = "wtf-pagination-clickable", Rr = "wtf-pagination-clickable-class", Or = "wtf-pagination-current-class", wr = "wtf-pagination-dynamic-bullets", Dr = "wtf-pagination-dynamic-main-bullets", Nr = "wtf-pagination-enabled", zr = "wtf-pagination-hidden-class", $r = "wtf-pagination-hide-on-click", kr = "wtf-pagination-horizontal-class", Gr = "wtf-pagination-lock-class", Br = "wtf-pagination-modifier-class", Hr = "wtf-pagination-pagination-disabled-class", Fr = "wtf-pagination-progressbar-fill-class", Vr = "wtf-pagination-progressbar-opposite", Wr = "wtf-pagination-progressbar-opposite-class", Yr = "wtf-pagination-total-class", Xr = "wtf-pagination-vertical-class", kt = "wtf-autoplay", Gt = "wtf-smooth-autoplay", Ur = "wtf-autoplay-delay", qr = "wtf-autoplay-disable-on-interaction", jr = "wtf-autoplay-reverse-direction", Bt = "wtf-autoplay-pause-on-mouse-enter", Kr = "wtf-autoplay-stop-on-last-slide", Zr = "wtf-autoplay-wait-for-transition", Qr = "wtf-autoplay-control-enabled", Jr = "wtf-autoplay-control-default-state", eo = "wtf-free-mode-enabled", to = "wtf-free-mode-minimum-velocity", so = "wtf-free-mode-momentum", no = "wtf-free-mode-momentum-bounce", io = "wtf-free-mode-momentum-bounce-ratio", ao = "wtf-free-mode-momentum-ratio", ro = "wtf-free-mode-momentum-velocity-ratio", oo = "wtf-free-mode-sticky", lo = "wtf-scrollbar-drag-size", co = "wtf-scrollbar-draggable", fo = "wtf-scrollbar-enabled", uo = "wtf-scrollbar-hide", po = "wtf-scrollbar-horizontal-class", mo = "wtf-scrollbar-lock-class", ho = "wtf-scrollbar-scrollbar-disabled-class", go = "wtf-scrollbar-vertical-class", To = "wtf-scrollbar-snap-on-release", tt = "wtf-thumbs-swiper", vo = "wtf-thumbs-auto-scroll-offset", Eo = "wtf-thumbs-multiple-active-thumbs", So = "wtf-thumbs-slide-thumb-active-class", yo = "wtf-thumbs-thumbs-container-class", bo = "wtf-add-slide", vt = "wtf-add-index", Ao = "wtf-append-slide", _o = "wtf-prepend-slide", xo = "wtf-remove-slide", Et = "wtf-remove-index", Co = "wtf-zoom-container-class", Lo = "wtf-zoom-limit-to-original-size", Mo = "wtf-zoom-max-ratio", Io = "wtf-zoom-min-ratio", Po = "wtf-zoom-pan-on-mouse-move", Ro = "wtf-zoom-toggle", Oo = "wtf-zoom-zoomed-slide-class", wo = "wtf-parallax-enabled", bl = "data-swiper-parallax", Al = "data-swiper-parallax-x", _l = "data-swiper-parallax-y", xl = "data-swiper-parallax-scale", Cl = "data-swiper-parallax-opacity", Ll = "data-swiper-parallax-rotate", Ml = "data-swiper-parallax-duration", Do = "wtf-callback-slide-change", ae = "wtf-el", No = "pagination", st = "pagination-bullet", nt = "pagination-bullet-active", zo = "navigation-next", $o = "navigation-prev", ko = "scrollbar", Go = "scrollbar-drag", Bo = "slide-count", Ho = "autoplay-control", Fo = "autoplay-control-pause", Vo = "autoplay-control-play";
function Wo(e, t, s) {
  e.allowSlideNext = D(t, Li, !0), e.allowSlidePrev = D(t, Mi, !0), e.navigation = {
    disabledClass: F(t, Ar, "swiper-button-disabled"),
    enabled: D(t, _r),
    hiddenClass: F(t, xr, "swiper-button-hidden"),
    hideOnClick: D(t, Cr, !1),
    lockClass: F(t, Lr, "swiper-button-lock"),
    navigationDisabledClass: F(t, Mr, "swiper-navigation-disabled"),
    nextEl: `[${ce}='${s}'] [${ae}=${zo}]`,
    prevEl: `[${ce}='${s}'] [${ae}=${$o}]`
  };
}
const Yo = [
  { key: "slidesPerView", attr: zt, parse: Rt, swiperDefault: 1 },
  { key: "slidesPerGroup", attr: Nt, parse: Y, swiperDefault: 1 },
  { key: "spaceBetween", attr: $t, parse: Y, swiperDefault: 0 },
  { key: "centeredSlides", attr: Dt, parse: D, swiperDefault: !1 }
], Xo = [
  { minWidth: 0, cascade: ["mobile", "mobile-large", "tablet"] },
  // Mobile portrait: 479px and below
  { minWidth: 480, cascade: ["mobile-large", "tablet"] },
  // Mobile landscape: 480px - 767px
  { minWidth: 768, cascade: ["tablet"] },
  // Tablet: 768px - 991px
  { minWidth: 992, cascade: ["desktop"] },
  // Desktop: 992px - 1279px
  { minWidth: 1280, cascade: ["desktop-small", "desktop"] },
  // 1280px - 1439px
  { minWidth: 1440, cascade: ["desktop-large", "desktop-small", "desktop"] }
  // 1440px and up
];
function Uo(e, t) {
  e.breakpointsBase = F(t, Ri, "window");
  const s = {};
  Yo.forEach(({ key: n, attr: i, parse: a, swiperDefault: u }) => {
    const d = {};
    if (ri.forEach((p) => {
      const c = a(t, oi(i, p));
      c !== void 0 && (d[p] = c);
    }), Object.keys(d).length === 0) return;
    const o = a(t, i) ?? u;
    Xo.forEach(({ minWidth: p, cascade: c }) => {
      const f = c.find((T) => d[T] !== void 0);
      s[p] = { ...s[p], [n]: f ? d[f] : o };
    });
  }), e.breakpoints = s;
}
function qo(e, t) {
  if (!t) return;
  if (!e) {
    console.warn(
      `[PAGINATION] "${nt}" needs a "${st}" beside it to tell the active class apart from a bullet's ordinary classes. Ignoring it.`,
      t
    );
    return;
  }
  const s = Bn(t, e);
  if (s) {
    if (s.includes(" ")) {
      console.warn(
        `[PAGINATION] "${nt}" adds more than one class ("${s}") on top of "${st}", and only one is supported. Ignoring it - give the active element exactly one class the resting one does not have.`,
        t
      );
      return;
    }
    return s;
  }
}
function jo(e) {
  const t = e, s = t.__waterfallBulletDonation;
  if (s) return s;
  const n = e.querySelector(`[${ae}=${st}]`), i = e.querySelector(`[${ae}=${nt}]`), a = {
    bulletClass: Pt(n),
    bulletActiveClass: qo(n, i),
    bulletElement: n?.tagName?.toLowerCase()
  };
  return t.__waterfallBulletDonation = a, a;
}
function Ko(e, t) {
  const s = t.querySelector(`[${ae}=${No}]`);
  if (!s) return;
  const n = F(t, Ir), i = jo(t);
  e.pagination = {
    bulletActiveClass: i.bulletActiveClass,
    bulletClass: i.bulletClass,
    bulletElement: i.bulletElement || "span",
    clickable: D(t, Pr, !1),
    clickableClass: F(t, Rr, "swiper-pagination-clickable"),
    currentClass: F(t, Or, "swiper-pagination-current"),
    dynamicBullets: D(t, wr, !1),
    dynamicMainBullets: Y(t, Dr, 1),
    el: s || null,
    enabled: D(t, Nr),
    hiddenClass: F(t, zr, "swiper-pagination-hidden"),
    hideOnClick: D(t, $r, !0),
    horizontalClass: F(t, kr, "swiper-pagination-horizontal"),
    lockClass: F(t, Gr, "swiper-pagination-lock"),
    modifierClass: F(t, Br, "swiper-pagination-"),
    paginationDisabledClass: F(
      t,
      Hr,
      "swiper-pagination-disabled"
    ),
    progressbarFillClass: F(
      t,
      Fr,
      "swiper-pagination-progressbar-fill"
    ),
    progressbarOpposite: D(t, Vr, !1),
    progressbarOppositeClass: F(
      t,
      Wr,
      "swiper-pagination-progressbar-opposite"
    ),
    renderBullet: a(),
    totalClass: F(t, Yr, "swiper-pagination-total"),
    type: u(),
    verticalClass: F(t, Xr, "swiper-pagination-vertical")
  };
  function a() {
    if (n === "numberBullets")
      return (d, o) => `<span class="${o}">${d + 1}</span>`;
    if (n === "bullets")
      return (d, o) => `<span class="${o}"></span>`;
  }
  function u() {
    return n === "numberBullets" || n === "bullets" ? "bullets" : n === "fraction" ? "fraction" : n === "progressbar" ? "progressbar" : n === "custom" ? "custom" : "bullets";
  }
}
function Zo(e, t) {
  const s = t.querySelector(`[${ae}=${ko}]`);
  if (!s) return;
  const n = s.querySelector(`[${ae}=${Go}]`);
  e.scrollbar = {
    dragClass: Pt(n),
    dragSize: be(t, lo, "auto"),
    draggable: D(t, co, !1),
    el: s || null,
    enabled: D(t, fo),
    hide: D(t, uo, !0),
    horizontalClass: F(t, po, "swiper-scrollbar-horizontal"),
    lockClass: F(t, mo, "swiper-scrollbar-lock"),
    scrollbarDisabledClass: F(t, ho, "swiper-scrollbar-disabled"),
    snapOnRelease: D(t, To, !0),
    // NOTE doc says false but actually true
    verticalClass: F(t, go, "swiper-scrollbar-vertical")
  };
}
function Qo(e, t) {
  const s = D(t, gt, !1), n = D(t, Tt, !1);
  s && n && console.warn(
    `[PLAYBACK] "${gt}" and "${Tt}" cannot both be true. Using loop and ignoring rewind.`,
    t
  ), e.loop = s, e.rewind = s ? void 0 : n, e.loopAddBlankSlides = D(t, ea, !0), e.loopAdditionalSlides = Y(t, ta, 0), e.loopPreventsSliding = D(t, sa, !0);
  const i = D(t, kt, !1), a = D(t, Gt, !1);
  let u = Y(t, Ur, void 0);
  if (a && (u = 0), i) {
    Jo();
    const d = D(t, Bt, !1);
    e.autoplay = {
      // Explicit, so that a slider with no other autoplay attributes still reaches Swiper with
      // autoplay on: removeNullOrUndefinedKeys drops an object whose every key parsed to undefined.
      enabled: !0,
      delay: u,
      disableOnInteraction: D(t, qr, !1),
      // documentation says default is true, doesn't appear to be correct
      reverseDirection: D(t, jr, !1),
      // Swiper's own hover pause does nothing while a transition is running, which is all of the
      // time at delay 0. initSmoothAutoplayHover takes that case over.
      pauseOnMouseEnter: u === 0 ? !1 : d,
      stopOnLastSlide: D(t, Kr, !1),
      waitForTransition: D(t, Zr, !0)
    };
  }
  e.speed = Y(t, $a, 300), e.oneWayMovement = D(t, ua, !1);
}
function Jo() {
  document.querySelectorAll(`[${Gt}='true'] .swiper-wrapper`).forEach((e) => {
    e.style.transitionTimingFunction = "linear";
  });
}
function el(e, t) {
  const s = F(t, Bi, "slide");
  e.effect = s, s === "fade" ? e.fadeEffect = { mode: be(t, ci, "default") } : s === "coverflow" ? e.coverflowEffect = {
    depth: Y(t, fi, 100),
    modifier: Y(t, ui, 1),
    rotate: Y(t, pi, 50),
    scale: Y(t, mi, 1),
    slideShadows: D(t, hi, !0),
    stretch: Y(t, gi, 0)
  } : s === "flip" ? e.flipEffect = {
    limitRotation: D(t, Ti, !0),
    slideShadows: D(t, vi, !0)
  } : s === "cube" ? e.cubeEffect = {
    shadow: D(t, Ei, !0),
    shadowOffset: Y(t, Si, 20),
    shadowScale: Y(t, yi, 0.94),
    slideShadows: D(t, bi, !0)
  } : s === "cards" && (e.cardsEffect = {
    perSlideOffset: Y(t, Ai, 8),
    perSlideRotate: Y(t, _i, 2),
    rotate: D(t, xi, !0),
    slideShadows: D(t, Ci, !0)
  });
}
function tl(e, t) {
  e.autoHeight = D(t, Pi, !1), e.centerInsufficientSlides = D(t, Oi, !1), e.centeredSlides = D(t, Dt, !1), e.centeredSlidesBounds = D(t, wi, !1), e.direction = be(t, $i, "horizontal"), e.grid = {
    fill: be(t, br, "column"),
    rows: Y(t, yr, 1)
  }, e.height = Y(t, Xi), e.slidesOffsetAfter = Y(t, wa, 0), e.slidesOffsetBefore = Y(t, Da, 0), e.slidesPerGroup = Y(t, Nt, 1), e.slidesPerGroupAuto = D(t, Na, !1), e.slidesPerGroupSkip = Y(t, za, 0), e.slidesPerView = Rt(t, zt, 1), e.spaceBetween = Y(t, $t, 0), e.width = Y(t, tr);
}
function sl(e, t) {
  e.containerModifierClass = F(t, Di, "swiper-"), e.initialSlide = Y(t, qi, 0), e.nested = D(t, ia, !1), e.normalizeSlideIndex = D(t, la, !0), e.slideActiveClass = F(t, xa, "swiper-slide-active"), e.slideBlankClass = F(t, La, "swiper-slide-blank"), e.slideClass = F(t, Ca, "swiper-slide"), e.slideFullyVisibleClass = F(t, Ma, "swiper-slide-fully-visible"), e.slideNextClass = F(t, Ia, "swiper-slide-next"), e.slidePrevClass = F(t, Pa, "swiper-slide-prev"), e.slideVisibleClass = F(t, Oa, "swiper-slide-visible"), e.swipeHandler = F(t, ka), e.swiperElementNodeName = F(t, Ga, "SWIPER-CONTAINER"), e.wrapperClass = F(t, sr, "swiper-wrapper");
}
function nl() {
  document.querySelectorAll(".swiper-wrapper").forEach((e) => {
    e.querySelectorAll(".swiper-slide").forEach((t, s) => {
      const n = t.querySelector(`[${ae}=${Bo}]`);
      n && (n.textContent = (s + 1).toString());
    });
  });
}
function il(e, t, s, n) {
  const i = F(t, tt, "");
  if (!i || i === "")
    return;
  const a = wt(s, i);
  if (!a) {
    n && console.warn("A matching thumbs waterfall was not found for ", i);
    return;
  }
  return e.thumbs = {
    autoScrollOffset: Y(t, vo, 0),
    multipleActiveThumbs: D(t, Eo, !1),
    slideThumbActiveClass: F(t, So, "swiper-slide-thumb-active"),
    swiper: a.swiper,
    thumbsContainerClass: F(t, yo, "swiper-thumbs")
  }, e;
}
function al(e, t) {
  e.keyboard = {
    enabled: D(t, dr, !1),
    onlyInViewport: D(t, cr, !0),
    pageUpDown: D(t, fr, !0)
  };
}
function rl(e, t) {
  e.hashNavigation = {
    //getSlideIndex
    replaceState: D(t, nr, !1),
    watchState: D(t, ir, !1)
  };
}
function ol(e, t) {
  e.history = {
    keepQuery: D(t, ar, !1),
    key: F(t, rr, "slides"),
    replaceState: D(t, or, !1),
    root: F(t, lr, "")
  };
}
function ll(e, t, s, n) {
  const i = F(t, et, "");
  if (!i) return;
  const a = Fn(s, i, n);
  n && (a.length ? console.log(`Controller Swipers for selector "${i}":`, a) : console.error(`No controller swipers found for selector "${i}"`)), e.controller = {
    by: be(t, li, "slide"),
    control: a,
    inverse: D(t, di, !1)
  };
}
function dl(e, t) {
  e.a11y = {
    containerMessage: F(t, Yn),
    containerRole: F(t, Xn),
    containerRoleDescriptionMessage: F(t, Un),
    enabled: D(t, qn, !0),
    firstSlideMessage: F(t, jn, "This is the first slide"),
    id: F(t, Kn),
    itemRoleDescriptionMessage: F(t, Zn),
    lastSlideMessage: F(t, Qn, "This is the last slide"),
    nextSlideMessage: F(t, Jn, "Next slide"),
    notificationClass: F(t, ei, "swiper-notification"),
    paginationBulletMessage: F(t, ti, "Go to slide {{index}}"),
    prevSlideMessage: F(t, si, "Previous slide"),
    scrollOnFocus: D(t, ni, !0),
    slideLabelMessage: F(t, ii, "{{index}} / {{slidesLength}}"),
    slideRole: F(t, ai, "group")
  };
}
function we(e, t) {
  if (!Array.isArray(window.waterfalls)) {
    console.error("window.waterfalls is not an array or not defined.");
    return;
  }
  const s = /* @__PURE__ */ new Set();
  document.querySelectorAll(`[${e}]`).forEach((n) => {
    const i = n.getAttribute(e);
    if (!i) return;
    const a = Hn(window.waterfalls, i, n);
    if (!a) return;
    const u = a.swiper, d = n.cloneNode(!0);
    if (d.removeAttribute(e), t === "add" ? d.removeAttribute(vt) : t === "remove" && d.removeAttribute(Et), d.classList.contains("swiper-slide") || d.classList.add("swiper-slide"), t === "append")
      u.appendSlide(d.outerHTML);
    else if (t === "prepend")
      u.prependSlide(d.outerHTML);
    else if (t === "add") {
      let p = Number(n.getAttribute(vt));
      p || (p = 1);
      const c = document.createElement("div");
      c.innerHTML = d.outerHTML;
      const f = c.children[0];
      f && u.addSlide(p, f);
    } else if (t === "remove") {
      const p = Number(n.getAttribute(Et));
      p !== -1 ? u.removeSlide(p) : console.warn(`[MANIPULATION] Slide not found in Swiper for removal: ${i}`);
    }
    n.remove();
    const o = n.closest(".w-dyn-list");
    o && s.add(o), u.update();
  }), s.forEach((n) => n.remove());
}
function cl() {
  we(bo, "add"), we(Ao, "append"), we(_o, "prepend"), we(xo, "remove");
}
function fl(e, t) {
  e.zoom = {
    containerClass: F(t, Co, "swiper-zoom-container"),
    limitToOriginalSize: D(t, Lo, !1),
    maxRatio: Y(t, Mo, 3),
    minRatio: Y(t, Io, 1),
    panOnMouseMove: D(t, Po, !1),
    toggle: D(t, Ro, !0),
    zoomedSlideClass: F(t, Oo, "swiper-slide-zoomed")
  };
}
function ul(e, t) {
  e.allowTouchMove = D(t, Ii, !0), e.edgeSwipeDetection = D(t, ki, !1), e.edgeSwipeThreshold = Y(t, Gi, 20), e.focusableElements = F(
    t,
    Vi,
    "input, select, option, textarea, button, video, label"
  ), e.followFinger = D(t, Wi, !0), e.grabCursor = D(t, Yi, !1), e.longSwipes = D(t, Zi, !0), e.longSwipesMs = Y(t, Qi, 300), e.longSwipesRatio = Y(t, Ji, 0.5), e.noSwiping = D(t, aa, !0), e.noSwipingClass = F(t, ra, "swiper-no-swiping"), e.noSwipingSelector = F(t, oa), e.preventClicks = D(t, ma, !0), e.preventClicksPropagation = D(t, ha, !0), e.preventInteractionOnTransition = D(t, ga, !1), e.resistance = D(t, Ta, !0), e.resistanceRatio = Y(t, va, 0.85), e.shortSwipes = D(t, Aa, !0), e.simulateTouch = D(t, _a, !0), e.slideToClickedSlide = D(t, Ra, !1), e.threshold = Y(t, Ba, 5), e.touchAngle = Y(t, Ha, 45), e.touchEventsTarget = be(t, Fa, "wrapper"), e.touchMoveStopPropagation = D(t, Va, !1), e.touchRatio = Y(t, Wa, 1), e.touchReleaseOnEdges = D(t, Ya, !1), e.touchStartForcePreventDefault = D(t, Xa, !1), e.touchStartPreventDefault = D(t, Ua, !0);
}
function pl(e, t) {
  e.mousewheel = {
    enabled: D(t, ur, !1),
    eventsTarget: F(t, pr, "container"),
    forceToAxis: D(t, mr, !1),
    invert: D(t, hr, !1),
    noMousewheelClass: F(t, gr, "swiper-no-mousewheel"),
    releaseOnEdges: D(t, Tr, !1),
    sensitivity: Y(t, vr, 1),
    thresholdDelta: Y(t, Er),
    thresholdTime: Y(t, Sr)
  };
}
function ml(e, t) {
  e.freeMode = {
    enabled: D(t, eo, !1),
    minimumVelocity: Y(t, to, 0.02),
    momentum: D(t, so, !0),
    momentumBounce: D(t, no, !0),
    momentumBounceRatio: Y(t, io, 1),
    momentumRatio: Y(t, ao, 1),
    momentumVelocityRatio: Y(t, ro, 1),
    sticky: D(t, oo, !1)
  };
}
function hl(e, t) {
  e.lazyPreloadPrevNext = Y(t, ji, 0), e.lazyPreloaderClass = F(t, Ki, "swiper-lazy-preloader");
}
function gl(e, t) {
  e.createElements = D(t, Ni, !1), e.cssMode = D(t, zi, !1), e.enabled = D(t, Hi, !0), e.eventsPrefix = F(t, Fi, "swiper"), e.init = D(t, Ui, !0), e.maxBackfaceHiddenSlides = Y(t, na, 10), e.passiveListeners = D(t, pa, !0), e.roundLengths = D(t, Sa, !1), e.runCallbacksOnInit = D(t, ya, !0), e.setWrapperSize = D(t, ba, !1), e.uniqueNavElements = D(t, qa, !0), e.virtualTranslate = D(t, Qa, !1), e.url = F(t, Ka), e.userAgent = F(t, Za);
}
function Tl(e, t) {
  e.observeParents = D(t, da, !1), e.observeSlideChildren = D(t, ca, !1), e.observer = D(t, fa, !1), e.resizeObserver = D(t, Ea, !0), e.updateOnWindowResize = D(t, ja, !0), e.watchOverflow = D(t, Ja, !0), e.watchSlidesProgress = D(t, er, !1);
}
function vl(e, t) {
  e.parallax = {
    enabled: D(t, wo, !1)
  };
}
function El(e, t) {
  const s = F(t, Do, void 0);
  if (s) {
    let n = 0;
    e.on = {
      ...e.on,
      slideChange: (i) => {
        const a = i.activeIndex, u = i.slides[a], d = i.slides[n], o = window[s];
        typeof o == "function" ? o({
          swiper: i,
          activeIndex: a,
          previousIndex: n,
          activeSlide: u,
          previousSlide: d
        }) : console.warn(`Waterfall: Callback function "${s}" not found on window object.`), n = a;
      }
    };
  }
}
function Sl(e, t, s) {
  const n = D(e, Qr, !0) !== !1, i = D(e, kt, !1);
  if (!n || !i) return;
  const a = `[${ce}='${t}'] [${ae}='${Ho}']`, u = `[${ce}='${t}'] [${ae}='${Fo}']`, d = `[${ce}='${t}'] [${ae}='${Vo}']`, o = document.querySelector(a), p = document.querySelector(u), c = document.querySelector(d);
  if (!o || !p || !c) return;
  const f = F(e, Jr, "playing");
  function T(l) {
    l ? (p.style.setProperty("display", "block", "important"), p.style.setProperty("visibility", "visible", "important"), c.style.setProperty("display", "none", "important"), c.style.setProperty("visibility", "hidden", "important")) : (c.style.setProperty("display", "block", "important"), c.style.setProperty("visibility", "visible", "important"), p.style.setProperty("display", "none", "important"), p.style.setProperty("visibility", "hidden", "important"));
  }
  s.autoplay && (f === "paused" ? (s.autoplay.stop(), T(!1)) : (s.autoplay.start(), T(!0))), o.addEventListener("click", () => {
    s.autoplay && (s.autoplay.running ? (s.autoplay.stop(), T(!1)) : (s.autoplay.start(), T(!0)));
  });
}
function yl(e, t) {
  const s = D(e, Bt, !1), n = t.params.autoplay;
  if (s !== !0 || !t.autoplay || typeof n != "object" || !n.enabled || n.delay !== 0) return;
  let i = "idle", a = 0, u = 0, d = 0, o = !1, p;
  const c = () => parseFloat(getComputedStyle(t.wrapperEl).transitionDuration) * 1e3 || 0;
  t.on("transitionStart", () => {
    a = performance.now(), u = c();
  }), t.on("autoplayStop", () => {
    o || (i = "idle");
  });
  function f() {
    clearTimeout(p), t.off("transitionEnd", f), !(i !== "resuming" || t.destroyed) && (i = "idle", t.autoplay.running || t.autoplay.start());
  }
  function T(S) {
    t.once("transitionEnd", f), p = setTimeout(f, S + 100);
  }
  function l() {
    if (t.destroyed || i === "frozen" || i === "idle" && !t.autoplay.running) return;
    clearTimeout(p), t.off("transitionEnd", f), i = "frozen", d = t.animating ? Math.max(0, u - (performance.now() - a)) : 0;
    const S = t.getTranslate();
    o = !0, t.autoplay.stop(), o = !1, t.setTransition(0), t.setTranslate(S), t.animating = !1;
  }
  function r() {
    if (!(t.destroyed || i !== "frozen")) {
      if (i = "resuming", t.animating) {
        T(c());
        return;
      }
      if (d > 0 && t.slideTo(t.activeIndex, d, !1) && t.animating) {
        T(d);
        return;
      }
      f();
    }
  }
  const h = (S) => {
    S.pointerType === "mouse" && l();
  }, E = (S) => {
    S.pointerType === "mouse" && r();
  };
  t.el.addEventListener("pointerenter", h), t.el.addEventListener("pointerleave", E), t.on("destroy", () => {
    clearTimeout(p), t.el?.removeEventListener("pointerenter", h), t.el?.removeEventListener("pointerleave", E);
  });
}
console.log(
  "🚿 Hello from Wellspring Waterfall (v1.7.0). To learn more, visit https://heywellspring.com/apps/waterfall"
);
const De = [];
window.waterfalls = De;
function St(e, t) {
  let s = t;
  return document.querySelectorAll(e).forEach((n) => {
    Ht(n, s++);
  }), s;
}
let _e = 0;
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(`[${ce}]`).forEach((e) => {
    e.hasAttribute(tt) || e.hasAttribute(et) || Ht(e, _e++);
  }), _e = St(`[${ce}][${tt}]`, _e), _e = St(`[${ce}][${et}]`, _e), nl(), Vn();
});
function Ht(e, t) {
  {
    const s = F(e, ce, `Swiper ${t}`);
    if (!s) return;
    const n = !!D(e, Wn, !1);
    n && console.warn(`Initializing Waterfall: ${s}`);
    const i = {};
    sl(i, e), Uo(i, e), Qo(i, e), Wo(i, e, s), Ko(i, e), Zo(i, e), el(i, e), ml(i, e), tl(i, e), il(i, e, De, n), al(i, e), pl(i, e), ul(i, e), rl(i, e), ol(i, e), ll(i, e, De, n), dl(i, e), hl(i, e), Tl(i, e), fl(i, e), vl(i, e), El(i, e), gl(i, e), cl(), n && console.warn(i);
    const a = Ot(i), u = e.querySelector(".swiper");
    n && console.log("SWIPER: ", u);
    const d = u?.querySelectorAll(".swiper-slide") || [];
    if (n && console.log("SWIPER SLIDES: ", d), d.length === 0) {
      console.warn(`Skipping "${s}": no .swiper-slide elements found.`);
      return;
    }
    const o = new te(u, a);
    De.push({ name: s, swiper: o }), Sl(e, s, o), yl(e, o);
  }
}
export {
  Yn as ATTR_A11Y_CONTAINER_MESSAGE,
  Xn as ATTR_A11Y_CONTAINER_ROLE,
  Un as ATTR_A11Y_CONTAINER_ROLE_DESCRIPTION_MESSAGE,
  qn as ATTR_A11Y_ENABLED,
  jn as ATTR_A11Y_FIRST_SLIDE_MESSAGE,
  Kn as ATTR_A11Y_ID,
  Zn as ATTR_A11Y_ITEM_ROLE_DESCRIPTION_MESSAGE,
  Qn as ATTR_A11Y_LAST_SLIDE_MESSAGE,
  Jn as ATTR_A11Y_NEXT_SLIDE_MESSAGE,
  ei as ATTR_A11Y_NOTIFICATION_CLASS,
  ti as ATTR_A11Y_PAGINATION_BULLET_MESSAGE,
  si as ATTR_A11Y_PREV_SLIDE_MESSAGE,
  ni as ATTR_A11Y_SCROLL_ON_FOCUS,
  ii as ATTR_A11Y_SLIDE_LABEL_MESSAGE,
  ai as ATTR_A11Y_SLIDE_ROLE,
  Li as ATTR_ALLOW_SLIDE_NEXT,
  Mi as ATTR_ALLOW_SLIDE_PREV,
  Ii as ATTR_ALLOW_TOUCH_MOVE,
  kt as ATTR_AUTOPLAY,
  Jr as ATTR_AUTOPLAY_CONTROL_DEFAULT_STATE,
  Qr as ATTR_AUTOPLAY_CONTROL_ENABLED,
  Ur as ATTR_AUTOPLAY_DELAY,
  qr as ATTR_AUTOPLAY_DISABLE_ON_INTERACTION,
  Bt as ATTR_AUTOPLAY_PAUSE_ON_MOUSE_ENTER,
  jr as ATTR_AUTOPLAY_REVERSE_DIRECTION,
  Kr as ATTR_AUTOPLAY_STOP_ON_LAST_SLIDE,
  Zr as ATTR_AUTOPLAY_WAIT_FOR_TRANSITION,
  Pi as ATTR_AUTO_HEIGHT,
  Ri as ATTR_BREAKPOINTS_BASE,
  Do as ATTR_CALLBACK_SLIDE_CHANGE,
  Ai as ATTR_CARDS_EFFECT_PER_SLIDE_OFFSET,
  _i as ATTR_CARDS_EFFECT_PER_SLIDE_ROTATE,
  xi as ATTR_CARDS_EFFECT_ROTATE,
  Ci as ATTR_CARDS_EFFECT_SLIDE_SHADOWS,
  Dt as ATTR_CENTERED_SLIDES,
  wi as ATTR_CENTERED_SLIDES_BOUNDS,
  Oi as ATTR_CENTER_INSUFFICIENT_SLIDES,
  Di as ATTR_CONTAINER_MODIFIER_CLASS,
  li as ATTR_CONTROLLER_BY,
  et as ATTR_CONTROLLER_CONTROL,
  di as ATTR_CONTROLLER_INVERSE,
  fi as ATTR_COVERFLOW_EFFECT_DEPTH,
  ui as ATTR_COVERFLOW_EFFECT_MODIFIER,
  pi as ATTR_COVERFLOW_EFFECT_ROTATE,
  mi as ATTR_COVERFLOW_EFFECT_SCALE,
  hi as ATTR_COVERFLOW_EFFECT_SLIDE_SHADOWS,
  gi as ATTR_COVERFLOW_EFFECT_STRETCH,
  Ni as ATTR_CREATE_ELEMENTS,
  zi as ATTR_CSS_MODE,
  Ei as ATTR_CUBE_EFFECT_SHADOW,
  Si as ATTR_CUBE_EFFECT_SHADOW_OFFSET,
  yi as ATTR_CUBE_EFFECT_SHADOW_SCALE,
  bi as ATTR_CUBE_EFFECT_SLIDE_SHADOWS,
  Wn as ATTR_DEBUG_MODE,
  $i as ATTR_DIRECTION,
  ki as ATTR_EDGE_SWIPE_DETECTION,
  Gi as ATTR_EDGE_SWIPE_THRESHOLD,
  Bi as ATTR_EFFECT,
  Hi as ATTR_ENABLED,
  Fi as ATTR_EVENTS_PREFIX,
  ci as ATTR_FADE_EFFECT_MODE,
  Ti as ATTR_FLIP_EFFECT_LIMIT_ROTATION,
  vi as ATTR_FLIP_EFFECT_SLIDE_SHADOWS,
  Vi as ATTR_FOCUSABLE_ELEMENTS,
  Wi as ATTR_FOLLOW_FINGER,
  eo as ATTR_FREE_MODE_ENABLED,
  to as ATTR_FREE_MODE_MINIMUM_VELOCITY,
  so as ATTR_FREE_MODE_MOMENTUM,
  no as ATTR_FREE_MODE_MOMENTUM_BOUNCE,
  io as ATTR_FREE_MODE_MOMENTUM_BOUNCE_RATIO,
  ao as ATTR_FREE_MODE_MOMENTUM_RATIO,
  ro as ATTR_FREE_MODE_MOMENTUM_VELOCITY_RATIO,
  oo as ATTR_FREE_MODE_STICKY,
  Yi as ATTR_GRAB_CURSOR,
  br as ATTR_GRID_FILL,
  yr as ATTR_GRID_ROWS,
  nr as ATTR_HASH_NAVIGATION_REPLACE_STATE,
  ir as ATTR_HASH_NAVIGATION_WATCH_STATE,
  Xi as ATTR_HEIGHT,
  ar as ATTR_HISTORY_KEEP_QUERY,
  rr as ATTR_HISTORY_KEY,
  or as ATTR_HISTORY_REPLACE_STATE,
  lr as ATTR_HISTORY_ROOT,
  Ui as ATTR_INIT,
  qi as ATTR_INITIAL_SLIDE,
  dr as ATTR_KEYBOARD_ENABLED,
  cr as ATTR_KEYBOARD_ONLY_IN_VIEWPORT,
  fr as ATTR_KEYBOARD_PAGE_UP_DOWN,
  Ki as ATTR_LAZY_PRELOADER_CLASS,
  ji as ATTR_LAZY_PRELOAD_PREV_NEXT,
  Zi as ATTR_LONG_SWIPES,
  Qi as ATTR_LONG_SWIPES_MS,
  Ji as ATTR_LONG_SWIPES_RATIO,
  gt as ATTR_LOOP,
  ta as ATTR_LOOP_ADD_ADDITIONAL_SLIDES,
  ea as ATTR_LOOP_ADD_BLANK_SLIDES,
  sa as ATTR_LOOP_PREVENTS_SLIDING,
  vt as ATTR_MANIPULATION_ADD_INDEX,
  bo as ATTR_MANIPULATION_ADD_SLIDE,
  Ao as ATTR_MANIPULATION_APPEND_SLIDE,
  _o as ATTR_MANIPULATION_PREPEND_SLIDE,
  Et as ATTR_MANIPULATION_REMOVE_INDEX,
  xo as ATTR_MANIPULATION_REMOVE_SLIDE,
  na as ATTR_MAX_BACKFACE_HIDDEN_SLIDES,
  ur as ATTR_MOUSEWHEEL_ENABLED,
  pr as ATTR_MOUSEWHEEL_EVENTS_TARGET,
  mr as ATTR_MOUSEWHEEL_FORCE_TO_AXIS,
  hr as ATTR_MOUSEWHEEL_INVERT,
  gr as ATTR_MOUSEWHEEL_NO_MOUSEWHEEL_CLASS,
  Tr as ATTR_MOUSEWHEEL_RELEASE_ON_EDGES,
  vr as ATTR_MOUSEWHEEL_SENSITIVITY,
  Er as ATTR_MOUSEWHEEL_THRESHOLD_DELTA,
  Sr as ATTR_MOUSEWHEEL_THRESHOLD_TIME,
  Ar as ATTR_NAVIGATION_DISABLED_CLASS,
  _r as ATTR_NAVIGATION_ENABLED,
  xr as ATTR_NAVIGATION_HIDDEN_CLASS,
  Cr as ATTR_NAVIGATION_HIDE_ON_CLICK,
  Lr as ATTR_NAVIGATION_LOCK_CLASS,
  Mr as ATTR_NAVIGATION_NAVIGATION_DISABLED_CLASS,
  ia as ATTR_NESTED,
  la as ATTR_NORMALIZE_SLIDE_INDEX,
  aa as ATTR_NO_SWIPING,
  ra as ATTR_NO_SWIPING_CLASS,
  oa as ATTR_NO_SWIPING_SELECTOR,
  fa as ATTR_OBSERVER,
  ca as ATTR_OBSERVE_SLIDE_CHILDREN,
  da as ATTR_OBSERVE_SLIDE_PARENTS,
  ua as ATTR_ONE_WAY_MOVEMENT,
  Pr as ATTR_PAGINATION_CLICKABLE,
  Rr as ATTR_PAGINATION_CLICKABLE_CLASS,
  Or as ATTR_PAGINATION_CURRENT_CLASS,
  wr as ATTR_PAGINATION_DYNAMIC_BULLETS,
  Dr as ATTR_PAGINATION_DYNAMIC_MAIN_BULLETS,
  Nr as ATTR_PAGINATION_ENABLED,
  zr as ATTR_PAGINATION_HIDDEN_CLASS,
  $r as ATTR_PAGINATION_HIDE_ON_CLICK,
  kr as ATTR_PAGINATION_HORIZONTAL_CLASS,
  Gr as ATTR_PAGINATION_LOCK_CLASS,
  Br as ATTR_PAGINATION_MODIFIER_CLASS,
  Hr as ATTR_PAGINATION_PAGINATION_DISABLED_CLASS,
  Fr as ATTR_PAGINATION_PROGRESSBAR_FILL_CLASS,
  Vr as ATTR_PAGINATION_PROGRESSBAR_OPPOSITE,
  Wr as ATTR_PAGINATION_PROGRESSBAR_OPPOSITE_CLASS,
  Yr as ATTR_PAGINATION_TOTAL_CLASS,
  Ir as ATTR_PAGINATION_TYPE,
  Xr as ATTR_PAGINATION_VERTICAL_CLASS,
  bl as ATTR_PARALLAX,
  Ml as ATTR_PARALLAX_DURATION,
  wo as ATTR_PARALLAX_ENABLED,
  Cl as ATTR_PARALLAX_OPACITY,
  Ll as ATTR_PARALLAX_ROTATE,
  xl as ATTR_PARALLAX_SCALE,
  Al as ATTR_PARALLAX_X,
  _l as ATTR_PARALLAX_Y,
  pa as ATTR_PASSIVE_LISTENERS,
  ma as ATTR_PREVENT_CLICKS,
  ha as ATTR_PREVENT_CLICKS_PROPAGATION,
  ga as ATTR_PREVENT_INTERACTION_ON_TRANSITION,
  Ta as ATTR_RESISTANCE,
  va as ATTR_RESISTANCE_RATIO,
  Ea as ATTR_RESIZE_OBSERVER,
  Tt as ATTR_REWIND,
  Sa as ATTR_ROUND_LENGTHS,
  ya as ATTR_RUN_CALLBACKS_ON_INIT,
  co as ATTR_SCROLLBAR_DRAGGABLE,
  lo as ATTR_SCROLLBAR_DRAG_SIZE,
  fo as ATTR_SCROLLBAR_ENABLED,
  uo as ATTR_SCROLLBAR_HIDE,
  po as ATTR_SCROLLBAR_HORIZONTAL_CLASS,
  mo as ATTR_SCROLLBAR_LOCK_CLASS,
  ho as ATTR_SCROLLBAR_SCROLLBAR_DISABLED_CLASS,
  To as ATTR_SCROLLBAR_SNAP_ON_RELEASE,
  go as ATTR_SCROLLBAR_VERTICAL_CLASS,
  ba as ATTR_SET_WRAPPER_SIZE,
  Aa as ATTR_SHORT_SWIPES,
  _a as ATTR_SIMULATE_TOUCH,
  wa as ATTR_SLIDES_OFFSET_AFTER,
  Da as ATTR_SLIDES_OFFSET_BEFORE,
  Nt as ATTR_SLIDES_PER_GROUP,
  Na as ATTR_SLIDES_PER_GROUP_AUTO,
  za as ATTR_SLIDES_PER_GROUP_SKIP,
  zt as ATTR_SLIDES_PER_VIEW,
  xa as ATTR_SLIDE_ACTIVE_CLASS,
  La as ATTR_SLIDE_BLANK_CLASS,
  Ca as ATTR_SLIDE_CLASS,
  Ma as ATTR_SLIDE_FULLY_VISIBLE_CLASS,
  Ia as ATTR_SLIDE_NEXT_CLASS,
  Pa as ATTR_SLIDE_PREV_CLASS,
  Ra as ATTR_SLIDE_TO_CLICKED_SLIDE,
  Oa as ATTR_SLIDE_VISIBLE_CLASS,
  Gt as ATTR_SMOOTH_AUTOPLAY,
  $t as ATTR_SPACE_BETWEEN,
  $a as ATTR_SPEED,
  Ga as ATTR_SWIPER_ELEMENT_NODE_NAME,
  ka as ATTR_SWIPE_HANDLER,
  Ba as ATTR_THRESHOLD,
  vo as ATTR_THUMBS_AUTO_SCROLL_OFFSET,
  Eo as ATTR_THUMBS_MULTIPLE_ACTIVE_THUMBS,
  So as ATTR_THUMBS_SLIDE_THUMB_ACTIVE_CLASS,
  tt as ATTR_THUMBS_SWIPER,
  yo as ATTR_THUMBS_THUMBS_CONTAINER_CLASS,
  Ha as ATTR_TOUCH_ANGLE,
  Fa as ATTR_TOUCH_EVENTS_TARGET,
  Va as ATTR_TOUCH_MOVE_STOP_PROPAGATION,
  Wa as ATTR_TOUCH_RATIO,
  Ya as ATTR_TOUCH_RELEASE_ON_EDGES,
  Xa as ATTR_TOUCH_START_FORCE_PREVENT_DEFAULT,
  Ua as ATTR_TOUCH_START_PREVENT_DEFAULT,
  qa as ATTR_UNIQUE_NAV_ELEMENTS,
  ja as ATTR_UPDATE_ON_WINDOW_RESIZE,
  Ka as ATTR_URL,
  Za as ATTR_USER_AGENT,
  Qa as ATTR_VIRTUAL_TRANSLATE,
  Ja as ATTR_WATCH_OVERFLOW,
  er as ATTR_WATCH_SLIDES_PROGRESS,
  ce as ATTR_WATERFALL,
  ae as ATTR_WATERFALL_ELEMENT,
  tr as ATTR_WIDTH,
  sr as ATTR_WRAPPER_CLASS,
  Co as ATTR_ZOOM_CONTAINER_CLASS,
  Lo as ATTR_ZOOM_LIMIT_TO_ORIGINAL_SIZE,
  Mo as ATTR_ZOOM_MAX_RATIO,
  Io as ATTR_ZOOM_MIN_RATIO,
  Po as ATTR_ZOOM_PAN_ON_MOUSE_MOVE,
  Ro as ATTR_ZOOM_TOGGLE,
  Oo as ATTR_ZOOM_ZOOMED_SLIDE_CLASS,
  ri as BREAKPOINTS,
  Ho as EL_AUTOPLAY_CONTROL,
  Fo as EL_AUTOPLAY_CONTROL_PAUSE,
  Vo as EL_AUTOPLAY_CONTROL_PLAY,
  zo as EL_NAVIGATION_NEXT,
  $o as EL_NAVIGATION_PREV,
  No as EL_PAGINATION,
  st as EL_PAGINATION_BULLET,
  nt as EL_PAGINATION_BULLET_ACTIVE,
  ko as EL_SCROLLBAR,
  Go as EL_SCROLLBAR_DRAG,
  Bo as EL_SLIDE_COUNT,
  oi as breakpointAttr
};
//# sourceMappingURL=well-waterfall.es.js.map
