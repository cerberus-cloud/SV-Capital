(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const i of l)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(l){const i={};return l.integrity&&(i.integrity=l.integrity),l.referrerPolicy&&(i.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?i.credentials="include":l.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(l){if(l.ep)return;l.ep=!0;const i=n(l);fetch(l.href,i)}})();function nc(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Hs={exports:{}},el={},$s={exports:{}},T={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xn=Symbol.for("react.element"),rc=Symbol.for("react.portal"),lc=Symbol.for("react.fragment"),ic=Symbol.for("react.strict_mode"),oc=Symbol.for("react.profiler"),sc=Symbol.for("react.provider"),uc=Symbol.for("react.context"),ac=Symbol.for("react.forward_ref"),cc=Symbol.for("react.suspense"),fc=Symbol.for("react.memo"),dc=Symbol.for("react.lazy"),Ro=Symbol.iterator;function pc(e){return e===null||typeof e!="object"?null:(e=Ro&&e[Ro]||e["@@iterator"],typeof e=="function"?e:null)}var Qs={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ys=Object.assign,Ks={};function rn(e,t,n){this.props=e,this.context=t,this.refs=Ks,this.updater=n||Qs}rn.prototype.isReactComponent={};rn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};rn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Xs(){}Xs.prototype=rn.prototype;function Wi(e,t,n){this.props=e,this.context=t,this.refs=Ks,this.updater=n||Qs}var Ui=Wi.prototype=new Xs;Ui.constructor=Wi;Ys(Ui,rn.prototype);Ui.isPureReactComponent=!0;var Fo=Array.isArray,Gs=Object.prototype.hasOwnProperty,Vi={current:null},Zs={key:!0,ref:!0,__self:!0,__source:!0};function Js(e,t,n){var r,l={},i=null,o=null;if(t!=null)for(r in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(i=""+t.key),t)Gs.call(t,r)&&!Zs.hasOwnProperty(r)&&(l[r]=t[r]);var s=arguments.length-2;if(s===1)l.children=n;else if(1<s){for(var u=Array(s),f=0;f<s;f++)u[f]=arguments[f+2];l.children=u}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)l[r]===void 0&&(l[r]=s[r]);return{$$typeof:Xn,type:e,key:i,ref:o,props:l,_owner:Vi.current}}function mc(e,t){return{$$typeof:Xn,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Ai(e){return typeof e=="object"&&e!==null&&e.$$typeof===Xn}function hc(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Io=/\/+/g;function xl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?hc(""+e.key):t.toString(36)}function yr(e,t,n,r,l){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Xn:case rc:o=!0}}if(o)return o=e,l=l(o),e=r===""?"."+xl(o,0):r,Fo(l)?(n="",e!=null&&(n=e.replace(Io,"$&/")+"/"),yr(l,t,n,"",function(f){return f})):l!=null&&(Ai(l)&&(l=mc(l,n+(!l.key||o&&o.key===l.key?"":(""+l.key).replace(Io,"$&/")+"/")+e)),t.push(l)),1;if(o=0,r=r===""?".":r+":",Fo(e))for(var s=0;s<e.length;s++){i=e[s];var u=r+xl(i,s);o+=yr(i,t,n,u,l)}else if(u=pc(e),typeof u=="function")for(e=u.call(e),s=0;!(i=e.next()).done;)i=i.value,u=r+xl(i,s++),o+=yr(i,t,n,u,l);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function tr(e,t,n){if(e==null)return e;var r=[],l=0;return yr(e,r,"","",function(i){return t.call(n,i,l++)}),r}function vc(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var se={current:null},xr={transition:null},gc={ReactCurrentDispatcher:se,ReactCurrentBatchConfig:xr,ReactCurrentOwner:Vi};function qs(){throw Error("act(...) is not supported in production builds of React.")}T.Children={map:tr,forEach:function(e,t,n){tr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return tr(e,function(){t++}),t},toArray:function(e){return tr(e,function(t){return t})||[]},only:function(e){if(!Ai(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};T.Component=rn;T.Fragment=lc;T.Profiler=oc;T.PureComponent=Wi;T.StrictMode=ic;T.Suspense=cc;T.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=gc;T.act=qs;T.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Ys({},e.props),l=e.key,i=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,o=Vi.current),t.key!==void 0&&(l=""+t.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(u in t)Gs.call(t,u)&&!Zs.hasOwnProperty(u)&&(r[u]=t[u]===void 0&&s!==void 0?s[u]:t[u])}var u=arguments.length-2;if(u===1)r.children=n;else if(1<u){s=Array(u);for(var f=0;f<u;f++)s[f]=arguments[f+2];r.children=s}return{$$typeof:Xn,type:e.type,key:l,ref:i,props:r,_owner:o}};T.createContext=function(e){return e={$$typeof:uc,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:sc,_context:e},e.Consumer=e};T.createElement=Js;T.createFactory=function(e){var t=Js.bind(null,e);return t.type=e,t};T.createRef=function(){return{current:null}};T.forwardRef=function(e){return{$$typeof:ac,render:e}};T.isValidElement=Ai;T.lazy=function(e){return{$$typeof:dc,_payload:{_status:-1,_result:e},_init:vc}};T.memo=function(e,t){return{$$typeof:fc,type:e,compare:t===void 0?null:t}};T.startTransition=function(e){var t=xr.transition;xr.transition={};try{e()}finally{xr.transition=t}};T.unstable_act=qs;T.useCallback=function(e,t){return se.current.useCallback(e,t)};T.useContext=function(e){return se.current.useContext(e)};T.useDebugValue=function(){};T.useDeferredValue=function(e){return se.current.useDeferredValue(e)};T.useEffect=function(e,t){return se.current.useEffect(e,t)};T.useId=function(){return se.current.useId()};T.useImperativeHandle=function(e,t,n){return se.current.useImperativeHandle(e,t,n)};T.useInsertionEffect=function(e,t){return se.current.useInsertionEffect(e,t)};T.useLayoutEffect=function(e,t){return se.current.useLayoutEffect(e,t)};T.useMemo=function(e,t){return se.current.useMemo(e,t)};T.useReducer=function(e,t,n){return se.current.useReducer(e,t,n)};T.useRef=function(e){return se.current.useRef(e)};T.useState=function(e){return se.current.useState(e)};T.useSyncExternalStore=function(e,t,n){return se.current.useSyncExternalStore(e,t,n)};T.useTransition=function(){return se.current.useTransition()};T.version="18.3.1";$s.exports=T;var Tn=$s.exports;const yc=nc(Tn);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xc=Tn,wc=Symbol.for("react.element"),kc=Symbol.for("react.fragment"),Sc=Object.prototype.hasOwnProperty,Nc=xc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ec={key:!0,ref:!0,__self:!0,__source:!0};function bs(e,t,n){var r,l={},i=null,o=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(o=t.ref);for(r in t)Sc.call(t,r)&&!Ec.hasOwnProperty(r)&&(l[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)l[r]===void 0&&(l[r]=t[r]);return{$$typeof:wc,type:e,key:i,ref:o,props:l,_owner:Nc.current}}el.Fragment=kc;el.jsx=bs;el.jsxs=bs;Hs.exports=el;var a=Hs.exports,Ql={},eu={exports:{}},ye={},tu={exports:{}},nu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(E,_){var P=E.length;E.push(_);e:for(;0<P;){var $=P-1>>>1,G=E[$];if(0<l(G,_))E[$]=_,E[P]=G,P=$;else break e}}function n(E){return E.length===0?null:E[0]}function r(E){if(E.length===0)return null;var _=E[0],P=E.pop();if(P!==_){E[0]=P;e:for(var $=0,G=E.length,bn=G>>>1;$<bn;){var ht=2*($+1)-1,yl=E[ht],vt=ht+1,er=E[vt];if(0>l(yl,P))vt<G&&0>l(er,yl)?(E[$]=er,E[vt]=P,$=vt):(E[$]=yl,E[ht]=P,$=ht);else if(vt<G&&0>l(er,P))E[$]=er,E[vt]=P,$=vt;else break e}}return _}function l(E,_){var P=E.sortIndex-_.sortIndex;return P!==0?P:E.id-_.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var u=[],f=[],v=1,h=null,m=3,x=!1,w=!1,k=!1,D=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,c=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function p(E){for(var _=n(f);_!==null;){if(_.callback===null)r(f);else if(_.startTime<=E)r(f),_.sortIndex=_.expirationTime,t(u,_);else break;_=n(f)}}function g(E){if(k=!1,p(E),!w)if(n(u)!==null)w=!0,vl(N);else{var _=n(f);_!==null&&gl(g,_.startTime-E)}}function N(E,_){w=!1,k&&(k=!1,d(C),C=-1),x=!0;var P=m;try{for(p(_),h=n(u);h!==null&&(!(h.expirationTime>_)||E&&!je());){var $=h.callback;if(typeof $=="function"){h.callback=null,m=h.priorityLevel;var G=$(h.expirationTime<=_);_=e.unstable_now(),typeof G=="function"?h.callback=G:h===n(u)&&r(u),p(_)}else r(u);h=n(u)}if(h!==null)var bn=!0;else{var ht=n(f);ht!==null&&gl(g,ht.startTime-_),bn=!1}return bn}finally{h=null,m=P,x=!1}}var z=!1,j=null,C=-1,H=5,L=-1;function je(){return!(e.unstable_now()-L<H)}function sn(){if(j!==null){var E=e.unstable_now();L=E;var _=!0;try{_=j(!0,E)}finally{_?un():(z=!1,j=null)}}else z=!1}var un;if(typeof c=="function")un=function(){c(sn)};else if(typeof MessageChannel<"u"){var Mo=new MessageChannel,tc=Mo.port2;Mo.port1.onmessage=sn,un=function(){tc.postMessage(null)}}else un=function(){D(sn,0)};function vl(E){j=E,z||(z=!0,un())}function gl(E,_){C=D(function(){E(e.unstable_now())},_)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(E){E.callback=null},e.unstable_continueExecution=function(){w||x||(w=!0,vl(N))},e.unstable_forceFrameRate=function(E){0>E||125<E?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<E?Math.floor(1e3/E):5},e.unstable_getCurrentPriorityLevel=function(){return m},e.unstable_getFirstCallbackNode=function(){return n(u)},e.unstable_next=function(E){switch(m){case 1:case 2:case 3:var _=3;break;default:_=m}var P=m;m=_;try{return E()}finally{m=P}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(E,_){switch(E){case 1:case 2:case 3:case 4:case 5:break;default:E=3}var P=m;m=E;try{return _()}finally{m=P}},e.unstable_scheduleCallback=function(E,_,P){var $=e.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?$+P:$):P=$,E){case 1:var G=-1;break;case 2:G=250;break;case 5:G=1073741823;break;case 4:G=1e4;break;default:G=5e3}return G=P+G,E={id:v++,callback:_,priorityLevel:E,startTime:P,expirationTime:G,sortIndex:-1},P>$?(E.sortIndex=P,t(f,E),n(u)===null&&E===n(f)&&(k?(d(C),C=-1):k=!0,gl(g,P-$))):(E.sortIndex=G,t(u,E),w||x||(w=!0,vl(N))),E},e.unstable_shouldYield=je,e.unstable_wrapCallback=function(E){var _=m;return function(){var P=m;m=_;try{return E.apply(this,arguments)}finally{m=P}}}})(nu);tu.exports=nu;var zc=tu.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jc=Tn,ge=zc;function y(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ru=new Set,Ln={};function Pt(e,t){Zt(e,t),Zt(e+"Capture",t)}function Zt(e,t){for(Ln[e]=t,e=0;e<t.length;e++)ru.add(t[e])}var $e=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Yl=Object.prototype.hasOwnProperty,Cc=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Do={},Wo={};function _c(e){return Yl.call(Wo,e)?!0:Yl.call(Do,e)?!1:Cc.test(e)?Wo[e]=!0:(Do[e]=!0,!1)}function Pc(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Tc(e,t,n,r){if(t===null||typeof t>"u"||Pc(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ue(e,t,n,r,l,i,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=o}var ee={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ee[e]=new ue(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];ee[t]=new ue(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ee[e]=new ue(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ee[e]=new ue(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ee[e]=new ue(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ee[e]=new ue(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ee[e]=new ue(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ee[e]=new ue(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ee[e]=new ue(e,5,!1,e.toLowerCase(),null,!1,!1)});var Bi=/[\-:]([a-z])/g;function Hi(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Bi,Hi);ee[t]=new ue(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Bi,Hi);ee[t]=new ue(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Bi,Hi);ee[t]=new ue(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ee[e]=new ue(e,1,!1,e.toLowerCase(),null,!1,!1)});ee.xlinkHref=new ue("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ee[e]=new ue(e,1,!1,e.toLowerCase(),null,!0,!0)});function $i(e,t,n,r){var l=ee.hasOwnProperty(t)?ee[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Tc(t,n,l,r)&&(n=null),r||l===null?_c(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Xe=jc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,nr=Symbol.for("react.element"),Ot=Symbol.for("react.portal"),Mt=Symbol.for("react.fragment"),Qi=Symbol.for("react.strict_mode"),Kl=Symbol.for("react.profiler"),lu=Symbol.for("react.provider"),iu=Symbol.for("react.context"),Yi=Symbol.for("react.forward_ref"),Xl=Symbol.for("react.suspense"),Gl=Symbol.for("react.suspense_list"),Ki=Symbol.for("react.memo"),Ze=Symbol.for("react.lazy"),ou=Symbol.for("react.offscreen"),Uo=Symbol.iterator;function an(e){return e===null||typeof e!="object"?null:(e=Uo&&e[Uo]||e["@@iterator"],typeof e=="function"?e:null)}var A=Object.assign,wl;function gn(e){if(wl===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);wl=t&&t[1]||""}return`
`+wl+e}var kl=!1;function Sl(e,t){if(!e||kl)return"";kl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(f){var r=f}Reflect.construct(e,[],t)}else{try{t.call()}catch(f){r=f}e.call(t.prototype)}else{try{throw Error()}catch(f){r=f}e()}}catch(f){if(f&&r&&typeof f.stack=="string"){for(var l=f.stack.split(`
`),i=r.stack.split(`
`),o=l.length-1,s=i.length-1;1<=o&&0<=s&&l[o]!==i[s];)s--;for(;1<=o&&0<=s;o--,s--)if(l[o]!==i[s]){if(o!==1||s!==1)do if(o--,s--,0>s||l[o]!==i[s]){var u=`
`+l[o].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=o&&0<=s);break}}}finally{kl=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?gn(e):""}function Lc(e){switch(e.tag){case 5:return gn(e.type);case 16:return gn("Lazy");case 13:return gn("Suspense");case 19:return gn("SuspenseList");case 0:case 2:case 15:return e=Sl(e.type,!1),e;case 11:return e=Sl(e.type.render,!1),e;case 1:return e=Sl(e.type,!0),e;default:return""}}function Zl(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Mt:return"Fragment";case Ot:return"Portal";case Kl:return"Profiler";case Qi:return"StrictMode";case Xl:return"Suspense";case Gl:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case iu:return(e.displayName||"Context")+".Consumer";case lu:return(e._context.displayName||"Context")+".Provider";case Yi:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ki:return t=e.displayName||null,t!==null?t:Zl(e.type)||"Memo";case Ze:t=e._payload,e=e._init;try{return Zl(e(t))}catch{}}return null}function Oc(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Zl(t);case 8:return t===Qi?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ct(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function su(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Mc(e){var t=su(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function rr(e){e._valueTracker||(e._valueTracker=Mc(e))}function uu(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=su(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Tr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Jl(e,t){var n=t.checked;return A({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Vo(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=ct(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function au(e,t){t=t.checked,t!=null&&$i(e,"checked",t,!1)}function ql(e,t){au(e,t);var n=ct(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?bl(e,t.type,n):t.hasOwnProperty("defaultValue")&&bl(e,t.type,ct(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Ao(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function bl(e,t,n){(t!=="number"||Tr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var yn=Array.isArray;function $t(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+ct(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function ei(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(y(91));return A({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Bo(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(y(92));if(yn(n)){if(1<n.length)throw Error(y(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:ct(n)}}function cu(e,t){var n=ct(t.value),r=ct(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Ho(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function fu(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ti(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?fu(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var lr,du=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(lr=lr||document.createElement("div"),lr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=lr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function On(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var kn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Rc=["Webkit","ms","Moz","O"];Object.keys(kn).forEach(function(e){Rc.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),kn[t]=kn[e]})});function pu(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||kn.hasOwnProperty(e)&&kn[e]?(""+t).trim():t+"px"}function mu(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=pu(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var Fc=A({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ni(e,t){if(t){if(Fc[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(y(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(y(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(y(61))}if(t.style!=null&&typeof t.style!="object")throw Error(y(62))}}function ri(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var li=null;function Xi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ii=null,Qt=null,Yt=null;function $o(e){if(e=Jn(e)){if(typeof ii!="function")throw Error(y(280));var t=e.stateNode;t&&(t=il(t),ii(e.stateNode,e.type,t))}}function hu(e){Qt?Yt?Yt.push(e):Yt=[e]:Qt=e}function vu(){if(Qt){var e=Qt,t=Yt;if(Yt=Qt=null,$o(e),t)for(e=0;e<t.length;e++)$o(t[e])}}function gu(e,t){return e(t)}function yu(){}var Nl=!1;function xu(e,t,n){if(Nl)return e(t,n);Nl=!0;try{return gu(e,t,n)}finally{Nl=!1,(Qt!==null||Yt!==null)&&(yu(),vu())}}function Mn(e,t){var n=e.stateNode;if(n===null)return null;var r=il(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(y(231,t,typeof n));return n}var oi=!1;if($e)try{var cn={};Object.defineProperty(cn,"passive",{get:function(){oi=!0}}),window.addEventListener("test",cn,cn),window.removeEventListener("test",cn,cn)}catch{oi=!1}function Ic(e,t,n,r,l,i,o,s,u){var f=Array.prototype.slice.call(arguments,3);try{t.apply(n,f)}catch(v){this.onError(v)}}var Sn=!1,Lr=null,Or=!1,si=null,Dc={onError:function(e){Sn=!0,Lr=e}};function Wc(e,t,n,r,l,i,o,s,u){Sn=!1,Lr=null,Ic.apply(Dc,arguments)}function Uc(e,t,n,r,l,i,o,s,u){if(Wc.apply(this,arguments),Sn){if(Sn){var f=Lr;Sn=!1,Lr=null}else throw Error(y(198));Or||(Or=!0,si=f)}}function Tt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function wu(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Qo(e){if(Tt(e)!==e)throw Error(y(188))}function Vc(e){var t=e.alternate;if(!t){if(t=Tt(e),t===null)throw Error(y(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return Qo(l),e;if(i===r)return Qo(l),t;i=i.sibling}throw Error(y(188))}if(n.return!==r.return)n=l,r=i;else{for(var o=!1,s=l.child;s;){if(s===n){o=!0,n=l,r=i;break}if(s===r){o=!0,r=l,n=i;break}s=s.sibling}if(!o){for(s=i.child;s;){if(s===n){o=!0,n=i,r=l;break}if(s===r){o=!0,r=i,n=l;break}s=s.sibling}if(!o)throw Error(y(189))}}if(n.alternate!==r)throw Error(y(190))}if(n.tag!==3)throw Error(y(188));return n.stateNode.current===n?e:t}function ku(e){return e=Vc(e),e!==null?Su(e):null}function Su(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Su(e);if(t!==null)return t;e=e.sibling}return null}var Nu=ge.unstable_scheduleCallback,Yo=ge.unstable_cancelCallback,Ac=ge.unstable_shouldYield,Bc=ge.unstable_requestPaint,Q=ge.unstable_now,Hc=ge.unstable_getCurrentPriorityLevel,Gi=ge.unstable_ImmediatePriority,Eu=ge.unstable_UserBlockingPriority,Mr=ge.unstable_NormalPriority,$c=ge.unstable_LowPriority,zu=ge.unstable_IdlePriority,tl=null,De=null;function Qc(e){if(De&&typeof De.onCommitFiberRoot=="function")try{De.onCommitFiberRoot(tl,e,void 0,(e.current.flags&128)===128)}catch{}}var Le=Math.clz32?Math.clz32:Xc,Yc=Math.log,Kc=Math.LN2;function Xc(e){return e>>>=0,e===0?32:31-(Yc(e)/Kc|0)|0}var ir=64,or=4194304;function xn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Rr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,i=e.pingedLanes,o=n&268435455;if(o!==0){var s=o&~l;s!==0?r=xn(s):(i&=o,i!==0&&(r=xn(i)))}else o=n&~l,o!==0?r=xn(o):i!==0&&(r=xn(i));if(r===0)return 0;if(t!==0&&t!==r&&!(t&l)&&(l=r&-r,i=t&-t,l>=i||l===16&&(i&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Le(t),l=1<<n,r|=e[n],t&=~l;return r}function Gc(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Zc(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes;0<i;){var o=31-Le(i),s=1<<o,u=l[o];u===-1?(!(s&n)||s&r)&&(l[o]=Gc(s,t)):u<=t&&(e.expiredLanes|=s),i&=~s}}function ui(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function ju(){var e=ir;return ir<<=1,!(ir&4194240)&&(ir=64),e}function El(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Gn(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Le(t),e[t]=n}function Jc(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-Le(n),i=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~i}}function Zi(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Le(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var M=0;function Cu(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var _u,Ji,Pu,Tu,Lu,ai=!1,sr=[],nt=null,rt=null,lt=null,Rn=new Map,Fn=new Map,qe=[],qc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ko(e,t){switch(e){case"focusin":case"focusout":nt=null;break;case"dragenter":case"dragleave":rt=null;break;case"mouseover":case"mouseout":lt=null;break;case"pointerover":case"pointerout":Rn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fn.delete(t.pointerId)}}function fn(e,t,n,r,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[l]},t!==null&&(t=Jn(t),t!==null&&Ji(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function bc(e,t,n,r,l){switch(t){case"focusin":return nt=fn(nt,e,t,n,r,l),!0;case"dragenter":return rt=fn(rt,e,t,n,r,l),!0;case"mouseover":return lt=fn(lt,e,t,n,r,l),!0;case"pointerover":var i=l.pointerId;return Rn.set(i,fn(Rn.get(i)||null,e,t,n,r,l)),!0;case"gotpointercapture":return i=l.pointerId,Fn.set(i,fn(Fn.get(i)||null,e,t,n,r,l)),!0}return!1}function Ou(e){var t=xt(e.target);if(t!==null){var n=Tt(t);if(n!==null){if(t=n.tag,t===13){if(t=wu(n),t!==null){e.blockedOn=t,Lu(e.priority,function(){Pu(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function wr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ci(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);li=r,n.target.dispatchEvent(r),li=null}else return t=Jn(n),t!==null&&Ji(t),e.blockedOn=n,!1;t.shift()}return!0}function Xo(e,t,n){wr(e)&&n.delete(t)}function ef(){ai=!1,nt!==null&&wr(nt)&&(nt=null),rt!==null&&wr(rt)&&(rt=null),lt!==null&&wr(lt)&&(lt=null),Rn.forEach(Xo),Fn.forEach(Xo)}function dn(e,t){e.blockedOn===t&&(e.blockedOn=null,ai||(ai=!0,ge.unstable_scheduleCallback(ge.unstable_NormalPriority,ef)))}function In(e){function t(l){return dn(l,e)}if(0<sr.length){dn(sr[0],e);for(var n=1;n<sr.length;n++){var r=sr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(nt!==null&&dn(nt,e),rt!==null&&dn(rt,e),lt!==null&&dn(lt,e),Rn.forEach(t),Fn.forEach(t),n=0;n<qe.length;n++)r=qe[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<qe.length&&(n=qe[0],n.blockedOn===null);)Ou(n),n.blockedOn===null&&qe.shift()}var Kt=Xe.ReactCurrentBatchConfig,Fr=!0;function tf(e,t,n,r){var l=M,i=Kt.transition;Kt.transition=null;try{M=1,qi(e,t,n,r)}finally{M=l,Kt.transition=i}}function nf(e,t,n,r){var l=M,i=Kt.transition;Kt.transition=null;try{M=4,qi(e,t,n,r)}finally{M=l,Kt.transition=i}}function qi(e,t,n,r){if(Fr){var l=ci(e,t,n,r);if(l===null)Rl(e,t,r,Ir,n),Ko(e,r);else if(bc(l,e,t,n,r))r.stopPropagation();else if(Ko(e,r),t&4&&-1<qc.indexOf(e)){for(;l!==null;){var i=Jn(l);if(i!==null&&_u(i),i=ci(e,t,n,r),i===null&&Rl(e,t,r,Ir,n),i===l)break;l=i}l!==null&&r.stopPropagation()}else Rl(e,t,r,null,n)}}var Ir=null;function ci(e,t,n,r){if(Ir=null,e=Xi(r),e=xt(e),e!==null)if(t=Tt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=wu(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Ir=e,null}function Mu(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Hc()){case Gi:return 1;case Eu:return 4;case Mr:case $c:return 16;case zu:return 536870912;default:return 16}default:return 16}}var et=null,bi=null,kr=null;function Ru(){if(kr)return kr;var e,t=bi,n=t.length,r,l="value"in et?et.value:et.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===l[i-r];r++);return kr=l.slice(e,1<r?1-r:void 0)}function Sr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ur(){return!0}function Go(){return!1}function xe(e){function t(n,r,l,i,o){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(i):i[s]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?ur:Go,this.isPropagationStopped=Go,this}return A(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ur)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ur)},persist:function(){},isPersistent:ur}),t}var ln={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},eo=xe(ln),Zn=A({},ln,{view:0,detail:0}),rf=xe(Zn),zl,jl,pn,nl=A({},Zn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:to,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==pn&&(pn&&e.type==="mousemove"?(zl=e.screenX-pn.screenX,jl=e.screenY-pn.screenY):jl=zl=0,pn=e),zl)},movementY:function(e){return"movementY"in e?e.movementY:jl}}),Zo=xe(nl),lf=A({},nl,{dataTransfer:0}),of=xe(lf),sf=A({},Zn,{relatedTarget:0}),Cl=xe(sf),uf=A({},ln,{animationName:0,elapsedTime:0,pseudoElement:0}),af=xe(uf),cf=A({},ln,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ff=xe(cf),df=A({},ln,{data:0}),Jo=xe(df),pf={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},mf={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},hf={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vf(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=hf[e])?!!t[e]:!1}function to(){return vf}var gf=A({},Zn,{key:function(e){if(e.key){var t=pf[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Sr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?mf[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:to,charCode:function(e){return e.type==="keypress"?Sr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Sr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),yf=xe(gf),xf=A({},nl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qo=xe(xf),wf=A({},Zn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:to}),kf=xe(wf),Sf=A({},ln,{propertyName:0,elapsedTime:0,pseudoElement:0}),Nf=xe(Sf),Ef=A({},nl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),zf=xe(Ef),jf=[9,13,27,32],no=$e&&"CompositionEvent"in window,Nn=null;$e&&"documentMode"in document&&(Nn=document.documentMode);var Cf=$e&&"TextEvent"in window&&!Nn,Fu=$e&&(!no||Nn&&8<Nn&&11>=Nn),bo=" ",es=!1;function Iu(e,t){switch(e){case"keyup":return jf.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Du(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Rt=!1;function _f(e,t){switch(e){case"compositionend":return Du(t);case"keypress":return t.which!==32?null:(es=!0,bo);case"textInput":return e=t.data,e===bo&&es?null:e;default:return null}}function Pf(e,t){if(Rt)return e==="compositionend"||!no&&Iu(e,t)?(e=Ru(),kr=bi=et=null,Rt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Fu&&t.locale!=="ko"?null:t.data;default:return null}}var Tf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ts(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Tf[e.type]:t==="textarea"}function Wu(e,t,n,r){hu(r),t=Dr(t,"onChange"),0<t.length&&(n=new eo("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var En=null,Dn=null;function Lf(e){Gu(e,0)}function rl(e){var t=Dt(e);if(uu(t))return e}function Of(e,t){if(e==="change")return t}var Uu=!1;if($e){var _l;if($e){var Pl="oninput"in document;if(!Pl){var ns=document.createElement("div");ns.setAttribute("oninput","return;"),Pl=typeof ns.oninput=="function"}_l=Pl}else _l=!1;Uu=_l&&(!document.documentMode||9<document.documentMode)}function rs(){En&&(En.detachEvent("onpropertychange",Vu),Dn=En=null)}function Vu(e){if(e.propertyName==="value"&&rl(Dn)){var t=[];Wu(t,Dn,e,Xi(e)),xu(Lf,t)}}function Mf(e,t,n){e==="focusin"?(rs(),En=t,Dn=n,En.attachEvent("onpropertychange",Vu)):e==="focusout"&&rs()}function Rf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return rl(Dn)}function Ff(e,t){if(e==="click")return rl(t)}function If(e,t){if(e==="input"||e==="change")return rl(t)}function Df(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Me=typeof Object.is=="function"?Object.is:Df;function Wn(e,t){if(Me(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!Yl.call(t,l)||!Me(e[l],t[l]))return!1}return!0}function ls(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function is(e,t){var n=ls(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ls(n)}}function Au(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Au(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Bu(){for(var e=window,t=Tr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Tr(e.document)}return t}function ro(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Wf(e){var t=Bu(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Au(n.ownerDocument.documentElement,n)){if(r!==null&&ro(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,i=Math.min(r.start,l);r=r.end===void 0?i:Math.min(r.end,l),!e.extend&&i>r&&(l=r,r=i,i=l),l=is(n,i);var o=is(n,r);l&&o&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Uf=$e&&"documentMode"in document&&11>=document.documentMode,Ft=null,fi=null,zn=null,di=!1;function os(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;di||Ft==null||Ft!==Tr(r)||(r=Ft,"selectionStart"in r&&ro(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),zn&&Wn(zn,r)||(zn=r,r=Dr(fi,"onSelect"),0<r.length&&(t=new eo("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Ft)))}function ar(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var It={animationend:ar("Animation","AnimationEnd"),animationiteration:ar("Animation","AnimationIteration"),animationstart:ar("Animation","AnimationStart"),transitionend:ar("Transition","TransitionEnd")},Tl={},Hu={};$e&&(Hu=document.createElement("div").style,"AnimationEvent"in window||(delete It.animationend.animation,delete It.animationiteration.animation,delete It.animationstart.animation),"TransitionEvent"in window||delete It.transitionend.transition);function ll(e){if(Tl[e])return Tl[e];if(!It[e])return e;var t=It[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Hu)return Tl[e]=t[n];return e}var $u=ll("animationend"),Qu=ll("animationiteration"),Yu=ll("animationstart"),Ku=ll("transitionend"),Xu=new Map,ss="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function dt(e,t){Xu.set(e,t),Pt(t,[e])}for(var Ll=0;Ll<ss.length;Ll++){var Ol=ss[Ll],Vf=Ol.toLowerCase(),Af=Ol[0].toUpperCase()+Ol.slice(1);dt(Vf,"on"+Af)}dt($u,"onAnimationEnd");dt(Qu,"onAnimationIteration");dt(Yu,"onAnimationStart");dt("dblclick","onDoubleClick");dt("focusin","onFocus");dt("focusout","onBlur");dt(Ku,"onTransitionEnd");Zt("onMouseEnter",["mouseout","mouseover"]);Zt("onMouseLeave",["mouseout","mouseover"]);Zt("onPointerEnter",["pointerout","pointerover"]);Zt("onPointerLeave",["pointerout","pointerover"]);Pt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Pt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Pt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Pt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Pt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Pt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Bf=new Set("cancel close invalid load scroll toggle".split(" ").concat(wn));function us(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Uc(r,t,void 0,e),e.currentTarget=null}function Gu(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],u=s.instance,f=s.currentTarget;if(s=s.listener,u!==i&&l.isPropagationStopped())break e;us(l,s,f),i=u}else for(o=0;o<r.length;o++){if(s=r[o],u=s.instance,f=s.currentTarget,s=s.listener,u!==i&&l.isPropagationStopped())break e;us(l,s,f),i=u}}}if(Or)throw e=si,Or=!1,si=null,e}function F(e,t){var n=t[gi];n===void 0&&(n=t[gi]=new Set);var r=e+"__bubble";n.has(r)||(Zu(t,e,2,!1),n.add(r))}function Ml(e,t,n){var r=0;t&&(r|=4),Zu(n,e,r,t)}var cr="_reactListening"+Math.random().toString(36).slice(2);function Un(e){if(!e[cr]){e[cr]=!0,ru.forEach(function(n){n!=="selectionchange"&&(Bf.has(n)||Ml(n,!1,e),Ml(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[cr]||(t[cr]=!0,Ml("selectionchange",!1,t))}}function Zu(e,t,n,r){switch(Mu(t)){case 1:var l=tf;break;case 4:l=nf;break;default:l=qi}n=l.bind(null,t,n,e),l=void 0,!oi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function Rl(e,t,n,r,l){var i=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===l||s.nodeType===8&&s.parentNode===l)break;if(o===4)for(o=r.return;o!==null;){var u=o.tag;if((u===3||u===4)&&(u=o.stateNode.containerInfo,u===l||u.nodeType===8&&u.parentNode===l))return;o=o.return}for(;s!==null;){if(o=xt(s),o===null)return;if(u=o.tag,u===5||u===6){r=i=o;continue e}s=s.parentNode}}r=r.return}xu(function(){var f=i,v=Xi(n),h=[];e:{var m=Xu.get(e);if(m!==void 0){var x=eo,w=e;switch(e){case"keypress":if(Sr(n)===0)break e;case"keydown":case"keyup":x=yf;break;case"focusin":w="focus",x=Cl;break;case"focusout":w="blur",x=Cl;break;case"beforeblur":case"afterblur":x=Cl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=Zo;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=of;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=kf;break;case $u:case Qu:case Yu:x=af;break;case Ku:x=Nf;break;case"scroll":x=rf;break;case"wheel":x=zf;break;case"copy":case"cut":case"paste":x=ff;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=qo}var k=(t&4)!==0,D=!k&&e==="scroll",d=k?m!==null?m+"Capture":null:m;k=[];for(var c=f,p;c!==null;){p=c;var g=p.stateNode;if(p.tag===5&&g!==null&&(p=g,d!==null&&(g=Mn(c,d),g!=null&&k.push(Vn(c,g,p)))),D)break;c=c.return}0<k.length&&(m=new x(m,w,null,n,v),h.push({event:m,listeners:k}))}}if(!(t&7)){e:{if(m=e==="mouseover"||e==="pointerover",x=e==="mouseout"||e==="pointerout",m&&n!==li&&(w=n.relatedTarget||n.fromElement)&&(xt(w)||w[Qe]))break e;if((x||m)&&(m=v.window===v?v:(m=v.ownerDocument)?m.defaultView||m.parentWindow:window,x?(w=n.relatedTarget||n.toElement,x=f,w=w?xt(w):null,w!==null&&(D=Tt(w),w!==D||w.tag!==5&&w.tag!==6)&&(w=null)):(x=null,w=f),x!==w)){if(k=Zo,g="onMouseLeave",d="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(k=qo,g="onPointerLeave",d="onPointerEnter",c="pointer"),D=x==null?m:Dt(x),p=w==null?m:Dt(w),m=new k(g,c+"leave",x,n,v),m.target=D,m.relatedTarget=p,g=null,xt(v)===f&&(k=new k(d,c+"enter",w,n,v),k.target=p,k.relatedTarget=D,g=k),D=g,x&&w)t:{for(k=x,d=w,c=0,p=k;p;p=Lt(p))c++;for(p=0,g=d;g;g=Lt(g))p++;for(;0<c-p;)k=Lt(k),c--;for(;0<p-c;)d=Lt(d),p--;for(;c--;){if(k===d||d!==null&&k===d.alternate)break t;k=Lt(k),d=Lt(d)}k=null}else k=null;x!==null&&as(h,m,x,k,!1),w!==null&&D!==null&&as(h,D,w,k,!0)}}e:{if(m=f?Dt(f):window,x=m.nodeName&&m.nodeName.toLowerCase(),x==="select"||x==="input"&&m.type==="file")var N=Of;else if(ts(m))if(Uu)N=If;else{N=Rf;var z=Mf}else(x=m.nodeName)&&x.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(N=Ff);if(N&&(N=N(e,f))){Wu(h,N,n,v);break e}z&&z(e,m,f),e==="focusout"&&(z=m._wrapperState)&&z.controlled&&m.type==="number"&&bl(m,"number",m.value)}switch(z=f?Dt(f):window,e){case"focusin":(ts(z)||z.contentEditable==="true")&&(Ft=z,fi=f,zn=null);break;case"focusout":zn=fi=Ft=null;break;case"mousedown":di=!0;break;case"contextmenu":case"mouseup":case"dragend":di=!1,os(h,n,v);break;case"selectionchange":if(Uf)break;case"keydown":case"keyup":os(h,n,v)}var j;if(no)e:{switch(e){case"compositionstart":var C="onCompositionStart";break e;case"compositionend":C="onCompositionEnd";break e;case"compositionupdate":C="onCompositionUpdate";break e}C=void 0}else Rt?Iu(e,n)&&(C="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(C="onCompositionStart");C&&(Fu&&n.locale!=="ko"&&(Rt||C!=="onCompositionStart"?C==="onCompositionEnd"&&Rt&&(j=Ru()):(et=v,bi="value"in et?et.value:et.textContent,Rt=!0)),z=Dr(f,C),0<z.length&&(C=new Jo(C,e,null,n,v),h.push({event:C,listeners:z}),j?C.data=j:(j=Du(n),j!==null&&(C.data=j)))),(j=Cf?_f(e,n):Pf(e,n))&&(f=Dr(f,"onBeforeInput"),0<f.length&&(v=new Jo("onBeforeInput","beforeinput",null,n,v),h.push({event:v,listeners:f}),v.data=j))}Gu(h,t)})}function Vn(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Dr(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,i=l.stateNode;l.tag===5&&i!==null&&(l=i,i=Mn(e,n),i!=null&&r.unshift(Vn(e,i,l)),i=Mn(e,t),i!=null&&r.push(Vn(e,i,l))),e=e.return}return r}function Lt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function as(e,t,n,r,l){for(var i=t._reactName,o=[];n!==null&&n!==r;){var s=n,u=s.alternate,f=s.stateNode;if(u!==null&&u===r)break;s.tag===5&&f!==null&&(s=f,l?(u=Mn(n,i),u!=null&&o.unshift(Vn(n,u,s))):l||(u=Mn(n,i),u!=null&&o.push(Vn(n,u,s)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Hf=/\r\n?/g,$f=/\u0000|\uFFFD/g;function cs(e){return(typeof e=="string"?e:""+e).replace(Hf,`
`).replace($f,"")}function fr(e,t,n){if(t=cs(t),cs(e)!==t&&n)throw Error(y(425))}function Wr(){}var pi=null,mi=null;function hi(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var vi=typeof setTimeout=="function"?setTimeout:void 0,Qf=typeof clearTimeout=="function"?clearTimeout:void 0,fs=typeof Promise=="function"?Promise:void 0,Yf=typeof queueMicrotask=="function"?queueMicrotask:typeof fs<"u"?function(e){return fs.resolve(null).then(e).catch(Kf)}:vi;function Kf(e){setTimeout(function(){throw e})}function Fl(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),In(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);In(t)}function it(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function ds(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var on=Math.random().toString(36).slice(2),Ie="__reactFiber$"+on,An="__reactProps$"+on,Qe="__reactContainer$"+on,gi="__reactEvents$"+on,Xf="__reactListeners$"+on,Gf="__reactHandles$"+on;function xt(e){var t=e[Ie];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Qe]||n[Ie]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ds(e);e!==null;){if(n=e[Ie])return n;e=ds(e)}return t}e=n,n=e.parentNode}return null}function Jn(e){return e=e[Ie]||e[Qe],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Dt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(y(33))}function il(e){return e[An]||null}var yi=[],Wt=-1;function pt(e){return{current:e}}function I(e){0>Wt||(e.current=yi[Wt],yi[Wt]=null,Wt--)}function R(e,t){Wt++,yi[Wt]=e.current,e.current=t}var ft={},le=pt(ft),fe=pt(!1),Et=ft;function Jt(e,t){var n=e.type.contextTypes;if(!n)return ft;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},i;for(i in n)l[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function de(e){return e=e.childContextTypes,e!=null}function Ur(){I(fe),I(le)}function ps(e,t,n){if(le.current!==ft)throw Error(y(168));R(le,t),R(fe,n)}function Ju(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(y(108,Oc(e)||"Unknown",l));return A({},n,r)}function Vr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||ft,Et=le.current,R(le,e),R(fe,fe.current),!0}function ms(e,t,n){var r=e.stateNode;if(!r)throw Error(y(169));n?(e=Ju(e,t,Et),r.__reactInternalMemoizedMergedChildContext=e,I(fe),I(le),R(le,e)):I(fe),R(fe,n)}var Ve=null,ol=!1,Il=!1;function qu(e){Ve===null?Ve=[e]:Ve.push(e)}function Zf(e){ol=!0,qu(e)}function mt(){if(!Il&&Ve!==null){Il=!0;var e=0,t=M;try{var n=Ve;for(M=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Ve=null,ol=!1}catch(l){throw Ve!==null&&(Ve=Ve.slice(e+1)),Nu(Gi,mt),l}finally{M=t,Il=!1}}return null}var Ut=[],Vt=0,Ar=null,Br=0,we=[],ke=0,zt=null,Ae=1,Be="";function gt(e,t){Ut[Vt++]=Br,Ut[Vt++]=Ar,Ar=e,Br=t}function bu(e,t,n){we[ke++]=Ae,we[ke++]=Be,we[ke++]=zt,zt=e;var r=Ae;e=Be;var l=32-Le(r)-1;r&=~(1<<l),n+=1;var i=32-Le(t)+l;if(30<i){var o=l-l%5;i=(r&(1<<o)-1).toString(32),r>>=o,l-=o,Ae=1<<32-Le(t)+l|n<<l|r,Be=i+e}else Ae=1<<i|n<<l|r,Be=e}function lo(e){e.return!==null&&(gt(e,1),bu(e,1,0))}function io(e){for(;e===Ar;)Ar=Ut[--Vt],Ut[Vt]=null,Br=Ut[--Vt],Ut[Vt]=null;for(;e===zt;)zt=we[--ke],we[ke]=null,Be=we[--ke],we[ke]=null,Ae=we[--ke],we[ke]=null}var ve=null,he=null,W=!1,Te=null;function ea(e,t){var n=Se(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function hs(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,ve=e,he=it(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,ve=e,he=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=zt!==null?{id:Ae,overflow:Be}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Se(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,ve=e,he=null,!0):!1;default:return!1}}function xi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function wi(e){if(W){var t=he;if(t){var n=t;if(!hs(e,t)){if(xi(e))throw Error(y(418));t=it(n.nextSibling);var r=ve;t&&hs(e,t)?ea(r,n):(e.flags=e.flags&-4097|2,W=!1,ve=e)}}else{if(xi(e))throw Error(y(418));e.flags=e.flags&-4097|2,W=!1,ve=e}}}function vs(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;ve=e}function dr(e){if(e!==ve)return!1;if(!W)return vs(e),W=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!hi(e.type,e.memoizedProps)),t&&(t=he)){if(xi(e))throw ta(),Error(y(418));for(;t;)ea(e,t),t=it(t.nextSibling)}if(vs(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){he=it(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}he=null}}else he=ve?it(e.stateNode.nextSibling):null;return!0}function ta(){for(var e=he;e;)e=it(e.nextSibling)}function qt(){he=ve=null,W=!1}function oo(e){Te===null?Te=[e]:Te.push(e)}var Jf=Xe.ReactCurrentBatchConfig;function mn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(y(309));var r=n.stateNode}if(!r)throw Error(y(147,e));var l=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(o){var s=l.refs;o===null?delete s[i]:s[i]=o},t._stringRef=i,t)}if(typeof e!="string")throw Error(y(284));if(!n._owner)throw Error(y(290,e))}return e}function pr(e,t){throw e=Object.prototype.toString.call(t),Error(y(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function gs(e){var t=e._init;return t(e._payload)}function na(e){function t(d,c){if(e){var p=d.deletions;p===null?(d.deletions=[c],d.flags|=16):p.push(c)}}function n(d,c){if(!e)return null;for(;c!==null;)t(d,c),c=c.sibling;return null}function r(d,c){for(d=new Map;c!==null;)c.key!==null?d.set(c.key,c):d.set(c.index,c),c=c.sibling;return d}function l(d,c){return d=at(d,c),d.index=0,d.sibling=null,d}function i(d,c,p){return d.index=p,e?(p=d.alternate,p!==null?(p=p.index,p<c?(d.flags|=2,c):p):(d.flags|=2,c)):(d.flags|=1048576,c)}function o(d){return e&&d.alternate===null&&(d.flags|=2),d}function s(d,c,p,g){return c===null||c.tag!==6?(c=Hl(p,d.mode,g),c.return=d,c):(c=l(c,p),c.return=d,c)}function u(d,c,p,g){var N=p.type;return N===Mt?v(d,c,p.props.children,g,p.key):c!==null&&(c.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===Ze&&gs(N)===c.type)?(g=l(c,p.props),g.ref=mn(d,c,p),g.return=d,g):(g=Pr(p.type,p.key,p.props,null,d.mode,g),g.ref=mn(d,c,p),g.return=d,g)}function f(d,c,p,g){return c===null||c.tag!==4||c.stateNode.containerInfo!==p.containerInfo||c.stateNode.implementation!==p.implementation?(c=$l(p,d.mode,g),c.return=d,c):(c=l(c,p.children||[]),c.return=d,c)}function v(d,c,p,g,N){return c===null||c.tag!==7?(c=Nt(p,d.mode,g,N),c.return=d,c):(c=l(c,p),c.return=d,c)}function h(d,c,p){if(typeof c=="string"&&c!==""||typeof c=="number")return c=Hl(""+c,d.mode,p),c.return=d,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case nr:return p=Pr(c.type,c.key,c.props,null,d.mode,p),p.ref=mn(d,null,c),p.return=d,p;case Ot:return c=$l(c,d.mode,p),c.return=d,c;case Ze:var g=c._init;return h(d,g(c._payload),p)}if(yn(c)||an(c))return c=Nt(c,d.mode,p,null),c.return=d,c;pr(d,c)}return null}function m(d,c,p,g){var N=c!==null?c.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return N!==null?null:s(d,c,""+p,g);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case nr:return p.key===N?u(d,c,p,g):null;case Ot:return p.key===N?f(d,c,p,g):null;case Ze:return N=p._init,m(d,c,N(p._payload),g)}if(yn(p)||an(p))return N!==null?null:v(d,c,p,g,null);pr(d,p)}return null}function x(d,c,p,g,N){if(typeof g=="string"&&g!==""||typeof g=="number")return d=d.get(p)||null,s(c,d,""+g,N);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case nr:return d=d.get(g.key===null?p:g.key)||null,u(c,d,g,N);case Ot:return d=d.get(g.key===null?p:g.key)||null,f(c,d,g,N);case Ze:var z=g._init;return x(d,c,p,z(g._payload),N)}if(yn(g)||an(g))return d=d.get(p)||null,v(c,d,g,N,null);pr(c,g)}return null}function w(d,c,p,g){for(var N=null,z=null,j=c,C=c=0,H=null;j!==null&&C<p.length;C++){j.index>C?(H=j,j=null):H=j.sibling;var L=m(d,j,p[C],g);if(L===null){j===null&&(j=H);break}e&&j&&L.alternate===null&&t(d,j),c=i(L,c,C),z===null?N=L:z.sibling=L,z=L,j=H}if(C===p.length)return n(d,j),W&&gt(d,C),N;if(j===null){for(;C<p.length;C++)j=h(d,p[C],g),j!==null&&(c=i(j,c,C),z===null?N=j:z.sibling=j,z=j);return W&&gt(d,C),N}for(j=r(d,j);C<p.length;C++)H=x(j,d,C,p[C],g),H!==null&&(e&&H.alternate!==null&&j.delete(H.key===null?C:H.key),c=i(H,c,C),z===null?N=H:z.sibling=H,z=H);return e&&j.forEach(function(je){return t(d,je)}),W&&gt(d,C),N}function k(d,c,p,g){var N=an(p);if(typeof N!="function")throw Error(y(150));if(p=N.call(p),p==null)throw Error(y(151));for(var z=N=null,j=c,C=c=0,H=null,L=p.next();j!==null&&!L.done;C++,L=p.next()){j.index>C?(H=j,j=null):H=j.sibling;var je=m(d,j,L.value,g);if(je===null){j===null&&(j=H);break}e&&j&&je.alternate===null&&t(d,j),c=i(je,c,C),z===null?N=je:z.sibling=je,z=je,j=H}if(L.done)return n(d,j),W&&gt(d,C),N;if(j===null){for(;!L.done;C++,L=p.next())L=h(d,L.value,g),L!==null&&(c=i(L,c,C),z===null?N=L:z.sibling=L,z=L);return W&&gt(d,C),N}for(j=r(d,j);!L.done;C++,L=p.next())L=x(j,d,C,L.value,g),L!==null&&(e&&L.alternate!==null&&j.delete(L.key===null?C:L.key),c=i(L,c,C),z===null?N=L:z.sibling=L,z=L);return e&&j.forEach(function(sn){return t(d,sn)}),W&&gt(d,C),N}function D(d,c,p,g){if(typeof p=="object"&&p!==null&&p.type===Mt&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case nr:e:{for(var N=p.key,z=c;z!==null;){if(z.key===N){if(N=p.type,N===Mt){if(z.tag===7){n(d,z.sibling),c=l(z,p.props.children),c.return=d,d=c;break e}}else if(z.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===Ze&&gs(N)===z.type){n(d,z.sibling),c=l(z,p.props),c.ref=mn(d,z,p),c.return=d,d=c;break e}n(d,z);break}else t(d,z);z=z.sibling}p.type===Mt?(c=Nt(p.props.children,d.mode,g,p.key),c.return=d,d=c):(g=Pr(p.type,p.key,p.props,null,d.mode,g),g.ref=mn(d,c,p),g.return=d,d=g)}return o(d);case Ot:e:{for(z=p.key;c!==null;){if(c.key===z)if(c.tag===4&&c.stateNode.containerInfo===p.containerInfo&&c.stateNode.implementation===p.implementation){n(d,c.sibling),c=l(c,p.children||[]),c.return=d,d=c;break e}else{n(d,c);break}else t(d,c);c=c.sibling}c=$l(p,d.mode,g),c.return=d,d=c}return o(d);case Ze:return z=p._init,D(d,c,z(p._payload),g)}if(yn(p))return w(d,c,p,g);if(an(p))return k(d,c,p,g);pr(d,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,c!==null&&c.tag===6?(n(d,c.sibling),c=l(c,p),c.return=d,d=c):(n(d,c),c=Hl(p,d.mode,g),c.return=d,d=c),o(d)):n(d,c)}return D}var bt=na(!0),ra=na(!1),Hr=pt(null),$r=null,At=null,so=null;function uo(){so=At=$r=null}function ao(e){var t=Hr.current;I(Hr),e._currentValue=t}function ki(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Xt(e,t){$r=e,so=At=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(ce=!0),e.firstContext=null)}function Ee(e){var t=e._currentValue;if(so!==e)if(e={context:e,memoizedValue:t,next:null},At===null){if($r===null)throw Error(y(308));At=e,$r.dependencies={lanes:0,firstContext:e}}else At=At.next=e;return t}var wt=null;function co(e){wt===null?wt=[e]:wt.push(e)}function la(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,co(t)):(n.next=l.next,l.next=n),t.interleaved=n,Ye(e,r)}function Ye(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Je=!1;function fo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ia(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function He(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function ot(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,O&2){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,Ye(e,n)}return l=r.interleaved,l===null?(t.next=t,co(r)):(t.next=l.next,l.next=t),r.interleaved=t,Ye(e,n)}function Nr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Zi(e,n)}}function ys(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?l=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Qr(e,t,n,r){var l=e.updateQueue;Je=!1;var i=l.firstBaseUpdate,o=l.lastBaseUpdate,s=l.shared.pending;if(s!==null){l.shared.pending=null;var u=s,f=u.next;u.next=null,o===null?i=f:o.next=f,o=u;var v=e.alternate;v!==null&&(v=v.updateQueue,s=v.lastBaseUpdate,s!==o&&(s===null?v.firstBaseUpdate=f:s.next=f,v.lastBaseUpdate=u))}if(i!==null){var h=l.baseState;o=0,v=f=u=null,s=i;do{var m=s.lane,x=s.eventTime;if((r&m)===m){v!==null&&(v=v.next={eventTime:x,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var w=e,k=s;switch(m=t,x=n,k.tag){case 1:if(w=k.payload,typeof w=="function"){h=w.call(x,h,m);break e}h=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=k.payload,m=typeof w=="function"?w.call(x,h,m):w,m==null)break e;h=A({},h,m);break e;case 2:Je=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,m=l.effects,m===null?l.effects=[s]:m.push(s))}else x={eventTime:x,lane:m,tag:s.tag,payload:s.payload,callback:s.callback,next:null},v===null?(f=v=x,u=h):v=v.next=x,o|=m;if(s=s.next,s===null){if(s=l.shared.pending,s===null)break;m=s,s=m.next,m.next=null,l.lastBaseUpdate=m,l.shared.pending=null}}while(!0);if(v===null&&(u=h),l.baseState=u,l.firstBaseUpdate=f,l.lastBaseUpdate=v,t=l.shared.interleaved,t!==null){l=t;do o|=l.lane,l=l.next;while(l!==t)}else i===null&&(l.shared.lanes=0);Ct|=o,e.lanes=o,e.memoizedState=h}}function xs(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(y(191,l));l.call(r)}}}var qn={},We=pt(qn),Bn=pt(qn),Hn=pt(qn);function kt(e){if(e===qn)throw Error(y(174));return e}function po(e,t){switch(R(Hn,t),R(Bn,e),R(We,qn),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ti(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ti(t,e)}I(We),R(We,t)}function en(){I(We),I(Bn),I(Hn)}function oa(e){kt(Hn.current);var t=kt(We.current),n=ti(t,e.type);t!==n&&(R(Bn,e),R(We,n))}function mo(e){Bn.current===e&&(I(We),I(Bn))}var U=pt(0);function Yr(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Dl=[];function ho(){for(var e=0;e<Dl.length;e++)Dl[e]._workInProgressVersionPrimary=null;Dl.length=0}var Er=Xe.ReactCurrentDispatcher,Wl=Xe.ReactCurrentBatchConfig,jt=0,V=null,K=null,Z=null,Kr=!1,jn=!1,$n=0,qf=0;function te(){throw Error(y(321))}function vo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Me(e[n],t[n]))return!1;return!0}function go(e,t,n,r,l,i){if(jt=i,V=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Er.current=e===null||e.memoizedState===null?nd:rd,e=n(r,l),jn){i=0;do{if(jn=!1,$n=0,25<=i)throw Error(y(301));i+=1,Z=K=null,t.updateQueue=null,Er.current=ld,e=n(r,l)}while(jn)}if(Er.current=Xr,t=K!==null&&K.next!==null,jt=0,Z=K=V=null,Kr=!1,t)throw Error(y(300));return e}function yo(){var e=$n!==0;return $n=0,e}function Fe(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Z===null?V.memoizedState=Z=e:Z=Z.next=e,Z}function ze(){if(K===null){var e=V.alternate;e=e!==null?e.memoizedState:null}else e=K.next;var t=Z===null?V.memoizedState:Z.next;if(t!==null)Z=t,K=e;else{if(e===null)throw Error(y(310));K=e,e={memoizedState:K.memoizedState,baseState:K.baseState,baseQueue:K.baseQueue,queue:K.queue,next:null},Z===null?V.memoizedState=Z=e:Z=Z.next=e}return Z}function Qn(e,t){return typeof t=="function"?t(e):t}function Ul(e){var t=ze(),n=t.queue;if(n===null)throw Error(y(311));n.lastRenderedReducer=e;var r=K,l=r.baseQueue,i=n.pending;if(i!==null){if(l!==null){var o=l.next;l.next=i.next,i.next=o}r.baseQueue=l=i,n.pending=null}if(l!==null){i=l.next,r=r.baseState;var s=o=null,u=null,f=i;do{var v=f.lane;if((jt&v)===v)u!==null&&(u=u.next={lane:0,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null}),r=f.hasEagerState?f.eagerState:e(r,f.action);else{var h={lane:v,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null};u===null?(s=u=h,o=r):u=u.next=h,V.lanes|=v,Ct|=v}f=f.next}while(f!==null&&f!==i);u===null?o=r:u.next=s,Me(r,t.memoizedState)||(ce=!0),t.memoizedState=r,t.baseState=o,t.baseQueue=u,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do i=l.lane,V.lanes|=i,Ct|=i,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Vl(e){var t=ze(),n=t.queue;if(n===null)throw Error(y(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var o=l=l.next;do i=e(i,o.action),o=o.next;while(o!==l);Me(i,t.memoizedState)||(ce=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function sa(){}function ua(e,t){var n=V,r=ze(),l=t(),i=!Me(r.memoizedState,l);if(i&&(r.memoizedState=l,ce=!0),r=r.queue,xo(fa.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||Z!==null&&Z.memoizedState.tag&1){if(n.flags|=2048,Yn(9,ca.bind(null,n,r,l,t),void 0,null),J===null)throw Error(y(349));jt&30||aa(n,t,l)}return l}function aa(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=V.updateQueue,t===null?(t={lastEffect:null,stores:null},V.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ca(e,t,n,r){t.value=n,t.getSnapshot=r,da(t)&&pa(e)}function fa(e,t,n){return n(function(){da(t)&&pa(e)})}function da(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Me(e,n)}catch{return!0}}function pa(e){var t=Ye(e,1);t!==null&&Oe(t,e,1,-1)}function ws(e){var t=Fe();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Qn,lastRenderedState:e},t.queue=e,e=e.dispatch=td.bind(null,V,e),[t.memoizedState,e]}function Yn(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=V.updateQueue,t===null?(t={lastEffect:null,stores:null},V.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function ma(){return ze().memoizedState}function zr(e,t,n,r){var l=Fe();V.flags|=e,l.memoizedState=Yn(1|t,n,void 0,r===void 0?null:r)}function sl(e,t,n,r){var l=ze();r=r===void 0?null:r;var i=void 0;if(K!==null){var o=K.memoizedState;if(i=o.destroy,r!==null&&vo(r,o.deps)){l.memoizedState=Yn(t,n,i,r);return}}V.flags|=e,l.memoizedState=Yn(1|t,n,i,r)}function ks(e,t){return zr(8390656,8,e,t)}function xo(e,t){return sl(2048,8,e,t)}function ha(e,t){return sl(4,2,e,t)}function va(e,t){return sl(4,4,e,t)}function ga(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function ya(e,t,n){return n=n!=null?n.concat([e]):null,sl(4,4,ga.bind(null,t,e),n)}function wo(){}function xa(e,t){var n=ze();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&vo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function wa(e,t){var n=ze();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&vo(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function ka(e,t,n){return jt&21?(Me(n,t)||(n=ju(),V.lanes|=n,Ct|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,ce=!0),e.memoizedState=n)}function bf(e,t){var n=M;M=n!==0&&4>n?n:4,e(!0);var r=Wl.transition;Wl.transition={};try{e(!1),t()}finally{M=n,Wl.transition=r}}function Sa(){return ze().memoizedState}function ed(e,t,n){var r=ut(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Na(e))Ea(t,n);else if(n=la(e,t,n,r),n!==null){var l=oe();Oe(n,e,r,l),za(n,t,r)}}function td(e,t,n){var r=ut(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Na(e))Ea(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var o=t.lastRenderedState,s=i(o,n);if(l.hasEagerState=!0,l.eagerState=s,Me(s,o)){var u=t.interleaved;u===null?(l.next=l,co(t)):(l.next=u.next,u.next=l),t.interleaved=l;return}}catch{}finally{}n=la(e,t,l,r),n!==null&&(l=oe(),Oe(n,e,r,l),za(n,t,r))}}function Na(e){var t=e.alternate;return e===V||t!==null&&t===V}function Ea(e,t){jn=Kr=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function za(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Zi(e,n)}}var Xr={readContext:Ee,useCallback:te,useContext:te,useEffect:te,useImperativeHandle:te,useInsertionEffect:te,useLayoutEffect:te,useMemo:te,useReducer:te,useRef:te,useState:te,useDebugValue:te,useDeferredValue:te,useTransition:te,useMutableSource:te,useSyncExternalStore:te,useId:te,unstable_isNewReconciler:!1},nd={readContext:Ee,useCallback:function(e,t){return Fe().memoizedState=[e,t===void 0?null:t],e},useContext:Ee,useEffect:ks,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,zr(4194308,4,ga.bind(null,t,e),n)},useLayoutEffect:function(e,t){return zr(4194308,4,e,t)},useInsertionEffect:function(e,t){return zr(4,2,e,t)},useMemo:function(e,t){var n=Fe();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Fe();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=ed.bind(null,V,e),[r.memoizedState,e]},useRef:function(e){var t=Fe();return e={current:e},t.memoizedState=e},useState:ws,useDebugValue:wo,useDeferredValue:function(e){return Fe().memoizedState=e},useTransition:function(){var e=ws(!1),t=e[0];return e=bf.bind(null,e[1]),Fe().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=V,l=Fe();if(W){if(n===void 0)throw Error(y(407));n=n()}else{if(n=t(),J===null)throw Error(y(349));jt&30||aa(r,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,ks(fa.bind(null,r,i,e),[e]),r.flags|=2048,Yn(9,ca.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=Fe(),t=J.identifierPrefix;if(W){var n=Be,r=Ae;n=(r&~(1<<32-Le(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=$n++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=qf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},rd={readContext:Ee,useCallback:xa,useContext:Ee,useEffect:xo,useImperativeHandle:ya,useInsertionEffect:ha,useLayoutEffect:va,useMemo:wa,useReducer:Ul,useRef:ma,useState:function(){return Ul(Qn)},useDebugValue:wo,useDeferredValue:function(e){var t=ze();return ka(t,K.memoizedState,e)},useTransition:function(){var e=Ul(Qn)[0],t=ze().memoizedState;return[e,t]},useMutableSource:sa,useSyncExternalStore:ua,useId:Sa,unstable_isNewReconciler:!1},ld={readContext:Ee,useCallback:xa,useContext:Ee,useEffect:xo,useImperativeHandle:ya,useInsertionEffect:ha,useLayoutEffect:va,useMemo:wa,useReducer:Vl,useRef:ma,useState:function(){return Vl(Qn)},useDebugValue:wo,useDeferredValue:function(e){var t=ze();return K===null?t.memoizedState=e:ka(t,K.memoizedState,e)},useTransition:function(){var e=Vl(Qn)[0],t=ze().memoizedState;return[e,t]},useMutableSource:sa,useSyncExternalStore:ua,useId:Sa,unstable_isNewReconciler:!1};function _e(e,t){if(e&&e.defaultProps){t=A({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Si(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:A({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ul={isMounted:function(e){return(e=e._reactInternals)?Tt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=oe(),l=ut(e),i=He(r,l);i.payload=t,n!=null&&(i.callback=n),t=ot(e,i,l),t!==null&&(Oe(t,e,l,r),Nr(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=oe(),l=ut(e),i=He(r,l);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=ot(e,i,l),t!==null&&(Oe(t,e,l,r),Nr(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=oe(),r=ut(e),l=He(n,r);l.tag=2,t!=null&&(l.callback=t),t=ot(e,l,r),t!==null&&(Oe(t,e,r,n),Nr(t,e,r))}};function Ss(e,t,n,r,l,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,o):t.prototype&&t.prototype.isPureReactComponent?!Wn(n,r)||!Wn(l,i):!0}function ja(e,t,n){var r=!1,l=ft,i=t.contextType;return typeof i=="object"&&i!==null?i=Ee(i):(l=de(t)?Et:le.current,r=t.contextTypes,i=(r=r!=null)?Jt(e,l):ft),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ul,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=i),t}function Ns(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&ul.enqueueReplaceState(t,t.state,null)}function Ni(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},fo(e);var i=t.contextType;typeof i=="object"&&i!==null?l.context=Ee(i):(i=de(t)?Et:le.current,l.context=Jt(e,i)),l.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Si(e,t,i,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&ul.enqueueReplaceState(l,l.state,null),Qr(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function tn(e,t){try{var n="",r=t;do n+=Lc(r),r=r.return;while(r);var l=n}catch(i){l=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:l,digest:null}}function Al(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Ei(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var id=typeof WeakMap=="function"?WeakMap:Map;function Ca(e,t,n){n=He(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Zr||(Zr=!0,Ri=r),Ei(e,t)},n}function _a(e,t,n){n=He(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){Ei(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Ei(e,t),typeof r!="function"&&(st===null?st=new Set([this]):st.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),n}function Es(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new id;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=xd.bind(null,e,t,n),t.then(e,e))}function zs(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function js(e,t,n,r,l){return e.mode&1?(e.flags|=65536,e.lanes=l,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=He(-1,1),t.tag=2,ot(n,t,1))),n.lanes|=1),e)}var od=Xe.ReactCurrentOwner,ce=!1;function ie(e,t,n,r){t.child=e===null?ra(t,null,n,r):bt(t,e.child,n,r)}function Cs(e,t,n,r,l){n=n.render;var i=t.ref;return Xt(t,l),r=go(e,t,n,r,i,l),n=yo(),e!==null&&!ce?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Ke(e,t,l)):(W&&n&&lo(t),t.flags|=1,ie(e,t,r,l),t.child)}function _s(e,t,n,r,l){if(e===null){var i=n.type;return typeof i=="function"&&!_o(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,Pa(e,t,i,r,l)):(e=Pr(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!(e.lanes&l)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:Wn,n(o,r)&&e.ref===t.ref)return Ke(e,t,l)}return t.flags|=1,e=at(i,r),e.ref=t.ref,e.return=t,t.child=e}function Pa(e,t,n,r,l){if(e!==null){var i=e.memoizedProps;if(Wn(i,r)&&e.ref===t.ref)if(ce=!1,t.pendingProps=r=i,(e.lanes&l)!==0)e.flags&131072&&(ce=!0);else return t.lanes=e.lanes,Ke(e,t,l)}return zi(e,t,n,r,l)}function Ta(e,t,n){var r=t.pendingProps,l=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},R(Ht,me),me|=n;else{if(!(n&1073741824))return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,R(Ht,me),me|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,R(Ht,me),me|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,R(Ht,me),me|=r;return ie(e,t,l,n),t.child}function La(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function zi(e,t,n,r,l){var i=de(n)?Et:le.current;return i=Jt(t,i),Xt(t,l),n=go(e,t,n,r,i,l),r=yo(),e!==null&&!ce?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Ke(e,t,l)):(W&&r&&lo(t),t.flags|=1,ie(e,t,n,l),t.child)}function Ps(e,t,n,r,l){if(de(n)){var i=!0;Vr(t)}else i=!1;if(Xt(t,l),t.stateNode===null)jr(e,t),ja(t,n,r),Ni(t,n,r,l),r=!0;else if(e===null){var o=t.stateNode,s=t.memoizedProps;o.props=s;var u=o.context,f=n.contextType;typeof f=="object"&&f!==null?f=Ee(f):(f=de(n)?Et:le.current,f=Jt(t,f));var v=n.getDerivedStateFromProps,h=typeof v=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==r||u!==f)&&Ns(t,o,r,f),Je=!1;var m=t.memoizedState;o.state=m,Qr(t,r,o,l),u=t.memoizedState,s!==r||m!==u||fe.current||Je?(typeof v=="function"&&(Si(t,n,v,r),u=t.memoizedState),(s=Je||Ss(t,n,s,r,m,u,f))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=u),o.props=r,o.state=u,o.context=f,r=s):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,ia(e,t),s=t.memoizedProps,f=t.type===t.elementType?s:_e(t.type,s),o.props=f,h=t.pendingProps,m=o.context,u=n.contextType,typeof u=="object"&&u!==null?u=Ee(u):(u=de(n)?Et:le.current,u=Jt(t,u));var x=n.getDerivedStateFromProps;(v=typeof x=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==h||m!==u)&&Ns(t,o,r,u),Je=!1,m=t.memoizedState,o.state=m,Qr(t,r,o,l);var w=t.memoizedState;s!==h||m!==w||fe.current||Je?(typeof x=="function"&&(Si(t,n,x,r),w=t.memoizedState),(f=Je||Ss(t,n,f,r,m,w,u)||!1)?(v||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,w,u),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,w,u)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=w),o.props=r,o.state=w,o.context=u,r=f):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),r=!1)}return ji(e,t,n,r,i,l)}function ji(e,t,n,r,l,i){La(e,t);var o=(t.flags&128)!==0;if(!r&&!o)return l&&ms(t,n,!1),Ke(e,t,i);r=t.stateNode,od.current=t;var s=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&o?(t.child=bt(t,e.child,null,i),t.child=bt(t,null,s,i)):ie(e,t,s,i),t.memoizedState=r.state,l&&ms(t,n,!0),t.child}function Oa(e){var t=e.stateNode;t.pendingContext?ps(e,t.pendingContext,t.pendingContext!==t.context):t.context&&ps(e,t.context,!1),po(e,t.containerInfo)}function Ts(e,t,n,r,l){return qt(),oo(l),t.flags|=256,ie(e,t,n,r),t.child}var Ci={dehydrated:null,treeContext:null,retryLane:0};function _i(e){return{baseLanes:e,cachePool:null,transitions:null}}function Ma(e,t,n){var r=t.pendingProps,l=U.current,i=!1,o=(t.flags&128)!==0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(l&2)!==0),s?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),R(U,l&1),e===null)return wi(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(o=r.children,e=r.fallback,i?(r=t.mode,i=t.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=fl(o,r,0,null),e=Nt(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=_i(n),t.memoizedState=Ci,e):ko(t,o));if(l=e.memoizedState,l!==null&&(s=l.dehydrated,s!==null))return sd(e,t,o,r,s,l,n);if(i){i=r.fallback,o=t.mode,l=e.child,s=l.sibling;var u={mode:"hidden",children:r.children};return!(o&1)&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=u,t.deletions=null):(r=at(l,u),r.subtreeFlags=l.subtreeFlags&14680064),s!==null?i=at(s,i):(i=Nt(i,o,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,o=e.child.memoizedState,o=o===null?_i(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=e.childLanes&~n,t.memoizedState=Ci,r}return i=e.child,e=i.sibling,r=at(i,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function ko(e,t){return t=fl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function mr(e,t,n,r){return r!==null&&oo(r),bt(t,e.child,null,n),e=ko(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function sd(e,t,n,r,l,i,o){if(n)return t.flags&256?(t.flags&=-257,r=Al(Error(y(422))),mr(e,t,o,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,l=t.mode,r=fl({mode:"visible",children:r.children},l,0,null),i=Nt(i,l,o,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,t.mode&1&&bt(t,e.child,null,o),t.child.memoizedState=_i(o),t.memoizedState=Ci,i);if(!(t.mode&1))return mr(e,t,o,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var s=r.dgst;return r=s,i=Error(y(419)),r=Al(i,r,void 0),mr(e,t,o,r)}if(s=(o&e.childLanes)!==0,ce||s){if(r=J,r!==null){switch(o&-o){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=l&(r.suspendedLanes|o)?0:l,l!==0&&l!==i.retryLane&&(i.retryLane=l,Ye(e,l),Oe(r,e,l,-1))}return Co(),r=Al(Error(y(421))),mr(e,t,o,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=wd.bind(null,e),l._reactRetry=t,null):(e=i.treeContext,he=it(l.nextSibling),ve=t,W=!0,Te=null,e!==null&&(we[ke++]=Ae,we[ke++]=Be,we[ke++]=zt,Ae=e.id,Be=e.overflow,zt=t),t=ko(t,r.children),t.flags|=4096,t)}function Ls(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ki(e.return,t,n)}function Bl(e,t,n,r,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=l)}function Ra(e,t,n){var r=t.pendingProps,l=r.revealOrder,i=r.tail;if(ie(e,t,r.children,n),r=U.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ls(e,n,t);else if(e.tag===19)Ls(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(R(U,r),!(t.mode&1))t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&Yr(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Bl(t,!1,l,n,i);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Yr(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Bl(t,!0,n,null,i);break;case"together":Bl(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function jr(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Ke(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ct|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(y(153));if(t.child!==null){for(e=t.child,n=at(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=at(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ud(e,t,n){switch(t.tag){case 3:Oa(t),qt();break;case 5:oa(t);break;case 1:de(t.type)&&Vr(t);break;case 4:po(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;R(Hr,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(R(U,U.current&1),t.flags|=128,null):n&t.child.childLanes?Ma(e,t,n):(R(U,U.current&1),e=Ke(e,t,n),e!==null?e.sibling:null);R(U,U.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Ra(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),R(U,U.current),r)break;return null;case 22:case 23:return t.lanes=0,Ta(e,t,n)}return Ke(e,t,n)}var Fa,Pi,Ia,Da;Fa=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Pi=function(){};Ia=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,kt(We.current);var i=null;switch(n){case"input":l=Jl(e,l),r=Jl(e,r),i=[];break;case"select":l=A({},l,{value:void 0}),r=A({},r,{value:void 0}),i=[];break;case"textarea":l=ei(e,l),r=ei(e,r),i=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Wr)}ni(n,r);var o;n=null;for(f in l)if(!r.hasOwnProperty(f)&&l.hasOwnProperty(f)&&l[f]!=null)if(f==="style"){var s=l[f];for(o in s)s.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else f!=="dangerouslySetInnerHTML"&&f!=="children"&&f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&f!=="autoFocus"&&(Ln.hasOwnProperty(f)?i||(i=[]):(i=i||[]).push(f,null));for(f in r){var u=r[f];if(s=l!=null?l[f]:void 0,r.hasOwnProperty(f)&&u!==s&&(u!=null||s!=null))if(f==="style")if(s){for(o in s)!s.hasOwnProperty(o)||u&&u.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in u)u.hasOwnProperty(o)&&s[o]!==u[o]&&(n||(n={}),n[o]=u[o])}else n||(i||(i=[]),i.push(f,n)),n=u;else f==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,s=s?s.__html:void 0,u!=null&&s!==u&&(i=i||[]).push(f,u)):f==="children"?typeof u!="string"&&typeof u!="number"||(i=i||[]).push(f,""+u):f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&(Ln.hasOwnProperty(f)?(u!=null&&f==="onScroll"&&F("scroll",e),i||s===u||(i=[])):(i=i||[]).push(f,u))}n&&(i=i||[]).push("style",n);var f=i;(t.updateQueue=f)&&(t.flags|=4)}};Da=function(e,t,n,r){n!==r&&(t.flags|=4)};function hn(e,t){if(!W)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ne(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function ad(e,t,n){var r=t.pendingProps;switch(io(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ne(t),null;case 1:return de(t.type)&&Ur(),ne(t),null;case 3:return r=t.stateNode,en(),I(fe),I(le),ho(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(dr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Te!==null&&(Di(Te),Te=null))),Pi(e,t),ne(t),null;case 5:mo(t);var l=kt(Hn.current);if(n=t.type,e!==null&&t.stateNode!=null)Ia(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(y(166));return ne(t),null}if(e=kt(We.current),dr(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[Ie]=t,r[An]=i,e=(t.mode&1)!==0,n){case"dialog":F("cancel",r),F("close",r);break;case"iframe":case"object":case"embed":F("load",r);break;case"video":case"audio":for(l=0;l<wn.length;l++)F(wn[l],r);break;case"source":F("error",r);break;case"img":case"image":case"link":F("error",r),F("load",r);break;case"details":F("toggle",r);break;case"input":Vo(r,i),F("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},F("invalid",r);break;case"textarea":Bo(r,i),F("invalid",r)}ni(n,i),l=null;for(var o in i)if(i.hasOwnProperty(o)){var s=i[o];o==="children"?typeof s=="string"?r.textContent!==s&&(i.suppressHydrationWarning!==!0&&fr(r.textContent,s,e),l=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(i.suppressHydrationWarning!==!0&&fr(r.textContent,s,e),l=["children",""+s]):Ln.hasOwnProperty(o)&&s!=null&&o==="onScroll"&&F("scroll",r)}switch(n){case"input":rr(r),Ao(r,i,!0);break;case"textarea":rr(r),Ho(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Wr)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{o=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=fu(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(n,{is:r.is}):(e=o.createElement(n),n==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,n),e[Ie]=t,e[An]=r,Fa(e,t,!1,!1),t.stateNode=e;e:{switch(o=ri(n,r),n){case"dialog":F("cancel",e),F("close",e),l=r;break;case"iframe":case"object":case"embed":F("load",e),l=r;break;case"video":case"audio":for(l=0;l<wn.length;l++)F(wn[l],e);l=r;break;case"source":F("error",e),l=r;break;case"img":case"image":case"link":F("error",e),F("load",e),l=r;break;case"details":F("toggle",e),l=r;break;case"input":Vo(e,r),l=Jl(e,r),F("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=A({},r,{value:void 0}),F("invalid",e);break;case"textarea":Bo(e,r),l=ei(e,r),F("invalid",e);break;default:l=r}ni(n,l),s=l;for(i in s)if(s.hasOwnProperty(i)){var u=s[i];i==="style"?mu(e,u):i==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&du(e,u)):i==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&On(e,u):typeof u=="number"&&On(e,""+u):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Ln.hasOwnProperty(i)?u!=null&&i==="onScroll"&&F("scroll",e):u!=null&&$i(e,i,u,o))}switch(n){case"input":rr(e),Ao(e,r,!1);break;case"textarea":rr(e),Ho(e);break;case"option":r.value!=null&&e.setAttribute("value",""+ct(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?$t(e,!!r.multiple,i,!1):r.defaultValue!=null&&$t(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=Wr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ne(t),null;case 6:if(e&&t.stateNode!=null)Da(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(y(166));if(n=kt(Hn.current),kt(We.current),dr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Ie]=t,(i=r.nodeValue!==n)&&(e=ve,e!==null))switch(e.tag){case 3:fr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&fr(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Ie]=t,t.stateNode=r}return ne(t),null;case 13:if(I(U),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(W&&he!==null&&t.mode&1&&!(t.flags&128))ta(),qt(),t.flags|=98560,i=!1;else if(i=dr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(y(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(y(317));i[Ie]=t}else qt(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ne(t),i=!1}else Te!==null&&(Di(Te),Te=null),i=!0;if(!i)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||U.current&1?X===0&&(X=3):Co())),t.updateQueue!==null&&(t.flags|=4),ne(t),null);case 4:return en(),Pi(e,t),e===null&&Un(t.stateNode.containerInfo),ne(t),null;case 10:return ao(t.type._context),ne(t),null;case 17:return de(t.type)&&Ur(),ne(t),null;case 19:if(I(U),i=t.memoizedState,i===null)return ne(t),null;if(r=(t.flags&128)!==0,o=i.rendering,o===null)if(r)hn(i,!1);else{if(X!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Yr(e),o!==null){for(t.flags|=128,hn(i,!1),r=o.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,e=o.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return R(U,U.current&1|2),t.child}e=e.sibling}i.tail!==null&&Q()>nn&&(t.flags|=128,r=!0,hn(i,!1),t.lanes=4194304)}else{if(!r)if(e=Yr(o),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),hn(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!W)return ne(t),null}else 2*Q()-i.renderingStartTime>nn&&n!==1073741824&&(t.flags|=128,r=!0,hn(i,!1),t.lanes=4194304);i.isBackwards?(o.sibling=t.child,t.child=o):(n=i.last,n!==null?n.sibling=o:t.child=o,i.last=o)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Q(),t.sibling=null,n=U.current,R(U,r?n&1|2:n&1),t):(ne(t),null);case 22:case 23:return jo(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?me&1073741824&&(ne(t),t.subtreeFlags&6&&(t.flags|=8192)):ne(t),null;case 24:return null;case 25:return null}throw Error(y(156,t.tag))}function cd(e,t){switch(io(t),t.tag){case 1:return de(t.type)&&Ur(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return en(),I(fe),I(le),ho(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return mo(t),null;case 13:if(I(U),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(y(340));qt()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return I(U),null;case 4:return en(),null;case 10:return ao(t.type._context),null;case 22:case 23:return jo(),null;case 24:return null;default:return null}}var hr=!1,re=!1,fd=typeof WeakSet=="function"?WeakSet:Set,S=null;function Bt(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){B(e,t,r)}else n.current=null}function Ti(e,t,n){try{n()}catch(r){B(e,t,r)}}var Os=!1;function dd(e,t){if(pi=Fr,e=Bu(),ro(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,s=-1,u=-1,f=0,v=0,h=e,m=null;t:for(;;){for(var x;h!==n||l!==0&&h.nodeType!==3||(s=o+l),h!==i||r!==0&&h.nodeType!==3||(u=o+r),h.nodeType===3&&(o+=h.nodeValue.length),(x=h.firstChild)!==null;)m=h,h=x;for(;;){if(h===e)break t;if(m===n&&++f===l&&(s=o),m===i&&++v===r&&(u=o),(x=h.nextSibling)!==null)break;h=m,m=h.parentNode}h=x}n=s===-1||u===-1?null:{start:s,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(mi={focusedElem:e,selectionRange:n},Fr=!1,S=t;S!==null;)if(t=S,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,S=e;else for(;S!==null;){t=S;try{var w=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(w!==null){var k=w.memoizedProps,D=w.memoizedState,d=t.stateNode,c=d.getSnapshotBeforeUpdate(t.elementType===t.type?k:_e(t.type,k),D);d.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(y(163))}}catch(g){B(t,t.return,g)}if(e=t.sibling,e!==null){e.return=t.return,S=e;break}S=t.return}return w=Os,Os=!1,w}function Cn(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var i=l.destroy;l.destroy=void 0,i!==void 0&&Ti(t,n,i)}l=l.next}while(l!==r)}}function al(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Li(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Wa(e){var t=e.alternate;t!==null&&(e.alternate=null,Wa(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ie],delete t[An],delete t[gi],delete t[Xf],delete t[Gf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Ua(e){return e.tag===5||e.tag===3||e.tag===4}function Ms(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ua(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Oi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Wr));else if(r!==4&&(e=e.child,e!==null))for(Oi(e,t,n),e=e.sibling;e!==null;)Oi(e,t,n),e=e.sibling}function Mi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Mi(e,t,n),e=e.sibling;e!==null;)Mi(e,t,n),e=e.sibling}var q=null,Pe=!1;function Ge(e,t,n){for(n=n.child;n!==null;)Va(e,t,n),n=n.sibling}function Va(e,t,n){if(De&&typeof De.onCommitFiberUnmount=="function")try{De.onCommitFiberUnmount(tl,n)}catch{}switch(n.tag){case 5:re||Bt(n,t);case 6:var r=q,l=Pe;q=null,Ge(e,t,n),q=r,Pe=l,q!==null&&(Pe?(e=q,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):q.removeChild(n.stateNode));break;case 18:q!==null&&(Pe?(e=q,n=n.stateNode,e.nodeType===8?Fl(e.parentNode,n):e.nodeType===1&&Fl(e,n),In(e)):Fl(q,n.stateNode));break;case 4:r=q,l=Pe,q=n.stateNode.containerInfo,Pe=!0,Ge(e,t,n),q=r,Pe=l;break;case 0:case 11:case 14:case 15:if(!re&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var i=l,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Ti(n,t,o),l=l.next}while(l!==r)}Ge(e,t,n);break;case 1:if(!re&&(Bt(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){B(n,t,s)}Ge(e,t,n);break;case 21:Ge(e,t,n);break;case 22:n.mode&1?(re=(r=re)||n.memoizedState!==null,Ge(e,t,n),re=r):Ge(e,t,n);break;default:Ge(e,t,n)}}function Rs(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new fd),t.forEach(function(r){var l=kd.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function Ce(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var i=e,o=t,s=o;e:for(;s!==null;){switch(s.tag){case 5:q=s.stateNode,Pe=!1;break e;case 3:q=s.stateNode.containerInfo,Pe=!0;break e;case 4:q=s.stateNode.containerInfo,Pe=!0;break e}s=s.return}if(q===null)throw Error(y(160));Va(i,o,l),q=null,Pe=!1;var u=l.alternate;u!==null&&(u.return=null),l.return=null}catch(f){B(l,t,f)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Aa(t,e),t=t.sibling}function Aa(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Ce(t,e),Re(e),r&4){try{Cn(3,e,e.return),al(3,e)}catch(k){B(e,e.return,k)}try{Cn(5,e,e.return)}catch(k){B(e,e.return,k)}}break;case 1:Ce(t,e),Re(e),r&512&&n!==null&&Bt(n,n.return);break;case 5:if(Ce(t,e),Re(e),r&512&&n!==null&&Bt(n,n.return),e.flags&32){var l=e.stateNode;try{On(l,"")}catch(k){B(e,e.return,k)}}if(r&4&&(l=e.stateNode,l!=null)){var i=e.memoizedProps,o=n!==null?n.memoizedProps:i,s=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{s==="input"&&i.type==="radio"&&i.name!=null&&au(l,i),ri(s,o);var f=ri(s,i);for(o=0;o<u.length;o+=2){var v=u[o],h=u[o+1];v==="style"?mu(l,h):v==="dangerouslySetInnerHTML"?du(l,h):v==="children"?On(l,h):$i(l,v,h,f)}switch(s){case"input":ql(l,i);break;case"textarea":cu(l,i);break;case"select":var m=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!i.multiple;var x=i.value;x!=null?$t(l,!!i.multiple,x,!1):m!==!!i.multiple&&(i.defaultValue!=null?$t(l,!!i.multiple,i.defaultValue,!0):$t(l,!!i.multiple,i.multiple?[]:"",!1))}l[An]=i}catch(k){B(e,e.return,k)}}break;case 6:if(Ce(t,e),Re(e),r&4){if(e.stateNode===null)throw Error(y(162));l=e.stateNode,i=e.memoizedProps;try{l.nodeValue=i}catch(k){B(e,e.return,k)}}break;case 3:if(Ce(t,e),Re(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{In(t.containerInfo)}catch(k){B(e,e.return,k)}break;case 4:Ce(t,e),Re(e);break;case 13:Ce(t,e),Re(e),l=e.child,l.flags&8192&&(i=l.memoizedState!==null,l.stateNode.isHidden=i,!i||l.alternate!==null&&l.alternate.memoizedState!==null||(Eo=Q())),r&4&&Rs(e);break;case 22:if(v=n!==null&&n.memoizedState!==null,e.mode&1?(re=(f=re)||v,Ce(t,e),re=f):Ce(t,e),Re(e),r&8192){if(f=e.memoizedState!==null,(e.stateNode.isHidden=f)&&!v&&e.mode&1)for(S=e,v=e.child;v!==null;){for(h=S=v;S!==null;){switch(m=S,x=m.child,m.tag){case 0:case 11:case 14:case 15:Cn(4,m,m.return);break;case 1:Bt(m,m.return);var w=m.stateNode;if(typeof w.componentWillUnmount=="function"){r=m,n=m.return;try{t=r,w.props=t.memoizedProps,w.state=t.memoizedState,w.componentWillUnmount()}catch(k){B(r,n,k)}}break;case 5:Bt(m,m.return);break;case 22:if(m.memoizedState!==null){Is(h);continue}}x!==null?(x.return=m,S=x):Is(h)}v=v.sibling}e:for(v=null,h=e;;){if(h.tag===5){if(v===null){v=h;try{l=h.stateNode,f?(i=l.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(s=h.stateNode,u=h.memoizedProps.style,o=u!=null&&u.hasOwnProperty("display")?u.display:null,s.style.display=pu("display",o))}catch(k){B(e,e.return,k)}}}else if(h.tag===6){if(v===null)try{h.stateNode.nodeValue=f?"":h.memoizedProps}catch(k){B(e,e.return,k)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===e)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===e)break e;for(;h.sibling===null;){if(h.return===null||h.return===e)break e;v===h&&(v=null),h=h.return}v===h&&(v=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ce(t,e),Re(e),r&4&&Rs(e);break;case 21:break;default:Ce(t,e),Re(e)}}function Re(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Ua(n)){var r=n;break e}n=n.return}throw Error(y(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(On(l,""),r.flags&=-33);var i=Ms(e);Mi(e,i,l);break;case 3:case 4:var o=r.stateNode.containerInfo,s=Ms(e);Oi(e,s,o);break;default:throw Error(y(161))}}catch(u){B(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function pd(e,t,n){S=e,Ba(e)}function Ba(e,t,n){for(var r=(e.mode&1)!==0;S!==null;){var l=S,i=l.child;if(l.tag===22&&r){var o=l.memoizedState!==null||hr;if(!o){var s=l.alternate,u=s!==null&&s.memoizedState!==null||re;s=hr;var f=re;if(hr=o,(re=u)&&!f)for(S=l;S!==null;)o=S,u=o.child,o.tag===22&&o.memoizedState!==null?Ds(l):u!==null?(u.return=o,S=u):Ds(l);for(;i!==null;)S=i,Ba(i),i=i.sibling;S=l,hr=s,re=f}Fs(e)}else l.subtreeFlags&8772&&i!==null?(i.return=l,S=i):Fs(e)}}function Fs(e){for(;S!==null;){var t=S;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:re||al(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!re)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:_e(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&xs(t,i,r);break;case 3:var o=t.updateQueue;if(o!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}xs(t,o,n)}break;case 5:var s=t.stateNode;if(n===null&&t.flags&4){n=s;var u=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var f=t.alternate;if(f!==null){var v=f.memoizedState;if(v!==null){var h=v.dehydrated;h!==null&&In(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(y(163))}re||t.flags&512&&Li(t)}catch(m){B(t,t.return,m)}}if(t===e){S=null;break}if(n=t.sibling,n!==null){n.return=t.return,S=n;break}S=t.return}}function Is(e){for(;S!==null;){var t=S;if(t===e){S=null;break}var n=t.sibling;if(n!==null){n.return=t.return,S=n;break}S=t.return}}function Ds(e){for(;S!==null;){var t=S;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{al(4,t)}catch(u){B(t,n,u)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(u){B(t,l,u)}}var i=t.return;try{Li(t)}catch(u){B(t,i,u)}break;case 5:var o=t.return;try{Li(t)}catch(u){B(t,o,u)}}}catch(u){B(t,t.return,u)}if(t===e){S=null;break}var s=t.sibling;if(s!==null){s.return=t.return,S=s;break}S=t.return}}var md=Math.ceil,Gr=Xe.ReactCurrentDispatcher,So=Xe.ReactCurrentOwner,Ne=Xe.ReactCurrentBatchConfig,O=0,J=null,Y=null,b=0,me=0,Ht=pt(0),X=0,Kn=null,Ct=0,cl=0,No=0,_n=null,ae=null,Eo=0,nn=1/0,Ue=null,Zr=!1,Ri=null,st=null,vr=!1,tt=null,Jr=0,Pn=0,Fi=null,Cr=-1,_r=0;function oe(){return O&6?Q():Cr!==-1?Cr:Cr=Q()}function ut(e){return e.mode&1?O&2&&b!==0?b&-b:Jf.transition!==null?(_r===0&&(_r=ju()),_r):(e=M,e!==0||(e=window.event,e=e===void 0?16:Mu(e.type)),e):1}function Oe(e,t,n,r){if(50<Pn)throw Pn=0,Fi=null,Error(y(185));Gn(e,n,r),(!(O&2)||e!==J)&&(e===J&&(!(O&2)&&(cl|=n),X===4&&be(e,b)),pe(e,r),n===1&&O===0&&!(t.mode&1)&&(nn=Q()+500,ol&&mt()))}function pe(e,t){var n=e.callbackNode;Zc(e,t);var r=Rr(e,e===J?b:0);if(r===0)n!==null&&Yo(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Yo(n),t===1)e.tag===0?Zf(Ws.bind(null,e)):qu(Ws.bind(null,e)),Yf(function(){!(O&6)&&mt()}),n=null;else{switch(Cu(r)){case 1:n=Gi;break;case 4:n=Eu;break;case 16:n=Mr;break;case 536870912:n=zu;break;default:n=Mr}n=Za(n,Ha.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Ha(e,t){if(Cr=-1,_r=0,O&6)throw Error(y(327));var n=e.callbackNode;if(Gt()&&e.callbackNode!==n)return null;var r=Rr(e,e===J?b:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=qr(e,r);else{t=r;var l=O;O|=2;var i=Qa();(J!==e||b!==t)&&(Ue=null,nn=Q()+500,St(e,t));do try{gd();break}catch(s){$a(e,s)}while(!0);uo(),Gr.current=i,O=l,Y!==null?t=0:(J=null,b=0,t=X)}if(t!==0){if(t===2&&(l=ui(e),l!==0&&(r=l,t=Ii(e,l))),t===1)throw n=Kn,St(e,0),be(e,r),pe(e,Q()),n;if(t===6)be(e,r);else{if(l=e.current.alternate,!(r&30)&&!hd(l)&&(t=qr(e,r),t===2&&(i=ui(e),i!==0&&(r=i,t=Ii(e,i))),t===1))throw n=Kn,St(e,0),be(e,r),pe(e,Q()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(y(345));case 2:yt(e,ae,Ue);break;case 3:if(be(e,r),(r&130023424)===r&&(t=Eo+500-Q(),10<t)){if(Rr(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){oe(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=vi(yt.bind(null,e,ae,Ue),t);break}yt(e,ae,Ue);break;case 4:if(be(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var o=31-Le(r);i=1<<o,o=t[o],o>l&&(l=o),r&=~i}if(r=l,r=Q()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*md(r/1960))-r,10<r){e.timeoutHandle=vi(yt.bind(null,e,ae,Ue),r);break}yt(e,ae,Ue);break;case 5:yt(e,ae,Ue);break;default:throw Error(y(329))}}}return pe(e,Q()),e.callbackNode===n?Ha.bind(null,e):null}function Ii(e,t){var n=_n;return e.current.memoizedState.isDehydrated&&(St(e,t).flags|=256),e=qr(e,t),e!==2&&(t=ae,ae=n,t!==null&&Di(t)),e}function Di(e){ae===null?ae=e:ae.push.apply(ae,e)}function hd(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],i=l.getSnapshot;l=l.value;try{if(!Me(i(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function be(e,t){for(t&=~No,t&=~cl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Le(t),r=1<<n;e[n]=-1,t&=~r}}function Ws(e){if(O&6)throw Error(y(327));Gt();var t=Rr(e,0);if(!(t&1))return pe(e,Q()),null;var n=qr(e,t);if(e.tag!==0&&n===2){var r=ui(e);r!==0&&(t=r,n=Ii(e,r))}if(n===1)throw n=Kn,St(e,0),be(e,t),pe(e,Q()),n;if(n===6)throw Error(y(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,yt(e,ae,Ue),pe(e,Q()),null}function zo(e,t){var n=O;O|=1;try{return e(t)}finally{O=n,O===0&&(nn=Q()+500,ol&&mt())}}function _t(e){tt!==null&&tt.tag===0&&!(O&6)&&Gt();var t=O;O|=1;var n=Ne.transition,r=M;try{if(Ne.transition=null,M=1,e)return e()}finally{M=r,Ne.transition=n,O=t,!(O&6)&&mt()}}function jo(){me=Ht.current,I(Ht)}function St(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Qf(n)),Y!==null)for(n=Y.return;n!==null;){var r=n;switch(io(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Ur();break;case 3:en(),I(fe),I(le),ho();break;case 5:mo(r);break;case 4:en();break;case 13:I(U);break;case 19:I(U);break;case 10:ao(r.type._context);break;case 22:case 23:jo()}n=n.return}if(J=e,Y=e=at(e.current,null),b=me=t,X=0,Kn=null,No=cl=Ct=0,ae=_n=null,wt!==null){for(t=0;t<wt.length;t++)if(n=wt[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=l,r.next=o}n.pending=r}wt=null}return e}function $a(e,t){do{var n=Y;try{if(uo(),Er.current=Xr,Kr){for(var r=V.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}Kr=!1}if(jt=0,Z=K=V=null,jn=!1,$n=0,So.current=null,n===null||n.return===null){X=1,Kn=t,Y=null;break}e:{var i=e,o=n.return,s=n,u=t;if(t=b,s.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var f=u,v=s,h=v.tag;if(!(v.mode&1)&&(h===0||h===11||h===15)){var m=v.alternate;m?(v.updateQueue=m.updateQueue,v.memoizedState=m.memoizedState,v.lanes=m.lanes):(v.updateQueue=null,v.memoizedState=null)}var x=zs(o);if(x!==null){x.flags&=-257,js(x,o,s,i,t),x.mode&1&&Es(i,f,t),t=x,u=f;var w=t.updateQueue;if(w===null){var k=new Set;k.add(u),t.updateQueue=k}else w.add(u);break e}else{if(!(t&1)){Es(i,f,t),Co();break e}u=Error(y(426))}}else if(W&&s.mode&1){var D=zs(o);if(D!==null){!(D.flags&65536)&&(D.flags|=256),js(D,o,s,i,t),oo(tn(u,s));break e}}i=u=tn(u,s),X!==4&&(X=2),_n===null?_n=[i]:_n.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var d=Ca(i,u,t);ys(i,d);break e;case 1:s=u;var c=i.type,p=i.stateNode;if(!(i.flags&128)&&(typeof c.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(st===null||!st.has(p)))){i.flags|=65536,t&=-t,i.lanes|=t;var g=_a(i,s,t);ys(i,g);break e}}i=i.return}while(i!==null)}Ka(n)}catch(N){t=N,Y===n&&n!==null&&(Y=n=n.return);continue}break}while(!0)}function Qa(){var e=Gr.current;return Gr.current=Xr,e===null?Xr:e}function Co(){(X===0||X===3||X===2)&&(X=4),J===null||!(Ct&268435455)&&!(cl&268435455)||be(J,b)}function qr(e,t){var n=O;O|=2;var r=Qa();(J!==e||b!==t)&&(Ue=null,St(e,t));do try{vd();break}catch(l){$a(e,l)}while(!0);if(uo(),O=n,Gr.current=r,Y!==null)throw Error(y(261));return J=null,b=0,X}function vd(){for(;Y!==null;)Ya(Y)}function gd(){for(;Y!==null&&!Ac();)Ya(Y)}function Ya(e){var t=Ga(e.alternate,e,me);e.memoizedProps=e.pendingProps,t===null?Ka(e):Y=t,So.current=null}function Ka(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=cd(n,t),n!==null){n.flags&=32767,Y=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{X=6,Y=null;return}}else if(n=ad(n,t,me),n!==null){Y=n;return}if(t=t.sibling,t!==null){Y=t;return}Y=t=e}while(t!==null);X===0&&(X=5)}function yt(e,t,n){var r=M,l=Ne.transition;try{Ne.transition=null,M=1,yd(e,t,n,r)}finally{Ne.transition=l,M=r}return null}function yd(e,t,n,r){do Gt();while(tt!==null);if(O&6)throw Error(y(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(y(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(Jc(e,i),e===J&&(Y=J=null,b=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||vr||(vr=!0,Za(Mr,function(){return Gt(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=Ne.transition,Ne.transition=null;var o=M;M=1;var s=O;O|=4,So.current=null,dd(e,n),Aa(n,e),Wf(mi),Fr=!!pi,mi=pi=null,e.current=n,pd(n),Bc(),O=s,M=o,Ne.transition=i}else e.current=n;if(vr&&(vr=!1,tt=e,Jr=l),i=e.pendingLanes,i===0&&(st=null),Qc(n.stateNode),pe(e,Q()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(Zr)throw Zr=!1,e=Ri,Ri=null,e;return Jr&1&&e.tag!==0&&Gt(),i=e.pendingLanes,i&1?e===Fi?Pn++:(Pn=0,Fi=e):Pn=0,mt(),null}function Gt(){if(tt!==null){var e=Cu(Jr),t=Ne.transition,n=M;try{if(Ne.transition=null,M=16>e?16:e,tt===null)var r=!1;else{if(e=tt,tt=null,Jr=0,O&6)throw Error(y(331));var l=O;for(O|=4,S=e.current;S!==null;){var i=S,o=i.child;if(S.flags&16){var s=i.deletions;if(s!==null){for(var u=0;u<s.length;u++){var f=s[u];for(S=f;S!==null;){var v=S;switch(v.tag){case 0:case 11:case 15:Cn(8,v,i)}var h=v.child;if(h!==null)h.return=v,S=h;else for(;S!==null;){v=S;var m=v.sibling,x=v.return;if(Wa(v),v===f){S=null;break}if(m!==null){m.return=x,S=m;break}S=x}}}var w=i.alternate;if(w!==null){var k=w.child;if(k!==null){w.child=null;do{var D=k.sibling;k.sibling=null,k=D}while(k!==null)}}S=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,S=o;else e:for(;S!==null;){if(i=S,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Cn(9,i,i.return)}var d=i.sibling;if(d!==null){d.return=i.return,S=d;break e}S=i.return}}var c=e.current;for(S=c;S!==null;){o=S;var p=o.child;if(o.subtreeFlags&2064&&p!==null)p.return=o,S=p;else e:for(o=c;S!==null;){if(s=S,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:al(9,s)}}catch(N){B(s,s.return,N)}if(s===o){S=null;break e}var g=s.sibling;if(g!==null){g.return=s.return,S=g;break e}S=s.return}}if(O=l,mt(),De&&typeof De.onPostCommitFiberRoot=="function")try{De.onPostCommitFiberRoot(tl,e)}catch{}r=!0}return r}finally{M=n,Ne.transition=t}}return!1}function Us(e,t,n){t=tn(n,t),t=Ca(e,t,1),e=ot(e,t,1),t=oe(),e!==null&&(Gn(e,1,t),pe(e,t))}function B(e,t,n){if(e.tag===3)Us(e,e,n);else for(;t!==null;){if(t.tag===3){Us(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(st===null||!st.has(r))){e=tn(n,e),e=_a(t,e,1),t=ot(t,e,1),e=oe(),t!==null&&(Gn(t,1,e),pe(t,e));break}}t=t.return}}function xd(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=oe(),e.pingedLanes|=e.suspendedLanes&n,J===e&&(b&n)===n&&(X===4||X===3&&(b&130023424)===b&&500>Q()-Eo?St(e,0):No|=n),pe(e,t)}function Xa(e,t){t===0&&(e.mode&1?(t=or,or<<=1,!(or&130023424)&&(or=4194304)):t=1);var n=oe();e=Ye(e,t),e!==null&&(Gn(e,t,n),pe(e,n))}function wd(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Xa(e,n)}function kd(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(y(314))}r!==null&&r.delete(t),Xa(e,n)}var Ga;Ga=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||fe.current)ce=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return ce=!1,ud(e,t,n);ce=!!(e.flags&131072)}else ce=!1,W&&t.flags&1048576&&bu(t,Br,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;jr(e,t),e=t.pendingProps;var l=Jt(t,le.current);Xt(t,n),l=go(null,t,r,e,l,n);var i=yo();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,de(r)?(i=!0,Vr(t)):i=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,fo(t),l.updater=ul,t.stateNode=l,l._reactInternals=t,Ni(t,r,e,n),t=ji(null,t,r,!0,i,n)):(t.tag=0,W&&i&&lo(t),ie(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(jr(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=Nd(r),e=_e(r,e),l){case 0:t=zi(null,t,r,e,n);break e;case 1:t=Ps(null,t,r,e,n);break e;case 11:t=Cs(null,t,r,e,n);break e;case 14:t=_s(null,t,r,_e(r.type,e),n);break e}throw Error(y(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:_e(r,l),zi(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:_e(r,l),Ps(e,t,r,l,n);case 3:e:{if(Oa(t),e===null)throw Error(y(387));r=t.pendingProps,i=t.memoizedState,l=i.element,ia(e,t),Qr(t,r,null,n);var o=t.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){l=tn(Error(y(423)),t),t=Ts(e,t,r,n,l);break e}else if(r!==l){l=tn(Error(y(424)),t),t=Ts(e,t,r,n,l);break e}else for(he=it(t.stateNode.containerInfo.firstChild),ve=t,W=!0,Te=null,n=ra(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(qt(),r===l){t=Ke(e,t,n);break e}ie(e,t,r,n)}t=t.child}return t;case 5:return oa(t),e===null&&wi(t),r=t.type,l=t.pendingProps,i=e!==null?e.memoizedProps:null,o=l.children,hi(r,l)?o=null:i!==null&&hi(r,i)&&(t.flags|=32),La(e,t),ie(e,t,o,n),t.child;case 6:return e===null&&wi(t),null;case 13:return Ma(e,t,n);case 4:return po(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=bt(t,null,r,n):ie(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:_e(r,l),Cs(e,t,r,l,n);case 7:return ie(e,t,t.pendingProps,n),t.child;case 8:return ie(e,t,t.pendingProps.children,n),t.child;case 12:return ie(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,i=t.memoizedProps,o=l.value,R(Hr,r._currentValue),r._currentValue=o,i!==null)if(Me(i.value,o)){if(i.children===l.children&&!fe.current){t=Ke(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){o=i.child;for(var u=s.firstContext;u!==null;){if(u.context===r){if(i.tag===1){u=He(-1,n&-n),u.tag=2;var f=i.updateQueue;if(f!==null){f=f.shared;var v=f.pending;v===null?u.next=u:(u.next=v.next,v.next=u),f.pending=u}}i.lanes|=n,u=i.alternate,u!==null&&(u.lanes|=n),ki(i.return,n,t),s.lanes|=n;break}u=u.next}}else if(i.tag===10)o=i.type===t.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(y(341));o.lanes|=n,s=o.alternate,s!==null&&(s.lanes|=n),ki(o,n,t),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===t){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}ie(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,Xt(t,n),l=Ee(l),r=r(l),t.flags|=1,ie(e,t,r,n),t.child;case 14:return r=t.type,l=_e(r,t.pendingProps),l=_e(r.type,l),_s(e,t,r,l,n);case 15:return Pa(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:_e(r,l),jr(e,t),t.tag=1,de(r)?(e=!0,Vr(t)):e=!1,Xt(t,n),ja(t,r,l),Ni(t,r,l,n),ji(null,t,r,!0,e,n);case 19:return Ra(e,t,n);case 22:return Ta(e,t,n)}throw Error(y(156,t.tag))};function Za(e,t){return Nu(e,t)}function Sd(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Se(e,t,n,r){return new Sd(e,t,n,r)}function _o(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Nd(e){if(typeof e=="function")return _o(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Yi)return 11;if(e===Ki)return 14}return 2}function at(e,t){var n=e.alternate;return n===null?(n=Se(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Pr(e,t,n,r,l,i){var o=2;if(r=e,typeof e=="function")_o(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Mt:return Nt(n.children,l,i,t);case Qi:o=8,l|=8;break;case Kl:return e=Se(12,n,t,l|2),e.elementType=Kl,e.lanes=i,e;case Xl:return e=Se(13,n,t,l),e.elementType=Xl,e.lanes=i,e;case Gl:return e=Se(19,n,t,l),e.elementType=Gl,e.lanes=i,e;case ou:return fl(n,l,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case lu:o=10;break e;case iu:o=9;break e;case Yi:o=11;break e;case Ki:o=14;break e;case Ze:o=16,r=null;break e}throw Error(y(130,e==null?e:typeof e,""))}return t=Se(o,n,t,l),t.elementType=e,t.type=r,t.lanes=i,t}function Nt(e,t,n,r){return e=Se(7,e,r,t),e.lanes=n,e}function fl(e,t,n,r){return e=Se(22,e,r,t),e.elementType=ou,e.lanes=n,e.stateNode={isHidden:!1},e}function Hl(e,t,n){return e=Se(6,e,null,t),e.lanes=n,e}function $l(e,t,n){return t=Se(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Ed(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=El(0),this.expirationTimes=El(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=El(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Po(e,t,n,r,l,i,o,s,u){return e=new Ed(e,t,n,s,u),t===1?(t=1,i===!0&&(t|=8)):t=0,i=Se(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},fo(i),e}function zd(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ot,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Ja(e){if(!e)return ft;e=e._reactInternals;e:{if(Tt(e)!==e||e.tag!==1)throw Error(y(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(de(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(y(171))}if(e.tag===1){var n=e.type;if(de(n))return Ju(e,n,t)}return t}function qa(e,t,n,r,l,i,o,s,u){return e=Po(n,r,!0,e,l,i,o,s,u),e.context=Ja(null),n=e.current,r=oe(),l=ut(n),i=He(r,l),i.callback=t??null,ot(n,i,l),e.current.lanes=l,Gn(e,l,r),pe(e,r),e}function dl(e,t,n,r){var l=t.current,i=oe(),o=ut(l);return n=Ja(n),t.context===null?t.context=n:t.pendingContext=n,t=He(i,o),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=ot(l,t,o),e!==null&&(Oe(e,l,o,i),Nr(e,l,o)),o}function br(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Vs(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function To(e,t){Vs(e,t),(e=e.alternate)&&Vs(e,t)}function jd(){return null}var ba=typeof reportError=="function"?reportError:function(e){console.error(e)};function Lo(e){this._internalRoot=e}pl.prototype.render=Lo.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(y(409));dl(e,t,null,null)};pl.prototype.unmount=Lo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;_t(function(){dl(null,e,null,null)}),t[Qe]=null}};function pl(e){this._internalRoot=e}pl.prototype.unstable_scheduleHydration=function(e){if(e){var t=Tu();e={blockedOn:null,target:e,priority:t};for(var n=0;n<qe.length&&t!==0&&t<qe[n].priority;n++);qe.splice(n,0,e),n===0&&Ou(e)}};function Oo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ml(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function As(){}function Cd(e,t,n,r,l){if(l){if(typeof r=="function"){var i=r;r=function(){var f=br(o);i.call(f)}}var o=qa(t,r,e,0,null,!1,!1,"",As);return e._reactRootContainer=o,e[Qe]=o.current,Un(e.nodeType===8?e.parentNode:e),_t(),o}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var s=r;r=function(){var f=br(u);s.call(f)}}var u=Po(e,0,!1,null,null,!1,!1,"",As);return e._reactRootContainer=u,e[Qe]=u.current,Un(e.nodeType===8?e.parentNode:e),_t(function(){dl(t,u,n,r)}),u}function hl(e,t,n,r,l){var i=n._reactRootContainer;if(i){var o=i;if(typeof l=="function"){var s=l;l=function(){var u=br(o);s.call(u)}}dl(t,o,e,l)}else o=Cd(n,t,e,l,r);return br(o)}_u=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=xn(t.pendingLanes);n!==0&&(Zi(t,n|1),pe(t,Q()),!(O&6)&&(nn=Q()+500,mt()))}break;case 13:_t(function(){var r=Ye(e,1);if(r!==null){var l=oe();Oe(r,e,1,l)}}),To(e,1)}};Ji=function(e){if(e.tag===13){var t=Ye(e,134217728);if(t!==null){var n=oe();Oe(t,e,134217728,n)}To(e,134217728)}};Pu=function(e){if(e.tag===13){var t=ut(e),n=Ye(e,t);if(n!==null){var r=oe();Oe(n,e,t,r)}To(e,t)}};Tu=function(){return M};Lu=function(e,t){var n=M;try{return M=e,t()}finally{M=n}};ii=function(e,t,n){switch(t){case"input":if(ql(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=il(r);if(!l)throw Error(y(90));uu(r),ql(r,l)}}}break;case"textarea":cu(e,n);break;case"select":t=n.value,t!=null&&$t(e,!!n.multiple,t,!1)}};gu=zo;yu=_t;var _d={usingClientEntryPoint:!1,Events:[Jn,Dt,il,hu,vu,zo]},vn={findFiberByHostInstance:xt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Pd={bundleType:vn.bundleType,version:vn.version,rendererPackageName:vn.rendererPackageName,rendererConfig:vn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Xe.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ku(e),e===null?null:e.stateNode},findFiberByHostInstance:vn.findFiberByHostInstance||jd,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var gr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!gr.isDisabled&&gr.supportsFiber)try{tl=gr.inject(Pd),De=gr}catch{}}ye.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_d;ye.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Oo(t))throw Error(y(200));return zd(e,t,null,n)};ye.createRoot=function(e,t){if(!Oo(e))throw Error(y(299));var n=!1,r="",l=ba;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=Po(e,1,!1,null,null,n,!1,r,l),e[Qe]=t.current,Un(e.nodeType===8?e.parentNode:e),new Lo(t)};ye.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(y(188)):(e=Object.keys(e).join(","),Error(y(268,e)));return e=ku(t),e=e===null?null:e.stateNode,e};ye.flushSync=function(e){return _t(e)};ye.hydrate=function(e,t,n){if(!ml(t))throw Error(y(200));return hl(null,e,t,!0,n)};ye.hydrateRoot=function(e,t,n){if(!Oo(e))throw Error(y(405));var r=n!=null&&n.hydratedSources||null,l=!1,i="",o=ba;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),t=qa(t,null,e,1,n??null,l,!1,i,o),e[Qe]=t.current,Un(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new pl(t)};ye.render=function(e,t,n){if(!ml(t))throw Error(y(200));return hl(null,e,t,!1,n)};ye.unmountComponentAtNode=function(e){if(!ml(e))throw Error(y(40));return e._reactRootContainer?(_t(function(){hl(null,null,e,!1,function(){e._reactRootContainer=null,e[Qe]=null})}),!0):!1};ye.unstable_batchedUpdates=zo;ye.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!ml(n))throw Error(y(200));if(e==null||e._reactInternals===void 0)throw Error(y(38));return hl(e,t,n,!1,r)};ye.version="18.3.1-next-f1338f8080-20240426";function ec(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ec)}catch(e){console.error(e)}}ec(),eu.exports=ye;var Td=eu.exports,Bs=Td;Ql.createRoot=Bs.createRoot,Ql.hydrateRoot=Bs.hydrateRoot;function Ld(){const[e,t]=Tn.useState(!1);Tn.useEffect(()=>(e?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[e]);const n=l=>{l.target===l.currentTarget&&t(!1)},r=[{label:"HOME",num:"01",href:"#",action:"close"},{label:"ABOUT",num:"02",href:"#about"},{label:"THESIS",num:"03",href:"#thesis"},{label:"SELLERS",num:"04",href:"#sellers"},{label:"CONTACT",num:"05",href:"#contact"}];return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
        .nav-bar {
          width: 100%;
          padding: 24px 32px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #fff;
        }
        .nav-left {
          display: flex;
          flex-direction: column;
          line-height: 1;
        }
        .nav-logo {
          font-size: 22px;
          font-weight: 700;
          letter-spacing: 0.18em;
          color: #000;
          text-transform: uppercase;
        }
        .nav-sub {
          font-size: 11px;
          font-style: italic;
          letter-spacing: 0.08em;
          color: #555;
          margin-top: 2px;
        }
        .nav-right {
          font-size: 18px;
          cursor: pointer;
          background: none;
          border: none;
          font-family: 'Inter', sans-serif;
          color: #000;
          padding: 0;
        }
        .menu-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.3);
          z-index: 9999;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }
        .menu-overlay.open {
          opacity: 1;
          pointer-events: auto;
        }
        .menu-panel {
          position: absolute;
          right: -100%;
          top: 0;
          height: 100%;
          width: 90%;
          max-width: 600px;
          background: #fff;
          padding: 48px 56px;
          transition: right 0.4s ease;
        }
        .menu-overlay.open .menu-panel {
          right: 0;
        }
        .menu-close {
          position: absolute;
          top: 24px;
          right: 32px;
          font-size: 18px;
          cursor: pointer;
          background: none;
          border: none;
          font-family: 'Inter', sans-serif;
          color: #111;
          padding: 0;
        }
        .menu-items {
          margin-top: 100px;
        }
        .menu-item {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 44px;
        }
        .menu-item a {
          font-size: 52px;
          font-weight: 700;
          text-decoration: none;
          color: #111;
          line-height: 1;
          cursor: pointer;
          transition: opacity 0.2s;
        }
        .menu-item a:hover {
          opacity: 0.7;
        }
        .menu-number {
          font-size: 18px;
          color: #ff5a1f;
          transform: translateY(-10px);
          display: inline-block;
        }
        @media (max-width: 600px) {
          .menu-item a { font-size: 38px; }
          .menu-items { margin-top: 80px; }
          .menu-panel { padding: 40px 28px; }
        }
      `}),a.jsxs("div",{className:"nav-bar",children:[a.jsxs("div",{className:"nav-left",children:[a.jsx("span",{className:"nav-logo",children:"SV Capital"}),a.jsx("span",{className:"nav-sub",children:"SuperVeloce"})]}),a.jsx("button",{className:"nav-right",onClick:()=>t(!0),children:"Menu +"})]}),a.jsx("div",{className:`menu-overlay${e?" open":""}`,onClick:n,children:a.jsxs("div",{className:"menu-panel",children:[a.jsx("button",{className:"menu-close",onClick:()=>t(!1),children:"Close ✕"}),a.jsx("div",{className:"menu-items",children:r.map(l=>a.jsxs("div",{className:"menu-item",children:[a.jsx("a",{href:l.href,onClick:i=>{i.preventDefault(),t(!1)},children:l.label}),a.jsx("span",{className:"menu-number",children:l.num})]},l.num))})]})})]})}function Od(){return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
        .pn-hero {
          padding: 10px 20px 50px;
          background: #ffffff;
          text-align: center;
          font-family: 'Inter', sans-serif;
        }
        .pn-container {
          max-width: 1100px;
          margin: 0 auto;
        }
        .pn-title {
          font-size: 72px;
          font-weight: 700;
          line-height: 1.05;
          margin-bottom: 6px;
          color: #000;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .pn-superveloce {
          font-size: 18px;
          font-style: italic;
          color: #555;
          margin-bottom: 28px;
          letter-spacing: 0.06em;
        }
        .pn-description {
          max-width: 750px;
          margin: 0 auto 35px;
          font-size: 22px;
          line-height: 1.35;
          color: #000;
          font-weight: 300;
        }
        .pn-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          max-width: 900px;
          margin: 0 auto;
          gap: 10px;
        }
        .pn-stat {
          text-align: center;
        }
        .pn-number {
          font-size: 44px;
          font-weight: 600;
          margin-bottom: 4px;
          color: #000;
        }
        .pn-label {
          font-size: 15px;
          opacity: 0.7;
          color: #000;
        }
        @media (max-width: 768px) {
          .pn-title { font-size: 40px; }
          .pn-description { font-size: 18px; }
          .pn-number { font-size: 32px; }
          .pn-stats { grid-template-columns: 1fr; gap: 20px; }
        }
        @media (max-width: 600px) {
          .pn-hero { padding: 40px 15px; }
          .pn-description { font-size: 17px; line-height: 1.45; padding: 0 10px; }
          .pn-stats { max-width: 100%; gap: 28px; }
        }
      `}),a.jsx("section",{className:"pn-hero",children:a.jsxs("div",{className:"pn-container",children:[a.jsx("h1",{className:"pn-title",children:"SV Capital"}),a.jsx("p",{className:"pn-superveloce",children:"SuperVeloce"}),a.jsx("p",{className:"pn-description",children:"We acquire businesses built to last — and make sure they do."}),a.jsxs("div",{className:"pn-stats",children:[a.jsxs("div",{className:"pn-stat",children:[a.jsx("div",{className:"pn-number",children:"$2M–$5M"}),a.jsx("div",{className:"pn-label",children:"Enterprise Value Range"})]}),a.jsxs("div",{className:"pn-stat",children:[a.jsx("div",{className:"pn-number",children:"3–5 Yrs"}),a.jsx("div",{className:"pn-label",children:"Operational Hold"})]}),a.jsxs("div",{className:"pn-stat",children:[a.jsx("div",{className:"pn-number",children:"20+"}),a.jsx("div",{className:"pn-label",children:"Years Typical Seller Tenure"})]})]})]})})]})}function Md(){return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
        .cs-section {
          padding: 20px 20px 50px;
          font-family: 'Inter', sans-serif;
          background: #fff;
        }
        .cs-container {
          max-width: 1300px;
          margin: 0 auto;
        }
        .cs-title {
          font-size: 58px;
          font-weight: 700;
          margin-bottom: 30px;
          color: #000;
        }
        .cs-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
          margin-bottom: 60px;
        }
        .cs-video {
          width: 48%;
        }
        .cs-video video {
          width: 100%;
          display: block;
          border-radius: 0;
        }
        .cs-video img {
          width: 100%;
          display: block;
        }
        .cs-text {
          width: 48%;
          font-size: 22px;
          line-height: 1.4;
          font-weight: 300;
          color: #000;
        }
        .cs-pull {
          font-size: 28px;
          font-weight: 500;
          font-style: italic;
          color: #111;
          border-left: 3px solid #ff4500;
          padding-left: 24px;
          margin-bottom: 24px;
          line-height: 1.35;
        }
        @media (max-width: 900px) {
          .cs-section { padding: 30px 15px; }
          .cs-content { flex-direction: column; text-align: center; }
          .cs-video, .cs-text { width: 100%; }
          .cs-title { font-size: 36px; }
          .cs-text { font-size: 18px; line-height: 1.5; }
          .cs-pull { font-size: 22px; }
        }
      `}),a.jsx("section",{className:"cs-section",children:a.jsxs("div",{className:"cs-container",children:[a.jsx("h2",{className:"cs-title",children:"Who We Are"}),a.jsxs("div",{className:"cs-content",children:[a.jsx("div",{className:"cs-video",children:a.jsx("video",{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,children:a.jsx("source",{src:"https://www.hyperfocusedholdings.com/hyper.mp4",type:"video/mp4"})})}),a.jsxs("div",{className:"cs-text",children:[a.jsx("p",{className:"cs-pull",children:'"The SV is not what you build when you want to go fast. It is what you build when you refuse to leave anything on the table."'}),"SV Capital is a private acquisition firm focused on established small businesses with enterprise values of $2–5 million. We acquire from founders and operators who have spent decades building something real — and we serve as the steward those businesses deserve."]})]}),a.jsxs("div",{className:"cs-content",children:[a.jsx("div",{className:"cs-text",children:"Tens of thousands of small American businesses change hands every year under the wrong terms, to the wrong buyers, for the wrong reasons. SV Capital was built around a different premise: that a well-run business, properly transferred, continues to compound value for years. Our job is not to extract — it is to extend."}),a.jsx("div",{className:"cs-video",children:a.jsx("img",{src:"https://storage.googleapis.com/msgsndr/AbZT5zpEcOYoq8FEVK2A/media/696272bef8a93bf9b279f3b1.png",alt:"SV Capital",style:{width:"100%",height:"auto",display:"block"}})})]})]})})]})}const Rd=[{title:"Stewardship",text:"We carry forward what was built, not tear it down. The name, the team, the relationships built over decades — we protect them."},{title:"Discipline",text:"We move deliberately, diligence first, always. We do not make offers we cannot close. We do not promise things we cannot deliver."},{title:"Respect",text:"We treat every owner as the expert they are. We listen more than we talk. We earn trust through every interaction, not a pitch deck."},{title:"Continuity",text:"Employees, customers, and culture are protected. We run the business the same way it was built — with care for the people it serves."},{title:"Excellence",text:"We operate at the standard of the SV badge — no compromise. Not faster. Not louder. Just better, in every detail."}];function Fd(){return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
        .mv-section {
          padding: 20px 20px 40px;
          font-family: 'Inter', sans-serif;
          background: #fff;
        }
        .mv-container {
          max-width: 1100px;
          margin: 0 auto;
        }
        .mv-title {
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 12px;
          color: #000;
        }
        .mv-text {
          font-size: 22px;
          line-height: 1.45;
          font-weight: 300;
          max-width: 850px;
          color: #000;
          margin-bottom: 25px;
        }
        .mv-divider {
          width: 100%;
          height: 1px;
          background: #ddd;
          margin: 25px 0;
        }
        @media (max-width: 768px) {
          .mv-section { padding: 30px 15px; }
          .mv-title { font-size: 36px; }
          .mv-text { font-size: 18px; line-height: 1.5; padding: 0 10px; }
        }
      `}),a.jsx("section",{className:"mv-section",children:a.jsx("div",{className:"mv-container",children:Rd.map(e=>a.jsxs("div",{children:[a.jsx("h2",{className:"mv-title",children:e.title}),a.jsx("p",{className:"mv-text",children:e.text}),a.jsx("div",{className:"mv-divider"})]},e.title))})})]})}const Id=[{number:"$2M–$5M",label:"Enterprise Value Acquisition Range"},{number:"3–5 Yrs",label:"Operational Hold Strategy"},{number:"20–40 Yrs",label:"Typical Seller Ownership Tenure"},{number:"USA",label:"Headquarters & Primary Market"},{number:"Service",label:"Target Industry Vertical 1"},{number:"Light Mfg",label:"Target Industry Vertical 2"},{number:"Franchise",label:"Target Industry Vertical 3"},{number:"<45 Days",label:"Typical Diligence-to-LOI Timeline"},{number:"100%",label:"Acquisitions from Owner-Operators"},{number:"0",label:"Absentee Ownerships — We Operate"},{number:"1",label:"Core Mandate: Extend, Not Extract"},{number:"Long-Term",label:"Capital Deployment Horizon"}];function Dd(){return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
        .km-section {
          padding: 20px 20px 40px;
          font-family: 'Inter', sans-serif;
          background: #fff;
        }
        .km-container {
          max-width: 1300px;
          margin: 0 auto;
        }
        .km-title {
          font-size: 58px;
          font-weight: 700;
          margin-bottom: 10px;
          color: #000;
        }
        .km-subtitle {
          font-size: 22px;
          opacity: 0.8;
          margin-bottom: 40px;
          color: #000;
        }
        .km-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 50px 20px;
          margin-bottom: 30px;
        }
        .km-item { text-align: left; }
        .km-number {
          font-size: 42px;
          font-weight: 600;
          margin-bottom: 6px;
          color: #000;
        }
        .km-label {
          font-size: 16px;
          opacity: 0.7;
          line-height: 1.4;
          color: #000;
        }
        .km-disclaimer {
          font-size: 12px;
          opacity: 0.5;
          margin-top: 30px;
          color: #000;
        }
        @media (max-width: 900px) {
          .km-grid { grid-template-columns: repeat(2, 1fr); gap: 30px 15px; }
          .km-title { font-size: 38px; }
        }
        @media (max-width: 600px) {
          .km-grid { grid-template-columns: 1fr; gap: 25px; }
        }
      `}),a.jsx("section",{className:"km-section",children:a.jsxs("div",{className:"km-container",children:[a.jsx("h2",{className:"km-title",children:"Acquisition Profile"}),a.jsx("p",{className:"km-subtitle",children:"How SV Capital operates — by the numbers"}),a.jsx("div",{className:"km-grid",children:Id.map((e,t)=>a.jsxs("div",{className:"km-item",children:[a.jsx("div",{className:"km-number",children:e.number}),a.jsx("div",{className:"km-label",children:e.label})]},t))}),a.jsx("p",{className:"km-disclaimer",children:"SV Capital targets established, cash-flowing businesses. All figures reflect our current acquisition mandate and may evolve as we grow."})]})})]})}function Wd(){return a.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"283",height:"283",fill:"none",viewBox:"0 0 283 283",style:{width:"90%",height:"auto",margin:"0 auto 25px",display:"block"},children:a.jsx("path",{fill:"#FF4500",fillOpacity:"0.6",d:"M170.319 106.561h-14.194v7.254h14.194zM181.871 118.292h-7.075v14.465h7.075zM181.871 156.222h-7.075v14.461h7.075zM170.319 175.158h-14.194v7.254h14.194zM132.978 106.561h-14.199v7.254h14.199zM114.302 118.292h-7.071v14.465h7.071zM114.302 156.222h-7.071v14.461h7.071zM132.978 175.158h-14.199v7.254h14.199zM181.871 102.082V94.85h-21.899v7.232zM193.419 106.561h-7.071v22.3h7.071zM193.419 160.118h-7.071v22.294h7.071zM181.871 186.889h-21.899v7.211c0 .026 21.899.026 21.899.026zM129.125 102.082v-7.206c0-.026-21.894-.026-21.894-.026v7.232zM102.754 106.561h-7.08v22.3h7.08zM102.754 160.118h-7.08v22.294h7.08zM107.231 186.889v7.237h21.894v-7.237z"})})}function Ud(){return a.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"325",height:"350",fill:"none",viewBox:"0 0 325 350",style:{width:"90%",height:"auto",margin:"0 auto 25px",display:"block"},children:[a.jsx("g",{fill:"#FF4500",clipPath:"url(#clip0_197_160)",children:a.jsx("path",{d:"m181.307 125.35-.002 105.25c0 .396.016.796-.024 1.189-.045.452-.372.745-.776.763-.441.019-.804-.295-.841-.805a26 26 0 0 1-.055-1.947c.007-1.985.039-3.97.039-5.955q.003-50.568.002-101.135c0-.397-.017-.796.017-1.19.041-.469.338-.732.773-.745.445-.015.752.222.833.681.044.247.05.502.05.754 0 1.011-.009 2.021-.016 3.14M132.556 194.25l-.001 33.026c0 .361.014.725-.035 1.08-.055.394-.366.614-.771.621s-.716-.207-.806-.583c-.042-.173-.045-.357-.05-.537a43 43 0 0 1-.023-1.299q.015-35.083.029-70.166c.004-10.106.001-20.212.002-30.319 0-.36-.017-.725.026-1.081.051-.417.438-.711.836-.693.364.017.698.278.756.656.054.355.068.719.067 1.078-.002 1.264-.028 2.527-.028 3.79-.002 21.439-.002 42.879-.002 64.427M142.306 152.867v69.757c0 .361.016.724-.015 1.083-.041.462-.342.756-.751.785-.452.032-.815-.267-.873-.77a11 11 0 0 1-.045-1.19c.003-1.191.026-2.383.026-3.574q.003-44.086.002-88.172c0-.397-.016-.796.017-1.191.04-.475.324-.747.749-.776.472-.034.819.241.871.761.051.502.053 1.01.053 1.515-.009 7.221-.022 14.442-.034 21.772M215.381 133.583l-.001 93.993c0 .397.011.795-.023 1.19-.033.388-.343.629-.745.636-.412.007-.743-.215-.773-.599a29 29 0 0 1-.088-2.161c-.002-.902.052-1.804.052-2.706q.004-49.054.003-98.107c0-.397-.012-.795.013-1.191.029-.452.341-.749.754-.76a.76.76 0 0 1 .794.72c.042.611.055 1.226.053 1.839-.007 2.346-.025 4.692-.039 7.146"})}),a.jsx("defs",{children:a.jsx("clipPath",{id:"clip0_197_160",children:a.jsx("path",{fill:"#fff",d:"M0 93.5h325V256H0z"})})})]})}function Vd(){return a.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"283",height:"283",fill:"none",viewBox:"0 0 283 283",style:{width:"90%",height:"auto",margin:"0 auto 25px",display:"block"},children:[a.jsx("path",{fill:"#FF4500",fillOpacity:"0.6",d:"M106.348 145.135a.896.896 0 0 0 0-1.294L42.295 82.34a.85.85 0 0 0-.604-.255.9.9 0 0 0-.37.077.87.87 0 0 0-.544.825v123.001c0 .534.38.755.545.824.164.07.586.193.971-.177z"}),a.jsx("path",{fill:"#FF4500",fillOpacity:"0.6",d:"M141.821 145.358a.776.776 0 0 0 .017-1.07l-55.85-60.24c-.347-.403-.78-.301-.95-.237-.174.064-.576.274-.576.828v33.804l24.078 23.119a4.041 4.041 0 0 1 1.249 2.928 4.03 4.03 0 0 1-1.247 2.928L84.46 170.535v34.453c0 .555.402.764.576.828.17.064.604.168.95-.238z"})]})}const Ad=[{title:"Legacy",svg:a.jsx(Wd,{}),text:"Your business will be respected, not dismantled. The name, the team, the relationships — we protect them. We are stewards, not strippers."},{title:"Transparency",svg:a.jsx(Ud,{}),text:"We tell you exactly what we plan to do, how we plan to run it, and what the transition looks like. No surprises, no fine print, no posturing."},{title:"Credibility",svg:a.jsx(Vd,{}),text:"We do not make offers we cannot close. We do not promise things we cannot deliver. Our word is our track record — full stop."}];function Bd(){return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
        .div-section {
          padding: 40px 20px 60px;
          font-family: 'Inter', sans-serif;
          background: #000;
          color: #fff;
        }
        .div-container {
          max-width: 1300px;
          margin: 0 auto;
        }
        .div-title {
          font-size: 58px;
          font-weight: 700;
          margin-bottom: 10px;
          color: #fff;
        }
        .div-sub {
          font-size: 20px;
          opacity: 0.8;
          margin-bottom: 30px;
          color: #fff;
        }
        .div-grid {
          margin-top: 40px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }
        .div-card {
          background: #111;
          border-radius: 16px;
          padding: 40px 30px;
          text-align: left;
          border: 1px solid rgba(255,255,255,0.05);
          transition: all .3s ease;
        }
        .div-card:hover {
          transform: translateY(-4px);
          border-color: rgba(255,255,255,0.15);
        }
        .div-card-title {
          font-size: 26px;
          font-weight: 600;
          margin-bottom: 25px;
          color: #fff;
        }
        .div-card-text {
          font-size: 16px;
          opacity: 0.8;
          line-height: 1.5;
          color: #fff;
        }
        @media (max-width: 900px) {
          .div-grid { grid-template-columns: 1fr; }
          .div-title { font-size: 42px; }
          .div-sub { font-size: 18px; }
          .div-card { padding: 28px 22px; }
          .div-card-title { font-size: 22px; }
        }
      `}),a.jsx("section",{className:"div-section",children:a.jsxs("div",{className:"div-container",children:[a.jsx("h2",{className:"div-title",children:"What We Stand For"}),a.jsx("p",{className:"div-sub",children:"Three commitments we make to every seller — before, during, and after close."}),a.jsx("div",{className:"div-grid",children:Ad.map(e=>a.jsxs("div",{className:"div-card",children:[a.jsx("div",{className:"div-card-title",children:e.title}),e.svg,a.jsx("p",{className:"div-card-text",children:e.text})]},e.title))})]})})]})}function Hd(){return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
        .market-section {
          padding: 50px 20px 70px;
          background: #000;
          color: #fff;
          font-family: 'Inter', sans-serif;
        }
        .market-container {
          max-width: 1300px;
          margin: 0 auto;
        }
        .market-title {
          font-size: 62px;
          font-weight: 700;
          margin-bottom: 10px;
          color: #d6d6d6;
        }
        .market-subtitle {
          font-size: 22px;
          opacity: 0.7;
          margin-bottom: 40px;
          line-height: 1.45;
        }
        .market-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 50px;
          align-items: start;
        }
        .market-card {
          background: #0d0d0d;
          padding: 40px 32px;
          border-radius: 20px;
          border: 1px solid rgba(255,255,255,0.08);
          box-shadow: 0 0 20px rgba(255,69,0,0.03);
          transition: .3s ease;
        }
        .market-card:hover {
          transform: translateY(-4px);
          border-color: rgba(255,69,0,0.25);
        }
        .market-label {
          font-size: 14px;
          font-weight: 600;
          color: #ff4500;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 15px;
        }
        .market-label::before {
          content: "■";
          font-size: 10px;
          color: #ff4500;
        }
        .market-left-title {
          font-size: 28px;
          font-weight: 500;
          margin-bottom: 25px;
          line-height: 1.35;
          color: #e5e5e5;
        }
        .market-left-sub {
          margin-top: 30px;
        }
        .market-left-sub .market-label {
          margin-bottom: 10px;
        }
        .market-block {
          margin-bottom: 50px;
        }
        .market-block-title {
          font-size: 38px;
          font-weight: 600;
          margin-bottom: 14px;
          color: #e5e5e5;
        }
        .market-block-text {
          font-size: 18px;
          opacity: 0.7;
          line-height: 1.45;
          max-width: 500px;
          margin-bottom: 25px;
        }
        .market-line {
          height: 1px;
          background: rgba(255,255,255,0.08);
          width: 100%;
          margin: 20px 0;
        }
        @media (max-width: 900px) {
          .market-grid { grid-template-columns: 1fr; gap: 40px; }
          .market-title { font-size: 42px; }
          .market-block-title { font-size: 30px; }
          .market-card { padding: 28px 22px; }
          .market-left-title { font-size: 22px; }
          .market-block-text { font-size: 16px; }
        }
      `}),a.jsx("section",{className:"market-section",children:a.jsxs("div",{className:"market-container",children:[a.jsx("h2",{className:"market-title",children:"Who We Buy From"}),a.jsx("p",{className:"market-subtitle",children:"Our primary counterpart in any transaction is the owner-operator who built the business themselves."}),a.jsxs("div",{className:"market-grid",children:[a.jsxs("div",{className:"market-card",children:[a.jsx("div",{className:"market-label",children:"Seller Profile"}),a.jsx("div",{className:"market-left-title",children:"20–40 years of ownership. Approaching retirement or a life transition — not distress. Proud of what they built."}),a.jsxs("div",{className:"market-left-sub",children:[a.jsx("div",{className:"market-label",children:"What They Want"}),a.jsx("div",{className:"market-left-title",style:{fontSize:"24px",marginBottom:0},children:"A buyer who will actually run the business — not hollow it out"})]})]}),a.jsxs("div",{children:[a.jsx("div",{className:"market-block",children:a.jsx("div",{className:"market-label",children:"What Wins With This Audience"})}),a.jsxs("div",{className:"market-block",children:[a.jsx("h3",{className:"market-block-title",children:"Trust Over Time"}),a.jsx("p",{className:"market-block-text",children:"The sellers we target are not won with pitch decks. They are won with credibility through directness, earned over every interaction."}),a.jsx("div",{className:"market-line"})]}),a.jsxs("div",{className:"market-block",children:[a.jsx("h3",{className:"market-block-title",children:"Loyalty First"}),a.jsx("p",{className:"market-block-text",children:"They are loyal to employees and customers. They worry about what happens to them. So do we — that alignment is the foundation of our deals."}),a.jsx("div",{className:"market-line"})]})]})]})]})})]})}const $d=[{division:"Service",streams:"Recurring customer relationships, low capital intensity, transferable operations",margin:"Primary Target"},{division:"Light Mfg",streams:"Durable product lines, skilled workforce, regional market dominance",margin:"Secondary Target"},{division:"Franchise",streams:"Proven systems, brand support, predictable unit economics",margin:"Secondary Target"}];function Qd(){return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
        .business-section {
          padding: 60px 20px 90px;
          background: #000;
          color: #fff;
          font-family: 'Inter', sans-serif;
        }
        .business-container {
          max-width: 1300px;
          margin: 0 auto;
        }
        .business-title {
          font-size: 62px;
          font-weight: 700;
          margin-bottom: 12px;
          color: #d6d6d6;
        }
        .business-subtitle {
          font-size: 22px;
          opacity: 0.7;
          margin-bottom: 70px;
          line-height: 1.45;
        }
        .business-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 10px;
        }
        .business-header-row th {
          text-transform: uppercase;
          font-size: 13px;
          opacity: 0.45;
          letter-spacing: 0.6px;
          padding-bottom: 18px;
          font-weight: 400;
          text-align: left;
        }
        .business-header-row th:last-child {
          text-align: right;
        }
        .business-row {
          border-top: 1px solid rgba(255,255,255,0.08);
        }
        .business-row:last-child {
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .business-cell {
          padding: 26px 0;
          vertical-align: top;
          white-space: normal;
          word-break: normal;
          overflow-wrap: anywhere;
        }
        .business-division {
          font-size: 24px;
          font-weight: 500;
          color: #e5e5e5;
          width: 22%;
        }
        .business-streams {
          font-size: 18px;
          opacity: 0.7;
          line-height: 1.45;
          width: 55%;
        }
        .business-margin {
          font-size: 22px;
          font-weight: 500;
          color: #d6d6d6;
          width: 23%;
          text-align: right;
        }
        @media (max-width: 900px) {
          .business-header-row { display: none; }
          .business-row {
            display: flex;
            flex-direction: column;
            padding: 16px 0;
            border-top: 1px solid rgba(255,255,255,0.15);
          }
          .business-cell {
            width: 100% !important;
            padding: 10px 0;
            display: block;
          }
          .business-division,
          .business-streams,
          .business-margin {
            width: 100% !important;
            text-align: left !important;
            font-size: 18px;
          }
          .business-margin { margin-top: 8px; }
          .business-title { font-size: 40px; }
          .business-subtitle { font-size: 18px; }
        }
      `}),a.jsx("section",{className:"business-section",children:a.jsxs("div",{className:"business-container",children:[a.jsx("h2",{className:"business-title",children:"Target Industries"}),a.jsx("p",{className:"business-subtitle",children:"We focus on sectors with durable operations, loyal customer bases, and strong owner-operator roots."}),a.jsxs("table",{className:"business-table",children:[a.jsx("thead",{children:a.jsxs("tr",{className:"business-header-row",children:[a.jsx("th",{className:"business-division",children:"Industry"}),a.jsx("th",{className:"business-streams",children:"Why We Buy Here"}),a.jsx("th",{className:"business-margin",children:"Priority"})]})}),a.jsx("tbody",{children:$d.map(e=>a.jsxs("tr",{className:"business-row",children:[a.jsx("td",{className:"business-cell business-division",children:e.division}),a.jsx("td",{className:"business-cell business-streams",children:e.streams}),a.jsx("td",{className:"business-cell business-margin",children:e.margin})]},e.division))})]})]})})]})}function Yd(){return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
        .ff-section {
          padding: 70px 20px 100px;
          background: #000;
          color: #fff;
          font-family: 'Inter', sans-serif;
        }
        .ff-container {
          max-width: 1300px;
          margin: 0 auto;
        }
        .ff-title {
          font-size: 62px;
          font-weight: 700;
          color: #d6d6d6;
          margin-bottom: 15px;
        }
        .ff-subtitle {
          font-size: 22px;
          opacity: 0.7;
          margin-bottom: 60px;
          line-height: 1.45;
        }
        .ff-badge {
          float: right;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          color: #ff5722;
        }
        .ff-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 35px;
          margin-top: 40px;
        }
        .ff-card {
          background: #0f0f0f;
          padding: 35px;
          border-radius: 18px;
          border: 1px solid rgba(255,255,255,0.05);
        }
        .ff-card-title {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 6px;
          color: #fff;
        }
        .ff-card-sub {
          font-size: 14px;
          opacity: 0.65;
          margin-bottom: 35px;
          color: #fff;
        }
        .ff-chart {
          width: 100%;
          height: 260px;
          position: relative;
          margin-bottom: 40px;
        }
        .ff-chart svg line {
          stroke: rgba(255,255,255,0.08);
          stroke-width: 0.5;
        }
        .ff-bars {
          position: absolute;
          bottom: 0;
          width: 100%;
          height: 100%;
          display: flex;
          justify-content: space-evenly;
          align-items: flex-end;
          pointer-events: none;
        }
        .ff-bar {
          width: 55px;
          background: #ff5722;
          border-radius: 8px;
        }
        .ff-bar.y1 { height: 30px; }
        .ff-bar.y2 { height: 110px; }
        .ff-bar.y3 { height: 200px; }
        .ff-footer {
          font-size: 15px;
          opacity: 0.8;
          margin-top: 5px;
          color: #fff;
        }
        .ff-year {
          font-size: 13px;
          opacity: 0.6;
          margin-top: 4px;
          color: #fff;
        }
        .ff-disclaimer {
          margin-top: 40px;
          font-size: 12px;
          opacity: 0.45;
          text-align: center;
          line-height: 1.5;
          color: #fff;
          clear: both;
        }
        @media (max-width: 900px) {
          .ff-grid { grid-template-columns: 1fr; }
          .ff-title { font-size: 42px; }
          .ff-card { padding: 28px; }
          .ff-card-title { font-size: 16px; }
          .ff-subtitle { font-size: 18px; }
          .ff-badge { float: none; display: block; text-align: center; margin-bottom: 20px; }
        }
      `}),a.jsx("section",{className:"ff-section",children:a.jsxs("div",{className:"ff-container",children:[a.jsx("div",{className:"ff-badge",children:"⬤ Why We Win"}),a.jsx("h2",{className:"ff-title",children:"Built Different"}),a.jsx("p",{className:"ff-subtitle",children:"Others say it. We show it. Our differentiation is not a claim — it is demonstrated through every interaction."}),a.jsxs("div",{className:"ff-grid",children:[a.jsxs("div",{className:"ff-card",children:[a.jsx("div",{className:"ff-card-title",children:"Diligence Before Everything"}),a.jsx("div",{className:"ff-card-sub",children:"We do real diligence and ask real questions — no shortcuts"}),a.jsx("div",{className:"ff-chart",children:a.jsxs("svg",{viewBox:"0 0 100 60",preserveAspectRatio:"none",style:{width:"100%",height:"100%"},children:[a.jsx("line",{x1:"0",y1:"15",x2:"100",y2:"15"}),a.jsx("line",{x1:"0",y1:"30",x2:"100",y2:"30"}),a.jsx("line",{x1:"0",y1:"45",x2:"100",y2:"45"}),a.jsx("polygon",{points:"0,48 33,42 66,36 100,28 100,60 0,60",fill:"#CF4520",opacity:"0.95"}),a.jsx("polyline",{points:"0,48 33,42 66,36 100,28",fill:"none",stroke:"#FF5A2A",strokeWidth:"1.5"})]})}),a.jsx("div",{className:"ff-footer",children:"Confidence compounds with every deal ⬈"}),a.jsx("div",{className:"ff-year",children:"Year 1 → Year 5"})]}),a.jsxs("div",{className:"ff-card",children:[a.jsx("div",{className:"ff-card-title",children:"Plain Language. No Jargon."}),a.jsx("div",{className:"ff-card-sub",children:"We speak directly — no posturing, no finance-speak, just honest conversation"}),a.jsxs("div",{className:"ff-chart",children:[a.jsxs("svg",{viewBox:"0 0 100 60",preserveAspectRatio:"none",style:{width:"100%",height:"100%"},children:[a.jsx("line",{x1:"0",y1:"15",x2:"100",y2:"15"}),a.jsx("line",{x1:"0",y1:"30",x2:"100",y2:"30"}),a.jsx("line",{x1:"0",y1:"45",x2:"100",y2:"45"})]}),a.jsxs("div",{className:"ff-bars",children:[a.jsx("div",{className:"ff-bar y1"}),a.jsx("div",{className:"ff-bar y2"}),a.jsx("div",{className:"ff-bar y3"})]})]}),a.jsx("div",{className:"ff-footer",children:"Trust built per interaction ⬈"}),a.jsx("div",{className:"ff-year",children:"Outreach → LOI → Close"})]})]}),a.jsx("p",{className:"ff-disclaimer",children:"SV Capital is a name people remember and ask about. That is not an accident — it is the point."})]})})]})}const Kd=[{phase:"First Contact",tone:"Warm & Direct",revenue:"One Reason",milestones:["01 Brief. No jargon.","02 One clear reason we reached out specifically to them","03 No pressure, no pitch deck"]},{phase:"First Meeting",tone:"Curious & Listening",revenue:"Their Story",milestones:["01 Ask more than we talk","02 Validate what they built","03 Understand before we explain"]},{phase:"LOI & Diligence",tone:"Specific & Transparent",revenue:"Plain English",milestones:["01 Professional and precise","02 Plain English explanations for everything","03 No surprises — ever"]}];function Xd(){return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
        .yr-section {
          padding: 60px 20px 80px;
          background: #000;
          font-family: 'Inter', sans-serif;
          color: #fff;
        }
        .yr-heading {
          max-width: 1400px;
          margin: 0 auto 50px;
        }
        .yr-heading h2 {
          font-size: 62px;
          font-weight: 700;
          color: #d6d6d6;
          margin-bottom: 10px;
        }
        .yr-heading p {
          font-size: 22px;
          opacity: 0.7;
          line-height: 1.45;
        }
        .yr-container {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          gap: 35px;
          justify-content: space-between;
          flex-wrap: wrap;
        }
        .yr-card {
          background: #0f0f0f;
          padding: 40px 35px;
          border-radius: 22px;
          border: 1px solid rgba(255,255,255,0.05);
          flex: 1;
          min-width: 300px;
          position: relative;
        }
        .yr-year {
          display: inline-block;
          background: #1a1a1a;
          padding: 6px 16px;
          border-radius: 6px;
          font-size: 14px;
          opacity: 0.9;
        }
        .yr-margin {
          position: absolute;
          right: 35px;
          top: 40px;
          font-size: 16px;
          color: #ff5722;
          font-weight: 500;
          text-align: right;
          line-height: 1.4;
        }
        .yr-revenue {
          font-size: 48px;
          font-weight: 600;
          margin-top: 35px;
          color: #fff;
        }
        .yr-revenue-sub {
          font-size: 18px;
          opacity: 0.7;
          margin-top: 4px;
          color: #fff;
        }
        .yr-milestone-title {
          margin-top: 40px;
          font-size: 18px;
          color: #ff5722;
          font-weight: 500;
        }
        .yr-list {
          margin-top: 18px;
          font-size: 18px;
          line-height: 1.65;
          opacity: 0.85;
          color: #fff;
        }
        .yr-list div {
          margin-bottom: 6px;
        }
        @media (max-width: 900px) {
          .yr-container { flex-direction: column; }
          .yr-revenue { font-size: 36px; }
          .yr-card { padding: 28px 22px; }
          .yr-list { font-size: 16px; }
          .yr-heading h2 { font-size: 40px; }
          .yr-heading p { font-size: 18px; }
        }
      `}),a.jsxs("section",{className:"yr-section",children:[a.jsxs("div",{className:"yr-heading",children:[a.jsx("h2",{children:"How We Engage"}),a.jsx("p",{children:"Every stage of our process is deliberate. There is no boilerplate — only honest conversation."})]}),a.jsx("div",{className:"yr-container",children:Kd.map(e=>a.jsxs("div",{className:"yr-card",children:[a.jsx("span",{className:"yr-year",children:e.phase}),a.jsxs("div",{className:"yr-margin",children:["Tone",a.jsx("br",{}),a.jsx("strong",{style:{color:"#ff5722"},children:e.tone})]}),a.jsx("div",{className:"yr-revenue",children:e.revenue}),a.jsx("div",{className:"yr-revenue-sub",children:"Our Focus"}),a.jsx("div",{className:"yr-milestone-title",children:"Our Approach"}),a.jsx("div",{className:"yr-list",children:e.milestones.map((t,n)=>a.jsx("div",{children:t},n))})]},e.phase))})]})]})}const Gd=[{icon:"◈",title:"We Are Not a Turnaround Shop",desc:"We buy businesses that are already working. We are not looking for fixer-uppers. We are looking for something worth carrying forward."},{icon:"⬡",title:"We Are Not Absentee Owners",desc:"We are operators. We will be in the business, running the business — not managing from a spreadsheet a thousand miles away."},{icon:"◎",title:"We Are Not Fast-Moving Generalists",desc:"We are deliberate and specific. There is a difference between slow and patient. We are the latter — and we think that matters."},{icon:"◆",title:"We Have a Name With a Story",desc:"SuperVeloce. The SV badge means perfected, not rushed. It means refusing to leave anything on the table. That is what we bring to every acquisition."}];function Zd(){return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
        .fs-section {
          padding: 80px 20px 40px;
          font-family: 'Inter', sans-serif;
          background: #fff;
          color: #111;
        }
        .fs-container {
          max-width: 1350px;
          margin: 0 auto;
        }
        .fs-badge {
          float: right;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          color: #ff5722;
          opacity: 0.85;
        }
        .fs-title {
          font-size: 58px;
          font-weight: 700;
          margin-bottom: 10px;
          color: #111;
        }
        .fs-subtitle {
          font-size: 22px;
          opacity: 0.7;
          max-width: 700px;
          line-height: 1.45;
          margin-bottom: 60px;
          color: #111;
        }
        .fs-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          row-gap: 50px;
          column-gap: 60px;
          margin-bottom: 100px;
        }
        .fs-item-title {
          font-size: 26px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 16px;
          color: #111;
          margin-bottom: 8px;
        }
        .fs-icon {
          font-size: 26px;
          color: #ff4500;
        }
        .fs-item-desc {
          font-size: 16px;
          opacity: 0.7;
          margin-top: 6px;
          max-width: 450px;
          line-height: 1.55;
          color: #111;
        }
        .fs-vision-box {
          background: #fafafa;
          padding: 80px 40px;
          border-radius: 20px;
          text-align: center;
          max-width: 1100px;
          margin: 0 auto 60px;
          border: 1px solid rgba(0,0,0,0.05);
        }
        .fs-year {
          font-size: 40px;
          font-weight: 600;
          margin-bottom: 10px;
          color: #111;
        }
        .fs-vision-title {
          font-size: 38px;
          font-weight: 600;
          margin-bottom: 14px;
          color: #111;
        }
        .fs-vision-sub {
          font-size: 20px;
          opacity: 0.7;
          max-width: 850px;
          margin: 0 auto 40px;
          line-height: 1.5;
          color: #111;
          font-style: italic;
        }
        .fs-btn {
          background: #ff5722;
          color: #fff;
          padding: 16px 40px;
          border-radius: 8px;
          font-size: 18px;
          font-weight: 500;
          text-decoration: none;
          display: inline-block;
          transition: background 0.2s;
          font-family: 'Inter', sans-serif;
          cursor: pointer;
        }
        .fs-btn:hover {
          background: #e64a19;
        }
        .fs-footer {
          text-align: center;
          padding: 40px 0 30px;
          border-top: 1px solid #eee;
        }
        .fs-footer-logo {
          font-size: 20px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #111;
          margin-bottom: 4px;
        }
        .fs-footer-sub {
          font-size: 12px;
          font-style: italic;
          color: #888;
          margin-bottom: 20px;
          letter-spacing: 0.06em;
        }
        .fs-footer-copy {
          font-size: 12px;
          opacity: 0.45;
          color: #111;
        }
        @media (max-width: 900px) {
          .fs-grid { grid-template-columns: 1fr; gap: 40px; }
          .fs-title { font-size: 46px; }
          .fs-vision-title { font-size: 30px; }
          .fs-year { font-size: 34px; }
        }
        @media (max-width: 600px) {
          .fs-section { padding: 50px 16px 30px; }
          .fs-title { font-size: 38px; }
          .fs-subtitle { font-size: 18px; max-width: 100%; }
          .fs-badge { float: none; display: block; text-align: center; margin-bottom: 20px; }
          .fs-grid { row-gap: 30px; column-gap: 0; padding: 0 4px; }
          .fs-item-title { font-size: 20px; gap: 10px; }
          .fs-item-desc { font-size: 15px; max-width: 100%; }
          .fs-vision-box { padding: 50px 20px; }
          .fs-year { font-size: 30px; }
          .fs-vision-title { font-size: 26px; }
          .fs-vision-sub { font-size: 17px; }
        }
      `}),a.jsx("section",{className:"fs-section",children:a.jsxs("div",{className:"fs-container",children:[a.jsx("div",{className:"fs-badge",children:"⬤ What We Are Not"}),a.jsx("h2",{className:"fs-title",children:"How We're Different"}),a.jsx("p",{className:"fs-subtitle",children:"We don't claim to be different. We act differently — from the very first contact."}),a.jsx("div",{className:"fs-grid",children:Gd.map(e=>a.jsxs("div",{children:[a.jsxs("div",{className:"fs-item-title",children:[a.jsx("span",{className:"fs-icon",children:e.icon}),e.title]}),a.jsx("p",{className:"fs-item-desc",children:e.desc})]},e.title))}),a.jsxs("div",{className:"fs-vision-box",children:[a.jsx("div",{className:"fs-year",children:"SV Capital"}),a.jsx("h3",{className:"fs-vision-title",children:"You built something worth owning."}),a.jsx("p",{className:"fs-vision-sub",children:`"We're the buyer who knows that."`}),a.jsx("a",{href:"mailto:hello@svcapital.com",className:"fs-btn",children:"Start a Conversation"})]}),a.jsxs("div",{className:"fs-footer",children:[a.jsx("div",{className:"fs-footer-logo",children:"SV Capital"}),a.jsx("div",{className:"fs-footer-sub",children:"SuperVeloce"}),a.jsxs("div",{className:"fs-footer-copy",children:["© ",new Date().getFullYear()," SV Capital — We acquire businesses built to last and make sure they do."]})]})]})})]})}function Jd(){return a.jsxs(a.Fragment,{children:[a.jsx(Ld,{}),a.jsx(Od,{}),a.jsx(Md,{}),a.jsx(Fd,{}),a.jsx(Dd,{}),a.jsx(Bd,{}),a.jsx(Hd,{}),a.jsx(Qd,{}),a.jsx(Yd,{}),a.jsx(Xd,{}),a.jsx(Zd,{})]})}Ql.createRoot(document.getElementById("root")).render(a.jsx(yc.StrictMode,{children:a.jsx(Jd,{})}));
